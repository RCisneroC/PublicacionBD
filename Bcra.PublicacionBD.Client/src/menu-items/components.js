// assets
import { IconTypography, IconPalette, IconShadow, IconWindmill } from '@tabler/icons-react';

import WidgetsIcon from '@mui/icons-material/Widgets';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AppsIcon from '@mui/icons-material/Apps';
import GridOnIcon from '@mui/icons-material/GridOn';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import LoginIcon from '@mui/icons-material/Login';

// constant
const icons = {
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill,
  WidgetsIcon,
  ChatBubbleOutlineIcon,
  AutorenewIcon,
  NotificationsIcon,
  AppsIcon,
  GridOnIcon,
  FilterAltIcon,
  ViewQuiltIcon,
  LoginIcon
};

// ==============================|| COMPONENTS MENU ITEMS ||============================== //

const components = {
  id: 'componentesBase',
  title: 'Componentes Base',
  type: 'group',
  children: [
    {
      id: 'components',
      title: 'Componentes',
      type: 'collapse',
      icon: icons.WidgetsIcon,
      children: [
        {
          id: 'componentsDialog',
          title: 'Dialog',
          type: 'item',
          url: '/components/Dialog',
          icon: icons.ChatBubbleOutlineIcon,
          breadcrumbs: false
        },
        {
          id: 'componentsLoading',
          title: 'Loading',
          type: 'item',
          url: '/components/Loading',
          breadcrumbs: false,
          icon: icons.AutorenewIcon
        },
        {
          id: 'componentsSnackbar',
          title: 'SnackBar',
          type: 'item',
          url: '/components/Snackbar',
          breadcrumbs: false,
          icon: icons.NotificationsIcon
        },
        {
          id: 'componentsAppLauncher',
          title: 'AppLauncher',
          type: 'item',
          url: '/components/AppLauncher',
          breadcrumbs: false,
          icon: icons.AppsIcon
        },
        {
          id: 'componentsLoginARCA',
          title: 'Login ARCA',
          type: 'item',
          url: '/components/LoginARCA',
          breadcrumbs: false,
          icon: icons.LoginIcon
        },
        {
          id: 'componentsGrid',
          title: 'Grid',
          type: 'item',
          url: '/components/GridKendo',
          breadcrumbs: false,
          icon: icons.GridOnIcon
        },
        {
          id: 'componentsFilters',
          title: 'Filtros',
          type: 'item',
          url: '/components/FilterBar',
          breadcrumbs: false,
          icon: icons.FilterAltIcon
        },
        {
          id: 'componentsControls',
          title: 'Controles Material UI',
          type: 'item',
          url: '/components/ControlesMaterialUI',
          breadcrumbs: false,
          icon: icons.ViewQuiltIcon
        }
      ]
    },
    {
      id: 'icons',
      title: 'Icons',
      type: 'collapse',
      icon: icons.IconWindmill,
      children: [
        {
          id: 'controls',
          title: 'Material UI',
          type: 'item',
          url: 'https://mui.com/material-ui/',
          breadcrumbs: false
        },
        {
          id: 'tabler-icons',
          title: 'Tabler Icons',
          type: 'item',
          url: 'https://tablericons.com/',
          breadcrumbs: false
        },
        {
          id: 'material-icons',
          title: 'Material Icons',
          type: 'item',
          external: true,
          target: '_blank',
          url: 'https://mui.com/material-ui/material-icons/',
          breadcrumbs: false
        }
      ]
    },
    {
      id: 'util-typography',
      title: 'Typography',
      type: 'item',
      url: '/components/util-typography',
      icon: icons.IconTypography,
      breadcrumbs: false
    },
    {
      id: 'util-color',
      title: 'Color',
      type: 'item',
      url: '/components/util-color',
      icon: icons.IconPalette,
      breadcrumbs: false
    },
    {
      id: 'util-shadow',
      title: 'Shadow',
      type: 'item',
      url: '/components/util-shadow',
      icon: icons.IconShadow,
      breadcrumbs: false
    }
  ]
};

export default components;
