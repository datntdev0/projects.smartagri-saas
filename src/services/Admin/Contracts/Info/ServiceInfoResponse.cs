namespace Smartagri.Admin.Contracts.Info;

/// <summary>Basic information about the running service.</summary>
/// <param name="Service">Service name.</param>
/// <param name="Version">Assembly informational version.</param>
public sealed record ServiceInfoResponse(string Service, string Version);
