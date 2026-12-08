namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>Per-request tenant information.</summary>
public interface ITenantContext
{
    /// <summary>The current tenant id, or <c>null</c> when no tenant has been resolved.</summary>
    Guid? TenantId { get; }

    /// <summary>Whether a tenant has been resolved for the current scope.</summary>
    bool IsResolved { get; }
}

/// <summary>Default scoped <see cref="ITenantContext"/>; populated by <see cref="TenantResolutionMiddleware"/>.</summary>
public sealed class TenantContext : ITenantContext
{
    /// <inheritdoc />
    public Guid? TenantId { get; private set; }

    /// <inheritdoc />
    public bool IsResolved => TenantId.HasValue;

    /// <summary>Sets the current tenant (e.g. for background work or public endpoints resolving the tenant from a batch code).</summary>
    public void SetTenant(Guid tenantId) => TenantId = tenantId;
}
