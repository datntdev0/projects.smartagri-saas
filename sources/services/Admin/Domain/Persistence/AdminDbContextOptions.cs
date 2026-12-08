using Microsoft.EntityFrameworkCore;

namespace Smartagri.Admin.Domain.Persistence;

/// <summary>Shared <see cref="AdminDbContext"/> option configuration used by the Host, the Migrator and the Identity host.</summary>
public static class AdminDbContextOptions
{
    /// <summary>Configures Npgsql, the migrations history table / assembly and the OpenIddict entity sets.</summary>
    public static DbContextOptionsBuilder Configure(DbContextOptionsBuilder options, string connectionString)
    {
        ArgumentNullException.ThrowIfNull(options);
        ArgumentException.ThrowIfNullOrWhiteSpace(connectionString);

        return options
            .UseNpgsql(connectionString, npgsql => npgsql
                .MigrationsHistoryTable("__EFMigrationsHistory", AdminDbContext.Schema)
                .MigrationsAssembly(typeof(AdminDbContext).Assembly.GetName().Name))
            .UseOpenIddict();
    }
}
