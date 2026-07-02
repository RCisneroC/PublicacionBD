import React, { useState } from 'react';
import { Grid, Link, Button } from '@mui/material';
import MuiTypography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

// project imports
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { gridSpacing } from 'store/constant';
import AlertDialog from '../../utils/dialogcustomer';

//
import { useDispatch } from 'react-redux';
import { setLoading } from '../../store/loadingSlice'; // Importa la acción setLoading

// ==============================|| COMPONETS ||============================== //

export const LoadingComponent = () => {
  const dispatch = useDispatch();

  //LOADING
  const handleClick = () => {
    dispatch(setLoading(true));
    // Simular una carga asíncrona
    setTimeout(() => {
      dispatch(setLoading(false));
    }, 3000);
  };

  //ALERT

  const [openAlert, setOpenAlert] = useState(false);
  const [alertLogo, setAlertLogo] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const showAlert = (title, logo, message) => {
    setAlertTitle(title);
    setAlertLogo(logo);
    setAlertMessage(message);
    setOpenAlert(true);
  };

  return (
    <MainCard title="Componente" secondary={<SecondaryAction link="https://www.bcra.gob.ar/" />}>
      <Grid container spacing={gridSpacing}>
        <Grid item xs={12} sm={6}>
          <SubCard title="Cargando...">
            <Grid container direction="column" spacing={1}>
              <Button variant="contained" onClick={handleClick}>
                Cargar Datos
              </Button>
            </Grid>
          </SubCard>
        </Grid>
      </Grid>
    </MainCard>
  );
};

export default LoadingComponent;
