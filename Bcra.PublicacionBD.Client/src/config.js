export const HOME_PATH = '/';
export const DEFAULT_THEME_MODE = 'light';

export const CSS_VAR_PREFIX = '';

// ==============================|| THEME CONFIG ||============================== //

export const MenuOrientation = {
  VERTICAL: 'vertical',
  HORIZONTAL: 'horizontal'
};

export const ThemeMode = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system'
};

const config = {
  menuOrientation: MenuOrientation.VERTICAL,
  miniDrawer: true,
  fontFamily: `'Roboto', sans-serif`,
  borderRadius: 8,
  //outlinedFilled: true,
  mode: ThemeMode.LIGHT,
  //presetColor: 'default',
  i18n: 'es', // 'en' | 'es' Falta implentar
  basename: import.meta.env.VITE_APP_BASE_NAME || '/' // usado por HashRouter
  //container: true
};

export default config;
