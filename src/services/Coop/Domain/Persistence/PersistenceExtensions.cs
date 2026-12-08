using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Coop.Domain.Persistence;

/// <summary>Dependency injection registration of the Coop persistence layer.</summary>
public static class PersistenceExtensions
{
    /// <summary>
    /// Registers <see cref="CoopDbContext"/> with the <c>smartagri</c> connection string and the
    /// <see cref="TenantSessionInterceptor"/>. The connection string is read lazily, so startup does not
    /// need a database. Never migrates: schema changes are applied by the Migrator only.
    /// </summary>
    public static IServiceCollection AddCoopPersistence(this IServiceCollection services, IConfiguration configuration)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);

        services.AddScoped<TenantSessionInterceptor>();
        services.AddDbContext<CoopDbContext>((sp, options) =>
        {
            var connectionString = configuration.GetConnectionString("smartagri")
                ?? throw new InvalidOperationException("Connection string 'smartagri' is not configured.");
            CoopDbContextOptions.Configure(options, connectionString);
            options.AddInterceptors(sp.GetRequiredService<TenantSessionInterceptor>());
        });

        return services;
    }
}
