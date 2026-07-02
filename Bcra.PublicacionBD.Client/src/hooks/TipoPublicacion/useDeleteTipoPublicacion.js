
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TipoPublicacionApi } from '../../api/useTipoPublicacionApi';

export const useDeleteTipoPublicacion = () => {
  const queryClient = useQueryClient();
  const tipoArticuloService = new  TipoPublicacionApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await tipoArticuloService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tipoPublicaciones'] });
    }
  });
};