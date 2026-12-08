using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Admin.Domain.Persistence;

/// <summary>DI registration of the Admin persistence layer.</summary>
public static class PersistenceExtensions
{
    /// <summary>
    /// Registers <see cref="AdminDbContext"/> with the <c>smartagri</c> connection string and the tenant session interceptor.
    /// Registration is lazy: the connection string is only required when the context is first resolved. Never migrates.
    /// </summary>
    public static IServiceCollection AddAdminPersistence(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddScoped<TenantSessionInterceptor>();
        services.AddDbContext<AdminDbContext>((sp, options) =>
        {
            var connectionString = configuration.GetConnectionString("smartagri")
                ?? throw new InvalidOperationException("Connection string 'smartagri' is not configured.");
            AdminDbContextOptions.Configure(options, connectionString);
            options.AddInterceptors(sp.GetRequiredService<TenantSessionInterceptor>());
        });
        return services;
    }
}
