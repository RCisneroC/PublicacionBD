import React, { useState, useEffect } from 'react';
import { TextField, Box, InputAdornment } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
//import { data } from '../../../utils/data/Usuarios'; // Asegúrate de que la ruta sea correcta
import { useTheme } from '@mui/material/styles';
import { getUsuarioPorDependencia } from '../../../../../api/acua.api';
import { obtenerLegajo } from 'utils/methos';
import PersonIcon from '@mui/icons-material/Person';

const AutocompleteUsurioDependenciaOJ = ({ value, onChange }) => {
  //const [value, setValue] = useState([]);
  const [data, setData] = useState([]);
  const ID_DEPENDENCIA_GCIA_ADMINISTRATIVA_JUDICIAL = 246;
  const ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES = 245;
  const theme = useTheme();

  useEffect(() => {
    const cargarUsuarioDependencia = async () => {
      const uos = [
        ID_DEPENDENCIA_GCIA_ADMINISTRATIVA_JUDICIAL,
        ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES,
      ];
      try {
        const apiData = await getUsuarioPorDependencia(
          obtenerLegajo(),
          uos /*codigo Oficios Judiciales y la Gerencias ppal*/,
        );
        setData(apiData);
      } catch (error) {
        //
      }
    };

    cargarUsuarioDependencia();
  }, []);

  const selectedUser = data.find((user) => value.includes(user.legajo)) || null;

  return (
    <Box>
      <Autocomplete
        id='autocomplete-single'
        options={data}
        getOptionLabel={(option) =>
          `${option.nombre} ${option.apellido} (${option.legajo})`
        }
        value={selectedUser} // Solo un valor
        onChange={(event, newValue) => {
          // Devuelve un array con el legajo seleccionado, o un array vacío si se borra la selección
          onChange(newValue ? [newValue.legajo] : []);
        }}
        renderOption={(props, option) => (
          <li {...props} style={{ display: 'flex', alignItems: 'center' }}>
            <PersonIcon style={{ marginRight: 8 }} />{' '}
            {/* Ícono Person en las opciones */}
            {option.nombre + ' ' + option.apellido} ({option.legajo})
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            variant='outlined'
            label='Persona'
            placeholder='Seleccionar persona'
            InputProps={{
              ...params.InputProps,
              startAdornment: selectedUser ? <PersonIcon /> : null,
            }}
          />
        )}
      />
    </Box>
  );
};

export default AutocompleteUsurioDependenciaOJ;
