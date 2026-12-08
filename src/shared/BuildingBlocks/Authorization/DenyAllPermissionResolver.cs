namespace Smartagri.BuildingBlocks.Authorization;

/// <summary>
/// Fail-closed PLACEHOLDER <see cref="IPermissionResolver"/> that denies everything: every user has no permissions.
/// Registered with <c>TryAdd</c> by <see cref="PermissionAuthorizationExtensions.AddPermissionAuthorization"/> so the
/// authorization handler can be constructed; a real resolver registered later replaces it.
/// </summary>
public sealed class DenyAllPermissionResolver : IPermissionResolver
{
    private static readonly IReadOnlySet<string> None = new HashSet<string>();

    /// <inheritdoc />
    public Task<IReadOnlySet<string>> GetEffectivePermissionsAsync(Guid userId, Guid tenantId, CancellationToken cancellationToken)
        => Task.FromResult(None);
}

