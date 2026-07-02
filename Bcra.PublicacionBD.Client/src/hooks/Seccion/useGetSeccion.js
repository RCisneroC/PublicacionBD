import { useQuery } from '@tanstack/react-query';
import { seccionApi } from '../../api/useSeccionApi';


export const useGetSeccion = () => {
  return useQuery({
    queryKey: ['secciones'],
    queryFn: async () => {
      const response = await seccionApi.obtenerTodos();
     // return response; 
     return response?.result || [];
    
    }
  });
};



