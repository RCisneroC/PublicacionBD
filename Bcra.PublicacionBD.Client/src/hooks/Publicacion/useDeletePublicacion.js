
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PublicacionApi } from '../../api/usePublicacionApi';

export const useDeletePublicacion = () => {
  const queryClient = useQueryClient();
  const publicacionService = new PublicacionApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await publicacionService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['publicaciones'] });
    }
  });
};