#pragma warning disable ASPIRECOMPUTE001 // Docker Compose publishing environment (preview API).
// AddProject<T> is obsolete in Aspire 17 (replacement Aspire.Hosting.Dotnet is not in Directory.Packages.props); the
// repo mandates Aspire.AppHost.Sdk/17.0.1, which still supports it.
#pragma warning disable CS0618

var builder = DistributedApplication.CreateBuilder(args);

// Publishing target for `aspire publish` (Docker Compose). Nothing is published during local runs.
builder.AddDockerComposeEnvironment("compose");

// Infrastructure (PostgreSQL, RabbitMQ, RustFS) is external: deploy/local.docker-compose.yml, started beforehand.
// Connection strings come from appsettings.json / user secrets of this AppHost.
var db = builder.AddConnectionString("smartagri");
var dbOwner = builder.AddConnectionString("smartagri-owner");
var rabbitmq = builder.AddConnectionString("rabbitmq");

var identityAuthority = builder.Configuration["Identity:Authority"] ?? "http://localhost:5001/";
var storageUrl = builder.Configuration["ObjectStorage:ServiceUrl"] ?? "http://localhost:9000";
var storageAccessKey = builder.Configuration["ObjectStorage:AccessKey"] ?? "smartagri";
var storageSecretKey = builder.Configuration["ObjectStorage:SecretKey"] ?? "smartagri-secret";
const string gatewayUrl = "http://localhost:5000";

// Schema owner: runs to completion before anything else starts.
var migrator = builder.AddProject<Projects.Smartagri_Migrator>("migrator")
    .WithReference(dbOwner);

// Identity provider: the launch profile pins http://localhost:5001 (the issuer); Aspire proxies that port.
var idp = builder.AddProject<Projects.Smartagri_Identity>("idp")
    .WithReference(db)
    .WaitForCompletion(migrator);

IResourceBuilder<ProjectResource> AddService<TProject>(string name, string bucket)
    where TProject : IProjectMetadata, new() =>
    builder.AddProject<TProject>(name)
        .WithReference(db)
        .WithReference(rabbitmq)
        .WithEnvironment("Identity__Authority", identityAuthority)
        .WithEnvironment("ObjectStorage__ServiceUrl", storageUrl)
        .WithEnvironment("ObjectStorage__AccessKey", storageAccessKey)
        .WithEnvironment("ObjectStorage__SecretKey", storageSecretKey)
        .WithEnvironment("ObjectStorage__BucketName", bucket)
        .WaitForCompletion(migrator);

var srvAdmin = AddService<Projects.Smartagri_Admin_Host>("srv-admin", "admin");
var srvCoop = AddService<Projects.Smartagri_Coop_Host>("srv-coop", "coop");
var srvFarm = AddService<Projects.Smartagri_Farm_Host>("srv-farm", "farm");
var srvTrace = AddService<Projects.Smartagri_Trace_Host>("srv-trace", "trace");

// Gateway: fixed port 5000 (launch profile); service discovery resolves http://srv-<name>.
var gateway = builder.AddProject<Projects.Smartagri_Gateway>("gateway")
    .WithReference(srvAdmin).WaitFor(srvAdmin)
    .WithReference(srvCoop).WaitFor(srvCoop)
    .WithReference(srvFarm).WaitFor(srvFarm)
    .WithReference(srvTrace).WaitFor(srvTrace)
    .WaitForCompletion(migrator);

// Frontends. Ports are hard-coded by the scripts, so the endpoints are not proxied.
builder.AddJavaScriptApp("app-admin", "../../apps/admin", "start")
    .WithPnpm(install: false)
    .WithHttpEndpoint(port: 4200, targetPort: 4200, isProxied: false)
    .WaitFor(gateway);

builder.AddJavaScriptApp("app-trace", "../../apps/trace", "dev")
    .WithPnpm(install: false)
    .WithHttpEndpoint(port: 5173, targetPort: 5173, isProxied: false)
    .WithEnvironment("VITE_GATEWAY_URL", gatewayUrl)
    .WaitFor(gateway);

builder.AddExecutable(
        "app-farm",
        OperatingSystem.IsWindows() ? "flutter.bat" : "flutter",
        "../../apps/farm",
        "run", "-d", "web-server",
        "--web-port", "5174",
        "--web-hostname", "0.0.0.0",
        $"--dart-define=GATEWAY_URL={gatewayUrl}")
    .WithHttpEndpoint(port: 5174, targetPort: 5174, isProxied: false)
    .WaitFor(gateway);

builder.Build().Run();
