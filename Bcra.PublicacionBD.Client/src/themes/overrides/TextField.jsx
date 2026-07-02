export default function TextField() {
  return {
    MuiTextField: {
      styleOverrides: {
        root: {
          margin: 0, // Eliminamos el margen que rompe la matemática del Grid
          width: '100%',
          display: 'flex', // Asegura que se comporte como bloque elástico

          // ESTO ES LA CLAVE:
          // Anulamos anchos mínimos que MUI mete por defecto y que
          // hacen que el sm={2} se desborde.
          minWidth: '0 !important',

          '& .MuiInputBase-root': {
            width: '100%', // Forzamos al contenedor del input
            minWidth: '0 !important'
          },
          '& .MuiInputBase-input': {
            fontSize: '0.875rem',
            textOverflow: 'ellipsis' // Si el texto es largo, que meta puntos suspensivos en vez de estirar el Grid
          }
        }
      },
      defaultProps: {
        variant: 'outlined',
        margin: 'none', // Cambiado de 'dense' para evitar saltos verticales
        size: 'small',
        fullWidth: true // Para que el componente intente siempre ocupar el Grid item
      }
    }
  };
}
