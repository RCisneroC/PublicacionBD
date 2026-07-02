using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Parametros
{
    public class Parametros
    {
        // dejo los parametros por default de paginacion pagina 1 y tamaño de pagina 10 . se peude cambiar 
        public int PageNumber { get; set; } = 1; // Numero de Pagina
        public int PageSize { get; set; } = 5;  // Cuantos registros por pagina
        public SortOrder[]? Sort { get; set; }
    }
}
