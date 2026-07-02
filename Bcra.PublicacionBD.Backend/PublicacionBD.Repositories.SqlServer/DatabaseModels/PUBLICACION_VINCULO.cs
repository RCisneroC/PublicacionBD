using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("PublicacionVinculo")]
    public partial class PUBLICACION_VINCULO
    {
       
      

        [Column("CD_PublicacionVinculo")]
        public int CdPublicacionVinculo { get; set; }

        
        [Required]
        [Column("CD_Publicacion")]
        public int CdPublicacion { get; set; }

        [ForeignKey("CdPublicacion")]
        public virtual PUBLICACION? Publicacion { get; set; }

        [Required]
        [StringLength(100)]
        [Column("TX_Tipo")]
        public string TxTipo { get; set; } = string.Empty;

        [Column("TX_Descripcion")]
        public string? TxDescripcion { get; set; }

   
        [Column("TX_Link")]
        public string? TxLink { get; set; } = string.Empty;

        //[ForeignKey("CdVinculo")]
        //public virtual VINCULO? Vinculo { get; set; }
        
        public virtual ICollection<PUBLICACION_ARCHIVO> Archivos { get; set; } = new List<PUBLICACION_ARCHIVO>();
    }
}