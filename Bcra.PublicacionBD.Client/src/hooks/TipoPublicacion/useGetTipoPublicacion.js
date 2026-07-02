import { useQuery } from '@tanstack/react-query';
import { tipoPublicacionApi } from '../../api/useTipoPublicacionApi';


export const useGetTipoPublicacion = () => {
  return useQuery({
    queryKey: ['tipoPublicaciones'],
    queryFn: async () => {
      const response = await tipoPublicacionApi.obtenerTodos();
     // return response; 
     return response?.result || [];
    
    }
  });
};



