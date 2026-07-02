import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ErrorHandler({ snackbarRef }) {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const error = params.get('error');

    if (error && snackbarRef?.current) {
      const errorMessages = {
        403: 'Acceso denegado. No tienes permisos.',
        401: 'Sesión expirada. Inicia sesión nuevamente.'
      };

      const message = errorMessages[error] || 'Ocurrió un error inesperado.';
      snackbarRef.current.showSnackbar('error', message);
    }
  }, [location, snackbarRef]);

  return null;
}
