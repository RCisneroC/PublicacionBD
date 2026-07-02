using System;
using System.Collections.Generic;
using System.Security.Cryptography;
using System.Text;

namespace PublicacionBD.Api.Helpers;

public class TokenHelper
{

    public static string GenerarHashPermisos(List<string> roles)
    {
        if (roles == null || roles.Count == 0)
        {
            throw new ArgumentException("La lista de permisos no puede estar vacía", nameof(roles));
        }

        // Ordenar la lista de roles alfabéticamente para garantizar un orden consistente
        roles.Sort();
        // Convertir la lista de roles a una cadena concatenada separada por comas
        string permisosConcatenados = string.Join(",", roles);

        using (SHA256 sha256 = SHA256.Create())
        {
            byte[] bytes = Encoding.UTF8.GetBytes(permisosConcatenados);
            byte[] hashBytes = sha256.ComputeHash(bytes);

            StringBuilder stringBuilder = new StringBuilder();
            foreach (byte b in hashBytes)
            {
                stringBuilder.Append(b.ToString("x2"));
            }

            return stringBuilder.ToString(); // Retorna el hash en formato string
        }
    }

}
