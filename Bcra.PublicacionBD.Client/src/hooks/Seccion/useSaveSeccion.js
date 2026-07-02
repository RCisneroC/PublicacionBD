import { useMutation, useQueryClient } from '@tanstack/react-query';
import { SeccionApi } from '../../api/useSeccionApi'; // Importamos tu clase de servicio real

export const useSaveSeccion = () => {
  const queryClient = useQueryClient();
  const seccionService = new SeccionApi(); // Instanciamos el servicio

  return useMutation({
    mutationFn: async (seccionApiData) => {
      const isEditing = !!seccionApiData.cdSeccion;
      
      // Llamamos directamente a tus métodos de useSeccionApi.ts
      const response = isEditing 
        ? await seccionService.actualizar(seccionApiData.cdSeccion, seccionApiData) 
        : await seccionService.crear(seccionApiData);

      // Validamos el éxito según tu estructura RespuestaAPI
      if (!response.isSuccess) {
        throw new Error(response.errorMessages?.[0] || 'Error en la operación');
      }

      return response.result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['secciones'] });
    }
  });
};