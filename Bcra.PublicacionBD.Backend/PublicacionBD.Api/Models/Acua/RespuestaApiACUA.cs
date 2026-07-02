using System.Collections.Generic;
using System.Net;

namespace PublicacionBD.Api.Models.Acua;

public class RespuestaApiACUA<T>
     where T : class
{
    public RespuestaApiACUA()
    {
        ErrorMessages = new List<string>();
    }

    public HttpStatusCode StatusCode { get; set; }
    public bool IsSuccess { get; set; } = true;
    public List<string> ErrorMessages { get; set; }
    public T Result { get; set; }
}
