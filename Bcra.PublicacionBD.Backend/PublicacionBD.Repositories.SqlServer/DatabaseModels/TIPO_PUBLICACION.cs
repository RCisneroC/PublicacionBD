
using PublicacionBD.Repositories.SqlServer.Entities;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels;

[Table("TipoPublicacion")]
public partial class TIPO_PUBLICACION
{
    
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [Column("CD_TipoPublicacion")]
    public int CdTipoPublicacion { get; set; }

    [Required(ErrorMessage = "El nombre del tipo de publicación es obligatorio")]
    [Column("TX_Nombre")]
    [StringLength(100)]
    public string TxNombre { get; set; } = string.Empty;

    [Column("TX_Descripcion")]
    [StringLength(500)]
    public string? TxDescripcion { get; set; }

    [Column("IN_Activo")]
    public bool InActivo { get; set; } = true;

    [NotMapped]

    // Relaciones
    public virtual ICollection<PUBLICACION> Publicaciones { get; set; } = new List<PUBLICACION>();
}
