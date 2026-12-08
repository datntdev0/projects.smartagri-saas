using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Smartagri.Admin.Domain.Persistence;
using Smartagri.Coop.Domain.Persistence;
using Smartagri.Farm.Domain.Persistence;

namespace Smartagri.Migrator.Steps;

/// <summary>Applies the EF Core migrations of Admin, Coop and Farm.</summary>
public sealed class EfCoreMigrationStep(OwnerConnection connection, ILogger<EfCoreMigrationStep> logger) : IMigrationStep
{
    /// <inheritdoc />
    public string Name => "EF Core migrations (admin, coop, farm)";

    /// <inheritdoc />
    public async Task RunAsync(CancellationToken cancellationToken)
    {
        await MigrateAsync(
            new AdminDbContext(Build<AdminDbContext>(AdminDbContextOptions.Configure)), AdminDbContext.Schema, cancellationToken);
        await MigrateAsync(
            new CoopDbContext(Build<CoopDbContext>(CoopDbContextOptions.Configure)), CoopDbContext.SchemaName, cancellationToken);
        await MigrateAsync(
            new FarmDbContext(Build<FarmDbContext>(FarmDbContextOptions.Configure)), FarmDbContext.SchemaName, cancellationToken);
    }

    private DbContextOptions<TContext> Build<TContext>(
        Func<DbContextOptionsBuilder, string, DbContextOptionsBuilder> configure) where TContext : DbContext
    {
        var builder = new DbContextOptionsBuilder<TContext>();
        configure(builder, connection.Value);
        return builder.Options;
    }

    private async Task MigrateAsync(DbContext context, string schema, CancellationToken cancellationToken)
    {
        await using (context)
        {
            var pending = (await context.Database.GetPendingMigrationsAsync(cancellationToken)).Count();
            logger.LogInformation("Migrating {Schema}: {Pending} pending migration(s)", schema, pending);
            await context.Database.MigrateAsync(cancellationToken);
        }
    }
}
