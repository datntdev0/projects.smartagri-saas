using JasperFx;
using Marten;
using Microsoft.Extensions.Logging;
using Smartagri.Trace.Domain.Persistence;

namespace Smartagri.Migrator.Steps;

/// <summary>Creates / updates the Marten schema (<c>app_trace</c>) of the Trace service.</summary>
public sealed class TraceMartenSchemaStep(OwnerConnection connection, ILogger<TraceMartenSchemaStep> logger) : IMigrationStep
{
    /// <inheritdoc />
    public string Name => "Marten schema (trace)";

    /// <inheritdoc />
    public async Task RunAsync(CancellationToken cancellationToken)
    {
        using var store = DocumentStore.For(options =>
        {
            TraceMartenConfiguration.Configure(options, connection.Value);

            // The service configuration uses AutoCreate.None; the Migrator is the only component allowed to change schema.
            options.AutoCreateSchemaObjects = AutoCreate.CreateOrUpdate;

            // Marten only provisions the event store tables (mt_events, mt_streams, ...) once at least one event type is
            // registered. Trace has no events yet, so register a marker to guarantee the tables exist. It is never appended.
            options.Events.AddEventType<TraceEventStoreMarker>();
        });

        logger.LogInformation("Applying Marten schema changes to schema {Schema}", TraceMartenConfiguration.SchemaName);
        await store.Storage.ApplyAllConfiguredChangesToDatabaseAsync();
    }
}

/// <summary>Marker event type that activates the Marten event store during schema provisioning. Never persisted.</summary>
public sealed record TraceEventStoreMarker;
