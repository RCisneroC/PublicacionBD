using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Entities
{
    public interface IEntity
    {
        [Key]
        [Column("Id")]
        public abstract int CD_ID { get; set; }

    }
}
