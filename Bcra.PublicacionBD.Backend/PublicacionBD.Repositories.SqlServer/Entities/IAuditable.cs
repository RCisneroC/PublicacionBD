namespace PublicacionBD.Repositories.SqlServer.Entities;

public interface IAuditable
{
    string? CreadoPor { get; set; }
    DateTime FechaCreacion { get; set; }
    string? ModificadoPor { get; set; }
    DateTime? FechaModificacion { get; set; }
}