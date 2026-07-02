export const handleApiResponse = (response) => {

  // Si la respuesta es binaria (blob), no intentes acceder a `response.data.isSuccess`
  if (response.config.responseType === 'blob') {
    return response.data; // Devuelve el blob directamente
  }

  if (response.status === 200 && response.data.isSuccess) {
    return response.data.result;
  } else {
    const errorMessage =
      response.data.errorMessages.length > 0
        ? response.data.errorMessages.join(', ')
        : 'Unknown error';

    // Aquí lanzamos el error con el mensaje de la API
    throw new Error(errorMessage);
  }
};
