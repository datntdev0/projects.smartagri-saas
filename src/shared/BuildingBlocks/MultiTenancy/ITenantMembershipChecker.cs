namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>
/// Checks that a user is an active member of a tenant. Admin owns the data; Coop/Farm query Admin (cached),
/// Trace uses its own event-fed copy. <c>AddMultiTenancy()</c> registers only a fail-closed placeholder (<see cref="DenyAllTenantMembershipChecker"/>) with <c>TryAdd</c>.
/// </summary>
public interface ITenantMembershipChecker
{
    /// <summary>Returns <c>true</c> when <paramref name="userId"/> is an active member of <paramref name="tenantId"/>.</summary>
    Task<bool> IsActiveMemberAsync(Guid userId, Guid tenantId, CancellationToken cancellationToken);
}

