namespace PublicacionBD.Dtos.Auth;

public class EstadoDTO
{
    public int Aplicativo_Inactivo { get; set; }

    public int Sistema_Inactivo { get; set; }

    public int Rol_Inactivo { get; set; }

    public int Usuario_Inactivo { get; set; }

    public int Entidad_Inactiva { get; set; }

    public int Max_Sesiones_abiertas { get; set; }

    public int Usuario_Inhabilitado_en_Sistema { get; set; }

    public int Usuario_Interno_FueraBCRA { get; set; }

    public string Descripcion { get; set; }
}
