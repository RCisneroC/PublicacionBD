import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- AGREGADO: Importación para la redirección

// material-ui
import { useTheme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import UpgradePlanCard from './UpgradePlanCard';
import MainCard from 'ui-component/cards/MainCard';
import Transitions from 'ui-component/extended/Transitions';
import useConfig from 'hooks/useConfig';
import useMenuItems from 'menu-items';
// assets
import User1 from 'assets/images/users/Sello-BCRA.svg';
import { IconLogout, IconSearch, IconSettings, IconUser } from '@tabler/icons-react';

// ==============================|| PROFILE MENU ||============================== //

export default function ProfileSection() {
  const theme = useTheme();
  const navigate = useNavigate(); // <--- AGREGADO: Inicialización del hook de navegación
  
  const {
    state: { borderRadius }
  } = useConfig();

  const [sdm, setSdm] = useState(true);
  const [value, setValue] = useState('');
  const [notification, setNotification] = useState(false);
  const [open, setOpen] = useState(false);
  const [ultimaConexion, setUltimaConexion] = useState(null);

  /**
   * anchorRef is used on different components and specifying one type leads to other components throwing an error
   * */

  // ==============================|| DATOS DE USUARIO (sessionStorage) ||============================== //
  // Recupera información básica del usuario almacenada en sessionStorage.
  // Si no existe, asigna valores por defecto seguros.
  const usuarioJSON = sessionStorage.getItem('userData');
  const profileData = sessionStorage.getItem('profileData');
  let nombreApellido = '';
  let puestoFuncional = '';
  let dependencia = '';
  let roles = '';
  if (!usuarioJSON) {
    nombreApellido = 'N/A';
  } else {
    try {
      const usuario = JSON.parse(usuarioJSON);
      const perfil = JSON.parse(profileData);
      nombreApellido = usuario?.nombreApellido || 'N/A';
      puestoFuncional = usuario?.puestoFuncional || '';
      dependencia = usuario?.dependencia || '';
      roles = Array.isArray(perfil?.roles)
        ? [...new Set(perfil.roles.map((r) => (typeof r?.descripcion === 'string' ? r.descripcion.trim() : '')).filter(Boolean))].join(
            ' | '
          ) || 'N/A'
        : 'N/A';
    } catch (e) {
      nombreApellido = 'N/A';
    }
  }
  // ==============================|| FIN DATOS DE USUARIO ||========================================== //

  const anchorRef = useRef(null);
const handleLogout = async () => {
    console.log('Logout');
    
    // 1. Guardar registro de última conexión en localStorage
    const ultimaConexion = new Date();
    localStorage.setItem('ultimaConexion', ultimaConexion.toISOString());
    
    // 2. Limpiar todos los datos de sesión
    sessionStorage.clear();
    
    // 3. Cerrar el menú desplegable
    setOpen(false);
    
    // 4. EL TRUCO MAGICO: Disparamos un evento global avisando que 'profileData' cambió.
    // Como tu menú lateral está escuchando este evento, se actualizará instantáneamente y dejará solo el "Home".
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'profileData'
    }));

    // 5. Redirigir al inicio de forma suave
    navigate('/');
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current.focus();
    }

    const conexion = localStorage.getItem('ultimaConexion');
    if (conexion) {
      setUltimaConexion(new Date(conexion));
    }

    prevOpen.current = open;
  }, [open]);

  const formatearFecha = (fecha) => {
    if (!fecha) return '';
    const dia = fecha.getDate().toString().padStart(2, '0');
    const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
    const año = fecha.getFullYear();
    const horas = fecha.getHours().toString().padStart(2, '0');
    const minutos = fecha.getMinutes().toString().padStart(2, '0');
    return `${dia}/${mes}/${año} ${horas}:${minutos} Hs`;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 12) return 'Buenos días,';
    if (hour >= 12 && hour < 20) return 'Buenas tardes,';
    return 'Buenas noches,'; 
  };

  return (
    <>
      <Chip
        slotProps={{ label: { sx: { lineHeight: 0 } } }}
        sx={{ ml: 2, height: '48px', alignItems: 'center', borderRadius: '27px' }}
        icon={
          <Avatar
            src={User1}
            alt="user-images"
            sx={{ typography: 'mediumAvatar', margin: '8px 0 8px 8px !important', cursor: 'pointer', bgcolor: 'transparent' }}
            ref={anchorRef}
            aria-controls={open ? 'menu-list-grow' : undefined}
            aria-haspopup="true"
            color="inherit"
          />
        }
        label={<IconSettings stroke={1.5} size="24px" />}
        ref={anchorRef}
        aria-controls={open ? 'menu-list-grow' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
        color="primary"
        aria-label="user-account"
      />
      <Popper
        placement="bottom"
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
        modifiers={[
          {
            name: 'offset',
            options: {
              offset: [0, 14]
            }
          }
        ]}
      >
        {({ TransitionProps }) => (
          <ClickAwayListener onClickAway={handleClose}>
            <Transitions in={open} {...TransitionProps}>
              <Paper>
                {open && (
                  <MainCard border={false} elevation={16} content={false} boxShadow shadow={theme.shadows[16]}>
                    <Box sx={{ p: 2, pb: 0 }}>
                      <Stack>
                        <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }}>
                          <Typography variant="h4">{getGreeting()}</Typography>
                          <Typography component="span" variant="h4" sx={{ fontWeight: 400 }}>
                            {nombreApellido.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())}
                          </Typography>
                        </Stack>
                        <Typography variant="subtitle2">{dependencia}</Typography>
                        <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }}>
                          <Typography variant="h4" sx={{ lineHeight: 0.1 }}>
                            Roles:
                          </Typography>
                          <Typography component="span" variant="subtitle2" sx={{ lineHeight: 1.1 }}>
                            {roles}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                    <Box sx={{ p: 2, pb: 1 }}>
                      <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="h4">Ultima conexión,</Typography>
                        <Typography component="span" variant="h4" sx={{ fontWeight: 400 }}>
                          {' '}
                          {formatearFecha(ultimaConexion)}
                        </Typography>
                      </Stack>
                    </Box>
                    <Box
                      sx={{
                        p: 2,
                        py: 0,
                        height: '100%',
                        maxHeight: 'calc(100vh - 250px)',
                        overflowX: 'hidden',
                        '&::-webkit-scrollbar': { width: 5 }
                      }}
                    >
                      <Divider />
                      <Divider />
                      <List
                        component="nav"
                        sx={{
                          width: '100%',
                          maxWidth: 350,
                          minWidth: 300,
                          borderRadius: `${borderRadius}px`,
                          '& .MuiListItemButton-root': { mt: 0.5 }
                        }}
                      >
                        <ListItemButton sx={{ borderRadius: `${borderRadius}px` }} onClick={handleLogout}>
                          <ListItemIcon>
                            <IconLogout stroke={1.5} size="20px" />
                          </ListItemIcon>
                          <ListItemText primary={<Typography variant="body2">Salir</Typography>} />
                        </ListItemButton>
                      </List>
                    </Box>
                  </MainCard>
                )}
              </Paper>
            </Transitions>
          </ClickAwayListener>
        )}
      </Popper>
    </>
  );
}