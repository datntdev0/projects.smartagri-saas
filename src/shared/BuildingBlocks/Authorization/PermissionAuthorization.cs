using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.BuildingBlocks.Authorization;

/// <summary>Resolves a user's effective permissions in a tenant (union of direct and role grants). Owned by Admin; cached.</summary>
public interface IPermissionResolver
{
    /// <summary>Returns the effective permission names of <paramref name="userId"/> within <paramref name="tenantId"/>.</summary>
    Task<IReadOnlySet<string>> GetEffectivePermissionsAsync(Guid userId, Guid tenantId, CancellationToken cancellationToken);
}

/// <summary>Requirement that the user holds <see cref="Permission"/>.</summary>
public sealed class PermissionRequirement(string permission) : IAuthorizationRequirement
{
    /// <summary>The required permission name.</summary>
    public string Permission { get; } = permission;
}

/// <summary>Creates <c>Permission:*</c> policies on demand; defers all other names to the default provider.</summary>
public sealed class PermissionPolicyProvider(IOptions<AuthorizationOptions> options) : DefaultAuthorizationPolicyProvider(options)
{
    /// <inheritdoc />
    public override async Task<AuthorizationPolicy?> GetPolicyAsync(string policyName)
    {
        if (policyName.StartsWith(RequirePermissionAttribute.PolicyPrefix, StringComparison.Ordinal))
        {
            return new AuthorizationPolicyBuilder()
                .RequireAuthenticatedUser()
                .AddRequirements(new PermissionRequirement(policyName[RequirePermissionAttribute.PolicyPrefix.Length..]))
                .Build();
        }

        return await base.GetPolicyAsync(policyName);
    }
}

/// <summary>Succeeds when <see cref="IPermissionResolver"/> returns the required permission for the current user and tenant.</summary>
public sealed class PermissionAuthorizationHandler(IPermissionResolver resolver, ITenantContext tenantContext)
    : AuthorizationHandler<PermissionRequirement>
{
    /// <inheritdoc />
    protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context, PermissionRequirement requirement)
    {
        var userIdValue = context.User.FindFirstValue("sub") ?? context.User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(userIdValue, out var userId) || tenantContext.TenantId is not { } tenantId)
        {
            return;
        }

        var cancellationToken = (context.Resource as HttpContext)?.RequestAborted ?? CancellationToken.None;
        var permissions = await resolver.GetEffectivePermissionsAsync(userId, tenantId, cancellationToken);
        if (permissions.Contains(requirement.Permission))
        {
            context.Succeed(requirement);
        }
    }
}

/// <summary>Registration of permission-based authorization.</summary>
public static class PermissionAuthorizationExtensions
{
    /// <summary>
    /// Adds the dynamic permission policy provider and handler. Registers the fail-closed placeholder
    /// <see cref="DenyAllPermissionResolver"/> with <c>TryAdd</c>; a real <see cref="IPermissionResolver"/> registered afterwards
    /// replaces it. The service must also call <c>AddMultiTenancy()</c>.
    /// </summary>
    public static IServiceCollection AddPermissionAuthorization(this IServiceCollection services)
    {
        services.AddAuthorization();
        services.AddSingleton<IAuthorizationPolicyProvider, PermissionPolicyProvider>();
        services.AddScoped<IAuthorizationHandler, PermissionAuthorizationHandler>();
        services.TryAddSingleton<IPermissionResolver, DenyAllPermissionResolver>();
        return services;
    }
}

