using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Smartagri.Admin.Domain.Persistence;

/// <summary>Design-time factory used by <c>dotnet ef</c>; connects as the schema owner.</summary>
public sealed class AdminDbContextFactory : IDesignTimeDbContextFactory<AdminDbContext>
{
    private const string OwnerConnectionString =
        "Host=localhost;Port=5432;Database=smartagri;Username=smartagri_owner;Password=smartagri_owner";

    /// <inheritdoc />
    public AdminDbContext CreateDbContext(string[] args)
    {
        var builder = new DbContextOptionsBuilder<AdminDbContext>();
        AdminDbContextOptions.Configure(builder, OwnerConnectionString);
        return new AdminDbContext(builder.Options);
    }
}
