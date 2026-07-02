import React, { useState } from 'react';
import { Grid, Link, Button } from '@mui/material';
import MuiTypography from '@mui/material/Typography';

// project imports
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { gridSpacing } from 'store/constant';
import AlertDialog from '../../utils/dialogcustomer.jsx';

//
import { useDispatch } from 'react-redux';
//import { setLoading } from '../../store/actions'; // Importa la acción setLoading
import { setLoading } from 'store/loadingSlice';

// ==============================|| COMPONETS ||============================== //

export const DialogComponent = () => {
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
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogMessage, setDialogMessage] = useState('');
  const [openTerminosDialog, setOpenTerminosDialog] = useState(false);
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

  const handleDialog = () => {
    const msg = 'Debe agregar al menos una persona para poder enviar el oficio.';
    showAlert('Advertencia', true, msg);
  };

  const handleCloseAlert = () => {
    setOpenAlert(false);
  };

  return (
    <MainCard title="Componente de Diálogo" secondary={<SecondaryAction link="https://www.bcra.gob.ar/" />}>
      <AlertDialog open={openAlert} title={alertTitle} logo={alertLogo} handleClose={handleCloseAlert} message={alertMessage} />
      <Grid container spacing={gridSpacing}>
        <Grid item xs={12} sm={6} md={4}>
          <SubCard title="Dialogo">
            <Grid container direction="column" spacing={1}>
              <Button variant="contained" onClick={handleDialog} fullWidth aria-label="Mostrar diálogo de advertencia">
                Dialogo
              </Button>
            </Grid>
          </SubCard>
        </Grid>
      </Grid>
    </MainCard>
  );
};

export default DialogComponent;
