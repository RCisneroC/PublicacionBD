using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("Afiliacion")]
    public partial class AFILIACION
    {
        
        [Column("CD_Afiliacion")]
        public int CdAfiliacion { get; set; }

        [Required(ErrorMessage = "El nombre de la afiliacion es obligatorio")]
        [Column("TX_NombreAfiliacion")]
        [StringLength(255)]
        public string TxNombreAfiliacion { get; set; } = string.Empty;

        [Column("IN_Activo")]
        public bool InActivo { get; set; } = true;

        // Relaciones
        public virtual ICollection<AUTOR_AFILIACION> AutorAfiliacions { get; set; } = new List<AUTOR_AFILIACION>();
    }
}