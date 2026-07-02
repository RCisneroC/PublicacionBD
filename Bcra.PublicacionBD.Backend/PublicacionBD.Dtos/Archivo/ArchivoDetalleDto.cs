using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Archivo
{
    public class ArchivoDetalleDto
    {
        public int CdArchivo { get; set; }
        public string TxNombre { get; set; }
        public string TxExtension { get; set; }
        public long? NuTamanio { get; set; }

        // Este es el campo clave que contendrá los bytes
        public byte[] TxArchivo { get; set; }
    }
}
