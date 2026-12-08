using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Coop.Domain.Inventory;

/// <summary>The Inventory bounded context of the Coop service.</summary>
public sealed class InventoryModule : IModule
{
    /// <inheritdoc />
    public void Register(IServiceCollection services, IConfiguration configuration)
    {
        // Nothing to register yet.
    }
}
