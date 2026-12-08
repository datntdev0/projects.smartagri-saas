using Microsoft.EntityFrameworkCore;
using Smartagri.BuildingBlocks.MultiTenancy;

namespace Smartagri.Admin.Tests;

public class TenantQueryFilterTests
{
    [Fact]
    public void QueryFilterIsEvaluatedPerContextInstance()
    {
        const int tenantA = 1001;
        const int tenantB = 2002;

        // Both contexts share the cached EF model; the first one must not pin its tenant for the second.
        using var contextA = CreateContext(tenantA);
        using var contextB = CreateContext(tenantB);
        using var contextNone = CreateContext(null);

        Assert.Contains("1001", contextA.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.Contains("2002", contextB.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain("1001", contextB.Widgets.ToQueryString(), StringComparison.OrdinalIgnoreCase);
        Assert.Contains("WHERE", contextNone.Widgets.ToQueryString(), StringComparison.Ordinal);
    }

    private static WidgetContext CreateContext(int? tenantId)
    {
        var options = new DbContextOptionsBuilder<WidgetContext>()
            .UseNpgsql("Host=localhost;Database=unused")
            .Options;
        return new WidgetContext(options, new FakeTenantContext(tenantId));
    }

    private sealed class FakeTenantContext(int? tenantId) : ITenantContext
    {
        public int? TenantId { get; } = tenantId;

        public bool IsResolved => TenantId.HasValue;
    }

    private sealed class Widget : ITenantOwned
    {
        public int Id { get; set; }

        public int TenantId { get; set; }
    }

    private sealed class WidgetContext(DbContextOptions<WidgetContext> options, ITenantContext tenantContext)
        : TenantAwareDbContext(options, tenantContext)
    {
        public DbSet<Widget> Widgets => Set<Widget>();
    }
}

