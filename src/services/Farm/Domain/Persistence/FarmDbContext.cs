using Microsoft.EntityFrameworkCore;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Farm.Domain.Persistence;

/// <summary>EF Core context of the Farm service (PostgreSQL schema <c>farm</c>).</summary>
/// <param name="options">Context options.</param>
/// <param name="tenantContext">Current tenant; <c>null</c> at design time, when no tenant is resolved.</param>
public sealed class FarmDbContext(DbContextOptions<FarmDbContext> options, ITenantContext? tenantContext = null)
    : TenantAwareDbContext(options, tenantContext)
{
    /// <summary>Name of the PostgreSQL schema owned by the Farm service.</summary>
    public const string SchemaName = "app_farm";

    /// <inheritdoc />
    protected override void ConfigureModel(ModelBuilder modelBuilder) => modelBuilder.HasDefaultSchema(SchemaName);
}
