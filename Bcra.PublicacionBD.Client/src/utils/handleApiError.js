/**
 * @file Manejador centralizado de errores de API para la UI.
 * @description Esta función interpreta un error de Axios, muestra un mensaje
 *              y/o realiza una acción (como redirigir).
 *              Debe ser llamada desde el bloque catch de un componente React.
 *
 * @param {Error} error - El objeto de error capturado.
 * @param {Function} showSnackbar - La función para mostrar el snackbar.
 * @param {Function} navigate - La función de navegación de React Router (`useNavigate`).
 * @param {string} [defaultMessage='Ocurrió un error inesperado.'] - Mensaje por defecto.
 */
export const handleApiError = (error, showSnackbar, navigate, defaultMessage = 'Ocurrió un error inesperado.') => {
  if (!error.response) {
    //debugger;
    showSnackbar('error', 'No se pudo conectar con el servidor. Verifique su conexión.');
    return;
  }

  const { status, data } = error.response;
  let messageToShow;

  switch (true) {
    // Caso 1: Error de autenticación (sesión expirada o inválida)
    case status === 401:
      showSnackbar('error', 'Su sesión ha expirado. Ingrese nuevamente.');
      // Asumiendo que la ruta de login es '/login'
      //navigate('/login?error=401');
      break;

    // Caso 2: Error de permisos
    case status === 403:
      showSnackbar('error', 'No tiene los permisos necesarios para realizar esta acción.');
      // Asumiendo que la ruta de login es '/login'
      //navigate('/login?error=403');
      break;

    // Caso 3: Errores del servidor (5xx)
    case status >= 500 && status < 600:
      messageToShow = 'Error en el servidor. Por favor, inténtelo más tarde.';
      showSnackbar('error', messageToShow);
      break;

    // Caso 4: Errores del cliente (4xx, excluyendo 401 y 403)
    case status >= 400 && status < 500:
      const apiErrorMessage = data?.message || (Array.isArray(data?.errorMessages) && data.errorMessages.join(', '));
      messageToShow = apiErrorMessage || defaultMessage;
      showSnackbar('error', messageToShow);
      break;

    // Caso por defecto
    default:
      showSnackbar('error', defaultMessage);
      break;
  }
};
