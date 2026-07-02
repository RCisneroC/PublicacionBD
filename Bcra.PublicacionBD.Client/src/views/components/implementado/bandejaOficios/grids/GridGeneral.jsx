import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useTheme } from '@mui/material/styles';
import { process } from '@progress/kendo-data-query';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';

import { GetOficioGeneral } from '../../../../../api/oficio.api';
import { descargarArchivos } from '../../../../../api/archivo.api';
//import FilterBar from '../filters/FilterBar';
import FilterBar from '../../../../../utils/filters/FilterBar';
import { setLoading } from 'store/loadingSlice';
import { ColumnMenu, FileLinkCell, NameCell, TooltipCell, EntradaActionCell } from '../components/custom-cells';
import { CustomSnackbar } from '../../../../../utils/snackcustomer';
import { handleApiError } from '../../../../../utils/handleApiError';
import { Checkbox, Box, Fab } from '@mui/material'; // Puedes usar MUI o Kendo Checkbox
import FileDownloadIcon from '@mui/icons-material/FileDownload';

import { load, loadMessages, LocalizationProvider, IntlProvider } from '@progress/kendo-react-intl';
import '@progress/kendo-theme-material/dist/all.scss';
import '../../../../../themes/kendo/style.scss';

/*import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import numbers from 'cldr-numbers-full/main/es/numbers.json';
import currencies from 'cldr-numbers-full/main/es/currencies.json';
import caGregorian from 'cldr-dates-full/main/es/ca-gregorian.json';
import dateFields from 'cldr-dates-full/main/es/dateFields.json';
import timeZoneNames from 'cldr-dates-full/main/es/timeZoneNames.json';*/

const initialDataState = {
  sort: [
    {
      field: 'fC_FECHA',
      dir: 'desc'
    }
  ],
  skip: 0,
  take: 10,
  group: [
    /*
    {
      field: "tX_CARATULA",
    },
  */
  ]
};

