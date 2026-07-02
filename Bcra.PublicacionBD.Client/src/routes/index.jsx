// import { createBrowserRouter } from 'react-router-dom';

// // routes
// import AuthenticationRoutes from './AuthenticationRoutes';
// import MainRoutes from './MainRoutes';

// // ==============================|| ROUTING RENDER ||============================== //

// const router = createBrowserRouter([MainRoutes, AuthenticationRoutes], {
//   basename: import.meta.env.VITE_APP_BASE_NAME
// });

// export default router;

import { useRoutes } from 'react-router-dom';
import MainRoutes from './MainRoutes';
import AuthenticationRoutes from './AuthenticationRoutes';

// ==============================|| ROUTING RENDER ||============================== //

export default function ThemeRoutes() {
  return useRoutes([MainRoutes, AuthenticationRoutes]);
}
