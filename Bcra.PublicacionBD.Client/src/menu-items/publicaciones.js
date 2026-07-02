// assets
import { IconBook2 ,IconBook,IconLink} from '@tabler/icons-react';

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
  IconBook,
  IconLink
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const publicacionesMenu = {
  id: 'Publicaciones',
  title: 'Publicaciones',
  caption: '',
  type: 'group',
  children: [
    {
      id: 'Publicacion',
      title: 'Publicaciones',
      type: 'item',
      url: '/configuracion/publicaciones', 
      icon: icons.IconBook,
      breadcrumbs: true
    },
    // {
    //   id: 'vinculo',
    //   title: 'Vinculos',
    //   type: 'item',
    //   url: '/configuracion/vinculos', 
    //   icon: icons.IconLink,
    //   breadcrumbs: true
    // },


  
  ]
};

export default publicacionesMenu;
