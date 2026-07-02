using System.Globalization;
using System.Reflection;

namespace  BCRA.Oficios.Api.Helpers;

public static class VersionHelper
{
    public static List<string> GetDllVersions(string baseDirectory)
    {
        string[] dllFiles = Directory.GetFiles(baseDirectory, "BCRA.*.dll");

        var versions = new List<string>();

        if (dllFiles.Length == 0)
        {
            versions.Add("No se encontraron DLLs que empiecen con 'BCRA.' en la carpeta del ejecutable.");
            return versions;
        }

        foreach (string dllFile in dllFiles)
        {
            Assembly objAssembly = Assembly.LoadFrom(dllFile);
            string title = "Desconocido";
            Attribute objAtributo = Attribute.GetCustomAttribute(objAssembly, typeof(AssemblyTitleAttribute));
            if (objAtributo != null)
            {
                title = ((AssemblyTitleAttribute)objAtributo).Title;
            }

            Version version = objAssembly.GetName().Version;
            string versionString = $"{title} v. {version}";

            int dayOfYear = version.Build;
            DateTime date = new DateTime(DateTime.Now.Year, 1, 1).AddDays(dayOfYear - 1);
            string dateString = date.ToString("dd/MM", new CultureInfo("es-ES"));

            // Agregar el texto a la lista con un salto de línea implícito
            versions.Add($"{versionString} (compilado el día {dayOfYear}, es decir {dateString})");
        }

        return versions;
    }

}
