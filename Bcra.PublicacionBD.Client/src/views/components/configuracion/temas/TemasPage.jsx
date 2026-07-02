import React, { useState } from 'react';
import { Box, Card, Stack, Typography, Button, CircularProgress } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

// Importamos tus componentes y hooks
import { TemaList } from './TemaList';
import TemaDialog from './TemaDialog';
import { useGetTemas } from '../../../../hooks/Temas/useGetTemas'; 
import { useDeleteTema } from '../../../../hooks/Temas/useDeleteTema'; 
import { Pagination } from '@mui/material'; 

// const TemasPage = () => {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [selectedTema, setSelectedTema] = useState(null);

//   // 1. Traemos la data del servidor (React Query)
  
//   const { data: temas, isLoading, isError, error } = useGetTemas();
//   // 2. Preparamos la función de borrar
//   const { mutate: eliminarTema } = useDeleteTema();



  const TemasPage = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTema, setSelectedTema] = useState(null);
    
    // ESTADO PARA PAGINACIÓN
    const [page, setPage] = useState(1);
    const pageSize = 10;
  
    // Pasamos los parámetros al hook
    const { data, isLoading, isError, isPlaceholderData } = useGetTemas(page, pageSize);
    const { mutate: eliminarTema } = useDeleteTema();
  
    // Cambiamos temas por data?.result porque ahora el hook devuelve la respuesta completa
    const temas = data?.result || [];
    const totalPages = data?.paging?.totalPages || 0;
    
    const handleChangePage = (event, value) => {
      setPage(value); // Asegúrate de tener definido el estado [page, setPage]
    };


  const handleOpenModal = (tema = null) => {
    setSelectedTema(tema);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedTema(null);
   
  };

  const handleDelete = (id) => {
    eliminarTema(id, {
      onSuccess: () => {
        // En lugar de alert, podrías usar tu SnackbarProvider si lo prefieres
        //alert('Tema eliminado con éxito');
        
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
            Configuración de Temas
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />} 
            onClick={() => handleOpenModal()}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Nuevo Tema
          </Button>
        </Stack>

        {/* Control de estados de la API */}
        {isLoading ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 10, gap: 2 }}>
            <CircularProgress size={40} />
            <Typography color="textSecondary">Cargando temas...</Typography>
          </Box>
        ) : isError ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography color="error" variant="h6">
              Hubo un error al cargar los temas.
            </Typography>
            <Typography color="textSecondary">
              Asegúrate de que el servidor (json-server) esté corriendo en el puerto 4000.
            </Typography>
            <Button onClick={() => refetch()} sx={{ mt: 2 }}>Reintentar</Button>
          </Box>
        ) : (
          /* MODIFICACIÓN CLAVE: 
             Pasamos la prop como 'temas' para que coincida con TemaList.jsx 
             y usamos data?.data porque tu backend envuelve el array en un objeto.
          */
          <TemaList 
            temas={temas}
            onEdit={handleOpenModal} 
            onDelete={handleDelete} 
          />
          
        )}
{/* <Pagination 
      count={totalPages} 
      page={page} 
      onChange={(e, value) => setPage(value)} 
    /> */}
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

      <TemaDialog 
        open={modalOpen} 
        onClose={handleCloseModal} 
        data={selectedTema} 
      />
    </Box>
  );
};

export default TemasPage;