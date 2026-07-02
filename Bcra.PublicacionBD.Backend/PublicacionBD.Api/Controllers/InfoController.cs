using BCRA.Oficios.Api.Helpers;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Principal;

namespace PublicacionBD.Api.Controllers
{
    [Route("api/info")]
    [ApiController]
    //[Authorize(AuthenticationSchemes = "Windows")]

    public class InfoController : ControllerBase
    {
        IHostEnvironment _env;
        //readonly ITokenAcquisition _tokenAcquisition;
        //readonly IRepository _repository;
        //private readonly GraphServiceClient _graphServiceClient;

        public InfoController(IHostEnvironment env/*, ITokenAcquisition tokenAcquisition, IRepository repository, GraphServiceClient graphServiceClient*/)
        {
            _env = env;
            //_tokenAcquisition = tokenAcquisition;
            //_graphServiceClient = graphServiceClient;
            //_repository = repository;
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [HttpGet]
        public IActionResult Version()
        {
            try
            {
                // Obtiene el directorio base de la aplicación
                string baseDirectory = AppDomain.CurrentDomain.BaseDirectory;

                // Reutilizar el método de VersionHelper para obtener las versiones
                List<string> versions = VersionHelper.GetDllVersions(baseDirectory);

                // Si no hay versiones, devolver 404
                if (versions.Contains("No se encontraron DLLs que empiecen con 'BCRA.' en la carpeta del ejecutable."))
                {
                    return NotFound(versions);
                }
                // Devolver las versiones encontradas
                return Ok(new { message = "Versión de DLLs BCRA.", versions });

            }
            catch (Exception e)
            {
                return BadRequest(new { error = e.Message });
            }
        }

        /// <summary>
        /// Returns 200 if IsDevelopment() returns true, otherwise 404
        /// </summary>
        /// <returns></returns>
        [HttpGet("isdev")]
        [Authorize]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult IsDevelopment()
        {
            if (_env.IsDevelopment()) return Ok();
            else return NotFound();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        [HttpGet("currentUser")]
        //[Authorize]        
        //[AuthorizeForScopes(Scopes = new[] { "user.read" })]  
        [Authorize(AuthenticationSchemes = "Windows")]
        public IActionResult GetUsername()
        {
            try
            {
                WindowsIdentity windowsIdentity = HttpContext.User.Identity as WindowsIdentity;
                //return Ok(/*Request.HttpContext.GetUserRole()*/);
                if (windowsIdentity != null)
                {
                    string userName = windowsIdentity.Name;
                    var UserClaims = windowsIdentity.UserClaims;
                    string userDomain = windowsIdentity.User?.Value;
                    string[] userGroups = windowsIdentity.Groups.Select(group => group.Translate(typeof(NTAccount)).Value).ToArray();

                    // Return user context
                    return Ok(new { userName, userDomain, userGroups });
                }
                else
                {
                    return NotFound();
                }
            }

            catch (Exception e)
            {
                return StatusCode(500, e.Message + " STACKTRACE: " + e.StackTrace);
            }
        }
    }
}
