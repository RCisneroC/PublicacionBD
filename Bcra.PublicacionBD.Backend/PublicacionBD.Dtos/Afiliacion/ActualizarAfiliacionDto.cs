using System.ComponentModel.DataAnnotations;

namespace PublicacionBD.Dtos.Afiliacion;

public class ActualizarAfiliacionDto
{
    [Required(ErrorMessage = "Debe proporcionar el ID para actualizar")]
    public int CdAfiliacion { get; set; }

    [Required(ErrorMessage = "El nombre es obligatorio para la actualización")]
    [StringLength(255, ErrorMessage = "El nombre es demasiado largo")]
    public string TxNombreAfiliacion { get; set; } = string.Empty;

    public bool InActivo { get; set; }
}