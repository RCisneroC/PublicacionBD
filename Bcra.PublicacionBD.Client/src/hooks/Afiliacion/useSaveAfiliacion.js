import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AfiliacionApi } from '../../api/useAfiliacionApi'; // Importamos tu clase de servicio real

export const useSaveAfiliacion = () => {
  const queryClient = useQueryClient();
  const afiliacionService = new AfiliacionApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (afiliacionData) => {
      const isEditing = !!afiliacionData.cdAfiliacion;
      
      // Llamamos directamente a tus métodos de useAfiliacionApi.ts
      const response = isEditing 
        ? await afiliacionService.actualizar(afiliacionData.cdAfiliacion, afiliacionData) 
        : await afiliacionService.crear(afiliacionData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['afiliaciones'] });
    }
  });
};