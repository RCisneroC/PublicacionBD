using System.Collections.Generic;

namespace PublicacionBD.Dtos.Auth;
public class RolDTO
{
    public int IdRol { get; set; }

    public string Descripcion { get; set; }

    public NivelJerarquicoDTO NivelJerarquicoMinimo { get; set; }

    public IList<PermisoDTO> Permisos { get; set; }

    public bool Activo { get; set; }

    public RolDTO()
    {
        NivelJerarquicoMinimo = new NivelJerarquicoDTO();
        Permisos = new List<PermisoDTO>();
    }
}
