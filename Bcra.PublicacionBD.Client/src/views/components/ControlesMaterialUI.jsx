/**
 * GridKendoComponent
 * Template mínimo para una grilla Kendo UI en React.
 * Incluye configuración básica y estilos para implementación rápida.
 * Ahora soporta orden y agrupamiento.
 */

// DemoControlesMUI.jsx
import React, { useRef, useState } from 'react';
import CustomSnackbar from '../../utils/snackcustomer';
import {
  Box,
  Stack,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material';
import { load, loadMessages, LocalizationProvider } from '@progress/kendo-react-intl';

// Estilos
//import '@progress/kendo-theme-material/dist/all.scss'; // Estilo base Kendo
import '../../themes/Kendo/style.scss'; // Estilo personalizado

// MUI componentes visuales
import { Paper, Grid, IconButton } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FileUploadIcon from '@mui/icons-material/FileUpload';

// Proyecto: cards y constantes
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { gridSpacing } from 'store/constant';

// Mensajes de internacionalización
import esMessages from '../../utils/globalization/es.json';

const controlesMaterialUIComponent = () => {
  const snackbarRef = useRef();
  loadMessages(esMessages, 'es-ES');

  const [form, setForm] = useState({
    nombre: '',
    opcion: '',
    comentarios: '',
    estado: 'activo'
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const [archivoRecibo, setArchivoRecibo] = useState(null);
  const [archivoReciboError, setArchivoReciboError] = useState('');

  // Handler para el archivo
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        // 50MB
        setArchivoRecibo(null);
        setArchivoReciboError('El tamaño del archivo es demasiado grande. El tamaño máximo permitido es de 50MB.');
      } else {
        setArchivoRecibo(file);
        setArchivoReciboError('');
      }
    } else {
      setArchivoRecibo(null);
      setArchivoReciboError('');
    }
  };

  // 1. Reglas de validación
  const validationRules = {
    nombre: (value) => (!value ? 'Falta completar este campo Nombre' : ''),
    opcion: (value) => (!value ? 'Falta completar este campo Opcion' : ''),
    comentarios: (value) => (!value ? 'Falta completar este campo Comentarios' : value.length > 200 ? 'Máximo 200 caracteres' : '')
    // ...otros campos
  };

  // 2. Función genérica para validar todo el formulario
  const validateForm = (form) => {
    const errors = {};
    Object.keys(validationRules).forEach((field) => {
      const error = validationRules[field](form[field]);
      if (error) errors[field] = error;
    });
    return errors;
  };

  // 3. Validación de campo individual
  const validateField = (name, value) => {
    return validationRules[name] ? validationRules[name](value) : '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value)
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm(form);
    setErrors(newErrors);
    setTouched(Object.keys(validationRules).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    if (Object.keys(newErrors).length === 0) {
      if (snackbarRef.current) {
        snackbarRef.current.showSnackbar('success', 'Formulario enviado correctamente!');
      }
      console.log('Form:', form);
    }
  };

  const handleReset = () => {
    setForm({ nombre: '', opcion: '', comentarios: '', estado: 'activo' });
    setErrors({});
    setTouched({});
  };

  // ...existing code...

  return (
    <>
      <CustomSnackbar ref={snackbarRef} />
      <Paper elevation={3} sx={{ padding: 2, margin: 2 }}>
        <MainCard
          title="Componente"
          secondary={<SecondaryAction title="Referencia" link="https://mui.com/material-ui/" icon={<InfoIcon />} />}
        >
          <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
              <SubCard title="Controles Material UI basicos">
                <Grid container direction="column" spacing={1}></Grid>
                <LocalizationProvider language="es-ES">
                  <Box component="form" onSubmit={handleSubmit} noValidate sx={{ p: 2, maxWidth: 820 }}>
                    <Stack spacing={2}>
                      {/* Text */}
                      <TextField
                        label="Nombre"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        size="small"
                        fullWidth
                        required
                        error={!!errors.nombre && touched.nombre}
                        helperText={touched.nombre ? errors.nombre : ''}
                      />

                      {/* Select */}
                      <FormControl size="small" fullWidth required error={!!errors.opcion && touched.opcion}>
                        <InputLabel id="opcion-label">Opción</InputLabel>
                        <Select
                          labelId="opcion-label"
                          label="Opción"
                          name="opcion"
                          value={form.opcion}
                          onChange={handleChange}
                          onBlur={handleBlur}
                        >
                          <MenuItem value="a">A</MenuItem>
                          <MenuItem value="b">B</MenuItem>
                          <MenuItem value="c">C</MenuItem>
                        </Select>
                        {touched.opcion && errors.opcion && <Box sx={{ color: 'red', fontSize: 13, mt: 0.5 }}>{errors.opcion}</Box>}
                      </FormControl>

                      {/* Textarea */}
                      <TextField
                        label="Comentarios"
                        name="comentarios"
                        value={form.comentarios}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        size="small"
                        fullWidth
                        multiline
                        minRows={3}
                        error={!!errors.comentarios && touched.comentarios}
                        helperText={touched.comentarios ? errors.comentarios : ''}
                      />
                      <Grid item xs={12} sm={6} textAlign="center">
                        <InputLabel htmlFor="recibo">Recibo</InputLabel>
                        <input id="recibo" type="file" accept=".pdf" onChange={handleFileChange} style={{ display: 'none' }} />

                        <Button variant="outlined" component="label" htmlFor="recibo" sx={{ mt: 1 }}>
                          <FileUploadIcon />
                          Seleccionar archivo
                        </Button>
                        <br />
                        <span style={{ color: 'red' }}>{archivoReciboError}</span>
                        {archivoRecibo && <Box sx={{ mt: 1, fontSize: 13 }}>Archivo seleccionado: {archivoRecibo.name}</Box>}
                      </Grid>

                      {/* Radio */}
                      <FormControl>
                        <FormLabel>Estado</FormLabel>
                        <RadioGroup row name="estado" value={form.estado} onChange={handleChange}>
                          <FormControlLabel value="activo" control={<Radio />} label="Activo" onBlur={handleBlur} />
                          <FormControlLabel value="inactivo" control={<Radio />} label="Inactivo" />
                        </RadioGroup>
                      </FormControl>

                      {/* Botones */}
                      <Stack direction="row" spacing={1}>
                        <Button type="submit" variant="contained">
                          Enviar
                        </Button>
                        <Button variant="outlined" onClick={handleReset}>
                          Limpiar
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                </LocalizationProvider>
              </SubCard>
            </Grid>
          </Grid>
        </MainCard>
      </Paper>
    </>
  );
};

export default controlesMaterialUIComponent;
