import { Grid, Paper, Typography, Box, Avatar } from '@mui/material';
import PropTypes from 'prop-types';

// Project imports
import selloBCRA from 'assets/images/icons/selloBCRA.jpeg';

/**
 * Configuración de aplicaciones institucionales BCRA
 * Centraliza URLs y metadata para auditoría y mantenimiento
 */
const apps = [
  {
    name: 'AUR',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Administración de Usuarios y Roles'
  },
  {
    name: 'ECyC',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Entidades de Crédito y Cambio'
  },
  {
    name: 'Oficios Judiciales',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Gestión de Oficios Judiciales'
  },
  {
    name: 'Intranet',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Intranet Institucional BCRA'
  },
  {
    name: 'CAP',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Central de Atención al Público'
  },
  {
    name: 'Circulares Internas',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Circulares y Normativa Interna'
  },
  {
    name: 'CRyL',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Central de Riesgos y Límites'
  },
  {
    name: 'Evaluación Desempeño Anual',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Sistema de Evaluación de Desempeño'
  },
  {
    name: 'Código Ética',
    icon: selloBCRA,
    url: 'https://bcranet.sharepoint.com/sites/Intranet',
    description: 'Código de Ética y Conducta'
  }
];

/**
 * AppLauncherComponent
 * Lanzador de aplicaciones institucionales BCRA.
 * Cumple con estándares de accesibilidad WCAG AA y seguridad bancaria.
 *
 * @component
 * @returns {React.ReactElement} Componente de lanzador de aplicaciones
 */
const AppLauncherComponent = () => {
  /**
   * Validación de seguridad: Solo permitir URLs institucionales BCRA
   * Previene redirecciones maliciosas (Open Redirect - OWASP A01:2021)
   */
  const isValidUrl = (url) => {
    if (!url) return false;

    try {
      const parsedUrl = new URL(url);
      const allowedDomains = ['bcranet.sharepoint.com', 'bcra.gob.ar'];

      return allowedDomains.some((domain) => parsedUrl.hostname === domain || parsedUrl.hostname.endsWith(`.${domain}`));
    } catch {
      return false;
    }
  };

  /**
   * Handler de click con validación de seguridad
   * Previene navegación a URLs no autorizadas
   */
  const handleAppClick = (app) => (e) => {
    if (!isValidUrl(app.url)) {
      e.preventDefault();
      console.warn('[AppLauncher BCRA] URL no autorizada:', app.url);
      return;
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Grid container spacing={2}>
        {apps.map((app) => {
          const clickable = Boolean(app.url) && isValidUrl(app.url);

          return (
            <Grid
              item
              xs={6}
              sm={4}
              md={3}
              lg={2}
              key={app.name}
              sx={{
                display: 'flex', // ✅ Fuerza flex en el Grid item
                '& > *': {
                  // ✅ Aplica a todos los hijos directos (Paper)
                  flex: '1 1 auto',
                  minHeight: '140px !important',
                  maxHeight: '140px !important'
                }
              }}
            >
              <Paper
                component={clickable ? 'a' : 'div'}
                href={clickable ? app.url : undefined}
                target={clickable ? '_blank' : undefined}
                rel={clickable ? 'noopener noreferrer' : undefined}
                onClick={clickable ? handleAppClick(app) : undefined}
                elevation={3}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%', // ✅ Ancho completo del Grid item
                  p: 2,
                  borderRadius: 2,
                  cursor: clickable ? 'pointer' : 'default',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'all 0.2s ease-in-out',
                  overflow: 'hidden', // ✅ Previene que el contenido expanda el Paper
                  '&:hover': {
                    boxShadow: clickable ? 6 : 3,
                    transform: clickable ? 'translateY(-4px)' : 'none',
                    bgcolor: clickable ? 'action.hover' : 'background.paper'
                  },
                  '&:focus-visible': {
                    outline: '2px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 2
                  }
                }}
                aria-label={`Abrir ${app.name}: ${app.description}`}
                title={app.description}
              >
                <Avatar
                  src={app.icon}
                  alt={`Ícono de ${app.name}`}
                  sx={{
                    width: 56,
                    height: 56,
                    mb: 1.5,
                    flexShrink: 0 // ✅ Previene que el avatar se comprima
                  }}
                  variant="rounded"
                />
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 500,
                    textAlign: 'center',
                    lineHeight: 1.3,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    wordBreak: 'break-word',
                    flexShrink: 1 // ✅ Permite que el texto se comprima si es necesario
                  }}
                >
                  {app.name}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

AppLauncherComponent.propTypes = {};

export default AppLauncherComponent;
