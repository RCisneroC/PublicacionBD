import React, { useEffect, useRef } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Stack, FormControlLabel, Switch, CircularProgress 
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import SnackbarComponent from '../../SnackbarComponent';
// Importaciones adaptadas a la nueva entidad
import { useSaveTipoArticulo } from '../../../../hooks/TipoArticulo/useSaveTipoArticulo';
import { tipoArticuloApi } from '../../../../api/useTipoArticuloApi';

// 1. Interfaz para el manejo del Snackbar
interface SnackbarHandle {
  showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

// 2. Esquema de validación para Tipo de Artículo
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
      const existe = await tipoArticuloApi.verificarNombre(value);
      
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

const TipoArticuloDialog = ({ open, onClose, data }: any) => {
  const snackbarRef = useRef<SnackbarHandle>(null);
  
  // Hook de mutación para Tipo de Artículo
  const { mutate: guardarTipoArticulo, isPending } = useSaveTipoArticulo();

  const { register, handleSubmit, reset, control, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    context: { data }, 
    defaultValues: { txNombre: '', txDescripcion: '', inActivo: true },
    mode: 'onBlur' 
  });

  // Resetear el formulario cuando cambia la data o se abre el diálogo
  useEffect(() => {
    if (open) {
      reset(data || { txDescripcion: '', inActivo: true });
    }
  }, [data, open, reset]);

  const onSubmit = (formData: any) => {
    guardarTipoArticulo(formData, {
      onSuccess: () => {
        snackbarRef.current?.showSnackbar(
          'success', 
          data ? '¡Tipo de artículo actualizado!' : '¡Nuevo tipo de artículo creado!'
        );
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
          {data ? 'Editar Tipo de Artículo' : 'Nuevo Tipo de Artículo'}
        </DialogTitle>
        
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>

          <TextField
              fullWidth
              label="Nombre del Tipo de Artículo"
              {...register('txNombre')}
              error={!!errors.txNombre}
              helperText={errors.txNombre?.message}
              disabled={isPending}
            />
            <TextField
              fullWidth
              label="Descripción del Tipo de Artículo"
              {...register('txDescripcion')}
              error={!!errors.txDescripcion}
              helperText={errors.txDescripcion?.message}
              disabled={isPending}
              placeholder="Ej: Ensayo, Reseña, Investigación..."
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

export default TipoArticuloDialog;