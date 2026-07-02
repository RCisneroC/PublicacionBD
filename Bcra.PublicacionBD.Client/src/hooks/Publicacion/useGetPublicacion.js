import { useQuery } from '@tanstack/react-query';
import { publicacionApi } from '../../api/usePublicacionApi';


export const useGetPublicacion = (pageNumber, pageSize,filters) => {
  return useQuery({
    queryKey: ['publicaciones', pageNumber, pageSize,filters], // La llave ahora depende de la página
    queryFn: async () => {

      const activeFilters = Object.fromEntries(
        Object.entries(filters).filter(([_, v]) => v !== '' && v !== null)
      );
      const response = await publicacionApi.obtenerTodos(pageNumber, pageSize,activeFilters);
      // Retornamos toda la respuesta porque necesitaremos el objeto 'paging' en la UI
      return response; 
    },
    placeholderData: (previousData) => previousData, // Mantiene la tabla visible mientras carga la siguiente página
  });
};

