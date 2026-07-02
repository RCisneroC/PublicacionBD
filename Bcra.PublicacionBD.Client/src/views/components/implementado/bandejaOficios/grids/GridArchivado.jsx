import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useTheme } from '@mui/material/styles';
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import { process } from '@progress/kendo-data-query';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';
//import '@progress/kendo-theme-material/dist/all.scss'; // Importa los estilos de Kendo UI material
import { load, loadMessages, LocalizationProvider } from '@progress/kendo-react-intl';
import esMessages from '../../../../../utils/globalization/es.json';
import '../../../../../themes/Kendo/style.scss';
import { GetOficioArchivado, GetCompleteById } from '../../../../../api/oficio.api';
//import FilterBar from '../filters/FilterBar';
import FilterBar from '../../../../../utils/filters/FilterBar';
import { setLoading } from 'store/loadingSlice'; // Importa la acción setLoading
import { ColumnMenu, TooltipCell } from '../components/custom-cells';
import { CustomSnackbar } from '../../../../../utils/snackcustomer';
import { handleApiError } from '../../../../../utils/handleApiError';
import { IconButton, Tooltip } from '@mui/material';
import ViewModal from '../modals/ViewModal';
//import UnarchiveModal from '../modals/UnarchiveModal';
import VisibilityIcon from '@mui/icons-material/Visibility';
import UnarchiveIcon from '@mui/icons-material/Unarchive';
//import { CustomSnackbar } from '../../../../../utils/snackcustomer';
//import { useSnackbar } from '../../../../../contexts/SnackbarContext';

load(likelySubtags, currencyData, weekData);

const initialDataState = {
  skip: 0,
  take: 20,
  group: [],
  sort: []
};

