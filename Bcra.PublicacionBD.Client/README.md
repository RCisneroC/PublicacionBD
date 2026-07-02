## Template Frontend BCRA (Vite + React + MUI)

<p align="center">
  <img src="https://raw.githubusercontent.com/PhantomScript/asset-container/b26b0ebaaa13bec7fac796ee0b8296676df6ee0b/developer-portfolio/website.svg" alt="Template Base" width="450px" />
</p>

Proyecto base del BCRA con Vite + React + MUI. Prioriza seguridad (OWASP), accesibilidad (WCAG AA), mantenibilidad y configuración por entornos.

**Tecnologías**: React + Vite, MUI, Redux Toolkit, KendoReact, Axios, React Router.

**Estándares BCRA**

- Cumplimiento OWASP y buenas prácticas.
- Variables de entorno con prefijo `VITE_`.
- UI sobria, accesible, sin animaciones innecesarias.

---

## Índice

- Visión General
- Estructura de Carpetas
- API y Cliente HTTP
- Entornos y Variables (.env)
- Scripts de Desarrollo y Build
- Vite y HMR (Fast Refresh)
- Service Worker
- Theming y MUI
- Seguridad y Accesibilidad
- Manejo de Errores
- Internacionalización (Kendo/MUI)
- Uso / Ejemplos rápidos
- Página (Ejemplos visuales)
- Assets (Imágenes, Íconos, Fuentes)
- SEO y Meta Tags
- Configuración del Template (Vite)
- Puesta en Marcha Rápida
- Notas de Licenciamiento
- Contribución

---

## Visión General

- Bundler: Vite (HMR, builds rápidas, `import.meta.env`).
- UI: Material UI con tema institucional centralizado en `themes/`.
- Estado global: Redux Toolkit (`store/`) con slices de `loading` y `customization`.
- Configuración por entorno: variables con prefijo `VITE_` para cada modo.

---

## Estructura de Carpetas

```
src/
  api/                 # llamadas HTTP, clientes y endpoints
  assets/              # imágenes, scss, fuentes
  contexts/            # contextos (Snackbar, etc.)
  hooks/               # hooks reutilizables
  layout/              # layout principal y helpers
  menu-items/          # definición del menú
  models/              # tipos/modelos (si aplica)
  routes/              # configuración de rutas
  store/               # Redux Toolkit slices y persistencia
  themes/              # ThemeCustomization y paletas MUI
  ui-component/        # componentes UI comunes (MainCard, etc.)
  utils/               # utilidades (error handling, storage)
  views/               # páginas/feature modules
  App.jsx
  config.js            # configuración por defecto (customization)
  index.jsx            # entrypoint de la app
  serviceWorker.jsx    # registro SW (solo prod)
  vite-env.d.js
```

Puntos clave:

- Separación estricta entre UI y lógica de negocio.
- `routes/` define objetos de rutas, no componentes.
- `themes/` centraliza el tema institucional (colores, tipografías, bordes).
- `store/` expone `loadingSlice` y `customizationSlice`.

---

## API y Cliente HTTP

- Cliente central: `apiClient` (Axios) con `baseURL` desde `VITE_APP_URI_API`.
- Auth: inyecta `Authorization: Bearer <token>` desde `sessionStorage`.
- Errores: usar utilidades (`handleApiResponse`, `handleApiError`).

Ejemplo:

```javascript
import apiClient from '@/api/apiClient';
import { handleApiResponse } from '@/utils/handleApiResponse';
export const getExpedientes = async () => {
  const response = await apiClient.get('Expedientes');
  return handleApiResponse(response);
};
```

Referencia Backend:

- Repositorio Backend (Template Base): https://prodtfs.bcra.net/DefaultCollection/AR_ArquitecturaBCRA/_versionControl?path=%24%2FAR_ArquitecturaBCRA%2FBCRA.TemplateBase%2FBCRA.TemplateBackend

---

## Entornos y Variables (.env)

- Vite expone solo variables que comienzan con `VITE_`.
- Archivos soportados: `.env`, `.env.local`, `.env.development`, `.env.homologation`, `.env.production`.

Variables comunes:

