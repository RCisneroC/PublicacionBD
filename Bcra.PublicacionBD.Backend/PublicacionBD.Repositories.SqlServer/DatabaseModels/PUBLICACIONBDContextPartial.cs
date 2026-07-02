using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.DatabaseModels
{
 
    public partial class PublicacionBDContext : DbContext
    {
        // Aquí puedes agregar métodos personalizados o extensiones del contexto
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                IConfigurationRoot configuration = new ConfigurationBuilder()
                .SetBasePath(Directory.GetCurrentDirectory())
                .AddJsonFile("BaseDatos.json", optional: false, reloadOnChange: true)
                .Build();

                // Configuración de la conexión a SQL Server
                optionsBuilder.UseSqlServer(configuration.GetConnectionString("TemplateConnection"));

            }
        }
    }
}
