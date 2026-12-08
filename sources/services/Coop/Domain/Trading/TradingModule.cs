using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Coop.Domain.Trading;

/// <summary>The Trading bounded context of the Coop service.</summary>
public sealed class TradingModule : IModule
{
    /// <inheritdoc />
    public void Register(IServiceCollection services, IConfiguration configuration)
    {
        // Nothing to register yet.
    }
}
