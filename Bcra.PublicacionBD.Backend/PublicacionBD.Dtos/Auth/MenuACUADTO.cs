using System.Collections.Generic;

namespace PublicacionBD.Dtos.Auth;


public class MenuACUADTO
{
    public int IdMenu { get; set; }

    public string Descripcion { get; set; }

    public string DescripcionLarga { get; set; }

    public string Url { get; set; }

    public IList<MenuACUADTO> ItemsMenu { get; set; }

    public IList<RolDTO> Roles { get; set; }

    public int idMenuPadre { get; set; }

    public string DescripcionCompleta => Descripcion + " (" + IdMenu + ")";
}