- `VITE_APP_BASE_NAME`: base pública (ej.: `/oficios/`).
- `VITE_APP_URI_API`: URL del backend.
- `VITE_APP_NOMBRESISTEMA`: nombre visible.
- `VITE_APP_NODE_ENV`: `development` | `homologation` | `production` | `localhost`.

Ejemplo (`.env.development`):

```env
VITE_APP_BASE_NAME=/
VITE_APP_URI_API=https://api.midominio/bcra
VITE_APP_NOMBRESISTEMA=Template BCRA
VITE_APP_NODE_ENV=development
```

---

## Scripts de Desarrollo y Build

- Instalar: `npm install`
- Desarrollo: `npm run start` (abre `http://localhost:3000`)
- Homologación: `npm run start:homologation`
- Build desarrollo: `npm run build:development`
- Build homologación: `npm run build:homologation`
- Build producción: `npm run build`
- Preview producción: `npm run preview`
- Lint: `npm run lint` / `npm run lint:fix`

Nota: si npm bloquea por peer deps (Kendo), usar `.npmrc` con `legacy-peer-deps=true` o `--legacy-peer-deps` al instalar.

Salida de build (dist):

- La carpeta `dist/` contiene los artefactos minificados listos para publicar.
- Incluye los archivos estáticos de `public/` y el bundle generado desde `src/`.
- Desplegar el contenido de `dist/` en el servidor (IIS/NGINX), respetando `VITE_APP_BASE_NAME` si la app corre bajo subruta.

---

## Versionado Automático

- Script: `scripts/generateVersion.js` crea/actualiza `public/version.json` con `version`, `buildTime` y `buildNumber`.
- Integración: se ejecuta como `prebuild` en los builds de `development` y `homologation`.
- Producción: ejecutar `prebuild` antes de `build` si se requiere `version.json`.

Ejemplo de lectura en cliente:

```javascript
// Obtener versión desde public/version.json
fetch('/version.json')
  .then((r) => r.json())
  .then((v) => console.log('Versión:', v.version, 'Build:', v.buildNumber));
```

---

## Vite y HMR (Fast Refresh)

- Componentes en PascalCase (`HomeDefault`).
- Evitar tratar objetos (rutas) como componentes; usar export nombrado.
- En Windows, si el watcher no detecta cambios, habilitar `server.watch.usePolling`.

---

## Service Worker

- Se registra solo en producción (`src/serviceWorker.jsx`).
- En desarrollo, limpiar SW residual desde DevTools si corresponde.

---

## Theming y MUI

- `ThemeCustomization` en `src/themes` inicializa tema institucional.
- Ajustes en `themes/` (colores, tipografías, espaciado, overrides).
- Componentes comunes en `src/ui-component`.

### Theming: Colores, Tipografía y Overrides

Paleta institucional (valores base):

| Paleta    | Light                                                                                                                                                                       | 200                                                                                                                                                                         | Main                                                                                                                                                                        | Dark                                                                                                                                                                        | 800                                                                                                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Primary   | <span style="display:inline-block;width:14px;height:14px;background:#d5dbeb;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#d5dbeb | <span style="display:inline-block;width:14px;height:14px;background:#425094;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#425094 | <span style="display:inline-block;width:14px;height:14px;background:#003a70;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#003a70 | <span style="display:inline-block;width:14px;height:14px;background:#344968;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#344968 | <span style="display:inline-block;width:14px;height:14px;background:#0a0a51;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#0a0a51 |
| Secondary | <span style="display:inline-block;width:14px;height:14px;background:#f9c5dc;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#f9c5dc | <span style="display:inline-block;width:14px;height:14px;background:#f18bba;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#f18bba | <span style="display:inline-block;width:14px;height:14px;background:#e31775;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#e31775 | <span style="display:inline-block;width:14px;height:14px;background:#b6125e;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#b6125e | <span style="display:inline-block;width:14px;height:14px;background:#880e46;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#880e46 |

Estados y auxiliares:

