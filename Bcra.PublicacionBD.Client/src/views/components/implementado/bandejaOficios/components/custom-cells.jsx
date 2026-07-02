import * as React from 'react';
import { Badge, BadgeContainer } from '@progress/kendo-react-indicators';
import { GridColumnMenuSort, GridColumnMenuFilter, GridColumnMenuGroup } from '@progress/kendo-react-grid';
import Tooltip from '@mui/material/Tooltip';
import ReactQuill from 'react-quill';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useState } from 'react';
import { IconButton, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import ViewModal from '../modals/ViewModal';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { descargarArchivoNombrado } from '../../../../../api/archivo.api';
import { getMimeType } from '../../../../../utils/methos';
import '../../../../../themes/Kendo/style.scss';
import { useTheme } from '@mui/material/styles';

export const BadgeCell = (props) => {
  const { dataItem } = props;
  const isOnline = dataItem.is_online;
  return (
    <td {...props.tdProps}>
      <BadgeContainer>
        {isOnline ? (
          <Badge size="small" themeColor="success" cutoutBorder={true}>
            <span>Online</span>
          </Badge>
        ) : (
          <Badge
            size="small"
            align={{
              vertical: 'bottom',
              horizontal: 'end'
            }}
            themeColor="error"
            cutoutBorder={true}
          >
            <span>Offline</span>
          </Badge>
        )}
      </BadgeContainer>
    </td>
  );
};
// BadgeCell: Muestra si el usuario está online u offline con un badge de color

export const BudgetCell = (props) => {
  const { dataItem } = props;
  if (dataItem && dataItem.target !== undefined) {
    const budget = dataItem.target;
    const formattedBudget = `$${budget.toFixed(3)}`;
    return <td {...props.tdProps}>{formattedBudget}</td>;
  }
  return <td {...props.tdProps}>-</td>;
};

// BudgetCell: Muestra el presupuesto formateado
export const ColumnMenu = (props) => {
  return (
    <div>
      <GridColumnMenuSort {...props} />
      <GridColumnMenuFilter {...props} />
      {/*<GridColumnMenuGroup {...props} /> */}
    </div>
  );
};

export const RatingCell2 = (props) => {
  const theme = useTheme();
  const field = props.field || '';
  const value = props.dataItem[field];
  if (props.rowType === 'groupHeader') {
    return null;
  }

  if (props.rowType === 'data') {
    const derivaciones = props.dataItem.ofJ_DERIVACIONES || [];
    // Agrupamos derivaciones por UO o persona
    const uniqueDerivaciones = new Map();
    derivaciones.forEach((item) => {
      console.log('item.fC_FECHA_RTA:' + item.fC_FECHA_RTA);
      if (item.cD_UO) {
        // Agrupamos por UO
        const uoId = item.cD_UO.cD_UO_ID;
        const yaRespondido = uniqueDerivaciones.get(uoId)?.respondido || false; // Si ya hay una respondida, mantener true
        uniqueDerivaciones.set(uoId, {
          tipo: 'UO',
          descripcion: item.cD_UO.tX_DESCRIPCION,
          respondido: yaRespondido || !!item.fC_FECHA_RTA // ✅ Si alguna respondida, queda en true
        });
      } else if (item.cD_LEGAJO) {
        // Agrupamos por persona
        uniqueDerivaciones.set(item.cD_ID, {
          tipo: 'Persona',
          nombreCompleto: `${item.cD_LEGAJO.tX_APELLIDO}, ${item.cD_LEGAJO.tX_NOMBRE}`,
          respondido: item.fC_FECHA_RTA == null ? false : true
        });
      }
    });

    // Total derivaciones únicas
    const totalItems = uniqueDerivaciones.size;

    // Total derivaciones respondidas
    const totalResponded = Array.from(uniqueDerivaciones.values()).filter((item) => item.respondido).length;

    // Generar contenido para el Tooltip en formato de lista
    const tooltipContent = (
      <ul style={{ margin: 0, paddingLeft: '20px' }}>
        {Array.from(uniqueDerivaciones.values()).map((item, index) => (
          <li
            key={index}
            style={{
              marginBottom: '4px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {item.tipo === 'UO' ? (
              <>
                <BusinessIcon
                  style={{
                    marginRight: '8px',
                    color: theme.palette.secondaryDark
                  }}
                />
                {item.descripcion} {item.respondido ? '(Respondido)' : '(Pendiente)'}
              </>
            ) : (
              <>
                <PersonIcon
                  style={{
                    marginRight: '8px',
                    color: theme.palette.secondaryDark
                  }}
                />
                {item.nombreCompleto} {item.respondido ? '(Respondido)' : '(Pendiente)'}
              </>
            )}
          </li>
        ))}
      </ul>
    );

    // Calculamos el progreso
    const progress = totalItems > 0 ? (totalResponded / totalItems) * 100 : 0;

    // Renderizamos la barra de progreso
    let content = (
      <td colSpan={props.colSpan} role={'gridcell'} aria-colindex={props.ariaColumnIndex} aria-selected={props.isSelected}>
        {totalItems > 0 ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            {/* Tooltip con los detalles */}
            <Tooltip title={tooltipContent}>
              <div
                style={{
                  width: '150px', // Más ancha
                  height: '15px', // Barra más alta
                  backgroundColor: theme.palette.grey[300], // Color de fondo de la barra
                  borderRadius: '6px', // Borde redondeado
                  position: 'relative',
                  marginRight: '10px'
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    backgroundColor: progress > 0 ? theme.palette.secondary.main : theme.palette.grey[300], // Color de progreso
                    borderRadius: '6px', // Borde redondeado
                    textAlign: 'center',
                    color: 'white',
                    fontSize: '12px',
                    lineHeight: '15px' // Centrar verticalmente el texto
                  }}
                >
                  {progress.toFixed(0)}% {/* Mostrar el porcentaje */}
                </div>
              </div>
            </Tooltip>
            {totalResponded} de {totalItems}
          </div>
        ) : (
          <span
            style={{
              color: theme.palette.grey[300],
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%'
            }}
          >
            Sin derivaciones
          </span>
        )}
      </td>
    );

    return props.render ? props.render.call(undefined, content, props) : content;
  } else {
    return null;
  }
};

