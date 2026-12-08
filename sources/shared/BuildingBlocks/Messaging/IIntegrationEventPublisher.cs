namespace Smartagri.BuildingBlocks.Messaging;

/// <summary>
/// Publishes integration events directly to RabbitMQ: no outbox, no durable inbox, no message storage.
/// Event types are defined in the publisher's Contracts project.
/// </summary>
public interface IIntegrationEventPublisher
{
    /// <summary>
    /// Publishes <paramref name="integrationEvent"/> to the <see cref="MessagingExtensions.ExchangeName"/> topic exchange with
    /// the event's CLR full name as routing key, and waits for the broker's publisher confirm.
    /// </summary>
    /// <exception cref="InvalidOperationException">The <c>rabbitmq</c> connection string is not configured.</exception>
    Task PublishAsync<TEvent>(TEvent integrationEvent, CancellationToken cancellationToken = default)
        where TEvent : class;
}
