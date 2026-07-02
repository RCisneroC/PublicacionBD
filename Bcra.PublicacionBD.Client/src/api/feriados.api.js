import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const GetEsFeriado = async (fechaHoy) => {
  try {
    const response = await apiClient.get('Feriado/EsFeriado?date=' + fechaHoy); // Reemplaza con tu endpoint y datos
    const result = handleApiResponse(response);
    console.log('Datos enviados y respuesta recibida:', result);
    return result;
  } catch (error) {
    console.error('Error al enviar los datos:', error.message);
  }
};

export { GetEsFeriado };
