export const formatDate = (dateString) => {
    if (!dateString) return "N/A";
  
    const date = new Date(dateString);
  
    if (isNaN(date.getTime())) {
      return "Fecha inválida";
    }
  
    // Usamos una configuración manual para el formato DD/MM/YYYY
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  };