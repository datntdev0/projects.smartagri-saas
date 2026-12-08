namespace Smartagri.Migrator;

/// <summary>Holds the owner connection string resolved at startup.</summary>
/// <param name="Value">The <c>smartagri-owner</c> connection string.</param>
public sealed record OwnerConnection(string Value);
