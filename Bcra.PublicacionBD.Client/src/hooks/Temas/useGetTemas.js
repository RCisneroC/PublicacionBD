import { useQuery } from '@tanstack/react-query';
import { temaApi } from '../../api/useTemaApi';


export const useGetTemas = (pageNumber, pageSize) => {
  return useQuery({
    queryKey: ['temas', pageNumber, pageSize], // La llave ahora depende de la página
    queryFn: async () => {
      const response = await temaApi.obtenerTodos(pageNumber, pageSize);
      // Retornamos toda la respuesta porque necesitaremos el objeto 'paging' en la UI
      return response; 
    },
    placeholderData: (previousData) => previousData, // Mantiene la tabla visible mientras carga la siguiente página
  });
};

