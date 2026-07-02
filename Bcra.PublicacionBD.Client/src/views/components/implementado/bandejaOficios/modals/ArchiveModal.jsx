import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setLoading } from '../../../../../store/actions'; // Importa la acción setLoadin
import {
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  Button,
  Typography,
  Grid,
  InputAdornment,
  TextField,
  Divider,
  useTheme,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Alert
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import Fab from '@mui/material/Fab';
import { color } from '@mui/system';
import PersonIcon from '@mui/icons-material/Person';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadIcon from '@mui/icons-material/Upload';
import { archivarOficio } from '../../../../../api/oficio.api';
import rechazoDTO from 'models/rechazoDTO';
import archivadoDTO from 'models/archivadoDTO';
import { obtenerLegajo } from '../../../../../utils/methos';

const ArchiveModal = ({ open, onClose, data, onAcctionSuccess }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [mensajeErrorarchivoRta, setMensajeErrorarchivoRta] = useState('');
  const [archivoRespuesta, setArchivoRespuesta] = useState([]);

  // Función para manejar la representación segura de valores
  const renderValue = (value) => {
    if (typeof value === 'object') {
      return JSON.stringify(value, null, 2);
    }
    return value.toString();
  };

  const handleArchivar = async () => {
    try {
      dispatch(setLoading(true));
      const result = await archivarOficio(new archivadoDTO(data.cD_ID, obtenerLegajo(), archivoRespuesta));

      if (result) {
        dispatch(setLoading(false));
        onAcctionSuccess(data);
        onClose(); // Cierra el modal si la asignación fue exitosa
      } else {
        dispatch(setLoading(false));
        onAcctionSuccess('error');
      }
    } catch (error) {
      dispatch(setLoading(false));
    }
  };

  const capitalizeFirstLetter = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

  const handleRespuestaChange = async (event) => {
    const archivos = Array.from(event.target.files); // Convierte FileList a un array

    if (archivos.length > 0) {
      const archivosValidos = [];

      for (const file of archivos) {
        // Valida el peso del archivo
        if (!ValidarPesoArchivo(file, setMensajeErrorarchivoRta)) {
          event.target.value = ''; // Reinicia el input si hay un error de peso
          return;
        }

        // Convierte el archivo a Base64 y agrégalo al array de archivos válidos
        const archivoB64 = await convertirArchivoABase64(file);

        archivosValidos.push({
          CD_ID: 0, // O genera un ID único según sea necesario
          CD_OFICIO_ID: data.cD_ID, // Puedes ajustar esto si es necesario
          CD_TIPO_ID: 4,
          TX_NOMBRE: file.name,
          TX_ARCHIVO_B64: archivoB64
        });
      }

      // Actualiza el estado con los archivos válidos
      setArchivoRespuesta((prevArchivos) => [...prevArchivos, ...archivosValidos]);

      // Reinicia el input de archivo
      event.target.value = '';
    }
  };

  const convertirArchivoABase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleEliminarArchivo = (index) => {
    setArchivoRespuesta((prevArchivos) => prevArchivos.filter((_, i) => i !== index));
  };

  const ValidarPesoArchivo = (file, setErrorMessage) => {
    const maxSize = 50 * 1024 * 1024;

    if (file.size > maxSize) {
      setErrorMessage('El tamaño del archivo seleccionado es demasiado grande. El mismo no debe superar los 50MB.');
      return false;
    }

    setErrorMessage('');
    return true;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        style={{
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.secondary.main
        }}
        variant="h3"
      >
        Archivar Oficio
      </DialogTitle>
      <DialogContent dividers>
        <Grid item xs={12}>
          <Alert severity="info">Usted va a archivar el oficio seleccionado.</Alert>
        </Grid>
        {data ? (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Divider>Encabezado</Divider>
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id="id"
                label="Nro Oficio"
                value={data.tX_NRO_OFICIO || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id="estado"
                label="Estado"
                value={data.cD_ESTADO?.tX_DESCRIPCION || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id="fecha"
                label="Fecha"
                value={
                  data.fC_FECHA
                    ? new Date(data.fC_FECHA).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : ''
                }
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Button onClick={onClose} color="primary" variant="contained">
                Historial
              </Button>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                id="tipo"
                label="Tipo"
                value={data.cD_TIPO?.tX_DESCRIPCION || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <TextField
                fullWidth
                id="vencimiento"
                label="Vencimiento"
                value={
                  data.fC_FECHA_VTO
                    ? new Date(data.fC_FECHA_VTO).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })
                    : ''
                }
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            {![3, 4, 5].includes(data.cD_ESTADO_ID) && (
              <Grid item xs={12} sm={2}>
                <TextField
                  fullWidth
                  id="difVto"
                  label="Faltan"
                  value={`${data.nU_VTO_DIFF} días` || ''}
                  InputProps={{
                    readOnly: true
                  }}
                  variant="outlined"
                  margin="dense"
                />
              </Grid>
            )}
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                id="Asignado"
                label="Asignado"
                value={
                  data.ofJ_ASIGNADO_ULT
                    ? capitalizeFirstLetter(data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_APELLIDO) +
                      ', ' +
                      capitalizeFirstLetter(data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_NOMBRE.split(' ')[0]) +
                      '(' +
                      data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.cD_ID_LEGAJO +
                      ')'
                    : '' || ''
                }
                //value={ data.ofJ_ASIGNADO?.[0] ? capitalizeFirstLetter(data.ofJ_ASIGNADO[0].cD_LEGAJO.tX_APELLIDO) +', '+ capitalizeFirstLetter(data.ofJ_ASIGNADO[0].cD_LEGAJO.tX_NOMBRE.split(' ')[0]) + '('+data.ofJ_ASIGNADO[0].cD_LEGAJO.cD_ID_LEGAJO + ')' : '' || ''}
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  )
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Alert severity="warning">
                Si anexa un archivo, se realizará la notificación. En caso contrario, solo se archivará el oficio.
              </Alert>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <input
                  id="archivoRta"
                  type="file"
                  accept=".pdf, .doc, .docx, .xls, .xlsx"
                  multiple
                  label="Seleccione"
                  onChange={handleRespuestaChange}
                  style={{ display: 'none' }}
                />
                <Button
                  variant="outlined"
                  component="label"
                  htmlFor="archivoRta"
                  startIcon={<UploadIcon />}
                  sx={{ mt: 0 }} // Eliminar margen superior para alinear con TextField
                >
                  {archivoRespuesta.length > 0 ? 'Anexar más' : 'Anexar Nota'}
                </Button>

                <Box sx={{ flexGrow: 1, ml: 2 }}>
                  {archivoRespuesta.length > 0 && (
                    <List sx={{ mt: 0.5 }}>
                      {archivoRespuesta.map((file, index) => (
                        <React.Fragment key={index}>
                          <ListItem
                            secondaryAction={
                              <IconButton
                                edge="end"
                                aria-label="delete"
                                onClick={() => handleEliminarArchivo(index)}
                                sx={{ color: 'secondary' }}
                              >
                                <DeleteIcon />
                              </IconButton>
                            }
                            sx={{
                              padding: '8px 0',
                              fontSize: '0.875rem'
                            }}
                          >
                            <ListItemText
                              primary={file.TX_NOMBRE}
                              primaryTypographyProps={{
                                variant: 'body2',
                                color: 'textSecondary'
                              }}
                            />
                          </ListItem>
                          {index < archivoRespuesta.length - 1 && <Divider />}
                        </React.Fragment>
                      ))}
                    </List>
                  )}
                </Box>
              </Box>
            </Grid>
          </Grid>
        ) : (
          <Typography variant="body1">No hay datos disponibles</Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleArchivar} color="secondary" variant="contained">
          Archivar
        </Button>
        <Button onClick={onClose} color="primary" variant="contained">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ArchiveModal;
