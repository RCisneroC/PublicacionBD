import { useMutation, useQueryClient } from '@tanstack/react-query';
import { VinculoApi } from '../../api/useVinculoApi';

export const useSaveVinculo = () => {
  const queryClient = useQueryClient();
  const vinculoService = new VinculoApi();

  return useMutation({
    mutationFn: async (vinculoData) => {
     
      
      let id;

      // Verificamos si es FormData o un objeto simple (por seguridad)
      if (vinculoData instanceof FormData) {
        id = vinculoData.get('CdPublicacionVinculo');
      } else {
        id = vinculoData.CdPublicacionVinculo;
      }

      const isEditing = !!id;

      // Llamamos a actualizar si existe el ID, de lo contrario a crear
      const response = isEditing 
        ? await vinculoService.actualizar(Number(id), vinculoData) 
        : await vinculoService.crear(vinculoData);

      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vinculos'] });
    }
  });
};