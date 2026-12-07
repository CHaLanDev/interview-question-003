using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Example.Api.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddItems : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "ItemId",
                table: "Documents",
                type: "integer",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Items",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:IdentitySequenceOptions", "'11', '1', '', '', 'False', '1'")
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Code = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Name = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Unit = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Items", x => x.Id);
                });

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 1,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 2,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 3,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 4,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 5,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 6,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 7,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 8,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 9,
                column: "ItemId",
                value: null);

            migrationBuilder.UpdateData(
                table: "Documents",
                keyColumn: "Id",
                keyValue: 10,
                column: "ItemId",
                value: null);

            migrationBuilder.InsertData(
                table: "Items",
                columns: new[] { "Id", "Code", "IsActive", "Name", "Unit" },
                values: new object[,]
                {
                    { 1, "OFF-001", true, "กระดาษถ่ายเอกสาร A4 80 แกรม", "รีม" },
                    { 2, "OFF-002", true, "ปากกาลูกลื่นสีน้ำเงิน", "กล่อง" },
                    { 3, "OFF-003", true, "แฟ้มเอกสารสันกว้าง 3 นิ้ว", "แฟ้ม" },
                    { 4, "OFF-004", true, "หมึกพิมพ์เลเซอร์สีดำ", "ตลับ" },
                    { 5, "OFF-005", true, "กระดาษโน้ตกาว 3x3 นิ้ว", "แพ็ค" },
                    { 6, "OFF-006", true, "เครื่องเย็บกระดาษ", "เครื่อง" },
                    { 7, "OFF-007", true, "ลวดเย็บกระดาษ เบอร์ 10", "กล่อง" },
                    { 8, "OFF-008", true, "เก้าอี้สำนักงาน", "ตัว" },
                    { 9, "OFF-009", true, "โต๊ะทำงาน", "ตัว" },
                    { 10, "OFF-010", true, "จอคอมพิวเตอร์ 24 นิ้ว", "เครื่อง" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Documents_ItemId",
                table: "Documents",
                column: "ItemId");

            migrationBuilder.CreateIndex(
                name: "IX_Items_Code",
                table: "Items",
                column: "Code",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Documents_Items_ItemId",
                table: "Documents",
                column: "ItemId",
                principalTable: "Items",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Documents_Items_ItemId",
                table: "Documents");

            migrationBuilder.DropTable(
                name: "Items");

            migrationBuilder.DropIndex(
                name: "IX_Documents_ItemId",
                table: "Documents");

            migrationBuilder.DropColumn(
                name: "ItemId",
                table: "Documents");
        }
    }
}
