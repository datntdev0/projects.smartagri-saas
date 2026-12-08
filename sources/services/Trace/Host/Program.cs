using JasperFx;
using JasperFx.CodeGeneration;
using OpenIddict.Validation.AspNetCore;
using Smartagri.Trace.Domain.Persistence;
using Smartagri.Trace.Domain.Traceability;
using Smartagri.BuildingBlocks.Api;
using Smartagri.BuildingBlocks.Authorization;
using Smartagri.BuildingBlocks.Messaging;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.BuildingBlocks.MultiTenancy;
using Smartagri.BuildingBlocks.Storage;
using Wolverine;

const string ServiceName = "trace";

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.Services.AddSmartagriApi(ServiceName);

builder.Services
    .AddOpenIddict()
    .AddValidation(options =>
    {
        options.SetIssuer(builder.Configuration["Identity:Authority"] ?? "http://localhost:5001/");
        options.UseSystemNetHttp();
        options.UseAspNetCore();
    });
builder.Services.AddAuthentication(OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme);

// Placeholder deny-all permission resolver / tenant membership checker are registered by these calls (TryAdd);
// register real implementations afterwards to replace them.
builder.Services.AddPermissionAuthorization();
builder.Services.AddMultiTenancy();

builder.Services.AddModules(builder.Configuration, typeof(TraceabilityModule).Assembly);
builder.Services.AddTracePersistence(builder.Configuration);
builder.Services.AddObjectStorage(builder.Configuration);
builder.Services.AddSmartagriMessaging(builder.Configuration, ServiceName);

// Wolverine is used here only for event-sourced business logic (with Marten), not for messaging: integration events
// go directly to RabbitMQ through IIntegrationEventPublisher. No transport, no outbox, no durable inbox, no message storage.
builder.Host.UseWolverine(opts =>
{
    opts.ServiceName = ServiceName;
    // Set explicitly so handler discovery scans this host, not the caller of UseWolverine.
    opts.ApplicationAssembly = typeof(Program).Assembly;
    opts.Discovery.IncludeAssembly(typeof(TraceabilityModule).Assembly);
    // WolverineFx.RuntimeCompilation is intentionally not used: pre-generate handler code (`codegen write`) once handlers exist.
    opts.CodeGeneration.TypeLoadMode = TypeLoadMode.Static;
    opts.AutoBuildMessageStorageOnStartup = AutoCreate.None;
});

var app = builder.Build();

app.UseSmartagriApi();
app.UseAuthentication();
app.UseAuthorization();
// Applies to MVC controller actions only (non-[AllowAnonymous], non-[TenantNotRequired]); health/OpenAPI/Scalar are skipped.
app.UseTenantResolution();

app.MapControllers();
app.MapDefaultEndpoints();

app.Run();
