using PublicacionBD.Repositories.SqlServer.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("Autor")]
    public partial class AUTOR 
    {
        
        [Column("CD_Autor")]
        public int CdAutor { get; set; }

        [StringLength(255)]
        [Column("TX_NombreApellido")]
        public string? TxNombreApellido { get; set; }

        [Column("IN_Activo")]
        public bool InActivo { get; set; } = true;

        // Relaciones
        public virtual ICollection<PUBLICACION_AUTOR> PublicacionAutors { get; set; } = new List<PUBLICACION_AUTOR>();
        public virtual ICollection<AUTOR_AFILIACION> AutorAfiliacions { get; set; } = new List<AUTOR_AFILIACION>();
    }
}
