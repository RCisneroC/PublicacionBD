using System.ComponentModel.DataAnnotations;

namespace PublicacionBD.Dtos.Auth;


public class AutorizacionRequest
{
    [Required(ErrorMessage = "El Nombre Usuario es obligatorio")]
    public string nombreUsuario { get; set; }

    [Required(ErrorMessage = "El Codigo Sistema es obligatorio")]
    public string codigoSistema { get; set; }

    [Required(ErrorMessage = "El Numero Modulo Interno es obligatorio")]
    public string numeroModuloInterno { get; set; }

    public RefreshTokenRequest RfshTokenRequest { get; set; }
}
