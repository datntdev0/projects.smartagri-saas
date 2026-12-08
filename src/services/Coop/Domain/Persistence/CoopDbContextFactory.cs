using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Smartagri.Coop.Domain.Persistence;

/// <summary>Design-time factory for <c>dotnet ef</c>; uses the schema owner connection.</summary>
public sealed class CoopDbContextFactory : IDesignTimeDbContextFactory<CoopDbContext>
{
    private const string OwnerConnectionString =
        "Host=localhost;Port=5432;Database=smartagri;Username=smartagri_owner;Password=smartagri_owner";

    /// <inheritdoc />
    public CoopDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<CoopDbContext>();
        CoopDbContextOptions.Configure(builder, OwnerConnectionString);
        return new CoopDbContext(builder.Options);
    }
}
