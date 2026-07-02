using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.NetworkInformation;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Parametros
{
    public class Paging
    {
        public int CurrentPage { get; set; }  // Pagina Actual
        public int TotalPages { get; set; }  // Totalidad de Paginas
        public int PageSize { get; set; }   // Registros por Pagina
        public int TotalCount { get; set; }  // Totalidad de Registros



    }
}