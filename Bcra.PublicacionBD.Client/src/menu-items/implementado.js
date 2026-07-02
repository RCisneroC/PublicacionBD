// assets
import { IconBook2 } from '@tabler/icons-react';

import ArchiveIcon from '@mui/icons-material/Archive';
import InboxIcon from '@mui/icons-material/Inbox';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import ForkRightIcon from '@mui/icons-material/ForkRight';
// constant
const icons = {
  IconBook2,
  ArchiveIcon,
  InboxIcon,
  AllInboxIcon,
  WorkOutlineIcon,
  AssignmentIndIcon,
  ForkRightIcon
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const implementado = {
  id: 'implementado',
  title: 'Ejemplo',
  caption: '',
  type: 'group',
  children: [
    {
      id: 'ingreso',
      title: 'Ingresos',
      type: 'item',
      url: '/bandejaOficios/ingreso', // Ruta correcta para "Ingreso"
      icon: icons.InboxIcon,
      breadcrumbs: false
    },
    {
      id: 'asignado',
      title: 'Asignados',
      type: 'item',
      url: '/bandejaOficios/asignados', // Ruta correcta para "Asignado"
      icon: icons.AssignmentIndIcon,
      breadcrumbs: false
    },

    {
      id: 'cerrados',
      title: 'Cerrados',
      type: 'item',
      url: '/bandejaOficios/cerrados', // Ruta correcta para "Cerrados"
      icon: icons.ArchiveIcon,
      breadcrumbs: false
    },

    {
      id: 'expediente',
      title: 'Expedientes',
      type: 'item',
      url: '/bandejaOficios/expedientes', // Ruta correcta para "Expedientes"
      icon: icons.WorkOutlineIcon,
      breadcrumbs: false
    }
  ]
};

export default implementado;
