import { Backdrop, Box, LinearProgress, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import PropTypes from 'prop-types';
import avatar from 'assets/images/loading/Sello-gris-BCRA.svg';

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  color: theme.palette.primary.light
}));

const Image = styled('img')(({ theme }) => ({
  width: 160,
  '@media (max-width: 768px)': { width: 110 },
  animation: 'pulse 2s ease-in-out infinite',
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.05)' },
    '100%': { transform: 'scale(1)' }
  }
}));

export default function LoadingBackdrop({ open, message = 'Cargando...' }) {
  return (
    <StyledBackdrop open={open} data-testid="loading-backdrop" aria-busy={open} aria-live="polite">
      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center">
        {open && <Image src={avatar} alt="Cargando" />}
        <LinearProgress sx={{ width: '80%', mt: 2, height: 8, borderRadius: 4 }} aria-label="Barra de progreso" />
        <Typography variant="h6" sx={{ mt: 1 }}>
          {message}
        </Typography>
      </Box>
    </StyledBackdrop>
  );
}

LoadingBackdrop.propTypes = {
  open: PropTypes.bool,
  message: PropTypes.string
};
