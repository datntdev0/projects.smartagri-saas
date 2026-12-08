using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.Admin.Domain.Persistence;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Admin.Tests;

public class ModuleDiscoveryTests
{
    [Fact]
    public void AddModulesDiscoversAllAdminModules()
    {
        var services = new ServiceCollection();
        services.AddModules(new ConfigurationBuilder().Build(), typeof(AdminDbContext).Assembly);

        using var provider = services.BuildServiceProvider();
        var names = provider.GetRequiredService<IEnumerable<IModule>>()
            .Select(m => m.GetType().Name)
            .Order(StringComparer.Ordinal)
            .ToArray();

        Assert.Equal(
            ["AuditingModule", "IdentityModule", "MembershipModule", "NotificationModule", "PermissionModule", "SubscriptionModule", "TenancyModule"],
            names);
    }
}
