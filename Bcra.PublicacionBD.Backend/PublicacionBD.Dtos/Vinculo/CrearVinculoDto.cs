using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Vinculo
{
    public class CrearVinculoDto
    {


        [Required]
      
        public int CdPublicacion { get; set; }

        [Required]
        [StringLength(100)] // Ajustar según longitud real
        [Column("TX_Tipo")]
        public string TxTipo { get; set; } = string.Empty;

        [Column("TX_Descripcion")]
        public string? TxDescripcion { get; set; }

    
        [Column("TX_Link")]
        public string? TxLink { get; set; } = string.Empty;

        public IFormFile? File { get; set; }
    }
}
