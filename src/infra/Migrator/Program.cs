using Microsoft.Extensions.Configuration;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Smartagri.Admin.Domain.Persistence;
using Smartagri.Migrator;
using Smartagri.Migrator.Steps;

var builder = Host.CreateApplicationBuilder(new HostApplicationBuilderSettings
{
    Args = args,
    // Resolve appsettings next to the binaries regardless of the working directory (dotnet run, Aspire, container).
    ContentRootPath = AppContext.BaseDirectory,
});
builder.AddServiceDefaults();

var ownerConnectionString = builder.Configuration.GetConnectionString(MigratorOptions.OwnerConnectionName);
if (string.IsNullOrWhiteSpace(ownerConnectionString))
{
    Console.Error.WriteLine($"Connection string '{MigratorOptions.OwnerConnectionName}' is not configured.");
    return 1;
}

builder.Services.Configure<MigratorOptions>(builder.Configuration.GetSection("Migrator"));
builder.Services.AddSingleton(new OwnerConnection(ownerConnectionString));

// AdminDbContext hosts the OpenIddict entities; the manager below stores clients through it.
builder.Services.AddDbContext<AdminDbContext>(options => AdminDbContextOptions.Configure(options, ownerConnectionString));
builder.Services.AddOpenIddict()
    .AddCore(core => core.UseEntityFrameworkCore().UseDbContext<AdminDbContext>());

// Order matters: schemas first, then grants (needs all tables), then data.
builder.Services.AddTransient<IMigrationStep, EfCoreMigrationStep>();
builder.Services.AddTransient<IMigrationStep, TraceMartenSchemaStep>();
builder.Services.AddTransient<IMigrationStep, AppRoleGrantsStep>();
builder.Services.AddTransient<IMigrationStep, PermissionCatalogStep>();
builder.Services.AddTransient<IMigrationStep, OpenIddictClientsStep>();

using var host = builder.Build();
var logger = host.Services.GetRequiredService<ILoggerFactory>().CreateLogger("Smartagri.Migrator");

try
{
    await using var scope = host.Services.CreateAsyncScope();
    foreach (var step in scope.ServiceProvider.GetServices<IMigrationStep>())
    {
        logger.LogInformation("Step started: {Step}", step.Name);
        await step.RunAsync(CancellationToken.None);
        logger.LogInformation("Step completed: {Step}", step.Name);
    }

    logger.LogInformation("Migration finished successfully");
    return 0;
}
catch (Exception ex)
{
    logger.LogCritical(ex, "Migration failed");
    return 1;
}
