namespace Smartagri.Admin.Contracts.Permissions;

/// <summary>Permission catalog of the Admin service (seeded by the Migrator from <see cref="All"/>).</summary>
public static class AdminPermissions
{
    /// <summary>All permission names defined by the Admin service.</summary>
    public static IReadOnlyList<string> All { get; } = [];
}
