import React from 'react';
import { Paper, Grid, Box, Stack, Link } from '@mui/material';
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { gridSpacing } from 'store/constant';
import InfoIcon from '@mui/icons-material/Info';
import MuiTypography from '@mui/material/Typography';

import FilterBar from '../../utils/filters/FilterBar';

/**
 * FilterBarComponent
 * Componente de demostración institucional para FilterBar reutilizable.
 * Muestra cómo integrar la barra de filtros en contextos BCRA.
 *
 * @component
 * @returns {React.ReactElement} Vista de demostración del FilterBar
 *
 * @security
 * - Datos de ejemplo sin información sensible
 * - Validación de filtros mediante callback
 * - Sin persistencia local de datos
 *
 * @accessibility
 * - Diseño responsive con breakpoints MUI
 * - Estructura semántica con Grid
 * - Labels descriptivos en componentes
 */
const FilterBarComponent = () => {
  /**
   * Filtros habilitados para este contexto
   * Configuración dinámica según requerimientos institucionales
   */
  const enabledFilters = [
    'fechaDesde',
    'fechaHasta',
    'tipo',
    'caratula',
    'expediente',
    'juzgado',
    'nroOficio',
    'reqApellido',
    'reqDocumento',
    'reqNombre'
  ];

  /**
   * Datos de ejemplo (mock institucional)
   * Simulan oficios judiciales para testing
   */
  const sampleData = [
    {
      id: 1,
      oficio: '1234/2025',
      fecha: '2025-08-28',
      tipo: 'Información Patrimonial',
      caratula: 'Causa BCRA vs. Entidad Financiera XYZ'
    },
    {
      id: 2,
      oficio: '5678/2025',
      fecha: '2025-08-27',
      tipo: 'Embargo Preventivo',
      caratula: 'Juzgado Federal N° 2 - Investigación'
    },
    {
      id: 3,
      oficio: '9012/2025',
      fecha: '2025-08-26',
      tipo: 'Levantamiento de Secreto',
      caratula: 'Fiscalía Nacional - Causa 45/2025'
    },
    {
      id: 4,
      oficio: '3456/2025',
      fecha: '2025-08-25',
      tipo: 'Información Patrimonial',
      caratula: 'Superintendencia - Auditoría'
    },
    {
      id: 5,
      oficio: '7890/2025',
      fecha: '2025-08-24',
      tipo: 'Embargo Preventivo',
      caratula: 'Tribunal Oral Federal - Proceso Penal'
    }
  ];

  /**
   * Handler de aplicación de filtros
   * En producción, debe ejecutar consulta al backend
   *
   * @param {Object} filters - Objeto con valores de filtros aplicados
   */
  const handleFilter = (filters) => {
    // Logging institucional (solo en desarrollo)
    if (import.meta.env.VITE_APP_ENABLE_AUDIT_LOGS === 'true') {
      console.log('[FilterBar Demo BCRA] Filtros aplicados:', filters);
    }

    // En producción, reemplazar con llamada API:
    // const resultados = await fetchOficiosJudiciales(filters);

    // Demo: Alert solo para visualización
    alert(
      'Filtros aplicados (Demo BCRA):\n\n' +
        JSON.stringify(filters, null, 2) +
        '\n\nEn producción, esto ejecutará una consulta al backend institucional.'
    );
  };

  return (
    <MainCard
      title="Componente FilterBar - Demo Institucional BCRA"
      secondary={
        <SecondaryAction title="Documentación Técnica" link="https://www.telerik.com/kendo-react-ui/components/grid" icon={<InfoIcon />} />
      }
    >
      <Grid container spacing={gridSpacing}>
        <Grid size={{ xs: 12 }}>
          <SubCard
            title="Barra de Filtros Dinámica"
            sx={{
              width: '100%',
              maxWidth: '100%',
              '& .MuiCardContent-root': {
                p: 2,
                '&:last-child': {
                  pb: 2
                }
              }
            }}
          >
            <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={sampleData} tipoReporte="ingreso" />
          </SubCard>
        </Grid>
      </Grid>
    </MainCard>
  );

  {
    /* <Box sx={{ width: '100%', p: 2 }}>
      <MainCard
        title="Componente FilterBar - Demo Institucional BCRA"
        secondary={
          <SecondaryAction
            title="Documentación Técnica"
            link="https://www.telerik.com/kendo-react-ui/components/grid"
            icon={<InfoIcon />}
          />
        }
        sx={{
          width: '100%',
          maxWidth: '100%'
        }}
      >
        <Box sx={{ width: '100%', p: 2 }}>
          <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
              <SubCard
                title="Barra de Filtros Dinámica"
                sx={{
                  width: '100%',
                  maxWidth: '100%',
                  '& .MuiCardContent-root': {
                    p: 2,
                    '&:last-child': {
                      pb: 2
                    }
                  }
                }}
              >
             
                <Box sx={{ width: '100%' }}>
                  <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={sampleData} tipoReporte="ingreso" />
                </Box>
              </SubCard>
            </Grid>
          </Grid>
        </Box>
      </MainCard>
    </Box>*/
  }
};

export default FilterBarComponent;
