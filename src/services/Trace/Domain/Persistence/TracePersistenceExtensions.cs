using Marten;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Smartagri.Trace.Domain.Persistence;

/// <summary>DI registration of the Trace persistence (Marten).</summary>
public static class TracePersistenceExtensions
{
    /// <summary>Name of the connection string pointing at the shared <c>smartagri</c> database.</summary>
    public const string ConnectionName = "smartagri";

    // Marten connects lazily, so a placeholder lets unit tests and build-time OpenAPI generation run without a database.
    private const string PlaceholderConnectionString = "Host=localhost;Port=5432;Database=smartagri;Username=smartagri_app;Password=smartagri_app";

    /// <summary>
    /// Registers Marten with <see cref="TraceMartenConfiguration"/>. Does not use Wolverine's Marten integration
    /// (no Marten-backed outbox/inbox) and never creates schema objects.
    /// </summary>
    public static IServiceCollection AddTracePersistence(this IServiceCollection services, IConfiguration configuration)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);

        var connectionString = configuration.GetConnectionString(ConnectionName);
        if (string.IsNullOrWhiteSpace(connectionString))
        {
            connectionString = PlaceholderConnectionString;
        }

        services.AddMarten(options => TraceMartenConfiguration.Configure(options, connectionString));
        return services;
    }
}
