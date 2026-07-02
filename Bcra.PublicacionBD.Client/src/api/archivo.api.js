//require('dotenv').config({path: '../../.env'})
import axios from 'axios';
import { OficioDTO } from '../models/oficioDTO';
import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const descargarArchivo = async (idArchivo) => {
  const params = {
    idArchivo: idArchivo, // Ejemplo de datos
  };
  let config = {
    method: 'GET',
  };
  try {
    const response = await apiClient.get('Archivo/DescargarArchivo', {
      params: params,
    });
    //const result = handleApiResponse(response);
    console.log('Datos enviados y respuesta recibida:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error al enviar los datos:', error.message);
  }
};


const descargarArchivos = async (idsArchivo) => {
  try {
    const response = await apiClient.post('Archivo/DescargarArchivosZip',
      idsArchivo,
      {
        responseType: 'blob', // Necesario para manejar archivos binarios
      });

    const result = handleApiResponse(response);
    console.log('DescargarArchivosZip: ' + JSON.stringify(result));
    return result;
  } catch (error) {
    // Captura errores HTTP (como 4xx y 5xx)
    if (error.response) {
      // Axios puede proporcionar error.response si el servidor respondió con un error
      console.error('Error HTTP:', error.response.status); // Muestra el código de estado (400, 500, etc.)

      // Puedes extraer los mensajes de error si existen
      if (error.response.data && error.response.data.errorMessages) {
        throw new Error(error.response.data.errorMessages.join(', '));
      }
    } else {
      // Si el error no proviene de la API (por ejemplo, problemas de red)
      console.error('Error de red u otro tipo:', error.message);
      throw new Error('Error inesperado. Por favor, intenta nuevamente.');
    }
  }
}
/* try {
   const response = await apiClient.get('Archivo/DescargarLoteOficios', {
     params: params,
   });
   //const result = handleApiResponse(response);
   console.log('Datos enviados y respuesta recibida:', response.data);
   return response.data;
 } catch (error) {
   console.error('Error al enviar los datos:', error.message);
 }*/


const descargarArchivoNombrado = async (idArchivo) => {

  try {
    const params = {
      idArchivo: idArchivo, // Ejemplo de datos
    };
    const response = await apiClient.get('Archivo/DescargarArchivoNombreRepresentativo',

      {
        params: params,
      },
      {
        responseType: 'blob', // Necesario para manejar archivos binarios
      },);

    //const result = handleApiResponse(response);
    const result = response.data;
    console.log('DescargarArchivoNombreRepresentativo: ' + JSON.stringify(result));
    return result;
  } catch (error) {
    // Captura errores HTTP (como 4xx y 5xx)
    if (error.response) {
      // Axios puede proporcionar error.response si el servidor respondió con un error
      console.error('Error HTTP:', error.response.status); // Muestra el código de estado (400, 500, etc.)

      // Puedes extraer los mensajes de error si existen
      if (error.response.data && error.response.data.errorMessages) {
        throw new Error(error.response.data.errorMessages.join(', '));
      }
    } else {
      // Si el error no proviene de la API (por ejemplo, problemas de red)
      console.error('Error de red u otro tipo:', error.message);
      throw new Error('Error inesperado. Por favor, intenta nuevamente.');
    }
  }
}


export { descargarArchivo, descargarArchivos, descargarArchivoNombrado }
