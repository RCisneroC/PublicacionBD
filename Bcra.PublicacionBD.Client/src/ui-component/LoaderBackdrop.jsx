import React from 'react';
import { LinearProgress, Typography, Backdrop, Box, useTheme } from '@mui/material';
import { styled } from '@mui/material/styles';
//import logo from '../assets/images/users/selloBCRA.svg';
import avatar from '../assets/images/loading/Sello-gris-BCRA.svg';
const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  color: '#fff'
}));

const Image = styled('img')({
  width: '180px', // Tamaño del logo
  animation: 'pulse 2s infinite', // Animación para agrandar y achicar la imagen
  '@keyframes pulse': {
    '0%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
    '100%': { transform: 'scale(1)' }
  },
  '@media (max-width: 768px)': {
    width: '120px' // Tamaño más pequeño para móviles
  }
});

const LoaderBackdrop = ({ open }) => {
  const theme = useTheme();
  return (
    <StyledBackdrop open={open}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column', // Apila los elementos verticalmente
          alignItems: 'center', // Centra horizontalmente
          justifyContent: 'center', // Centra verticalmente
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      >
        {/* Logo */}
        {open && <Image src={avatar} alt="Imagen" />}
        {/* Barra de carga */}
        <LinearProgress
          sx={{
            width: '80%',
            height: 10,
            borderRadius: 5,
            marginTop: 2, // Separación entre logo y barra
            '@media (max-width: 768px)': {
              width: '90%', // Ancho adaptado para móviles
              height: 8 // Altura ajustada para móviles
            }
          }}
        />
        {/* Texto */}
        <Typography
          variant="h4"
          component="div"
          sx={{
            //color: 'RGB(65, 65, 65)',
            color: theme.palette.primary.light,
            //color: 'rgb(158, 158, 185)',
            marginTop: 1, // Separación entre la barra y el texto
            fontSize: '1.5rem',
            '@media (max-width: 768px)': {
              fontSize: '1rem' // Tamaño más pequeño para móviles
            }
          }}
        >
          Cargando...
        </Typography>
      </Box>
    </StyledBackdrop>
  );
};

export default LoaderBackdrop;