export const FileLinkCell = (props) => {
  const { dataItem, showSnackbar, rowType } = props;
  const files = dataItem.ofJ_ARCHIVO;

  if (rowType === 'groupHeader') {
    return null; // No renderizar contenido en las filas de encabezado de grupo
  }

  const handleDownload = async (file) => {
    debugger;
    try {
      const response = await descargarArchivoNombrado(file.cD_ID);
      if (!response || !response.result || !response.result.fileContents) {
        throw new Error('No se recibió ningún contenido del archivo');
      }
      const fileContents = response.result.fileContents;
      const fileName = response.result.fileDownloadName;

      // Decodifica el contenido del archivo de base64
      const byteCharacters = atob(fileContents);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);

      // Obtiene la extensión del archivo
      const extension = file.tX_NOMBRE.split('.').pop().toLowerCase();
      const mimeType = getMimeType(extension);

      // Crea el Blob con el tipo MIME correcto
      const blob = new Blob([byteArray], { type: mimeType });
      const url = window.URL.createObjectURL(blob);

      //let fileName = file.tX_NOMBRE.split('\\').pop();
      //fileName = fileName.replace(/^\d+_/, '');
      const archOficioTipos = {
        1: 'Recibo',
        2: 'Oficio',
        3: 'RespuestaDerivacion',
        4: 'RespuestaNota',
        5: 'Providencia'
      };

      //let fileName =
      //file.cD_OFICIO_ID + '_' + archOficioTipos[file.cD_TIPO_ID] || 'Archivo';

      if (extension === 'pdf') {
        // Abre el archivo PDF en una nueva pestaña

        // Crear un enlace invisible para abrir el archivo con un nombre específico
        const newWindow = window.open(url, '_blank');
        if (!newWindow) {
          showSnackbar.current.showSnackbar('error', 'El navegador bloqueó la ventana emergente.');
          return;
        }

        newWindow.onload = () => {
          const a = document.createElement('a');
          a.href = url;
          a.download = fileName;
          a.click();

          // Limpieza después de la descarga
          window.URL.revokeObjectURL(url);
        };
        showSnackbar.current.showSnackbar('success', `El archivo ${fileName} se abrió correctamente.`);
      } else {
        // Pregunta si el usuario desea descargar archivos que no son PDF
        const confirmDownload = window.confirm(`El archivo no se puede abrir en una pestaña. ¿Desea descargarlo?`);
        if (confirmDownload) {
          // Descarga el archivo
          const link = document.createElement('a');
          link.href = url;
          link.setAttribute('download', fileName);
          document.body.appendChild(link);
          link.click();
          link.remove();
          showSnackbar.current.showSnackbar('success', `El archivo ${fileName} fue descargado correctamente.`);
        } else {
          showSnackbar.current.showSnackbar('info', 'Descarga cancelada por el usuario.');
        }
      }
    } catch (error) {
      console.error('Error al descargar el archivo:', error);
      showSnackbar.current.showSnackbar('error', 'Error al descargar el archivo: ' + error.message);
    }
  };

  if (files && files.length > 0) {
    const filteredFiles = files.filter((file) => file.cD_TIPO_ID === 1 || file.cD_TIPO_ID === 2);
    return (
      <td style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}>
        {filteredFiles.map((file, index) => (
          <Tooltip key={index} title={file.cD_TIPO_ID === 1 ? 'Recibo' : 'Oficio'}>
            <span key={index} onClick={() => handleDownload(file)} style={{ cursor: 'pointer', color: 'blue' }}>
              <AttachFileIcon />
            </span>
          </Tooltip>
        ))}
      </td>
    );
  }
  return <td style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}> N/A</td>;
};

