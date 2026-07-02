import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

// project imports
import sello from 'assets/images/users/Sello-BCRA.svg';

// ==============================|| SELLO SVG ||============================== //

/**
 * Sello Institucional BCRA
 * Componente reutilizable para renderizar el sello oficial del Banco Central.
 * Cumple con estándares de accesibilidad WCAG AA y seguridad institucional.
 *
 * @component
 * @param {Object} props - Propiedades del componente
 * @param {Object} [props.sx={}] - Estilos personalizados (MUI sx prop)
 * @param {string|number} [props.width='190px'] - Ancho del sello
 * @param {string|number} [props.height='auto'] - Alto del sello
 * @param {string} [props.alt='Sello BCRA'] - Texto alternativo para accesibilidad
 * @returns {React.ReactElement} Componente de sello institucional
 *
 * @example
 * // Uso básico
 * <Sello />
 *
 * @example
 * // Con personalización
 * <Sello
 *   width="20px"
 *   sx={{ filter: 'brightness(0) invert(1)' }}
 * />
 */
const Sello = ({ sx = {}, width = '190px', height = 'auto', alt = 'Sello BCRA', ...props }) => {
  const theme = useTheme();
  const colorScheme = theme.palette.mode;

  // En el futuro, si existen versiones dark/light del sello, usar:
  // const selloSrc = colorScheme === 'dark' ? selloDark : sello;

  return (
    <Box
      component="img"
      src={sello}
      alt={alt}
      sx={{
        width,
        height,
        objectFit: 'contain', // Mantiene proporción sin deformar
        userSelect: 'none', // Previene selección accidental
        pointerEvents: 'none', // Previene interacción innecesaria (seguridad)
        ...sx // Permite sobrescribir estilos desde fuera
      }}
      {...props} // Permite pasar props adicionales (onClick, onError, etc.)
    />
  );
};

// Validación de props (cumplimiento normativo BCRA)
Sello.propTypes = {
  sx: PropTypes.object,
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  alt: PropTypes.string
};

export default Sello;
