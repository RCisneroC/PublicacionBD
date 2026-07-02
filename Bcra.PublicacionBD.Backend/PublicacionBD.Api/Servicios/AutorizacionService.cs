



using Microsoft.IdentityModel.Tokens;
using PublicacionBD.Api.AcuaApi;
using PublicacionBD.Api.Helpers;
using PublicacionBD.Dtos.Auth;
using PublicacionBD.Repositories.SqlServer.DatabaseModels;
using PublicacionBD.Repositories.SqlServer.Interfaces;
using System.IdentityModel.Tokens.Jwt;
using System.Linq.Expressions;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;


namespace PublicacionBD.Api.Servicios;

public class AutorizacionService : IAutorizacionService
{
    private readonly IConfiguration _config;
    private readonly ILoggerService _logger;


    private readonly IPUBLICACIONBD_ACUA_HISTORIAL_TOKENRepository _acuaHistorialTokenRepository;
    private readonly IPUBLICACIONBD_TEMPLATE_HISTORIAL_TOKENRepository _templateHistorialTokenRepository;

    private readonly string _key;

    /// <summary>
    /// 
    /// </summary>
    /// <param name="OFJ_ACUA_HISTORIALREFRESHTOKENRepository"></param>
    /// <param name="OFJ_HISTORIALREFRESHTOKENRepository"></param>
    /// <param name="configuration"></param>
    /// <param name="logger"></param>
    public AutorizacionService(IPUBLICACIONBD_ACUA_HISTORIAL_TOKENRepository tEMPLATE_ACUA_HISTORIAL_TOKENRepository,
                               IPUBLICACIONBD_TEMPLATE_HISTORIAL_TOKENRepository tEMPLATE_HISTORIAL_TOKENRepository,
                               IConfiguration configuration,
                               ILoggerService logger = null)
    {
        _acuaHistorialTokenRepository = tEMPLATE_ACUA_HISTORIAL_TOKENRepository;
        _templateHistorialTokenRepository = tEMPLATE_HISTORIAL_TOKENRepository;
        _config = configuration;
        _logger = logger;

        _key = _config.GetValue<string>("JWT:Key");                 
    }

