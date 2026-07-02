import React, { useState } from 'react';
import { Box, Card, Stack, Typography, Button, CircularProgress } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

// Importamos los componentes y hooks de Seccion
import { SeccionList } from './SeccionList';
import SeccionDialog from './SeccionDialog';
import { useGetSeccion } from '../../../../hooks/Seccion/useGetSeccion'; 
import { useDeleteSeccion } from '../../../../hooks/Seccion/useDeleteSeccion'; 

const SeccionPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTipo, setSelectedTipo] = useState(null);

  // 1. Obtenemos los datos (Sin paginación)
  const { data, isLoading, isError, refetch } = useGetSeccion();
  
  // 2. Hook para eliminar
  const { mutate: eliminarSeccion } = useDeleteSeccion();

  // Adaptamos la extracción de datos: si tu API devuelve el array directo o dentro de 'result'
  const seccion = data?.result || data || [];

  const handleOpenModal = (tipo = null) => {
    setSelectedTipo(tipo);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTipo(null);
  };

  const handleDelete = (id) => {
    eliminarSeccion(id, {
      onSuccess: () => {
        // La actualización de la lista la maneja React Query vía invalidación de tags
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
            Configuración de Secciones
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            onClick={() => handleOpenModal()}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Nuevo Tipo
          </Button>
        </Stack>

        {/* Estados de carga y error */}
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 10, gap: 2 }}>
            <CircularProgress size={40} />
            <Typography color="textSecondary">Cargando secciones...</Typography>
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
          <SeccionList 
            seccion={seccion}
            onEdit={handleOpenModal} 
            onDelete={handleDelete} 
          />
        )}
      </Card>

      {/* Diálogo para Creación/Edición */}
      <SeccionDialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        data={selectedTipo} 
      />
    </Box>
  );
};

export default SeccionPage;