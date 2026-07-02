// material-ui
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// ==============================|| FOOTER - AUTHENTICATION 2 & 3 ||============================== //

export default function AuthFooter() {
  return (
    <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
      <Typography variant="subtitle2" component={Link} href="https://www.bcra.gob.ar/" target="_blank" underline="hover">
        https://www.bcra.gob.ar/
      </Typography>
      <Typography variant="subtitle2" component={Link} href="https://www.bcra.gob.ar/" target="_blank" underline="hover">
        &copy; https://www.bcra.gob.ar/
      </Typography>
    </Stack>
  );
}
