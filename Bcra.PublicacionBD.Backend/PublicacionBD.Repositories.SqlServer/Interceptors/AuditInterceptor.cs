using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using PublicacionBD.Repositories.SqlServer.Entities;

namespace PublicacionBD.Repositories.SqlServer.Interceptors;

public class AuditInterceptor : SaveChangesInterceptor
{
    private readonly IHttpContextAccessor? _httpContextAccessor;

    public AuditInterceptor(IHttpContextAccessor? httpContextAccessor = null)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    public override InterceptionResult<int> SavingChanges(
        DbContextEventData eventData,
        InterceptionResult<int> result)
    {
        UpdateAuditableEntities(eventData.Context);
        return base.SavingChanges(eventData, result);
    }

    public override ValueTask<InterceptionResult<int>> SavingChangesAsync(
        DbContextEventData eventData,
        InterceptionResult<int> result,
        CancellationToken cancellationToken = default)
    {
        UpdateAuditableEntities(eventData.Context);
        return base.SavingChangesAsync(eventData, result, cancellationToken);
    }

    private void UpdateAuditableEntities(DbContext? context)
    {
        if (context == null) return;

        var entries = context.ChangeTracker.Entries<IAuditable>();
        var currentUser = GetCurrentUser();
        var currentTime = DateTime.UtcNow;

        foreach (var entry in entries)
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreadoPor = currentUser;
                entry.Entity.FechaCreacion = currentTime;
            }
            else if (entry.State == EntityState.Modified)
            {
                entry.Entity.ModificadoPor = currentUser;
                entry.Entity.FechaModificacion = currentTime;
            }
        }
    }

    private string GetCurrentUser()
    {
      

        var user = _httpContextAccessor?.HttpContext?.User;

        if (user?.Identity?.IsAuthenticated == true)
        {
            // 1. Intentar obtener el nombre si es una identidad de Windows (Legajo/Dominio)
            if (!string.IsNullOrEmpty(user.Identity.Name))
            {
                return user.Identity.Name.Contains('\\')
                    ? user.Identity.Name.Split('\\')[1]
                    : user.Identity.Name;
            }

            // 2. Intento secundario: Buscar el ID de usuario del JWT ("nameid" en tu JSON)
            // Probamos con el tipo estándar (mapeado) y con el string directo "nameid"
            var nameIdClaim = user.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value
                              ?? user.FindFirst("nameid")?.Value;

            if (!string.IsNullOrEmpty(nameIdClaim))
            {
                return nameIdClaim; // Esto te devolverá el "10997"
            }

            // 3. Intento terciario por si viene bajo el Claim estándar de Name
            var nameClaim = user.FindFirst(System.Security.Claims.ClaimTypes.Name)?.Value;
            if (!string.IsNullOrEmpty(nameClaim))
            {
                return nameClaim;
            }
        }

        // Si no hay contexto HTTP o no está autenticado (ej: migraciones, seeders), usar "Sistema"
        return "Sistema";
    }
}