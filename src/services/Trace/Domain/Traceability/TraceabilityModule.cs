using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Trace.Domain.Traceability;

/// <summary>Traceability bounded context. Empty in the scaffold.</summary>
public sealed class TraceabilityModule : IModule
{
    /// <inheritdoc />
    public void Register(IServiceCollection services, IConfiguration configuration)
    {
    }
}
