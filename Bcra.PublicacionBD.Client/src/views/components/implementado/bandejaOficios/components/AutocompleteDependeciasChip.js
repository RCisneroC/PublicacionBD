import React, { useState, useEffect } from 'react';
import { TextField, Box, CircularProgress } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import { data } from '../../../../../utils/data/Dependencias'; // Asegúrate de que la ruta sea correcta
import { GetDependeciaCache } from '../../../../../api/cache.api';
import { useTheme } from '@mui/material/styles';
import BusinessIcon from '@mui/icons-material/Business';

const AutocompleteDependeciasChip = ({ value, onChange }) => {
  const theme = useTheme();
  const ID_DEPENDENCIA_GCIA_ADMINISTRATIVA_JUDICIAL = 246;
  const ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES = 245;
  const [dependencias, setDependencias] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const obtenerDependencias = async () => {
      setLoading(true); // Muestra el loader
      const uos = [
        ID_DEPENDENCIA_GCIA_ADMINISTRATIVA_JUDICIAL,
        ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES,
      ];
      debugger;
      try {
        const response = await GetDependeciaCache(uos); //Excluye la dependencia
        setDependencias(response);
      } catch (error) {
        console.error('Error obteniendo dependencias:', error);
      }
      setLoading(false); // Oculta el loader
    };

    obtenerDependencias();
  }, []);

  return (
    <Box>
      <Autocomplete
        id='autocomplete-with-tag'
        multiple // Habilita la selección múltiple
        options={dependencias}
        getOptionLabel={(option) => option.tX_FULLNAME}
        value={dependencias.filter((user) => value.includes(user.cD_UO_ID))}
        onChange={(event, newValue) => {
          const dependencias = newValue.map((user) => user.cD_UO_ID);
          onChange(dependencias);
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant='outlined'
            label='Dependencia'
            placeholder='UO'
            sx={{ height: '100px', border: '2px' }}
            InputProps={{
              ...params.InputProps,
              endAdornment: loading ? (
                <CircularProgress size={20} />
              ) : (
                params.InputProps.endAdornment
              ),
            }}
          />
        )}
        renderTags={(tagValue, getTagProps) =>
          tagValue.map((option, index) => (
            <Chip
              {...getTagProps({ index })}
              key={option.cD_UO_ID}
              label={
                <Box style={{ display: 'flex', alignItems: 'center' }}>
                  <BusinessIcon style={{ marginRight: 8 }} />{' '}
                  {option.tX_FULLNAME}
                </Box>
              }
              onDelete={() => {
                const newValues = value.filter(
                  (val) => val !== option.cD_UO_ID,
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
            <BusinessIcon style={{ marginRight: 8 }} />
            {option.tX_FULLNAME}
          </li>
        )}
      />
    </Box>
  );
};

export default AutocompleteDependeciasChip;
