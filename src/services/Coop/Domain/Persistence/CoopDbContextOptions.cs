using Microsoft.EntityFrameworkCore;

namespace Smartagri.Coop.Domain.Persistence;

/// <summary>Shared EF Core options for <see cref="CoopDbContext"/>; used by the Host and the Migrator.</summary>
public static class CoopDbContextOptions
{
    /// <summary>Name of the migrations history table (placed in the <c>coop</c> schema).</summary>
    public const string MigrationsHistoryTable = "__EFMigrationsHistory";

    /// <summary>Configures Npgsql, the migrations history table and the migrations assembly.</summary>
    public static DbContextOptionsBuilder Configure(DbContextOptionsBuilder builder, string connectionString)
    {
        ArgumentNullException.ThrowIfNull(builder);
        ArgumentException.ThrowIfNullOrWhiteSpace(connectionString);

        return builder.UseNpgsql(connectionString, npgsql => npgsql
            .MigrationsHistoryTable(MigrationsHistoryTable, CoopDbContext.SchemaName)
            .MigrationsAssembly(typeof(CoopDbContext).Assembly.GetName().Name));
    }
}
