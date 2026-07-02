import { useQuery } from '@tanstack/react-query';
import { publicacionApi } from '../../api/usePublicacionApi';

export const useGetPublicacionActivas = () => {
  return useQuery({
    queryKey: ['publicacionesActivas'],
    queryFn: async () => {
      const response = await publicacionApi.buscar();
     // return response; 
     return response;
    
    }
  });
};
