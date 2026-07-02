import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import ButtonBase from '@mui/material/ButtonBase';
import Link from '@mui/material/Link';
import Tooltip from '@mui/material/Tooltip';
import Sello from 'ui-component/Sello';

// project imports
import Avatar from '../extended/Avatar';

export default function CardSecondaryAction({ title, link, icon }) {
  const theme = useTheme();

  return (
    <Tooltip title={title || 'Reference'} placement="left">
      <ButtonBase
        disableRipple
        sx={{
          borderRadius: '50%',
          '&:focus-visible': {
            outline: '2px solid',
            outlineColor: 'primary.main',
            outlineOffset: 2
          }
        }}
      >
        {!icon ? (
          // Sello institucional BCRA (por defecto)
          <Avatar
            component={Link}
            href={link}
            target="_blank"
            rel="noopener noreferrer" // ✅ Seguridad: Previene tabnabbing
            aria-label={title || 'Enlace institucional BCRA'}
            alt="Sello BCRA"
            size="badge"
            outline
            sx={{
              bgcolor: 'primary.main',
              '&:hover': {
                bgcolor: 'primary.dark',
                transform: 'scale(1.05)',
                transition: 'all 0.2s ease-in-out'
              }
            }}
          >
            <Sello
              width="30px" // ✅ Tamaño institucional para badge
              height="auto"
              alt="Sello BCRA"
              sx={{
                filter: 'brightness(0) invert(1)', // Sello blanco sobre azul institucional
                flexShrink: 0
              }}
            />
          </Avatar>
        ) : (
          // Ícono personalizado
          <Avatar
            component={Link}
            href={link}
            target="_blank"
            rel="noopener noreferrer" // ✅ Seguridad: Previene tabnabbing
            aria-label={title || 'Enlace externo'}
            size="badge"
            color="primary"
            outline
            sx={{
              '&:hover': {
                transform: 'scale(1.05)',
                transition: 'all 0.2s ease-in-out'
              }
            }}
          >
            {icon}
          </Avatar>
        )}
      </ButtonBase>
    </Tooltip>
  );
}

CardSecondaryAction.propTypes = {
  title: PropTypes.string,
  link: PropTypes.string,
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.node])
};
