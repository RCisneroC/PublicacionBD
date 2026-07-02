import apiClient from './apiClient';

//Obtiene el usuaurio logueado NT
const getCurrentUser = async () => {
  try {
    const response = await apiClient.get('info/CurrentUser', {
      withCredentials: true,
      noAuth: true
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      console.error('Error HTTP:', error.response.status);
    } else {
      console.error('Error de red o configuración:', error.message);
    }

    throw error;
  }
};

export { getCurrentUser };
