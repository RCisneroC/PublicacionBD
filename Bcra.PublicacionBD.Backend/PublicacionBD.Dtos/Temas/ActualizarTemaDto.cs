using System.ComponentModel.DataAnnotations;

namespace PublicacionBD.Dtos.Tema;

public class ActualizarTemaDto
{
    [Required]
    public int CdTema { get; set; }

    [Required(ErrorMessage = "El nombre es obligatorio")]
    [StringLength(255, ErrorMessage = "El nombre no puede exceder los 255 caracteres")]
    public string TxNombre { get; set; } = string.Empty;

    [StringLength(1000, ErrorMessage = "La descripción no puede exceder los 1000 caracteres")]
    public string? TxDescripcion { get; set; }

    [StringLength(10, ErrorMessage = "El código JEL no puede exceder los 10 caracteres")]
    public string? TxCodigoJel { get; set; }

    public bool InActivo { get; set; }
}