
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AfiliacionApi } from '../../api/useAfiliacionApi';

export const useDeleteAfiliacion = () => {
  const queryClient = useQueryClient();
  const afiliacionService = new AfiliacionApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await afiliacionService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['afiliaciones'] });
    }
  });
};