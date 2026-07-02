import { useQuery } from '@tanstack/react-query';
import { autorApi } from '../../api/useAutorApi';

export const useGetAutorActivos = () => {
  return useQuery({
    queryKey: ['autoresActivos'],
    queryFn: async () => {
      const response = await autorApi.obtenerActivos();
     // return response; 
     return response;
    
    }
  });
};



