namespace Smartagri.Farm.Contracts.Permissions;

/// <summary>Catalog of permissions owned by the Farm service. Seeded into the Admin catalog by the Migrator.</summary>
public static class FarmPermissions
{
    /// <summary>All permission names defined by the Farm service.</summary>
    public static IReadOnlyList<string> All { get; } = [];
}
