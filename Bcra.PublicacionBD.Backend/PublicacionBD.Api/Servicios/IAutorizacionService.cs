

using BCRA.Template.Dtos.Auth;
using PublicacionBD.Dtos.Auth;
using System.Threading.Tasks;

namespace PublicacionBD.Api.Servicios;

public interface IAutorizacionService
{
    //-- Acua:
    Task<RefreshTokenRequest> DevolverRefreshTokenACUA(AutorizacionRequest autorizacion);
    //-- Aplicacion:
    Task<AutorizacionResponse> DevolverTokenAplicacion(AutorizacionRequest Request, RefreshTokenRequest TokenAcua);
}
