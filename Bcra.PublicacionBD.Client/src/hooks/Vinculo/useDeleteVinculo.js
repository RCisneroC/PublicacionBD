
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {VinculoApi } from '../../api/useVinculoApi';

export const useDeleteVinculo = () => {
  const queryClient = useQueryClient();
  const vinculoService = new VinculoApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await vinculoService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vinculos'] });
    }
  });
};