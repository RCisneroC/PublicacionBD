import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setLoading } from '../../../../../store/actions'; // Importa la acción setLoadin
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import esLocale from 'date-fns/locale/es';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Grid,
  InputAdornment,
  useTheme,
  TextField,
  Divider,
  TableContainer,
  TableHead,
  Table,
  TableCell,
  TableBody,
  TableRow,
  Paper,
  Card,
  Alert,
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import Fab from '@mui/material/Fab';
import { color } from '@mui/system';
import PersonIcon from '@mui/icons-material/Person';
import { cambiarVencimientoOficio } from '../../../../../api/oficio.api';
import vencimientoDTO from 'models/vencimientoDTO';
import { useSnackbar } from '../../../../../context/SnackbarContext';

const ExpirationModal = ({ open, onClose, data, onAcctionSuccess }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [newFechaVto, setNewFechaVto] = useState(null);
  const { showSnackbar } = useSnackbar();

  useEffect(() => {
    if (data?.fC_FECHA_VTO) {
      setNewFechaVto(new Date(data.fC_FECHA_VTO));
    }
  }, [data]);

  const handleGurdar = async () => {
    try {
      dispatch(setLoading(true));
      const result = await cambiarVencimientoOficio(
        new vencimientoDTO(data.cD_ID, newFechaVto),
      );

      if (result) {
        dispatch(setLoading(false));

        const formattedDate = newFechaVto
          ? new Date(newFechaVto).toISOString().split('T')[0] // ISO formato de fecha sin hora
          : null;
        const updateData = {
          ...data, // Supongamos que props.dataItem contiene la fila de datos actual
          fC_FECHA_VTO: formattedDate, // data actulizada
        };

        onAcctionSuccess(updateData);
        onClose(); // Cierra el modal si la asignación fue exitosa
      } else {
        onAcctionSuccess('error');
      }
    } catch (error) {
      dispatch(setLoading(false));
      showSnackbar('error', error.message);
    }
  };

  const capitalizeFirstLetter = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth='md' fullWidth>
      <DialogTitle variant='h3'>Cambiar Vencimiento</DialogTitle>
      <DialogContent dividers>
        {data ? (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Divider>Encabezado</Divider>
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
              <Button onClick={onClose} color='primary' variant='contained'>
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
            <Grid item xs={12}>
              <Divider>Vencimiento</Divider>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Alert severity='info'>
                Usted va a modificar la fecha de vencimineto del oficio
                seleccionado.
              </Alert>
            </Grid>
            <Grid item xs={12} sm={6}>
              <LocalizationProvider
                dateAdapter={AdapterDateFns}
                adapterLocale={esLocale}
              >
                <DatePicker
                  label='Nuevo Vencimiento'
                  value={newFechaVto}
                  onChange={(date) => setNewFechaVto(date)}
                  minDate={data?.fC_FECHA ? new Date(data.fC_FECHA) : null}
                  inputFormat='dd/MM/yyyy' // Formato de fecha
                  shouldDisableDate={(date) => {
                    const day = date.getDay();
                    return day === 0 || day === 6; // Deshabilita domingos (0) y sábados (6)
                  }}
                  renderInput={(params) => (
                    <TextField {...params} fullWidth sx={{ m: 0 }} />
                  )}
                />
              </LocalizationProvider>
            </Grid>
          </Grid>
        ) : (
          <Typography variant='body1'>No hay datos disponibles</Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleGurdar} color='secondary' variant='contained'>
          Guardar
        </Button>
        <Button onClick={onClose} color='primary' variant='contained'>
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ExpirationModal;