| Estado  | Light                                                                                                                                                                       | 200                                                                                                                                                                         | Main                                                                                                                                                                        | Dark                                                                                                                                                                        |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Success | <span style="display:inline-block;width:14px;height:14px;background:#b9f6ca;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#b9f6ca | <span style="display:inline-block;width:14px;height:14px;background:#69f0ae;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#69f0ae | <span style="display:inline-block;width:14px;height:14px;background:#00e676;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#00e676 | <span style="display:inline-block;width:14px;height:14px;background:#00c853;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#00c853 |
| Error   | <span style="display:inline-block;width:14px;height:14px;background:#ef9a9a;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#ef9a9a | —                                                                                                                                                                           | <span style="display:inline-block;width:14px;height:14px;background:#f44336;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#f44336 | <span style="display:inline-block;width:14px;height:14px;background:#c62828;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#c62828 |
| Warning | <span style="display:inline-block;width:14px;height:14px;background:#fff8e1;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#fff8e1 | —                                                                                                                                                                           | <span style="display:inline-block;width:14px;height:14px;background:#ffe57f;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#ffe57f | <span style="display:inline-block;width:14px;height:14px;background:#ffc107;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#ffc107 |
| Orange  | <span style="display:inline-block;width:14px;height:14px;background:#fbe9e7;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#fbe9e7 | —                                                                                                                                                                           | <span style="display:inline-block;width:14px;height:14px;background:#ffab91;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#ffab91 | <span style="display:inline-block;width:14px;height:14px;background:#d84315;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#d84315 |

Grises y texto:

| Grey | 50                                                                                                                                                                          | 100                                                                                                                                                                         | 200                                                                                                                                                                         | 300                                                                                                                                                                         | 500                                                                                                                                                                         | 600                                                                                                                                                                         | 700                                                                                                                                                                         | 900                                                                                                                                                                         |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hex  | <span style="display:inline-block;width:14px;height:14px;background:#f8fafc;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#f8fafc | <span style="display:inline-block;width:14px;height:14px;background:#eef2f6;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#eef2f6 | <span style="display:inline-block;width:14px;height:14px;background:#e3e8ef;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#e3e8ef | <span style="display:inline-block;width:14px;height:14px;background:#cdd5df;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#cdd5df | <span style="display:inline-block;width:14px;height:14px;background:#697586;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#697586 | <span style="display:inline-block;width:14px;height:14px;background:#4b5565;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#4b5565 | <span style="display:inline-block;width:14px;height:14px;background:#364152;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#364152 | <span style="display:inline-block;width:14px;height:14px;background:#121926;border:1px solid #ccc;border-radius:2px;vertical-align:middle;margin-right:6px;"></span>#121926 |

- `text.primary`: #364152 · `text.secondary`: #697586 · `heading`: #121926 · `divider`: #e3e8ef · `paper`: #ffffff.
- Overrides de componentes en `src/themes/overrides/` y tipografías en `src/themes/typography.jsx`.
- Fuente por defecto configurable en `src/config.js` (`fontFamily`).

---

## Seguridad y Accesibilidad

- Validar y sanitizar entradas/salidas.
- Prevenir XSS, CSRF e inyección.
- UI accesible, cumplir WCAG AA.

---

## Manejo de Errores

- `handleApiError` centraliza notificaciones y navegación segura.
- `LoadingBackdrop` coordinado por `loadingSlice`.

### Manejo de Errores en APIs (patrón recomendado)

Utilizamos un patrón uniforme para todas las llamadas HTTP (Axios) desde las vistas:

1. La vista dispara la operación y activa `loading` al inicio.
2. La vista usa `.then/.catch/.finally` (o `try/catch/finally`) para cerrar `loading` siempre en `finally`.
3. En el `catch`, invoca `handleApiError(error, showSnackbar, navigate, defaultMessage)` para mostrar un mensaje consistente y, si aplica, navegar.
4. Los servicios devuelven datos ya normalizados con `handleApiResponse(response)` o relanzan el error para que sea capturado en la vista.

Firma de `handleApiError`:

```js
handleApiError(error, showSnackbar, navigate, defaultMessage?)
// error: objeto Error/axios
// showSnackbar: función (severity, message)
// navigate: función de React Router (useNavigate)
// defaultMessage: string opcional (mensaje por defecto)
```

Comportamiento por estado HTTP:

