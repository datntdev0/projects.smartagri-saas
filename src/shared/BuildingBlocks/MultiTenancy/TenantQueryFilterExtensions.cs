using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;

namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>EF Core helpers for tenant isolation.</summary>
public static class TenantQueryFilterExtensions
{
    /// <summary>
    /// Adds a global query filter <c>e.TenantId == tenantContext.TenantId</c> to every <see cref="ITenantOwned"/> entity.
    /// Pass the DbContext's own <see cref="ITenantContext"/> field so the filter is evaluated per query.
    /// </summary>
    public static ModelBuilder ApplyTenantQueryFilters(this ModelBuilder modelBuilder, ITenantContext tenantContext)
    {
        ArgumentNullException.ThrowIfNull(tenantContext);

        foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                     .Where(t => t.BaseType is null && typeof(ITenantOwned).IsAssignableFrom(t.ClrType)))
        {
            var parameter = Expression.Parameter(entityType.ClrType, "e");
            var tenantId = Expression.Property(parameter, nameof(ITenantOwned.TenantId));
            var current = Expression.Property(Expression.Constant(tenantContext), nameof(ITenantContext.TenantId));
            var body = Expression.Equal(Expression.Convert(tenantId, typeof(Guid?)), current);
            entityType.SetQueryFilter(Expression.Lambda(body, parameter));
        }

        return modelBuilder;
    }
}
