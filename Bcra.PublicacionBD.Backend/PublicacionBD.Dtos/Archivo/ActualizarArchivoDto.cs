using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Archivo
{
    public class ActualizarArchivoDto
    {
        [Required]
        public int CdArchivo { get; set; }

        [Required]
        [StringLength(255)]
        public string TxNombre { get; set; }

        // Opcional: solo se envía si el usuario desea cambiar el archivo físico
        public IFormFile? File { get; set; }

        // Propiedad para el mapeo a base de datos
        public byte[]? TxArchivo { get; set; }

        public int? NuTamanio { get; set; }
    }
}