- 401: sesión expirada → muestra mensaje. (Opcional: `navigate('/login?error=401')`)
- 403: sin permisos → muestra mensaje. (Opcional: `navigate('/login?error=403')`)
- 5xx: error de servidor → mensaje genérico.
- 4xx: mensaje de la API (`data.message` o `data.errorMessages[]`) o `defaultMessage`.
- Sin `error.response`: error de red → “No se pudo conectar…”.

Ejemplo (vista con `.then/.catch/.finally`):

```jsx
import { useDispatch } from 'react-redux';
import { setLoading } from 'store/loadingSlice';
import { handleApiError } from '@/utils/handleApiError';
import { getExpedientes } from '@/api/expediente.api';

export default function MiVista() {
  const dispatch = useDispatch();
  const showSnackbar = (severity, message) => snackbarRef.current?.showSnackbar(severity, message);

  const cargar = () => {
    dispatch(setLoading(true));
    getExpedientes()
      .then((data) => setData(data))
      .catch((error) => {
        handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  };
}
```

Ejemplo equivalente (async/await):

```jsx
const cargar = async () => {
  dispatch(setLoading(true));
  try {
    const data = await getExpedientes();
    setData(data);
  } catch (error) {
    handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
  } finally {
    dispatch(setLoading(false));
  }
};
```

Buenas prácticas:

- Cerrar `loading` en `finally` siempre.
- No exponer detalles sensibles de la respuesta en mensajes al usuario.
- Loguear el error técnico con `console.error` para diagnóstico.
- Dejar que los servicios lancen el error sin atraparlo en ellos, salvo para enriquecer mensaje (usar `throw new Error(...)`).
- Usar `handleApiResponse(response)` en servicios para estandarizar la estructura devuelta.

Ejemplo real en `GridGeneral`:

```jsx
GetOficioGeneral(...)
  .then((apiData) => setData(apiData))
  .catch((error) => {
    handleApiError(
      error,
      (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
      () => {},
      'Problemas para conectar con el servidor, intente más tarde.'
    );
  })
  .finally(() => dispatch(setLoading(false)));
```

## Snackbar / Mensajería

Mensajería de usuario con `Snackbar` + `Alert` (MUI). Evitar exponer datos sensibles; usar mensajes claros y breves.

```jsx
import { useState } from 'react';
import { Snackbar, Alert, Button } from '@mui/material';

export default function NotificacionDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Probar aviso
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setOpen(false)} severity="success" variant="filled">
          Operación exitosa
        </Alert>
      </Snackbar>
    </>
  );
}
```

Buenas prácticas:

- Centralizar apertura/cierre vía contexto o Redux si la app lo requiere.
- Definir severidades estándar (success, info, warning, error) y tiempos de auto-cierre.
- Garantizar accesibilidad (texto claro, contraste adecuado, foco no intrusivo).

## Internacionalización (Kendo/MUI)

Objetivo: que los componentes muestren y editen en español (es-ES) de forma consistente.

- Kendo React (Grid, DatePicker, Inputs):
  - Requiere cargar datasets CLDR para patrones de fechas/números y proveer providers.
  - `IntlProvider`: aplica `locale` y reglas de formato a componentes Kendo.
  - `LocalizationProvider`: aplica textos/etiquetas traducidos (botones, placeholders).
  - Alcance: solo afecta componentes Kendo dentro del árbol envuelto por los providers.

- MUI:
  - `TextField` con `type="date"` usa el idioma del navegador (no depende de Kendo).
  - Si se usan pickers de MUI X, envolver con su propio `LocalizationProvider` (MUI) + adapter/locale correspondiente.

Ejemplo mínimo (Kendo en es-ES):

```jsx
import { useEffect, useRef } from 'react';
import { IntlProvider, LocalizationProvider, load, loadMessages } from '@progress/kendo-react-intl';
// CLDR necesarios para es-ES
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import numberingSystems from 'cldr-core/supplemental/numberingSystems.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import timeData from 'cldr-core/supplemental/timeData.json';
import caGregorian from 'cldr-dates-full/main/es/ca-gregorian.json';
import dateFields from 'cldr-dates-full/main/es/dateFields.json';
import timeZoneNames from 'cldr-dates-full/main/es/timeZoneNames.json';
import numbers from 'cldr-numbers-full/main/es/numbers.json';
import esMessages from '@/utils/globalization/es.json';

function KendoSection({ children }) {
  const initialized = useRef(false);
  useEffect(() => {
    if (!initialized.current) {
      load(likelySubtags, numberingSystems, currencyData, weekData, timeData, caGregorian, dateFields, timeZoneNames, numbers);
      loadMessages(esMessages, 'es-ES');
      initialized.current = true;
    }
  }, []);
  return (
    <IntlProvider locale="es-ES">
      <LocalizationProvider language="es-ES">{children}</LocalizationProvider>
    </IntlProvider>
  );
}

// Uso:
// <KendoSection>
//   <Grid ... />
// </KendoSection>
```

