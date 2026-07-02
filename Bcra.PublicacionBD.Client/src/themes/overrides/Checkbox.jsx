// ==============================|| OVERRIDES - CHECKBOX ||============================== //

export default function Checkbox(theme) {
  return {
    MuiCheckbox: {
      styleOverrides: {
        root: {
          '& + .MuiFormControlLabel-label': {
            marginTop: 2
          },
          color: theme?.vars?.palette?.grey?.[400],
          '&.Mui-checked': {
            color: theme?.vars?.palette?.secondary?.main
          },
          '&:hover': {
            backgroundColor: theme?.vars?.palette?.grey?.[300]
          },
          transform: 'scale(0.8)',
          padding: '2px'
        }
      }
    }
  };
}
