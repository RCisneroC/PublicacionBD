import React, { useState } from 'react';
import { Box, Card, Stack, Typography, Button, CircularProgress } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

// Importamos tus componentes y hooks
import { AutorList } from './AutorList';
import AutorDialog from './AutorDialog';
import { useGetAutor } from '../../../../hooks/Autor/useGetAutor'; 
import { useDeleteAutor } from '../../../../hooks/Autor/useDeleteAutor'; 
import { Pagination } from '@mui/material'; 


  const AutorPage = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedAutor, setSelectedAutor] = useState(null);
    
    // ESTADO PARA PAGINACIÓN
    const [page, setPage] = useState(1);
    const pageSize = 10;
  
    // Pasamos los parámetros al hook
    const { data, isLoading, isError, isPlaceholderData } = useGetAutor(page, pageSize);
    const { mutate: eliminarAutor } = useDeleteAutor();
  
    // Cambiamos autor por data?.result porque ahora el hook devuelve la respuesta completa
    const autor = data?.result || [];
    const totalPages = data?.paging?.totalPages || 0;
    
    const handleChangePage = (event, value) => {
      setPage(value); // Asegúrate de tener definido el estado [page, setPage]
    };


  const handleOpenModal = (autor = null) => {
    setSelectedAutor(autor);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedAutor(null);
   
  };

  const handleDelete = (id) => {
    eliminarAutor(id, {
      onSuccess: () => {
      
        
      },
      onError: (error) => {
        //alert('Error al eliminar: ' + (error.response?.data?.message || error.message));
      }
    });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ p: 3, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)', borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
            Configuración de Autores
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            onClick={() => handleOpenModal()}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Nuevo Autor
          </Button>
        </Stack>

        {/* Control de estados de la API */}
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 10, gap: 2 }}>
            <CircularProgress size={40} />
            <Typography color="textSecondary">Cargando autor...</Typography>
          </Box>
        ) : isError ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography color="error" variant="h6">
              Hubo un error al cargar los autor.
            </Typography>
            <Typography color="textSecondary">
              Asegúrate de que el servidor (json-server) esté corriendo en el puerto 4000.
            </Typography>
            <Button onClick={() => refetch()} sx={{ mt: 2 }}>Reintentar</Button>
          </Box>
        ) : (
          /* MODIFICACIÓN CLAVE: 
             Pasamos la prop como 'autor' para que coincida con AutorList.jsx 
             y usamos data?.data porque tu backend envuelve el array en un objeto.
          */
          <AutorList 
            autor={autor}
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

      <AutorDialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        data={selectedAutor} 
      />
    </Box>
  );
};

export default AutorPage;