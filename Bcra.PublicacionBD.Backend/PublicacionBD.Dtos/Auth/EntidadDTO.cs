using System.Collections.Generic;

namespace PublicacionBD.Dtos.Auth;


public class EntidadDTO
{
    public string IdEntidad { get; set; }

    public string Descripcion { get; set; }

    public IList<AplicativoDTO> Aplicativos { get; set; }
}
