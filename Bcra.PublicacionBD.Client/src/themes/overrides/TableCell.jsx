// ==============================|| OVERRIDES - TABLE CELL ||============================== //

export default function TableCell(theme) {
  return {
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '6px 8px',
          fontSize: '0.875rem',
          borderColor: theme.vars.palette.grey[200],

          '&.MuiTableCell-head': {
            fontSize: '0.875rem',
            color: theme.vars.palette.common.white,
            fontWeight: 600,
            textAlign: 'center'
          }
        }
      }
    }
  };
}
