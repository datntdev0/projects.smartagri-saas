using System.Globalization;
using System.Text.Json;
using RabbitMQ.Client;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.BuildingBlocks.Messaging;

/// <summary>
/// Scoped <see cref="IIntegrationEventPublisher"/>: serializes the event as JSON and publishes it through the shared
/// <see cref="RabbitMqPublishChannel"/>. The current tenant, when resolved, is sent in the <c>tenant-id</c> header.
/// </summary>
internal sealed class RabbitMqIntegrationEventPublisher(
    RabbitMqPublishChannel channel,
    ITenantContext tenantContext,
    TimeProvider timeProvider) : IIntegrationEventPublisher
{
    private static readonly JsonSerializerOptions SerializerOptions = new(JsonSerializerDefaults.Web);

    /// <inheritdoc />
    public Task PublishAsync<TEvent>(TEvent integrationEvent, CancellationToken cancellationToken = default)
        where TEvent : class
    {
        ArgumentNullException.ThrowIfNull(integrationEvent);

        var eventType = integrationEvent.GetType().FullName
            ?? throw new ArgumentException("The event type has no full name.", nameof(integrationEvent));

        var properties = new BasicProperties
        {
            MessageId = Guid.NewGuid().ToString(),
            Type = eventType,
            ContentType = "application/json",
            DeliveryMode = DeliveryModes.Persistent,
            Timestamp = new AmqpTimestamp(timeProvider.GetUtcNow().ToUnixTimeSeconds()),
        };

        if (tenantContext.TenantId is { } tenantId)
        {
            properties.Headers = new Dictionary<string, object?> { [MessagingExtensions.TenantIdHeader] = tenantId.ToString(CultureInfo.InvariantCulture) };
        }

        var body = JsonSerializer.SerializeToUtf8Bytes(integrationEvent, integrationEvent.GetType(), SerializerOptions);
        return channel.PublishAsync(eventType, properties, body, cancellationToken);
    }
}