export const CustomDateCell = (props) => {
  const theme = useTheme();
  const { dataItem, rowType } = props; // Aseguramos que rowType venga de props correctamente

  // Verificar si la fila es un encabezado de grupo
  if (rowType === 'groupHeader') {
    return null; // No renderizar contenido en las filas de encabezado de grupo
  }

  // Validar si dataItem existe antes de acceder a fC_FECHA_VTO
  const fechaVto = dataItem?.fC_FECHA_VTO ? new Date(dataItem.fC_FECHA_VTO) : null;
  const today = new Date();

  // Determinar el color del texto según la proximidad a la fecha de vencimiento
  let textColor = theme.palette.success.dark; // Verde por defecto

  if (fechaVto) {
    const daysDifference = Math.ceil((fechaVto - today) / (1000 * 60 * 60 * 24));

    if (daysDifference <= 0) {
      textColor = theme.palette.error.main; // Rojo: vencido
    } else if (daysDifference <= 3) {
      textColor = theme.palette.orange.main; // Naranja: próximo a vencer
    } else if (daysDifference <= 7) {
      textColor = theme.palette.warning.dark; // Amarillo: vence en menos de una semana
    }
  }

  return (
    <td
      style={{
        color: textColor,
        fontWeight: 500,
        padding: '8px',
        textAlign: 'center'
      }}
    >
      {fechaVto
        ? fechaVto.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          })
        : 'Sin fecha'}
    </td>
  );
};

export default CustomDateCell;

export const NameCell = (props) => {
  const { dataItem, rowType } = props;
  const fullName = `${dataItem.tX_AUTORIZA_APELLIDO} ${dataItem.tX_AUTORIZA_NOMBRE}`;

  // Verificar si la fila es un encabezado de grupo
  if (rowType === 'groupHeader') {
    return null; // No renderizar nada para filas de encabezado de grupo
  }

  return (
    <td>
      <PersonIcon
        style={{
          verticalAlign: 'middle',
          marginRight: '2px',
          fontSize: '16px'
        }}
      />
      {fullName}
    </td>
  );
};

