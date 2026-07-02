import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PublicacionApi } from '../../api/usePublicacionApi'; // Importamos tu clase de servicio real

export const useSavePublicacion = () => {
  const queryClient = useQueryClient();
  const publicacionService = new PublicacionApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (publicacionData) => {
      const isEditing = !!publicacionData.CdPublicacion;
      
      // Llamamos directamente a tus métodos de usePublicacionApi.ts
      const response = isEditing 
        ? await publicacionService.actualizar(publicacionData.CdPublicacion, publicacionData) 
        : await publicacionService.crear(publicacionData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publicaciones'] });
    }
  });
};