using log4net.Repository.Hierarchy;

using Microsoft.AspNetCore.Authentication.JwtBearer;

using Microsoft.AspNetCore.ResponseCompression;

using Microsoft.Extensions.DependencyInjection;

using Microsoft.IdentityModel.Tokens;

using publicacionBD.Api.Utilidades;

using publicacionBD.Extensions;

using publicacionBD.Extensions.Interfaces;

using PublicacionBD.Api.Servicios;

using PublicacionBD.Repositories.SqlServer;

using PublicacionBD.Repositories.SqlServer.Interceptors;

using System.Net.Mail;

using System.Text;



var builder = WebApplication.CreateBuilder(args);



// Leer orígenes desde appsettings.json

var origenesPermitidos = builder.Configuration

    .GetSection("origenesPermitidos")

    .Get<string[]>();



builder.Services.AddAuthentication(x =>

{

    x.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;

    x.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;

}).AddJwtBearer(x =>

{

    x.RequireHttpsMetadata = false;

    x.SaveToken = true;
    x.MapInboundClaims = false;
    x.TokenValidationParameters = new TokenValidationParameters



    {

        ValidateIssuerSigningKey = false,

        RequireSignedTokens = false,

        IssuerSigningKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(builder.Configuration.GetValue<string>("JWT:key"))),

        ValidateIssuer = false,

        RoleClaimType = "role",

        ValidateAudience = false,

        ValidateLifetime = false

    };

});



builder.Services.AddOutputCache(opciones =>

{

    opciones.DefaultExpirationTimeSpan = TimeSpan.FromSeconds(60);

    opciones.AddPolicy(nameof(PoliticaCacheSinAutenticacion), PoliticaCacheSinAutenticacion.Instance);

});



builder.Services.AddResponseCompression(options =>

{

    options.EnableForHttps = true;

    options.Providers.Add<BrotliCompressionProvider>();

    options.Providers.Add<GzipCompressionProvider>();

});



// ? CORS corregido

builder.Services.AddCors(options =>

{

    options.AddPolicy("WebAppPolicy", policy =>

    {

        policy.WithOrigins(origenesPermitidos)  // ? orígenes específicos

              .AllowAnyHeader()

              .AllowAnyMethod()

              .AllowCredentials();              // ? ahora es válido

    });

});



builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen();

builder.Services.AddHttpContextAccessor();

builder.Services.AddSingleton<AuditInterceptor>();

builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();

builder.Services.AddAutoMapper(cfg => { }, typeof(MappingProfile));

builder.Services.AddScoped<ILoggerService, PublicacionBD.Api.Servicios.Logger>();

builder.Services.AddScoped<IAutorizacionService, AutorizacionService>();

builder.Services.AgregarPersistenciaSqlServer(builder.Configuration, useInMemoryDatabase: false);



var app = builder.Build();



app.UseSwagger();

app.UseSwaggerUI();



app.UseHttpsRedirection();



// ? UseCors una sola vez, antes de Authentication/Authorization

app.UseCors("WebAppPolicy");



app.UseAuthentication();

app.UseAuthorization();



app.UseOutputCache();



app.MapControllers();



app.Run();

