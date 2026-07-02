using PublicacionBD.Dtos.Archivo;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Vinculo
{
    public class PublicacionVinculoDto
    {
        //[Column("CD_Vinculo")]
        //public int CdVinculo { get; set; }

        [Column("CD_PublicacionVinculo")]
        public int CdPublicacionVinculo { get; set; }


        [Required]
        [Column("CD_Publicacion")]
        public int CdPublicacion { get; set; }

      

        [Required]
        [StringLength(100)]
        [Column("TX_Tipo")]
        public string TxTipo { get; set; } = string.Empty;

        [Column("TX_Descripcion")]
        public string? TxDescripcion { get; set; }

        
        [Column("TX_Link")]
        public string? TxLink { get; set; } = string.Empty;


        public List<ArchivoDto> Archivos { get; set; } = new List<ArchivoDto>();
    }


}
