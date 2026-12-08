namespace Smartagri.Migrator;

/// <summary>Settings bound from the <c>Migrator</c> configuration section.</summary>
public sealed class MigratorOptions
{
    /// <summary>Name of the connection string used by every step (owner role, DDL capable).</summary>
    public const string OwnerConnectionName = "smartagri-owner";

    /// <summary>Database role used by the services at runtime; receives DML grants.</summary>
    public string AppRole { get; set; } = "smartagri_app";

    /// <summary>Per-client settings keyed by OpenIddict client id.</summary>
    public Dictionary<string, ClientOptions> Clients { get; set; } = [];
}

/// <summary>Settings of one OpenIddict client.</summary>
public sealed class ClientOptions
{
    /// <summary>Base URL of the front-end application; redirect URIs are derived from it.</summary>
    public string? BaseUrl { get; set; }
}
