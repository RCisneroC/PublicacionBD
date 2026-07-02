import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';
//import { oficio } from '../utils/data/oficiosMock';

const addOficio = async (token, Oficio) => {
  const response = await apiClient.post('Oficios/add', Oficio, { service: 'api2' });
  return handleApiResponse(response);
};

const GetOficioByUid = async (token, uid) => {
  const response = await apiClient.get('Oficios/GetByUid', { params: { uid }, service: 'api2' });
  return handleApiResponse(response);
};

const GetCompleteById = async (id) => {
  const response = await apiClient.get('Oficios/GetCompleteById', { params: { id }, service: 'api2' });
  return handleApiResponse(response);
};

const GetAllOficio = async (token) => {
  const response = await apiClient.get('Oficios/GetOficios', { service: 'api2' });
  return handleApiResponse(response);
};

const GetOficioGeneral = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre
  };

  const response = await apiClient.get('Oficios/GetOficiosGeneralesByFilters', { params, service: 'api2' });
  return handleApiResponse(response);
};

const GetOficioAsignado = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre,
  vencimiento
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre,
    FC_FECHA_VTO: vencimiento
  };

  const response = await apiClient.get('Oficios/GetOficiosGeneralesByFilters', { params, service: 'api2' });
  return handleApiResponse(response);
};

const GetOficioArchivado = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre,
  parametrosPaginado
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre,
    ParametrosPag: parametrosPaginado
  };
  const response = await apiClient.post('Oficios/GetOficiosArchivadosByFilters', params, { service: 'api2' });
  return response;
};

const GetOficioTodos = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre,
  parametrosPaginado
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre,
    ParametrosPag: parametrosPaginado
  };
  const response = await apiClient.post('Oficios/GetOficiosTodosByFilters', params, { service: 'api2' });
  return response;
};

const GetMisOficios = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre,
  vencimiento,
  legajo
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre,
    FC_FECHA_VTO: vencimiento,
    CD_LEGAJO_ID: legajo
  };

  const response = await apiClient.get('Oficios/GetMisOficioByFilters', { params: params, service: 'api2' });
  return handleApiResponse(response);
};

const GetMisDerivaciones = async (token, estado, fechaDesde, FechaHasta, tipo, expediente, vencimiento, legajo, nroOficio) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    CD_LEGAJO_ID: legajo,
    FC_FECHA_VTO: vencimiento,
    NU_OFICIO: nroOficio
  };

  const response = await apiClient.get('Oficios/GetMisDerivacionesByFilters', { params: params, service: 'api2' });
  return handleApiResponse(response);
};

const GetMisMisRespuestasDerivaciones = async (token, estado, fechaDesde, FechaHasta, tipo, expediente, legajo, nroOficio) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    CD_LEGAJO_ID: legajo,
    NU_OFICIO: nroOficio
  };

  const response = await apiClient.get('Oficios/GetMisRespuestasDerivacionesByFilters', { params: params, service: 'api2' });
  return handleApiResponse(response);
};

const GetDerivaciones = async (
  token,
  estado,
  fechaDesde,
  FechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre,
  vencimiento,
  legajo,
  uos,
  legajos
) => {
  const params = {
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: FechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre,
    FC_FECHA_VTO: vencimiento,
    CD_LEGAJO_ID: legajo,
    CD_UO_IDS: uos,
    CD_LEGAJO_IDS: legajos
  };

  const response = await apiClient.get('Oficios/getderivacionesbyfilters', { params: params, service: 'api2' });
  return handleApiResponse(response);
};

const GetOficiosHistorial = async ({
  pageNumber = 1,
  pageSize = 10,
  legajoId = 0,
  estado,
  fechaDesde,
  fechaHasta,
  tipo,
  expediente,
  caratula,
  juzgado,
  nroOficio,
  reqApellido,
  reqDocumento,
  reqNombre
}) => {
  const params = {
    'ParametrosPage.PageNumber': pageNumber,
    'ParametrosPage.PageSize': pageSize,
    CD_LEGAJO_ID: legajoId,
    CD_TIPO_ID: tipo,
    CD_ESTADO_ID: estado,
    FC_FECHA_DESDE: fechaDesde,
    FC_FECHA_HASTA: fechaHasta,
    TX_EXPEDIENTE: expediente,
    TX_CARATULA: caratula,
    TX_JUZGADO: juzgado,
    NU_OFICIO: nroOficio,
    REQUERIDO_TX_APELLIDO: reqApellido,
    REQUERIDO_TX_DOCUMENTO: reqDocumento,
    REQUERIDO_TX_NOMBRE: reqNombre
  };

  const response = await apiClient.get('/OficiosHistorial/GetAllPaginadoByFilters', { params: params, service: 'api2' });
  return handleApiResponse(response);
};

const archivarOficio = async (archivado, parametrosPaginado) => {
  const payload = parametrosPaginado ? { ...archivado, ParametrosPag: parametrosPaginado } : archivado;
  const response = await apiClient.post('Oficios/Archivar', payload, { method: 'POST', service: 'api2' });
  return response;
};

const desArchivarOficio = async (archivado) => {
  const response = await apiClient.post('Oficios/DesArchivar', archivado, { method: 'POST', service: 'api2' });
  return handleApiResponse(response);
};

const rechazarOficio = async (rechazo) => {
  const response = await apiClient.post('Oficios/Rechazar', rechazo, { method: 'POST', service: 'api2' });
  return handleApiResponse(response);
};

const cambiarVencimientoOficio = async (nuevoVencimiento) => {
  const response = await apiClient.put('Oficios/CambiarVencimiento', nuevoVencimiento, { method: 'PUT', service: 'api2' });
  return handleApiResponse(response);
};

export {
  addOficio,
  GetOficioByUid,
  GetCompleteById,
  GetAllOficio,
  GetOficioGeneral,
  GetOficioAsignado,
  GetOficioArchivado,
  GetMisOficios,
  GetOficioTodos,
  GetMisDerivaciones,
  GetMisMisRespuestasDerivaciones,
  GetOficiosHistorial,
  archivarOficio,
  desArchivarOficio,
  rechazarOficio,
  cambiarVencimientoOficio,
  GetDerivaciones
};
