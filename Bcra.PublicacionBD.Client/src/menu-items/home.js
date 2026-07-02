// assets
import { IconBook2 } from '@tabler/icons-react';

// constant
const icons = { IconBook2 };

// ==============================|| DASHBOARD MENU ITEMS ||============================== //

const home = {
  id: 'home',
  title: 'Home',
  caption: '',
  url: '/',
  type: 'group',
  children: [
    {
      id: 'home',
      title: '',
      type: 'item',
      url: '/',
      icon: icons.IconBook2,
      breadcrumbs: false
    }
  ]
};

export default home;
