import React, { useState, useEffect, useRef } from 'react';
import { Grid, GridColumn, GridToolbar } from '@progress/kendo-react-grid';
import { process } from '@progress/kendo-data-query';

import { Checkbox, Box, Fab, Typography } from '@mui/material';
import { LocalizationProvider, IntlProvider } from '@progress/kendo-react-intl';
//import { attachDateMirrors } from '../../../../../utils/kendoDate';
import { useDispatch } from 'react-redux';
import { setLoading } from 'store/loadingSlice';
import { GetAllExpediente, GetExpedienteFilter } from '../../../../../api/expediente.api';
import FilterBar from '../../../../../utils/filters/FilterBar';
import { useSnackbar } from '../../../../../contexts/SnackbarContext';
import { handleApiError } from '../../../../../utils/handleApiError';

import { CenterCell, MontosCell, DateCenterCell, ColumnMenu } from '../components/custom-cells';

const initialDataState = {
  skip: 0,
  take: 20,
  sort: [
    {
      field: 'fC_FECHA__date',
      dir: 'asc'
    }
  ],
  group: [],
  filter: null
};

const enabledFilters = ['fechaDesde', 'fechaHasta'];

const columnsConfig = [
  { field: 'cD_ID', title: 'Id', width: 50 },
  {
    field: 'cD_TIPO_ID',
    title: 'Id Tipo',
    width: 50
  },
  {
    field: 'tX_CARATULA',
    title: 'Carátula',
    type: 'string',
    width: 380
  },
  { field: 'fC_FECHA', title: 'Fecha', type: 'date' },
  { field: 'tX_EXPEDIENTE', title: 'Expediente', type: 'string' },

  { field: 'cD_ESTADO_ID', title: 'Id Estado', type: 'string', width: 50 }
];

export default function GridExpediente() {
  const [data, setData] = useState([]);
  const [loading, setLoadingState] = useState(false);
  const [dataState, setDataState] = useState(initialDataState);
  const snackbarRef = useRef();
  const { showSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  ///const cuitData = sessionStorage.getItem('selectedCuit') || '';

  useEffect(() => {
    const cargarOtrasConsultas = () => {
      setLoadingState(true);
      dispatch(setLoading(true));
      GetAllExpediente()
        .then((apiData) => {
          const next = Array.isArray(apiData) ? apiData : [];
          setData(next);
        })
        .catch((error) => {
          handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
          console.error('Error al cargar expedientes:', error);
        })
        .finally(() => {
          setLoadingState(false);
          dispatch(setLoading(false));
        });
    };
    cargarOtrasConsultas();
  }, []);

  const processedData = React.useMemo(() => {
    const safeData = Array.isArray(data) ? data : [];
    return process(safeData, dataState);
  }, [data, dataState]);

  const exportData = React.useMemo(() => {
    const safeData = Array.isArray(data) ? data : [];
    return process(safeData, { ...dataState, skip: 0, take: safeData.length }).data;
  }, [data, dataState]);

  const handleFilter = (filters) => {
    dispatch(setLoading(true));
    GetExpedienteFilter(
      '',
      filters?.estado ?? '',
      filters?.fechaDesde ?? null,
      filters?.fechaHasta ?? null,
      filters?.tipo ?? '',
      filters?.expediente ?? '',
      filters?.caratula ?? '',
      filters?.juzgado ?? '',
      filters?.nroOficio ?? '',
      filters?.reqApellido ?? '',
      filters?.reqDocumento ?? '',
      filters?.reqNombre ?? ''
    )
      .then((apiData) => {
        const next = Array.isArray(apiData) ? apiData : [];
        setData(next);
        setDataState(initialDataState);
      })
      .catch((error) => {
        handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
        console.error('Error al filtrar expedientes:', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  };

  return (
    <div>
      <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={exportData} tipoReporte={'expediente'} />

      <IntlProvider locale="es-ES">
        <LocalizationProvider language="es-ES">
          <Grid
            style={{ height: '560px', width: '100%' }}
            dataItemKey="cD_ID"
            data={processedData.data}
            pageable
            resizable
            groupable
            total={processedData.total}
            sortable
            loading={loading}
            autoProcessData={false}
            {...dataState}
            onDataStateChange={(e) => setDataState(e.dataState)}
            size={'small'}
          >
            {columnsConfig.map((col) => (
              <GridColumn
                headerClassName="custom-header-class"
                key={col.field}
                field={col.type === 'date' ? `${col.field}__date` : col.field}
                title={col.title}
                columnMenu={ColumnMenu}
                format={col.type === 'date' ? '{0:dd/MM/yyyy}' : col.type === 'number' ? '{0:n2}' : undefined}
                filter={col.type === 'date' ? 'date' : col.type === 'number' ? 'numeric' : undefined}
                cells={
                  col.type === 'date'
                    ? { data: DateCenterCell(col.field) }
                    : col.type === 'number'
                      ? { data: MontosCell }
                      : col.type === 'string'
                        ? { data: CenterCell }
                        : { undefined }
                }
                width={col.width ?? '110px'}
              />
            ))}
          </Grid>
          <Box sx={{ mt: 1.5 }}>
            <Typography variant="caption" display="block" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
              esp lore epsloren La presente información se encuentra sujeta a rectificación por parte de ARCA y de las entidades
              responsables del seguimiento
            </Typography>
          </Box>
        </LocalizationProvider>
      </IntlProvider>
    </div>
  );
}
