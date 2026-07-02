using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Migrations;
using PublicacionBD.Repositories.SqlServer.Entities;
using System.Reflection.Emit;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels;

public partial class PUBLICACIONBDContext : DbContext
{
    public PUBLICACIONBDContext()
    {
    }

    public PUBLICACIONBDContext(DbContextOptions<PUBLICACIONBDContext> options)
        : base(options)
    {
    }

    public virtual DbSet<TIPO_PUBLICACION> TipoPublicacion { get; set; }
    public virtual DbSet<TIPO_ARTICULO> TipoArticulo { get; set; }
    public virtual DbSet<TEMA> Tema { get; set; }
    public virtual DbSet<SECCION> Seccion { get; set; }
    public virtual DbSet<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN> PUBLICACIONBD_ACUA_HISTORIAL_TOKEN { get; set; }
    public virtual DbSet<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN> PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN { get; set; }
    public virtual DbSet<AFILIACION> Afiliacion { get; set; }
    public virtual DbSet<AUTOR> Autor { get; set; }
   
    public virtual DbSet<PUBLICACION_ARCHIVO> PublicacionArchivo { get; set; }
    public virtual DbSet<AUTOR_AFILIACION> AutorAfiliacion { get; set; }
    public virtual DbSet<PUBLICACION> Publicacion { get; set; }

    public virtual DbSet<PUBLICACION_AUTOR> PublicacionAutor { get; set; }
    public virtual DbSet<PUBLICACION_VINCULO> PublicacionVinculo { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
    

    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)


