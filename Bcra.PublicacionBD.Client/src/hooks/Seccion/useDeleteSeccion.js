
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SeccionApi } from '../../api/useSeccionApi';

export const useDeleteSeccion = () => {
  const queryClient = useQueryClient();
  const seccionService = new  SeccionApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await seccionService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['secciones'] });
    }
  });
};