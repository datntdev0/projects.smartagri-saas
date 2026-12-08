using System.Reflection;
using JasperFx.CodeGeneration;
using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Wolverine;
using Wolverine.RabbitMQ;

namespace Smartagri.BuildingBlocks.Messaging;

/// <summary>Wolverine + RabbitMQ setup. Events are published directly: no outbox, no durable inbox, no message storage.</summary>
public static partial class MessagingExtensions
{
    /// <summary>Name of the connection string (Aspire resource) pointing at RabbitMQ.</summary>
    public const string ConnectionName = "rabbitmq";

    /// <summary>
    /// Configures Wolverine for the service. If the <c>rabbitmq</c> connection string is absent the RabbitMQ transport is
    /// skipped (a warning is logged) so unit tests and build-time OpenAPI generation work without infrastructure.
    /// </summary>
    /// <param name="builder">The web application builder.</param>
    /// <param name="serviceName">Wolverine service name.</param>
    /// <param name="applicationAssembly">
    /// The calling host's assembly. It must be given explicitly: Wolverine would otherwise resolve the application assembly to
    /// BuildingBlocks (the caller of <c>UseWolverine</c>) and discover <c>PermissionAuthorizationHandler</c> as a message handler.
    /// </param>
    /// <param name="handlerAssemblies">Additional (domain) assemblies scanned for message handlers.</param>
    /// <param name="configure">Optional extra configuration (routing, listeners, ...), applied last.</param>
    /// <remarks>
    /// Code generation uses <see cref="TypeLoadMode.Static"/>: <c>WolverineFx.RuntimeCompilation</c> is intentionally not used,
    /// so handler code must be pre-generated (<c>codegen write</c>) once handlers exist.
    /// </remarks>
    public static WebApplicationBuilder UseSmartagriWolverine(
        this WebApplicationBuilder builder,
        string serviceName,
        Assembly applicationAssembly,
        Assembly[] handlerAssemblies,
        Action<WolverineOptions>? configure = null)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentException.ThrowIfNullOrWhiteSpace(serviceName);
        ArgumentNullException.ThrowIfNull(applicationAssembly);
        ArgumentNullException.ThrowIfNull(handlerAssemblies);

        var buildingBlocks = typeof(MessagingExtensions).Assembly;
        if (applicationAssembly == buildingBlocks)
        {
            throw new ArgumentException("The application assembly must be the host assembly, not BuildingBlocks.", nameof(applicationAssembly));
        }

        var connectionString = builder.Configuration.GetConnectionString(ConnectionName);

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            // The logger factory is not built yet at this point; defer the warning until the host is running.
            builder.Services.AddHostedService(sp => new MissingRabbitMqWarning(sp.GetRequiredService<ILogger<MissingRabbitMqWarning>>()));
        }

        builder.Host.UseWolverine(opts =>
        {
            opts.ServiceName = serviceName;
            opts.ApplicationAssembly = applicationAssembly;
            opts.CodeGeneration.TypeLoadMode = TypeLoadMode.Static;

            foreach (var assembly in handlerAssemblies.Where(a => a != buildingBlocks && a != applicationAssembly).Distinct())
            {
                opts.Discovery.IncludeAssembly(assembly);
            }

            // Intentionally no UseEntityFrameworkCoreWolverineManagedMigrations / PersistMessagesWith*:
            // no outbox, no durable inbox, no message storage. Nothing for Wolverine to auto-build in a database.
            opts.AutoBuildMessageStorageOnStartup = JasperFx.AutoCreate.None;

            if (!string.IsNullOrWhiteSpace(connectionString))
            {
                opts.UseRabbitMq(new Uri(connectionString)).AutoProvision();
            }

            configure?.Invoke(opts);
        });

        return builder;
    }

    /// <inheritdoc cref="UseSmartagriWolverine(WebApplicationBuilder, string, Assembly, Assembly[], Action{WolverineOptions}?)"/>
    public static WebApplicationBuilder UseSmartagriWolverine(
        this WebApplicationBuilder builder,
        string serviceName,
        Assembly applicationAssembly,
        params Assembly[] handlerAssemblies)
        => builder.UseSmartagriWolverine(serviceName, applicationAssembly, handlerAssemblies, configure: null);

    private sealed partial class MissingRabbitMqWarning(ILogger<MissingRabbitMqWarning> logger) : Microsoft.Extensions.Hosting.IHostedService
    {
        public Task StartAsync(CancellationToken cancellationToken)
        {
            LogMissing(logger);
            return Task.CompletedTask;
        }

        public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;

        [LoggerMessage(LogLevel.Warning, "Connection string 'rabbitmq' is not configured; the RabbitMQ transport is disabled.")]
        private static partial void LogMissing(ILogger logger);
    }
}

