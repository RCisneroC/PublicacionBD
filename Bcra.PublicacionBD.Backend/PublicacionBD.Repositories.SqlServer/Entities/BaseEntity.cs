using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Entities
{
    public abstract class BaseEntity : IEntity, IAuditable
    {
        
       // [Column("Id")]
        public virtual int CD_ID { get; set; }

        // Auditoría automática
        public DateTime FechaCreacion { get; set; }
        public string CreadoPor { get; set; } = string.Empty;
        public DateTime? FechaModificacion { get; set; }
        public string? ModificadoPor { get; set; }


    }
}
