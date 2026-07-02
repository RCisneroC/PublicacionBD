import { useQuery } from '@tanstack/react-query';
import { seccionApi } from '../../api/useSeccionApi';

export const useGetSeccionActivos = () => {
  return useQuery({
    queryKey: ['seccionesActivos'],
    queryFn: async () => {
      const response = await seccionApi.obtenerActivos();
     // return response; 
     return response;
    
    }
  });
};



