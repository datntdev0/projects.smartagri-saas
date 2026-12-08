using Microsoft.Extensions.Logging;
using Smartagri.Admin.Contracts.Permissions;
using Smartagri.Coop.Contracts.Permissions;
using Smartagri.Farm.Contracts.Permissions;
using Smartagri.Trace.Contracts.Permissions;

namespace Smartagri.Migrator.Steps;

/// <summary>Collects the permission catalog of every service.</summary>
public sealed class PermissionCatalogStep(ILogger<PermissionCatalogStep> logger) : IMigrationStep
{
    /// <inheritdoc />
    public string Name => "Permission catalog";

    /// <inheritdoc />
    public Task RunAsync(CancellationToken cancellationToken)
    {
        var permissions = AdminPermissions.All
            .Concat(CoopPermissions.All)
            .Concat(FarmPermissions.All)
            .Concat(TracePermissions.All)
            .Distinct(StringComparer.Ordinal)
            .ToList();

        logger.LogInformation("Collected {Count} permission(s) from Admin, Coop, Farm and Trace", permissions.Count);

        // TODO: persist into the admin permission catalog once it exists
        return Task.CompletedTask;
    }
}
