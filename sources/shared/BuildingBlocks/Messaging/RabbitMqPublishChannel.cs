using RabbitMQ.Client;

namespace Smartagri.BuildingBlocks.Messaging;

/// <summary>
/// Singleton owning the service's RabbitMQ connection and its publish channel (publisher confirms on). Both are opened
/// lazily on the first publish, so the host starts without a broker. Publishes are serialized on the one channel.
/// </summary>
internal sealed class RabbitMqPublishChannel(string? connectionString, string serviceName) : IAsyncDisposable
{
    private readonly SemaphoreSlim _lock = new(1, 1);
    private IConnection? _connection;
    private IChannel? _channel;

    public async Task PublishAsync(string routingKey, BasicProperties properties, ReadOnlyMemory<byte> body, CancellationToken cancellationToken)
    {
        await _lock.WaitAsync(cancellationToken);
        try
        {
            var channel = await GetChannelAsync(cancellationToken);
            // With publisher confirmation tracking, this completes once the broker confirms and throws if it nacks.
            await channel.BasicPublishAsync(MessagingExtensions.ExchangeName, routingKey, mandatory: false, properties, body, cancellationToken);
        }
        finally
        {
            _lock.Release();
        }
    }

    private async Task<IChannel> GetChannelAsync(CancellationToken cancellationToken)
    {
        if (_channel is { IsOpen: true })
        {
            return _channel;
        }

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                $"Connection string '{MessagingExtensions.ConnectionName}' is not configured; integration events cannot be published.");
        }

        if (_connection is not { IsOpen: true })
        {
            if (_connection is not null)
            {
                await _connection.DisposeAsync();
            }

            // Automatic recovery is on by default: the connection, channel and exchange are restored after a network failure.
            var factory = new ConnectionFactory { Uri = new Uri(connectionString), ClientProvidedName = serviceName };
            _connection = await factory.CreateConnectionAsync(cancellationToken);
        }

        if (_channel is not null)
        {
            await _channel.DisposeAsync();
        }

        _channel = await _connection.CreateChannelAsync(
            new CreateChannelOptions(publisherConfirmationsEnabled: true, publisherConfirmationTrackingEnabled: true),
            cancellationToken);

        await _channel.ExchangeDeclareAsync(
            exchange: MessagingExtensions.ExchangeName,
            type: ExchangeType.Topic,
            durable: true,
            autoDelete: false,
            cancellationToken: cancellationToken);

        return _channel;
    }

    public async ValueTask DisposeAsync()
    {
        if (_channel is not null)
        {
            await _channel.DisposeAsync();
        }

        if (_connection is not null)
        {
            await _connection.DisposeAsync();
        }

        _lock.Dispose();
    }
}
