using Microsoft.EntityFrameworkCore;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Admin.Tests;

public class TenantQueryFilterTests
{
    [Fact]
    public void QueryFilterIsEvaluatedPerContextInstance()
    {
        var tenantA = Guid.NewGuid();
        var tenantB = Guid.NewGuid();

        // Both contexts share the cached EF model; the first one must not pin its tenant for the second.
        using var contextA = CreateContext(tenantA);
        using var contextB = CreateContext(tenantB);
        using var contextNone = CreateContext(null);

        Assert.Contains(tenantA.ToString(), contextA.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.Contains(tenantB.ToString(), contextB.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(tenantA.ToString(), contextB.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.Contains("WHERE", contextNone.Widgets.ToQueryString(), StringComparison.Ordinal);
    }

    private static WidgetContext CreateContext(Guid? tenantId)
    {
        var options = new DbContextOptionsBuilder<WidgetContext>()
            .UseNpgsql("Host=localhost;Database=unused")
            .Options;
        return new WidgetContext(options, new FakeTenantContext(tenantId));
    }

    private sealed class FakeTenantContext(Guid? tenantId) : ITenantContext
    {
        public Guid? TenantId { get; } = tenantId;

        public bool IsResolved => TenantId.HasValue;
    }

    private sealed class Widget : ITenantOwned
    {
        public int Id { get; set; }

        public Guid TenantId { get; set; }
    }

    private sealed class WidgetContext(DbContextOptions<WidgetContext> options, ITenantContext tenantContext)
        : TenantAwareDbContext(options, tenantContext)
    {
        public DbSet<Widget> Widgets => Set<Widget>();
    }
}

