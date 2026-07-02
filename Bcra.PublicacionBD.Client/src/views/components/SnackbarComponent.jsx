import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { Snackbar, Alert } from '@mui/material';


// src/types/snackbar.ts
// export interface SnackbarHandle {
//   showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
// }
// Usamos forwardRef para que TemaDialog pueda "hablar" con este componente
export const SnackbarComponent = forwardRef((props, ref) => {
  const [snackbarState, setSnackbarState] = useState({
    open: false,
    severity: 'success',
    message: ''
  });


  // Esto expone la función showSnackbar hacia afuera
  useImperativeHandle(ref, () => ({
    showSnackbar(severity, message) {
      setSnackbarState({
        open: true,
        severity: severity || 'success',
        message: message || ''
      });
    }
  }));

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarState(prev => ({ ...prev, open: false }));
  };

  return (
    <Snackbar 
      open={snackbarState.open} 
      autoHideDuration={4000} 
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    >
      <Alert onClose={handleClose} severity={snackbarState.severity} variant="filled" sx={{ width: '100%' }}>
        {snackbarState.message}
      </Alert>
    </Snackbar>
  );
});

export default SnackbarComponent;