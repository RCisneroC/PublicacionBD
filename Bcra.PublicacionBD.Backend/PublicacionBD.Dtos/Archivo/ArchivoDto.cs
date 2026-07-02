using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Archivo
{
    public class ArchivoDto
    {


        [Column("CD_PublicacionArchivo")]
        public int CdPublicacionArchivo { get; set; }

        [Column("CD_PublicacionVinculo")]
        public int CdPublicacionVinculo { get; set; }

        [Required]
        [StringLength(255)]
        [Column("TX_Nombre")]
        public string TxNombre { get; set; } = string.Empty;

        [Column("NU_Tamanio")]
        public int? NuTamanio { get; set; }

        [Column("TX_Archivo")]
        public byte[]? TxArchivo { get; set; } = Array.Empty<byte>();
    }
}
