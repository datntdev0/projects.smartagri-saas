using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using OpenIddict.Abstractions;
using static OpenIddict.Abstractions.OpenIddictConstants;

namespace Smartagri.Migrator.Steps;

/// <summary>Creates or updates the public OpenIddict clients of the front-end applications.</summary>
public sealed class OpenIddictClientsStep(
    IOpenIddictApplicationManager manager,
    IOptions<MigratorOptions> options,
    ILogger<OpenIddictClientsStep> logger) : IMigrationStep
{
    private static readonly Dictionary<string, (string DisplayName, string DefaultBaseUrl)> Clients = new()
    {
        ["app-admin"] = ("Smartagri Admin", "http://localhost:4200"),
        ["app-farm"] = ("Smartagri Farm", "http://localhost:5174"),
    };

    /// <inheritdoc />
    public string Name => "OpenIddict clients";

    /// <inheritdoc />
    public async Task RunAsync(CancellationToken cancellationToken)
    {
        foreach (var (clientId, (displayName, defaultBaseUrl)) in Clients)
        {
            var baseUrl = options.Value.Clients.TryGetValue(clientId, out var client) && !string.IsNullOrWhiteSpace(client.BaseUrl)
                ? client.BaseUrl
                : defaultBaseUrl;

            var descriptor = BuildDescriptor(clientId, displayName, baseUrl.TrimEnd('/'));

            var existing = await manager.FindByClientIdAsync(clientId, cancellationToken);
            if (existing is null)
            {
                await manager.CreateAsync(descriptor, cancellationToken);
                logger.LogInformation("Created OpenIddict client {ClientId} ({BaseUrl})", clientId, baseUrl);
            }
            else
            {
                await manager.UpdateAsync(existing, descriptor, cancellationToken);
                logger.LogInformation("Updated OpenIddict client {ClientId} ({BaseUrl})", clientId, baseUrl);
            }
        }
    }

    private static OpenIddictApplicationDescriptor BuildDescriptor(string clientId, string displayName, string baseUrl)
    {
        var descriptor = new OpenIddictApplicationDescriptor
        {
            ClientId = clientId,
            ClientType = ClientTypes.Public,
            ConsentType = ConsentTypes.Implicit,
            DisplayName = displayName,
        };

        descriptor.RedirectUris.Add(new Uri($"{baseUrl}/auth/callback"));
        descriptor.PostLogoutRedirectUris.Add(new Uri($"{baseUrl}/"));

        foreach (var permission in new[]
        {
            Permissions.Endpoints.Authorization,
            Permissions.Endpoints.Token,
            Permissions.Endpoints.EndSession,
            Permissions.GrantTypes.AuthorizationCode,
            Permissions.GrantTypes.RefreshToken,
            Permissions.ResponseTypes.Code,
            Permissions.Scopes.Email,
            Permissions.Scopes.Profile,
            Permissions.Prefixes.Scope + Scopes.OpenId,
            Permissions.Prefixes.Scope + Scopes.OfflineAccess,
            Permissions.Prefixes.Scope + "api",
        })
        {
            descriptor.Permissions.Add(permission);
        }

        descriptor.Requirements.Add(Requirements.Features.ProofKeyForCodeExchange);
        return descriptor;
    }
}
