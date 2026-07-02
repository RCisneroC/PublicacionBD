import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, IconButton, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Sello from 'ui-component/Sello';

/**
 * AlertDialog
 * Componente de diálogo institucional BCRA
 * Cumple con estándares de accesibilidad WCAG AA
 *
 * @param {boolean} open - Estado de apertura del diálogo
 * @param {string} title - Título del diálogo
 * @param {boolean} logo - Mostrar logo institucional BCRA
 * @param {function} handleClose - Callback para cerrar el diálogo
 * @param {string} message - Mensaje a mostrar en el cuerpo
 */
const AlertDialog = ({ open, title = 'Información', logo = false, handleClose, message = '' }) => {
  /**
   * Handler seguro de cierre
   * Previene errores si handleClose no está definido
   */
  const onClose = () => {
    if (typeof handleClose === 'function') {
      handleClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          boxShadow: 3,
          p: 0
        }
      }}
    >
      <DialogTitle
        id="alert-dialog-title"
        sx={{
          m: 0,
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          fontWeight: 500
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {logo && (
            <Sello
              width="38px" // ✅ Ahora funciona
              height="auto"
              sx={{
                filter: 'brightness(0) invert(1)', // Sello blanco sobre fondo azul institucional
                flexShrink: 0
              }}
            />
          )}
          {title}
        </Box>

        <IconButton
          aria-label="Cerrar diálogo"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'inherit',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)'
            }
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ mt: 2, px: 3, py: 2 }}>
        <DialogContentText
          id="alert-dialog-description"
          sx={{
            color: 'text.primary',
            fontSize: '0.95rem',
            lineHeight: 1.6
          }}
        >
          {message}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          variant="contained"
          color="primary"
          autoFocus
          sx={{
            minWidth: 100,
            textTransform: 'uppercase',
            fontWeight: 500
          }}
        >
          Aceptar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AlertDialog;
