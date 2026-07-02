import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setLoading } from '../../../../../store/actions'; // Importa la acción setLoadin
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  useTheme,
  InputAdornment,
  TextField,
  Divider,
  TableContainer,
  TableHead,
  Table,
  TableCell,
  TableBody,
  TableRow,
  Box,
  Card,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Tooltip,
  Fab,
  Modal,
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import EditIcon from '@mui/icons-material/Edit';

import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadIcon from '@mui/icons-material/Upload';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import WysiwygIcon from '@mui/icons-material/Wysiwyg';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import respuestaDTO from 'models/repuestaDTO';
import { responderOficio } from 'api/respuesta.api';
import ViewReferModal from './ViewReferModal';

import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';

import capitalizeFirstLetter from '../../../../../utils/capitalizeFirstLetter';
import { CustomSnackbar } from '../../../../../utils/snackcustomer';
import { number } from 'prop-types';
import { handleDownload } from '../../../../../utils/methos';
import RectifyReplyModal from './RectifyReplyModal';
import AuditHistoryModal from './HistoryModal';

//TODO Limpiar codigo

const ReplyModal = ({ open, onClose, data, onAcctionSuccess }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [respuesta, setRespuesta] = useState('');
  const [archivoRespuesta, setArchivoRespuesta] = useState([]);
  const [comunicacion, setComunicacion] = useState('');
  const [mensajeErrorarchivoRta, setMensajeErrorarchivoRta] = useState('');
  const [selectedDerivado, setSelectedDerivado] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false); // Estado para el Snackbar
  const [openDev, setOpenDev] = useState(false);
  const snackbarRef = useRef();
  const [isDisabled, setIsDisabled] = useState(false);
  const MAX_CHARACTERS = 3000;

  const [openRectifyModal, setOpenRectifyModal] = useState(false); // Control del modal
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);

  useEffect(() => {
    const hasTexto =
      extractPlainText(respuesta).length > 0 &&
      extractPlainText(respuesta).length <= MAX_CHARACTERS;
    const hasComunicado = comunicacion.trim().length > 0;
    const hasArchivo = archivoRespuesta.length > 0;

    setIsDisabled(!(hasTexto || hasComunicado || hasArchivo)); // Habilita si hay al menos uno
  }, [respuesta, comunicacion, archivoRespuesta]);

  const handleResponder = async () => {
    try {
      dispatch(setLoading(true));
      const result = await responderOficio(
        new respuestaDTO(
          data.cD_ID,
          respuesta,
          comunicacion,
          new Date(),
          data.ofJ_ASIGNADO[0]?.cD_LEGAJO.cD_ID_LEGAJO,
          archivoRespuesta,
        ),
      );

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
      snackbarRef.current.showSnackbar('error', error.message);
    }
  };
  const handleOpen = (derivado) => {
    setSelectedDerivado(derivado); // Guarda los datos seleccionados
    setOpenDev(true); // Abre el modal
  };

  const handleClose = () => {
    setOpenDev(false); // Cierra el modal
    setSelectedDerivado(null); // Limpia los datos seleccionados
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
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
          TX_ARCHIVO_B64: archivoB64,
        });
      }

      // Actualiza el estado con los archivos válidos
      setArchivoRespuesta((prevArchivos) => [
        ...prevArchivos,
        ...archivosValidos,
      ]);

      // Reinicia el input de archivo
      event.target.value = '';
    }
  };

  const ValidarPesoArchivo = (file, setErrorMessage) => {
    const maxSize = 50 * 1024 * 1024;

    if (file.size > maxSize) {
      setErrorMessage(
        'El tamaño del archivo seleccionado es demasiado grande. El mismo no debe superar los 50MB.',
      );
      return false;
    }

    setErrorMessage('');
    return true;
  };

  const handleOnClickCargarRespuesta = () => {
    setArchivoRespuesta([]); // Reiniciar a un array vacío
    setMensajeErrorarchivoRta(''); // Reiniciar el mensaje de error
  };

  const handleDownloadArchivo = () => {
    const respuesta = data?.ofJ_ARCHIVO.find(
      (archivo) => archivo.cD_TIPO_ID === 4,
    );
    if (respuesta) {
      handleDownload(respuesta, snackbarRef);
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
    setArchivoRespuesta((prevArchivos) =>
      prevArchivos.filter((_, i) => i !== index),
    );
  };

  const extractPlainText = (html) => {
    // Eliminar etiquetas HTML y espacios extra
    return html.replace(/<[^>]*>/g, '').trim();
  };

  const handleTextChange = (content) => {
    const plainText = extractPlainText(content); // Usar la misma función para todo

    setRespuesta(content); // Guardamos el HTML completo

    const isLimitExceeded = plainText.length > MAX_CHARACTERS;
    setIsDisabled(isLimitExceeded || plainText.length === 0);

    if (isLimitExceeded) {
      snackbarRef.current.showSnackbar(
        'warning',
        `Te has excedido por ${plainText.length - MAX_CHARACTERS} caracteres.`,
      );
    }
  };

  const remainingCharacters =
    MAX_CHARACTERS - extractPlainText(respuesta).length;
  const isLimitReached = remainingCharacters < 0;

  const handleOpenRectifyModal = () => {
    //setSelectedData(data.ofJ_RESPUESTA[0]); // Pasa la respuesta seleccionada al estado

    setOpenRectifyModal(true); // Abre el modal
    onClose();
  };

  const handleCloseRectifyModal = () => {
    setOpenRectifyModal(false); // Cierra el modal
    //setSelectedData(null); // Limpia los datos seleccionados
  };

  const [historyOpen, setHistoryOpen] = useState(false); // Estado para controlar el modal del historial

  const handleOpenHistory = () => {
    setHistoryOpen(true); // Abrir el modal del historial
  };

  const handleCloseHistory = () => {
    setHistoryOpen(false); // Cerrar el modal del historial
  };

  const handleConfirmCumplir = () => {
    setOpenConfirmDialog(true);
  };

  const handleCloseConfirmDialog = () => {
    setOpenConfirmDialog(false);
  };

  const handleCumplir = () => {
    setOpenConfirmDialog(false); // Cerrar la confirmación antes de ejecutar
    handleResponder(); // Llamar a la función que cumple el oficio
  };
  return (
    <Dialog open={open} onClose={onClose} maxWidth='md' fullWidth>
      <DialogTitle
        style={{
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.secondary.main,
        }}
        variant='h3'
      >
        Cumplir Oficio
      </DialogTitle>
      <CustomSnackbar ref={snackbarRef} />
      <DialogContent dividers>
        {data ? (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Divider textAlign='left'>Encabezado</Divider>
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id='id'
                label='Nro Oficio'
                value={data.tX_NRO_OFICIO || ''}
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id='estado'
                label='Estado'
                value={data.cD_ESTADO?.tX_DESCRIPCION || ''}
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField
                fullWidth
                id='fecha'
                label='Fecha'
                value={
                  data.fC_FECHA
                    ? new Date(data.fC_FECHA).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })
                    : ''
                }
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={3}>
              <Button
                onClick={handleOpenHistory}
                color='primary'
                variant='contained'
              >
                Historial
              </Button>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                id='tipo'
                label='Tipo'
                value={data.cD_TIPO?.tX_DESCRIPCION || ''}
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <TextField
                fullWidth
                id='vencimiento'
                label='Vencimiento'
                value={
                  data.fC_FECHA_VTO
                    ? new Date(data.fC_FECHA_VTO).toLocaleDateString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })
                    : ''
                }
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={2}>
              <TextField
                fullWidth
                id='difVto'
                label='Faltan'
                value={data.nU_VTO_DIFF + ' días' || ''}
                InputProps={{
                  readOnly: true,
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                id='Asignado'
                label='Asignado'
                value={
                  data.ofJ_ASIGNADO_ULT
                    ? capitalizeFirstLetter(
                        data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_APELLIDO,
                      ) +
                      ', ' +
                      capitalizeFirstLetter(
                        data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_NOMBRE.split(
                          ' ',
                        )[0],
                      ) +
                      '(' +
                      data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.cD_ID_LEGAJO +
                      ')'
                    : '' || ''
                }
                //value={data.ofJ_ASIGNADO?.[0] ? capitalizeFirstLetter(data.ofJ_ASIGNADO[0].cD_LEGAJO.tX_APELLIDO) + ', ' + capitalizeFirstLetter(data.ofJ_ASIGNADO[0].cD_LEGAJO.tX_NOMBRE.split(' ')[0]) + '(' + data.ofJ_ASIGNADO[0].cD_LEGAJO.cD_ID_LEGAJO + ')' : '' || ''}
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <InputAdornment position='start'>
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
                variant='outlined'
                margin='dense'
              />
            </Grid>

            {data.ofJ_ASIGNADO_ULT &&
            data.ofJ_ASIGNADO_ULT.tX_PROVIDENCIA?.trim().length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign='left'>Providencia</Divider>
                </Grid>

                <Grid item xs={12}>
                  <ReactQuill
                    value={data.ofJ_ASIGNADO_ULT?.tX_PROVIDENCIA}
                    style={{
                      width: '100%',
                      border: '2px solid #ffae5c',
                      backgroundColor: '#FFDCA6',
                      borderRadius: '6px',
                      height: 'auto',
                      overflow: 'hidden', // Quita el scroll vertical
                    }}
                    modules={{ toolbar: false }}
                    readOnly={true} // Hacer solo lectura
                  />
                </Grid>
              </>
            ) : (
              ''
            )}

            {data.ofJ_DERIVACIONES && data.ofJ_DERIVACIONES.length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign='left'>Derivaciones</Divider>
                </Grid>

                <TableContainer
                  component={Card}
                  sx={{ mt: 1, paddingLeft: 3, paddingRight: 2 }}
                >
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell
                          sx={{ color: '#FF9937', textAlign: 'center' }}
                        >
                          Fecha Deriv.
                        </TableCell>
                        <TableCell
                          sx={{ color: '#FF9937', textAlign: 'center' }}
                        >
                          Colaborador
                        </TableCell>
                        <TableCell
                          sx={{ color: '#FF9937', textAlign: 'center' }}
                        >
                          Respondio
                        </TableCell>
                        <TableCell
                          sx={{ color: '#FF9937', textAlign: 'center' }}
                        >
                          Ver
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.ofJ_DERIVACIONES &&
                      data.ofJ_DERIVACIONES.length > 0 ? (
                        data.ofJ_DERIVACIONES.map((derivado, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                                fontSize: '0.9rem',
                              }}
                            >
                              {new Date(derivado?.fC_FECHA).toLocaleDateString(
                                'es-ES',
                                {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                },
                              )}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                                fontSize: '0.9rem',
                              }}
                            >
                              {derivado.cD_UO ? (
                                <>
                                  <BusinessIcon
                                    sx={{
                                      verticalAlign: 'middle',
                                      marginRight: '4px',
                                    }}
                                  />
                                  {capitalizeFirstLetter(
                                    derivado.cD_UO?.tX_DESCRIPCION,
                                  )}
                                </>
                              ) : (
                                <>
                                  <PersonIcon
                                    sx={{
                                      verticalAlign: 'middle',
                                      marginRight: '4px',
                                    }}
                                  />
                                  {`${capitalizeFirstLetter(
                                    derivado.cD_LEGAJO?.tX_APELLIDO,
                                  )} ${capitalizeFirstLetter(
                                    derivado.cD_LEGAJO?.tX_NOMBRE,
                                  )}`}
                                </>
                              )}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                              }}
                            >
                              {derivado?.tX_RESPUESTA ? (
                                <CheckBoxIcon sx={{ fontSize: '1rem' }} />
                              ) : (
                                <CheckBoxOutlineBlankIcon
                                  sx={{ fontSize: '1rem' }}
                                />
                              )}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                              }}
                            >
                              <IconButton
                                onClick={() => handleOpen(derivado)}
                                sx={{ padding: '4px' }}
                              >
                                <WysiwygIcon sx={{ fontSize: '1rem' }} />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={3}>
                            <Typography variant='body2'>
                              No hay derivaciones disponibles.
                            </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
                <ViewReferModal
                  openDev={openDev}
                  handleClose={handleClose}
                  derivado={selectedDerivado}
                />
              </>
            ) : (
              ''
            )}
            {/*si tiene respuestas*/}
            {data.ofJ_RESPUESTA && data.ofJ_RESPUESTA.length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign='left'>Respuesta Enviada</Divider>
                </Grid>
                <Grid container spacing={2} alignItems='center'>
                  <Grid item xs={12} mt={1} sm={3} sx={{ ml: '18px' }}>
                    <TextField
                      fullWidth
                      id='fecha'
                      label='Fecha'
                      value={
                        data.fC_FECHA
                          ? new Date(
                              data.ofJ_RESPUESTA[0].fC_FECHA,
                            ).toLocaleDateString('es-ES', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : ''
                      }
                      InputProps={{
                        readOnly: true,
                      }}
                      variant='outlined'
                      margin='dense' // Mantener la densidad del margen
                      sx={{ height: 56 }} // Asegurar que tenga la misma altura
                    />
                  </Grid>
                  <Grid item xs={12} mt={1} sm={3} sx={{ ml: '18px' }}>
                    <TextField
                      fullWidth
                      id='comunicacion'
                      label='Comunicacion'
                      value={data.ofJ_RESPUESTA[0].tX_COMUNICACION || ''}
                      InputProps={{
                        readOnly: true,
                      }}
                      variant='outlined'
                      margin='dense'
                      sx={{ height: 56 }}
                    />
                  </Grid>
                  {data?.ofJ_ARCHIVO.find(
                    (archivo) => archivo.cD_TIPO_ID === 4,
                  ) ? (
                    <>
                      <Grid item xs={12} sm={3} textAlign='center'>
                        <Tooltip title='Descargar'>
                          <Fab
                            aria-label='descargar'
                            variant='extended'
                            size='medium'
                            color='primary'
                            onClick={handleDownloadArchivo}
                            style={{ marginRight: '16px' }}
                          >
                            <FileDownloadIcon /> Notas
                          </Fab>
                        </Tooltip>
                      </Grid>
                    </>
                  ) : (
                    ''
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='h4'>Respuesta:</Typography>
                </Grid>
                <Grid item xs={12}>
                  <ReactQuill
                    value={data.ofJ_RESPUESTA[0].tX_RESPUESTA}
                    style={{
                      width: '100%',
                      border: '2px solid #ffae5c',
                      backgroundColor: '#FFDCA6',
                      borderRadius: '6px',
                      height: 'auto',
                      overflow: 'hidden', // Quita el scroll vertical
                    }}
                    modules={{ toolbar: false }}
                    readOnly={true} // Hacer solo lectura
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box
                    sx={{
                      position: 'relative', // Contenedor relativo para el botón flotante
                      height: '60px', // Espacio para el botón
                    }}
                  >
                    <Button
                      onClick={handleOpenRectifyModal}
                      disabled={isDisabled}
                      color='primary'
                      variant='contained'
                      sx={{
                        position: 'absolute', // Posiciona el botón dentro del contenedor
                        bottom: '16px',
                        right: '16px',
                        bgcolor: 'secondary.main',
                        '&:hover': {
                          bgcolor: 'secondary.dark',
                        },
                        boxShadow: '0px 4px 8px rgba(0,0,0,0.2)', // Efecto de sombra
                        borderRadius: '8px',
                      }}
                      startIcon={<EditIcon />}
                    >
                      Rectificar
                    </Button>
                  </Box>
                </Grid>
                {/* Modal de rectificación */}
                <Modal
                  open={openRectifyModal}
                  onClose={handleCloseRectifyModal}
                >
                  <RectifyReplyModal
                    data={data.ofJ_RESPUESTA[0]} // Pasa la respuesta seleccionada al modal
                    onClose={handleCloseRectifyModal} // Maneja el cierre del modal
                  />
                </Modal>
              </>
            ) : (
              /*Respuesta normal*/
              <>
                <Grid item xs={12}>
                  <Divider>Respuesta </Divider>
                </Grid>
                <Grid container spacing={2} mt={1} ml={1} alignItems='center'>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id='comunicacion'
                      label='Nro Comunicado'
                      value={comunicacion}
                      onChange={(event) => setComunicacion(event.target.value)}
                      variant='outlined'
                      margin='dense'
                      sx={{ mt: 0 }} // Sin margen superior extra
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <input
                        id='archivoRta'
                        type='file'
                        accept='.pdf, .doc, .docx, .xls, .xlsx'
                        multiple
                        label='Seleccione'
                        onChange={handleRespuestaChange}
                        style={{ display: 'none' }}
                      />
                      <Button
                        variant='outlined'
                        component='label'
                        htmlFor='archivoRta'
                        startIcon={<UploadIcon />}
                        sx={{ mt: 0 }} // Eliminar margen superior para alinear con TextField
                      >
                        {archivoRespuesta.length > 0
                          ? 'Anexar más'
                          : 'Anexar Nota'}
                      </Button>

                      <Box sx={{ flexGrow: 1, ml: 2 }}>
                        {archivoRespuesta.length > 0 && (
                          <List sx={{ mt: 0.5 }}>
                            {archivoRespuesta.map((file, index) => (
                              <React.Fragment key={index}>
                                <ListItem
                                  secondaryAction={
                                    <IconButton
                                      edge='end'
                                      aria-label='delete'
                                      onClick={() =>
                                        handleEliminarArchivo(index)
                                      }
                                      sx={{ color: 'secondary' }}
                                    >
                                      <DeleteIcon />
                                    </IconButton>
                                  }
                                  sx={{
                                    padding: '8px 0',
                                    fontSize: '0.875rem',
                                  }}
                                >
                                  <ListItemText
                                    primary={file.TX_NOMBRE}
                                    primaryTypographyProps={{
                                      variant: 'body2',
                                      color: 'textSecondary',
                                    }}
                                  />
                                </ListItem>
                                {index < archivoRespuesta.length - 1 && (
                                  <Divider />
                                )}
                              </React.Fragment>
                            ))}
                          </List>
                        )}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='h4'>Respuesta:</Typography>
                </Grid>
                <Grid item xs={12}>
                  <ReactQuill
                    value={respuesta}
                    onChange={handleTextChange}
                    style={{
                      height: '200px', // Altura del editor
                      backgroundColor: isLimitReached
                        ? theme.palette.error.light
                        : theme.palette.primary.light,
                      border: '2px solid #ffae5c', // Borde del cuadro
                      fontSize: '14px', // Tamaño de fuente
                      overflowY: 'auto', // Scroll vertical si el contenido excede el área
                      borderRadius: '6px',
                    }}
                  />
                  <div
                    style={{
                      textAlign: 'right',
                      marginTop: '5px',
                      fontSize: '12px',
                      color: isLimitReached ? theme.palette.error.dark : '#555',
                    }}
                  >
                    {remainingCharacters} caracteres restantes
                  </div>
                </Grid>
              </>
            )}
          </Grid>
        ) : (
          <Typography variant='body1'>No hay datos disponibles</Typography>
        )}
      </DialogContent>
      <Dialog
        open={openConfirmDialog}
        onClose={handleCloseConfirmDialog}
        maxWidth='xs'
        fullWidth
      >
        <DialogTitle>Confirmación</DialogTitle>
        <DialogContent>
          <Typography variant='body1'>
            ¿Está seguro de que desea cumplir con este oficio? Esta acción
            archivará el oficio y notificará al usuario final, en caso de
            corresponder.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseConfirmDialog}
            color='secondary'
            variant='outlined'
          >
            Cancelar
          </Button>
          <Button
            onClick={handleCumplir}
            color='primary'
            variant='contained'
            startIcon={<CheckCircleIcon />}
          >
            Confirmar
          </Button>
        </DialogActions>
      </Dialog>
      <DialogActions>
        {/* <Button onClick={onClose} disabled={isDisabled} color="secondary" variant="contained">Guardar</Button>*/}
        <Button
          onClick={handleConfirmCumplir}
          disabled={isDisabled}
          color='secondary'
          variant='contained'
          startIcon={<CheckCircleIcon />}
        >
          Cumplir
        </Button>
        {data && (
          <AuditHistoryModal
            open={historyOpen}
            onClose={handleCloseHistory}
            data={data}
            oficioId={data.cD_ID} // Pasar el ID del oficio al modal del historial
          />
        )}
        <Button onClick={onClose} color='primary' variant='contained'>
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReplyModal;
