using PublicacionBD.Repositories.SqlServer.Entities;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using static System.Collections.Specialized.BitVector32;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels;

[Table("Publicacion")]
public partial class  PUBLICACION 
{
    
    [Column("CD_Publicacion")]
    public int CdPublicacion { get; set; }

    [Column("TX_Seccion")]
    [StringLength(50)]
    public string? TxSeccion { get; set; }

    [Column("TX_Tipo")]
    [StringLength(100)]
    public string? TxTipo { get; set; }

    [Column("FC_Fecha")]
   
    public DateTime? FcFecha { get; set; }

    [Column("TX_Titulo")]
    [StringLength(255)]
    public string? TxTitulo { get; set; }

    [Column("TX_Descripcion")]
    [StringLength(8000)]
    public string? TxDescripcion { get; set; }

    [Column("FC_FechaHasta")]
    
    public DateTime? FcFechaHasta { get; set; }

    [Column("TX_Autor")]
    [StringLength(255)]
    public string? TxAutor { get; set; }

    [Column("TX_Tema")]
    [StringLength(255)]
    public string? TxTema { get; set; }

    [Column("TX_TipoArt")]
    [StringLength(50)]
    public string? TxTipoArt { get; set; }

    [Column("NU_Ensayo")]
    public int? NuEnsayo { get; set; }

    [Column("FC_FechaAprobacion")]
    public DateTime? FcFechaAprobacion { get; set; }

    [Column("TX_CodigoJel")]
    public string? TxCodigoJel { get; set; }

    [Column("TX_DOI")]
    public string? TxDoi { get; set; }

    [Column("TX_Pagina")]
    public string? TxPagina { get; set; }

    [Column("TX_TextoTrabajo")]
    public string? TxTextoTrabajo { get; set; }

   [Column("TX_PalabrasClaves")]
    public string? TxPalabrasClaves { get; set; }

    //[NotMapped]
    //[Column("CD_Seccion")] 
    //public int? CdSeccion { get; set; }
    //[NotMapped]
    //[Column("CD_Tema")]
    //public int? CdTema { get; set; }
    //[NotMapped]
    //[Column("CD_Tipo")]
    //public int? CdTipoPublicacion { get; set; }
    //[NotMapped]
    //[Column("CD_TipoArticulo")]
    //public int? CdTipoArticulo { get; set; }

    [Column("IN_Activo")]
    public bool InActivo { get; set; } = true;
    //[NotMapped]
    //// Ahora las relaciones las detectará perfecto
    //[ForeignKey("CdSeccion")]
    //public virtual SECCION? Seccion { get; set; }

    //[NotMapped]

    //// Relación N:1 con TIPO_PUBLICACION
    //[ForeignKey("CdTipoPublicacion")]
    //public virtual TIPO_PUBLICACION? TipoPublicacion { get; set; }
    //[NotMapped]
    //// Relación N:1 con TEMA
    //[ForeignKey("CdTema")]
    //public virtual TEMA? Tema { get; set; }
    //[NotMapped]
    //// Relación N:1 con TIPO_ARTICULO
    //[ForeignKey("CdTipoArticulo")]
    //public virtual TIPO_ARTICULO? TipoArticulo { get; set; }

  

    // Relación N:M con AUTOR (a través de PUBLICACION_AUTOR)
    public virtual ICollection<PUBLICACION_AUTOR> PublicacionAutors { get; set; } = new List<PUBLICACION_AUTOR>();

    // Relación 1:N con PUBLICACION_VINCULO
    public virtual ICollection<PUBLICACION_VINCULO> Vinculos { get; set; } = new List<PUBLICACION_VINCULO>();

 

}