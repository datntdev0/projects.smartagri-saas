using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Smartagri.BuildingBlocks.Modules;

namespace Smartagri.Admin.Domain.Membership;

/// <summary>Membership bounded context of the Admin service.</summary>
public sealed class MembershipModule : IModule
{
    /// <inheritdoc />
    public void Register(IServiceCollection services, IConfiguration configuration)
    {
    }
}
