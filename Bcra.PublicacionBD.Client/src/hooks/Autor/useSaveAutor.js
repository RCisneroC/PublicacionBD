import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AutorApi } from '../../api/useAutorApi'; // Importamos tu clase de servicio real

export const useSaveAutor = () => {
  const queryClient = useQueryClient();
  const autorService = new AutorApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (autorData) => {
      const isEditing = !!autorData.cdAutor;
      
      // Llamamos directamente a tus métodos de useAutorApi.ts
      const response = isEditing 
        ? await autorService.actualizar(autorData.cdAutor, autorData) 
        : await autorService.crear(autorData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['autores'] });
    }
  });
};