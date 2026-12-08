namespace Smartagri.Coop.Contracts.Info;

/// <summary>Response of <c>GET /api/v1/info</c>.</summary>
/// <param name="Service">Service name.</param>
/// <param name="Version">Assembly informational version of the service host.</param>
public sealed record ServiceInfoResponse(string Service, string Version);
