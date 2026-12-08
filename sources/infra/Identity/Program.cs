using System.Security.Claims;
using Microsoft.AspNetCore;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OpenIddict.Abstractions;
using OpenIddict.Server.AspNetCore;
using Smartagri.Admin.Domain.Persistence;
using static OpenIddict.Abstractions.OpenIddictConstants;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults();
builder.Services.AddRazorPages();

// The IdP is tenant-agnostic: AdminDbContext is built without an ITenantContext, and the schema is never migrated here.
builder.Services.AddDbContext<AdminDbContext>(options =>
{
    var connectionString = builder.Configuration.GetConnectionString("smartagri")
        ?? throw new InvalidOperationException("Connection string 'smartagri' is not configured.");
    AdminDbContextOptions.Configure(options, connectionString);
});

builder.Services
    .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options => options.LoginPath = "/Account/Login");
builder.Services.AddAuthorization();

builder.Services
    .AddOpenIddict()
    .AddCore(options => options.UseEntityFrameworkCore().UseDbContext<AdminDbContext>())
    .AddServer(options =>
    {
        options.SetIssuer(new Uri(builder.Configuration["Identity:Issuer"] ?? "http://localhost:5001/"));

        options.SetAuthorizationEndpointUris("connect/authorize")
            .SetTokenEndpointUris("connect/token")
            .SetEndSessionEndpointUris("connect/logout")
            .SetUserInfoEndpointUris("connect/userinfo");

        options.AllowAuthorizationCodeFlow().RequireProofKeyForCodeExchange()
            .AllowRefreshTokenFlow()
            .AllowClientCredentialsFlow();

        options.RegisterScopes(Scopes.OpenId, Scopes.Profile, Scopes.Email, Scopes.OfflineAccess, "api");

        // Local development keys; replace with real certificates before any non-local deployment.
        options.AddDevelopmentEncryptionCertificate().AddDevelopmentSigningCertificate();
        // Access tokens stay plain JWTs so the services can validate them.
        options.DisableAccessTokenEncryption();

        var aspNetCore = options.UseAspNetCore()
            .EnableAuthorizationEndpointPassthrough()
            .EnableTokenEndpointPassthrough()
            .EnableEndSessionEndpointPassthrough()
            .EnableUserInfoEndpointPassthrough();

        if (builder.Environment.IsDevelopment())
        {
            aspNetCore.DisableTransportSecurityRequirement();
        }
    });

var app = builder.Build();

app.UseStaticFiles();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

app.MapRazorPages();

app.MapMethods("connect/authorize", [HttpMethods.Get, HttpMethods.Post], async (HttpContext context) =>
{
    var request = context.GetOpenIddictServerRequest()
        ?? throw new InvalidOperationException("The OpenID Connect request cannot be retrieved.");

    var result = await context.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);
    if (!result.Succeeded)
    {
        var parameters = context.Request.HasFormContentType
            ? context.Request.Form.Where(p => p.Key != Parameters.Prompt).ToList()
            : context.Request.Query.Where(p => p.Key != Parameters.Prompt).ToList();

        return Results.Challenge(
            new AuthenticationProperties
            {
                RedirectUri = context.Request.PathBase + context.Request.Path + QueryString.Create(parameters),
            },
            [CookieAuthenticationDefaults.AuthenticationScheme]);
    }

    var userName = result.Principal!.FindFirstValue(ClaimTypes.NameIdentifier)
        ?? throw new InvalidOperationException("The signed-in user has no identifier.");

    var identity = new ClaimsIdentity(
        TokenValidationParameters.DefaultAuthenticationType,
        Claims.Name,
        Claims.Role);
    identity.SetClaim(Claims.Subject, userName).SetClaim(Claims.Name, userName);

    var principal = new ClaimsPrincipal(identity);
    principal.SetScopes(request.GetScopes());
    principal.SetDestinations(static claim => [Destinations.AccessToken, Destinations.IdentityToken]);

    return Results.SignIn(principal, authenticationScheme: OpenIddictServerAspNetCoreDefaults.AuthenticationScheme);
});

app.MapMethods("connect/token", [HttpMethods.Post], async (HttpContext context) =>
{
    var request = context.GetOpenIddictServerRequest()
        ?? throw new InvalidOperationException("The OpenID Connect request cannot be retrieved.");

    if (request.IsClientCredentialsGrantType())
    {
        // The application is validated by OpenIddict; the client id is the subject of the machine principal.
        var identity = new ClaimsIdentity(TokenValidationParameters.DefaultAuthenticationType, Claims.Name, Claims.Role);
        identity.SetClaim(Claims.Subject, request.ClientId);

        var clientPrincipal = new ClaimsPrincipal(identity);
        clientPrincipal.SetScopes(request.GetScopes());
        clientPrincipal.SetDestinations(static claim => [Destinations.AccessToken]);
        return Results.SignIn(clientPrincipal, authenticationScheme: OpenIddictServerAspNetCoreDefaults.AuthenticationScheme);
    }

    if (request.IsAuthorizationCodeGrantType() || request.IsRefreshTokenGrantType())
    {
        var result = await context.AuthenticateAsync(OpenIddictServerAspNetCoreDefaults.AuthenticationScheme);
        return Results.SignIn(result.Principal!, authenticationScheme: OpenIddictServerAspNetCoreDefaults.AuthenticationScheme);
    }

    throw new InvalidOperationException("The specified grant type is not supported.");
});

app.MapMethods("connect/logout", [HttpMethods.Get, HttpMethods.Post], async (HttpContext context) =>
{
    await context.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

    // OpenIddict validates post_logout_redirect_uri and redirects after the OpenIddict sign-out.
    return Results.SignOut(
        new AuthenticationProperties { RedirectUri = "/" },
        [OpenIddictServerAspNetCoreDefaults.AuthenticationScheme]);
});

app.MapMethods("connect/userinfo", [HttpMethods.Get, HttpMethods.Post], async (HttpContext context) =>
{
    var result = await context.AuthenticateAsync(OpenIddictServerAspNetCoreDefaults.AuthenticationScheme);
    if (!result.Succeeded)
    {
        return Results.Challenge(authenticationSchemes: [OpenIddictServerAspNetCoreDefaults.AuthenticationScheme]);
    }

    var claims = new Dictionary<string, object>(StringComparer.Ordinal)
    {
        [Claims.Subject] = result.Principal!.GetClaim(Claims.Subject)!,
    };
    if (result.Principal!.GetClaim(Claims.Name) is { } name && result.Principal.HasScope(Scopes.Profile))
    {
        claims[Claims.Name] = name;
    }

    return Results.Json(claims);
});

app.MapDefaultEndpoints();

app.Run();
