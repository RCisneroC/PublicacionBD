import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TemaApi } from '../../api/useTemaApi'; // Importamos tu clase de servicio real

export const useSaveTema = () => {
  const queryClient = useQueryClient();
  const temaService = new TemaApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (temaData) => {
      const isEditing = !!temaData.cdTema;
      
      // Llamamos directamente a tus métodos de useTemaApi.ts
      const response = isEditing 
        ? await temaService.actualizar(temaData.cdTema, temaData) 
        : await temaService.crear(temaData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['temas'] });
    }
  });
};