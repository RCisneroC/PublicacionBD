namespace publicacionBD.Api.Models;


public static class Constantes
{
    public const string JWT_CLAIM_ID = "cid";
    public const string JWT_CLAIM_USUARIO = "cusu";
    public const string ClaimType = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
    //----

    public enum EstadosExpediente
    {
        Nuevo = 1,
        Rechazado = 2
    }



}