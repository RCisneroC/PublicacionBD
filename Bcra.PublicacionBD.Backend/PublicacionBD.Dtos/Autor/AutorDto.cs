using PublicacionBD.Dtos.Publicacion;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Autor
{
    public class AutorDto
    {
        public int CdAutor { get; set; }
        //public string? TxNombre { get; set; }
        //public string? TxApellido { get; set; }
       
        public string? TxNombreApellido { get; set; }

        public bool InActivo { get; set; } = true;

        public List<AutorAfiliacionDto> Afiliaciones { get; set; } = new List<AutorAfiliacionDto>();

        // Información de auditoría
        public string? CreadoPor { get; set; }
        public DateTime FechaCreacion { get; set; }
        public string? ModificadoPor { get; set; }
        public DateTime? FechaModificacion { get; set; }


    }
}
