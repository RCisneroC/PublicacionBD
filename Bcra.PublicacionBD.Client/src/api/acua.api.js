//require('dotenv').config();
import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const autenticar = async (usuario) => {
  let config = {
    method: 'post',
    redirect: 'follow',
    mode: 'cors',
    noAuth: true,
    headers: {
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  };

  let data = JSON.stringify({
    nombreUsuario: usuario,
    codigoSistema: import.meta.env.VITE_APP_CODIGOSISTEMA,
    numeroModuloInterno: import.meta.env.VITE_APP_NUMEROMODULOEXTERNO
  });

  try {
    const response = await apiClient.post('Acua/autenticar', data, config);
    const result = handleApiResponse(response);
    //console.log('autenticar: ' + JSON.stringify(result));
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
};

const getPerfil = async (usuario) => {
  let config = {
    method: 'post',
    redirect: 'follow',
    mode: 'cors',
    headers: {
      /*'Authorization': 'Bearer ' + token,*/
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  };

  let data = JSON.stringify({
    nombreUsuario: usuario,
    codigoSistema: import.meta.env.VITE_APP_CODIGOSISTEMA,
    numeroModuloInterno: import.meta.env.VITE_APP_NUMEROMODULOEXTERNO
  });

  try {
    const response = await apiClient.post('Acua/ObtenerPerfil', data, config);
    const result = handleApiResponse(response);
    //console.log('getPerfil: ' + JSON.stringify(result));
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
};

const getUsuario = async (usuario) => {
  let config = {
    method: 'post',
    redirect: 'follow',
    mode: 'cors',
    headers: {
      /*'Authorization': 'Bearer ' + token,*/
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  };

  let data = JSON.stringify({
    nombreUsuario: usuario,
    codigoSistema: import.meta.env.VITE_APP_CODIGOSISTEMA,
    numeroModuloInterno: import.meta.env.VITE_APP_NUMEROMODULOEXTERNO
  });

  try {
    const response = await apiClient.post('Acua/ObtenerUsuario', data, config);
    const result = handleApiResponse(response);
    //console.log('getUsuario: ' + JSON.stringify(result));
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
};

const getUsuarioPorDependencia = async (usuario, codigosDependencia) => {
  let config = {
    method: 'post',
    redirect: 'follow',
    mode: 'cors',
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  };

  let resultados = []; // Almacena los resultados combinados

  try {
    // Hacer múltiples llamadas en paralelo con Promise.all()
    await Promise.all(
      codigosDependencia.map(async (codigodependencia) => {
        let data = JSON.stringify({
          codigodependencia: codigodependencia,
          autorizacion: {
            nombreUsuario: usuario,
            codigoSistema: import.meta.env.VITE_APP_CODIGOSISTEMA,
            numeroModuloInterno: import.meta.env.VITE_APP_NUMEROMODULOEXTERNO
          }
        });

        try {
          const response = await apiClient.post('Acua/ObtenerUsuariosInternosPorDependencia', data, config);
          const result = handleApiResponse(response);

          if (result) {
            resultados = [...resultados, ...result]; // Unimos los resultados
          }
        } catch (error) {
          if (error.response) {
            console.error(`Error HTTP en dependencia ${codigodependencia}:`, error.response.status);
            if (error.response.data && error.response.data.errorMessages) {
              console.error('Mensaje del servidor:', error.response.data.errorMessages.join(', '));
            }
          } else {
            console.error(`Error de red en dependencia ${codigodependencia}:`, error.message);
          }
        }
      })
    );

    console.log('Usuarios combinados:', resultados);
    return resultados;
  } catch (error) {
    console.error('Error general obteniendo usuarios:', error);
    throw new Error('Error al obtener los usuarios para las dependencias proporcionadas.');
  }
};

const getDependencias = async (usuario) => {
  let config = {
    method: 'post',
    redirect: 'follow',
    mode: 'cors',
    headers: {
      /*'Authorization': 'Bearer ' + token,*/
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'application/json'
    }
  };

  let data = JSON.stringify({
    autorizacion: {
      nombreUsuario: usuario,
      codigoSistema: process.env.REACT_APP_CODIGOSISTEMA,
      numeroModuloInterno: process.env.REACT_APP_NUMEROMODULOEXTERNO
    }
  });

  try {
    const response = await apiClient.post('Acua/ObtenerDependencias', data, config);
    const result = handleApiResponse(response);
    console.log('ObtenerDependencias: ' + JSON.stringify(result));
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
};

export { autenticar, getPerfil, getUsuario, getUsuarioPorDependencia, getDependencias };
