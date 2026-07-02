import React, { useRef } from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Chip, IconButton, Typography, Box 
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';
import SnackbarComponent from '../../SnackbarComponent'; 
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import  {formatDate} from '../../../../utils/formatters';
/**
 * Componente de Lista de Temas
 * @param {Array} temas - Lista de objetos provenientes de la API (json-server)
 * @param {Function} onEdit - Función que recibe el objeto tema completo
 * @param {Function} onDelete - Función que recibe el ID (cdTema)
 */



const MySwal = withReactContent(Swal);
export const TemaList = ({ temas = [], onEdit, onDelete }) => {
  // 2. Creamos la referencia para el Snackbar
  const snackbarRef = useRef(null);

  const handleConfirmDelete = async (tema) => {
    const result = await MySwal.fire({
      title: '¿Estás seguro?',
      text: `Eliminarás: "${tema.txNombre}"`,
      icon: 'warning',
      showCancelButton: true,

       cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      confirmButtonColor: '#d33',
    });
  
    if (result.isConfirmed) {
      try {
        await onDelete(tema.cdTema);
        snackbarRef.current?.showSnackbar('success', 'Eliminado correctamente');
      } catch (error) {
        snackbarRef.current?.showSnackbar('error', 'Error al intentar eliminar el registro');
      }
    }
  };

 // Estado de carga simple: Si no hay temas, mostramos un mensaje amigable
  if (temas.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', border: '1px dashed #ccc', borderRadius: 2 }}>
        <Typography color="textSecondary">No se encontraron temas disponibles.</Typography>
      </Box>
    );
  }
  // if (temas.length === 0) {
  //   return (
  //     <Box sx={{ p: 10, textAlign: 'center', border: '1px dashed #ccc', borderRadius: 2 }}>
  //       <Typography color="textSecondary">No hay registros para mostrar en esta página.</Typography>
  //     </Box>
  //   );
  // }
  return (
  <>
  <SnackbarComponent ref={snackbarRef} />
    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0', borderRadius: 2 }}>
      <Table sx={{ minWidth: 800 }} aria-label="tabla de temas">
        <TableHead >
         
          <TableRow sx={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}>
        {/* <TableCell align="center" sx={{ fontWeight: 'bold' }}>ID</TableCell> */}
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Nombre del Tema</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Descripción</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Creador por</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Fecha de creación</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Modificado por</TableCell>
        <TableCell align="center"sx={{ fontWeight: 'bold' }}>Fecha de modificación</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Estado</TableCell>
        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
      </TableRow>
          
        </TableHead>
        <TableBody>
          {/* Mapeamos la prop 'temas' que viene de React Query / API */}
          {temas.map((row) => (
            <TableRow key={row.cdTema} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              {/* <TableCell align="center">{row.cdTema}</TableCell> */}
              <TableCell align="center">{row.txNombre}</TableCell>
              <TableCell align="center">{row.txDescripcion}</TableCell>
              <TableCell align="center">{row.creadoPor}</TableCell>
              <TableCell align="center">{formatDate(row.fechaCreacion)}</TableCell>
              <TableCell align="center">{row.modificadoPor || "N/A"}</TableCell>
              <TableCell align="center">{formatDate(row.fechaModificacion)}</TableCell>
              <TableCell align="center">
                <Chip 
                  label={row.inActivo ? 'Activo' : 'Inactivo'} 
                  color={row.inActivo ? 'success' : 'error'} 
                  size="small" 
                  variant="outlined"
                  sx={{ fontWeight: 'medium' }}
                />
              </TableCell>
              <TableCell align="right">
                <IconButton 
                  color="primary" 
                  onClick={() => onEdit(row)}
                  title="Editar tema"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                {/* <IconButton 
                  color="error" 
                  onClick={() => handleConfirmDelete(row)}
                  title="Eliminar tema"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton> */}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </>
  );
};