using Microsoft.EntityFrameworkCore.Metadata.Internal;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("PublicacionAutor")]
    public class PUBLICACION_AUTOR
    {
        
        [Column("CD_Autor")]
        public int CdAutor { get; set; }
        
       
        [Column("CD_Publicacion")]
        public int CdPublicacion { get; set; }

        [ForeignKey("CdPublicacion")]
        public virtual PUBLICACION? CdPublicacionNavigation { get; set; }

        [ForeignKey("CdAutor")]
        public virtual AUTOR? CdAutorNavigation { get; set; }
    }
}