import axios from 'axios';

// Normalizar URLs desde .env (acepta nombres nuevos y anteriores)
const API_DEF = (import.meta.env.VITE_APP_URI_API_DEF || import.meta.env.VITE_APP_URI_API || '').trim();
const API_2 = (import.meta.env.VITE_APP_URI_API_2 || import.meta.env.VITE_APP_URI_API2 || '').trim();

// Helpers
const isAbsoluteUrl = (url = '') => /^https?:\/\//i.test(url);

const getApiBaseUrl = () => {
  const { pathname } = window.location;

  // Rama F5 fija (tal cual se pidió restaurar)
  if (pathname.includes('/f5-w-')) {
    return 'https://portal.bcra.gob.ar/f5-w-68747470733a2f2f736572766963696f737773342e626372612e6e6574$$/BCRA.oficios.api/api/';
  }

  // Default: API_DEF (PublicacionBD)
  return API_DEF;
};

const resolveServiceBase = (service) => {
  if (service === 'api2' && API_2) return API_2;
  if ((service === 'def' || service === 'api1' || service === 'default') && API_DEF) return API_DEF;
  return API_DEF; // fallback mantiene compatibilidad
};

const redirectToLogin = (errorCode = '') => {
  const { origin, pathname } = window.location;

  // Detectar path base dinámico (compatible con F5 e interno)
  const baseMatch = pathname.match(/(.*?\/PublicacionBD[^/]*)\//);
  const redirectBase = baseMatch ? `${origin}${baseMatch[1]}/` : `${origin}/PublicacionBD/`;

  // Guardar el error temporalmente
  if (errorCode) {
    sessionStorage.setItem('redirectErrorCode', errorCode);
  }

  // Redirigir sin query string
  window.location.href = redirectBase;
};

const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  },
  maxBodyLength: Infinity,
  timeout: 30000
});

// Interceptor de solicitud
apiClient.interceptors.request.use(
  (config) => {
    // Override por llamada SOLO si se pasó explícitamente config.service
    if (Object.prototype.hasOwnProperty.call(config, 'service')) {
      const service = config.service;
      const url = config.url || '';
      if (!isAbsoluteUrl(url)) {
        config.baseURL = resolveServiceBase(service);
      }
      delete config.service; // evitar arrastre del flag
    }
    if (config.noAuth) {
      // Si la petición no requiere autenticación, simplemente regresar la configuración
      return config;
    }
    const token = sessionStorage.getItem('accessToken'); // O el método que uses para obtener el token

    if (token) {
      // Asegurar headers inicializados
      config.headers = config.headers || {};
      config.headers['Authorization'] = 'Bearer ' + token;
    } else {
      // Redirige al inicio de la aplicación
      //window.location.href = '/PublicacionBD/';
      redirectToLogin();
      // Puedes manejar el caso cuando no hay token, como redirigir al usuario al login
      throw new Error('No token found');
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para respuestas
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // --- BLOQUE DE DEBUG ---
    if (error.response) {
      // El servidor respondió, pero Axios no pudo procesarlo o es un error 4xx/5xx
      console.error('Status del error:', error.response.status);
      console.error('Data recibida (puede ser el HTML):', error.response.data);

      // Si recibes un string que empieza con <!doctype, aquí lo verás claro
      if (typeof error.response.data === 'string' && error.response.data.includes('<!doctype')) {
        console.warn('¡ALERTA!: El servidor devolvió HTML en lugar de JSON. Revisa la URL o el Proxy.');
      }
    } else if (error.request) {
      // La petición se hizo pero no hubo respuesta (error de red)
      console.error('Error de red o servidor caído:', error.request);
    }
    // -----------------------

    // Adjuntar metadatos útiles para diagnóstico (sin afectar UI)
    try {
      const cfg = error.config || {};
      const resp = error.response || {};
      const headers = resp.headers || {};
      const ct = headers['content-type'] || headers['Content-Type'] || '';
      const isHtml = (typeof ct === 'string' && /text\/html/i.test(ct)) || (typeof resp.data === 'string' && /^<!doctype/i.test(resp.data));

      error.__meta = {
        service: cfg.service,
        method: (cfg.method || '').toUpperCase(),
        url: cfg.baseURL ? `${cfg.baseURL}${cfg.url}` : cfg.url,
        baseResolved: cfg.baseURL,
        status: resp.status,
        code: error.code,
        isHtml,
        isNetwork: !error.response,
        traceId: headers['x-correlation-id'] || resp.data?.traceId,
        responseURL: resp.request?.responseURL
      };
    } catch (_) {
      // no-op
    }

    // Para CUALQUIER error (401, 403, 404, 500, de red, etc.),
    // dejamos que la promesa sea rechazada.
    // Esto permite que el bloque .catch() en el componente que hizo la llamada
    // lo capture y lo envíe a 'handleApiError'.

    return Promise.reject(error);
  }
);

export default apiClient;
