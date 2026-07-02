import { useState, useEffect, useRef } from 'react';

import { RouterProvider, useLocation, useNavigate } from 'react-router-dom';
import { useSnackbar } from 'contexts/SnackbarContext';

// routing
import ThemeRoutes from 'routes';

//import Routes from 'routes';

// project imports
import NavigationScroll from 'layout/NavigationScroll';

import ThemeCustomization from 'themes';

import { handleApiError } from './utils/handleApiError';

// auth provider

import { useDispatch, useSelector } from 'react-redux';
import { setLoading } from 'store/loadingSlice';
import LoadingBackdrop from 'ui-component/LoadingBackdrop';

//ACUA
import { getPerfil, getUsuario, autenticar } from 'api/acua.api';
import { getCurrentUserLegajo, saveDataToSessionStorage } from './utils/methos';

import useUltimaConexion from './hooks/useUltimaConexion';

// ==============================|| APP ||============================== //

export default function App() {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.loading.loading);
  const navigate = useNavigate();
  const { showSnackbar } = useSnackbar();
  //const snackbarRef = useRef();
  const event = new Event('storage');

  const [version, setVersion] = useState(null);

  useEffect(() => {
    const baseName = import.meta.env.BASE_URL || import.meta.env.VITE_APP_BASE_NAME || '/';
    const base = baseName.endsWith('/') ? baseName : `${baseName}/`;
    const url = `${base}version.json`;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setVersion(data))
      .catch((err) => console.error('Error cargando la versión:', err));
  }, []);

  console.log(
    `%cAMBIENTE: ${import.meta.env.VITE_APP_NODE_ENV} | BUILD: ${
      import.meta.env.VITE_APP_NODE_ENV
    } | API: ${import.meta.env.VITE_APP_URI_API} | Version: ${version?.version} (${version?.buildTime})`,
    import.meta.env.VITE_APP_NODE_ENV === 'development' || 'localhost' ? 'color: green; font-size: 17px' : 'color: red; font-size: 20px'
  );
  useEffect(() => {
    loadCurrentUser();
  }, []);

  //-----------------OBTENGO EL USUARIO------------------//

  /**
   * Orquesta el proceso de carga inicial de datos del usuario.
   * Determina si la aplicación se ejecuta en un entorno local o de producción
   * para obtener el legajo del usuario y, posteriormente, carga su perfil completo.
   */
  const loadCurrentUser = () => {
    // 1. Activa el indicador de carga global para notificar al usuario que una operación está en curso.
    dispatch(setLoading(true));

    let legajo;

    // 2. Verifica si la aplicación se está ejecutando en el entorno de desarrollo 'localhost'.
    if (import.meta.env.VITE_APP_NODE_ENV === 'localhost') {
      // 2.1. MODO LOCAL: Obtiene el legajo directamente desde las variables de entorno (.env).
      // Esto permite simular un usuario específico durante el desarrollo sin necesidad de autenticación real.
      legajo = import.meta.env.VITE_APP_LEGAJO;

      // Carga los datos del perfil usando el legajo simulado.
      loadProfileDataGeneric(legajo).finally(() => {
        // Se asegura de desactivar el indicador de carga, haya tenido éxito o no la operación.
        dispatch(setLoading(false));
      });
    } else {
      // 2.2. MODO PRODUCCIÓN: Inicia el flujo de autenticación real.
      // Llama a la función que obtiene el legajo del usuario autenticado en el dominio (ej: a través de NTLM).
      getCurrentUserLegajo()
        .then((result) => {
          // 3. ÉXITO: Si la llamada es exitosa, se recibe el legajo del usuario.
          legajo = result;
          // Encadena la siguiente promesa: llama a la función que carga el resto de los datos del perfil.
          return loadProfileDataGeneric(legajo);
        })
        .catch((error) => {
          // 4. ERROR: Si cualquier promesa en la cadena falla (obtener legajo o cargar perfil),
          // la ejecución salta a este bloque.

          // Llama al manejador de errores centralizado para mostrar un mensaje consistente al usuario.
          handleApiError(error, showSnackbar, navigate, 'Problemas para conectar con el servidor, intente más tarde.');

          // Registra el error detallado en la consola para fines de depuración.
          console.error('Error al obtener el legajo NTLM :', error);
        })
        .finally(() => {
          // 5. FINALIZACIÓN: Este bloque se ejecuta siempre, tanto si la operación tuvo éxito como si falló.
          // Su única responsabilidad es garantizar que el indicador de carga se desactive.
          dispatch(setLoading(false));
        });
    }
  };

  /**
   * Carga secuencialmente los datos del perfil del usuario una vez que se tiene el legajo.
   * Cada dato obtenido se guarda en `sessionStorage` para su uso en la aplicación.
   */
  const loadProfileDataGeneric = (legajo) => {
    // Inicia la cadena de promesas para cargar los datos del usuario.
    // La función devuelve la cadena de promesas para que el llamador (loadCurrentUser) pueda encadenar .finally().
    return autenticar(legajo)
      .then((info) => {
        // 1. AUTENTICACIÓN: Se obtiene el token de acceso.
        //console.log('accessToken: ' + info.token);
        // Guarda el token en la sesión del navegador para ser utilizado por el apiClient en futuras peticiones.
        saveDataToSessionStorage('accessToken', info.token);

        // Encadena la siguiente llamada: obtener el perfil del usuario.
        return getPerfil(legajo);
      })
      .then((perfil) => {
        // 2. OBTENCIÓN DE PERFIL: La promesa anterior se resolvió con el perfil.
        // Guarda los datos del perfil en la sesión.
        saveDataToSessionStorage('profileData', perfil);

        // Dispara un evento 'storage' personalizado. Esto es útil para que otras partes de la aplicación
        // (como otros tabs o componentes que escuchan este evento) puedan reaccionar al cambio de datos.
        event.key = 'profileData';
        window.dispatchEvent(event);

        // Encadena la siguiente llamada: obtener los datos completos del usuario.
        return getUsuario(legajo);
      })
      .then((user) => {
        // 3. OBTENCIÓN DE USUARIO: La promesa anterior se resolvió con los datos del usuario.
        // Guarda los datos del usuario en la sesión.
        saveDataToSessionStorage('userData', user);
      })
      .catch((error) => {
        // 4. MANEJO DE ERRORES: Si alguna de las promesas en la cadena es rechazada, la ejecución salta a este bloque.
        // Registra el error en la consola para depuración.
        console.error('Error al cargar los datos del usuario:', error);
        handleApiError(error, showSnackbar, navigate, 'Problemas al cargar los datos del usuario, intente más tarde.');

        // Re-lanza el error para que la cadena de promesas siga en estado "rechazada".
        // Esto es CRUCIAL para que el .catch() en la función `loadCurrentUser` se active y
        // pueda mostrar el mensaje de error al usuario a través del snackbar.
        throw error;
      });
  };

  // customization slice no implementado aún

  useUltimaConexion();

  return (
    <ThemeCustomization>
      <NavigationScroll>
        <LoadingBackdrop open={loading} />
        <ThemeRoutes />
      </NavigationScroll>
    </ThemeCustomization>
  );
}
