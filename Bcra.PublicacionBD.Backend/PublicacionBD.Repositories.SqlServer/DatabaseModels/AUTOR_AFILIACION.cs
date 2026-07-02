using System.ComponentModel.DataAnnotations.Schema;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
    [Table("AutorAfiliacion")]
    public class AUTOR_AFILIACION
    {
     
        [Column("CD_Autor")]
        public int CdAutor { get; set; }
      
       
        [Column("CD_Afiliacion")]
        public int CdAfiliacion { get; set; }

        [ForeignKey("CdAutor")]
        public virtual AUTOR? CdAutorNavigation { get; set; }
        
        [ForeignKey("CdAfiliacion")]
        public virtual AFILIACION? CdAfiliacionNavigation { get; set; }
    }
}