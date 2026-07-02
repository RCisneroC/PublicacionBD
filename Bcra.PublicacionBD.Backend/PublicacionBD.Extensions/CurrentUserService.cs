
using Microsoft.AspNetCore.Http;
using publicacionBD.Extensions.Interfaces;
using System.Security.Claims;

namespace publicacionBD.Extensions;

public class CurrentUserService : ICurrentUserService
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public CurrentUserService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
        CurrentUserContext.CurrentUserId = GetUserId();
    }

    public string? GetUserId()
    {
        var user = _httpContextAccessor.HttpContext?.User;

        // Verificar si hay un usuario autenticado
        if (user?.Identity?.IsAuthenticated != true)
            return null;

        return user.FindFirst(ClaimTypes.NameIdentifier)?.Value;

    }

}
