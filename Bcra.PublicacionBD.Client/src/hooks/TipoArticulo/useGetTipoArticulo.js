import { useQuery } from '@tanstack/react-query';
import { tipoArticuloApi } from '../../api/useTipoArticuloApi';


export const useGetTipoArticulo = () => {
  return useQuery({
    queryKey: ['tipoArticulos'],
    queryFn: async () => {
      const response = await tipoArticuloApi.obtenerTodos();
     // return response; 
     return response?.result || [];
    
    }
  });
};



