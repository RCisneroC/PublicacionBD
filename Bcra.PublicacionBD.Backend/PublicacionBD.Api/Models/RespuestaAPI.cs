using PublicacionBD.Dtos.Parametros;
using System.Net;

namespace publicacionBD.Api.Models;

public class RespuestaAPI<T>
{
    public RespuestaAPI()
    {
        ErrorMessages = new List<string>();
        Paging = null!;
        Result = default!;
    }

    public HttpStatusCode StatusCode { get; set; }
    public bool IsSuccess { get; set; } = true;
    public List<string> ErrorMessages { get; set; }
    public Paging Paging { get; set; }
    public T Result { get; set; }
}



