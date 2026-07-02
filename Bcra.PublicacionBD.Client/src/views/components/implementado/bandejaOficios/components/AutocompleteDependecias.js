import React, { useState, useEffect } from 'react';
import {
  TextField,
  Box,
  Chip,
  ListItemIcon,
  ListItem,
  ListItemText,
  CircularProgress
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { obtenerLegajo } from '../../../utils/methos';
//import { data } from '../../../utils/data/Dependencias'; // Asegúrate de que la ruta sea correcta
import { GetDependeciaCache } from '../../../api/cache.api'
import { useTheme } from '@mui/material/styles';
import BusinessIcon from '@mui/icons-material/Business';



const AutocompleteDependecias = ({ value, onChange }) => {
  const theme = useTheme();
  const ID_DEPENDENCIA_GCIA_ADMINISTRATIVA = 246;
  const ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES = 245;
  const [dependencias, setDependencias] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const obtenerDependencias = async () => {
      setLoading(true);
      debugger
      try {
        const response = await GetDependeciaCache([ID_DEPENDENCIA_GCIA_ADMINISTRATIVA, ID_DEPENDENCIA_GCIA_PPAL_ASUNTOS_LEGALES]);
        setDependencias(response); // Ajusta esto según la estructura de la respuesta de la API
      } catch (error) {
        console.error('Error obteniendo dependencias:', error);
      }
      setLoading(false);
    };

    obtenerDependencias();
  }, []);
  return (
    <Box>
      <Autocomplete
        id='autocomplete-with-tag'
        options={dependencias}
        getOptionLabel={(option) => option?.tX_FULLNAME || 'UO'}
        value={value || null}
        isOptionEqualToValue={(option, val) => option?.cD_UO_ID === val?.cD_UO_ID}
        onChange={(event, newValue) => {
          onChange(newValue);
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant='outlined'
            label='Dependencia'
            placeholder='UO'
            InputProps={{
              ...params.InputProps,
              endAdornment: loading ? <CircularProgress size={20} /> : params.InputProps.endAdornment,
            }}
          />
        )}
        renderTags={(tagValue, getTagProps) =>
          tagValue ? (
            <Chip
              {...getTagProps({ index: 0 })}
              key={tagValue.cD_UO_ID}
              label={tagValue.tX_FULLNAME}
              onDelete={() => onChange(null)}
              size='small'
              sx={{
                backgroundColor: theme.palette.primary.dark,
                fontSize: '0.875rem',
                height: '24px',
                margin: '4px',
                color: theme.palette.secondary.main,
              }}
            />
          ) : null
        }
        renderOption={(props, option) => (
          <ListItem {...props} key={option?.cD_UO_ID}>
            <ListItemIcon>
              <BusinessIcon fontSize='small' />
            </ListItemIcon>
            <ListItemText primary={option?.tX_FULLNAME || 'UO'} />
          </ListItem>
        )}
      />
    </Box>
  );
};
export default AutocompleteDependecias;