    #region ACUA
    /// <summary>
    /// 
    /// </summary>
    /// <param name="idUsuario"></param>
    /// <param name="result"></param>
    /// <returns></returns>
    private async Task<AutorizacionResponse> GuardarHistorialRefreshTokenACUAAsync(string idUsuario, TokenDTO result)
    {

        DateTimeOffset FC_FECHACREACION = new DateTimeOffset();
        DateTimeOffset FC_FECHAEXPIRACION = new DateTimeOffset();
        ObtenerFechasdelToken(result.Token, ref FC_FECHACREACION, ref FC_FECHAEXPIRACION);

        int legajoId = Convert.ToInt32(idUsuario);

        var expresionFilters = new List<Expression<Func<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN, bool>>>
        {
            ofi => ofi.CD_LEGAJO_ID == legajoId,
            ofi => ofi.BT_ESACTIVO == true
        };

        var historialTokenAcuaExistente = (await _acuaHistorialTokenRepository.GetList(expresionFilters)).FirstOrDefault();


        // Si no hay registros activos y por legajo , buscar cualquier otro registro solo por legajo y por fecha descending.
        if (historialTokenAcuaExistente is null)
        {

            expresionFilters = new List<Expression<Func<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN, bool>>>
            {
                ofi => ofi.CD_LEGAJO_ID == legajoId
            };

            historialTokenAcuaExistente = (await _acuaHistorialTokenRepository.GetList(expresionFilters))
                                          .OrderByDescending(ofi => ofi.FC_FECHACREACION).FirstOrDefault();
        }

        if (historialTokenAcuaExistente != null)
        {
            // Actualizar el registro existente
            historialTokenAcuaExistente.TX_TOKEN = result.Token;
            historialTokenAcuaExistente.TX_REFRESHTOKEN = result.RefreshToken;
            historialTokenAcuaExistente.FC_FECHACREACION = FC_FECHACREACION.LocalDateTime;
            historialTokenAcuaExistente.FC_FECHAEXPIRACION = FC_FECHAEXPIRACION.LocalDateTime;

            _acuaHistorialTokenRepository.Update(historialTokenAcuaExistente);
        }
        else
        {
            try
            {
                // Crear un nuevo registro si no existe
                var historialRefreshToken = new PUBLICACIONBD_ACUA_HISTORIAL_TOKEN
            {
                CD_LEGAJO_ID = Convert.ToInt32(idUsuario),
                TX_TOKEN = result.Token,
                TX_REFRESHTOKEN = result.RefreshToken,
                FC_FECHACREACION = FC_FECHACREACION.LocalDateTime,
                FC_FECHAEXPIRACION = FC_FECHAEXPIRACION.LocalDateTime
            };

            _acuaHistorialTokenRepository.Create(historialRefreshToken); ;
            }
            catch (Exception ex)
            {
                // 1. Mira el mensaje principal
                var mensaje = ex.Message;

                // 2. BUSCA AQUÍ EL ERROR REAL (SQL Server te dirá qué falló)
                var errorReal = ex.InnerException?.Message;

                // 3. Si hay un error de base de datos más profundo:
                var errorProfundo = ex.InnerException?.InnerException?.Message;

                // Pon un Breakpoint (F9) aquí para leer las variables:
                throw new Exception($"Error DB: {errorReal} | Detalle: {errorProfundo}");
            }
        }


        return new AutorizacionResponse { Token = result.Token, RefreshToken = result.RefreshToken, Resultado = true, Msg = "Ok" };

    }
    /// <summary>
    /// 
    /// </summary>
    /// <param name="Request"></param>
    /// <returns></returns>
    private async Task<AutorizacionResponse> DevolverTokenACUA(AutorizacionRequest Request)
    {
        var values = new List<KeyValuePair<string, string>>();
        var idUsuario = Request.nombreUsuario.Replace("L", "").Replace("l", "");
        TokenDTO respuestaToken = new TokenDTO();

        values.Add(new KeyValuePair<string, string>("nombreUsuario", idUsuario));
        values.Add(new KeyValuePair<string, string>("codigoSistema", Request.codigoSistema));
        values.Add(new KeyValuePair<string, string>("numeroModuloInterno", Request.numeroModuloInterno));

        try
        {
            ApiCaller<TokenDTO> apiCaller = new ApiCaller<TokenDTO>(_config, _logger);
            respuestaToken = await apiCaller.PostApiObj("Autenticar", values, AcuaBaseController.Login);
        }
        catch (Exception ex)
        {
            _logger.ERROR($"{ex}: {ex.Message}", "0");
        }

        return await GuardarHistorialRefreshTokenACUAAsync(idUsuario, respuestaToken);
    }
    /// <summary>
    /// 
    /// </summary>
    /// <param name="Request"></param>
    /// <returns></returns>
    public async Task<RefreshTokenRequest> DevolverRefreshTokenACUA(AutorizacionRequest Request)
    {
        //----
        var expresionFilters = new List<Expression<Func<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN, bool>>>();

        expresionFilters.Add(ofi => ofi.CD_LEGAJO_ID == Convert.ToInt32(Request.nombreUsuario));
        expresionFilters.Add(ofi => ofi.BT_ESACTIVO == true);
        //----
        List<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN> lista = ((IList<PUBLICACIONBD_ACUA_HISTORIAL_TOKEN>)await _acuaHistorialTokenRepository.GetList(expresionFilters)).ToList();
        //----
       
        var  result  = new RefreshTokenRequest();
               
        if (lista.Count == 0)
        {
            // Si no hay registros, pido nuevo token

            var nuevoTokenAcua = await DevolverTokenACUA(Request);

            if (nuevoTokenAcua is not null)
            {
                result.TokenExpirado = nuevoTokenAcua.Token;
                result.RefreshToken = nuevoTokenAcua.RefreshToken;
            }
        }
        else
        {
            // Si hay registros en la bd, devuelvo el primero
            var tokenExistente = lista.First();
            result.TokenExpirado = tokenExistente.TX_TOKEN;
            result.RefreshToken = tokenExistente.TX_REFRESHTOKEN;
        }

        return result;
    }
    #endregion

    #region Logica_Token_Aplicacion

