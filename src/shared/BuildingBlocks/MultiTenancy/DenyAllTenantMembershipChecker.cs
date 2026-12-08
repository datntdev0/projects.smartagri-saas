namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>
/// Fail-closed PLACEHOLDER <see cref="ITenantMembershipChecker"/> that denies everything: no user is a member of any tenant.
/// Registered with <c>TryAdd</c> by <see cref="TenantResolutionExtensions.AddMultiTenancy"/>; a real checker registered
/// later replaces it.
/// </summary>
public sealed class DenyAllTenantMembershipChecker : ITenantMembershipChecker
{
    /// <inheritdoc />
    public Task<bool> IsActiveMemberAsync(Guid userId, Guid tenantId, CancellationToken cancellationToken)
        => Task.FromResult(false);
}
