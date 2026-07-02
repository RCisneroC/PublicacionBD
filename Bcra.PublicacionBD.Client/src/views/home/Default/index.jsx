// material-ui
import { Grid, Card, Typography } from '@mui/material';
import logo from 'assets/images/Logo-BCRA_S.svg';
// project imports
import MainCard from 'ui-component/cards/MainCard';
import SubCard from 'ui-component/cards/SubCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { useState, useEffect } from 'react';

// ==============================|| SAMPLE PAGE ||============================== //

const HomeDefault = () => {
  const [version, setVersion] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_APP_BASE_NAME}version.json`)
      .then((res) => res.json())
      .then((data) => setVersion(data))
      .catch((err) => console.error('Error cargando la versión:', err));
  }, []);

  return (
    <SubCard
      title={`${import.meta.env.VITE_APP_NOMBRESISTEMA + ' - ' + 'Aplicación BCRA'}`}

      // darkTitle={true}
    >
      <Grid item xs={3} style={{ display: 'flex', justifyContent: 'center' }}>
        <Card>
          <img src={logo} style={{ width: 600, height: '70vh' }} />
          {/* Texto de la versión en la esquina inferior derecha con opacidad */}
          <Typography
            variant="caption"
            style={{
              position: 'absolute',
              bottom: 60,
              right: 50,
              opacity: 0.5,
              fontSize: '12px'
            }}
          >
            Versión: {version?.version}
          </Typography>
        </Card>
      </Grid>
    </SubCard>
  );
};
export default HomeDefault;
