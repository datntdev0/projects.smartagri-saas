using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Smartagri.Farm.Domain.Persistence;

/// <summary>Design-time factory for <c>dotnet ef</c>; uses the schema owner connection.</summary>
public sealed class FarmDbContextFactory : IDesignTimeDbContextFactory<FarmDbContext>
{
    private const string OwnerConnectionString =
        "Host=localhost;Port=5432;Database=smartagri;Username=smartagri_owner;Password=smartagri_owner";

    /// <inheritdoc />
    public FarmDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<FarmDbContext>();
        FarmDbContextOptions.Configure(builder, OwnerConnectionString);
        return new FarmDbContext(builder.Options);
    }
}
