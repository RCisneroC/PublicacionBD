using System.ComponentModel.DataAnnotations;

namespace PublicacionBD.Dtos.TipoPublicacion;

public class ActualizarTipoPublicacionDto
{
    [Required]
    public int CdTipoPublicacion { get; set; }

    [Required(ErrorMessage = "El nombre es obligatorio")]
    [StringLength(100, ErrorMessage = "El nombre no puede exceder los 100 caracteres")]
    public string TxNombre { get; set; } = string.Empty;

    [StringLength(500, ErrorMessage = "La descripción no puede exceder los 500 caracteres")]
    public string? TxDescripcion { get; set; }

    public bool InActivo { get; set; }
}