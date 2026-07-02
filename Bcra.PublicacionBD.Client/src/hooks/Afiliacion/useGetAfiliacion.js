import { useQuery } from '@tanstack/react-query';
import { afiliacionApi } from '../../api/useAfiliacionApi';


export const useGetAfiliacion = (pageNumber, pageSize) => {
  return useQuery({
    queryKey: ['afiliaciones', pageNumber, pageSize], // La llave ahora depende de la página
    queryFn: async () => {
      const response = await afiliacionApi.obtenerTodos(pageNumber, pageSize);
      // Retornamos toda la respuesta porque necesitaremos el objeto 'paging' en la UI
      return response; 
    },
    placeholderData: (previousData) => previousData, // Mantiene la tabla visible mientras carga la siguiente página
  });
};




