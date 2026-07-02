
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TemaApi } from '../../api/useTemaApi';

export const useDeleteTema = () => {
  const queryClient = useQueryClient();
  const temaService = new TemaApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await temaService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['temas'] });
    }
  });
};