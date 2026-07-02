// assets
import { IconBook2 } from '@tabler/icons-react';

import DescriptionIcon from '@mui/icons-material/Description';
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
  ForkRightIcon,
  DescriptionIcon
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const documentation = {
  id: 'documentation',
  title: 'Documentación',
  caption: '',
  type: 'group',
  children: [
    {
      id: 'readme',
      title: 'Readme',
      type: 'item',
      url: '/documentation', // Ruta correcta para "Ingreso"
      icon: icons.DescriptionIcon,
      breadcrumbs: false
    }
  ]
};

export default documentation;
