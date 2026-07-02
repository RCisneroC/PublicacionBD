import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const GetAllExpediente = async () => {
  const response = await apiClient.get('/Expedientes', { service: 'def' });
  return handleApiResponse(response);
};

const GetExpedienteFilter = async (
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

  const response = await apiClient.get('/Expedientes', { params, service: 'def' });
  return handleApiResponse(response);
};

export { GetAllExpediente, GetExpedienteFilter };
