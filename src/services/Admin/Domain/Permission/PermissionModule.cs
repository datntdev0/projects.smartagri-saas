using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Admin.Domain.Permission;

/// <summary>Permission bounded context of the Admin service.</summary>
public sealed class PermissionModule : IModule
{
    /// <inheritdoc />
    public void Register(IServiceCollection services, IConfiguration configuration)
    {
    }
}
