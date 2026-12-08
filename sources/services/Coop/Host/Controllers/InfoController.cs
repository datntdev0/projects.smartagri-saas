using System.Reflection;
using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Smartagri.Coop.Contracts.Info;

namespace Smartagri.Coop.Host.Controllers;

/// <summary>Service identification endpoint.</summary>
[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/info")]
[AllowAnonymous]
public sealed class InfoController : ControllerBase
{
    private static readonly string Version =
        typeof(InfoController).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion
        ?? "0.0.0";

    /// <summary>Returns the service name and version.</summary>
    [HttpGet(Name = "GetInfo")]
    [ProducesResponseType<ServiceInfoResponse>(StatusCodes.Status200OK)]
    public ActionResult<ServiceInfoResponse> Get() => new ServiceInfoResponse("coop", Version);
}
