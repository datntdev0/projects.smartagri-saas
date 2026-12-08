using System.Reflection;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace Smartagri.BuildingBlocks.Modules;

/// <summary>Module discovery and registration.</summary>
public static class ModuleExtensions
{
    /// <summary>
    /// Scans <paramref name="assemblies"/> for concrete <see cref="IModule"/> implementations, instantiates each,
    /// invokes <see cref="IModule.Register"/>, and exposes the discovered modules as singleton <c>IEnumerable&lt;IModule&gt;</c>.
    /// </summary>
    public static IServiceCollection AddModules(
        this IServiceCollection services,
        IConfiguration configuration,
        params Assembly[] assemblies)
    {
        ArgumentNullException.ThrowIfNull(services);
        ArgumentNullException.ThrowIfNull(configuration);
        ArgumentNullException.ThrowIfNull(assemblies);

        var modules = assemblies
            .Distinct()
            .SelectMany(a => a.GetTypes())
            .Where(t => t is { IsAbstract: false, IsInterface: false } && typeof(IModule).IsAssignableFrom(t))
            .OrderBy(t => t.FullName, StringComparer.Ordinal)
            .Select(t => (IModule)Activator.CreateInstance(t)!)
            .ToList();

        foreach (var module in modules)
        {
            module.Register(services, configuration);
        }

        services.TryAddSingleton<IEnumerable<IModule>>(modules.AsReadOnly());
        return services;
    }
}
