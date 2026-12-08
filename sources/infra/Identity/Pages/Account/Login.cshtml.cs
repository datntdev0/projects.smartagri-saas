using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace Smartagri.Identity.Pages.Account;

/// <summary>
/// Server-rendered sign-in skeleton. There is no user store yet: in Development any non-empty user name is accepted with the
/// configured <c>Identity:DevPassword</c>; outside Development sign-in is unavailable.
/// </summary>
public sealed class LoginModel(IConfiguration configuration, IWebHostEnvironment environment) : PageModel
{
    /// <summary>Whether the development-only sign-in is enabled.</summary>
    public bool DevSignInEnabled => environment.IsDevelopment();

    /// <summary>Local URL to return to after sign-in.</summary>
    [BindProperty(SupportsGet = true)]
    public string? ReturnUrl { get; set; }

    /// <summary>User name.</summary>
    [BindProperty]
    public string? UserName { get; set; }

    /// <summary>Password.</summary>
    [BindProperty]
    public string? Password { get; set; }

    /// <summary>Error message shown on a failed attempt.</summary>
    public string? Error { get; private set; }

    /// <summary>Renders the form.</summary>
    public void OnGet()
    {
    }

    /// <summary>Handles the form post.</summary>
    public async Task<IActionResult> OnPostAsync()
    {
        if (!DevSignInEnabled)
        {
            return NotFound();
        }

        var expected = configuration["Identity:DevPassword"] ?? "dev";
        if (string.IsNullOrWhiteSpace(UserName) || !FixedTimeEquals(Password ?? string.Empty, expected))
        {
            Error = "Invalid user name or password.";
            return Page();
        }

        var identity = new ClaimsIdentity(
            [new Claim(ClaimTypes.NameIdentifier, UserName.Trim()), new Claim(ClaimTypes.Name, UserName.Trim())],
            CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(identity));

        return LocalRedirect(Url.IsLocalUrl(ReturnUrl) ? ReturnUrl : "/");
    }

    private static bool FixedTimeEquals(string left, string right)
        => CryptographicOperations.FixedTimeEquals(SHA256.HashData(Encoding.UTF8.GetBytes(left)), SHA256.HashData(Encoding.UTF8.GetBytes(right)));
}
