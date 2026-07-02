
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using publicacionBD.Api.Models;
using PublicacionBD.Api.Servicios;

namespace  BCRA.Template.Helpers;


public class RequireRoleAttribute : AuthorizeAttribute, IAuthorizationFilter
{
    private readonly ILoggerService _logger;
    private readonly string[] _roles;

    public RequireRoleAttribute(string[] roles)
    {
        _roles = roles;
        _logger = new Logger();

    }

    public void OnAuthorization(AuthorizationFilterContext context)
    {
        try
        {
            // Verificar si el usuario está autenticado
            if (!context.HttpContext.User.Identity.IsAuthenticated)
            {
                context.Result = new UnauthorizedResult();
                return;
            }

            // Verificar si el usuario tiene el rol requerido
            var userRoles = context.HttpContext.User.Claims
                .Where(c => c.Type == Constantes.ClaimType)
                .Select(c => c.Value);

            var ConRol = false;

            foreach (string rl in userRoles)
            {

                if (_roles.ToList().Find(x => x == rl) != null)
                {
                    ConRol = true;
                    return;
                }
            }


            if (!ConRol)
            {
                context.Result = new ForbidResult();
            }
        }
        catch (Exception ex)
        {
            _logger.ERROR($"Error al buscar autorización: {ex.Message}", "0");
        }
    }
}
