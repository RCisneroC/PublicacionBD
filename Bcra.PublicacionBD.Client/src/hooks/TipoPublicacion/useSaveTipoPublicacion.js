import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TipoPublicacionApi } from '../../api/useTipoPublicacionApi'; // Importamos tu clase de servicio real

export const useSaveTipoPublicacion = () => {
  const queryClient = useQueryClient();
  const tipoPublicacionService = new TipoPublicacionApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (tipoPublicacionApiData) => {
      const isEditing = !!tipoPublicacionApiData.cdTipoPublicacion;
      
      // Llamamos directamente a tus métodos de useTipoPublicacionApi.ts
      const response = isEditing 
        ? await tipoPublicacionService.actualizar(tipoPublicacionApiData.cdTipoPublicacion, tipoPublicacionApiData) 
        : await tipoPublicacionService.crear(tipoPublicacionApiData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tipoPublicaciones'] });
    }
  });
};