import React, { useEffect, useRef, useState, useMemo } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, FormControlLabel, Switch,
  CircularProgress, Box, Chip, Autocomplete, Grid, Tabs, Tab
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import SnackbarComponent from '../../SnackbarComponent';
import { useSavePublicacion } from '../../../../hooks/Publicacion/useSavePublicacion';
import { useGetTemas } from '../../../../hooks/Temas/useGetTemas';
import { useGetTipoArticulo } from '../../../../hooks/TipoArticulo/useGetTipoArticulo';
import { useGetTipoPublicacion } from '../../../../hooks/TipoPublicacion/useGetTipoPublicacion';
import { useGetAutorActivos } from '../../../../hooks/Autor/useGetAutorActivos';
import { publicacionApi } from '../../../../api/usePublicacionApi';

const PublicacionDialog = ({ open, onClose, data }) => {
  const snackbarRef = useRef(null);
  const [tabValue, setTabValue] = useState(0); // 0: Investigaciones, 1: Artículos/Prensa

  const { mutate: guardarPublicacion, isPending } = useSavePublicacion();
  const { data: tipoArticulo = [] } = useGetTipoArticulo();
  const { data: temasData = {} } = useGetTemas(); 
  const { data: tipoPublicacion = [] } = useGetTipoPublicacion();
  const { data: autoresData2 = {} } = useGetAutorActivos();
  
  // 1. INITIALIZACIÓN DE USEFORM (Con evaluación diferida del schema)
  const { register, handleSubmit, reset, control, clearErrors, watch, setValue, formState: { errors } } = useForm({
    resolver: (values, context, options) => yupResolver(schema)(values, context, options),
    context: { data },
    defaultValues: {
      inActivo: true, cdAutores: [], txSeccion: '', txTema: [], txTipoArt: '', txTipo: '',
      txCodigoJel: '', nuEnsayo: '', txDoi:'', txPagina: '', fcFecha: '', fcFechaHasta: '',
      txPalabrasClaves: '', txTextoTrabajo: '', txTitulo: '', txDescripcion: ''
    }
  });

  const watchTxTipo = watch('txTipo');
  const watchTxTipoArt = watch('txTipoArt');
  const watchTxTema = watch('txTema');

  const isEnsayoEconomico = useMemo(() => {
    return watchTxTipo?.toLowerCase().trim() === "ensayos económicos";
  }, [watchTxTipo]);

  // 2. ESQUEMA DE VALIDACIÓN DINÁMICO
  const schema = useMemo(() => {
    const tituloValidation = yup.string().required('El título es obligatorio').min(3, 'Mínimo 3 caracteres')
      .test('checkUniqueName', 'Este título ya existe', async (value, context) => {
        const { data: originalData } = context.options.context || {};
        if (!value || value.length < 3 || (originalData && value.toLowerCase().trim() === originalData.txTitulo.toLowerCase().trim())) {
          return true;
        }
        try {
          const existe = await publicacionApi.verificarNombre(value);
          return !existe; 
        } catch (error) {
          return true;
        }
      });

    if (tabValue === 1) { // Validación para Artículos / Prensa
      return yup.object({
        txTitulo: tituloValidation,
        txTipoArt: yup.string().required('Requerido'),
        fcFecha: yup.date().transform((value, originalValue) => (originalValue === '' ? null : value)).required('Fecha inicio requerida')
      });
    } else {              // Validación para Investigaciones
      return yup.object({
        txTitulo: tituloValidation,
        txDescripcion: yup.string().required('La reseña es obligatoria'),
        txTema: yup.array().min(1, 'Debe seleccionar al menos un tema').required('Requerido'),
        txTipo: yup.string().required('Requerido'),
        cdAutores: yup.array().min(1, 'Debe seleccionar al menos un autor').required('El autor es obligatorio'),
        fcFecha: yup.date().transform((value, originalValue) => (originalValue === '' ? null : value)).nullable(),
        fcFechaHasta: yup.date().transform((value, originalValue) => (originalValue === '' ? null : value)).nullable(),
        // TEXTO DE TRABAJO SOLO ES OBLIGATORIO SI ES ENSAYO ECONÓMICO
        txTextoTrabajo: isEnsayoEconomico ? yup.string().required('Obligatorio') : yup.string().nullable(),
      });
    }
  }, [tabValue, isEnsayoEconomico]);

  // FILTRADOS DINÁMICOS
  const tipoArticuloFiltrados = useMemo(() => {
    const listado = Array.isArray(tipoArticulo) ? tipoArticulo : [];
    return listado.filter(item => 
      item.inActivo === true || item.inActivo === 1 ||
      (watchTxTipoArt && item.txNombre?.toLowerCase().trim() === watchTxTipoArt.toLowerCase().trim())
    );
  }, [tipoArticulo, watchTxTipoArt]);

  const temasFiltrados = useMemo(() => {
    const listado = Array.isArray(temasData) ? temasData : (temasData.result || []);
    return listado.filter(item => 
      item.inActivo === true || item.inActivo === 1 ||
      (Array.isArray(watchTxTema) 
        ? watchTxTema.some(t => t?.toLowerCase().trim() === item.txNombre?.toLowerCase().trim())
        : watchTxTema && item.txNombre?.toLowerCase().trim() === watchTxTema.toLowerCase().trim())
    );
  }, [temasData, watchTxTema]);

  const tipoPublicacionFiltrados = useMemo(() => {
    const listado = Array.isArray(tipoPublicacion) ? tipoPublicacion : [];
    return listado.filter(item => 
      item.inActivo === true || item.inActivo === 1 ||
      (watchTxTipo && item.txNombre?.toLowerCase().trim() === watchTxTipo.toLowerCase().trim())
    );
  }, [tipoPublicacion, watchTxTipo]);

  useEffect(() => {
    if (watchTxTipo && !isEnsayoEconomico) {
      setValue('txPalabrasClaves', '');
      setValue('txPagina', '');
      setValue('txCodigoJel', '');
      setValue('txDoi', '');
      setValue('txTextoTrabajo', ''); // Se limpia si deja de ser ensayo económico
      setValue('nuEnsayo', '');       // Se limpia si deja de ser ensayo económico
    }
  }, [isEnsayoEconomico, watchTxTipo, setValue]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    clearErrors(); 
  };

  useEffect(() => {
    if (open) {
      if (data) {
        setTabValue(data.txTipo && data.txTipo.trim() !== "" ? 0 : 1);
        reset({
          ...data,
          inActivo: data.inActivo !== undefined ? data.inActivo : true,
          txTema: data.txTema ? data.txTema.split(',').map(s => s.trim()) : [],
          txTipo: data.txTipo || '',
          txTipoArt: data.txTipoArt || '',
          cdAutores: data.autores ? data.autores : (data.cdAutores || []),
          fcFecha: data.fcFecha ? data.fcFecha.split('T')[0].split(' ')[0].split('/').reverse().join('-') : '',
          fcFechaHasta: data.fcFechaHasta ? data.fcFechaHasta.split('T')[0].split(' ')[0].split('/').reverse().join('-') : '',
          nuEnsayo: data.nuEnsayo || ''
        });
      } else {
        setTabValue(0); 
        reset({ inActivo: true, cdAutores: [], txSeccion: '', txTema: [], txTipoArt: '', txTipo: '', 
                txTitulo: '', txDescripcion: '', txPalabrasClaves: '', txTextoTrabajo: '', fcFecha: '', fcFechaHasta: '', txPagina: '', txCodigoJel: '', txDoi: '', nuEnsayo: '' });
      }
    }
  }, [data, open, reset]); 

  const onSubmit = (formData) => {
    const isTab0 = tabValue === 0;
    const isTab1 = tabValue === 1;

    const textoSeccion = isTab0 ? "INVESTIGACIONES ECONÓMICAS" : "PRENSA";
    const temasArray = Array.isArray(temasData) ? temasData : (temasData.result || []);
    
    const firstTemaName = isTab0 && Array.isArray(formData.txTema) && formData.txTema.length > 0 ? formData.txTema[0] : null;
    const temaObj = firstTemaName ? temasArray.find(o => o.txNombre === firstTemaName) : null;
    const tipoPubObj = isTab0 ? tipoPublicacion.find(o => o.txNombre === formData.txTipo) : null;
    const tipoArtObj = isTab1 ? tipoArticulo.find(o => o.txNombre === formData.txTipoArt) : null;

    const payload = {
      CdPublicacion: data?.cdPublicacion || 0,
      TxTitulo: formData.txTitulo, 
      TxDescripcion: isTab0 ? formData.txDescripcion : "",
      TxSeccion: textoSeccion, 
      TxTema: isTab0 && Array.isArray(formData.txTema) ? formData.txTema.join(', ') : "",      
      TxTipo: isTab0 ? formData.txTipo : "",
      TxTipoArt: isTab1 ? formData.txTipoArt : "",
      TxPalabrasClaves: isTab0 && isEnsayoEconomico ? formData.txPalabrasClaves : "",
      TxTextoTrabajo: isTab0 && isEnsayoEconomico ? formData.txTextoTrabajo : "", // Condicionado al enviar
      TxPagina: isTab0 && isEnsayoEconomico ? formData.txPagina : "",
      TxCodigoJel: isTab0 && isEnsayoEconomico ? formData.txCodigoJel : "",
      TxDoi: isTab0 && isEnsayoEconomico ? formData.txDoi : "",
      
      CdSeccion: null, 
      CdTema: isTab0 && temaObj ? parseInt(temaObj.cdTema) : null,
      CdTipoPublicacion: isTab0 && tipoPubObj ? parseInt(tipoPubObj.cdTipoPublicacion) : null,
      CdTipoArticulo: isTab1 && tipoArtObj ? parseInt(tipoArtObj.cdTipoArticulo) : null,
      
      NuEnsayo: isTab0 && isEnsayoEconomico && formData.nuEnsayo ? parseInt(formData.nuEnsayo) : null, // Condicionado al enviar
      FcFecha: formData.fcFecha ? formData.fcFecha : null, 
      FcFechaHasta: isTab0 && formData.fcFechaHasta ? formData.fcFechaHasta : null, 
      FcFechaAprobacion: null, 
      InActivo: formData.inActivo, 
      CdAutores: isTab0 && formData.cdAutores ? formData.cdAutores.map(a => (typeof a === 'object' ? parseInt(a.cdAutor) : parseInt(a))) : []
    };

    guardarPublicacion(payload, {
      onSuccess: () => {
        snackbarRef.current?.showSnackbar('success', 'Publicación procesada correctamente');
        onClose();
      },
      onError: () => snackbarRef.current?.showSnackbar('error', 'Error al guardar los datos')
    });
  };

  return (
    <>
      <SnackbarComponent ref={snackbarRef} />
      <Dialog 
      open={open} onClose={onClose} maxWidth={false} // Desactiva el 'md' por defecto para tomar el control total en PaperProps
      PaperProps={{ 
        sx: { 
          width: '900px',       // 1. Ancho fijo específico
          maxWidth: '95vw',     // 2. Margen de seguridad para pantallas pequeñas
          height: '698px',      // 3. Alto fijo específico (reemplaza el 70vh)
          minHeight: '650px',   // 4. Evita que se encoja al hacer mucho zoom
          maxHeight: '95vh',    // 5. Margen de seguridad para que no se corte arriba/abajo
          display: 'flex', 
          flexDirection: 'column' 
        } 
      }}
      >
        <DialogTitle sx={{ bgcolor: '#003366', color: 'white', fontWeight: 'bold', py: 1.5 }}>
          {data ? 'Editar Publicación' : 'Nueva Publicación'}
        </DialogTitle>
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between', overflow: 'hidden' }}>
          <DialogContent sx={{ flexGrow: 1, overflow: 'visible', p: 2.5 }}>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider', mb: 2, minHeight: '35px', '& .MuiTab-root': { py: 0.5 } }}>
              <Tab label="Publicaciones de Investigación." />
              <Tab label="Artículos y Comunicaciones de Prensa." />
            </Tabs>

            {/* TAB 1: INVESTIGACIONES */}
            {tabValue === 0 && (
              <Box>
                <Grid container spacing={1.5}>
                  <Grid size={{ xs: 12 }}>
                    <TextField size="small" fullWidth label="Título de la Publicación" {...register('txTitulo')} error={!!errors.txTitulo} helperText={errors.txTitulo?.message} InputLabelProps={{ shrink: true }} />
                  </Grid>

                  {/* COMPONENTE AUTOCOMPLETE DE TEMA MODIFICADO A SELECCIÓN MÚLTIPLE */}
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Controller name="txTema" control={control} render={({ field: { onChange, value, ...field } }) => {
                      const currentThemes = Array.isArray(value) ? value : [];
                      const listaCompleta = Array.isArray(temasData) ? temasData : (temasData.result || []);
                      
                      const selectedObjects = currentThemes.map(name => 
                        listaCompleta.find(o => o.txNombre === name) || { txNombre: name, cdTema: name }
                      );

                      return (
                        <Autocomplete 
                          {...field} 
                          multiple
                          options={temasFiltrados} 
                          getOptionLabel={(o) => o.txNombre || ""}
                          isOptionEqualToValue={(o, v) => o.txNombre === v.txNombre}
                          value={selectedObjects}
                          onChange={(_, selectedList) => onChange(selectedList ? selectedList.map(o => o.txNombre) : [])}
                          renderInput={(p) => <TextField {...p} size="small" label="Tema" fullWidth error={!!errors.txTema} helperText={errors.txTema?.message} />} 
                          renderTags={(tagValue, getTagProps) => tagValue.map((o, i) => { 
                            const { key, ...tagProps } = getTagProps({ i }); 
                            return <Chip key={`tm-${o.cdTema || i}`} label={o.txNombre} {...tagProps} size="small" color="primary" />; 
                          })}
                        />
                      );
                    }} />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Controller name="txTipo" control={control} render={({ field: { onChange, value, ...field } }) => (
                        <Autocomplete {...field} options={tipoPublicacionFiltrados} getOptionLabel={(o) => o.txNombre || ""}
                          isOptionEqualToValue={(o, v) => o.txNombre === v}
                          value={tipoPublicacion.find((o) => o.txNombre === value) || null}
                          onChange={(_, d) => onChange(d ? d.txNombre : "")}
                          renderInput={(p) => <TextField {...p} size="small" label="Tipo Publicación" fullWidth error={!!errors.txTipo} helperText={errors.txTipo?.message} />} 
                        />
                    )} />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Controller name="cdAutores" control={control} render={({ field: { onChange, value } }) => (
                        <Autocomplete multiple options={autoresData2.result || []} getOptionLabel={(opt) => opt.txNombreApellido || ""}
                          value={value || []} isOptionEqualToValue={(o, v) => String(o.cdAutor) === String(v.cdAutor || v)}
                          onChange={(_, val) => onChange(val || [])}
                          renderInput={(p) => <TextField {...p} size="small" label="Autores" InputLabelProps={{ shrink: true }} error={!!errors.cdAutores} helperText={errors.cdAutores?.message} />}
                          renderTags={(tv, gtp) => tv.map((o, i) => { const { key, ...tp } = gtp({ i }); return <Chip key={`at-${o.cdAutor || i}`} label={o.txNombreApellido} {...tp} size="small" color="primary" />; })} />
                    )} />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField size="small" fullWidth multiline rows={3} label="Reseña" {...register('txDescripcion')} error={!!errors.txDescripcion} helperText={errors.txDescripcion?.message} InputLabelProps={{ shrink: true }} />
                  </Grid>

                  {/* FECHAS AJUSTAN SU TAMAÑO DINÁMICAMENTE (sm: 4 si hay Nº Ensayo, sm: 6 si se oculta) */}
                  <Grid size={{ xs: 12, sm: isEnsayoEconomico ? 4 : 6 }}>
                    <TextField 
                      size="small" 
                      fullWidth 
                      type="date" 
                      label={isEnsayoEconomico ? "Fecha de Publicación" : "Fecha Inicio"} 
                      required={isEnsayoEconomico}
                      {...register('fcFecha')} 
                      InputLabelProps={{ shrink: true }} 
                      error={!!errors.fcFecha} 
                      helperText={errors.fcFecha?.message} 
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: isEnsayoEconomico ? 4 : 6 }}>
                    <TextField 
                      size="small" 
                      fullWidth 
                      type="date" 
                      label={isEnsayoEconomico ? "Fecha de Presentación" : "Fecha Fin"} 
                      {...register('fcFechaHasta')} 
                      InputLabelProps={{ shrink: true }} 
                      error={!!errors.fcFechaHasta} 
                      helperText={errors.fcFechaHasta?.message} 
                    />
                  </Grid>

                  {/* BLOQUE EXCLUSIVO PARA ENSAYOS ECONÓMICOS */}
                  {isEnsayoEconomico && (
                    <>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField size="small" fullWidth type="number" label="Nº Ensayo" {...register('nuEnsayo')} InputLabelProps={{ shrink: true }} />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField size="small" fullWidth label="Palabras claves" {...register('txPalabrasClaves')} InputLabelProps={{ shrink: true }} error={!!errors.txPalabrasClaves} helperText={errors.txPalabrasClaves?.message} />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField size="small" fullWidth label="Págs" {...register('txPagina')} InputLabelProps={{ shrink: true }} />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField size="small" fullWidth label="Código JEL" {...register('txCodigoJel')} InputLabelProps={{ shrink: true }} />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField size="small" fullWidth label="Doi" {...register('txDoi')} InputLabelProps={{ shrink: true }} />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField size="small" fullWidth label="Texto de Trabajo" multiline rows={1.5} {...register('txTextoTrabajo')} InputLabelProps={{ shrink: true }} error={!!errors.txTextoTrabajo} helperText={errors.txTextoTrabajo?.message} />
                      </Grid>
                    </>
                  )}

                  <Grid size={{ xs: 12 }}>
                    <Box sx={{ border: '1px solid #c4c4c4', borderRadius: 1, p: '4px 12px', display: 'inline-block' }}>
                      <Controller name="inActivo" control={control} render={({ field }) => (
                          <FormControlLabel sx={{ m: 0 }} control={<Switch size="small" {...field} checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />} label="Activo" />
                      )} />
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            )}

            {/* TAB 2: ARTÍCULOS */}
            {tabValue === 1 && (
              <Box>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <TextField size="small" fullWidth label="Título de la Publicación" {...register('txTitulo')} error={!!errors.txTitulo} helperText={errors.txTitulo?.message} InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Controller name="txTipoArt" control={control} render={({ field: { onChange, value, ...field } }) => (
                        <Autocomplete {...field} options={tipoArticuloFiltrados} getOptionLabel={(o) => o.txNombre || ""}
                          isOptionEqualToValue={(o, v) => o.txNombre === v}
                          value={tipoArticulo.find((o) => o.txNombre === value) || null}
                          onChange={(_, d) => onChange(d ? d.txNombre : "")}
                          renderInput={(p) => <TextField {...p} size="small" label="Tipo de Artículo" fullWidth error={!!errors.txTipoArt} helperText={errors.txTipoArt?.message} />} 
                        />
                    )} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField size="small" fullWidth type="date" label="Fecha Inicio" {...register('fcFecha')} InputLabelProps={{ shrink: true }} error={!!errors.fcFecha} helperText={errors.fcFecha?.message} />
                  </Grid>
                </Grid>
              </Box>
            )}
          </DialogContent>

          <DialogActions sx={{ p: 1.5, bgcolor: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
            <Button onClick={onClose} variant="outlined" color="inherit" size="small">Cancelar</Button>
            <Button type="submit" variant="contained" disabled={isPending} sx={{ bgcolor: '#003366', px: 4, '&:hover': { bgcolor: '#002244' } }} size="small">
              {isPending ? <CircularProgress size={20} color="inherit" /> : 'Guardar Cambios'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
};

export default PublicacionDialog;