const GridGeneral = () => {
  const dispatch = useDispatch();
  const snackbarRef = useRef();
  const theme = useTheme();

  const [data, setData] = useState([]);
  const [dataState, setDataState] = useState(initialDataState);
  const [processedData, setProcessedData] = useState(process(data, dataState));
  const [selectedRow, setSelectedRow] = useState(null);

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

  const [selectedIds, setSelectedIds] = useState([]); // IDs seleccionados

  // Monitorea los cambios de selectedIds
  useEffect(() => {
    console.log('Ids seleccionados (actualizados):', selectedIds);
  }, [selectedIds]);

  // Maneja el cambio de selección individual
  const handleCheckboxChange = (e, id) => {
    if (e.target.checked) {
      setSelectedIds((prev) => [...prev, id]);
      console.log('Id seleccionados2: ' + selectedIds);
    } else {
      setSelectedIds((prev) => prev.filter((selectedId) => selectedId !== id));
      console.log('Id seleccionados2: ' + selectedIds);
    }
  };

  // Maneja el checkbox "Seleccionar todo"
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = processedData.data.map((item) => item.cD_ID);
      setSelectedIds(allIds); // Selecciona todos
      console.log('Id seleccionados: ' + selectedIds);
    } else {
      console.log('Id seleccionados: ' + selectedIds);
      setSelectedIds([]); // Deselecciona todos
    }
  };

  const handleRowClick = (e) => {
    const rowId = e.dataItem.tX_NRO_OFICIO; // Identificador único de la fila
    setSelectedRow(rowId === selectedRow ? null : rowId); // Cambia la selección o la deselecciona
  };

  const rowRender = (trElement, props) => {
    const isSelected = selectedRow === props.dataItem.tX_NRO_OFICIO;
    const newProps = {
      style: {
        backgroundColor: isSelected ? theme.palette.secondary.light : '' // Cambia el color de fondo si está seleccionada
      }
    };
    return React.cloneElement(trElement, newProps, trElement.props.children);
  };

  const handleFilter = (filters) => {
    dispatch(setLoading(true));
    GetOficioGeneral(
      '',
      filters.estado,
      filters.fechaDesde,
      filters.fechaHasta,
      filters.tipo,
      filters.expediente,
      filters.caratula,
      filters.juzgado,
      filters.nroOficio,
      filters.reqApellido,
      filters.reqDocumento,
      filters.reqNombre
    )
      .then((apiData) => {
        setData(apiData);
      })
      .catch((error) => {
        handleApiError(
          error,
          (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
          () => {},
          'Problemas para conectar con el servidor, intente más tarde.'
        );
        console.error('Error al obtener datos filtrados:', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  };

  const DescargarPDFs = () => {
    dispatch(setLoading(true));
    descargarArchivos(selectedIds)
      .then((ArchivosZip) => {
        const blob = new Blob([ArchivosZip], { type: 'application/zip' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'ArchivosAdjuntos.zip';
        link.click();
        window.URL.revokeObjectURL(url);
        snackbarRef.current.showSnackbar('success', 'Se descargó ArchivosAdjuntos.zip');
      })
      .catch((error) => {
        handleApiError(
          error,
          (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
          () => {},
          'Problemas para conectar con el servidor, intente más tarde.'
        );
        console.error('Error al descargar adjuntos:', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  };

  const handleActionSuccess = (data) => {
    if (data) {
      setData((prevData) => prevData.filter((item) => item.cD_ID !== data.cD_ID));
      switch (data.actionType) {
        case 'assign':
          snackbarRef.current.showSnackbar('success', 'Se asigno correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'archive':
          snackbarRef.current.showSnackbar('success', 'Se archivo correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'reject':
          snackbarRef.current.showSnackbar('success', 'Se rechazo correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'reply':
          snackbarRef.current.showSnackbar('success', 'Se respondio correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'refer':
          snackbarRef.current.showSnackbar('success', 'Se derivó y asignó correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        default:
      }
    } else {
      snackbarRef.current.showSnackbar('error', 'No se pudo completar la accion!');
    }
  };

  useEffect(() => {
    dispatch(setLoading(true));
    GetOficioGeneral('', '', '', '', '', '', '', '', '', '', '', '')
      .then((apiData) => {
        setData(apiData);
      })
      .catch((error) => {
        handleApiError(
          error,
          (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
          () => {},
          'Problemas para conectar con el servidor, intente más tarde.'
        );
        console.error('Error al cargar oficios:', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  }, []);

  useEffect(() => {
    setProcessedData(process(data, dataState));
  }, [data, dataState]);

  const expandChange = (event) => {
    const isExpanded = event.dataItem.expanded === undefined ? event.dataItem.aggregates : event.dataItem.expanded;
    event.dataItem.expanded = !isExpanded;
    setProcessedData({
      ...processedData,
      data: [...processedData.data]
    });
  };

  return (
    <>
      <CustomSnackbar ref={snackbarRef} />
      <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={data} tipoReporte={'ingreso'} />
      <Grid
        resizable={true}
        pageable={true}
        sortable={true}
        filterable={false}
        groupable={true}
        onRowClick={handleRowClick}
        rowRender={rowRender}
        expandField="expanded"
        onExpandChange={expandChange}
        style={{ height: '560px', width: '100%' }}
        scrollable="scrollable"
        data={processedData}
        {...dataState}
        onDataStateChange={(e) => {
          setDataState(e.dataState);
        }}
        size={'small'}
      >
        <Column
          headerClassName="custom-header-class"
          field="selected"
          filterable={false}
          sortable={false}
          headerCell={() => {
            const dataRows = processedData.data.filter((item) => item && item.cD_ID);
            const allCount = dataRows.length;
            const checked = allCount > 0 && selectedIds.length === allCount;
            const indeterminate = selectedIds.length > 0 && selectedIds.length < allCount;
            return <Checkbox checked={checked} indeterminate={indeterminate} onChange={handleSelectAll} />;
          }}
          width="50px"
          cell={(props) => {
            if (!props.dataItem || !props.dataItem.cD_ID) {
              return null; // No muestra checkbox en filas de grupo
            }
            return (
              <td>
                <Checkbox
                  checked={selectedIds.includes(props.dataItem.cD_ID)}
                  onChange={(e) => handleCheckboxChange(e, props.dataItem.cD_ID)}
                />
              </td>
            );
          }}
        />
        <Column
          headerClassName="custom-header-class"
          field="tX_NRO_OFICIO"
          title="Oficio"
          filterable={false}
          groupable={false}
          columnMenu={ColumnMenu}
          minResizableWidth={110}
          width="120px"
        />
        <Column
          headerClassName="custom-header-class"
          field="fC_FECHA"
          title="Fecha"
          width="140px"
          maxWidth={140}
          minResizableWidth={130}
          columnMenu={ColumnMenu}
          format="{0:dd/MM/yyyy HH:mm}"
          cell={(props) => {
            if (props.rowType === 'groupHeader') {
              return null;
            }
            const fecha = new Date(props.dataItem.fC_FECHA);
            return (
              <td>
                {fecha.toLocaleDateString('es-ES', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </td>
            );
          }}
        />
        <Column
          headerClassName="custom-header-class"
          field="cD_TIPO.tX_ACRONIMO"
          title="Tipo"
          cells={{
            data: (props) => <TooltipCell {...props} field="cD_TIPO.tX_ACRONIMO" tooltipField="cD_TIPO.tX_DESCRIPCION" />
          }}
          minResizableWidth={80}
          width="90px"
        />
        <Column
          headerClassName="custom-header-class"
          field="tX_CARATULA"
          title="Caratula"
          columnMenu={ColumnMenu}
          minResizableWidth={100}
          width="350px"
        />
        <Column
          headerClassName="custom-header-class"
          field="tX_EXPEDIENTE"
          title="Expediente"
          minResizableWidth={90}
          columnMenu={ColumnMenu}
          width="250px"
        />
        <Column
          headerClassName="custom-header-class"
          field="tX_JUZGADO_NOMBRE"
          title="Juzgado"
          columnMenu={ColumnMenu}
          minResizableWidth={80}
          width="120px"
        />
        <Column
          headerClassName="custom-header-class"
          field="tX_AUTORIZA_NOMBRE"
          title="Autorizado"
          cells={{ data: NameCell }}
          columnMenu={ColumnMenu}
          minResizableWidth={100}
          width="140px"
        />
        <Column
          headerClassName="custom-header-class"
          field="ofJ_ARCHIVO"
          title="Archivos"
          groupable={false}
          cells={{
            data: (props) => <FileLinkCell {...props} showSnackbar={snackbarRef} />
          }}
          width="90px"
        />
        <Column
          headerClassName="custom-header-class"
          title="Acciones"
          groupable={false}
          cells={{
            data: (props) => <EntradaActionCell {...props} onAcctionSuccess={handleActionSuccess} />
          }}
          width="160px"
        />
      </Grid>

      {/* Botón flotante */}
      {selectedIds.length > 0 && (
        <Box
          sx={{
            position: 'fixed',
            top: '35%',
            right: 55
          }}
        >
          <Fab
            aria-label="guardar"
            onClick={DescargarPDFs}
            variant="extended"
            sx={{
              backgroundColor: theme.palette.secondary.main,
              '&:hover': { backgroundColor: '#ff9a40' }
            }}
          >
            <FileDownloadIcon sx={{ mr: 1 }} />
            Archivos
          </Fab>
        </Box>
      )}
    </>
  );
};

export default GridGeneral;