const GridArchivado = () => {
  const dispatch = useDispatch();
  const snackbarRef = useRef();
  //const { showSnackbar } = useSnackbar();
  const theme = useTheme();
  loadMessages(esMessages, 'es-ES');
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [dataState, setDataState] = useState(initialDataState);
  const [processedData, setProcessedData] = useState([]);
  const [selectedRow, setSelectedRow] = useState(null);

  const enabledFilters = [
    'estado',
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

  const handleActionSuccess = (data) => {
    if (data) {
      switch (data.actionType) {
        case 'unarchive':
          //snackbarRef.current.showSnackbar('success', 'Se desarchivó correctamente el oficio:' + data.tX_NRO_OFICIO);
          setData((prevData) => prevData.filter((item) => item.cD_ID !== data.cD_ID));
          break;
        default:
      }
    } else {
      // showSnackbar('error', 'No se pudo completar la accion!');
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

  const handleFilter = async (filters) => {
    dispatch(setLoading(true));

    // Guardamos los filtros y reiniciamos la paginación a la página 1
    setDataState((prevState) => {
      const newState = {
        ...prevState,
        skip: 0, //  Siempre que se filtra, vuelve a la primera página
        filters: filters // Guarda los filtros en el estado
      };

      cargarOficios(newState); // Llama a la API con los filtros y paginación actualizados
      return newState;
    });
  };

  /** FUNCIÓN QUE CARGA LOS DATOS DE LA API */
  const cargarOficios = async (newDataState) => {
    dispatch(setLoading(true));

    console.log('Cargando página con skip:', newDataState.skip, 'take:', newDataState.take);
    console.log('Ordenación - sort:', newDataState.sort || 'Sin ordenación');

    const pageNumber = Math.floor(newDataState.skip / newDataState.take) + 1;
    const parametrosPaginado = {
      PageNumber: pageNumber,
      PageSize: newDataState.take,
      Sort: newDataState.sort || null
    };

    try {
      const apiData = await GetOficioArchivado(
        '',
        newDataState.filters?.estado,
        newDataState.filters?.fechaDesde,
        newDataState.filters?.fechaHasta,
        newDataState.filters?.tipo,
        newDataState.filters?.expediente,
        newDataState.filters?.caratula,
        newDataState.filters?.juzgado,
        newDataState.filters?.nroOficio,
        newDataState.filters?.reqApellido,
        newDataState.filters?.reqDocumento,
        newDataState.filters?.reqNombre,
        parametrosPaginado
      );

      if (apiData.data && apiData.data.result.length > 0) {
        console.log('Datos de API:', apiData.data.result);

        setData(apiData.data.result);
        setTotal(apiData.data.paging.totalCount);
        setProcessedData(apiData.data.result); // No usamos process() aquí
        setDataState(newDataState); // Se actualiza el estado correctamente
      } else {
        console.warn('La API no devolvió datos para la página', pageNumber);
        setData([]);
        setTotal(0);
        setProcessedData([]);
      }
    } catch (error) {
      handleApiError(
        error,
        (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
        () => {},
        'Problemas para conectar con el servidor, intente más tarde.'
      );
      console.error('Error al cargar oficios archivados:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  /** SE EJECUTA CUANDO CARGA COMPONENTE */
  useEffect(() => {
    cargarOficios(dataState);
  }, []);

  /** SE EJECUTA CUANDO CAMBIAN LOS DATOS */
  useEffect(() => {
    console.log('Procesando datos en processedData:', data);
    setProcessedData(data); // Aquí no usamos process() porque los datos ya vienen filtrados desde la API
  }, [data]);

  /** SE EJECUTA CUANDO SE CAMBIA DE PÁGINA */
  const onDataStateChange = (e) => {
    console.log('Cambio de página:', e.dataState);

    setDataState((prevState) => {
      const newState = { ...prevState, ...e.dataState };
      cargarOficios(newState); //Se cargan los nuevos datos
      return newState;
    });
  };

  const expandChange = (event) => {
    const isExpanded = event.dataItem.expanded === undefined ? event.dataItem.aggregates : event.dataItem.expanded;
    event.dataItem.expanded = !isExpanded;
    setProcessedData({
      ...processedData,
      data: [...processedData.data]
    });
  };

  const ArchivadoActionCell = (props) => {
    const { onAcctionSuccess } = props;
    const [selectedData, setSelectedData] = useState(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const handleViewOpen = () => setViewModalOpen(true);
    const handleViewClose = () => setViewModalOpen(false);

    // const [unarchiveModalOpen, setUnarchiveModalOpen] = useState(false);
    //const handleUnarchiveOpen = () => setUnarchiveModalOpen(true);
    //const handleUnarchiveClose = () => setUnarchiveModalOpen(false);

    const handleView = async () => {
      const id = props.dataItem.cD_ID; // Asumimos que `props.dataItem` tiene un campo `id`
      try {
        const detalles = await GetCompleteById(id);
        setSelectedData(detalles);
        handleViewOpen();
      } catch (error) {
        handleApiError(
          error,
          (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
          () => {},
          'Problemas para conectar con el servidor, intente más tarde.'
        );
        console.error('Error al obtener detalles del oficio:', error);
      }
    };

    const handleUnarchive = async () => {
      const id = props.dataItem.cD_ID; // Asumimos que `props.dataItem` tiene un campo `id`
      try {
        const detalles = await GetCompleteById(id);
        setSelectedData(detalles);
      } catch (error) {
        handleApiError(
          error,
          (severity, message) => snackbarRef.current?.showSnackbar(severity, message),
          () => {},
          'Problemas para conectar con el servidor, intente más tarde.'
        );
        console.error('Error al obtener detalles para desarchivar:', error);
      }
    };

    const content = (
      <td {...props.tdProps} style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}>
        <Tooltip title="Detalles">
          <IconButton onClick={handleView} size="small" sx={{ p: 0.5 }} aria-label="Ver detalles">
            <VisibilityIcon fontSize="small" style={{ color: theme.palette.primary['200'] }} />
          </IconButton>
        </Tooltip>
        <ViewModal open={viewModalOpen} onClose={handleViewClose} data={selectedData} />

        <Tooltip title={props.dataItem.cD_ESTADO?.tX_DESCRIPCION === 'Rechazado' ? 'Reactivar' : 'Desarchivar'}>
          <IconButton onClick={handleUnarchive} size="small" sx={{ p: 0.5 }} aria-label="Desarchivar">
            <UnarchiveIcon fontSize="small" style={{ color: theme.palette.secondary['200'] }} />
          </IconButton>
        </Tooltip>
      </td>
    );

    return props.render ? props.render.call(undefined, content, props) : content;
  };

  return (
    <div>
      <CustomSnackbar ref={snackbarRef} />
      <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={processedData.data} tipoReporte={'cerrado'} />

      <LocalizationProvider language="es-ES">
        <Grid
          resizable={true}
          pageable={{
            buttonCount: 10,
            pageSizes: [10, 20, 30, 40],
            info: true
          }}
          sortable={true}
          filterable={false}
          /*groupable={true}*/
          onRowClick={handleRowClick}
          rowRender={rowRender}
          expandField="expanded"
          onExpandChange={expandChange}
          style={{ height: '560px', width: '100%' }}
          scrollable="scrollable"
          data={processedData}
          //{...dataState}
          sort={dataState.sort}
          total={total} // ✅ Total de registros
          skip={dataState.skip} // ✅ Evita problemas de paginación
          take={dataState.take} // ✅ Controla la cantidad de registros por página
          //onDataStateChange={(e) => {
          //setDataState(e.dataState);
          //}}
          onDataStateChange={onDataStateChange}
          size={'small'}
        >
          <Column
            headerClassName="custom-header-class"
            field="tX_NRO_OFICIO"
            title="Oficio"
            filterable={false}
            columnMenu={ColumnMenu}
            width="140px"
          />
          <Column
            headerClassName="custom-header-class"
            field="fC_FECHA"
            title="Fecha"
            width="150px"
            maxWidth={140}
            minResizableWidth={130}
            columnMenu={ColumnMenu}
            format="{0:dd/MM/yyyy HH:mm}"
            cell={(props) => {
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
            columnMenu={ColumnMenu}
            width="100px"
            cells={{
              data: (props) => <TooltipCell {...props} field="cD_TIPO.tX_ACRONIMO" tooltipField="cD_TIPO.tX_DESCRIPCION" />
            }}
          />
          <Column
            headerClassName="custom-header-class"
            field="fC_MODIFICACION"
            title="Fecha Archi."
            width="150px"
            columnMenu={ColumnMenu}
            format="{0:dd/MM/yyyy HH:mm}"
            cell={(props) => {
              const fecha = new Date(props.dataItem.fC_MODIFICACION);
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
            field="tX_CARATULA"
            title="Caratula"
            columnMenu={ColumnMenu}
            minResizableWidth={100}
            width="330px"
          />
          <Column
            headerClassName="custom-header-class"
            field="tX_EXPEDIENTE"
            title="Expediente"
            minResizableWidth={100}
            width="250px"
            columnMenu={ColumnMenu}
          />
          <Column
            headerClassName="custom-header-class"
            field="tX_JUZGADO_NOMBRE"
            title="Juzgado"
            columnMenu={ColumnMenu}
            minResizableWidth={200}
            width="250px"
          />
          <Column
            headerClassName="custom-header-class"
            field="cD_ESTADO.tX_DESCRIPCION"
            title="Estado"
            width="110px"
            columnMenu={ColumnMenu}
            cell={(props) => {
              return <td style={{ fontWeight: '500' }}>{props.dataItem.cD_ESTADO.tX_DESCRIPCION}</td>;
            }}
          />
          <Column
            headerClassName="custom-header-class"
            title="Acciones"
            cells={{
              data: (props) => <ArchivadoActionCell {...props} onAcctionSuccess={handleActionSuccess} />
            }}
            width="90px"
          />
        </Grid>
      </LocalizationProvider>
    </div>
  );
};

export default GridArchivado;
