
using Newtonsoft.Json;
using PublicacionBD.Api.Models.Acua;
using PublicacionBD.Api.Servicios;
using System.Net.Http.Headers;

namespace PublicacionBD.Api.AcuaApi;


public enum AcuaBaseController
{
    Login,
    Usuario,
    Dependencia
}


public class ApiCaller<T>
    where T : class
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _config;
    private readonly ILoggerService _logger;

    public ApiCaller(IConfiguration configuration, ILoggerService logger)
    {
        _httpClient = new HttpClient();
        _config = configuration;
        _logger = logger;

        // Set the base URL of the target API
        _httpClient.BaseAddress = new Uri(_config.GetSection("AcuaAPI").GetSection("URI").Value);
    }

    private string BuildApiUrl(AcuaBaseController controller, string endpoint)
    {
        string controllerName = Enum.GetName(typeof(AcuaBaseController), controller);
        return $"{controllerName}/{endpoint}";
    }

    public async Task<List<T>> PostApiList(string ApiUrl, List<KeyValuePair<string, string>> contentValues, AcuaBaseController acuaBaseController)
    {
        var content = new FormUrlEncodedContent(contentValues);

        try
        {
            string apiResult = BuildApiUrl(acuaBaseController, ApiUrl);

            HttpResponseMessage response = await _httpClient.PostAsync(apiResult, content);

            response.EnsureSuccessStatusCode();

            if (!response.IsSuccessStatusCode)
            {
                _logger.ERROR($"PostApi failed: {response.StatusCode}", "0");
                return null;
            }

            RespuestaApiACUA<List<T>> respuestaApi = new RespuestaApiACUA<List<T>>();

            var result = await response.Content.ReadAsStringAsync();


            if (string.IsNullOrEmpty(result))
            {
                // si vino vacio result null TODO: hacer logueo.
                return null;
            }

            respuestaApi = JsonConvert.DeserializeObject<RespuestaApiACUA<List<T>>>(result);
            return respuestaApi.Result;


        }
        catch (Exception ex)
        {
            // Handle exceptions (e.g., network errors, timeouts, etc.)
            //return ex.Message;
            _logger.ERROR($"PostApi failed: {ex}", "0");
            throw;

        }
        finally
        {
            _httpClient.Dispose();

        }
    }

    public async Task<T> PostApiObj(string ApiUrl, List<KeyValuePair<string, string>> contentValues, AcuaBaseController acuaBaseController)
    {
        var content = new FormUrlEncodedContent(contentValues);

        try
        {
            string apiResult = BuildApiUrl(acuaBaseController, ApiUrl);

            HttpResponseMessage response = await _httpClient.PostAsync(apiResult, content);

            response.EnsureSuccessStatusCode();

            if (!response.IsSuccessStatusCode)
            {
                _logger.ERROR($"PostApi failed: {response.StatusCode}", "0");
                return null;
            }

            RespuestaApiACUA<T> respuestaApi = new RespuestaApiACUA<T>();


            var result = await response.Content.ReadAsStringAsync();


            if (string.IsNullOrEmpty(result))
            {
                // si vino vacio return null TODO:ver de  hacer logueo.
                return null;

            }

            respuestaApi = JsonConvert.DeserializeObject<RespuestaApiACUA<T>>(result);
            return respuestaApi.Result;

        }
        catch (Exception ex)
        {
            // Handle exceptions (e.g., network errors, timeouts, etc.)
            //return ex.Message;
            _logger.ERROR($"PostApi failed: {ex}", "0");
            throw;

        }
        finally
        {
            _httpClient.Dispose(); // Clean up the HttpClient after use

        }
    }

    public async Task<T> PostApiTokenObj(string ApiUrl, List<KeyValuePair<string, string>> contentValues, string token, AcuaBaseController acuaBaseController)
    {
        var content = new FormUrlEncodedContent(contentValues);

        _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

        string apiResult = BuildApiUrl(acuaBaseController, ApiUrl);

        HttpResponseMessage response = await _httpClient.PostAsync(apiResult, content);
        response.EnsureSuccessStatusCode();

        if (!response.IsSuccessStatusCode)
        {
            _logger.ERROR($"PostApi failed: {response.StatusCode}", "0");
            return null;
        }

        RespuestaApiACUA<T> respuestaApi = new RespuestaApiACUA<T>();

        var result = await response.Content.ReadAsStringAsync();


        if (string.IsNullOrEmpty(result))
        {
            // si vino vacio return null TODO:ver de  hacer logueo.
            return null;

        }

        respuestaApi = JsonConvert.DeserializeObject<RespuestaApiACUA<T>>(result);
        return respuestaApi.Result;
    }

    public async Task<List<T>> PostApitokenList(string ApiUrl, List<KeyValuePair<string, string>> contentValues, string token, AcuaBaseController acuaBaseController)
    {
        var content = new FormUrlEncodedContent(contentValues);

        try
        {
            _httpClient.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", token);

            string apiResult = BuildApiUrl(acuaBaseController, ApiUrl);

            HttpResponseMessage response = await _httpClient.PostAsync(apiResult, content);

            response.EnsureSuccessStatusCode();

            if (!response.IsSuccessStatusCode)
            {
                _logger.ERROR($"PostApi failed: {response.StatusCode}", "0");
                return null;
            }

            RespuestaApiACUA<List<T>> respuestaApi = new RespuestaApiACUA<List<T>>();

            var result = await response.Content.ReadAsStringAsync();

            if (string.IsNullOrEmpty(result))
            {
                // si vino vacio return null TODO:ver de  hacer logueo.
                return null;

            }

            respuestaApi = JsonConvert.DeserializeObject<RespuestaApiACUA<List<T>>>(result);
            return respuestaApi.Result;
        }
        catch (Exception ex)
        {
            _logger.ERROR($"PostApi failed: {ex}", "0");
            throw;

        }
        finally
        {
            _httpClient.Dispose();

        }
    }
}
