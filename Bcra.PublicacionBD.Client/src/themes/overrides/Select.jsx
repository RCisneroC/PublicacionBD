// ==============================|| OVERRIDES - SELECT ||============================== //

export default function Select() {
  return {
    MuiSelect: {
      styleOverrides: {
        select: {
          paddingTop: 10,
          paddingBottom: 10,
          '&:focus': {
            backgroundColor: 'transparent'
          }
        }
      }
    }
  };
}
