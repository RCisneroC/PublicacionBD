
using BCRA.Template.Dtos.Auth;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using publicacionBD.Api.Models;
using PublicacionBD.Api.AcuaApi;
using PublicacionBD.Api.Servicios;
using PublicacionBD.Dtos.Auth;
using System.Net;


namespace PublicacionBD.Api.Controllers;
[Route("api/[controller]")]
[ApiController]
public class AcuaController : ControllerBase
{
    private readonly IConfiguration _config;
    private readonly IAutorizacionService _autorizacionService;
    private readonly ILoggerService _logger;
    
    protected RespuestaAPI<AutorizacionResponse> _respuestaApi_ulrdto;
    protected RespuestaAPI<UsuarioDTO> _respuestaApi_usto;
    protected RespuestaAPI<PerfilDTO> _respuestaApi_pedto;
    protected RespuestaAPI<List<UsuarioDTO>> _respuestaApi_ustos;
    protected RespuestaAPI<List<DependenciaDTO>> _respuesta_depdto;
    protected RespuestaAPI<List<UsuarioInternoDTO>> _respuestaApi_lusintdto;
    

    public AcuaController(IConfiguration config, IAutorizacionService autorizacionService, ILoggerService logger)
    {
        _config = config;
        _logger = logger;
        _autorizacionService = autorizacionService;
        this._respuestaApi_ulrdto = new();
        this._respuestaApi_usto = new();
        this._respuestaApi_ustos = new();
        this._respuestaApi_pedto = new();
        this._respuesta_depdto = new();
        this._respuestaApi_lusintdto = new();
    }


