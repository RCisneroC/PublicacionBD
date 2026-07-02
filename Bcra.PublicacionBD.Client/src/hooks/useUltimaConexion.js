import { useEffect } from 'react';

const useUltimaConexion = () => {
  useEffect(() => {
    const INACTIVITY_TIMEOUT = 60 * 60 * 1000; // 60 minutos de inactividad

    let timeoutId;

    const resetInactivityTimeout = () => {
      clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        const ultimaConexion = new Date();
        localStorage.setItem('ultimaConexion', ultimaConexion.toISOString());
      }, INACTIVITY_TIMEOUT);
    };

    const handleBeforeUnload = () => {
      const ultimaConexion = new Date();
      localStorage.setItem('ultimaConexion', ultimaConexion.toISOString());
    };

    window.addEventListener('mousemove', resetInactivityTimeout);
    window.addEventListener('keydown', resetInactivityTimeout);
    window.addEventListener('click', resetInactivityTimeout);
    window.addEventListener('beforeunload', handleBeforeUnload);

    resetInactivityTimeout();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('mousemove', resetInactivityTimeout);
      window.removeEventListener('keydown', resetInactivityTimeout);
      window.removeEventListener('click', resetInactivityTimeout);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);
};

export default useUltimaConexion;
