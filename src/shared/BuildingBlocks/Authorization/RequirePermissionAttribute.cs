using Microsoft.AspNetCore.Authorization;

namespace Smartagri.BuildingBlocks.Authorization;

/// <summary>Requires the named permission (direct or via role) for the endpoint.</summary>
/// <param name="permission">The permission name, e.g. <c>farm.plots.read</c>.</param>
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method, AllowMultiple = true)]
public sealed class RequirePermissionAttribute(string permission) : Attribute, IAuthorizeData
{
    /// <summary>Prefix of dynamic permission policy names.</summary>
    public const string PolicyPrefix = "Permission:";

    /// <summary>The required permission.</summary>
    public string Permission { get; } = permission;

    /// <inheritdoc />
    public string? Policy { get => PolicyPrefix + Permission; set => throw new NotSupportedException(); }

    /// <inheritdoc />
    public string? Roles { get; set; }

    /// <inheritdoc />
    public string? AuthenticationSchemes { get; set; }
}
