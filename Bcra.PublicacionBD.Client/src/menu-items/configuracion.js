// assets
import { IconBook2,IconHierarchy2,IconNews,IconHash,IconColumns,IconFileText,IconBuildingCommunity,IconUsers,IconLayoutGrid,IconCategory,IconPalette } from '@tabler/icons-react';

import ArchiveIcon from '@mui/icons-material/Archive';
import InboxIcon from '@mui/icons-material/Inbox';
import AllInboxIcon from '@mui/icons-material/AllInbox';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import ForkRightIcon from '@mui/icons-material/ForkRight';
import Topic from '@mui/icons-material/Topic';
import AutoStories from '@mui/icons-material/AutoStories';
import LibraryBooks from '@mui/icons-material/LibraryBooks';

// constant
const icons = {
  IconBook2,
  ArchiveIcon,
  InboxIcon,
  AllInboxIcon,
  WorkOutlineIcon,
  AssignmentIndIcon,
  ForkRightIcon,
  IconFileText,
  IconBuildingCommunity,
  IconUsers,
  IconLayoutGrid,
  IconCategory,
  IconNews,
  IconColumns,
  IconHash,
  Topic,
  AutoStories,
  IconHierarchy2
  
  
};

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const configuracion = {
  id: 'configuracion',
  title: 'Administración',
  caption: '',
  type: 'group',
  children: [
    {
      id: 'tema',
      title: 'Temas',
      type: 'item',
      url: '/configuracion/temas', 
      icon: icons.IconHierarchy2,
      breadcrumbs: true
    },
    {
      id: 'Tipo articulo',
      title: 'Tipo de artículos',
      type: 'item',
      url: '/configuracion/tipoArticulos', 
      icon: icons.IconFileText,
      breadcrumbs: true
    },
    {
      id: 'Tipo publicacion',
      title: 'Tipo de publicación',
      type: 'item',
      url: '/configuracion/TipoPublicacion', 
      icon: icons.IconNews,
      breadcrumbs: true
    },
    {
      id: 'afiliacion',
      title: 'Afiliaciones',
      type: 'item',
      url: '/configuracion/afiliaciones', 
      icon: icons.IconBuildingCommunity,
      breadcrumbs: true
    },
    {
      id: 'autor',
      title: 'Autores',
      type: 'item',
      url: '/configuracion/autores', 
      icon: icons.IconUsers,
      breadcrumbs: true
    },
    // {
    //   id: 'seccion',
    //   title: 'Secciones',
    //   type: 'item',
    //   url: '/configuracion/secciones', 
    //   icon: icons.IconColumns,
    //   breadcrumbs: true
    // },

  
  ]
};

export default configuracion;
