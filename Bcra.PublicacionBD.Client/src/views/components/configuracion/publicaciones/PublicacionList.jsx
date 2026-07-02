import React, { useState, useRef } from 'react';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Chip, IconButton, Typography, Box, Stack, Collapse, Grid, Divider, Tooltip
} from '@mui/material';
import { 
  Edit as EditIcon, 
  Delete as DeleteIcon, 
  KeyboardArrowDown as KeyboardArrowDownIcon, 
  KeyboardArrowUp as KeyboardArrowUpIcon,
  DescriptionOutlined as DescriptionIcon,
  Link as LinkIcon,
  AddLink as AddLinkIcon, // 🆕 Importamos el ícono para añadir vínculo
  AttachFile as AttachFileIcon
} from '@mui/icons-material';
import SnackbarComponent from '../../SnackbarComponent'; 
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { formatDate } from '../../../../utils/formatters';
import { archivoApi } from '../../../../api/useArchivoApi';

const MySwal = withReactContent(Swal);
const enabledFilters = ['fechaDesde', 'fechaHasta'];

// --- SUB-COMPONENTE PARA CADA FILA ---
// 🆕 Recibe el nuevo prop onManageVinculo
const PublicacionRow = ({ row, onEdit, onConfirmDelete, onManageVinculo }) => {
  const [open, setOpen] = useState(false);

  const handleDownloadFile = async (archivo) => {
    try {
      const response = await archivoApi.obtenerPorId(archivo.cdPublicacionVinculo, archivo.cdPublicacionArchivo);
      const base64Data = response.result.txArchivo;
      
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Uint8Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const extension = archivo.txNombre?.split('.').pop().toLowerCase();
      let contentType = 'application/pdf';
      if (extension === 'png') contentType = 'image/png';
      else if (extension === 'jpg' || extension === 'jpeg') contentType = 'image/jpeg';
      else if (extension === 'txt') contentType = 'text/plain';

      const blob = new Blob([byteNumbers], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', archivo.txNombre || 'archivo.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("Error al descargar:", error);
      snackbarRef.current?.showSnackbar('error', 'No se pudo descargar el archivo');
    }
  };



  // Evaluamos de antemano si posee links o archivos para optimizar el renderizado
  const tieneLinks = row.vinculos?.some(vinc => vinc.txLink);
  const tieneArchivos = row.vinculos?.some(vinc => vinc.archivos && vinc.archivos.length > 0);

  // 🆕 Condición para saber si ya existe un vínculo guardado
  const tieneVinculos = row.vinculos && row.vinculos.length > 0;

  return (
    <React.Fragment>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' }, backgroundColor: open ? 'rgba(63, 81, 181, 0.02)' : 'inherit' }}>
        <TableCell align="center">
          <IconButton size="small" onClick={() => setOpen(!open)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        
        <TableCell align="center">
          {row.cdPublicacion}
        </TableCell>

        <TableCell align="center">
          {formatDate(row.fcFecha || "N/A")}
        </TableCell>

        <TableCell sx={{ minWidth: 300 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.txTitulo}</Typography>
          
          {/* --- MODIFICACIÓN EXCLUSIVA: INDICADORES LLAMATIVOS --- */}
          {(tieneLinks || tieneArchivos) && (
            <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
              {tieneLinks && (
                <Tooltip title="Tiene enlaces web" arrow placement="top">
                  <Chip 
                    icon={<LinkIcon sx={{ fontSize: '11px !important', color: '#0288d1 !important' }} />}
                    label="URL" 
                    size="small" 
                    sx={{ 
                      height: 18, fontSize: '0.62rem', fontWeight: 700,
                      bgcolor: '#e1f5fe', color: '#01579b', border: '1px solid #b3e5fc' 
                    }} 
                  />
                </Tooltip>
              )}
              {tieneArchivos && (
                <Tooltip title="Tiene archivos adjuntos" arrow placement="top">
                  <Chip 
                    icon={<AttachFileIcon sx={{ fontSize: '11px !important', color: '#2e7d32 !important' }} />}
                    label="Adjuntos" 
                    size="small" 
                    sx={{ 
                      height: 18, fontSize: '0.62rem', fontWeight: 700,
                      bgcolor: '#e8f5e9', color: '#1b5e20', border: '1px solid #c8e6c9' 
                    }} 
                  />
                </Tooltip>
              )}
            </Stack>
          )}
        </TableCell>
        <TableCell align="center">
          <Chip label={row.txSeccion || "N/A"} size="small" variant="outlined" />
        </TableCell>
        <TableCell align="center">
          <Chip label={row.txTipo || "N/A"} size="small" color="primary" variant="outlined" />
        </TableCell>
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
          <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ pr: 2 }}>
            
            {/* 🆕 BOTÓN DINÁMICO DE VÍNCULOS */}
            <Tooltip title={tieneVinculos ? "Editar Vínculo" : "Añadir Vínculo"} arrow>
              <IconButton 
                color={tieneVinculos ? "warning" : "success"} 
                onClick={() => onManageVinculo && onManageVinculo(row)} 
                size="small"
                sx={{ 
                  bgcolor: tieneVinculos ? 'rgba(237, 108, 2, 0.08)' : 'rgba(46, 125, 50, 0.08)',
                  '&:hover': { bgcolor: tieneVinculos ? 'rgba(237, 108, 2, 0.15)' : 'rgba(46, 125, 50, 0.15)' }
                }}
              >
                {tieneVinculos ? <LinkIcon fontSize="small" /> : <AddLinkIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            <IconButton color="primary" onClick={() => onEdit(row)} size="small">
              <EditIcon fontSize="small" />
            </IconButton>
            {/* <IconButton color="error" onClick={() => onConfirmDelete(row)} size="small">
              <DeleteIcon fontSize="small" />
            </IconButton> */}
          </Stack>
        </TableCell>
      </TableRow>

      {/* --- ACORDEÓN / DETALLE --- */}
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={8}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ my: 2, mx: 0, p: 3, backgroundColor: '#f9f9f9', borderRadius: 2, border: '1px solid #eee' }}>
              
              {/* CABECERA DEL DETALLE CON ID Y DESCRIPCIÓN */}
              <Box sx={{ mb: 2 }}>
                <Typography variant="h6" gutterBottom sx={{ fontSize: '0.9rem', fontWeight: 'bold', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <DescriptionIcon fontSize="small" /> Detalles y Descripción (ID: {row.cdPublicacion})
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', pl: 4, fontStyle: row.txDescripcion ? 'normal' : 'italic', lineHeight: 1.6 }}>
                  {row.txDescripcion || "No hay una descripción disponible para esta publicación."}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />
              
              <Grid container spacing={3}>
                
                {/* COLUMNA 1: Autores (Modificada para ir de 2 en 2) */}
                <Grid item xs={12} md={3}>
                  <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>Autores</Typography>
                  
                  {row.autores?.length > 0 ? (
                    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1 }}>
                      {row.autores.map((a, i) => (
                        <Tooltip key={i} title={a.txNombreApellido} arrow placement="top">
                          <Chip 
                            label={a.txNombreApellido} 
                            size="small" 
                            variant="outlined" 
                            sx={{ 
                              backgroundColor: '#fff', 
                              color: '#3f51b5', 
                              borderColor: '#3f51b5',
                              width: '100%',
                              justifyContent: 'center',
                              '& .MuiChip-label': { 
                                overflow: 'hidden', 
                                textOverflow: 'ellipsis', 
                                whiteSpace: 'nowrap' 
                              }
                            }} 
                          />
                        </Tooltip>
                      ))}
                    </Box>
                  ) : (
                    <Typography variant="caption" color="textSecondary">N/A</Typography>
                  )}
                </Grid>

                {/* COLUMNA 2: Información Técnica */}
                <Grid item xs={12} md={3}>
                  <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>Información Técnica</Typography>
                  <Box>
                    {/* Cambio aquí: Separación de temas por comas en saltos de línea con viñetas */}
                    <Typography variant="caption" display="block" component="div">
                      <b>Tema:</b>
                      {row.txTema ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', pl: 1, mt: 0.5, gap: 0.2 }}>
                          {row.txTema.split(',').map((tema, idx) => (
                            <Typography key={idx} variant="caption" component="span" display="block" sx={{ color: 'text.secondary' }}>
                              • {tema.trim()}
                            </Typography>
                          ))}
                        </Box>
                      ) : (
                        ' N/A'
                      )}
                    </Typography>
                    
                    <Typography variant="caption" display="block" sx={{ mt: 0.5 }}><b>Tipo artículo:</b> {row.txTipoArt || 'N/A'}</Typography>
                    <Typography variant="caption" display="block"><b>Ensayo:</b> {row.nuEnsayo || '-'}</Typography>
                    <Typography variant="caption" display="block"><b>Código JEL:</b> {row.txCodigoJel || 'N/A'}</Typography>
                    <Typography variant="caption" display="block"><b>DOI:</b> {row.txDoi || 'N/A'}</Typography>
                    <Typography variant="caption" display="block"><b>Páginas:</b> {row.txPagina || '-'}</Typography>
                    <Typography variant="caption" display="block"><b>Texto de Trabajo:</b> {row.txTextoTrabajo || '-'}</Typography>
                    <Typography variant="caption" display="block"><b>Palabras claves:</b> {row.txPalabrasClaves || '-'}</Typography>
                  </Box>
                </Grid>

                {/* COLUMNA 3: Control y Auditoría */}
                <Grid item xs={12} md={3}>
                  <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 'bold', mb: 1 }}>Control y Auditoría</Typography>
                  <Box>
                    <Typography variant="caption" display="block"><b>Vigencia hasta:</b> {formatDate(row.fcFechaHasta) || '-'}</Typography>
                    <Typography variant="caption" display="block"><b>Fecha Aprobación:</b> {formatDate(row.fcFechaAprobacion) || '-'}</Typography>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="caption" display="block"><b>Creado por:</b> {row.creadoPor || 'N/A'} </Typography>
                    <Typography variant="caption" display="block"><b>Última modif:</b> {row.modificadoPor || 'N/A'} </Typography>
                  </Box>
                </Grid>

                {/* COLUMNA 4: Enlaces y Adjuntos */}
                <Grid item xs={12} md={3}>
                  <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <LinkIcon fontSize="small" /> Enlaces y Adjuntos
                  </Typography>
                  
                  {row.vinculos && row.vinculos.length > 0 ? (
                    <Stack spacing={2}>
                      {row.vinculos.map((vinc, vIdx) => (
                        <Stack key={vIdx} spacing={0.5} sx={{ pl: 1, borderLeft: '2px solid #3f51b5' }}>
                          
                          {/* URL */}
                          {vinc.txLink ? (
                            <Typography 
                              component="a" href={vinc.txLink} target="_blank" rel="noopener noreferrer"
                              variant="caption" 
                              sx={{ 
                                color: 'info.main', textDecoration: 'none', fontWeight: 600, 
                                wordBreak: 'break-all', '&:hover': { textDecoration: 'underline' } 
                              }}
                            >
                              {vinc.txLink}
                            </Typography>
                          ) : (
                            <Typography variant="caption" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                              Sin dirección URL
                            </Typography>
                          )}
                          
                          {/* Archivos */}
                          {vinc.archivos && vinc.archivos.map((arc, aIdx) => (
                          <Chip 
                          key={aIdx}
                          icon={<AttachFileIcon sx={{ fontSize: '11px !important' }} />}
                          label={arc.txNombre || "Archivo"}
                          size="small" 
                          variant="outlined"
                          onClick={(e) => {
                            e.stopPropagation(); // Evita que se cierre el acordeón al hacer clic
                            handleDownloadFile(arc);
                          }}
                          sx={{ 
                            cursor: 'pointer', // Indica que es interactivo
                            height: 22, 
                            fontSize: '0.7rem', 
                            bgcolor: '#fff', 
                            borderColor: '#e0e0e0',
                            '&:hover': { bgcolor: '#f5f5f5' },
                            maxWidth: '100%', 
                            '& .MuiChip-label': { overflow: 'hidden', textOverflow: 'ellipsis' }
                          }}
                        />
                          ))}
                        </Stack>
                      ))}
                    </Stack>
                  ) : (
                    <Typography variant="caption" color="textSecondary" sx={{ fontStyle: 'italic', display: 'block', pt: 0.5 }}>
                      No posee enlaces ni adjuntos.
                    </Typography>
                  )}
                </Grid>

              </Grid>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </React.Fragment>
  );
};

