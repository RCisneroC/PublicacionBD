import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';
import { useTheme } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';

import { initKendoLocalization } from '../../../../utils/kendoLocalization';
import '@progress/kendo-theme-material/dist/all.scss';
import '../../../../themes/kendo/style.scss';
// Se inicializa la localización de Kendo UI una sola vez cuando este módulo se carga.
initKendoLocalization();

// 1. IMPORTANTE: Definir los lazy fuera para que la referencia sea estable
const GridGeneral = lazy(() => import('./grids/GridGeneral'));
const GridAsignado = lazy(() => import('./grids/GridAsignado'));
const GridArchivado = lazy(() => import('./grids/GridArchivado'));
const GridExpediente = lazy(() => import('./grids/GridExpediente'));

// 2. Mapa de componentes para acceso rápido
const componentsMap = {
  0: GridGeneral,
  1: GridAsignado,
  2: GridArchivado,
  3: GridExpediente
};

const BandejaOficiosPages = () => {
  const theme = useTheme();
  const location = useLocation();
  const [value, setValue] = useState(0);

  // 3. Mantenemos tu lógica de rutas
  const getTabFromLocation = (pathname) => {
    if (pathname.includes('/ingreso')) return 0;
    if (pathname.includes('/asignados')) return 1;
    if (pathname.includes('/cerrados')) return 2;
    if (pathname.includes('/expedientes')) return 3;
    return 0;
  };

  const tabToPath = ['ingreso', 'asignados', 'cerrados', 'expedientes'];

  // Sincronizar la pestaña con la URL al cargar o cambiar de ruta
  useEffect(() => {
    const currentTab = getTabFromLocation(location.pathname);
    setValue(currentTab);
  }, [location.pathname]);

  const handleChange = (event, newValue) => {
    // Actualizamos la URL (el useEffect de arriba se encargará de setValue)
    const path = `#/bandejaOficios/${tabToPath[newValue]}`;
    window.location.hash = path;
  };

  // 4. Seleccionamos el componente basado en el estado
  const ComponentToLoad = componentsMap[value];

  return (
    <MainCard title="Bandejas">
      <Tabs
        value={value}
        onChange={handleChange}
        sx={{
          border: 'none',
          '& .MuiTab-root': {
            borderRadius: '8px',
            minHeight: '26px',
            borderRight: '1px solid rgba(0, 0, 0, 0.12);',
            '&:last-child': {
              borderRight: 'none'
            }
          },
          '& .Mui-selected': {
            color: theme.palette.secondary.dark
          },
          '& .MuiTabs-indicator': {
            backgroundColor: theme.palette.secondary.dark
          }
        }}
      >
        <Tab label="Ingresos" />
        <Tab label="Asignados" />
        <Tab label="Cerrados" />
        <Tab label="Expedientes" />
      </Tabs>

      <Box sx={{ height: '100%', width: '100%', mt: 2 }}>
        {/* Solo mostrará "Cargando..." la primera vez que se descargue el JS del Grid */}
        <Suspense fallback={<div>Cargando ...</div>}>{ComponentToLoad && <ComponentToLoad />}</Suspense>
      </Box>
    </MainCard>
  );
};

export default BandejaOficiosPages;
