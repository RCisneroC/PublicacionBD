using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Autor
{

    public class ActualizarAutorDto
    {
        [Required]
        public int CdAutor { get; set; }

        [Required(ErrorMessage = "El nombre es obligatorio")]
        [StringLength(255, ErrorMessage = "El nombre no puede exceder los 255 caracteres")]
        public string TxNombreApellido { get; set; } = string.Empty;

        public List<int>? AfiliacionesIds { get; set; }
        public bool InActivo { get; set; } = true;
    }
}
