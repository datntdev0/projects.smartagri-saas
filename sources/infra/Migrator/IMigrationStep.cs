namespace Smartagri.Migrator;

/// <summary>One idempotent step of the migration run. Steps run in registration order; any exception aborts the run.</summary>
public interface IMigrationStep
{
    /// <summary>Human readable step name used in logs.</summary>
    string Name { get; }

    /// <summary>Executes the step.</summary>
    Task RunAsync(CancellationToken cancellationToken);
}
