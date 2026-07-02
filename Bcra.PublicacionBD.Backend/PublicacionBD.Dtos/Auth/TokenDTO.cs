namespace PublicacionBD.Dtos.Auth;
public class TokenDTO
{
    public string Token { get; set; }
    public string RefreshToken { get; set; }
    public bool Resultado { get; set; }
    public string Msg { get; set; }
}
