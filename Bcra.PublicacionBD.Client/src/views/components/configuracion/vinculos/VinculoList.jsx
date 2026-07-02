import React, { useRef } from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton, Typography, Box, Link, Button
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  OpenInNew as OpenInNewIcon,
  UploadFile as UploadFileIcon,
  AttachFile as AttachFileIcon
} from '@mui/icons-material';
import SnackbarComponent from '../../SnackbarComponent'; 
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { TipoVinculoEnum } from '../../../../utils/tiposVinculo';
import { archivoApi } from '../../../../api/useArchivoApi'; // Asegúrate de tener esta función para obtener el archivo por ID
const MySwal = withReactContent(Swal);

export const VinculoList = ({ vinculo = [], onEdit, onDelete, onUploadFile }) => {
  const snackbarRef = useRef(null);
  const fileInputRef = useRef(null);
  const currentItemRef = useRef(null);

  const handleConfirmDelete = async (item) => {
    const result = await MySwal.fire({
      title: '¿Estás seguro?',
      text: `Eliminarás el vínculo: "${item.txDescripcion || item.txTipo}"`,
      icon: 'warning',
      showCancelButton: true,
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      confirmButtonColor: '#d33',
    });
  
    if (result.isConfirmed) {
      try {
        await onDelete(item.cdVinculo);
        snackbarRef.current?.showSnackbar('success', 'Eliminado correctamente');
      } catch (error) {
        snackbarRef.current?.showSnackbar('error', 'Error al intentar eliminar el registro');
      }
    }
  };

  const handleDownloadFile = async (archivo) => {
    try {
      // 1. Llamada al API para obtener el objeto con el binario completo
      const response = await archivoApi.obtenerPorId(archivo.cdPublicacionVinculo,archivo.cdPublicacionArchivo); 
      
      const base64Data = response.result.txArchivo; 
      if (!base64Data) {
        snackbarRef.current?.showSnackbar('error', 'El archivo no contiene datos');
        return;
      }

      // 2. Convertir Base64 a bytes
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      
      // 3. Determinar el tipo de contenido (MIME Type)
      // Si conoces la extensión, puedes mejorar esto. Por defecto usamos PDF o dejamos que el navegador decida
      const extension = archivo.txNombre?.split('.').pop().toLowerCase();
      let contentType = 'application/pdf'; // Default
      
      if (extension === 'png') contentType = 'image/png';
      else if (extension === 'jpg' || extension === 'jpeg') contentType = 'image/jpeg';
      else if (extension === 'txt') contentType = 'text/plain';

      // 4. Crear el Blob con el tipo específico
      const blob = new Blob([byteArray], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      
      // 5. ABRIR EN PESTAÑA NUEVA
      // Creamos un nombre de ventana único para que no se sobreescriban si abre varios
      //window.open(url, '_blank');

      //const url = window.URL.createObjectURL(blob);

      // 6. Crear un elemento 'a' invisible para disparar la descarga con nombre
      const link = document.createElement('a');
      link.href = url;
      
      // Asignamos el nombre real del archivo que viene de tu base de datos
      link.setAttribute('download', archivo.txNombre || 'archivo_descargado.pdf');
      
      // Añadimos el link al documento, lo clickeamos y lo eliminamos inmediatamente
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 6. Limpieza (Opcional: con un delay pequeño para asegurar que el navegador cargó la URL)
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
      
    } catch (error) {
      console.error("Error al visualizar el archivo:", error);
      snackbarRef.current?.showSnackbar('error', 'No se pudo visualizar el archivo');
    }
  };

  // Función para manejar la selección del archivo
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && currentItemRef.current) {
      // Aquí llamarías a tu función de carga (props.onUploadFile)
      console.log(`Subiendo ${file.name} para el vínculo ${currentItemRef.current.cdVinculo}`);
      
      if (onUploadFile) {
        onUploadFile(currentItemRef.current.cdVinculo, file);
      }
      
      snackbarRef.current?.showSnackbar('success', `Archivo "${file.name}" cargado (simulado)`);
      event.target.value = null; // Limpiar el input
    }
  };

  const triggerFileUpload = (item) => {
    currentItemRef.current = item;
    fileInputRef.current.click();
  };

  if (vinculo.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', border: '1px dashed #ccc', borderRadius: 2 }}>
        <Typography color="textSecondary">No se encontraron vínculos disponibles.</Typography>
      </Box>
    );
  }
 
  return (
    <>
      <SnackbarComponent ref={snackbarRef} />
      
      {/* Input de archivo oculto */}
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Table sx={{ minWidth: 900 }} aria-label="tabla de vinculos">
          <TableHead>
            <TableRow sx={{ backgroundColor: 'rgba(0, 0, 0, 0.03)' }}>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Nro Publicación</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Tipo</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Descripción</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Enlace / Link</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Datos Adjuntos</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold' }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {vinculo.map((row) => (
              <TableRow key={row.cdVinculo} hover>
                <TableCell align="center">{row.cdPublicacion || 'N/A'}</TableCell>
                <TableCell align="center">{row.txTipo }
            </TableCell>
                <TableCell align="center">{row.txDescripcion || "-"}</TableCell>
                <TableCell align="center">
  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
    {row.txLink ? (
      <Link 
        href={row.txLink} 
        target="_blank" 
        rel="noopener" 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 0.5, 
          maxWidth: '150px', 
          overflow: 'hidden', 
          textOverflow: 'ellipsis', 
          whiteSpace: 'nowrap',
          fontWeight: '500'
        }}
      >
        {row.txLink} <OpenInNewIcon sx={{ fontSize: 14 }} />
      </Link>
    ) : (
      <Typography variant="body2" color="textSecondary" sx={{ fontWeight: '500' }}>
        N/A
      </Typography>
    )}
  </Box>
</TableCell>

                {/* NUEVA COLUMNA: DATOS ADJUNTOS */}
                <TableCell align="center">
                  {row.archivos && row.archivos.length > 0 ? (
                    row.archivos.map((archivo, index) => (
                        <Link
                        key={index}
                        component="button" // Cambiamos a botón para mejor accesibilidad con onClick
                        variant="body2"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDownloadFile(archivo);
                        }}
                        sx={{ 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: 0.5, 
                          textDecoration: 'none', 
                          color: '#003366', 
                          fontWeight: '500',
                          cursor: 'pointer',
                          border: 'none',
                          background: 'none',
                          padding: 0
                        }}
                      >
                        <AttachFileIcon sx={{ fontSize: 16 }} />
                        {archivo.txNombre || 'Ver archivo'}
                      </Link>
                    ))
                  ) : (
                    <Typography variant="body2" color="textSecondary" sx={{ fontWeight: '500' }}>
                    N/A
                  </Typography>
                  )}
                </TableCell>

                <TableCell align="center">
                  <IconButton 
                    color="primary" 
                    onClick={() => onEdit(row)}
                    title="Editar vínculo"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton 
                    color="error" 
                    onClick={() => handleConfirmDelete(row)}
                    title="Eliminar vínculo"
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};