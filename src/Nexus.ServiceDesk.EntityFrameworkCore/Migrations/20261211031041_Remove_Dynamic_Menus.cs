using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Nexus.ServiceDesk.Migrations
{
    /// <inheritdoc />
    public partial class Remove_Dynamic_Menus : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AppRoleMenus");

            migrationBuilder.DropTable(
                name: "AppMenus");

            // The dynamic permission store keeps permission definitions in the database,
            // so remove the retired menu permissions and their grants explicitly.
            migrationBuilder.Sql(
                """
                DELETE FROM "AbpPermissionGrants" WHERE "Name" IN ('ServiceDesk.Menus.Manage', 'ServiceDesk.RoleMenus.Manage');
                DELETE FROM "AbpPermissions" WHERE "Name" IN ('ServiceDesk.Menus.Manage', 'ServiceDesk.RoleMenus.Manage');
                """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AppMenus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    ParentId = table.Column<Guid>(type: "uuid", nullable: true),
                    Code = table.Column<string>(type: "character varying(64)", maxLength: 64, nullable: false),
                    ConcurrencyStamp = table.Column<string>(type: "character varying(40)", maxLength: 40, nullable: false),
                    CreationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: false),
                    CreatorId = table.Column<Guid>(type: "uuid", nullable: true),
                    DeleterId = table.Column<Guid>(type: "uuid", nullable: true),
                    DeletionTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    ExtraProperties = table.Column<string>(type: "text", nullable: false),
                    Icon = table.Column<string>(type: "character varying(64)", maxLength: 64, nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false, defaultValue: false),
                    IsEnabled = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true),
                    LastModificationTime = table.Column<DateTime>(type: "timestamp without time zone", nullable: true),
                    LastModifierId = table.Column<Guid>(type: "uuid", nullable: true),
                    Name = table.Column<string>(type: "character varying(128)", maxLength: 128, nullable: false),
                    Path = table.Column<string>(type: "character varying(256)", maxLength: 256, nullable: true),
                    SortOrder = table.Column<int>(type: "integer", nullable: false, defaultValue: 0)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppMenus", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AppMenus_AppMenus_ParentId",
                        column: x => x.ParentId,
                        principalTable: "AppMenus",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.SetNull);
                });

            migrationBuilder.CreateTable(
                name: "AppRoleMenus",
                columns: table => new
                {
                    RoleId = table.Column<Guid>(type: "uuid", nullable: false),
                    MenuId = table.Column<Guid>(type: "uuid", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp without time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AppRoleMenus", x => new { x.RoleId, x.MenuId });
                    table.ForeignKey(
                        name: "FK_AppRoleMenus_AppMenus_MenuId",
                        column: x => x.MenuId,
                        principalTable: "AppMenus",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "ix_app_menus_enabled",
                table: "AppMenus",
                column: "IsEnabled");

            migrationBuilder.CreateIndex(
                name: "ix_app_menus_parent_sort",
                table: "AppMenus",
                columns: new[] { "ParentId", "SortOrder" });

            migrationBuilder.CreateIndex(
                name: "IX_AppMenus_Code",
                table: "AppMenus",
                column: "Code",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "ix_arm_menu",
                table: "AppRoleMenus",
                column: "MenuId");

            migrationBuilder.CreateIndex(
                name: "ix_arm_role",
                table: "AppRoleMenus",
                column: "RoleId");
        }
    }
}
