using JasperFx;
using JasperFx.MultiTenancy;
using Marten;

namespace Smartagri.Trace.Domain.Persistence;

/// <summary>
/// Marten configuration of the Trace service (event sourcing, schema <c>app_trace</c>, conjoined multi-tenancy).
/// Shared by the Host and the Migrator, which calls <c>ApplyAllConfiguredChangesToDatabaseAsync()</c> with the owner
/// connection string. The Host never creates or alters schema objects.
/// </summary>
public static class TraceMartenConfiguration
{
    /// <summary>Name of the PostgreSQL schema owned by the Trace service.</summary>
    public const string SchemaName = "app_trace";

    /// <summary>Applies the Trace Marten configuration to <paramref name="options"/>.</summary>
    public static void Configure(StoreOptions options, string connectionString)
    {
        ArgumentNullException.ThrowIfNull(options);
        ArgumentException.ThrowIfNullOrWhiteSpace(connectionString);

        options.Connection(connectionString);

        options.DatabaseSchemaName = SchemaName;
        options.Events.DatabaseSchemaName = SchemaName;

        options.Policies.AllDocumentsAreMultiTenanted();
        options.Events.TenancyStyle = TenancyStyle.Conjoined;

        // Schema changes are applied by the Migrator only.
        options.AutoCreateSchemaObjects = AutoCreate.None;
    }
}
