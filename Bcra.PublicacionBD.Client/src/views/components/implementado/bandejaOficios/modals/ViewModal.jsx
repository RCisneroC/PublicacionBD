import React, { useState, useRef } from 'react';

import ReactQuill from 'react-quill';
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
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Tooltip
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import Fab from '@mui/material/Fab';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import WysiwygIcon from '@mui/icons-material/Wysiwyg';

import capitalizeFirstLetter from '../../../../../utils/capitalizeFirstLetter';
import { handleDownload, getUserRoles } from '../../../../../utils/methos';
import { CustomSnackbar } from '../../../../../utils/snackcustomer';
//import AuditHistoryModal from './HistoryModal';
//import ViewReferModal from './ViewReferModal';

const ViewModal = ({ open, onClose, data }) => {
  const theme = useTheme();
  const [selectedDerivado, setSelectedDerivado] = useState(null);
  const [openDev, setOpenDev] = useState(false);
  const snackbarRef = useRef();

  const handleDownloadRecibo = () => {
    const recibo = data.ofJ_ARCHIVO.find((archivo) => archivo.cD_TIPO_ID === 1);
    handleDownload(recibo, snackbarRef);
  };

  const handleDownloadOficio = () => {
    const oficio = data.ofJ_ARCHIVO.find((archivo) => archivo.cD_TIPO_ID === 2);
    handleDownload(oficio, snackbarRef);
  };

  const handleDownloadArchivo = (selectArchivo) => {
    if (selectArchivo) {
      handleDownload(selectArchivo, snackbarRef);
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

  const [historyOpen, setHistoryOpen] = useState(false); // Estado para controlar el modal del historial

  const handleOpenHistory = () => {
    setHistoryOpen(true); // Abrir el modal del historial
  };

  const handleCloseHistory = () => {
    setHistoryOpen(false); // Cerrar el modal del historial
  };

  const roles = getUserRoles();
  const esAdmin = roles.includes('Administrador');

  const SeccionTitulo = ({ children }) => {
    const theme = useTheme();
    // Detectar el color primario
    const primaryColor = theme.vars?.palette?.primary?.main || theme.palette.primary.main;

    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          mt: 3,
          mb: 1.5
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            color: primaryColor,
            fontWeight: 700,
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            mr: 2, // Espacio entre el texto y la linea
            fontSize: '0.875rem',
            letterSpacing: '0.05em'
          }}
        >
          {children}
        </Typography>
        <Box
          sx={{
            flexGrow: 1,
            height: '2.5px', // Grosor de la linea
            backgroundColor: primaryColor,
            borderRadius: '2px',
            opacity: 0.8
          }}
        />
      </Box>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle variant="h3">Detalles del Oficio</DialogTitle>
      <CustomSnackbar ref={snackbarRef} />
      <DialogContent dividers>
        {data ? (
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 12 }}>
              <Divider>Detalles del Oficio</Divider>
            </Grid>

            <Grid size={{ xs: 12, sm: 3 }}>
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
            <Grid size={{ xs: 12, sm: 3 }}>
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
            <Grid size={{ xs: 12, sm: 3 }}>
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
            <Grid size={{ xs: 12, sm: 3 }}>
              {esAdmin && (
                <Button onClick={handleOpenHistory} color="primary" variant="contained">
                  Historial
                </Button>
              )}
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                id="tipo"
                label="Tipo"
                value={data.cD_TIPO?.tX_DESCRIPCION || ''}
                InputProps={{ readOnly: true }}
                sx={{ minWidth: 0 }}
                // margin="dense" ya no es necesario si lo pusiste en defaultProps
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 2 }}>
              <TextField
                id="vencimiento"
                label="Vencimiento"
                value={data.fC_FECHA_VTO ? new Date(data.fC_FECHA_VTO).toLocaleDateString('es-ES') : ''}
                InputProps={{ readOnly: true }}
              />
            </Grid>

            {![3, 4, 5].includes(data.cD_ESTADO_ID) && (
              <Grid size={{ xs: 12, sm: 2 }}>
                <TextField id="difVto" label="Faltan" value={`${data.nU_VTO_DIFF} días`} InputProps={{ readOnly: true }} />
              </Grid>
            )}

            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                id="Asignado"
                label="Asignado"
                value={
                  data.ofJ_ASIGNADO_ULT
                    ? `${capitalizeFirstLetter(data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_APELLIDO)}, ${capitalizeFirstLetter(data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_NOMBRE.split(' ')[0])} (${data.ofJ_ASIGNADO_ULT.cD_LEGAJO?.cD_ID_LEGAJO})`
                    : ''
                }
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <TextField
                fullWidth
                id="caratula"
                label="Carátula"
                value={data.tX_CARATULA || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="expediente"
                label="Expediente"
                value={data.tX_EXPEDIENTE || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="juzgado"
                label="Juzgado"
                value={data.tX_JUZGADO_NOMBRE || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <TextField
                fullWidth
                id="juzgado"
                label="Dirección Juzgado"
                value={data.tX_JUZGADO_DIRECCION || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="provincia"
                label="Provincia Juzgado"
                value={data.tX_JUZGADO_PROVINCIA || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                id="localidad"
                label="Localidad Juzgado"
                value={data.tX_JUZGADO_LOCALIDAD || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <TextField
                fullWidth
                id="email"
                label="Email Juzgado"
                value={data.tX_JUZGADO_EMAIL || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            {data.nU_CBU_CTA_JUDICIAL != null && data.nU_CBU_CTA_JUDICIAL !== '0' && (
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="cbu"
                  label="CBU Cuenta Judicial"
                  value={(data.nU_CBU_CTA_JUDICIAL || '').toString().toLocaleString('fullwide', { useGrouping: false })}
                  InputProps={{
                    readOnly: true
                  }}
                  variant="outlined"
                  margin="dense"
                />
              </Grid>
            )}
            <Grid container spacing={2} sx={{ mt: 1 }} justifyContent="center" alignItems="center">
              {data?.ofJ_ARCHIVO?.find((archivo) => archivo.cD_TIPO_ID === 2) ? (
                <Grid size={{ xs: 12, sm: 6 }} textAlign="center">
                  <Tooltip title="Descargar Oficio">
                    <Fab
                      aria-label="download oficio"
                      variant="extended"
                      size="medium"
                      color="primary"
                      onClick={handleDownloadOficio}
                      style={{ marginRight: '16px' }}
                    >
                      <FileDownloadIcon /> Oficio
                    </Fab>
                  </Tooltip>
                </Grid>
              ) : (
                ''
              )}
              {data?.ofJ_ARCHIVO?.find((archivo) => archivo.cD_TIPO_ID === 1) ? (
                <Grid size={{ xs: 12, sm: 6 }} textAlign="center">
                  <Tooltip title="Descargar Recibo">
                    <Fab
                      variant="extended"
                      size="medium"
                      color="primary"
                      aria-label="download recibo"
                      onClick={handleDownloadRecibo}
                      style={{ marginRight: '16px' }}
                    >
                      <FileDownloadIcon /> Recibo
                    </Fab>
                  </Tooltip>
                </Grid>
              ) : (
                ''
              )}
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <Divider textAlign="left">Nombre de los requeridos</Divider>
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <TableContainer component={Card} sx={{ border: '1px solid rgba(224, 224, 224, 1)' }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell
                        sx={{
                          color: theme.palette.background.paper,
                          textAlign: 'center'
                        }}
                      >
                        Nombre / Denominación
                      </TableCell>
                      <TableCell
                        sx={{
                          color: theme.palette.background.paper,
                          textAlign: 'center'
                        }}
                      >
                        Apellido / Tipo Societario
                      </TableCell>
                      <TableCell
                        sx={{
                          color: theme.palette.background.paper,
                          textAlign: 'center'
                        }}
                      >
                        DNI / CUIT / Pasaporte
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.ofJ_REQUERIDO && data.ofJ_REQUERIDO.length > 0 ? (
                      data.ofJ_REQUERIDO.map((requerido, index) => (
                        <TableRow key={index}>
                          <TableCell
                            sx={{
                              border: '1px solid rgba(224, 224, 224, 1)',
                              padding: 0,
                              verticalAlign: 'middle',
                              textAlign: 'center',
                              fontSize: '0.9rem'
                            }}
                          >
                            <Box display="flex" alignItems="center" justifyContent="center">
                              <PersonIcon
                                sx={{
                                  fontSize: '1rem',
                                  marginRight: 1,
                                  verticalAlign: 'middle'
                                }}
                              />
                              {requerido.tX_NOMBRE}
                            </Box>
                          </TableCell>
                          <TableCell
                            sx={{
                              border: '1px solid rgba(224, 224, 224, 1)',
                              padding: 0,
                              verticalAlign: 'middle',
                              textAlign: 'center'
                            }}
                          >
                            {requerido.tX_APELLIDO}
                          </TableCell>
                          <TableCell
                            sx={{
                              border: '1px solid rgba(224, 224, 224, 1)',
                              padding: 0,
                              verticalAlign: 'middle',
                              textAlign: 'center'
                            }}
                          >
                            {requerido.tX_DOCUMENTO}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={3}>
                          <Typography variant="body2">No hay requeridos disponibles.</Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <Divider textAlign="left">Persona autorizada</Divider>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                id="autorizado"
                label="Nombre"
                value={data.tX_AUTORIZA_NOMBRE || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                id="autorizado"
                label="Apellido"
                value={data.tX_AUTORIZA_APELLIDO || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                id="autorizado"
                label="Documento"
                value={data.tX_AUTORIZA_DOCUMENTO || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12 }}>
              <TextField
                fullWidth
                id="autorizado"
                label="Email"
                value={data.tX_AUTORIZA_EMAIL || ''}
                InputProps={{
                  readOnly: true
                }}
                variant="outlined"
                margin="dense"
              />
            </Grid>

            {/* PROVIDENCIAS solo para admin */}
            {esAdmin &&
            data.ofJ_ASIGNADO?.filter(
              (providencia) => providencia.tX_PROVIDENCIA?.trim() || (providencia.ofJ_ARCHIVO && providencia.ofJ_ARCHIVO.length > 0)
            ).length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign="left"></Divider>
                </Grid>
                {data.ofJ_ASIGNADO
                  .filter(
                    (providencia) => providencia.tX_PROVIDENCIA?.trim() || (providencia.ofJ_ARCHIVO && providencia.ofJ_ARCHIVO.length > 0)
                  )
                  .map((providencia, index) => (
                    <React.Fragment key={index}>
                      <Grid item xs={12}>
                        <Typography
                          sx={{
                            color: theme.palette.secondary.main,
                            mb: 1,
                            ml: 2,
                            textAlign: 'left'
                          }}
                          variant="h6"
                        >
                          Providencia {index + 1}:
                        </Typography>
                      </Grid>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} mt={1} sm={3} sx={{ ml: '18px' }}>
                          <TextField
                            fullWidth
                            id={`fecha-${index}`}
                            label="Fecha"
                            value={
                              providencia.fC_FECHA
                                ? new Date(providencia.fC_FECHA).toLocaleDateString('es-ES', {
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
                            sx={{ height: 56 }}
                          />
                        </Grid>
                        {providencia.ofJ_ARCHIVO &&
                          providencia.ofJ_ARCHIVO
                            .filter((archivo) => archivo.cD_TIPO_ID === 5)
                            .map((archivo, archivoIndex) => (
                              <Grid item xs={12} sm={3} textAlign="center" key={archivoIndex}>
                                <Tooltip title={`Descargar ${archivo.tX_NOMBRE.split('\\').pop().replace(/^\d+_/, '') || 'Providencia'}`}>
                                  <Fab
                                    aria-label="descargar"
                                    variant="extended"
                                    size="medium"
                                    color="primary"
                                    onClick={() => handleDownloadArchivo(archivo)} // Pasa el archivo específico
                                    style={{ marginRight: '16px' }}
                                  >
                                    <FileDownloadIcon /> {`Archivo ${archivoIndex + 1}`}
                                  </Fab>
                                </Tooltip>
                              </Grid>
                            ))}
                      </Grid>
                      <Grid item xs={12}>
                        <ReactQuill
                          value={providencia.tX_PROVIDENCIA}
                          style={{
                            width: '100%',
                            border: '2px solid #ffae5c',
                            backgroundColor: '#FFDCA6',
                            borderRadius: '6px',
                            height: 'auto',
                            overflow: 'hidden'
                          }}
                          modules={{ toolbar: false }}
                          readOnly={true}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Divider />
                      </Grid>
                    </React.Fragment>
                  ))}
              </>
            ) : (
              ''
            )}
            {/* DERIVACIONES solo para admin */}
            {esAdmin && data.ofJ_DERIVACIONES && data.ofJ_DERIVACIONES.length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign="left">Derivaciones</Divider>
                </Grid>
                <TableContainer component={Card} sx={{ mt: 1, paddingLeft: 3, paddingRight: 2 }}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>Fecha Deriv.</TableCell>
                        <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>Colaborador</TableCell>
                        <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>Respondio</TableCell>
                        <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>Ver</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.ofJ_DERIVACIONES && data.ofJ_DERIVACIONES.length > 0 ? (
                        data.ofJ_DERIVACIONES.map((derivado, index) => (
                          <TableRow key={index}>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                                fontSize: '0.9rem'
                              }}
                            >
                              {new Date(derivado?.fC_FECHA).toLocaleDateString('es-ES', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center',
                                fontSize: '0.9rem'
                              }}
                            >
                              {derivado.cD_UO ? (
                                <>
                                  <BusinessIcon
                                    sx={{
                                      verticalAlign: 'middle',
                                      marginRight: '4px'
                                    }}
                                  />
                                  {capitalizeFirstLetter(derivado.cD_UO?.tX_DESCRIPCION)}
                                </>
                              ) : (
                                <>
                                  <PersonIcon
                                    sx={{
                                      verticalAlign: 'middle',
                                      marginRight: '4px'
                                    }}
                                  />
                                  {`${capitalizeFirstLetter(derivado.cD_LEGAJO?.tX_APELLIDO)} ${capitalizeFirstLetter(
                                    derivado.cD_LEGAJO?.tX_NOMBRE
                                  )}`}
                                </>
                              )}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center'
                              }}
                            >
                              {derivado?.tX_RESPUESTA ? (
                                <CheckBoxIcon sx={{ fontSize: '1rem' }} />
                              ) : (
                                <CheckBoxOutlineBlankIcon sx={{ fontSize: '1rem' }} />
                              )}
                            </TableCell>
                            <TableCell
                              sx={{
                                border: '1px solid rgba(224, 224, 224, 1)',
                                padding: '4px',
                                verticalAlign: 'middle',
                                textAlign: 'center'
                              }}
                            >
                              <IconButton onClick={() => handleOpen(derivado)} sx={{ padding: '4px' }}>
                                <WysiwygIcon sx={{ fontSize: '1rem' }} />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={3}>
                            <Typography variant="body2">No hay derivaciones disponibles.</Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            ) : (
              ''
            )}
            {/* RECHAZO solo para admin */}
            {esAdmin && data.ofJ_OFICIOS_RECHAZO && data.ofJ_OFICIOS_RECHAZO.length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign="left">Rechazo</Divider>
                </Grid>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={3} sx={{ ml: '18px' }}>
                    <TextField
                      fullWidth
                      id="fecha"
                      label="Fecha Rechazo"
                      value={
                        data.fC_FECHA
                          ? new Date(data.ofJ_OFICIOS_RECHAZO[0].fC_FECHA).toLocaleDateString('es-ES', {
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
                      margin="dense" // Mantener la densidad del margen
                      sx={{ height: 56 }} // Asegurar que tenga la misma altura
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <FormControl fullWidth variant="outlined" margin="dense" sx={{ height: 56, width: 260 }}>
                      <InputLabel id="motivos-label">Motivos</InputLabel>
                      <Select
                        labelId="motivos-label"
                        id="motivos"
                        label="Motivos"
                        value={data.ofJ_OFICIOS_RECHAZO[0].cD_TIPO_RECHAZO_ID || ''}
                        inputProps={{
                          readOnly: true // Solo lectura
                        }}
                      >
                        <MenuItem value={data.ofJ_OFICIOS_RECHAZO[0].cD_TIPO_RECHAZO_ID}>
                          <Tooltip title={data.ofJ_OFICIOS_RECHAZO[0].cD_TIPO_RECHAZO.tX_DESCRIPCION} arrow>
                            <span
                              style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap'
                              }}
                            >
                              {data.ofJ_OFICIOS_RECHAZO[0].cD_TIPO_RECHAZO.tX_DESCRIPCION}
                            </span>
                          </Tooltip>
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="h4">Observacion:</Typography>
                </Grid>
                <Grid item xs={12}>
                  <ReactQuill
                    value={data.ofJ_OFICIOS_RECHAZO[0].tX_MOTIVO}
                    style={{
                      width: '100%',
                      border: '2px solid #ffae5c',
                      backgroundColor: '#FFDCA6',
                      borderRadius: '6px',
                      height: 'auto',
                      overflow: 'hidden'
                    }}
                    modules={{ toolbar: false }}
                    readOnly={true}
                  />
                </Grid>
              </>
            ) : (
              ''
            )}
            {/* RESPUESTAS solo para admin */}
            {esAdmin && data.ofJ_RESPUESTA && data.ofJ_RESPUESTA.length > 0 ? (
              <>
                <Grid item xs={12}>
                  <Divider textAlign="left">Respuestas Enviadas</Divider>
                </Grid>
                {data.ofJ_RESPUESTA.map((respuesta, index) => (
                  <React.Fragment key={index}>
                    <Grid item xs={12}>
                      <Typography
                        sx={{
                          color: theme.palette.secondary.main,
                          mb: 1,
                          ml: 2,
                          textAlign: 'left'
                        }}
                        variant="h6"
                      >
                        Respuesta {index + 1}:
                      </Typography>
                    </Grid>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} mt={1} sm={3} sx={{ ml: '18px' }}>
                        <TextField
                          fullWidth
                          id={`fecha-${index}`}
                          label="Fecha"
                          value={
                            respuesta.fC_FECHA
                              ? new Date(respuesta.fC_FECHA).toLocaleDateString('es-ES', {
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
                          sx={{ height: 56 }}
                        />
                      </Grid>
                      <Grid item xs={12} mt={1} sm={3} sx={{ ml: '18px' }}>
                        <TextField
                          fullWidth
                          id={`comunicacion-${index}`}
                          label="Comunicación"
                          value={respuesta.tX_COMUNICACION || ''}
                          InputProps={{
                            readOnly: true
                          }}
                          variant="outlined"
                          margin="dense"
                          sx={{ height: 56 }}
                        />
                      </Grid>
                      {respuesta?.ofJ_ARCHIVO
                        .filter((archivo) => archivo.cD_TIPO_ID === 4)
                        .map((archivo, index) => (
                          <Grid item xs={12} sm={3} textAlign="center" key={index}>
                            <Tooltip title={`Descargar ${archivo.tX_NOMBRE.split('\\').pop().replace(/^\d+_/, '') || 'RespuestaNota'}`}>
                              <Fab
                                aria-label="descargar"
                                variant="extended"
                                size="medium"
                                color="primary"
                                onClick={() => handleDownloadArchivo(archivo)} // Pasa el archivo específico
                                style={{ marginRight: '16px' }}
                              >
                                <FileDownloadIcon /> {`Notas ${index + 1}`}
                              </Fab>
                            </Tooltip>
                          </Grid>
                        ))}
                    </Grid>
                    <Grid item xs={12}>
                      <ReactQuill
                        value={respuesta.tX_RESPUESTA}
                        style={{
                          width: '100%',
                          border: '2px solid #ffae5c',
                          backgroundColor: '#FFDCA6',
                          borderRadius: '6px',
                          height: 'auto',
                          overflow: 'hidden'
                        }}
                        modules={{ toolbar: false }}
                        readOnly={true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Divider></Divider>
                    </Grid>
                  </React.Fragment>
                ))}
              </>
            ) : (
              ''
            )}
          </Grid>
        ) : (
          <Typography variant="body1">No hay datos disponibles</Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="primary" variant="contained">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewModal;