export const TooltipCell = (props) => {
  const theme = useTheme();
  const { dataItem, field, tooltipField, rowType } = props;

  // Verificar si la fila es un encabezado de grupo
  if (rowType === 'groupHeader') {
    return null; // No renderizar nada para filas de encabezado de grupo
  }
  // Función para acceder a campos anidados
  const getValue = (obj, path) => path.split('.').reduce((value, key) => value && value[key], obj);

  const value = getValue(dataItem, field);
  const tooltipValue = getValue(dataItem, tooltipField);

  let avatarColor = theme.palette.common.black;

  // Determinar el color del avatar según el valor
  switch (value) {
    case 'INF':
      avatarColor = theme.palette.primary.light; // Color para INF
      break;
    case 'MCA':
      avatarColor = theme.palette.secondary.main; // Color para MCA
      break;
    case 'LMC':
      avatarColor = theme.palette.primary.main; // Color para LMC'
      break;
    default:
      break;
  }

  return (
    <td style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}>
      <Tooltip title={tooltipValue} arrow>
        {/*<Avatar sx={{ width: 60, height: 30, bgcolor: avatarColor }}><Typography variant="body2" sx={{ fontSize: '0.8rem', fontWeight: 'bold' }}>{value}</Typography></Avatar>*/}
        <Stack spacing={1} alignItems="center">
          <Stack direction="row" spacing={1}>
            <Chip label={value} sx={{ width: 60, height: 25, bgcolor: avatarColor }} />
          </Stack>
        </Stack>
      </Tooltip>
    </td>
  );
};

const capitalizeFirstLetter = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};
export const AsignadoCell = (props) => {
  const { ofJ_ASIGNADO } = props.dataItem;

  // Comprobamos si ofJ_ASIGNADO es un array válido y tiene al menos un elemento
  const asignadoItem = Array.isArray(ofJ_ASIGNADO) && ofJ_ASIGNADO[0] ? ofJ_ASIGNADO[0] : null;

  if (asignadoItem && asignadoItem.cD_UO) {
    // Si existe la propiedad cD_UO, mostramos la descripción
    return (
      <td>
        <BusinessIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
        {asignadoItem.cD_UO.tX_DESCRIPCION}
      </td>
    );
  } else if (asignadoItem) {
    // Verificar si alguno de los campos necesarios está ausente
    if (!asignadoItem.cD_LEGAJO?.tX_APELLIDO || !asignadoItem.cD_LEGAJO.tX_NOMBRE || !asignadoItem.cD_LEGAJO.cD_ID_LEGAJO) {
      return (
        <td>
          <PersonIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
          N/A
        </td>
      );
    }

    // Si todos los campos necesarios están presentes
    const apellido = capitalizeFirstLetter(asignadoItem.cD_LEGAJO.tX_APELLIDO);
    const primerNombre = capitalizeFirstLetter(asignadoItem.cD_LEGAJO.tX_NOMBRE.split(' ')[0]);
    const legajo = `${apellido}, ${primerNombre} (${asignadoItem.cD_LEGAJO.cD_ID_LEGAJO})`;

    return (
      <td>
        <PersonIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
        {legajo}
      </td>
    );
  }
};

export const AsignadoCellUlt = (props) => {
  const field = props.field || '';
  const value = props.dataItem[field];
  if (props.rowType === 'groupHeader') {
    return null;
  }
  const asignado = props.dataItem.asignado || 'N/A'; // Usa el campo preprocesado
  const icon =
    asignado === 'N/A' ? (
      <PersonIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
    ) : asignado.includes('(') ? (
      <PersonIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
    ) : (
      <BusinessIcon style={{ verticalAlign: 'middle', marginRight: '2px' }} />
    );

  return (
    <td>
      {icon}
      {asignado}
    </td>
  );
};

