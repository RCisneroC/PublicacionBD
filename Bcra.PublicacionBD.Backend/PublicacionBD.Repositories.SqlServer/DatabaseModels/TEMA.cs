using PublicacionBD.Repositories.SqlServer.Entities;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels;

[Table("Tema")]
public partial class TEMA 
{
   
    [DatabaseGenerated(DatabaseGeneratedOption.None)]
    [Column("CD_Tema")]
    public int CdTema { get; set; }

    [Required(ErrorMessage = "El nombre del tema es obligatorio")]
    [Column("TX_Nombre")]
    [StringLength(255)]
    public string TxNombre { get; set; } = string.Empty;

    [Column("TX_Descripcion")]
    [StringLength(1000)]
    public string? TxDescripcion { get; set; }


    [Column("IN_Activo")]
    public bool InActivo { get; set; } = true;
    [NotMapped]

    // Relaciones
    public virtual ICollection<PUBLICACION> Publicaciones { get; set; } = new List<PUBLICACION>();
}