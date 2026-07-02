import React, { useState, useEffect, useRef } from 'react';
import { CustomSnackbar } from '../../utils/snackcustomer';
import { Box, TextField, MenuItem, Button, Grid, Tooltip, Menu, Divider, Checkbox, FormControlLabel, IconButton } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import { GetEstados } from '../../api/estados.api';
import { GetTipos } from '../../api/tipos.api';
import { useExportToExcel } from '../../hooks/useExportToExcel.jsx';
import { useTheme } from '@mui/material/styles';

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
  const [anchorFilter, setAnchorFilter] = useState(null);
  const [anchorExport, setAnchorExport] = useState(null);
  const [legajo, setLegajo] = useState('');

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
        setOpcionesEstado(tipoReporte === 'cerrado' ? respuesta.filter((e) => e.cD_ID === 4 || e.cD_ID === 5) : respuesta);
      } catch (error) {}
    };
    const cargarOpcionesTipo = async () => {
      try {
        const respuesta = await GetTipos('');
        setOpcionesTipo(respuesta);
      } catch (error) {}
    };
    if (enabledFilters.includes('estado')) cargarOpcionesEstado();
    if (enabledFilters.includes('tipo')) cargarOpcionesTipo();
  }, [enabledFilters, tipoReporte]);

  useEffect(() => {
    const usuarioJSON = sessionStorage.getItem('userData');
    if (usuarioJSON) {
      const usuario = JSON.parse(usuarioJSON);
      setLegajo(usuario.legajo || '');
    }
  }, []);

  const handleCheckedChange = (e) => {
    const checked = e.target.checked;
    setTodos(checked);
    setLegajos(checked ? [] : legajo ? [legajo] : []);
  };

  const flattenGroupedData = (data) => {
    if (!Array.isArray(data)) return [];
    if (data.length > 0 && Object.prototype.hasOwnProperty.call(data[0], 'items')) {
      let flatData = [];
      data.forEach((group) => {
        if (group.items) flatData = [...flatData, ...group.items];
      });
      return flatData;
    }
    return data;
  };

  const handleExport = () => {
    const flatData = flattenGroupedData(onExport);
    if (flatData.length === 0) return;
    const LIMITE = 65000;
    if (flatData.length > LIMITE) {
      snackbarRef.current.showSnackbar('error', `Límite excedido: ${flatData.length} registros.`);
      return;
    }
    exportToExcel(flatData, tipoReporte);
    handleExportClose();
  };

  return (
    <>
      <CustomSnackbar ref={snackbarRef} />
      <Box
        sx={{
          p: 1.5,
          mb: 2,
          border: '1px solid #ccc',
          borderRadius: '8px',
          background: theme.palette.primary.light,
          width: '100%'
        }}
      >
        <Grid container spacing={2} alignItems="center" sx={{ flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
          {/* SECCIÓN IZQUIERDA: FILTROS */}
          {enabledFilters.includes('fechaDesde') && (
            <Grid item xs={12} sm={6} md={2}>
              <TextField
                fullWidth
                label="Fecha Desde"
                type="date"
                value={fechaDesde || ''}
                onChange={(e) => setFechaDesde(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
          )}
          {enabledFilters.includes('fechaHasta') && (
            <Grid item xs={12} sm={6} md={2}>
              <TextField
                fullWidth
                label="Fecha Hasta"
                type="date"
                value={fechaHasta || ''}
                onChange={(e) => setFechaHasta(e.target.value)}
                InputLabelProps={{ shrink: true }}
                size="small"
              />
            </Grid>
          )}
          {enabledFilters.includes('tipo') && (
            <Grid item xs={12} sm="auto" md="auto">
              <Box sx={{ width: { xs: '100%', md: 220 } }}>
                <TextField select fullWidth label="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} size="small">
                  {opcionesTipo.map((opcion) => (
                    <MenuItem key={opcion.cD_ID} value={opcion.cD_ID}>
                      {opcion.tX_DESCRIPCION}
                    </MenuItem>
                  ))}
                </TextField>
              </Box>
            </Grid>
          )}
          {enabledFilters.includes('nroOficio') && (
            <Grid item xs={12} sm={6} md={2}>
              <TextField
                fullWidth
                label="Nro Oficio"
                value={nroOficio}
                onChange={(e) => setNroOficio(e.target.value)}
                inputProps={{ maxLength: 99 }}
                size="small"
              />
            </Grid>
          )}
          {enabledFilters.includes('todos') && (
            <Grid item xs={12} sm={6} md={1.5}>
              <FormControlLabel control={<Checkbox checked={todos} onChange={handleCheckedChange} />} label="Todos" />
            </Grid>
          )}

          {/* SECCIÓN DERECHA: BOTONES (alineado a la derecha) */}
          <Grid
            item
            xs="auto"
            sx={{ ml: { xs: 0, md: 'auto' }, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1.5 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Button
                startIcon={<FilterListIcon />}
                onClick={handleFilterClick}
                size="small"
                sx={{
                  whiteSpace: 'nowrap',
                  bgcolor: areInnerFiltersActive() ? 'secondary.light' : 'transparent',
                  color: areInnerFiltersActive() ? 'secondary.contrastText' : 'primary.dark',
                  '&:hover': { bgcolor: areInnerFiltersActive() ? 'secondary.main' : 'action.hover' }
                }}
              >
                Mas filtros
              </Button>
              <Tooltip title="Limpiar filtros">
                <IconButton onClick={resetFilters} size="small" sx={{ ml: 0.5 }}>
                  <ClearIcon fontSize="small" color={areInnerFiltersActive() ? 'error' : 'inherit'} />
                </IconButton>
              </Tooltip>
            </Box>

            <Divider orientation="vertical" flexItem sx={{ mx: 0.5, height: '24px', alignSelf: 'center' }} />

            <Button
              variant="contained"
              onClick={handleFilter}
              startIcon={<SearchIcon />}
              size="small"
              sx={{ px: 3, whiteSpace: 'nowrap', minWidth: '100px' }}
            >
              Buscar
            </Button>

            <Tooltip title="Exportar">
              <IconButton
                onClick={handleExportClick}
                color="primary"
                size="small"
                sx={{ border: '1px solid', borderColor: 'divider', borderRadius: '4px' }}
              >
                <FileDownloadIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Grid>
        </Grid>

        {/* ... Menús (Igual que antes) ... */}
        <Menu anchorEl={anchorFilter} open={openFilterMenu} onClose={handleFilterClose}>
          <Box sx={{ p: 2, width: 320 }}>
            <Grid container spacing={2}>
              {enabledFilters.includes('fechaVto') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Fecha Vencimiento"
                    type="date"
                    value={fechaVto || ''}
                    onChange={(e) => setFechaVto(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    size="small"
                  />
                </Grid>
              )}
              {enabledFilters.includes('expediente') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Expediente"
                    value={expediente}
                    onChange={(e) => setExpediente(e.target.value)}
                    inputProps={{ maxLength: 99 }}
                    size="small"
                  />
                </Grid>
              )}
              {enabledFilters.includes('caratula') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Carátula"
                    value={caratula}
                    onChange={(e) => setCaratula(e.target.value)}
                    inputProps={{ maxLength: 299 }}
                    size="small"
                  />
                </Grid>
              )}
              {enabledFilters.includes('estado') && (
                <Grid item xs={12} sm="auto" md="auto">
                  <Box sx={{ width: { xs: '100%', md: 220 } }}>
                    <TextField select fullWidth label="Estado" value={estado} onChange={(e) => setEstado(e.target.value)} size="small">
                      {opcionesEstado.map((opcion) => (
                        <MenuItem key={opcion.cD_ID} value={opcion.cD_ID}>
                          {opcion.tX_DESCRIPCION}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>
                </Grid>
              )}
              {enabledFilters.includes('juzgado') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Juzgado"
                    value={juzgado}
                    onChange={(e) => setJuzgado(e.target.value)}
                    inputProps={{ maxLength: 99 }}
                    size="small"
                  />
                </Grid>
              )}
              {['reqApellido', 'reqNombre', 'reqDocumento'].some((f) => enabledFilters.includes(f)) && (
                <Grid item xs={12}>
                  <Divider>Requeridos</Divider>
                </Grid>
              )}
              {enabledFilters.includes('reqApellido') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Apellido o Tipo Societario"
                    value={reqApellido}
                    onChange={(e) => setReqApellido(e.target.value)}
                    inputProps={{ maxLength: 99 }}
                    size="small"
                  />
                </Grid>
              )}
              {enabledFilters.includes('reqNombre') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Nombre o Denominacion"
                    value={reqNombre}
                    onChange={(e) => setReqNombre(e.target.value)}
                    inputProps={{ maxLength: 99 }}
                    size="small"
                  />
                </Grid>
              )}
              {enabledFilters.includes('reqDocumento') && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="DNI-CUIT-Pasaporte"
                    value={reqDocumento}
                    onChange={(e) => setReqDocumento(e.target.value)}
                    inputProps={{ maxLength: 99 }}
                    size="small"
                  />
                </Grid>
              )}
            </Grid>
          </Box>
        </Menu>
        <Menu anchorEl={anchorExport} open={openExportMenu} onClose={handleExportClose}>
          <MenuItem onClick={handleExport}>
            <FileDownloadIcon fontSize="small" sx={{ mr: 1 }} /> Excel
          </MenuItem>
        </Menu>
      </Box>
    </>
  );
};

export default FilterBar;
