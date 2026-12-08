using Xunit;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;
using Smartagri.Trace.Domain.Traceability;

namespace Smartagri.Trace.Tests;

public class ModuleDiscoveryTests
{
    [Fact]
    public void DiscoversExactlyTheTraceModules()
    {
        var services = new ServiceCollection();

        services.AddModules(new ConfigurationBuilder().Build(), typeof(TraceabilityModule).Assembly);

        using var provider = services.BuildServiceProvider();
        var names = provider.GetRequiredService<IEnumerable<IModule>>()
            .Select(m => m.GetType().Name)
            .Order()
            .ToArray();

        Assert.Equal(["TraceabilityModule"], names);
    }
}
