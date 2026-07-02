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
 * Componente de Lista de Autors
 * @param {Array} autor - Lista de objetos provenientes de la API (json-server)
 * @param {Function} onEdit - Función que recibe el objeto autor completo
 * @param {Function} onDelete - Función que recibe el ID (cdAutor)
 */



const MySwal = withReactContent(Swal);
export const AutorList = ({ autor = [], onEdit, onDelete }) => {
  // 2. Creamos la referencia para el Snackbar
  const snackbarRef = useRef(null);

  const handleConfirmDelete = async (autor) => {
    const result = await MySwal.fire({
      title: '¿Estás seguro?',
      text: `Eliminarás: "${autor.txNombre}"`,
      icon: 'warning',
      showCancelButton: true,
       cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      confirmButtonColor: '#d33',
    });
  
    if (result.isConfirmed) {
      try {
        await onDelete(autor.cdAutor);
        snackbarRef.current?.showSnackbar('success', 'Eliminado correctamente');
      } catch (error) {
        snackbarRef.current?.showSnackbar('error', 'Error al intentar eliminar el registro');
      }
    }
  };

 // Estado de carga simple: Si no hay autor, mostramos un mensaje amigable
  if (autor.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', border: '1px dashed #ccc', borderRadius: 2 }}>
        <Typography color="textSecondary">No se encontraron autores disponibles.</Typography>
      </Box>
    );
  }
 
  return (
  <>
  <SnackbarComponent ref={snackbarRef} />
    <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0', borderRadius: 2 }}>
      <Table sx={{ minWidth: 800 }} aria-label="tabla de autor">
        <TableHead >
         
          <TableRow sx={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}>
        {/* <TableCell align="center" sx={{ fontWeight: 'bold' }}>ID</TableCell> */}
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Nombre y apellido</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Afiliaciones</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Creador por</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Fecha de creación</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Modificado por</TableCell>
        <TableCell align="center"sx={{ fontWeight: 'bold' }}>Fecha de modificación</TableCell>
        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Estado</TableCell>
        <TableCell align="right" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
      </TableRow>
          
        </TableHead>
        <TableBody>
          {/* Mapeamos la prop 'autor' que viene de React Query / API */}
          {autor.map((row) => (
            <TableRow key={row.cdAutor} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
              {/* <TableCell align="center">{row.cdAutor}</TableCell> */}
              <TableCell align="center">{row.txNombreApellido}</TableCell>
              <TableCell align="center">
  {row.afiliaciones && row.afiliaciones.length > 0 ? (
    <Box 
      sx={{ 
        display: 'flex', 
        gap: 0.5, 
        justifyContent: 'center', 
        flexWrap: 'wrap', 
        maxWidth: 280, // Un poco más de espacio por si los nombres son largos
        margin: '0 auto' 
      }}
    >
      {row.afiliaciones.map((afiliacion) => (
        <Chip 
          key={afiliacion.cdAfiliacion} // Usamos el ID único de la afiliación
          label={afiliacion.txNombreAfiliacion} // Accedemos directo a la propiedad
          size="small" 
          variant="outlined" 
          title={afiliacion.txNombreAfiliacion} // Tooltip por si el texto es muy largo
        />
      ))}
    </Box>
  ) : (
    <Typography variant="body2" color="textSecondary">
      Sin afiliaciones
    </Typography>
  )}
</TableCell>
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
                  title="Editar autor"
                >
                  <EditIcon fontSize="small" />
                </IconButton>
                {/* <IconButton 
                  color="error" 
                  onClick={() => handleConfirmDelete(row)}
                  title="Eliminar autor"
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