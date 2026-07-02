using PublicacionBD.Dtos.Auth;
using System.Collections.Generic;

namespace PublicacionBD.Dtos.Auth;

public class AplicativoDTO
{
    public int IdAplicativo { get; set; }

    public int IdModulo { get; set; }

    public string Descripcion { get; set; }

    public string Url { get; set; }

    public bool Interno { get; set; }

    public bool Activo { get; set; }

    public IList<RolDTO> Roles { get; set; }

    public int IdSistema { get; set; }
}
