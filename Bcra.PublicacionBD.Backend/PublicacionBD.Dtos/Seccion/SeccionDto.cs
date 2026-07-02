namespace PublicacionBD.Dtos.Seccion;

public class SeccionDto
{
    public int CdSeccion { get; set; }
    public string TxNombre { get; set; } = string.Empty;
    public string? TxDescripcion { get; set; }
    public bool InActivo { get; set; }
    public int? NuOrden { get; set; }

    // Auditoría
    public string? CreadoPor { get; set; }
    public DateTime FechaCreacion { get; set; }
    public string? ModificadoPor { get; set; }
    public DateTime? FechaModificacion { get; set; }
}