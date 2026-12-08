using System.Reflection;
using Asp.Versioning;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Smartagri.Trace.Contracts.Info;

namespace Smartagri.Trace.Host.Controllers;

[ApiController]
[ApiVersion(1.0)]
[Route("api/v{version:apiVersion}/info")]
[AllowAnonymous]
public sealed class InfoController : ControllerBase
{
    private static readonly string Version =
        typeof(InfoController).Assembly.GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion
        ?? typeof(InfoController).Assembly.GetName().Version?.ToString()
        ?? "unknown";

    [HttpGet(Name = "GetInfo")]
    [ProducesResponseType<ServiceInfoResponse>(StatusCodes.Status200OK)]
    public ActionResult<ServiceInfoResponse> Get() => new ServiceInfoResponse("trace", Version);
}
