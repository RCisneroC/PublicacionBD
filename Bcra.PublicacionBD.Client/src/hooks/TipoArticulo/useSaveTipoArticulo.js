import { useMutation, useQueryClient } from '@tanstack/react-query';
import { TipoArticuloApi } from '../../api/useTipoArticuloApi'; // Importamos tu clase de servicio real

export const useSaveTipoArticulo = () => {
  const queryClient = useQueryClient();
  const tipoArticuloService = new TipoArticuloApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (tipoArticuloApiData) => {
      const isEditing = !!tipoArticuloApiData.cdTipoArticulo;
      
      // Llamamos directamente a tus métodos de useTipoArticuloApi.ts
      const response = isEditing 
        ? await tipoArticuloService.actualizar(tipoArticuloApiData.cdTipoArticulo, tipoArticuloApiData) 
        : await tipoArticuloService.crear(tipoArticuloApiData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tipoArticulos'] });
    }
  });
};