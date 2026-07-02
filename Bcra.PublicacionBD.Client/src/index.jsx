import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

// project imports
import App from './App';
import * as serviceWorker from './serviceWorker';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import store from 'store';
import { SnackbarProvider } from 'contexts/SnackbarContext';

// style + assets
import "assets/scss/style.scss";


// google-fonts
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/700.css';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

import config from './config';

// 1. IMPORTA REACT QUERY AQUÍ ARRIBA
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Evita que recargue la API cada vez que cambias de pestaña
      retry: 1, // Si falla la API, solo reintenta una vez
    },
  },
});



const container = document.getElementById('root');
const root = createRoot(container)



root.render(
<Provider store={store}>
    {/* 3. ENVUELVE EL RESTO DE TU APP CON EL QUERY PROVIDER */}
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <SnackbarProvider>
          <App />
        </SnackbarProvider>
      </HashRouter>
    </QueryClientProvider>
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
