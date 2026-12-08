namespace Smartagri.Coop.Contracts.Permissions;

/// <summary>Permission catalog of the Coop service. Seeded into Admin by the Migrator from <see cref="All"/>.</summary>
public static class CoopPermissions
{
    /// <summary>Every permission declared by Coop (empty in the scaffold).</summary>
    public static IReadOnlyList<string> All { get; } = [];
}
