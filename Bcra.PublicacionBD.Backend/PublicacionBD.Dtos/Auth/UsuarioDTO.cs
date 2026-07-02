
using PublicacionBD.Dtos.Auth;
using System.Collections.Generic;

namespace BCRA.Template.Dtos.Auth;

public class UsuarioDTO
{
    public string CUIL { get; set; }
    public string Legajo { get; set; }
    public string Nombre { get; set; }
    public string Apellido { get; set; }
    public string NivelJerarquico { get; set; }
    public string Dependencia { get; set; }
    public string PuestoFuncional { get; set; }
    public string Ubicacion { get; set; }
    public string Interno { get; set; }
    public string Email { get; set; }
    public string NombreApellido { get; set; }

    public PerfilDTO Perfil { get; set; }

    public IList<AplicativoDTO> Aplicativos { get; set; }

    public EntidadDTO Entidad { get; set; }

    public UsuarioDTO()
    {
        Perfil = new PerfilDTO();
        Aplicativos = new List<AplicativoDTO>();
        Entidad = new EntidadDTO();
    }
}
