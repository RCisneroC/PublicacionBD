// ==============================|| OVERRIDES - DIALOG TITLE ||============================== //

export default function DialogTitle(theme) {
  return {
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontSize: '1.15rem',
          backgroundColor: theme.vars.palette.primary.main,
          color: theme.vars.palette.secondary.light
        }
      }
    }
  };
}
