import React, { useState, useEffect, useRef } from 'react';
import { CustomSnackbar } from '../../../../../utils/snackcustomer';
import { Box, TextField, MenuItem, Button, Grid, Tooltip, Menu, Divider, Checkbox, FormControlLabel } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import { GetEstados } from '../../../../../api/estados.api';
import { GetTipos } from '../../../../../api/tipos.api';
import { useExportToExcel } from '../../../../../hooks/useExportToExcel';
//import exportToExcel from '../../../../../utils/ExportableReport';
import { useTheme } from '@mui/material/styles';
//import { kMaxLength } from 'buffer';
import esLocale from 'date-fns/locale/es';

const FilterBar = ({ enabledFilters, onFilter, onExport, tipoReporte }) => {
  const initialState = {
    estado: '',
    fechaDesde: null,
    fechaHasta: null,
    fechaVto: null,
    tipo: '',
    expediente: '',
    caratula: '',
    juzgado: '',
    nroOficio: '',
    reqApellido: '',
    reqNombre: '',
    reqDocumento: '',
    todos: false
  };

  const theme = useTheme();
  const snackbarRef = useRef();
  const exportToExcel = useExportToExcel();
  const [estado, setEstado] = useState(initialState.estado);
  const [fechaDesde, setFechaDesde] = useState(initialState.fechaDesde);
  const [fechaHasta, setFechaHasta] = useState(initialState.fechaHasta);
  const [fechaVto, setFechaVto] = useState(initialState.fechaVto);
  const [tipo, setTipo] = useState(initialState.tipo);
  const [expediente, setExpediente] = useState(initialState.expediente);
  const [caratula, setCaratula] = useState(initialState.caratula);
  const [juzgado, setJuzgado] = useState(initialState.juzgado);
  const [nroOficio, setNroOficio] = useState(initialState.nroOficio);
  const [reqApellido, setReqApellido] = useState(initialState.reqApellido);
  const [reqNombre, setReqNombre] = useState(initialState.reqNombre);
  const [reqDocumento, setReqDocumento] = useState(initialState.reqDocumento);
  const [legajos, setLegajos] = useState([]);

  const [todos, setTodos] = useState(initialState.todos);

  const [opcionesEstado, setOpcionesEstado] = useState([]);
  const [opcionesTipo, setOpcionesTipo] = useState([]);
  const [anchorFilter, setAnchorFilter] = useState(null); // Estado para el menú de filtros avanzados
  const [anchorExport, setAnchorExport] = useState(null); // Estado para el menú de exportación

  const openFilterMenu = Boolean(anchorFilter);
  const openExportMenu = Boolean(anchorExport);

  const handleFilterClick = (event) => setAnchorFilter(event.currentTarget);
  const handleFilterClose = () => setAnchorFilter(null);

  const handleExportClick = (event) => setAnchorExport(event.currentTarget);
  const handleExportClose = () => setAnchorExport(null);

  const handleFilter = () => {
    onFilter({
      estado,
      fechaDesde,
      fechaHasta,
      fechaVto,
      tipo,
      caratula,
      expediente,
      juzgado,
      nroOficio,
      reqApellido,
      reqDocumento,
      reqNombre,
      legajos
    });
  };

  const resetFilters = () => {
    setEstado(initialState.estado);
    setFechaDesde(initialState.fechaDesde);
    setFechaHasta(initialState.fechaHasta);
    setFechaVto(initialState.fechaVto);
    setTipo(initialState.tipo);
    setExpediente(initialState.expediente);
    setCaratula(initialState.caratula);
    setJuzgado(initialState.juzgado);
    setNroOficio(initialState.nroOficio);
    setReqApellido(initialState.reqApellido);
    setReqDocumento(initialState.reqDocumento);
    setReqNombre(initialState.reqNombre);
    setTodos(initialState.todos);
  };

  const areInnerFiltersActive = () => {
    return (
      fechaDesde !== null ||
      fechaHasta !== null ||
      fechaVto !== null ||
      tipo !== '' ||
      estado !== '' ||
      expediente !== '' ||
      caratula !== '' ||
      juzgado !== '' ||
      nroOficio !== '' ||
      reqApellido !== '' ||
      reqDocumento !== '' ||
      reqNombre !== '' ||
      todos !== false
    );
  };

  useEffect(() => {
    const cargarOpcionesEstado = async () => {
      try {
        const respuesta = await GetEstados('');
        if (tipoReporte === 'cerrado') {
          setOpcionesEstado(respuesta.filter((estado) => estado.cD_ID === 4 || estado.cD_ID === 5));
        } else {
          setOpcionesEstado(respuesta);
        }
      } catch (error) {
        //console.error('Error al cargar estados:', error);
      }
    };

    const cargarOpcionesTipo = async () => {
      try {
        const respuesta = await GetTipos('');
        setOpcionesTipo(respuesta);
      } catch (error) {
        //console.error('Error al cargar tipos:', error);
      }
    };

    // Ejecutar las funciones condicionalmente según los filtros habilitados
    if (enabledFilters.includes('estado')) {
      cargarOpcionesEstado();
    }

    if (enabledFilters.includes('tipo')) {
      cargarOpcionesTipo();
    }
  }, [enabledFilters, tipoReporte]);

  const [legajo, setLegajo] = useState('');

  useEffect(() => {
    const usuarioJSON = sessionStorage.getItem('userData');
    if (usuarioJSON && usuarioJSON !== '') {
      const usuario = JSON.parse(usuarioJSON);
      setLegajo(usuario.legajo || '');
    }
  }, []);

  const handleCheckedChange = (e) => {
    const checked = e.target.checked;
    setTodos(checked);
    setLegajos(checked ? [] : legajo ? [legajo] : []);
  };

  // ✅ Detecta si los datos están agrupados y los aplana solo si es necesario
  const flattenGroupedData = (data) => {
    if (!Array.isArray(data)) return [];

    // Si detecta que los datos están agrupados, los aplana
    if (data.length > 0 && Object.prototype.hasOwnProperty.call(data[0], 'items')) {
      let flatData = [];
      data.forEach((group) => {
        if (group.items) {
          flatData = [...flatData, ...group.items]; // Extrae registros de cada grupo
        }
      });
      return flatData;
    }

    // Si los datos ya están planos, los devuelve tal cual
    return data;
  };

  // ✅ Función para manejar la exportación
  const handleExport = () => {
    const flatData = flattenGroupedData(onExport); // Asegura que los datos sean planos
    if (flatData.length === 0) {
      console.warn('No hay datos disponibles para exportar.');
      return;
    }

    const LIMITE = 65000;
    if (flatData.length > LIMITE) {
      snackbarRef.current.showSnackbar(
        'error',
        `Estás intentando exportar ${flatData.length} registros. No puedes exportar más de ${LIMITE} registros.`
      );
      return;
    }

    exportToExcel(flatData, tipoReporte);
  };

  return (
    <>
      <CustomSnackbar ref={snackbarRef} />
      <Box
        sx={{
          p: 1,
          mb: 2,
          border: '1px solid #ccc',
          borderRadius: '8px',
          background: theme.palette.primary.light
        }}
      >
        <Grid container spacing={2} alignItems="center">
          {enabledFilters.includes('fechaDesde') && (
            <Grid item xs={12} sm={6} md={2}>
              <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={esLocale}>
                <DatePicker
                  label="Fecha Desde"
                  value={fechaDesde}
                  onChange={(date) => setFechaDesde(date)}
                  inputFormat="dd/MM/yyyy" // Formato de fecha
                  renderInput={(params) => <TextField {...params} fullWidth sx={{ m: 0 }} />}
                />
              </LocalizationProvider>
            </Grid>
          )}
          {enabledFilters.includes('fechaHasta') && (
            <Grid item xs={12} sm={6} md={2}>
              <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={esLocale}>
                <DatePicker
                  label="Fecha Hasta"
                  value={fechaHasta}
                  onChange={(date) => setFechaHasta(date)}
                  inputFormat="dd/MM/yyyy" // Formato de fecha
                  renderInput={(params) => <TextField {...params} fullWidth sx={{ m: 0 }} />}
                />
              </LocalizationProvider>
            </Grid>
          )}
          {enabledFilters.includes('tipo') && (
            <Grid item xs={12} sm={6} md={2}>
              <TextField select fullWidth label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} sx={{ m: 0 }}>
                {opcionesTipo.map((opcion) => (
                  <MenuItem key={opcion.cD_ID} value={opcion.cD_ID}>
                    {opcion.tX_DESCRIPCION}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          )}
          {enabledFilters.includes('nroOficio') && (
            <Grid item xs={12} sm={6} md={2}>
              <Tooltip title={nroOficio || ''}>
                <TextField
                  fullWidth
                  label="Nro Oficio"
                  value={nroOficio}
                  onChange={(e) => setNroOficio(e.target.value)}
                  inputProps={{ MaxLength: 99 }}
                  sx={{ m: 0 }}
                />
              </Tooltip>
            </Grid>
          )}
          {enabledFilters.includes('todos') && (
            <Grid item xs={12} sm={6} md={2}>
              <FormControlLabel control={<Checkbox checked={todos} onChange={handleCheckedChange} />} label="Todos" />
            </Grid>
          )}
          <Grid item xs={12} sm={3} md={2} sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
              fullWidth
              startIcon={<FilterListIcon />}
              onClick={handleFilterClick}
              sx={{
                py: 1,
                minWidth: 0,
                bgcolor: areInnerFiltersActive() ? 'secondary.light' : 'inherit', // Cambia el color si hay filtros internos activos
                color: areInnerFiltersActive() ? 'secondary.contrastText' : 'primary.dark',
                '&:hover': {
                  bgcolor: areInnerFiltersActive() ? 'secondary.main' : 'action.hover'
                }
              }}
            >
              Mas filtros
            </Button>
            <Tooltip title="Limpiar filtros">
              <Button
                onClick={resetFilters}
                sx={{
                  display: 'flex', // Configura el botón como contenedor flexible
                  justifyContent: 'center', // Centra el ícono horizontalmente
                  alignItems: 'center', // Centra el ícono verticalmente
                  width: '50px', // Tamaño del botón
                  height: '50px'
                }}
              >
                <ClearIcon
                  sx={{
                    fontSize: '24px', // Tamaño del ícono
                    color: areInnerFiltersActive() ? 'error.main' : 'text.secondary', // Color del ícono según filtros
                    '&:hover': {
                      color: areInnerFiltersActive() ? 'error.dark' : 'text.primary' // Color al pasar el mouse
                    }
                  }}
                />
              </Button>
            </Tooltip>
          </Grid>
          <Grid item xs={12} sm={6} md={2} sx={{ display: 'flex', alignItems: 'center' }}>
            <Button fullWidth variant="contained" onClick={handleFilter} startIcon={<SearchIcon />} sx={{ py: 1, minWidth: 0 }}>
              Buscar
            </Button>
            <Tooltip title="Exportar">
              <Button startIcon={<FileDownloadIcon />} onClick={handleExportClick}></Button>
            </Tooltip>
          </Grid>
        </Grid>

        {/* Menú de filtros avanzados */}
        <Menu anchorEl={anchorFilter} open={openFilterMenu} onClose={handleFilterClose}>
          <Box sx={{ p: 2, width: 300 }}>
            <Grid container spacing={2}>
              {enabledFilters.includes('fechaVto') && (
                <Grid item xs={12}>
                  <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={esLocale}>
                    <DatePicker
                      label="Fecha Vencimiento"
                      value={fechaVto}
                      onChange={(date) => setFechaVto(date)}
                      inputFormat="dd/MM/yyyy" // Formato de fecha
                      renderInput={(params) => <TextField {...params} fullWidth sx={{ m: 0 }} />}
                    />
                  </LocalizationProvider>
                </Grid>
              )}
              {enabledFilters.includes('expediente') && (
                <Grid item xs={12}>
                  <Tooltip title={expediente || ''}>
                    <TextField
                      fullWidth
                      label="Expediente"
                      value={expediente}
                      onChange={(e) => setExpediente(e.target.value)}
                      inputProps={{ MaxLength: 99 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
              {enabledFilters.includes('caratula') && (
                <Grid item xs={12}>
                  <Tooltip title={caratula || ''}>
                    <TextField
                      fullWidth
                      // multiline
                      label="Carátula"
                      value={caratula}
                      onChange={(e) => setCaratula(e.target.value)}
                      inputProps={{ MaxLength: 299 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
              {enabledFilters.includes('estado') && (
                <Grid item xs={12}>
                  <TextField select fullWidth label="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} sx={{ m: 0 }}>
                    {opcionesEstado.map((opcion) => (
                      <MenuItem key={opcion.cD_ID} value={opcion.cD_ID}>
                        {opcion.tX_DESCRIPCION}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              )}
              {enabledFilters.includes('juzgado') && (
                <Grid item xs={12}>
                  <Tooltip title={juzgado || ''}>
                    <TextField
                      fullWidth
                      label="Juzgado"
                      value={juzgado}
                      onChange={(e) => setJuzgado(e.target.value)}
                      inputProps={{ MaxLength: 99 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
              {['reqApellido', 'reqNombre', 'reqDocumento'].some((filter) => enabledFilters.includes(filter)) && (
                <Divider sx={{ my: 1.5, mb: -1 }}>Requeridos </Divider>
              )}
              {enabledFilters.includes('reqApellido') && (
                <Grid item xs={12}>
                  <Tooltip title={reqApellido || ''}>
                    <TextField
                      fullWidth
                      label="Apellido o Tipo Societario"
                      value={reqApellido}
                      onChange={(e) => setReqApellido(e.target.value)}
                      inputProps={{ MaxLength: 99 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
              {enabledFilters.includes('reqNombre') && (
                <Grid item xs={12}>
                  <Tooltip title={reqNombre || ''}>
                    <TextField
                      fullWidth
                      label="Nombre o Denominacion"
                      value={reqNombre}
                      onChange={(e) => setReqNombre(e.target.value)}
                      inputProps={{ MaxLength: 99 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
              {enabledFilters.includes('reqDocumento') && (
                <Grid item xs={12}>
                  <Tooltip title={reqDocumento || ''}>
                    <TextField
                      fullWidth
                      label="DNI-CUIT-Pasaporte"
                      value={reqDocumento}
                      onChange={(e) => setReqDocumento(e.target.value)}
                      inputProps={{ MaxLength: 99 }}
                      sx={{ m: 0 }}
                    />
                  </Tooltip>
                </Grid>
              )}
            </Grid>
          </Box>
        </Menu>

        {/* Menú de exportación */}
        <Menu anchorEl={anchorExport} open={openExportMenu} onClose={handleExportClose}>
          <MenuItem onClick={handleExport}>
            <FileDownloadIcon />
            Excel
          </MenuItem>
        </Menu>
      </Box>
    </>
  );
};

export default FilterBar;
