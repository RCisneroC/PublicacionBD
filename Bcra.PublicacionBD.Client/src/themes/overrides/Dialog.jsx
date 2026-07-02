// ==============================|| OVERRIDES - DIALOG ||============================== //

export default function Dialog() {
  return {
    MuiDialog: {
      styleOverrides: {
        paper: {
          // Quitamos el padding superior para que el título quede pegado arriba
          padding: '0 0 12px 0',
          // Ocultamos cualquier fondo del contenido que sobresalga y recortamos a las esquinas redondeadas
          overflow: 'hidden'
        }
      }
    }
  };
}
