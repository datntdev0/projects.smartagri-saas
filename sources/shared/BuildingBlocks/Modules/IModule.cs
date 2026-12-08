using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Smartagri.BuildingBlocks.Modules;

/// <summary>
/// A bounded-context module of a service. Implementations are discovered by assembly scanning
/// (see <see cref="ModuleExtensions.AddModules"/>) and must have a public parameterless constructor.
/// </summary>
public interface IModule
{
    /// <summary>Registers the module's services into the DI container.</summary>
    void Register(IServiceCollection services, IConfiguration configuration);
}
