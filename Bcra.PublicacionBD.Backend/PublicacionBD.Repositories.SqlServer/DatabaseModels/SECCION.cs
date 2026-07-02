using PublicacionBD.Repositories.SqlServer.Entities;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels;

[Table("Seccion")]
public partial class SECCION : BaseEntity
{
    
    [DatabaseGenerated(DatabaseGeneratedOption.None)]
    [Column("CD_Seccion")]
    public int CdSeccion { get; set; }

    [Required(ErrorMessage = "El nombre de la sección es obligatorio")]
    [Column("TX_Nombre")]
    [StringLength(100)]
    public string TxNombre { get; set; } = string.Empty;

    [Column("TX_Descripcion")]
    [StringLength(500)]
    public string? TxDescripcion { get; set; }

    [Column("IN_Activo")]
    public bool InActivo { get; set; } = true;

    [Column("NU_Orden")]
    public int? NuOrden { get; set; }

    [NotMapped]
    // Relaciones
    public virtual ICollection<PUBLICACION> Publicaciones { get; set; } = new List<PUBLICACION>();
}