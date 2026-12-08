using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Smartagri.Coop.Domain.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class Initial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // The scaffold has no tables yet: EF emits an empty Up, so make sure the schema owned by Coop exists.
            migrationBuilder.EnsureSchema(name: CoopDbContext.SchemaName);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {

        }
    }
}
