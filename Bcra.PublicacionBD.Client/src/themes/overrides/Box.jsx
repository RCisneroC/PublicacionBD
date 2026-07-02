export default function Box(theme) {
  return {
    MuiBox: {
      styleOverrides: {
        root: {
          // ✅ Box-sizing institucional (BCRA)
          // Incluye padding y border en cálculo de ancho para evitar desbordamientos
          boxSizing: 'border-box',

          // ✅ Expansión completa controlada (opt-in)
          // Usar: <Box data-fullwidth="true">...</Box>
          // Justificación: Control explícito sin afectar todos los Box del sistema
          '&[data-fullwidth="true"]': {
            width: '100%',
            maxWidth: '100%',
            display: 'flex',
            flexDirection: 'column',

            // ✅ Asegurar que hijos directos también respeten el ancho
            '& > *': {
              width: '100%',
              boxSizing: 'border-box'
            }
          }
        }
      }
    }
  };
}
