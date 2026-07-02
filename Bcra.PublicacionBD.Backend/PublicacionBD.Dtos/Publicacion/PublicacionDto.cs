using PublicacionBD.Dtos.Autor;
using PublicacionBD.Dtos.Seccion;
using PublicacionBD.Dtos.Tema;
using PublicacionBD.Dtos.TipoArticulo;
using PublicacionBD.Dtos.TipoPublicacion;
using PublicacionBD.Dtos.Vinculo;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Collections.Specialized.BitVector32;

namespace PublicacionBD.Dtos.Publicacion
{
    public class PublicacionDto
    {
        public int CdPublicacion { get; set; }
        public string? TxSeccion { get; set; }
        public string? TxTipo { get; set; }
        public DateTime? FcFecha { get; set; }
        public string? TxTitulo { get; set; }
        public string? TxDescripcion { get; set; }
        public DateTime? FcFechaHasta { get; set; }
        public string? TxAutor { get; set; }
        public string? TxTema { get; set; }
        public string? TxTipoArt { get; set; }
        public int? NuEnsayo { get; set; }
        public DateTime? FcFechaAprobacion { get; set; }
        public string? TxCodigoJel { get; set; }
        public string? TxDoi { get; set; }
        public string? TxPagina { get; set; }
        public string? TxTextoTrabajo { get; set; }

        public string? TxPalabrasClaves { get; set; }
        


        public bool InActivo { get; set; } 

        public  TipoPublicacionDto? TipoPublicacion { get; set; }

     
        public  TemaDto? Tema { get; set; }

      
        public  TipoArticuloDto? TipoArticulo { get; set; }

       
        public  SeccionDto? Seccion { get; set; }

        public List<PublicacionAutorDto> Autores { get; set; } = new List<PublicacionAutorDto>();
        // Mantiene el mismo nombre "Vinculos" que tu entidad para que AutoMapper lo detecte solo
        public List<PublicacionVinculoDto> Vinculos { get; set; } = new List<PublicacionVinculoDto>();

        // Información de auditoría
        public string? CreadoPor { get; set; }
        public DateTime FechaCreacion { get; set; }
        public string? ModificadoPor { get; set; }
        public DateTime? FechaModificacion { get; set; }

        
    }
}