export const AsignadoActionCell = (props, onAcctionSuccess) => {
  const theme = useTheme();
  const field = props.field || '';
  const value = props.dataItem[field];
  if (props.rowType === 'groupHeader') {
    return null;
  }

  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState(null);

  const handlerOnAssignSuccess = (data) => {
    //console.log('DATA: ' + JSON.parse(data))
    const actionType = 'assign';
    data = {
      ...data, // Supongamos que props.dataItem contiene la fila de datos actual
      actionType // Añade el tipo de acción
    };
    props.onAcctionSuccess(data);
  };

  const handlerOnExpirationSuccess = (data) => {
    //console.log('DATA: ' + JSON.parse(data))
    const actionType = 'expiration';
    data = {
      ...data, // datos actualizados
      actionType // Añade el tipo de acción
    };
    props.onAcctionSuccess(data);
  };

  // Estados para controlar la apertura y cierre de cada modal
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [assingModalOpen, setAssingModalOpen] = useState(false);
  const [expirationModalOpen, setExpirationModalOpen] = useState(false);

  // Funciones para abrir cada modal
  const handleViewOpen = () => setViewModalOpen(true);
  const handleAssingOpen = () => setAssingModalOpen(true);
  const handleExpirationOpen = () => setExpirationModalOpen(true);

  // Funciones para cerrar cada modal
  const handleViewClose = () => setViewModalOpen(false);
  const handleAssingClose = () => {
    setAssingModalOpen(false);
  };
  const handleExpirationClose = () => {
    setExpirationModalOpen(false);
  };

  // Función para manejar la acción de ver (View)
  const handleView = () => {
    console.log('View action', props.dataItem);
    setSelectedData(props.dataItem); // Establece los datos seleccionados en el estado
    handleViewOpen(); // Abre el modal de asignación
  };

  // Función para manejar la acción de asignar (Assign)
  const handleAssign = () => {
    console.log('Assign action', props.dataItem);
    setSelectedData(props.dataItem);
    handleAssingOpen();
  };

  const handleExpiration = () => {
    console.log('Expiration action', props.dataItem);
    setSelectedData(props.dataItem);
    handleExpirationOpen();
  };

  return (
    <td style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}>
      {/* Botones de acción */}
      <Tooltip title="Detalles">
        <IconButton onClick={handleView} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Ver detalles">
          <VisibilityIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Asignar">
        <IconButton onClick={handleAssign} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Asignar">
          <AssignmentIndIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Vencimiento">
        <IconButton onClick={handleExpiration} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Vencimiento">
          <EditCalendarIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      {/* Renderización de los modales */}
      <ViewModal open={viewModalOpen} onClose={handleViewClose} data={selectedData} />
      <ViewModal open={assingModalOpen} onClose={handleAssingClose} data={selectedData} onAcctionSuccess={handlerOnAssignSuccess} />
      <ViewModal
        open={expirationModalOpen}
        onClose={handleExpirationClose}
        data={selectedData}
        onAcctionSuccess={handlerOnExpirationSuccess}
      />
    </td>
  );
};

export const RespuestaCell = (props) => {
  const field = props.field || '';
  const value = props.dataItem[field];

  if (props.rowType === 'groupHeader') {
    return null; // No renderizar nada para encabezados de grupo
  }

  return (
    <td>
      <Tooltip
        title={
          <div style={{ maxWidth: 300 }}>
            {/* Renderiza el contenido HTML interpretado */}
            <ReactQuill
              value={value || ''}
              readOnly={true}
              theme="bubble" // Tema ligero y solo lectura
            />
          </div>
        }
        arrow
        placement="top"
      >
        <div
          style={{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: '150px', // Limita el ancho de la celda
            cursor: 'pointer'
          }}
        >
          {value}
        </div>
      </Tooltip>
    </td>
  );
};

// Render personalizado para fechas formateadas
export const CenterCell = (props) => {
  return (
    <td className="k-cell-align-center">
      {' '}
      {props.dataItem[props.field] == null || props.dataItem[props.field] === '' ? '-' : props.dataItem[props.field]}
    </td>
  );
};

// eslint-disable-next-line react/display-name
export const DateCenterCell = (originalField) => (props) => (
  <td className="k-cell-align-center">{(props && props.dataItem && props.dataItem[originalField]) || '-'}</td>
);

