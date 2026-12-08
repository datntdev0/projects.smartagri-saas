using Microsoft.EntityFrameworkCore;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Admin.Domain.Persistence;

/// <summary>
/// EF Core context of the Admin service (schema <c>admin</c>). Also hosts the OpenIddict entities (registered through
/// <c>UseOpenIddict()</c> in <see cref="AdminDbContextOptions"/>) so the Identity provider host can reuse it.
/// The tenant context is optional (absent at design time and in the Migrator / IdP).
/// </summary>
public sealed class AdminDbContext(DbContextOptions<AdminDbContext> options, ITenantContext? tenantContext = null)
    : TenantAwareDbContext(options, tenantContext)
{
    /// <summary>The PostgreSQL schema owned by the Admin service.</summary>
    public const string Schema = "app_admin";

    /// <inheritdoc />
    protected override void ConfigureModel(ModelBuilder modelBuilder) => modelBuilder.HasDefaultSchema(Schema);
}