    [AllowAnonymous]
    [HttpPost]
    [Route("Autenticar")]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<AutorizacionResponse>))]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(401)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<IActionResult> Autenticar([FromBody] UsDTO request)
    {
        try
        {
            AutorizacionRequest autrq = new AutorizacionRequest();
            autrq.nombreUsuario = request.nombreUsuario;
            autrq.codigoSistema = request.codigoSistema;
            autrq.numeroModuloInterno = request.numeroModuloInterno;

            RefreshTokenRequest rtr;
            try
            {
                rtr = await _autorizacionService.DevolverRefreshTokenACUA(autrq);
            }
            catch (Exception ex)
            {
                _respuestaApi_ulrdto.StatusCode = HttpStatusCode.BadRequest;
                _respuestaApi_ulrdto.IsSuccess = false;
                _respuestaApi_ulrdto.ErrorMessages.Add("PostApiObj - Error: " + ex.Message);
                return BadRequest(_respuestaApi_ulrdto);
            }

         
            var resultado_autorizacion = await _autorizacionService.DevolverTokenAplicacion(autrq, rtr);
         
            if (resultado_autorizacion is null)
            {
                _respuestaApi_ulrdto.StatusCode = (HttpStatusCode)401;
                _respuestaApi_ulrdto.IsSuccess = false;
                _respuestaApi_ulrdto.ErrorMessages.Add("El nombre de usuario o password son incorrectos");
                return BadRequest(_respuestaApi_ulrdto);
            }

            _respuestaApi_ulrdto.StatusCode = HttpStatusCode.OK;
            _respuestaApi_ulrdto.IsSuccess = true;
            _respuestaApi_ulrdto.Result = resultado_autorizacion;
            return Ok(_respuestaApi_ulrdto);


        }
        catch (Exception e)
        {
            _respuestaApi_ulrdto.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_ulrdto.IsSuccess = false;
            _respuestaApi_ulrdto.ErrorMessages.Add("El nombre de usuario o password son incorrectos. Error: " + e.Message);
            return BadRequest(_respuestaApi_ulrdto);
        }
    }



    //[Authorize]
    [HttpPost]
    [Route("ObtenerUsuario")]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<UsuarioDTO>))]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(401)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<IActionResult> ObtenerUsuario([FromBody] UsDTO data)
    {
        try
        {

            var legajo = data.nombreUsuario.Replace("L", "").Replace("l", "");
            AutorizacionRequest autrq = new AutorizacionRequest();
            autrq.nombreUsuario = legajo;
            autrq.codigoSistema = data.codigoSistema;
            autrq.numeroModuloInterno = data.numeroModuloInterno;

            RefreshTokenRequest rtrq = await _autorizacionService.DevolverRefreshTokenACUA(autrq);

            var values = new List<KeyValuePair<string, string>>();
            values.Add(new KeyValuePair<string, string>("nombreUsuario", legajo));

            ApiCaller<UsuarioDTO> apiCaller = new ApiCaller<UsuarioDTO>(_config, _logger);

            var result = await apiCaller.PostApiTokenObj("ObtenerUsuario", values, rtrq.TokenExpirado, AcuaBaseController.Usuario);

            //return Ok(result);
            _respuestaApi_usto.StatusCode = HttpStatusCode.OK;
            _respuestaApi_usto.IsSuccess = true;
            _respuestaApi_usto.Result = result;
            return Ok(_respuestaApi_usto);
        }
        catch (Exception e)
        {
            //return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
            _respuestaApi_usto.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_usto.IsSuccess = false;
            _respuestaApi_usto.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
            return BadRequest(_respuestaApi_usto);
        }
    }

    [Authorize]
    [HttpPost]
    [Route("ObtenerPerfil")]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<PerfilDTO>))]
    [ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(401)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public async Task<IActionResult> ObtenerPerfil([FromBody] UsDTO data)
    {
        try
        {
            
            var legajo = data.nombreUsuario.Replace("L", "").Replace("l", "");
            AutorizacionRequest autrq = new AutorizacionRequest();
            autrq.nombreUsuario = legajo;
            autrq.codigoSistema = data.codigoSistema;
            autrq.numeroModuloInterno = data.numeroModuloInterno;

            RefreshTokenRequest rtrq = await _autorizacionService.DevolverRefreshTokenACUA(autrq);
            //----
            var values = new List<KeyValuePair<string, string>>();
            values.Add(new KeyValuePair<string, string>("nombreUsuario", legajo));
            values.Add(new KeyValuePair<string, string>("codigoSistema", data.codigoSistema));
            values.Add(new KeyValuePair<string, string>("numeroModuloInterno", data.numeroModuloInterno));

            ApiCaller<PerfilDTO> apiCaller = new ApiCaller<PerfilDTO>(_config, _logger);

            var result = await apiCaller.PostApiTokenObj("ObtenerPerfil", values, rtrq.TokenExpirado, AcuaBaseController.Usuario);

            //return Ok(result);
            _respuestaApi_pedto.StatusCode = HttpStatusCode.OK;
            _respuestaApi_pedto.IsSuccess = true;
            _respuestaApi_pedto.Result = result;
            return Ok(_respuestaApi_pedto);
        }
        catch (Exception e)
        {
            //return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
            _respuestaApi_pedto.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_pedto.IsSuccess = false;
            _respuestaApi_pedto.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
            return BadRequest(_respuestaApi_pedto);
        }
    }
    //[Authorize]
    //[HttpPost]
    //[Route("ObtenerUsuarios")]
    //[ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<List<UsuarioDTO>>))]
    //[ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    //[ProducesResponseType(401)]
    //[ProducesResponseType(StatusCodes.Status500InternalServerError)]
    //public async Task<IActionResult> ObtenerUsuarios()
    //{
    //    try
    //    {

    //        var values = new List<KeyValuePair<string, string>>();

    //        ApiCaller<UsuarioDTO> apiCaller = new ApiCaller<UsuarioDTO>(_config, _logger);

    //        var result = await apiCaller.PostApiList("ObtenerUsuarios", values, AcuaBaseController.Usuario);

    //        //return Ok(result);
    //        _respuestaApi_ustos.StatusCode = HttpStatusCode.OK;
    //        _respuestaApi_ustos.IsSuccess = true;
    //        _respuestaApi_ustos.Result = result;
    //        return Ok(_respuestaApi_ustos);
    //    }
    //    catch (Exception e)
    //    {
    //        //return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
    //        _respuestaApi_ustos.StatusCode = HttpStatusCode.BadRequest;
    //        _respuestaApi_ustos.IsSuccess = false;
    //        _respuestaApi_ustos.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
    //        return BadRequest(_respuestaApi_ustos);
    //    }
    //}

    //[Authorize]
    //[HttpPost]
    //[Route("ObtenerDependencias")]
    //[ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<DependenciaDTO>))]
    //[ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    //[ProducesResponseType(401)]
    //[ProducesResponseType(StatusCodes.Status500InternalServerError)]
    //public async Task<IActionResult> ObtenerDependencias([FromBody] UsDepDTO data)
    //{
    //    try
    //    {

    //        var values = new List<KeyValuePair<string, string>>();

    //        ApiCaller<DependenciaDTO> apiCaller = new ApiCaller<DependenciaDTO>(_config, _logger);

    //        var result = await apiCaller.PostApiList("ObtenerDependencias", values, AcuaBaseController.Dependencia);

    //        _respuesta_depdto.StatusCode = HttpStatusCode.OK;
    //        _respuesta_depdto.IsSuccess = true;
    //        _respuesta_depdto.Result = result;
    //        return Ok(_respuesta_depdto);
    //    }
    //    catch (Exception e)
    //    {
    //        _respuesta_depdto.StatusCode = HttpStatusCode.BadRequest;
    //        _respuesta_depdto.IsSuccess = false;
    //        _respuesta_depdto.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
    //        return BadRequest(_respuesta_depdto);
    //    }
    //}

    //[Authorize]
    //[HttpPost]
    //[Route("ObtenerUsuariosInternosPorDependencia")]
    //[ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<List<UsuarioInternoDTO>>))]
    //[ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    //[ProducesResponseType(401)]
    //[ProducesResponseType(StatusCodes.Status500InternalServerError)]
    //public async Task<IActionResult> ObtenerUsuariosInternosPorDependencia([FromBody] UsDepDTO data)
    //{
    //    try
    //    {
            
    //        var legajo = data.autorizacion.nombreUsuario.Replace("L", "").Replace("l", "");
    //        RefreshTokenRequest rtrq = await _autorizacionService.DevolverRefreshTokenACUA(data.autorizacion);
            

    //        var values = new List<KeyValuePair<string, string>>();
    //        values.Add(new KeyValuePair<string, string>("codigodependencia", data.codigodependencia.ToString()));

    //        ApiCaller<UsuarioInternoDTO> apiCaller = new ApiCaller<UsuarioInternoDTO>(_config, _logger);

    //        var result = await apiCaller.PostApitokenList("ObtenerUsuariosInternosPorDependencia", values, rtrq.TokenExpirado, AcuaBaseController.Usuario);

    //        //return Ok(result);
    //        _respuestaApi_lusintdto.StatusCode = HttpStatusCode.OK;
    //        _respuestaApi_lusintdto.IsSuccess = true;
    //        _respuestaApi_lusintdto.Result = result;
    //        return Ok(_respuestaApi_lusintdto);
    //    }
    //    catch (Exception e)
    //    {
    //        //return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
    //        _respuestaApi_lusintdto.StatusCode = HttpStatusCode.BadRequest;
    //        _respuestaApi_lusintdto.IsSuccess = false;
    //        _respuestaApi_lusintdto.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
    //        return BadRequest(_respuestaApi_lusintdto);
    //    }
    //}

    //[Authorize]
    //[HttpPost]
    //[Route("ObtenerUsuariosInternosPorDependenciayNivelJerarquico")]
    //[ProducesResponseType(StatusCodes.Status200OK, Type = typeof(UsuarioInternoDTO))]
    //[ProducesResponseType(typeof(ValidationProblemDetails), StatusCodes.Status400BadRequest)]
    //[ProducesResponseType(401)]
    //[ProducesResponseType(StatusCodes.Status500InternalServerError)]
    //public async Task<IActionResult> ObtenerUsuariosInternosPorDependenciayNivelJerarquico([FromBody] UsDepYNjDTO data)
    //{
    //    try
    //    {
    //        //----
    //        var legajo = data.autorizacion.nombreUsuario.Replace("L", "").Replace("l", "");
    //        RefreshTokenRequest rtrq = await _autorizacionService.DevolverRefreshTokenACUA(data.autorizacion);
    //        //----

    //        var values = new List<KeyValuePair<string, string>>();
    //        values.Add(new KeyValuePair<string, string>("codigodependencia", data.codigodependencia.ToString()));
    //        values.Add(new KeyValuePair<string, string>("niveljerarquico", data.niveljerarquico.ToString()));

    //        ApiCaller<UsuarioInternoDTO> apiCaller = new ApiCaller<UsuarioInternoDTO>(_config, _logger);

    //        var result = await apiCaller.PostApitokenList("ObtenerUsuariosInternosPorDependenciayNivelJerarquico", values, rtrq.TokenExpirado, AcuaBaseController.Usuario);

    //        //return Ok(result);
    //        _respuestaApi_lusintdto.StatusCode = HttpStatusCode.OK;
    //        _respuestaApi_lusintdto.IsSuccess = true;
    //        _respuestaApi_lusintdto.Result = result;
    //        return Ok(_respuestaApi_lusintdto);
    //    }
    //    catch (Exception e)
    //    {
    //        //return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
    //        _respuestaApi_lusintdto.StatusCode = HttpStatusCode.BadRequest;
    //        _respuestaApi_lusintdto.IsSuccess = false;
    //        _respuestaApi_lusintdto.ErrorMessages.Add(e.Message + " STACKTRACE: " + e.StackTrace);
    //        return BadRequest(_respuestaApi_lusintdto);
    //    }
    //}


}
