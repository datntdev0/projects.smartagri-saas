using System.Reflection;
using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Smartagri.Admin.Contracts.Info;

namespace Smartagri.Admin.Host.Controllers;

/// <summary>Service information endpoint.</summary>
[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/info")]
[AllowAnonymous]
public sealed class InfoController : ControllerBase
{
    /// <summary>Returns the service name and version.</summary>
    [HttpGet]
    [ProducesResponseType<ServiceInfoResponse>(StatusCodes.Status200OK)]
    public ActionResult<ServiceInfoResponse> Get()
    {
        var version = typeof(InfoController).Assembly
            .GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion ?? "0.0.0";
        return new ServiceInfoResponse("admin", version);
    }
}
