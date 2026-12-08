using System.Text.RegularExpressions;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using Npgsql;
using Smartagri.Admin.Domain.Persistence;
using Smartagri.Coop.Domain.Persistence;
using Smartagri.Farm.Domain.Persistence;
using Smartagri.Trace.Domain.Persistence;

namespace Smartagri.Migrator.Steps;

/// <summary>Grants the runtime application role access to the service schemas (current and future objects).</summary>
public sealed partial class AppRoleGrantsStep(
    OwnerConnection connection,
    IOptions<MigratorOptions> options,
    ILogger<AppRoleGrantsStep> logger) : IMigrationStep
{
    private static readonly string[] Schemas = [
        AdminDbContext.Schema,
        CoopDbContext.SchemaName,
        FarmDbContext.SchemaName,
        TraceMartenConfiguration.SchemaName,
    ];

    /// <inheritdoc />
    public string Name => "Grants for the application role";

    /// <inheritdoc />
    public async Task RunAsync(CancellationToken cancellationToken)
    {
        var appRole = Quote(options.Value.AppRole);
        var owner = new NpgsqlConnectionStringBuilder(connection.Value).Username
            ?? throw new InvalidOperationException("The owner connection string has no Username.");
        var ownerRole = Quote(owner);

        await using var db = new NpgsqlConnection(connection.Value);
        await db.OpenAsync(cancellationToken);
        await using var tx = await db.BeginTransactionAsync(cancellationToken);

        foreach (var schema in Schemas)
        {
            var s = Quote(schema);
            string[] statements =
            [
                $"GRANT USAGE ON SCHEMA {s} TO {appRole}",
                $"GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA {s} TO {appRole}",
                $"GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA {s} TO {appRole}",
                $"GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA {s} TO {appRole}",
                $"ALTER DEFAULT PRIVILEGES FOR ROLE {ownerRole} IN SCHEMA {s} GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO {appRole}",
                $"ALTER DEFAULT PRIVILEGES FOR ROLE {ownerRole} IN SCHEMA {s} GRANT USAGE, SELECT ON SEQUENCES TO {appRole}",
                $"ALTER DEFAULT PRIVILEGES FOR ROLE {ownerRole} IN SCHEMA {s} GRANT EXECUTE ON FUNCTIONS TO {appRole}",
            ];

            foreach (var sql in statements)
            {
                await using var command = new NpgsqlCommand(sql, db, tx);
                await command.ExecuteNonQueryAsync(cancellationToken);
            }

            logger.LogInformation("Granted {Role} access to schema {Schema}", options.Value.AppRole, schema);
        }

        await tx.CommitAsync(cancellationToken);
    }

    // DDL cannot be parameterized: validate the identifier strictly, then quote it.
    private static string Quote(string identifier)
    {
        if (!IdentifierPattern().IsMatch(identifier))
        {
            throw new InvalidOperationException($"Invalid PostgreSQL identifier '{identifier}'.");
        }

        return $"\"{identifier}\"";
    }

    [GeneratedRegex("^[A-Za-z_][A-Za-z0-9_-]{0,62}$")]
    private static partial Regex IdentifierPattern();
}
