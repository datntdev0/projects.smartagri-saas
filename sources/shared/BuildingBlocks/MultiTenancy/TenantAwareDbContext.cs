using System.Reflection;
using Microsoft.EntityFrameworkCore;

namespace Smartagri.BuildingBlocks.MultiTenancy;

/// <summary>
/// Base <see cref="DbContext"/> that isolates <see cref="ITenantOwned"/> entities with a global query filter
/// <c>e.TenantId == CurrentTenantId</c>.
/// </summary>
/// <remarks>
/// The filter references the <see cref="CurrentTenantId"/> member of the context instance (not a captured tenant context),
/// so EF Core parameterises it per context instance even though the model is cached across instances.
/// Derived contexts configure their model by overriding <see cref="ConfigureModel"/>; filters are applied afterwards.
/// </remarks>
/// <param name="options">Context options.</param>
/// <param name="tenantContext">Current tenant; <c>null</c> at design time and in tools, in which case no tenant is matched.</param>
public abstract class TenantAwareDbContext(DbContextOptions options, ITenantContext? tenantContext = null)
    : DbContext(options)
{
    private static readonly MethodInfo ApplyFilterMethod =
        typeof(TenantAwareDbContext).GetMethod(nameof(ApplyFilter), BindingFlags.Instance | BindingFlags.NonPublic)!;

    /// <summary>The tenant of the current scope, or <c>null</c> when none is resolved (the filter then matches no rows).</summary>
    protected Guid? CurrentTenantId => tenantContext?.TenantId;

    /// <summary>Configures the model (schema, entity configurations). Called before the tenant query filters are applied.</summary>
    protected virtual void ConfigureModel(ModelBuilder modelBuilder)
    {
    }

    /// <inheritdoc />
    protected sealed override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        ConfigureModel(modelBuilder);

        foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                     .Where(t => t.BaseType is null && !t.IsOwned() && typeof(ITenantOwned).IsAssignableFrom(t.ClrType))
                     .ToList())
        {
            ApplyFilterMethod.MakeGenericMethod(entityType.ClrType).Invoke(this, [modelBuilder]);
        }
    }

    private void ApplyFilter<TEntity>(ModelBuilder modelBuilder)
        where TEntity : class, ITenantOwned
        => modelBuilder.Entity<TEntity>().HasQueryFilter(e => e.TenantId == CurrentTenantId);
}
