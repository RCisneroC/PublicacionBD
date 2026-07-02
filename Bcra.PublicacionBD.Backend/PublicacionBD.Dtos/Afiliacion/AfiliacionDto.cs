namespace PublicacionBD.Dtos.Afiliacion;

public class AfiliacionDto
{
    public int CdAfiliacion { get; set; }
    public string TxNombreAfiliacion { get; set; } = string.Empty;

    public bool InActivo { get; set; }


    // Información de auditoría
    public string? CreadoPor { get; set; }
    public DateTime FechaCreacion { get; set; }
    public string? ModificadoPor { get; set; }
    public DateTime? FechaModificacion { get; set; }
}