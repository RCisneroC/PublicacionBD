using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace publicacionBD.Extensions.Middleware;


public class ExceptionsMiddleware
{
private readonly RequestDelegate _next;
private readonly ILogger<ExceptionsMiddleware> _logger;
protected readonly IHostEnvironment _env;

public ExceptionsMiddleware(RequestDelegate next, ILogger<ExceptionsMiddleware> logger, IHostEnvironment env)
{
    _next = next;
    _logger = logger;
    _env = env;
}

public async Task InvokeAsync(HttpContext context)
{
    try
    {
        await _next(context);
    }
    catch (Exception e)
    {
        context.Response.StatusCode = HandleException(e, out List<string> message);
        await context.Response.WriteAsync(JsonConvert.SerializeObject(message));
    }
}

private int HandleException(Exception e, out List<string> message)
{
    _logger?.LogError(e.Message);
    _logger?.LogError(e.StackTrace);

    if (_env.IsDevelopment() || e is KeyNotFoundException || e is InvalidOperationException || e is ApplicationException)
        message = new List<string>() { e.Message };
    else
        message = null;

    if (e.InnerException != null)
    {
        HandleException(e.InnerException, out List<string> im);
        if (im != null && im.Count > 0) message.AddRange(im);
    }

    if (e is KeyNotFoundException)
    {
        return StatusCodes.Status404NotFound;
    }
    else if (e is InvalidOperationException || e is ApplicationException)
    {
        return StatusCodes.Status400BadRequest;
    }
    else if (e is AggregateException ae)
    {
        foreach (var ex in ae.InnerExceptions)
        {
            HandleException(ex, out List<string> im);
            if (im != null && im.Count > 0) message.AddRange(im);
        }

        return StatusCodes.Status500InternalServerError;
    }
    else
    {
        return StatusCodes.Status500InternalServerError;
    }
}
}

public static class ExceptionsMiddlewareExtensions
{
public static IApplicationBuilder UseExceptionsMiddleware(this IApplicationBuilder builder)
{
    return builder.UseMiddleware<ExceptionsMiddleware>();
}
}