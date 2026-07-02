import { Box, Card, CardContent, Typography, Button, Grid, TextField, MenuItem } from '@mui/material';
import useConfig from 'hooks/useConfig';
import { MenuOrientation, ThemeMode } from 'config';

// ==============================|| CONFIG VIEWER ||============================== //

export default function ConfigViewer() {
  const { state, setField, resetState } = useConfig();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h2" gutterBottom>
        Configuración del Theme
      </Typography>

      <Card>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="h4" gutterBottom>
                Configuración Actual
              </Typography>
              <pre style={{ background: '#f5f5f5', padding: '16px', borderRadius: '8px', overflow: 'auto' }}>
                {JSON.stringify(state, null, 2)}
              </pre>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Idioma (i18n)"
                value={state.i18n || 'es'}
                onChange={(e) => setField('i18n', e.target.value)}
              >
                <MenuItem value="es">Español</MenuItem>
                <MenuItem value="en">English</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Modo de Tema"
                value={state.mode || ThemeMode.LIGHT}
                onChange={(e) => setField('mode', e.target.value)}
              >
                <MenuItem value={ThemeMode.LIGHT}>Light</MenuItem>
                <MenuItem value={ThemeMode.DARK}>Dark</MenuItem>
                <MenuItem value={ThemeMode.SYSTEM}>System</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Orientación del Menú"
                value={state.menuOrientation || MenuOrientation.VERTICAL}
                onChange={(e) => setField('menuOrientation', e.target.value)}
              >
                <MenuItem value={MenuOrientation.VERTICAL}>Vertical</MenuItem>
                <MenuItem value={MenuOrientation.HORIZONTAL}>Horizontal</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Border Radius"
                type="number"
                value={state.borderRadius || 8}
                onChange={(e) => setField('borderRadius', parseInt(e.target.value))}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Font Family"
                value={state.fontFamily || `'Roboto', sans-serif`}
                onChange={(e) => setField('fontFamily', e.target.value)}
              />
            </Grid>

            <Grid item xs={12}>
              <Button variant="contained" color="error" onClick={resetState}>
                Resetear a Valores por Defecto
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box sx={{ mt: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Los cambios se guardan automáticamente en localStorage con la clave: bcra-config-template-js
        </Typography>
      </Box>
    </Box>
  );
}
