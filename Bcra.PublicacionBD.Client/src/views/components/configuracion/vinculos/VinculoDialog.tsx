import React, { useEffect, useRef, useState, useMemo } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Stack, CircularProgress, Autocomplete, 
  MenuItem, InputAdornment, IconButton, Tooltip, Typography, Box, Fade 
} from '@mui/material';
import { useForm, Controller, useWatch } from 'react-hook-form'; 
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { 
  OpenInNew as OpenInNewIcon, 
  CheckCircle as CheckCircleIcon,
  CloudUpload as CloudUploadIcon,
  Close as CloseIcon,
  Link as LinkIcon,
  InsertDriveFile as FileIcon
} from '@mui/icons-material';

import SnackbarComponent from '../../SnackbarComponent';
import { useSaveVinculo } from '../../../../hooks/Vinculo/useSaveVinculo';
import { publicacionApi } from '../../../../api/usePublicacionApi';

const TIPOS_VINCULO = [
  { value: 'Dirección Web', label: 'Dirección Web' },
  { value: 'Archivo', label: 'Archivo' },
];

interface SnackbarHandle {
  showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

// ✅ SCHEMA DINÁMICO
const schema = yup.object({
  cdPublicacion: yup.string().required('Debe seleccionar una publicación'),
  txTipo: yup.string().required('El tipo es obligatorio'),
  txDescripcion: yup.string().nullable(),
  txLink: yup.string().when('txTipo', {
    is: 'Dirección Web',
    then: (schema) => schema.required('El link es obligatorio').test('is-url-valid', 'Formato de URL inválido', (value) => {
      if (!value) return false;
      try { new URL(value); return true; } catch (e) { return false; }
    }),
    otherwise: (schema) => schema.nullable().notRequired(),
  }),
}).required();

const VinculoDialog = ({ open, onClose, data }: any) => {
  const snackbarRef = useRef<SnackbarHandle>(null);
  const [listaPublicaciones, setListaPublicaciones] = useState<any[]>([]);
  const [loadingPubs, setLoadingPubs] = useState(false);
  const [archivo, setArchivo] = useState<File | null>(null);
  
  const { mutate: guardarVinculo, isPending } = useSaveVinculo();

  const { register, handleSubmit, reset, control, setValue, formState: { errors }, watch } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { cdPublicacion: '', txTipo: '', txDescripcion: '', txLink: '' },
    mode: 'onChange'
  });

  // Observamos los campos necesarios para la lógica del componente
  const watchTipo = useWatch({ control, name: 'txTipo' });
  const watchLink = useWatch({ control, name: 'txLink' });
  const watchCdPublicacion = watch('cdPublicacion');

  const isUrlValid = watchLink && !errors.txLink && watchLink.includes('://');

  // =========================================================================
  // FILTRADO DINÁMICO: Publicaciones Activas + Publicación seleccionada actual
  // =========================================================================
  const publicacionesFiltradas = useMemo(() => {
    const listado = Array.isArray(listaPublicaciones) ? listaPublicaciones : [];
    return listado.filter(item => {
      const estaActivo = item.inActivo === true || item.inActivo === 1 || item.inActivo === undefined;
      // Comparamos convirtiendo a String por seguridad de tipos (id numérico vs string del formulario)
      const estaSeleccionado = watchCdPublicacion && item.cdPublicacion?.toString() === watchCdPublicacion.toString();
      
      return estaActivo || estaSeleccionado;
    });
  }, [listaPublicaciones, watchCdPublicacion]);
  // =========================================================================

  useEffect(() => {
    if (open) {
      const fetchPublicaciones = async () => {
        setLoadingPubs(true);
        try {
          const res = await publicacionApi.buscar(); 
          setListaPublicaciones((res.result || res) as any[]);
        } catch (error) {
          console.error("Error cargando publicaciones", error);
        } finally {
          setLoadingPubs(false);
        }
      };
      fetchPublicaciones();
      
      setArchivo(null);

      if (data) {
        reset({
          cdPublicacion: data.cdPublicacion?.toString() || '',
          txTipo: data.txTipo || '',
          txDescripcion: data.txDescripcion || '',
          txLink: data.txLink || ''
        });
      } else {
        reset({ cdPublicacion: '', txTipo: '', txDescripcion: '', txLink: '' });
      }
    }
  }, [open, data, reset]);

  const handleTipoChange = (e: any) => {
    const nuevoTipo = e.target.value;
    setValue('txTipo', nuevoTipo);
    if (nuevoTipo === 'Archivo') {
        setValue('txLink', ''); 
    } else {
        setArchivo(null); 
    }
  };

  const handleTestLink = () => {
    if (isUrlValid) window.open(watchLink, '_blank', 'noopener,noreferrer');
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setArchivo(event.target.files[0]);
    }
  };

  const onSubmit = (formData: any) => {
    if (watchTipo === 'Archivo' && !archivo && !data) {
        snackbarRef.current?.showSnackbar('warning', 'Debe seleccionar un archivo');
        return;
    }

    const dataToSend = new FormData();
    dataToSend.append('CdPublicacion', formData.cdPublicacion);
    dataToSend.append('TxTipo', formData.txTipo);
    dataToSend.append('TxLink', formData.txTipo === 'Archivo' ? '' : formData.txLink);
    
    if (formData.txDescripcion) dataToSend.append('TxDescripcion', formData.txDescripcion);
    if (archivo) dataToSend.append('File', archivo); 
    if (data?.cdPublicacionVinculo) dataToSend.append('CdPublicacionVinculo', data.cdPublicacionVinculo.toString());

    guardarVinculo(dataToSend as any, {
        onSuccess: () => {
            snackbarRef.current?.showSnackbar('success', data ? 'Vínculo actualizado' : 'Vínculo creado');
            onClose();
        },
        onError: (error: any) => {
            const errorMsg = error.response?.data?.errorMessages?.[0] || error.message;
            snackbarRef.current?.showSnackbar('error', `Error: ${errorMsg}`);
        }
    });
  };

  return (
    <>
      <SnackbarComponent ref={snackbarRef} />
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
          {data ? 'Editar Vínculo' : 'Nuevo Vínculo'}
        </DialogTitle>
        
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            
            <Controller
              name="cdPublicacion"
              control={control}
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  options={publicacionesFiltradas} // <-- Lista con el filtro inteligente aplicado
                  loading={loadingPubs}
                  getOptionLabel={(opt) => `${opt.cdPublicacion} - ${opt.txTitulo || ''}`}
                  isOptionEqualToValue={(opt, val) => opt.cdPublicacion?.toString() === val?.toString()}
                  value={listaPublicaciones.find(p => p.cdPublicacion?.toString() === value?.toString()) || null}
                  onChange={(_, newValue) => onChange(newValue?.cdPublicacion?.toString() || '')}
                  renderInput={(params) => (
                    <TextField {...params} label="Seleccionar Publicación" error={!!errors.cdPublicacion} helperText={errors.cdPublicacion?.message}
                      InputProps={{ ...params.InputProps, endAdornment: (
                          <React.Fragment>
                            {loadingPubs ? <CircularProgress color="inherit" size={20} /> : null}
                            {params.InputProps.endAdornment}
                          </React.Fragment>
                        ),
                      }}
                    />
                  )}
                />
              )}
            />

            <Controller
              name="txTipo"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="Tipo de Vínculo"
                  error={!!errors.txTipo}
                  helperText={errors.txTipo?.message}
                  disabled={!!data}
                  onChange={handleTipoChange}
                >
                  {TIPOS_VINCULO.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        {option.value === 'Archivo' ? <FileIcon fontSize="small"/> : <LinkIcon fontSize="small"/>}
                        <Typography>{option.label}</Typography>
                      </Stack>
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            {/* SECCIÓN DINÁMICA: URL */}
            {watchTipo === 'Dirección Web' && (
              <Fade in={watchTipo === 'Dirección Web'}>
                <Box>
                  <TextField
                    fullWidth
                    label="Enlace / URL"
                    placeholder="https://ejemplo.com"
                    {...register('txLink')}
                    error={!!errors.txLink}
                    helperText={errors.txLink?.message}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <Tooltip title={isUrlValid ? "Probar enlace" : "URL no válida"}>
                            <span>
                              <IconButton onClick={handleTestLink} disabled={!isUrlValid} color="primary" edge="end">
                                <OpenInNewIcon />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </InputAdornment>
                      ),
                    }}
                  />
                  {isUrlValid && (
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'success.main', mt: 0.5, ml: 1 }}>
                      <CheckCircleIcon sx={{ fontSize: 14 }} />
                      <Typography variant="caption">Formato de URL válido</Typography>
                    </Stack>
                  )}
                </Box>
              </Fade>
            )}

            {/* SECCIÓN DINÁMICA: ARCHIVO */}
            {watchTipo === 'Archivo' && (
              <Fade in={watchTipo === 'Archivo'}>
                <Box sx={{ border: '2px dashed', borderColor: archivo ? 'primary.main' : '#ccc', p: 3, borderRadius: 2, textAlign: 'center', bgcolor: archivo ? '#f0f7ff' : '#fafafa', transition: '0.3s' }}>
                  <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 2 }}>
                    Carga de Documento
                  </Typography>
                  <input accept="*/*" style={{ display: 'none' }} id="boton-subir-archivo" type="file" onChange={handleFileChange} />
                  <label htmlFor="boton-subir-archivo">
                    <Button variant={archivo ? "contained" : "outlined"} component="span" startIcon={<CloudUploadIcon />}>
                      {archivo ? 'Cambiar Archivo' : 'Seleccionar Archivo'}
                    </Button>
                  </label>

                  {archivo && (
                    <Stack direction="row" alignItems="center" justifyContent="center" sx={{ mt: 2, p: 1, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1 }}>
                      <FileIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2" sx={{ maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 'medium' }}>
                        {archivo.name}
                      </Typography>
                      <IconButton size="small" color="error" onClick={() => setArchivo(null)} sx={{ ml: 1 }}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  )}
                  {!archivo && data?.txLink && (
                      <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                          Archivo actual: {data.txLink.split('/').pop()}
                      </Typography>
                  )}
                </Box>
              </Fade>
            )}

            <TextField
              fullWidth
              label="Descripción del Vínculo"
              multiline
              rows={2}
              {...register('txDescripcion')}
              placeholder="Ej: Documento de respaldo de estabilidad financiera..."
            />

          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2, bgcolor: '#f5f5f5' }}>
          <Button onClick={onClose} color="inherit">Cancelar</Button>
          <Button 
            onClick={handleSubmit(onSubmit)} 
            variant="contained" 
            disabled={isPending || !watchTipo}
            sx={{ px: 4, fontWeight: 'bold' }}
          >
            {isPending ? <CircularProgress size={24} color="inherit" /> : (data ? 'Actualizar' : 'Guardar')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default VinculoDialog;