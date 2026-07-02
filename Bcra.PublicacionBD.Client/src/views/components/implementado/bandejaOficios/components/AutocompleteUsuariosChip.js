import React, { useState, useEffect } from 'react';
import { TextField, Box, CircularProgress } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import { GetUsuariosCache } from '../../../../../api/cache.api';

import { useTheme } from '@mui/material/styles';

import PersonIcon from '@mui/icons-material/Person';

const AutocompleteUsuariosChip = ({ value, onChange }) => {
  //const [value, setValue] = useState([]);
  const theme = useTheme();
  const ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES = 245;

  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const obtenerUsuarios = async () => {
      setLoading(true); // Muestra el loader
      try {
        const response = await GetUsuariosCache([], true, [
          ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES,
        ]); //Excluye la usuarios de OJ
        setUsuarios(response);
      } catch (error) {
        console.error('Error obteniendo usuarios:', error);
      }
      setLoading(false); // Oculta el loader
    };

    obtenerUsuarios();
  }, []);

  return (
    <Box>
      <Autocomplete
        id='autocomplete-with-tag'
        multiple
        options={usuarios}
        getOptionLabel={(option) =>
          `${option?.tX_APELLIDO || ''} ${option?.tX_NOMBRE || ''}  (${
            option.cD_ID_LEGAJO
          })`
        }
        value={usuarios.filter((user) => value.includes(user.cD_ID_LEGAJO))}
        onChange={(event, newValue) => {
          const legajos = newValue.map((user) => user.cD_ID_LEGAJO);
          onChange(legajos);
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant='outlined'
            label='Persona'
            placeholder='Nombre'
            InputProps={{
              ...params.InputProps,
              endAdornment: loading ? (
                <CircularProgress size={20} />
              ) : (
                params.InputProps.endAdornment
              ),
            }}
            sx={{ height: '100px', border: '2px' }}
          />
        )}
        renderTags={(tagValue, getTagProps) =>
          tagValue.map((option, index) => (
            <Chip
              {...getTagProps({ index })}
              key={option.cD_ID_LEGAJO}
              label={
                <Box style={{ display: 'flex', alignItems: 'center' }}>
                  <PersonIcon style={{ marginRight: 8 }} /> {option.tX_APELLIDO}{' '}
                  {option.tX_NOMBRE} ({option.cD_ID_LEGAJO})
                </Box>
              }
              onDelete={() => {
                const newValues = value.filter(
                  (val) => val !== option.cD_ID_LEGAJO,
                );
                onChange(newValues);
              }}
              size='small'
              sx={{
                backgroundColor: theme.palette.primary.dark,
                fontSize: '0.875rem', // Ajusta el tamaño del texto
                height: '24px', // Ajusta la altura del chip
                margin: '4px',
                color: theme.palette.secondary.main,
              }}
            />
          ))
        }
        renderOption={(props, option) => (
          <li {...props} style={{ display: 'flex', alignItems: 'center' }}>
            <PersonIcon style={{ marginRight: 8 }} />{' '}
            {/* Ícono Person en las opciones */}
            {option.tX_APELLIDO} {option.tX_NOMBRE} ({option.cD_ID_LEGAJO})
          </li>
        )}
      />
    </Box>
  );
};

export default AutocompleteUsuariosChip;
