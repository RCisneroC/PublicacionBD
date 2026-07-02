export default function Divider(theme) {
  const primaryColor = theme.vars?.palette?.primary?.main || theme.palette.primary.main;

  return {
    MuiDivider: {
      styleOverrides: {
        root: {
          border: 'none',
          height: 'auto',
          margin: 0,

          '&.MuiDivider-withChildren': {
            display: 'flex',
            alignItems: 'center',

            // LÍNEA IZQUIERDA (Antes de la palabra)
            '&::before': {
              content: '""',
              height: '1px',
              backgroundColor: primaryColor,
              border: 'none',
              // Si textAlign="left", la línea de la izquierda es corta
              flexBasis: '40px',
              flexGrow: 0,
              display: 'block'
            },

            // LÍNEA DERECHA (Después de la palabra)
            '&::after': {
              content: '""',
              height: '1px',
              backgroundColor: primaryColor,
              border: 'none',
              flexGrow: 1, // Siempre intenta ocupar el resto
              display: 'block'
            },

            // AJUSTE CUANDO ESTÁ CENTRADO
            '&.MuiDivider-textAlignCentered': {
              '&::before': {
                flexGrow: 1, // La línea izquierda se estira igual que la derecha
                flexBasis: 'auto'
              }
            },

            // AJUSTE CUANDO ESTÁ A LA IZQUIERDA
            '&.MuiDivider-textAlignLeft': {
              '&::before': {
                flexBasis: '30px', // Línea corta inicial
                flexGrow: 0
              }
            }
          }
        },
        wrapper: {
          paddingLeft: theme.spacing(2),
          paddingRight: theme.spacing(2),
          color: primaryColor,
          fontSize: '0.875rem',
          fontWeight: 700,
          whiteSpace: 'nowrap'
        }
      }
    }
  };
}
