using Microsoft.EntityFrameworkCore;

namespace Smartagri.Farm.Domain.Persistence;

/// <summary>Shared EF Core configuration used by the Host and the Migrator.</summary>
public static class FarmDbContextOptions
{
    /// <summary>Configures Npgsql, the migrations history table (in the <c>farm</c> schema) and the migrations assembly.</summary>
    public static DbContextOptionsBuilder Configure(DbContextOptionsBuilder builder, string connectionString)
    {
        ArgumentNullException.ThrowIfNull(builder);

        return builder.UseNpgsql(connectionString, npgsql => npgsql
            .MigrationsHistoryTable("__EFMigrationsHistory", FarmDbContext.SchemaName)
            .MigrationsAssembly(typeof(FarmDbContext).Assembly.GetName().Name));
    }
}
