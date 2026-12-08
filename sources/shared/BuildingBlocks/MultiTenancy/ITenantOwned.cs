namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>Marker for entities owned by a tenant; isolated by an EF Core global query filter and PostgreSQL RLS.</summary>
public interface ITenantOwned
{
    /// <summary>The owning tenant.</summary>
    Guid TenantId { get; set; }
}