Notas:

- Mantener estos providers de forma local alrededor de la grilla u otras vistas Kendo evita impactar el resto de la app.
- Para mostrar fechas sin depender de patrones CLDR, puede usarse un cell custom: `new Date(v).toLocaleDateString('es-ES')`.

## Uso / Ejemplos rápidos

Kendo Grid básico con paginación y ordenamiento:

```jsx
import { useState } from 'react';
import { Grid, GridColumn } from '@progress/kendo-react-grid';

const data = [
  { id: 1, nombre: 'Ejemplo', fecha: new Date() },
  { id: 2, nombre: 'Prueba', fecha: new Date() }
];

export default function GridDemo() {
  const [page, setPage] = useState({ skip: 0, take: 10 });
  const pageData = data.slice(page.skip, page.skip + page.take);
  return (
    <Grid data={pageData} pageable sortable skip={page.skip} take={page.take} onPageChange={(e) => setPage(e.page)}>
      <GridColumn field="id" title="ID" width="90px" />
      <GridColumn field="nombre" title="Nombre" />
      <GridColumn field="fecha" title="Fecha" format="{0:dd/MM/yyyy}" />
    </Grid>
  );
}
```

Botón MUI con ícono Tabler:

```jsx
import { Button } from '@mui/material';
import { IconPlus } from '@tabler/icons-react';

export function BotonNuevo() {
  return (
    <Button variant="contained" color="primary" startIcon={<IconPlus size={18} />}>
      Nuevo
    </Button>
  );
}
```

---

## Página (Ejemplos visuales)

### Landing

<p align="center">
<img src="https://prodtfs.bcra.net/DefaultCollection/0af8d4e5-cce7-4f4d-ae93-f1312391e447/_api/_versioncontrol/itemContent?repositoryId=250c0006-a117-436c-aaa2-d4757de96c8b&path=%2Fassets%2Fsite.png&version=GBmaster&contentOnly=true&__v=5" alt="Landing" width="950px"/>
</p>

### Dashboard

<p align="center">
<img src="https://prodtfs.bcra.net/DefaultCollection/0af8d4e5-cce7-4f4d-ae93-f1312391e447/_api/_versioncontrol/itemContent?repositoryId=250c0006-a117-436c-aaa2-d4757de96c8b&path=%2Fassets%2Fdashboard.png&version=GBmaster&contentOnly=true&__v=5" alt="Dashboard" width="950px"/>
</p>

### Componentes Base

<p align="center">
<img src="https://prodtfs.bcra.net/DefaultCollection/0af8d4e5-cce7-4f4d-ae93-f1312391e447/_api/_versioncontrol/itemContent?repositoryId=250c0006-a117-436c-aaa2-d4757de96c8b&path=%2Fassets%2Fcomponentes.png&version=GBmaster&contentOnly=true&__v=5" alt="Componentes Base" width="950px"/>
</p>

Nota: requiere acceso a la red interna del BCRA.

---

## Assets (Imágenes, Íconos, Fuentes)

- Imágenes locales: `src/assets/images` (subcarpetas `auth/`, `users/`, `loading/`, `icons/`).
- Logos disponibles: `Logo-BCRA.svg`, `Logo-BCRA_Letras.svg`, `Logo-ARCA.svg`, `Sello-BCRA.svg`.
- Íconos: Material, Tabler y SVG internos Kendo.
- Recomendación: optimizar PNG/JPEG (>200KB) y preferir SVG.

## Fuentes e Imágenes

Recomendaciones de performance y accesibilidad:

