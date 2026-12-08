using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Farm.Domain.Persistence;

/// <summary>DI registration of the Farm persistence layer.</summary>
public static class FarmPersistenceExtensions
{
    /// <summary>
    /// Registers <see cref="FarmDbContext"/> using the <c>smartagri</c> connection string. The connection is resolved lazily
    /// when the context is first created, so startup works without infrastructure. Never migrates the database.
    /// </summary>
    public static IServiceCollection AddFarmPersistence(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddScoped<TenantSessionInterceptor>();

        services.AddDbContext<FarmDbContext>((sp, options) =>
        {
            var connectionString = configuration.GetConnectionString("smartagri")
                ?? throw new InvalidOperationException("Connection string 'smartagri' is not configured.");
            FarmDbContextOptions.Configure(options, connectionString);
            options.AddInterceptors(sp.GetRequiredService<TenantSessionInterceptor>());
        });

        return services;
    }
}