    {

        var entidadesAuditoras = modelBuilder.Model.GetEntityTypes()
           .Where(e => typeof(BaseEntity).IsAssignableFrom(e.ClrType));

        foreach (var entityType in entidadesAuditoras)
        {
            modelBuilder.Entity(entityType.ClrType).Ignore(nameof(BaseEntity.CD_ID));
        }
     
        modelBuilder.Entity<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN>(entity =>
        {
            entity.HasKey(e => e.CD_ID);
            entity.Ignore(e => e.CreadoPor);
            entity.Ignore(e => e.FechaCreacion);
            entity.Ignore(e => e.ModificadoPor);
            entity.Ignore(e => e.FechaModificacion);
         
        });

     
        modelBuilder.Entity<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN>(entity =>
        {
            entity.HasKey(e => e.CD_ID);
            entity.Ignore(e => e.CreadoPor);
            entity.Ignore(e => e.FechaCreacion);
            entity.Ignore(e => e.ModificadoPor);
            entity.Ignore(e => e.FechaModificacion);
   
        });

        // Configurar TIPO_PUBLICACION
        modelBuilder.Entity<TIPO_PUBLICACION>(entity =>
        {
            entity.HasKey(e => e.CdTipoPublicacion);
            entity.ToTable("TipoPublicacion");
            entity.Property(e => e.CdTipoPublicacion).ValueGeneratedOnAdd();
    


        });

        // Configurar TIPO_ARTICULO
        modelBuilder.Entity<TIPO_ARTICULO>(entity =>
        {
            entity.HasKey(e => e.CdTipoArticulo);
            entity.ToTable("TipoArticulo");
            entity.Property(e => e.CdTipoArticulo).ValueGeneratedOnAdd();
        


        });

        // Configurar TEMA
        modelBuilder.Entity<TEMA>(entity =>
        {
            entity.HasKey(e => e.CdTema);
            entity.ToTable("Tema");
            entity.Property(e => e.CdTema).ValueGeneratedOnAdd();
           

        });


        // Configurar SECCION
        modelBuilder.Entity<SECCION>(entity =>
        {
            entity.HasKey(e => e.CdSeccion);
            entity.ToTable("Seccion");
            entity.Property(e => e.CdSeccion).ValueGeneratedOnAdd();
   

        });

        // Configurar AFILIACION
        modelBuilder.Entity<AFILIACION>(entity =>
        {
            entity.HasKey(e => e.CdAfiliacion);
            entity.ToTable("Afiliacion");

            //entity.Ignore(e => e.CreadoPor);
            //entity.Ignore(e => e.FechaCreacion);
            //entity.Ignore(e => e.ModificadoPor);
            //entity.Ignore(e => e.FechaModificacion);
            //entity.Ignore(e => e.InActivo);


        });

        // Configurar AUTOR
        modelBuilder.Entity<AUTOR>(entity =>
        {
            entity.HasKey(e => e.CdAutor);
            entity.ToTable("Autor");
         
            entity.Property(e => e.TxNombreApellido).HasMaxLength(255).IsUnicode(false);
            //entity.Ignore(e => e.CreadoPor);
            //entity.Ignore(e => e.FechaCreacion);
            //entity.Ignore(e => e.ModificadoPor);
            //entity.Ignore(e => e.FechaModificacion);
            //entity.Ignore(e => e.InActivo);

        });

        // Configurar ARCHIVO
        modelBuilder.Entity<PUBLICACION_ARCHIVO>(entity =>
        {
            entity.HasKey(e => new { e.CdPublicacionVinculo, e.CdPublicacionArchivo });

            entity.Ignore(e => e.CreadoPor);
            entity.Ignore(e => e.FechaCreacion);
            entity.Ignore(e => e.ModificadoPor);
            entity.Ignore(e => e.FechaModificacion);
           



        });

        // Configurar AUTOR_AFILIACION
        modelBuilder.Entity<AUTOR_AFILIACION>(entity =>
        {
            entity.HasKey(e => new { e.CdAutor, e.CdAfiliacion });
            entity.ToTable("AutorAfiliacion");


        });

        // Configurar PUBLICACION
        modelBuilder.Entity<PUBLICACION>(entity =>
        {
            entity.HasKey(e => e.CdPublicacion);
            entity.ToTable("Publicacion");
          
           // entity.Ignore(e => e.Vinculos);
            //entity.Ignore(e => e.Tema);
            //entity.Ignore(e => e.Seccion);
            //entity.Ignore(e => e.TipoArticulo);
            //entity.Ignore(e => e.TipoPublicacion);
            //entity.Ignore(e => e.CdSeccion);
            //entity.Ignore(e => e.CdTipoArticulo);
            //entity.Ignore(e => e.CdTipoPublicacion);
            //entity.Ignore(e => e.CdTema);
           
            //entity.Ignore(e => e.CreadoPor);
            //entity.Ignore(e => e.FechaCreacion);
            //entity.Ignore(e => e.ModificadoPor);
            //entity.Ignore(e => e.FechaModificacion);
            //entity.Ignore(e => e.InActivo);

        });

        // Configurar ARCHIVO_VINCULO
        modelBuilder.Entity<PUBLICACION_ARCHIVO>(entity =>
        {
            entity.HasKey(e => e.CdPublicacionArchivo);
            entity.ToTable("PublicacionArchivo");
        });

        // Configurar PUBLICACION_AUTOR
        modelBuilder.Entity<PUBLICACION_AUTOR>(entity =>
        {
            entity.HasKey(e => new { e.CdAutor, e.CdPublicacion });
            entity.ToTable("PublicacionAutor");


        });

        // Configurar PUBLICACION_VINCULO
        modelBuilder.Entity<PUBLICACION_VINCULO>(entity =>
        {
            entity.HasKey(e => e.CdPublicacionVinculo);
            entity.ToTable("PublicacionVinculo");

            entity.HasMany(v => v.Archivos)
              .WithOne() // Si PUBLICACION_ARCHIVO no tiene propiedad de navegación hacia atrás
              .HasForeignKey(a => a.CdPublicacionVinculo) 
              .IsRequired();

            entity.Ignore(e => e.CreadoPor);
            entity.Ignore(e => e.FechaCreacion);
            entity.Ignore(e => e.ModificadoPor);
            entity.Ignore(e => e.FechaModificacion);

        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}

//Add-Migration InitialCreate -StartupProject PublicacionBD.Api -Context PUBLICACIONBDContext
//Remove-Migration -Context PUBLICACIONBDContext -Project PublicacionBD.Repositories.SqlServer -StartupProject PublicacionBD.Api