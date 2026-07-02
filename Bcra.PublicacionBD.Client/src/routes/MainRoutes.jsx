import { lazy } from 'react';

// project imports
import MainLayout from 'layout/MainLayout';
import Loadable from 'ui-component/Loadable';

const HomeDefault = Loadable(lazy(() => import('views/home/Default')));

// dashboard routing
const DashboardDefault = Loadable(lazy(() => import('views/dashboard/Default')));

// utilities routing
const UtilsTypography = Loadable(lazy(() => import('views/utilities/Typography')));
const UtilsColor = Loadable(lazy(() => import('views/utilities/Color')));
const UtilsShadow = Loadable(lazy(() => import('views/utilities/Shadow')));

// sample page routing
const SamplePage = Loadable(lazy(() => import('views/sample-page')));

// config viewer (temporary)
const ConfigViewer = Loadable(lazy(() => import('views/config-viewer')));

//componentes
//const UtilsTypography = Loadable(lazy(() => import('views/components/Typography')));
//const UtilsColor = Loadable(lazy(() => import('views/components/Color')));
//const UtilsShadow = Loadable(lazy(() => import('views/components/Shadow')));
const UtilsMaterialIcons = Loadable(lazy(() => import('views/components/MaterialIcons')));
const UtilsTablerIcons = Loadable(lazy(() => import('views/components/TablerIcons')));
const DialogComponent = Loadable(lazy(() => import('views/components/DialogComponent.jsx')));
const LoadingComponent = Loadable(lazy(() => import('views/components/LoadingComponent')));
const SnackbarComponent = Loadable(lazy(() => import('views/components/SnackbarComponent')));
const AppLauncherComponent = Loadable(lazy(() => import('views/components/AppLuncher.jsx')));

const LoginARCAComponent = Loadable(lazy(() => import('views/components/LoginARCA.jsx')));

const GridKendoComponent = Loadable(lazy(() => import('views/components/GridKendo.jsx')));
const FilterBarComponent = Loadable(lazy(() => import('views/components/FilterBar')));
//const ControlesMaterialUIComponent = Loadable(lazy(() => import('views/components/ControlesMaterialUI.jsx')));

//Implementado
const BandejaOficiosPages = Loadable(lazy(() => import('views/components/implementado/bandejaOficios')));
const TemaPage = Loadable(lazy(() => import('views/components/configuracion/temas/TemasPage.jsx')));
const TipoArticuloPage = Loadable(lazy(() => import('views/components/configuracion/tipoArticulos/TipoArticuloPage.jsx')));
const TipoPublicacionPage = Loadable(lazy(() => import('views/components/configuracion/tipoPublicaciones/TipoPublicacionPage.jsx')));
const AfiliacionPage = Loadable(lazy(() => import('views/components/configuracion/afiliaciones/AfiliacionPage.jsx')));
const AutorPage = Loadable(lazy(() => import('views/components/configuracion/autores/AutorPage.jsx')));
const SeccionPage = Loadable(lazy(() => import('views/components/configuracion/secciones/SeccionPage.jsx')));
const PublicacionPage = Loadable(lazy(() => import('views/components/configuracion/publicaciones/PublicacionPage.jsx')));
const VinculoPage = Loadable(lazy(() => import('views/components/configuracion/vinculos/VinculoPage.jsx')));
// ✅ CORRECTO

const ControlesMaterialUI = Loadable(lazy(() => import('views/components/ControlesMaterialUI.jsx')));

const ReadmePage = Loadable(lazy(() => import('views/documentation')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      path: '/',
      element: <HomeDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
 
    {
      path: 'typography',
      element: <UtilsTypography />
    },
    {
      path: 'color',
      element: <UtilsColor />
    },
    {
      path: 'shadow',
      element: <UtilsShadow />
    },
    {
      path: '/sample-page',
      element: <SamplePage />
    },
    {
      path: '/config',
      element: <ConfigViewer />
    },
    //implementado
    {
      path: '/bandejaOficios/',
      element: <BandejaOficiosPages />, // Componente principal con Outlet
      children: [
        {
          path: 'ingreso',
          element: <BandejaOficiosPages /> // Inicializa el tab "Entrada"
        },
        
        {
          path: 'asignados',
          element: <BandejaOficiosPages /> // Inicializa el tab "Asignado"
        },
        {
          path: 'cerrados',
          element: <BandejaOficiosPages /> // Inicializa el tab "Cerrados"
        },
        {
          path: 'expedientes',
          element: <BandejaOficiosPages /> // Inicializa el tab "Expedientes"
        }
      ]
    },
    {
      path: 'configuracion',
      children: [
        {
          path: 'temas',
          element: <TemaPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'tipoArticulos',
          element: <TipoArticuloPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'tipoPublicacion',
          element: <TipoPublicacionPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'afiliaciones',
          element: <AfiliacionPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'autores',
          element: <AutorPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'secciones',
          element: <SeccionPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'vinculos',
          element: <VinculoPage /> // Inicializa el tab "Entrada"
        },
        {
          path: 'publicaciones',
          element: <PublicacionPage /> // Inicializa el tab "Entrada"
        }
      ]
    },
    //readme
    {
      path: '/documentation/',
      children: [
        {
          path: '/documentation/',
          element: <ReadmePage />
        }
      ]
    },
    //componenetes
    {
      path: 'components',
      children: [
        {
          path: 'util-typography',
          element: <UtilsTypography />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'util-color',
          element: <UtilsColor />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'util-shadow',
          element: <UtilsShadow />
        }
      ]
    },
    {
      path: 'icons',
      children: [
        {
          path: 'tabler-icons',
          element: <UtilsTablerIcons />
        }
      ]
    },
    {
      path: 'icons',
      children: [
        {
          path: 'material-icons',
          element: <UtilsMaterialIcons />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'Dialog',
          element: <DialogComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'Loading',
          element: <LoadingComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'SnackBar',
          element: <SnackbarComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'AppLauncher',
          element: <AppLauncherComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'LoginARCA',
          element: <LoginARCAComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'GridKendo',
          element: <GridKendoComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'FilterBar',
          element: <FilterBarComponent />
        }
      ]
    },
    {
      path: 'components',
      children: [
        {
          path: 'ControlesMaterialUI',
          element: <ControlesMaterialUI />
        }
      ]
    }
  ]
};

export default MainRoutes;