// Render personalizado para montos
export const MontosCell = (props) => {
  const value = props.dataItem[props.field];
  return (
    <td className="k-cell-align-right">
      {typeof value === 'number'
        ? value === 0
          ? '-'
          : value.toLocaleString('es-AR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })
        : value}
    </td>
  );
};

export const EntradaActionCell = (props, onAcctionSuccess) => {
  const theme = useTheme();

  if (props.rowType === 'groupHeader') {
    return null;
  }
  const [open, setOpen] = useState(false);
  const [selectedData, setSelectedData] = useState(null);

  const handlerOnAssignSuccess = (data) => {
    //console.log('DATA: ' + JSON.parse(data))
    const actionType = 'assign';
    data = {
      ...props.dataItem, // Supongamos que props.dataItem contiene la fila de datos actual
      actionType // Añade el tipo de acción
    };
    props.onAcctionSuccess(data);
  };

  const handlerOnRejectSuccess = (data) => {
    //console.log('DATA: ' + JSON.parse(data))
    const actionType = 'reject';
    data = {
      ...props.dataItem, // Supongamos que props.dataItem contiene la fila de datos actual
      actionType // Añade el tipo de acción
    };
    props.onAcctionSuccess(data);
  };

  const handlerOnReferSuccess = (data) => {
    //console.log('DATA: ' + JSON.parse(data))
    const actionType = 'refer';
    data = {
      ...props.dataItem, // Supongamos que props.dataItem contiene la fila de datos actual
      actionType // Añade el tipo de acción
    };
    props.onAcctionSuccess(data);
  };

  // Estados para controlar la apertura y cierre de cada modal
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [assingModalOpen, setAssingModalOpen] = useState(false);
  const [referModalOpen, setReferModalOpen] = useState(false);

  // Funciones para abrir cada modal
  const handleViewOpen = () => setViewModalOpen(true);
  const handleRejectOpen = () => setRejectModalOpen(true);
  const handleAssingOpen = () => setAssingModalOpen(true);
  const handleReferOpen = () => setReferModalOpen(true);

  // Funciones para cerrar cada modal
  const handleViewClose = () => setViewModalOpen(false);
  const handleRejectClose = () => setRejectModalOpen(false);
  const handleAssingClose = () => {
    setAssingModalOpen(false);
  };
  const handleReferClose = () => setReferModalOpen(false);

  // Función para manejar la acción de ver (View)
  const handleView = () => {
    console.log('View action', props.dataItem);
    setSelectedData(props.dataItem); // Establece los datos seleccionados en el estado
    handleViewOpen(); // Abre el modal de asignación
  };

  // Función para manejar la acción de asignar (Assign)
  const handleAssign = () => {
    console.log('Assign action', props.dataItem);
    setSelectedData(props.dataItem);
    handleAssingOpen();
  };

  // Función para manejar la acción de rechazar (Reject)
  const handleReject = () => {
    console.log('Reply action', props.dataItem);
    setSelectedData(props.dataItem);
    handleRejectOpen();
  };

  const handleRefer = () => {
    console.log('Refer action', props.dataItem);
    setSelectedData(props.dataItem);
    handleReferOpen();
  };

  return (
    <td style={{ padding: 0, verticalAlign: 'middle', textAlign: 'center' }}>
      {/* Botones de acción */}
      <Tooltip title="Detalles">
        <IconButton onClick={handleView} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Ver detalles">
          <VisibilityIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Asignar">
        <IconButton onClick={handleAssign} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Asignar">
          <AssignmentIndIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      <Tooltip title="Derivar">
        <IconButton onClick={() => handleRefer('refer')} size="small" sx={{ p: 0.5, color: theme.palette.primary.main }} aria-label="Derivar">
          <PersonAddAlt1Icon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Rechazar">
        <IconButton onClick={handleReject} size="small" sx={{ p: 0.5, color: theme.palette.secondary.main }} aria-label="Rechazar">
          <ThumbDownIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      {/* Renderización de los modales */}
      <ViewModal open={viewModalOpen} onClose={handleViewClose} data={selectedData} />
      <ViewModal open={assingModalOpen} onClose={handleAssingClose} data={selectedData} onAcctionSuccess={handlerOnAssignSuccess} />
      <ViewModal open={rejectModalOpen} onClose={handleRejectClose} data={selectedData} onAcctionSuccess={handlerOnRejectSuccess} />
      <ViewModal open={referModalOpen} onClose={handleReferClose} data={selectedData} onAcctionSuccess={handlerOnReferSuccess} />
    </td>
  );
};
