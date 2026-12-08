using Microsoft.EntityFrameworkCore;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Coop.Domain.Persistence;

/// <summary>EF Core context of the Coop service; owns the <c>coop</c> PostgreSQL schema.</summary>
/// <param name="options">Context options.</param>
/// <param name="tenantContext">Current tenant; <c>null</c> at design time, when no tenant is resolved.</param>
public sealed class CoopDbContext(DbContextOptions<CoopDbContext> options, ITenantContext? tenantContext = null)
    : TenantAwareDbContext(options, tenantContext)
{
    /// <summary>Name of the PostgreSQL schema owned by Coop.</summary>
    public const string SchemaName = "app_coop";

    /// <inheritdoc />
    protected override void ConfigureModel(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema(SchemaName);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(CoopDbContext).Assembly);
    }
}
