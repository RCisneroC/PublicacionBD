import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Snackbar, Alert, useTheme } from '@mui/material';

export const CustomSnackbar = forwardRef((props, ref) => {
  const theme = useTheme();
  const [snackbarState, setSnackbarState] = useState({
    open: false,
    severity: 'success', // 'success', 'error', 'info', 'warning'
    message: '',
  });

  // Asignar un displayName para corregir el error de ESLint
  CustomSnackbar.displayName = 'CustomSnackbar';

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarState({ ...snackbarState, open: false });
  };

  const showSnackbar = (severity, message) => {
    setSnackbarState({ open: true, severity, message });
  };

  useImperativeHandle(ref, () => ({
    showSnackbar,
  }));

  return (
    <Snackbar
      open={snackbarState.open}
      autoHideDuration={6000}
      onClose={handleCloseSnackbar}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert
        onClose={handleCloseSnackbar}
        severity={snackbarState.severity}
        variant='filled'
        sx={{
          width: '100%',
          borderRadius: '8px', // Redondear bordes
          boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', // Sombra sutil
          padding: '10px 14px', // Padding interno ajustado
          fontSize: '0.9rem', // Tamaño de fuente ajustado
          fontWeight: '500', // Peso de fuente
          lineHeight: '1.5', // Espaciado entre líneas
          bgcolor:
            snackbarState.severity === 'success'
              ? theme.palette.success.dark
              : snackbarState.severity === 'error'
              ? theme.palette.error.main
              : snackbarState.severity === 'warning'
              ? theme.palette.warning.dark
              : theme.palette.primary.dark,
          color: 'white',
          '& .MuiAlert-icon': {
            color: 'white', // Color del icono
          },
        }}
      >
        {snackbarState.message}
      </Alert>
    </Snackbar>
  );
});

export default CustomSnackbar;
