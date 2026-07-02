
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TipoArticuloApi } from '../../api/useTipoArticuloApi';

export const useDeleteTipoArticulo = () => {
  const queryClient = useQueryClient();
  const tipoArticuloService = new  TipoArticuloApi();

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
      queryClient.invalidateQueries({ queryKey: ['tipoArticulos'] });
    }
  });
};