import React, { useState, useMemo } from 'react';
import { 
  Box, Card, Stack, Typography, Button, CircularProgress, 
  TextField, MenuItem, Pagination, IconButton, Grid,
  Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import { 
  Add as AddIcon, Search as SearchIcon, FilterAltOff as FilterOffIcon, ExpandMore as ExpandMoreIcon 
} from '@mui/icons-material';

// Hooks y Componentes
import { PublicacionList } from './PublicacionList';
import PublicacionDialog from './PublicacionDialog';
import VinculoPubliDialog from '../vinculos/VinculoPubliDialog';
import { useGetPublicacion } from '../../../../hooks/Publicacion/useGetPublicacion'; 
import { useDeletePublicacion } from '../../../../hooks/Publicacion/useDeletePublicacion'; 
import { useGetSeccion } from '../../../../hooks/Seccion/useGetSeccion';
import { useGetTemas } from '../../../../hooks/Temas/useGetTemas';
import { useGetTipoArticulo } from '../../../../hooks/TipoArticulo/useGetTipoArticulo';
import { useGetTipoPublicacion } from '../../../../hooks/TipoPublicacion/useGetTipoPublicacion';

const initialFilters = {
  search: '', txCodigoJel: '', txDoi: '', nuEnsayo: '', cdPublicacion: '',
  txPagina: '', seccion: '', tema: '', cdTipo: '', tipoArticulo: '', dtDesde: '',
  dtHasta: '', tipo: ''
};

const PublicacionPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPublicacion, setSelectedPublicacion] = useState(null);
  
  // Estados para controlar la ventana de Vínculos/Adjuntos
  const [vinculoDialogOpen, setVinculoDialogOpen] = useState(false);
  const [pubSeleccionadaVinculo, setPubSeleccionadaVinculo] = useState(null);
  const [vinculoDataPrevia, setVinculoDataPrevia] = useState(null);

  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [filterInputs, setFilterInputs] = useState(initialFilters);
  const [activeFilters, setActiveFilters] = useState(initialFilters);

  // --- CARGA DE DATOS PARA SELECTS ---
  const { data: secciones = [] } = useGetSeccion();
  const { data: tipoArticuloData = [] } = useGetTipoArticulo();
  const { data: temasData = {} } = useGetTemas(); 
  const { data: tipoPublicacionData = [] } = useGetTipoPublicacion();

  // --- FILTRADO DE MAESTROS ---
  const listaSecciones = useMemo(() => (Array.isArray(secciones) ? secciones : []).filter(item => item.inActivo), [secciones]);
  const listaTemas = useMemo(() => (Array.isArray(temasData) ? temasData : (temasData?.result || [])).filter(item => item.inActivo), [temasData]);
  const listaTipoArticulo = useMemo(() => (Array.isArray(tipoArticuloData) ? tipoArticuloData : (tipoArticuloData?.result || [])).filter(item => item.inActivo), [tipoArticuloData]);
  const listaTipo = useMemo(() => (Array.isArray(tipoPublicacionData) ? tipoPublicacionData : (tipoPublicacionData?.result || [])).filter(item => item.inActivo), [tipoPublicacionData]);

  // --- FETCH PRINCIPAL ---
  const { data, isLoading, isError, refetch } = useGetPublicacion(page, pageSize, activeFilters);
  const { mutate: eliminarPublicacion } = useDeletePublicacion();
  const [dateError, setDateError] = useState(false);
  const publicacionRaw = data?.result || [];
  const totalPages = data?.paging?.totalPages || 0;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilterInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault(); 
    if (filterInputs.dtDesde && filterInputs.dtHasta && new Date(filterInputs.dtDesde) > new Date(filterInputs.dtHasta)) {
      setDateError(true);
      return;
    }
    setDateError(false);
    setActiveFilters({ ...filterInputs });
    setPage(1); 
  };

  const resetFilters = () => {
    setFilterInputs(initialFilters);
    setActiveFilters(initialFilters);
    setPage(1);
  };

  const handleManageVinculo = (row) => {
    setPubSeleccionadaVinculo(row);
    if (row.vinculos && row.vinculos.length > 0) {
      setVinculoDataPrevia(row.vinculos[0]);
    } else {
      setVinculoDataPrevia(null);
    }
    setVinculoDialogOpen(true);
  };

  const handleSaveVinculo = (payload) => {
    console.log("Datos para guardar vínculo:", payload);
    refetch(); 
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
          Gestión de Publicaciones
        </Typography>
        <Button 
          variant="contained" startIcon={<AddIcon />} onClick={() => setModalOpen(true)}
          sx={{ borderRadius: 2, px: 3, textTransform: 'none', fontWeight: 'bold' }}
        >
          Nueva Publicación
        </Button>
      </Stack>

      {/* --- ACORDEÓN DE FILTROS --- */}
      <Accordion elevation={0} sx={{ mb: 3, border: '1px solid #e0e0e0', borderRadius: '8px !important' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <SearchIcon color="action" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Filtros de búsqueda</Typography>
          </Stack>
        </AccordionSummary>
        <AccordionDetails sx={{ px: 3, pb: 3, pt: 1 }}>
          <form onSubmit={handleSearch}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mb: 2 }}>
              <Button type="submit" variant="contained" color="primary" startIcon={<SearchIcon />} size="small" sx={{ textTransform: 'none' }}>
                Buscar
              </Button>
              <IconButton onClick={resetFilters} size="small" sx={{ color: 'error.main', bgcolor: 'error.lighter' }}>
                <FilterOffIcon fontSize="small" />
              </IconButton>
            </Box>

            {/* Retornamos exactamente la propiedad size tal como la tenías en tu original */}
            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField fullWidth size="small" label="Título" name="search" value={filterInputs.search} onChange={handleInputChange} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField fullWidth size="small" label="ID Publicación" name="cdPublicacion" type="number" value={filterInputs.cdPublicacion} onChange={handleInputChange} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField fullWidth size="small" label="Núm. Ensayo" type="number" name="nuEnsayo" value={filterInputs.nuEnsayo} onChange={handleInputChange} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField select fullWidth size="small" label="Sección" name="seccion" value={filterInputs.seccion} onChange={handleInputChange}>
                  <MenuItem value="">Todas</MenuItem>
                  {listaSecciones.map(sec => <MenuItem key={sec.cdSeccion} value={sec.txNombre}>{sec.txNombre}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField select fullWidth size="small" label="Tema" name="tema" value={filterInputs.tema} onChange={handleInputChange}>
                  <MenuItem value="">Todos</MenuItem>
                  {listaTemas.map(t => <MenuItem key={t.cdTema || t.tema} value={t.txNombre}>{t.txNombre}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField select fullWidth size="small" label="Tipo Artículo" name="tipoArticulo" value={filterInputs.tipoArticulo} onChange={handleInputChange}>
                  <MenuItem value="">Todos</MenuItem>
                  {listaTipoArticulo.map(t => <MenuItem key={t.cdTipoArticulo || t.tipoArticulo} value={t.txNombre}>{t.txNombre}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField select fullWidth size="small" label="Tipo Publicación" name="tipo" value={filterInputs.tipo} onChange={handleInputChange}>
                  <MenuItem value="">Todos</MenuItem>
                  {listaTipo.map(t => <MenuItem key={t.cdTipoPublicacion || t.tipo} value={t.txNombre}>{t.txNombre}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField fullWidth size="small" label="Desde" name="dtDesde" type="date" value={filterInputs.dtDesde} onChange={handleInputChange} error={dateError} InputLabelProps={{ shrink: true }} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <TextField fullWidth size="small" label="Hasta" name="dtHasta" type="date" value={filterInputs.dtHasta} onChange={handleInputChange} error={dateError} helperText={dateError ? "Rango inválido" : ""} InputLabelProps={{ shrink: true }} />
              </Grid>
            </Grid>
          </form>
        </AccordionDetails>
      </Accordion>

      {/* --- CONTENEDOR PRINCIPAL AL 100% --- */}
      <Card sx={{ p: 2, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', borderRadius: 2 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}><CircularProgress /></Box>
        ) : isError ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography color="error">Error al cargar datos.</Typography>
            <Button onClick={() => refetch()} sx={{ mt: 2 }} variant="outlined">Reintentar</Button>
          </Box>
        ) : (
          <>
            <PublicacionList 
              publicacion={publicacionRaw} 
              onEdit={(row) => { setSelectedPublicacion(row); setModalOpen(true); }} 
              onDelete={eliminarPublicacion} 
              onManageVinculo={handleManageVinculo} 
            />
            {totalPages > 0 && (
              <Stack spacing={2} alignItems="center" sx={{ mt: 4 }}>
                <Pagination count={totalPages} page={page} onChange={(e, v) => setPage(v)} color="primary" variant="outlined" shape="rounded" />
                <Typography variant="caption" color="textSecondary">Total de registros: {data?.paging?.totalCount}</Typography>
              </Stack>
            )}
          </>
        )}
      </Card>

      {/* MODAL DE PUBLICACIONES (ORIGINAL) */}
      <PublicacionDialog open={modalOpen} onClose={() => { setModalOpen(false); setSelectedPublicacion(null); }} data={selectedPublicacion} />

      {/* MODAL DE VÍNCULOS Y ADJUNTOS */}
      <VinculoPubliDialog
        open={vinculoDialogOpen}
        onClose={() => { setVinculoDialogOpen(false); setPubSeleccionadaVinculo(null); setVinculoDataPrevia(null); }}
        publicacion={pubSeleccionadaVinculo}
        data={vinculoDataPrevia}
        onSave={handleSaveVinculo}
        onRefresh={() => refetch()}
      />
    </Box>
  );
};

export default PublicacionPage;