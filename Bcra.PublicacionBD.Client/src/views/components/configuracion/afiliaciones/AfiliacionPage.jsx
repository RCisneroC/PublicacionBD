import React, { useState } from 'react';
import { Box, Card, Stack, Typography, Button, CircularProgress, Pagination } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

// Importamos los componentes y hooks de Afiliacion
import { AfiliacionList } from './AfiliacionList';
import AfiliacionDialog from './AfiliacionDialog';
import { useGetAfiliacion } from '../../../../hooks/Afiliacion/useGetAfiliacion'; 
import { useDeleteAfiliacion } from '../../../../hooks/Afiliacion/useDeleteAfiliacion'; 

const AfiliacionPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTipo, setSelectedTipo] = useState(null);

  // 1. ESTADOS PARA PAGINACIÓN
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // 2. Obtenemos los datos pasando página y tamaño
  const { data, isLoading, isError, refetch } = useGetAfiliacion(page, pageSize);
  
  // 3. Hook para eliminar
  const { mutate: eliminarAfiliacion } = useDeleteAfiliacion();

  // Adaptamos la extracción de datos
  const afiliacion = data?.result || [];
  const totalPages = data?.paging?.totalPages || 0;

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const handleOpenModal = (tipo = null) => {
    setSelectedTipo(tipo);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTipo(null);
  };

  const handleDelete = (id) => {
    eliminarAfiliacion(id, {
      onSuccess: () => {
        // React Query maneja la invalidación
      },
      onError: (error) => {
        console.error('Error al eliminar:', error);
      }
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ p: 3, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
            Configuración de Afiliaciones
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            onClick={() => handleOpenModal()}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Nueva afiliación
          </Button>
        </Stack>

        {/* Estados de carga y error */}
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 10, gap: 2 }}>
            <CircularProgress size={40} />
            <Typography color="textSecondary">Cargando afiliaciones...</Typography>
          </Box>
        ) : isError ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography color="error" variant="h6">
              Hubo un error al cargar los datos.
            </Typography>
            <Button variant="outlined" onClick={() => refetch()} sx={{ mt: 2 }}>
              Reintentar
            </Button>
          </Box>
        ) : (
          <AfiliacionList 
            afiliacion={afiliacion}
            onEdit={handleOpenModal} 
            onDelete={handleDelete} 
          />
        )}

        {/* COMPONENTE DE PAGINACIÓN */}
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
      </Card>

      {/* Diálogo para Creación/Edición */}
      <AfiliacionDialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        data={selectedTipo} 
      />
    </Box>
  );
};

export default AfiliacionPage;