- Fuentes: usar `@fontsource/roboto`/`inter`/`poppins` solo en pesos necesarios; preferir `woff2` y `font-display: swap`.
- Carga: evitar `@import` remotos; declarar fuentes en `themes/typography` y `src/config.js`.
- Imágenes: preferir SVG para logos/íconos; comprimir PNG/JPEG; definir `width`/`height` y `alt` descriptivo; usar `loading="lazy"` donde aplique.
- Estructura: centralizar en `src/assets/images`; no embutir binarios grandes en el bundle.

---

## SEO y Meta Tags

Agregar en `index.html` dentro de `<head>`:

```html
<!-- Básicos -->
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#003a70" />
<meta name="title" content="Template Base" />
<meta name="description" content="Aplicación institucional del BCRA (React + MUI)." />
<meta name="keywords" content="BCRA, Template, React, MUI" />
<meta name="author" content="BCRA" />

<!-- Open Graph -->
<meta property="og:site_name" content="Banco Central de la República Argentina" />
<meta property="og:title" content="Template Base" />
<meta property="og:description" content="Aplicación institucional del BCRA (React + MUI)." />
<meta property="og:type" content="website" />
<meta property="og:url" content="/" />
<meta property="og:image" content="/assets/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

<!-- (Opcional) Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Template Base" />
<meta name="twitter:description" content="Aplicación institucional del BCRA (React + MUI)." />
<meta name="twitter:image" content="/assets/og-image.png" />
```

---

## Configuración del Template (Vite)

Fragmento clave:

```ts
// vite.config.ts
import { defineConfig, loadEnv } from 'vite';
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const API_URL = `${env.VITE_APP_BASE_NAME}`;
  const isProd = mode === 'production' || mode === 'homologation';
  return {
    base: API_URL,
    server: { open: true, port: 3000, host: true },
    esbuild: isProd ? { drop: ['console', 'debugger'] } : undefined
    // resolve.alias, css.modules, plugins...
  };
});
```

Variables comunes:

- `VITE_APP_BASE_NAME`: subruta pública (ej.: `/oficios/`).
- `VITE_APP_URI_API`: URL del backend.
- `VITE_APP_NOMBRESISTEMA`: nombre visible de la app.
- `VITE_APP_NODE_ENV`: `development` | `homologation` | `production`.

## Configuración Central (`src/config.js`)

Configuración UI y comportamiento general:

```js
export const HOME_PATH = '/';
export const DEFAULT_THEME_MODE = 'light';
export const CSS_VAR_PREFIX = '';

export const MenuOrientation = { VERTICAL: 'vertical', HORIZONTAL: 'horizontal' };
export const ThemeMode = { LIGHT: 'light', DARK: 'dark', SYSTEM: 'system' };

const config = {
  menuOrientation: MenuOrientation.VERTICAL,
  miniDrawer: true,
  fontFamily: `'Roboto', sans-serif`,
  borderRadius: 8,
  mode: ThemeMode.LIGHT,
  i18n: 'es',
  basename: import.meta.env.VITE_APP_BASE_NAME || '/'
};

export default config;
```

- `basename` toma su valor de `VITE_APP_BASE_NAME`.
- `fontFamily`, `borderRadius` y `mode` definen estética base coherente con la identidad institucional.
- `i18n` preparado para internacionalización (pendiente implementación completa).

## Scripts rápidos

Comandos frecuentes:

- Desarrollo (default): `npm run start`
- Homologación: `npm run start:homologation`
- Build desarrollo: `npm run build:development`
- Build homologación: `npm run build:homologation`
- Build producción: `npm run build` · Preview: `npm run preview`

---

## Puesta en Marcha Rápida

1. Crear `.env` con variables `VITE_` (ver sección de entorno).
2. Instalar dependencias (`npm install` o `yarn`).
3. Ejecutar `start` según entorno (`start`, `start:development`, `start:homologation`).
4. Ajustar `VITE_APP_BASE_NAME` si la app corre bajo subruta.

---

## Notas de Licenciamiento

- Kendo UI requiere licencia válida. Asegure el cumplimiento corporativo.

---

## Contribución

- Usar `eslint` y `prettier` antes de enviar cambios.
- Mantener componentes reutilizables y autocontenidos.
- Evitar dependencias innecesarias.
