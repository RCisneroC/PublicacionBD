using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Dtos.Parametros
{
    public class ParametrosDTO
    {

        public int CD_ID { get; set; }

        public string? TX_PARAM_NOMBRE { get; set; }

        public string? TX_PARAM_VALOR { get; set; }

        public string? TX_DESCRIPCION { get; set; }
    }
}
