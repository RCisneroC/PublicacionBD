import React, { useState } from 'react';
import { 
  Box, Card, Stack, Typography, Button, CircularProgress, 
  TextField, InputAdornment, Grid, MenuItem, Pagination,
  IconButton, Tooltip,
  // Añadimos los componentes del Acordeón
  Accordion, AccordionSummary, AccordionDetails 
} from '@mui/material';
import { 
  Add as AddIcon, 
  Search as SearchIcon, 
  Link as LinkIcon,
  InsertDriveFile as FileIcon,
  FilterAltOff as FilterOffIcon,
  // Añadimos el icono de flecha para desplegar
  ExpandMore as ExpandMoreIcon 
} from '@mui/icons-material';

// Hooks y Componentes
import { VinculoList } from './VinculoList';
import VinculoDialog from './VinculoDialog';
import { useGetVinculo } from '../../../../hooks/Vinculo/useGetVinculo'; 
import { useDeleteVinculo } from '../../../../hooks/Vinculo/useDeleteVinculo'; 

const TIPOS_VINCULO = [
  { value: 'Dirección Web', label: 'Dirección Web' },
  { value: 'Archivo', label: 'Archivo' },
];

const initialFilters = {
  cdPublicacion: '',
  tipo: ''
};

const VinculoPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVinculo, setSelectedVinculo] = useState(null);
  
  // ESTADO PARA PAGINACIÓN
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // --- ESTADOS DE FILTROS ---
  const [filterInputs, setFilterInputs] = useState(initialFilters);
  const [activeFilters, setActiveFilters] = useState(initialFilters);

  // --- FETCH PRINCIPAL ---
  const { data, isLoading, isError, refetch } = useGetVinculo(page, pageSize, activeFilters);
  const { mutate: eliminarVinculo } = useDeleteVinculo();

  const vinculo = data?.result || [];
  const totalPages = data?.paging?.totalPages || 0;

  // --- MANEJADORES ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilterInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = () => {
    setActiveFilters(filterInputs);
    setPage(1); 
  };

  const resetFilters = () => {
    setFilterInputs(initialFilters);
    setActiveFilters(initialFilters);
    setPage(1);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const handleOpenModal = (vinculo = null) => {
    setSelectedVinculo(vinculo);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedVinculo(null);
  };

  const handleDelete = (id) => {
    eliminarVinculo(id);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* CABECERA */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
          Configuración de Vínculos
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          onClick={() => handleOpenModal()}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
        >
          Nuevo Vínculo
        </Button>
      </Stack>

      {/* --- SECCIÓN DE FILTROS COMO ACORDEÓN --- */}
      <Accordion 
        elevation={0}
        defaultExpanded={false} // Cambia a true si prefieres que inicie abierto
        sx={{ 
          mb: 3, 
          border: '1px solid #e0e0e0', 
          borderRadius: '8px !important', 
          boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
          '&:before': { display: 'none' }, // Quita la línea separadora nativa de MUI
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{ 
            px: 3,
            '& .MuiAccordionSummary-content': { alignItems: 'center', my: 0 }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} sx={{ width: '100%', pr: 2 }}>
            <SearchIcon color="action" />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Filtros de búsqueda</Typography>
            
            {/* Contenedor de Botones en la barra superior */}
            <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
              <Button 
                variant="contained" 
                color="primary" 
                onClick={(e) => { 
                  e.stopPropagation(); // Previene que el acordeón se abra/cierre al pulsar buscar
                  handleSearch(); 
                }}
                startIcon={<SearchIcon />}
                size="small"
                sx={{ textTransform: 'none', px: 2 }}
              >
                Buscar
              </Button>
              <Tooltip title="Limpiar filtros">
                <IconButton 
                  onClick={(e) => { 
                    e.stopPropagation(); // Previene que el acordeón se abra/cierre al limpiar
                    resetFilters(); 
                  }} 
                  size="small" 
                  sx={{ color: 'error.main', bgcolor: 'rgba(211, 47, 47, 0.08)' }}
                >
                  <FilterOffIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Stack>
        </AccordionSummary>

        <AccordionDetails sx={{ px: 3, pb: 3, pt: 1 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField 
                fullWidth 
                size="small" 
                label="Número de Publicación" 
                name="cdPublicacion" 
                value={filterInputs.cdPublicacion} 
                onChange={handleInputChange} 
                onKeyDown={handleKeyDown}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <TextField 
                select 
                fullWidth 
                size="small" 
                label="Tipo de Vínculo" 
                name="tipo" 
                value={filterInputs.tipo} 
                onChange={handleInputChange}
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
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>

      {/* --- SECCIÓN DE LISTADO --- */}
      <Card sx={{ p: 3, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', borderRadius: 2 }}>
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 10, gap: 2 }}>
            <CircularProgress size={40} />
            <Typography color="textSecondary">Cargando vínculos...</Typography>
          </Box>
        ) : isError ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography color="error" variant="h6">Error al cargar los vínculos.</Typography>
            <Button onClick={() => refetch()} sx={{ mt: 2 }} variant="outlined">Reintentar</Button>
          </Box>
        ) : (
          <>
            <VinculoList 
              vinculo={vinculo}
              onEdit={handleOpenModal} 
              onDelete={handleDelete} 
            />
            
            {totalPages > 0 && (
              <Stack spacing={2} alignItems="center" sx={{ mt: 4 }}>
                <Pagination 
                  count={totalPages} 
                  page={page} 
                  onChange={handleChangePage} 
                  color="primary" 
                  variant="outlined" 
                  shape="rounded" 
                />
                <Typography variant="caption" color="textSecondary">
                  Total de registros: {data?.paging?.totalCount}
                </Typography>
              </Stack>
            )}
          </>
        )}
      </Card>

      <VinculoDialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        data={selectedVinculo} 
      />
    </Box>
  );
};

export default VinculoPage;