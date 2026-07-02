
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AutorApi } from '../../api/useAutorApi';

export const useDeleteAutor = () => {
  const queryClient = useQueryClient();
  const autorService = new AutorApi();

  return useMutation({
    mutationFn: async (id) => {
      // Llamamos a tu método eliminar
      const response = await autorService.eliminar(id);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'No se pudo eliminar');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['autores'] });
    }
  });
};