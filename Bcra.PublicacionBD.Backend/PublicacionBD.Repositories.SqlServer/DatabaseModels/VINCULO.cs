using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PublicacionBD.Repositories.SqlServer.Entities;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("Vinculo")]
    public partial class VINCULO 
    {
        [DatabaseGenerated(DatabaseGeneratedOption.None)]
        [Column("CD_Vinculo")]
        public int CdVinculo { get; set; }

        [Required]
        [StringLength(100)]
        [Column("TX_Tipo")]
        public string TxTipo { get; set; } = string.Empty;

        [Column("TX_Descripcion")]
        public string? TxDescripcion { get; set; }

        [Required]
        [Column("TX_Link")]
        public string TxLink { get; set; } = string.Empty;

        //public virtual ICollection<PUBLICACION_VINCULO> Vinculos { get; set; } = new List<PUBLICACION_VINCULO>();
       // public virtual ICollection<ARCHIVO_VINCULO> ArchivosVinculo { get; set; } = new List<ARCHIVO_VINCULO>();
    }
}