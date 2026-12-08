using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.Farm.Domain.Persistence;
using Xunit;

namespace Smartagri.Farm.Tests;

public class ModuleDiscoveryTests
{
    [Fact]
    public void AddModulesDiscoversExactlyTheFarmModules()
    {
        var services = new ServiceCollection();

        services.AddModules(new ConfigurationBuilder().Build(), typeof(FarmDbContext).Assembly);

        using var provider = services.BuildServiceProvider();
        var names = provider.GetRequiredService<IEnumerable<IModule>>()
            .Select(m => m.GetType().Name)
            .Order(StringComparer.Ordinal)
            .ToArray();

        Assert.Equal(["CultivationModule", "LogbookModule"], names);
    }
}
