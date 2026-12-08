using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;
using System.Security.Claims;

namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>
/// Resolves the tenant from the <c>X-Tenant-Id</c> header and verifies the authenticated user is an active member.
/// Skips endpoints marked <see cref="IAllowAnonymous"/> or <see cref="TenantNotRequiredAttribute"/>.
/// </summary>
public sealed class TenantResolutionMiddleware(RequestDelegate next)
{
    /// <summary>Name of the request header carrying the tenant id.</summary>
    public const string HeaderName = "X-Tenant-Id";

    /// <summary>Executes the middleware.</summary>
    public async Task InvokeAsync(HttpContext context, ITenantContext tenantContext)
    {
        var endpoint = context.GetEndpoint();
        if (endpoint?.Metadata.GetMetadata<IAllowAnonymous>() is not null
            || endpoint?.Metadata.GetMetadata<TenantNotRequiredAttribute>() is not null)
        {
            await next(context);
            return;
        }

        if (!context.Request.Headers.TryGetValue(HeaderName, out var header)
            || !Guid.TryParse(header.ToString(), out var tenantId)
            || tenantId == Guid.Empty)
        {
            await WriteProblemAsync(context, StatusCodes.Status400BadRequest, "Invalid tenant",
                $"A valid GUID '{HeaderName}' header is required.");
            return;
        }

        var user = context.User;
        var userIdValue = user.FindFirstValue("sub") ?? user.FindFirstValue(ClaimTypes.NameIdentifier);
        if (user.Identity?.IsAuthenticated != true || !Guid.TryParse(userIdValue, out var userId))
        {
            await WriteProblemAsync(context, StatusCodes.Status403Forbidden, "Forbidden",
                "An authenticated user is required to access a tenant.");
            return;
        }

        var checker = context.RequestServices.GetService<ITenantMembershipChecker>();
        if (checker is null)
        {
            await WriteProblemAsync(context, StatusCodes.Status500InternalServerError, "Tenant checker not configured",
                $"No {nameof(ITenantMembershipChecker)} is registered; the service must provide one.");
            return;
        }

        if (!await checker.IsActiveMemberAsync(userId, tenantId, context.RequestAborted))
        {
            await WriteProblemAsync(context, StatusCodes.Status403Forbidden, "Forbidden",
                "The user is not an active member of the requested tenant.");
            return;
        }

        if (tenantContext is TenantContext concrete)
        {
            concrete.SetTenant(tenantId);
        }

        await next(context);
    }

    private static Task WriteProblemAsync(HttpContext context, int status, string title, string detail)
    {
        var problem = new ProblemDetails { Status = status, Title = title, Detail = detail };
        context.Response.StatusCode = status;
        return context.Response.WriteAsJsonAsync(problem, options: null, contentType: "application/problem+json");
    }
}

/// <summary>Registration helpers for tenant resolution.</summary>
public static class TenantResolutionExtensions
{
    /// <summary>Registers the scoped <see cref="ITenantContext"/>. Does NOT register an <see cref="ITenantMembershipChecker"/>.</summary>
    public static IServiceCollection AddMultiTenancy(this IServiceCollection services)
    {
        services.AddScoped<TenantContext>();
        services.AddScoped<ITenantContext>(sp => sp.GetRequiredService<TenantContext>());
        return services;
    }

    /// <summary>Adds <see cref="TenantResolutionMiddleware"/>; call after authentication and routing.</summary>
    public static IApplicationBuilder UseTenantResolution(this IApplicationBuilder app)
        => app.UseMiddleware<TenantResolutionMiddleware>();
}
