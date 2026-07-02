import AssessmentIcon from '@mui/icons-material/Assessment';
import SummarizeIcon from '@mui/icons-material/Summarize';
import HistoryIcon from '@mui/icons-material/History';

// ==============================|| REPORTES MENU ITEMS ||============================== //

const reportes = {
  id: 'dashboard-group',
  title: 'Reportes',
  type: 'group',
  children: [
    {
      id: 'dashboard-collapse',
      title: 'Dashboard',
      type: 'collapse',
      breadcrumbs: false,
      icon: AssessmentIcon, // Usa el ícono directamente
      children: [
        {
          id: 'dashboard-item',
          title: 'Gráficos',
          type: 'item',
          url: '/dashboard/',
          breadcrumbs: true,
          icon: SummarizeIcon, // Usa el ícono directamente
        },
      ],
    }/*,
    {
      id: 'historicos',
      title: 'Históricos',
      type: 'item',
      url: '/historicos/',
      breadcrumbs: true,
      icon: HistoryIcon,
    },*/
  ],
};

export default reportes;