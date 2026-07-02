using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Parametros
{
    public class SortOrder
    {
        public string Field { get; set; }
        public string Dir { get; set; } // "asc" o "desc"
    }
}
