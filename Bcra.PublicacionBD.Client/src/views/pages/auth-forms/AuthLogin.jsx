import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import logoARCA from '../../../assets/images/Logo-ARCA.svg';

import { useTheme } from '@mui/material/styles';
import { Box, Button, Card, CardActionArea, CardContent, Divider, Grid, Tooltip, Typography, useMediaQuery } from '@mui/material';
import * as Yup from 'yup';
import { Formik } from 'formik';
import useScriptRef from 'hooks/useScriptRef';
import LockOutlined from '@mui/icons-material/LockOutlined';

const AuthLogin = ({ ...others }) => {
  const theme = useTheme();
  const matchDownSM = useMediaQuery(theme.breakpoints.down('md'));
  const customization = useSelector((state) => state.customization);
  const scriptedRef = useScriptRef();
  const navigate = useNavigate();

  return (
    <>
      <Grid container direction="column" justifyContent="center" spacing={2}>
        <Grid item xs={12}>
          <Box sx={{ alignItems: 'center', display: 'flex' }}>
            <Divider sx={{ flexGrow: 1 }} orientation="horizontal" />
            <Divider sx={{ flexGrow: 1 }} orientation="horizontal" />
          </Box>
        </Grid>
      </Grid>

      <Formik
        initialValues={{ email: '', password: '', submit: null }}
        validationSchema={Yup.object().shape({})}
        onSubmit={async (_, { setErrors, setStatus, setSubmitting }) => {
          try {
            const arcaUrl = import.meta.env.VITE_APP_ARCA_LOGIN_URL || 'https://auth.afip.gob.ar/contribuyente_/login.xhtml';

            // Redirigir directamente a ARCA
            window.location.href = arcaUrl;
          } catch (err) {
            if (scriptedRef.current) {
              setStatus({ success: false });
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }
        }}
      >
        {({ handleSubmit, isSubmitting }) => (
          <form noValidate onSubmit={handleSubmit} {...others}>
            {/* Encabezado pequeño y prolijo */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, mb: 2 }}>
              <Box
                sx={{
                  bgcolor: theme.palette.secondary.light,
                  borderRadius: '50%',
                  width: 56,
                  height: 56,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <LockOutlined sx={{ fontSize: 28, color: theme.palette.secondary.dark }} />
              </Box>
            </Box>
            {/* Instrucción clara */}
            <Typography
              variant="body1"
              align="center"
              sx={{
                fontWeight: 500,
                color: theme.palette.secondary.light,
                mb: 3
              }}
            >
              Para ingresar al sistema es necesario autenticarse mediante ARCA.
            </Typography>

            {/* CONTENEDOR: limita ancho del contenido para que nada se desborde */}
            <Box sx={{ maxWidth: 420, mx: 'auto' }}>
              {/* CTA principal: tarjeta clickeable ARCA */}
              <Card
                elevation={6}
                sx={{
                  borderRadius: 2,
                  overflow: 'hidden',
                  mb: 2,
                  bgcolor: '#242C4F',
                  border: `1px solid ${theme.palette.divider}`
                }}
              >
                <CardActionArea
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  aria-label="Autenticar con ARCA"
                  aria-describedby="ayuda-arca"
                  title="Hacé clic para autenticarte con ARCA"
                  sx={{
                    p: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: 72,
                    cursor: 'pointer',
                    transition: 'transform 120ms ease, box-shadow 120ms ease, background-color 120ms ease',
                    '&:hover': {
                      bgcolor: '#1f2746',
                      transform: 'scale(1.01)',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
                    },
                    '&:focus-visible': {
                      outline: `3px solid ${theme.palette.primary.main}`,
                      outlineOffset: 2
                    },
                    '&:active': {
                      transform: 'scale(0.995)'
                    }
                  }}
                >
                  <img
                    src={logoARCA}
                    alt="ARCA - Agencia de Recaudación y Control Aduanero"
                    style={{
                      height: 44,
                      width: 'auto',
                      maxWidth: '100%',
                      display: 'block'
                    }}
                  />
                </CardActionArea>
              </Card>

              {/* Mensaje de ayuda */}
              <Typography variant="caption" color="text.secondary" align="center" sx={{ mt: 1.5, display: 'block' }}>
                Serás redirigido al portal de ARCA para completar la autenticación.
              </Typography>
            </Box>
          </form>
        )}
      </Formik>
    </>
  );
};

export default AuthLogin;
