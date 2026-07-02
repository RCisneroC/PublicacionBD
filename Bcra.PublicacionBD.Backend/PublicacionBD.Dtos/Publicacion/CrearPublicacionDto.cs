using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Publicacion
{
    public class CrearPublicacionDto
    {
        [StringLength(50)]
        public string? TxSeccion { get; set; }

        [StringLength(100)]
        public string? TxTipo { get; set; }

     
        public DateTime? FcFecha { get; set; }

        //[Required(ErrorMessage = "El título es obligatorio")]
        //[StringLength(255, ErrorMessage = "El título no puede exceder los 255 caracteres")]
        public string TxTitulo { get; set; } 

        [StringLength(8000)]
        public string? TxDescripcion { get; set; }

       
        public DateTime? FcFechaHasta { get; set; }

        [StringLength(255)]
        public string? TxAutor { get; set; }

        [StringLength(255)]
        public string? TxTema { get; set; }

        [StringLength(50)]
        public string? TxTipoArt { get; set; }

        public int? NuEnsayo { get; set; }

        public DateTime? FcFechaAprobacion { get; set; }

        public string? TxCodigoJel { get; set; }

        public string? TxDoi { get; set; }

        public string? TxPagina { get; set; }

        public string? TxTextoTrabajo { get; set; }

        public string? TxPalabrasClaves { get; set; }

        public int? CdTipoArticulo { get; set; }
        public int? CdTipoPublicacion { get; set; }
        public int? CdSeccion { get; set; }
        public int? CdTema { get; set; }

       public bool InActivo { get; set; }

        public List<int> CdAutores { get; set; } = new List<int>();

        //public List<CrearPublicacionAutorDto> PublicacionAutores { get; set; } = new();
        //public List<CrearVinculoDto> Vinculos { get; set; } = new();
    }
}
