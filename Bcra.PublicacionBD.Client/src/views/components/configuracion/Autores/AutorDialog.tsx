import React, { useEffect, useState, useRef, useMemo } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Stack, FormControlLabel, Switch,
  Autocomplete, Chip, CircularProgress ,Box
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Componentes y Hooks
import SnackbarComponent from '../../SnackbarComponent';
import { afiliacionApi } from '../../../../api/useAfiliacionApi';
import { useSaveAutor } from '../../../../hooks/Autor/useSaveAutor';
import { autorApi } from '../../../../api/useAutorApi';

// Interfaz para el Snackbar
interface SnackbarHandle {
  showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

const soloLetrasRegExp = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

// 2. Esquema de validación con comprobación de duplicados
const schema = yup.object({
  txNombre: yup
    .string()
    .required('El nombre es obligatorio')
    .matches(soloLetrasRegExp, 'El nombre solo debe contener letras'),
  txApellido: yup
    .string()
    .required('El apellido es obligatorio')
    .matches(soloLetrasRegExp, 'El apellido solo debe contener letras'),
  inActivo: yup.boolean(),
  afiliaciones: yup
    .array()
    .of(yup.object())
    .min(1, 'Debe seleccionar al menos una afiliación')
    .required('La afiliación es obligatoria')
})
.test('checkUniqueAutor', async (value, context) => {
  const { data: originalData } = context.options.context || {};
  const { txNombre, txApellido } = value || {};

  if (!txNombre || !txApellido) return true;

  if (originalData) {
    const nombreCompletoOriginal = (originalData.txNombreApellido || "").toLowerCase().trim();
    const nombreCompletoActual = `${txNombre} ${txApellido}`.toLowerCase().trim();
    if (nombreCompletoActual === nombreCompletoOriginal) {
      return true;
    }
  }

  try {
    const existe = await autorApi.verificarNombre(`${txNombre} ${txApellido}`.toLowerCase().trim());
    
    if (existe) {
      return context.createError({
        path: 'txApellido', 
        message: 'Esta combinación de Nombre y Apellido ya se encuentra registrada'
      });
    }
    return true; 
  } catch (error) {
    console.error("Error validando duplicado de autor:", error);
    return true; 
  }
})
.required();

const AutorDialog = ({ open, onClose, data }: any) => {
  const snackbarRef = useRef<SnackbarHandle>(null);
  const [listaAfiliaciones, setListaAfiliaciones] = useState<any[]>([]);
  
  // Hook de guardado
  const { mutate: guardarAutor, isPending } = useSaveAutor();

  const { register, handleSubmit, control, formState: { errors }, reset, watch } = useForm({
    resolver: yupResolver(schema),
    context: { data },
    defaultValues: {
      txNombre: '',
      txApellido: '',
      inActivo: true,
      afiliaciones: [] as any[]
    }
  });

  // Monitoreamos las afiliaciones seleccionadas actualmente en el formulario
  const watchAfiliaciones = watch('afiliaciones') || [];

  // =========================================================================
  // FILTRADO DINÁMICO: Elementos Activos + Elementos actualmente seleccionados
  // =========================================================================
  const afiliacionesFiltradas = useMemo(() => {
    const listado = Array.isArray(listaAfiliaciones) ? listaAfiliaciones : [];
    return listado.filter(item => {
      const estaActivo = item.inActivo === true || item.inActivo === 1 || item.inActivo === undefined;
      // Verificamos si este item ya se encuentra en el listado de seleccionados del autor
      const estaSeleccionado = watchAfiliaciones.some((selected: any) => selected?.cdAfiliacion === item.cdAfiliacion);
      
      return estaActivo || estaSeleccionado;
    });
  }, [listaAfiliaciones, watchAfiliaciones]);
  // =========================================================================

  // Control del ciclo de vida del diálogo
  useEffect(() => {
    if (open) {
      if (data) {
        const nombreCompleto = data?.txNombreApellido || "";
        const partes = nombreCompleto.trim().split(/\s+/);
        const nombreInit = partes[0] || "";
        const apellidoInit = partes.slice(1).join(" ") || "";

        reset({
          txNombre: nombreInit,
          txApellido: apellidoInit,
          inActivo: data?.inActivo ?? true,
          afiliaciones: data?.afiliaciones || []
        });
      } else {
        reset({
          txNombre: '',
          txApellido: '',
          inActivo: true,
          afiliaciones: []
        });
      }
    }
  }, [open, data, reset]);

  // Carga de catálogo de afiliaciones
  useEffect(() => {
    if (open) {
      afiliacionApi.obtenerActivos().then((res: any) => {
        console.log("Respuesta de afiliaciones:", res);
        const items = res.result || res ;
        setListaAfiliaciones(Array.isArray(items) ? items : []);
      });
    }
  }, [open]);

  const onSubmit = (formData: any) => {
    const idsAfiliaciones = formData.afiliaciones 
      ? formData.afiliaciones.map((af: any) => af.cdAfiliacion) 
      : [];
  
    const payload = {
      ...formData,
      cdAutor: data?.cdAutor,
      txNombreApellido: `${formData.txNombre} ${formData.txApellido}`.trim(),
      afiliacionesIds: idsAfiliaciones
    };

    guardarAutor(payload, {
      onSuccess: () => {
        snackbarRef.current?.showSnackbar(
          'success', 
          data ? '¡Autor actualizado con éxito!' : '¡Nuevo autor creado!'
        );
        onClose();
      },
      onError: (error: any) => {
        snackbarRef.current?.showSnackbar('error', `Error: ${error.message || 'No se pudo guardar'}`);
      }
    });
  };

  return (
    <>
      <SnackbarComponent ref={snackbarRef} />

      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold' }}>
          {data ? 'Editar Autor' : 'Nuevo Autor'}
        </DialogTitle>
        
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            
            {errors.root?.message && (
              <Box sx={{ color: 'error.main', fontSize: '0.875rem', textAlign: 'center', fontWeight: '500' }}>
                {errors.root.message}
              </Box>
            )}

            <TextField 
              fullWidth 
              label="Nombre del Autor" 
              {...register('txNombre')} 
              error={!!errors.txNombre || !!errors.root}
              helperText={errors.txNombre?.message?.toString()}
              InputLabelProps={{ shrink: true }} 
              disabled={isPending}
            />
            
            <TextField 
              fullWidth 
              label="Apellido del Autor" 
              {...register('txApellido')} 
              error={!!errors.txApellido || !!errors.root}
              helperText={errors.txApellido?.message?.toString()}
              InputLabelProps={{ shrink: true }} 
              disabled={isPending}
            />

            <Controller
              name="afiliaciones"
              control={control}
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  multiple
                  options={afiliacionesFiltradas} // <-- Usamos la lista combinada y filtrada aquí
                  getOptionLabel={(opt) => opt.txNombreAfiliacion || ""}
                  value={value || []}
                  isOptionEqualToValue={(o, v) => o.cdAfiliacion === v.cdAfiliacion}
                  onChange={(_, val) => {
                    onChange(val || []);
                  }}
                  disabled={isPending}
                  renderInput={(params) => (
                    <TextField 
                      {...params} 
                      label="Afiliaciones" 
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.afiliaciones}
                      helperText={errors.afiliaciones ? errors.afiliaciones.message?.toString() : ""}
                    />
                  )}
                  renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => {
                      const { key, ...tagProps } = getTagProps({ index });
                      return (
                        <Chip 
                          key={`${option.cdAfiliacion}-${index}`} 
                          label={option.txNombreAfiliacion} 
                          {...tagProps} 
                          size="small" 
                          color="primary"
                        />
                      );
                    })
                  }
                />
              )}
            />

            <Controller
              name="inActivo"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Switch 
                      checked={!!field.value} 
                      onChange={field.onChange} 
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
          <Button onClick={onClose} variant="outlined" color="inherit" disabled={isPending}>
            Cancelar
          </Button>
          <Button 
            onClick={handleSubmit(onSubmit, (err) => console.log("Errores detectados:", err))} 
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

export default AutorDialog;