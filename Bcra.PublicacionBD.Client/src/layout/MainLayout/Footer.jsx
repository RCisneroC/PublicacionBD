import { Link as RouterLink } from 'react-router-dom';

// material-ui
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function Footer() {
  return (
    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', pt: 3, mt: 'auto' }}>
      <Typography variant="caption">
        Copyright 2006-2025 ©{' '}
        <Typography component={Link} href="https://www.bcra.gob.ar/" underline="hover" target="_blank" sx={{ color: 'secondary.main' }}>
          | Banco Central de la República Argentina | Todos los derechos reservados
        </Typography>
      </Typography>
      <Stack direction="row" sx={{ gap: 1.5, alignItems: 'center', justifyContent: 'space-between' }}>
        <Link component={RouterLink} to="https://www.bcra.gob.ar/" underline="hover" target="_blank" variant="caption" color="text.primary">
          BCRA
        </Link>
        <Link component={RouterLink} to="https://www.bcra.gob.ar/" underline="hover" target="_blank" variant="caption" color="text.primary">
          BCRA
        </Link>
      </Stack>
    </Stack>
  );
}
