import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, IconButton, Typography, Box, Stack, InputAdornment, Tooltip
} from '@mui/material';
import {
  Close as CloseIcon, CloudUpload as UploadIcon,
  InsertDriveFile as FileIcon, OpenInNew as OpenInNewIcon, CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

import SnackbarComponent from '../../SnackbarComponent';
import { useSaveVinculo } from '../../../../hooks/Vinculo/useSaveVinculo';
// Límite de 5 Megabytes en Bytes (5 * 1024 * 1024)
const MAX_FILE_SIZE = 5242880; 

// Extensiones o tipos MIME permitidos (puedes añadir o quitar de esta lista)
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const ALLOWED_MIME_TYPES = [
  'application/pdf', 
  'application/msword', 
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
interface SnackbarHandle {
  showSnackbar: (type: 'success' | 'error' | 'info' | 'warning', message: string) => void;
}

interface VinculoPubliDialogProps {
  open: boolean;
  onClose: () => void;
  publicacion: any;
  data: any;
  onRefresh?: () => void
}

const VinculoPubliDialog: React.FC<VinculoPubliDialogProps> = ({
  open,
  onClose,
  publicacion,
  data,
  onRefresh
}) => {
  const snackbarRef = useRef<SnackbarHandle>(null);
  const { mutate: guardarVinculo, isPending } = useSaveVinculo();

  // Estados simples para un único registro
  const [txLink, setTxLink] = useState<string>('');
  const [txDescripcion, setTxDescripcion] = useState<string>('');
  const [archivo, setArchivo] = useState<File | null>(null);
  
  // Estado para controlar si el usuario eliminó el archivo que venía de BD
  const [nombreArchivoBD, setNombreArchivoBD] = useState<string>('');

  // VALIDACIÓN: Comprobación idéntica a la de tu diálogo anterior
  const isUrlValid = txLink && txLink.includes('://');

  // Sincronización inicial al abrir el modal (Herencia y Reset)
  useEffect(() => {
    if (open) {
      if (data) {
        setTxLink(data.txLink || '');
        setTxDescripcion(data.txDescripcion || '');
        
        // Si el registro de la BD es de tipo 'Archivo', extraemos y guardamos su nombre visual
        if (data.txTipo === 'Archivo' || (!data.txTipo && data.txLink && !data.txLink.includes('://'))) {
          setNombreArchivoBD(data.archivos[0]?.txNombre || data.txLink?.split('/').pop() || 'Archivo guardado');

        } else { 
          setNombreArchivoBD('');
        }
      } else {
        setTxLink('');
        setTxDescripcion('');
        setNombreArchivoBD('');
      }
      setArchivo(null);
    }
  }, [open, data]);

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files.length > 0) {
  //     setArchivo(e.target.files[0]);
  //     setNombreArchivoBD(''); // Al elegir uno nuevo, se pisa el que venía de la BD
  //   }
  // };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFile = e.target.files[0];

      // 1. Validar el formato/extensión del archivo
      const fileExtension = '.' + selectedFile.name.split('.').pop()?.toLowerCase();
      const isTypeValid = ALLOWED_MIME_TYPES.includes(selectedFile.type) || ALLOWED_EXTENSIONS.includes(fileExtension);

      if (!isTypeValid) {
        snackbarRef.current?.showSnackbar('warning', 'Formato no soportado. Por favor, sube solo archivos PDF o Word.');
        e.target.value = ''; // Resetea el input nativo HTML
        return;
      }

      // 2. Validar el tamaño del archivo (Máximo 5MB)
      if (selectedFile.size > MAX_FILE_SIZE) {
        snackbarRef.current?.showSnackbar('warning', 'El archivo es demasiado pesado. El límite máximo permitido es de 5 MB.');
        e.target.value = ''; // Resetea el input nativo HTML
        return;
      }

      // Si pasa ambas validaciones, ejecuta tu lógica original intacta
      setArchivo(selectedFile);
      setNombreArchivoBD(''); 
    }
  };

  const handleRemoveFile = () => {
    setArchivo(null);
    setNombreArchivoBD(''); // Limpia por completo el archivo adjunto
  };

  // COMPORTAMIENTO: Abrir pestaña nueva si la URL cumple la condición
  const handleTestLink = () => {
    if (isUrlValid) window.open(txLink, '_blank', 'noopener,noreferrer');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!publicacion?.cdPublicacion) {
      snackbarRef.current?.showSnackbar('error', 'Falta el identificador único de la Publicación base');
      return;
    }

    // Si hay un archivo local nuevo o si todavía permanece el archivo de la BD, se quema como 'Archivo'
    const tipoQuemado = (archivo || nombreArchivoBD) ? 'Archivo' : 'Dirección Web';

    if (tipoQuemado === 'Dirección Web') {
      if (!txLink) {
        snackbarRef.current?.showSnackbar('warning', 'El enlace URL es obligatorio si no adjunta un archivo');
        return;
      }
      try {
        new URL(txLink);
      } catch (err) {
        snackbarRef.current?.showSnackbar('error', 'Formato de URL inválido');
        return;
      }
    }

    const dataToSend = new FormData();
    dataToSend.append('CdPublicacion', publicacion.cdPublicacion.toString());
    dataToSend.append('TxTipo', tipoQuemado); 
    dataToSend.append('TxLink', txLink);
    //dataToSend.append('TxLink', tipoQuemado === 'Archivo' ? '' : txLink);
    
    if (txDescripcion) {
      dataToSend.append('TxDescripcion', txDescripcion);
    }
    if (archivo) {
      dataToSend.append('File', archivo); 
    }
    if (data?.cdPublicacionVinculo) {
      dataToSend.append('CdPublicacionVinculo', data.cdPublicacionVinculo.toString());
    }

    guardarVinculo(dataToSend as any, {
      onSuccess: () => {
        snackbarRef.current?.showSnackbar('success', data ? 'Vínculo actualizado correctamente' : 'Vínculo guardado con éxito');
        if (onRefresh) {
          onRefresh(); 
        }
        onClose();
      },
      onError: (error: any) => {
        const errorMsg = error.response?.data?.errorMessages?.[0] || error.message;
        snackbarRef.current?.showSnackbar('error', `Fallo de guardado: ${errorMsg}`);
      }
    });
  };

  // Nombre dinámico para la caja azul: Prioriza el archivo nuevo, sino usa el de la BD
  const nombreArchivoAMostrar = archivo ? archivo.name : nombreArchivoBD;

  return (
    <>
      <SnackbarComponent ref={snackbarRef} />
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" component="span" sx={{ fontWeight: 'bold' }}>
            {data ? 'Modificar Enlace o Adjunto' : 'Gestión de Vínculo'}
          </Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <form onSubmit={handleFormSubmit}>
          <DialogContent dividers sx={{ p: 3 }}>
            {publicacion && (
              <Typography variant="subtitle2" color="textSecondary" sx={{ mb: 3 }}>
                Asociando a: <strong>ID {publicacion.cdPublicacion}</strong> - {publicacion.txTitulo || 'Publicación Activa'}
              </Typography>
            )}

            <Stack spacing={2.5}>
              {/* Campo 1: Enlace / URL */}
              <Box>
                <TextField
                  fullWidth
                  size="small"
                  label="Enlace / URL del documento externo"
                  placeholder="https://ejemplo.com/archivo.pdf"
                  value={txLink}
                  onChange={(e) => setTxLink(e.target.value)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Tooltip title={isUrlValid ? "Probar enlace" : "URL no válida"}>
                          <span>
                            <IconButton onClick={handleTestLink} disabled={!isUrlValid} color="primary" edge="end">
                              <OpenInNewIcon />
                            </IconButton>
                          </span>
                        </Tooltip>
                      </InputAdornment>
                    ),
                  }}
                />
                {isUrlValid && (
                  <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'success.main', mt: 0.5, ml: 1 }}>
                    <CheckCircleIcon sx={{ fontSize: 14 }} />
                    <Typography variant="caption">Formato de URL válido</Typography>
                  </Stack>
                )}
              </Box>

              {/* Campo 2: Selector de Archivo Local */}
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: '600' }}>
                  Documento Adjunto (Opcional)
                </Typography>
                <Box sx={{ border: '2px dashed #ccc', p: 3, borderRadius: 2, textAlign: 'center', bgcolor: nombreArchivoAMostrar ? '#f0f7ff' : '#fafafa', transition: '0.3s' }}>
                  <Button component="label" variant={nombreArchivoAMostrar ? "contained" : "outlined"} startIcon={<UploadIcon />} size="small" sx={{ textTransform: 'none' }}>
                    {nombreArchivoAMostrar ? 'Cambiar Archivo' : 'Seleccionar Archivo Único'}
                    <input type="file" accept=".pdf,.doc,.docx" hidden onChange={handleFileChange} />
                  </Button>
                  
                  {/* 🛠️ MODIFICADO: Renderiza la caja azul de manera idéntica tanto para archivos nuevos de tu PC como para los existentes de la BD */}
                  {nombreArchivoAMostrar && (
                    <Stack direction="row" alignItems="center" justifyContent="center" sx={{ mt: 2, p: 1, bgcolor: 'background.paper', borderRadius: 1, boxShadow: 1, maxWidth: '90%', mx: 'auto' }}>
                      <FileIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2" sx={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: 'medium' }}>
                        {nombreArchivoAMostrar}
                      </Typography>
                      <IconButton size="small" color="error" onClick={handleRemoveFile} sx={{ ml: 1 }}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  )}
                </Box>
              </Box>

              {/* Campo 3: Descripción o Glosa */}
              <TextField
                fullWidth
                size="small"
                label="Descripción del Vínculo"
                placeholder="Ej. Copia digital del documento emitido..."
                multiline
                rows={2}
                value={txDescripcion}
                onChange={(e) => setTxDescripcion(e.target.value)}
              />
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 2, bgcolor: '#f5f5f5' }}>
            <Button onClick={onClose} color="inherit" sx={{ textTransform: 'none' }}>
              Cancelar
            </Button>
            <Button type="submit" variant="contained" color="primary" disabled={isPending} sx={{ textTransform: 'none', px: 4 }}>
              {data ? 'Actualizar' : 'Guardar'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default VinculoPubliDialog;