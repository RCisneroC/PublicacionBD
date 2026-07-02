using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PublicacionBD.Repositories.SqlServer.Migrations
{
    /// <inheritdoc />
    public partial class MigracionInicial : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Afiliacion",
                columns: table => new
                {
                    CD_Afiliacion = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_NombreAfiliacion = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Afiliacion", x => x.CD_Afiliacion);
                });

            migrationBuilder.CreateTable(
                name: "Autor",
                columns: table => new
                {
                    CD_Autor = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_NombreApellido = table.Column<string>(type: "varchar(255)", unicode: false, maxLength: 255, nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Autor", x => x.CD_Autor);
                });

            migrationBuilder.CreateTable(
                name: "Publicacion",
                columns: table => new
                {
                    CD_Publicacion = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_Seccion = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    TX_Tipo = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    FC_Fecha = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TX_Titulo = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(max)", maxLength: 8000, nullable: true),
                    FC_FechaHasta = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TX_Autor = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    TX_Tema = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    TX_TipoArt = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    NU_Ensayo = table.Column<int>(type: "int", nullable: true),
                    FC_FechaAprobacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TX_CodigoJel = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_DOI = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_Pagina = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_TextoTrabajo = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_PalabrasClaves = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Publicacion", x => x.CD_Publicacion);
                });

            migrationBuilder.CreateTable(
                name: "PUBLICACIONBD_ACUA_HISTORIAL_TOKEN",
                columns: table => new
                {
                    CD_ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CD_LEGAJO_ID = table.Column<int>(type: "int", nullable: true),
                    TX_TOKEN = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_REFRESHTOKEN = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FC_FECHACREACION = table.Column<DateTime>(type: "datetime2", nullable: true),
                    FC_FECHAEXPIRACION = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BT_ESACTIVO = table.Column<bool>(type: "bit", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PUBLICACIONBD_ACUA_HISTORIAL_TOKEN", x => x.CD_ID);
                });

            migrationBuilder.CreateTable(
                name: "PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN",
                columns: table => new
                {
                    CD_ID = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CD_LEGAJO_ID = table.Column<int>(type: "int", nullable: true),
                    TX_TOKEN = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_REFRESHTOKEN = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_HASHPERMISOS = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    FC_FECHACREACION = table.Column<DateTime>(type: "datetime2", nullable: true),
                    FC_FECHAEXPIRACION = table.Column<DateTime>(type: "datetime2", nullable: true),
                    BT_ESACTIVO = table.Column<bool>(type: "bit", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN", x => x.CD_ID);
                });

            migrationBuilder.CreateTable(
                name: "PublicacionVinculo",
                columns: table => new
                {
                    CD_PublicacionVinculo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CD_Publicacion = table.Column<int>(type: "int", nullable: false),
                    TX_Tipo = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    TX_Link = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PublicacionVinculo", x => x.CD_PublicacionVinculo);
                });

            migrationBuilder.CreateTable(
                name: "Seccion",
                columns: table => new
                {
                    CD_Seccion = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_Nombre = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    NU_Orden = table.Column<int>(type: "int", nullable: true),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Seccion", x => x.CD_Seccion);
                });

            migrationBuilder.CreateTable(
                name: "Tema",
                columns: table => new
                {
                    CD_Tema = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_Nombre = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tema", x => x.CD_Tema);
                });

            migrationBuilder.CreateTable(
                name: "TipoArticulo",
                columns: table => new
                {
                    CD_TipoArticulo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_Nombre = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TipoArticulo", x => x.CD_TipoArticulo);
                });

            migrationBuilder.CreateTable(
                name: "TipoPublicacion",
                columns: table => new
                {
                    CD_TipoPublicacion = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    TX_Nombre = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    TX_Descripcion = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IN_Activo = table.Column<bool>(type: "bit", nullable: false),
                    FechaCreacion = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreadoPor = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    FechaModificacion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModificadoPor = table.Column<string>(type: "nvarchar(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TipoPublicacion", x => x.CD_TipoPublicacion);
                });

            migrationBuilder.CreateTable(
                name: "AutorAfiliacion",
                columns: table => new
                {
                    CD_Autor = table.Column<int>(type: "int", nullable: false),
                    CD_Afiliacion = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AutorAfiliacion", x => new { x.CD_Autor, x.CD_Afiliacion });
                    table.ForeignKey(
                        name: "FK_AutorAfiliacion_Afiliacion_CD_Afiliacion",
                        column: x => x.CD_Afiliacion,
                        principalTable: "Afiliacion",
                        principalColumn: "CD_Afiliacion",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_AutorAfiliacion_Autor_CD_Autor",
                        column: x => x.CD_Autor,
                        principalTable: "Autor",
                        principalColumn: "CD_Autor",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PublicacionAutor",
                columns: table => new
                {
                    CD_Autor = table.Column<int>(type: "int", nullable: false),
                    CD_Publicacion = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PublicacionAutor", x => new { x.CD_Autor, x.CD_Publicacion });
                    table.ForeignKey(
                        name: "FK_PublicacionAutor_Autor_CD_Autor",
                        column: x => x.CD_Autor,
                        principalTable: "Autor",
                        principalColumn: "CD_Autor",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PublicacionAutor_Publicacion_CD_Publicacion",
                        column: x => x.CD_Publicacion,
                        principalTable: "Publicacion",
                        principalColumn: "CD_Publicacion",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PublicacionArchivo",
                columns: table => new
                {
                    CD_PublicacionArchivo = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    CD_PublicacionVinculo = table.Column<int>(type: "int", nullable: false),
                    TX_Nombre = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                    NU_Tamanio = table.Column<int>(type: "int", nullable: true),
                    TX_Archivo = table.Column<byte[]>(type: "varbinary(max)", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PublicacionArchivo", x => x.CD_PublicacionArchivo);
                    table.ForeignKey(
                        name: "FK_PublicacionArchivo_PublicacionVinculo_CD_PublicacionVinculo",
                        column: x => x.CD_PublicacionVinculo,
                        principalTable: "PublicacionVinculo",
                        principalColumn: "CD_PublicacionVinculo",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_AutorAfiliacion_CD_Afiliacion",
                table: "AutorAfiliacion",
                column: "CD_Afiliacion");

            migrationBuilder.CreateIndex(
                name: "IX_PublicacionArchivo_CD_PublicacionVinculo",
                table: "PublicacionArchivo",
                column: "CD_PublicacionVinculo");

            migrationBuilder.CreateIndex(
                name: "IX_PublicacionAutor_CD_Publicacion",
                table: "PublicacionAutor",
                column: "CD_Publicacion");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AutorAfiliacion");

            migrationBuilder.DropTable(
                name: "PublicacionArchivo");

            migrationBuilder.DropTable(
                name: "PublicacionAutor");

            migrationBuilder.DropTable(
                name: "PUBLICACIONBD_ACUA_HISTORIAL_TOKEN");

            migrationBuilder.DropTable(
                name: "PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN");

            migrationBuilder.DropTable(
                name: "Seccion");

            migrationBuilder.DropTable(
                name: "Tema");

            migrationBuilder.DropTable(
                name: "TipoArticulo");

            migrationBuilder.DropTable(
                name: "TipoPublicacion");

            migrationBuilder.DropTable(
                name: "Afiliacion");

            migrationBuilder.DropTable(
                name: "PublicacionVinculo");

            migrationBuilder.DropTable(
                name: "Autor");

            migrationBuilder.DropTable(
                name: "Publicacion");
        }
    }
}
