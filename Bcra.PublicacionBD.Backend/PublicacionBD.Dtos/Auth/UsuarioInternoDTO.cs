
namespace BCRA.Template.Dtos.Auth;

public class UsuarioInternoDTO
{
    public string CUIL { get; set; }
    public int Legajo { get; set; }
    public string Nombre { get; set; }
    public string Apellido { get; set; }
    public string NivelJerarquico { get; set; }
    public string Dependencia { get; set; }
    public string PuestoFuncional { get; set; }
    public string Ubicacion { get; set; }
    public int Interno { get; set; }
    public string Email { get; set; }
    public string NombreApellido { get; }
}