    private async Task<AutorizacionResponse> GuardarHistorialTokenAplicacion(string idUsuario, string token, string refreshToken, string hashPermisos)
    {
        DateTimeOffset FC_FECHACREACION = new DateTimeOffset();
        DateTimeOffset FC_FECHAEXPIRACION = new DateTimeOffset();
        ObtenerFechasdelToken(token, ref FC_FECHACREACION, ref FC_FECHAEXPIRACION);

        // Convertir el idUsuario a int
        int legajoId = Convert.ToInt32(idUsuario);

        // Buscar primero un registro activo (BT_ESACTIVO = 1)
        var expresionFilters = new List<Expression<Func<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN, bool>>>
        {
            ofi => ofi.CD_LEGAJO_ID == legajoId,
            ofi => ofi.BT_ESACTIVO == true
        };

        var historialExistente = (await _templateHistorialTokenRepository.GetList(expresionFilters)).FirstOrDefault();


        if (historialExistente is null)
        {
            // Si no hay registros activos, buscar cualquier otro registro del usuario 
            expresionFilters = new List<Expression<Func<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN, bool>>>
            {
                ofi => ofi.CD_LEGAJO_ID == legajoId
            };

            historialExistente = (await _templateHistorialTokenRepository.GetList(expresionFilters)).FirstOrDefault();
        }

        if (historialExistente != null)
        {
            // Actualizar el registro existente
            historialExistente.TX_TOKEN = token;
            historialExistente.TX_REFRESHTOKEN = refreshToken;
            historialExistente.FC_FECHACREACION = FC_FECHACREACION.LocalDateTime;
            historialExistente.FC_FECHAEXPIRACION = FC_FECHAEXPIRACION.LocalDateTime;
            historialExistente.TX_HASHPERMISOS = hashPermisos;

            _templateHistorialTokenRepository.Update(historialExistente);
        }
        else
        {
            // Crear un nuevo registro si no existe
            var nuevoHistorial = new PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN
            {
                CD_LEGAJO_ID = legajoId,
                TX_TOKEN = token,
                TX_REFRESHTOKEN = refreshToken,
                FC_FECHACREACION = FC_FECHACREACION.LocalDateTime,
                FC_FECHAEXPIRACION = FC_FECHAEXPIRACION.LocalDateTime,
                TX_HASHPERMISOS = hashPermisos
            };

            _templateHistorialTokenRepository.Create(nuevoHistorial);
        }

        return new AutorizacionResponse
        {
            Token = token,
            RefreshToken = refreshToken,
            Resultado = true,
            Msg = "Ok"
        };
    }



    /// <summary>
    /// 
    /// </summary>
    /// <param name="autrq"></param>
    /// <returns></returns>
    private async Task<List<RolDTO>> ObtenerRolesDesdeAcua(AutorizacionRequest autrq)
    {
        List<RolDTO> rolList = new List<RolDTO>();

        try
        {
            //----
            RefreshTokenRequest rtrq = await DevolverRefreshTokenACUA(autrq);
            //----
            var values = new List<KeyValuePair<string, string>>();
            values.Add(new KeyValuePair<string, string>("nombreUsuario", autrq.nombreUsuario));
            values.Add(new KeyValuePair<string, string>("codigoSistema", autrq.codigoSistema));
            values.Add(new KeyValuePair<string, string>("numeroModuloInterno", autrq.numeroModuloInterno));

            ApiCaller<PerfilDTO> apiCaller = new ApiCaller<PerfilDTO>(_config, _logger);

            var result = await apiCaller.PostApiTokenObj("ObtenerPerfil", values, rtrq.TokenExpirado, AcuaBaseController.Usuario);

            rolList = result.Roles.ToList();

        }
        catch (Exception ex)
        {
            _logger.ERROR(ex.Message, "0");
        }

        return rolList;
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="autorizacion"></param>
    /// <param name="TokenAcua"></param>
    /// <returns></returns>
    private async Task<AutorizacionResponse> CrearNuevoTokenAplicacion(AutorizacionRequest autorizacion, RefreshTokenRequest TokenAcua, List<RolDTO> userRoles)
    {
        var (tokenCreado, hashPermisos) = GenerarToken(autorizacion.nombreUsuario, TokenAcua, userRoles);
        string refreshTokenCreado = GenerarRefreshToken();
        return await GuardarHistorialTokenAplicacion(autorizacion.nombreUsuario, tokenCreado, refreshTokenCreado, hashPermisos);

    }
    public async Task<AutorizacionResponse> DevolverTokenAplicacion(AutorizacionRequest Request, RefreshTokenRequest TokenAcua)
    {
        //Nota llamo una sola vez a acua para obtener roles
        List<RolDTO> rolesUsuario = await ObtenerRolesDesdeAcua(Request);

        // Obtener la lista de roles y generar el hash de permisos
        string nuevoHashPermisos = GenerarHashPermisosDesdeRoles(rolesUsuario);

        var expresionFilters = new List<Expression<Func<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN, bool>>>();

        expresionFilters.Add(ofi => ofi.CD_LEGAJO_ID == Convert.ToInt32(Request.nombreUsuario));
        expresionFilters.Add(ofi => ofi.BT_ESACTIVO == true);
        expresionFilters.Add(ofi => ofi.TX_HASHPERMISOS == nuevoHashPermisos);
        
        List<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN> Lista = ((IList<PUBLICACIONBD_TEMPLATE_HISTORIAL_TOKEN>)await _templateHistorialTokenRepository.GetList(expresionFilters)).ToList();
       
        AutorizacionResponse autrep = new AutorizacionResponse();

        if (Lista.Count == 0)
        {         
            autrep = await CrearNuevoTokenAplicacion(Request, TokenAcua, rolesUsuario);            
        }
        else
        {
                     
            autrep.Token = Lista[0].TX_TOKEN;
            autrep.RefreshToken = Lista[0].TX_REFRESHTOKEN;
            autrep.Resultado = true;
            autrep.Msg = "El token existente no expirado";
            
        }

        return autrep;
    }
    #endregion

    private (string token, string hashPermisos) GenerarToken(string idUsuario, RefreshTokenRequest TokenAcua, List<RolDTO> userRoles)
    {
        //---- I: Fecha Exp
        DateTimeOffset FC_FECHACREACION = new DateTimeOffset();
        DateTimeOffset FC_FECHAEXPIRACION = new DateTimeOffset();
        ObtenerFechasdelToken(TokenAcua.TokenExpirado, ref FC_FECHACREACION, ref FC_FECHAEXPIRACION);
        //---- F: Fecha Exp

        var keyBytes = Encoding.ASCII.GetBytes(_key);
        var claims = new ClaimsIdentity();
        claims.AddClaim(new Claim(ClaimTypes.NameIdentifier, idUsuario));

        // Obtener el hash de permisos usando el método helper
        string hashPermisos = GenerarHashPermisosDesdeRoles(userRoles);

        // Agregar los roles como claims
        var rolesList = ObtenerListaRoles(userRoles);
        foreach (var role in rolesList)
        {
            claims.AddClaim(new Claim(ClaimTypes.Role, role));
        }

        var credencialesToken = new SigningCredentials(
            new SymmetricSecurityKey(keyBytes),
            SecurityAlgorithms.HmacSha256Signature
        );

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = claims,
            NotBefore = FC_FECHACREACION.LocalDateTime,
            Expires = FC_FECHAEXPIRACION.LocalDateTime,
            SigningCredentials = credencialesToken
        };

        var tokenHandler = new JwtSecurityTokenHandler();
        var tokenConfig = tokenHandler.CreateToken(tokenDescriptor);

        string tokenCreado = tokenHandler.WriteToken(tokenConfig);

        return (tokenCreado, hashPermisos);
    }

