import React, { useEffect, useRef } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Stack, FormControlLabel, Switch, CircularProgress 
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import SnackbarComponent from '../../SnackbarComponent';
import { useSaveTema } from '../../../../hooks/Temas/useSaveTema';
import { temaApi } from '../../../../api/useTemaApi';

// 1. Definimos la interfaz para que TypeScript reconozca 'showSnackbar'
interface SnackbarHandle {
  showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

// 2. Esquema de validación
const schema = yup.object({
  txNombre: yup
    .string()
    .required('El nombre es obligatorio')
    .min(3, 'Mínimo 3 caracteres')
    .test('checkUniqueName', 'Este nombre ya existe', async (value, context) => {
      const { data: originalData } = context.options.context as any;
      
      // 1. Si el campo está vacío o es igual al nombre original (edición), es válido
      if (!value || value.length < 3 || (originalData && value.toLowerCase().trim() === originalData.txNombre.toLowerCase().trim())) {
        return true;
      }

      try {
        // 2. Llamamos a la API. 'existe' será true si el array result tiene elementos.
        const existe = await temaApi.verificarNombre(value);
        
        // 3. Si existe es true, devolvemos false para que Yup dispare el mensaje de error
        return !existe; 
      } catch (error) {
        // Si la API falla, permitimos continuar por defecto (UX)
        console.error("Error validando nombre:", error);
        return true;
      }
    }),
  txDescripcion: yup.string(),
  inActivo: yup.boolean()
}).required();

const TemaDialog = ({ open, onClose, data }: any) => {
  // 3. Tipamos el Ref correctamente para eliminar el error 'never'
  const snackbarRef = useRef<SnackbarHandle>(null);
  
  const { mutate: guardarTema, isPending } = useSaveTema();

 

  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    // Pasamos el objeto data al contexto de Yup
    context: { data }, 
    defaultValues: { txNombre: '', txDescripcion: '', inActivo: true },
    // Validar cuando el usuario termina de escribir (mejor UX)
    mode: 'onBlur' 
  });

  useEffect(() => {
    if (open) {
      reset(data || { txNombre: '', txDescripcion: '', inActivo: true });
    }
  }, [data, open, reset]);

  // 4. El onSubmit ahora recibe los datos validados de Hook Form
  const onSubmit = (formData: any) => {
    guardarTema(formData, {
      onSuccess: () => {
        // Uso de optional chaining seguro gracias al tipado de la interfaz
        snackbarRef.current?.showSnackbar(
          'success', 
          data ? '¡Tema actualizado con éxito!' : '¡Nuevo tema creado!'
        );
        //setTimeout(onClose, 1000);
        onClose();
      },
      onError: (error: any) => {
        snackbarRef.current?.showSnackbar('error', `Error: ${error.message}`);
      }
    });
  };

  return (
    <>
      <SnackbarComponent ref={snackbarRef} />

      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold' }}>
          {data ? 'Editar Tema' : 'Nuevo Tema'}
        </DialogTitle>
        
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              fullWidth
              label="Nombre del Tema"
              {...register('txNombre')}
              error={!!errors.txNombre}
              helperText={errors.txNombre?.message}
              disabled={isPending}
            />

            <TextField
              fullWidth
              label="Descripción"
              {...register('txDescripcion')}
              error={!!errors.txDescripcion}
              helperText={errors.txDescripcion?.message}
              disabled={isPending}
            />

            <Controller
              name="inActivo"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Switch 
                      {...field}
                      checked={field.value} 
                      disabled={isPending}
                    />
                  }
                  label={field.value ? "Estado: Activo" : "Estado: Inactivo"}
                />
              )}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit" disabled={isPending}>
            Cancelar
          </Button>
          <Button 
            // IMPORTANTE: handleSubmit envuelve a tu función onSubmit
            onClick={handleSubmit(onSubmit)} 
            variant="contained" 
            disabled={isPending}
            startIcon={isPending && <CircularProgress size={20} color="inherit" />}
          >
            {isPending ? 'Guardando...' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TemaDialog;