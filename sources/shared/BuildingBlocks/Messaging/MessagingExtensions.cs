using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace Smartagri.BuildingBlocks.Messaging;

/// <summary>
/// Integration events published directly to RabbitMQ with <c>RabbitMQ.Client</c>: no outbox, no durable inbox, no message
/// storage. Wolverine is not used for messaging; it is used only for event sourcing in the Trace service.
/// </summary>
public static partial class MessagingExtensions
{
    /// <summary>Name of the connection string (Aspire resource) pointing at RabbitMQ.</summary>
    public const string ConnectionName = "rabbitmq";

    /// <summary>Durable topic exchange every service publishes its integration events to.</summary>
    public const string ExchangeName = "smartagri.events";

    /// <summary>Message header carrying the tenant the event belongs to, when one is resolved.</summary>
    public const string TenantIdHeader = "tenant-id";

    /// <summary>
    /// Registers <see cref="IIntegrationEventPublisher"/>. The connection is opened on the first publish, so the host starts
    /// without a broker. If the <c>rabbitmq</c> connection string is absent a warning is logged at startup and publishing
    /// throws, so unit tests and build-time OpenAPI generation work without infrastructure.
    /// Requires <c>AddMultiTenancy()</c> for the scoped <c>ITenantContext</c>.
    /// </summary>
    /// <param name="services">The service collection.</param>
    /// <param name="configuration">The configuration holding the <c>rabbitmq</c> connection string.</param>
    /// <param name="serviceName">Service name, shown as the client-provided connection name in RabbitMQ.</param>
    public static IServiceCollection AddSmartagriMessaging(this IServiceCollection services, IConfiguration configuration, string serviceName)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);
        ArgumentException.ThrowIfNullOrWhiteSpace(serviceName);

        var connectionString = configuration.GetConnectionString(ConnectionName);
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            services.AddHostedService<MissingRabbitMqWarning>();
        }

        services.TryAddSingleton(TimeProvider.System);
        services.AddSingleton(_ => new RabbitMqPublishChannel(connectionString, serviceName));
        services.AddScoped<IIntegrationEventPublisher, RabbitMqIntegrationEventPublisher>();

        return services;
    }

    private sealed partial class MissingRabbitMqWarning(ILogger<MissingRabbitMqWarning> logger) : IHostedService
    {
        public Task StartAsync(CancellationToken cancellationToken)
        {
            LogMissing(logger);
            return Task.CompletedTask;
        }

        public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;

        [LoggerMessage(LogLevel.Warning, "Connection string 'rabbitmq' is not configured; publishing integration events will fail.")]
        private static partial void LogMissing(ILogger logger);
    }
}
