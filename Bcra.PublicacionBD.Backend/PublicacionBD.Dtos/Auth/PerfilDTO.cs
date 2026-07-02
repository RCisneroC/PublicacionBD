using System.Collections.Generic;

namespace PublicacionBD.Dtos.Auth;


public class PerfilDTO
{
    public int IdPerfil { get; set; }

    public string Descripcion { get; set; }

    public IList<RolDTO> Roles { get; set; }

    public EstadoDTO Estado { get; set; }

    public MenuACUADTO Menu { get; set; }

    public string Cuil { get; set; }

    public bool EsUsuarioInterno { get; set; }

    public PerfilDTO()
    {
        Roles = new List<RolDTO>();
        Estado = new EstadoDTO();
        Menu = new MenuACUADTO();
    }
}