// --- COMPONENTE PRINCIPAL ---
// 🆕 Recibe el prop onManageVinculo para interactuar externamente
export const PublicacionList = ({ publicacion = [], onEdit, onDelete, onManageVinculo }) => {
  const snackbarRef = useRef(null);

  const handleConfirmDelete = async (pub) => {
    const result = await MySwal.fire({
      title: '¿Estás seguro?',
      text: `Eliminarás: "${pub.txTitulo}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      buttonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
    });
  
    if (result.isConfirmed) {
      try {
        await onDelete(pub.cdPublicacion);
        snackbarRef.current?.showSnackbar('success', 'Eliminado correctamente');
      } catch (error) {
        snackbarRef.current?.showSnackbar('error', 'Error al eliminar');
      }
    }
  };

  if (publicacion.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', border: '1px dashed #ccc', borderRadius: 2 }}>
        <Typography color="textSecondary">No hay publicaciones disponibles.</Typography>
      </Box>
    );
  }

  return (
    <>
    {/* <FilterBar /> */}
      <SnackbarComponent ref={snackbarRef} />
      <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid #e0e0e0', borderRadius: 2 }}>
        <Table aria-label="tabla de publicaciones">
          <TableHead>
            <TableRow sx={{ backgroundColor: '#2c3e50' }}>
              <TableCell width={50} />
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>ID</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Fecha Inicio</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 'bold' }}>Título</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Sección</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Tipo publicación</TableCell>
              <TableCell align="center" sx={{ color: '#fff', fontWeight: 'bold' }}>Estado</TableCell>
              <TableCell align="right" sx={{ color: '#fff', fontWeight: 'bold', pr: 4 }}>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {publicacion.map((row) => (
              <PublicacionRow 
                key={row.cdPublicacion} 
                row={row} 
                onEdit={onEdit} 
                onConfirmDelete={handleConfirmDelete} 
                onManageVinculo={onManageVinculo} // 🆕 Pasamos la función a la fila
                snackbarRef={snackbarRef}
              />
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};