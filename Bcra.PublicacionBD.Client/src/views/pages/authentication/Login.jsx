import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material/styles';
import { Divider, Grid, Stack, Typography, useMediaQuery } from '@mui/material';

// project imports
import AuthWrapper1 from './AuthWrapper1';
import AuthCardWrapper from './AuthCardWrapper';

import Logo from 'ui-component/Logo';
import AuthFooter from 'ui-component/cards/AuthFooter';
import AuthLogin from '../auth-forms/AuthLogin';
import { CustomSnackbar } from '../../../utils/snackcustomer';

// ================================|| AUTH3 - LOGIN ||================================ //

const Login = () => {
  const theme = useTheme();
  const matchDownSM = useMediaQuery(theme.breakpoints.down('md'));

  const snackbarRef = useRef();

  useEffect(() => {
    // Verificar si hay un error de redirección (401, 403, etc.)
    const redirectErrorCode = sessionStorage.getItem('redirectErrorCode');

    if (redirectErrorCode === '401') {
      snackbarRef.current?.showSnackbar('error', 'Su sesión ha expirado. Por favor, autentíquese nuevamente.');
      sessionStorage.removeItem('redirectErrorCode');
    } else if (redirectErrorCode === '403') {
      snackbarRef.current?.showSnackbar('warning', 'Acceso denegado. No tiene permisos para acceder a este recurso.');
      sessionStorage.removeItem('redirectErrorCode');
    }
  }, []);

  return (
    <AuthWrapper1>
      <Grid container direction="column" justifyContent="flex-end" sx={{ minHeight: '100vh' }}>
        <Grid item xs={12}>
          <Grid container justifyContent="center" alignItems="center" sx={{ minHeight: 'calc(100vh - 68px)' }}>
            <Grid item sx={{ m: { xs: 1, sm: 3 }, mb: 0 }}>
              <AuthCardWrapper>
                <Grid container spacing={2} alignItems="center" justifyContent="center">
                  <Grid item sx={{ mb: 3 }}>
                    <Link to="#">
                      <Logo />
                    </Link>
                  </Grid>
                  <Grid item xs={12}>
                    <Grid container direction={matchDownSM ? 'column-reverse' : 'row'} alignItems="center" justifyContent="center">
                      <Grid item>
                        <Stack alignItems="center" justifyContent="center" spacing={1}>
                          <Typography color={theme.palette.secondary.main} gutterBottom variant={matchDownSM ? 'h3' : 'h2'}>
                            Hola, Bienvenido
                          </Typography>
                          <Typography variant="caption" fontSize="26px" textAlign={matchDownSM ? 'center' : 'inherit'}>
                            {import.meta.env.VITE_APP_NOMBRESISTEMA || 'Nombre del Sistema'}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={12}>
                    <AuthLogin />
                  </Grid>
                  <Grid item xs={12}>
                    <Divider />
                  </Grid>
                  {/*<Grid item xs={12}>
                    <Grid item container direction="column" alignItems="center" xs={12}>
                      <Typography component={Link} to="/pages/register/register3" variant="subtitle1" sx={{ textDecoration: 'none' }}>
                        No tenes cuenta?
                      </Typography>
                    </Grid>
                  </Grid>*/}
                </Grid>
                <CustomSnackbar ref={snackbarRef} />
              </AuthCardWrapper>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} sx={{ m: 3, mt: 1 }}>
          <AuthFooter />
        </Grid>
      </Grid>
    </AuthWrapper1>
  );
};

export default Login;
