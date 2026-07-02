import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useTheme } from '@mui/material/styles';
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import { process } from '@progress/kendo-data-query';
import { Grid, GridColumn as Column } from '@progress/kendo-react-grid';
import '@progress/kendo-theme-material/dist/all.scss'; // Importa los estilos de Kendo UI material
import { load, loadMessages, LocalizationProvider } from '@progress/kendo-react-intl';
import esMessages from '../../../../../utils/globalization/es.json';
import '../../../../../themes/Kendo/style.scss';
import { GetOficioAsignado } from '../../../../../api/oficio.api';
import FilterBar from '../../../../../utils/filters/FilterBar';
import { handleApiError } from '../../../../../utils/handleApiError';

import { setLoading } from 'store/loadingSlice';
import {
  ColumnMenu,
  NameCell,
  TooltipCell,
  AsignadoActionCell,
  AsignadoCellUlt,
  CustomDateCell,
  RatingCell2
} from '../components/custom-cells';
//import { CustomSnackbar } from '../../../utils/snackcustomer';
import { useSnackbar } from '../../../../../contexts/SnackbarContext';

load(likelySubtags, currencyData, weekData);

const initialDataState = {
  skip: 0,
  take: 30,
  group: [{ field: 'asignado' }],
  sort: []
};

const GridAsignado = () => {
  const dispatch = useDispatch();
  //const snackbarRef = useRef();
  const { showSnackbar } = useSnackbar();
  const theme = useTheme();
  loadMessages(esMessages, 'es-ES');
  const [data, setData] = useState([]);
  const [dataState, setDataState] = useState(initialDataState);
  const [processedData, setProcessedData] = useState(process(data, dataState));
  const [selectedRow, setSelectedRow] = useState(null);

  const enabledFilters = [
    'fechaDesde',
    'fechaHasta',
    'tipo',
    'caratula',
    'fechaVto',
    'expediente',
    'juzgado',
    'nroOficio',
    'reqApellido',
    'reqDocumento',
    'reqNombre'
  ];

  const capitalizeFirstLetter = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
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
    GetOficioAsignado(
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
      filters.reqNombre,
      filters.fechaVto
    )
      .then((apiData) => {
        const datosProcesados = apiData.map((item) => {
          const { ofJ_ASIGNADO_ULT } = item;
          if (ofJ_ASIGNADO_ULT?.cD_UO) {
            item.asignado = ofJ_ASIGNADO_ULT.cD_UO.tX_DESCRIPCION;
          } else if (ofJ_ASIGNADO_ULT) {
            if (
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_APELLIDO ||
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_NOMBRE ||
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.cD_ID_LEGAJO
            ) {
              item.asignado = 'N/A';
            } else {
              const apellido = capitalizeFirstLetter(ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_APELLIDO);
              const primerNombre = capitalizeFirstLetter(ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_NOMBRE.split(' ')[0]);
              item.asignado = `${apellido}, ${primerNombre} (${ofJ_ASIGNADO_ULT.cD_LEGAJO.cD_ID_LEGAJO})`;
            }
          } else {
            item.asignado = 'N/A';
          }
          return item;
        });
        setData(datosProcesados);
      })
      .catch((error) => {
        handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
        console.error('Error al obtener oficios asignados (filtro):', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  };

  useEffect(() => {
    dispatch(setLoading(true));
    GetOficioAsignado('', '', '', '', '', '', '', '', '', '', '', '', '')
      .then((apiData) => {
        const datosProcesados = apiData.map((item) => {
          const { ofJ_ASIGNADO_ULT } = item;
          if (ofJ_ASIGNADO_ULT?.cD_UO) {
            item.asignado = ofJ_ASIGNADO_ULT.cD_UO.tX_DESCRIPCION;
          } else if (ofJ_ASIGNADO_ULT) {
            if (
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_APELLIDO ||
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.tX_NOMBRE ||
              !ofJ_ASIGNADO_ULT.cD_LEGAJO?.cD_ID_LEGAJO
            ) {
              item.asignado = 'N/A';
            } else {
              const apellido = capitalizeFirstLetter(ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_APELLIDO);
              const primerNombre = capitalizeFirstLetter(ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_NOMBRE.split(' ')[0]);
              item.asignado = `${apellido}, ${primerNombre} (${ofJ_ASIGNADO_ULT.cD_LEGAJO.cD_ID_LEGAJO})`;
            }
          } else {
            item.asignado = 'N/A';
          }
          return item;
        });
        setData(datosProcesados);
      })
      .catch((error) => {
        handleApiError(error, showSnackbar, () => {}, 'Problemas para conectar con el servidor, intente más tarde.');
        console.error('Error al cargar oficios asignados:', error);
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
  }, []);

  useEffect(() => {
    setProcessedData(process(data, dataState));
  }, [data, dataState]);

  const handleActionSuccess = (data) => {
    if (data) {
      switch (data.actionType) {
        case 'assign':
          setData((prevData) =>
            prevData.map((item) => {
              if (item.cD_ID === data.cD_OFICIO_ID) {
                const asignadoInfo = data?.cD_UO
                  ? data.cD_UO.tX_DESCRIPCION
                  : data?.cD_LEGAJO
                    ? `${capitalizeFirstLetter(data.cD_LEGAJO.tX_APELLIDO)}, ${capitalizeFirstLetter(
                        data.cD_LEGAJO.tX_NOMBRE.split(' ')[0]
                      )} (${data.cD_LEGAJO.cD_ID_LEGAJO})`
                    : 'N/A';

                return {
                  ...item,
                  ofJ_ASIGNADO_ULT: data, // Actualizar el objeto completo
                  asignado: asignadoInfo // Actualizar el campo derivado
                };
              }
              return item;
            })
          );

          showSnackbar('success', `Se asignó correctamente el oficio: ${data.cD_OFICIO_ID}`);
          break;
        case 'archive':
          setData((prevData) => prevData.filter((item) => item.cD_ID !== data.cD_ID));
          showSnackbar('success', 'Se archivo correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'reject':
          setData((prevData) => prevData.filter((item) => item.cD_ID !== data.cD_ID));
          showSnackbar('success', 'Se rechazo correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'reply':
          setData((prevData) => prevData.filter((item) => item.cD_ID !== data.cD_ID));
          showSnackbar('success', 'Se respondio correctamente el ofico:' + data.tX_NRO_OFICIO);
          break;
        case 'expiration':
          debugger;
          setData((prevData) => prevData.map((item) => (item.cD_ID === data.cD_ID ? { ...item, fC_FECHA_VTO: data.fC_FECHA_VTO } : item)));
          showSnackbar('success', 'Se medifico el vencimiento correctamente:' + data.tX_NRO_OFICIO);
          break;
        default:
      }
    } else {
      showSnackbar('error', 'No se pudo completar la accion!');
    }
  };

  const expandChange = (event) => {
    const isExpanded = event.dataItem.expanded === undefined ? event.dataItem.aggregates : event.dataItem.expanded;
    event.dataItem.expanded = !isExpanded;
    setProcessedData({
      ...processedData,
      data: [...processedData.data]
    });
  };

  return (
    <div>
      <FilterBar enabledFilters={enabledFilters} onFilter={handleFilter} onExport={data} tipoReporte={'asignado'} />
      <LocalizationProvider language="es-ES">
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
          style={{ height: '560px' }}
          data={processedData}
          {...dataState}
          onDataStateChange={(e) => {
            setDataState(e.dataState);
          }}
          size={'small'}
        >
          <Column
            headerClassName="custom-header-class"
            field="tX_NRO_OFICIO"
            title="Oficio"
            filterable={false}
            groupable={false}
            columnMenu={ColumnMenu}
            minResizableWidth={100}
            width="120px"
          />
          <Column
            headerClassName="custom-header-class"
            filterable={true}
            field="cD_TIPO.tX_ACRONIMO"
            title="Tipo"
            columnMenu={ColumnMenu}
            width="90px"
            cells={{
              data: (props) => <TooltipCell {...props} field="cD_TIPO.tX_ACRONIMO" tooltipField="cD_TIPO.tX_DESCRIPCION" />
            }}
          />
          <Column
            headerClassName="custom-header-class"
            columnMenu={ColumnMenu} // Asegura que el menú sea proporcionado
            field="asignado"
            title="Asignado"
            cells={{ data: AsignadoCellUlt }}
            minResizableWidth={100}
            width="210px"
          />

          <Column
            headerClassName="custom-header-class"
            field="ofJ_DERIVACIONES"
            title="Derivaciones"
            minResizableWidth={100}
            width="160px"
            groupable={false}
            cells={{ data: RatingCell2 }}
          />
          <Column
            headerClassName="custom-header-class"
            field="tX_CARATULA"
            title="Caratula"
            columnMenu={ColumnMenu}
            minResizableWidth={50}
            width="270px"
            groupable={false}
          />
          <Column
            headerClassName="custom-header-class"
            field="tX_EXPEDIENTE"
            title="Expediente"
            minResizableWidth={100}
            width="200px"
            columnMenu={ColumnMenu}
            groupable={false}
          />
          <Column
            headerClassName="custom-header-class"
            field="tX_JUZGADO_NOMBRE"
            title="Juzgado"
            columnMenu={ColumnMenu}
            minResizableWidth={100}
            width="130px"
          />
          {/*  <Column
            headerClassName='custom-header-class'
            field='tX_AUTORIZA_NOMBRE'
            title='Autorizado'
            cell={NameCell}
            columnMenu={ColumnMenu}
            minResizableWidth={90}
            width='130'
          />*/}
          <Column
            headerClassName="custom-header-class"
            field="ofJ_ASIGNADO_ULT.fC_FECHA"
            title="Asignacion"
            width="140"
            columnMenu={ColumnMenu}
            format="{0:dd/MM/yyyy HH:mm}"
            cell={(props) => {
              // Si la fila es de encabezado de grupo, no renderizar contenido
              if (props.rowType === 'groupHeader') {
                return null;
              }
              const fechaAsig = new Date(props.dataItem?.ofJ_ASIGNADO_ULT?.fC_FECHA);
              return (
                <td>
                  {fechaAsig.toLocaleDateString('es-ES', {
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
            field="fC_FECHA_VTO"
            title="Vencimiento"
            width="100"
            groupable={true}
            columnMenu={ColumnMenu}
            format="{0:dd/MM/yyyy}"
            cells={{ data: (props) => <CustomDateCell {...props} /> }} // Pasar todas las props correctamente
          />

          <Column
            headerClassName="custom-header-class"
            title="Acciones"
            groupable={false}
            cells={{
              data: (props) => <AsignadoActionCell {...props} onAcctionSuccess={handleActionSuccess} />
            }}
            width="120px"
          />
        </Grid>
      </LocalizationProvider>
    </div>
  );
};

export default GridAsignado;
