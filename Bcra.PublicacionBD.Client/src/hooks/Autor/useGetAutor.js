import { useQuery } from '@tanstack/react-query';
import { autorApi } from '../../api/useAutorApi';


export const useGetAutor = (pageNumber, pageSize) => {
  return useQuery({
    queryKey: ['autores', pageNumber, pageSize], // La llave ahora depende de la página
    queryFn: async () => {
      const response = await autorApi.obtenerTodos(pageNumber, pageSize);
      // Retornamos toda la respuesta porque necesitaremos el objeto 'paging' en la UI
      return response; 
    },
    placeholderData: (previousData) => previousData, // Mantiene la tabla visible mientras carga la siguiente página
  });
};

