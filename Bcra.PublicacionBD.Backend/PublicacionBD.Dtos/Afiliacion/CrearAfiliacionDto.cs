using System.ComponentModel.DataAnnotations;

namespace PublicacionBD.Dtos.Afiliacion;

public class CrearAfiliacionDto
{
  

    [Required(ErrorMessage = "El nombre es obligatorio")]
    [StringLength(255, ErrorMessage = "El nombre no puede exceder los 255 caracteres")]
    public string TxNombreAfiliacion { get; set; } = string.Empty;

    public bool InActivo { get; set; }


}