// material-ui
import { useTheme } from '@mui/material/styles';

// project imports
import logoDark from 'assets/images/Logo-BCRA_Letras.svg';
import logo from 'assets/images/Logo-BCRA.svg';

// ==============================|| LOGO SVG ||============================== //

export default function Logo() {
  const theme = useTheme();
  const colorScheme = theme.palette.mode;

  return <img src={colorScheme === 'dark' ? logoDark : logo} alt="BCRA" width="190" />;
}