    /// <summary>
    /// 
    /// </summary>
    /// <returns></returns>
    private string GenerarRefreshToken()
    {
        var byteArray = new byte[64];
        var refreshToken = "";

        using (var rng = RandomNumberGenerator.Create())
        {
            rng.GetBytes(byteArray);
            refreshToken = Convert.ToBase64String(byteArray);
        }
        return refreshToken;
    }
    /// <summary>
    /// 
    /// </summary>
    /// <param name="Token"></param>
    /// <param name="FC_FECHACREACION"></param>
    /// <param name="FC_FECHAEXPIRACION"></param>
    private void ObtenerFechasdelToken(string Token, ref DateTimeOffset FC_FECHACREACION, ref DateTimeOffset FC_FECHAEXPIRACION)
    {
        var tokenHandler = new JwtSecurityTokenHandler();
        var tokenExpiradoSupuestamente = tokenHandler.ReadJwtToken(Token);

        FC_FECHACREACION = DateTimeOffset.FromUnixTimeSeconds(Convert.ToInt64(tokenExpiradoSupuestamente.Payload.Nbf));
        FC_FECHAEXPIRACION = DateTimeOffset.FromUnixTimeSeconds(Convert.ToInt64(tokenExpiradoSupuestamente.Payload.Exp));
    }


    // <summary>
    /// Convierte la lista de roles en una lista de strings para el claim del token.
    /// </summary>
    private List<string> ObtenerListaRoles(List<RolDTO> userRoles)
    {
        var rolesList = new List<string>();

        if (userRoles == null || userRoles.Count == 0)
        {
            // Seteo por defecto Colaborador si no hay roles disponibles
            rolesList.Add("Colaborador");
        }
        else
        {
            foreach (var userRole in userRoles)
            {
                rolesList.Add(userRole.Descripcion);
            }
        }

        return rolesList;
    }

    /// <summary>
    /// Método para generar el hash de permisos desde la lista de roles.
    /// </summary>
    private string GenerarHashPermisosDesdeRoles(List<RolDTO> userRoles)
    {
        var rolesList = ObtenerListaRoles(userRoles);
        return TokenHelper.GenerarHashPermisos(rolesList);
        
    } 


}
