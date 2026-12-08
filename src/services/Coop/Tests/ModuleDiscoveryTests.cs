using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.Coop.Domain.Inventory;

namespace Smartagri.Coop.Tests;

public class ModuleDiscoveryTests
{
    [Fact]
    public void AddModulesDiscoversExactlyTheCoopModules()
    {
        var services = new ServiceCollection();
        services.AddModules(new ConfigurationBuilder().Build(), typeof(InventoryModule).Assembly);

        using var provider = services.BuildServiceProvider();
        var names = provider.GetRequiredService<IEnumerable<IModule>>()
            .Select(m => m.GetType().Name)
            .Order(StringComparer.Ordinal)
            .ToArray();

        Assert.Equal(["AccountingModule", "InventoryModule", "TradingModule"], names);
    }
}
