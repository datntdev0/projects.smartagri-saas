namespace Smartagri.Trace.Contracts.Permissions;

/// <summary>Permission catalog of the Trace service. Seeded by the Migrator from <see cref="All"/>.</summary>
public static class TracePermissions
{
    /// <summary>All permissions defined by the Trace service.</summary>
    public static IReadOnlyList<string> All { get; } = [];
}
