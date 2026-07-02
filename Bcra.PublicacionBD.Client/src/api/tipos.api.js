import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const GetTipos = async (token) => {
  return [
    {
      cD_ID: 1,
      tX_DESCRIPCION: 'Informativo',
      tX_ACRONIMO: 'INF',
      fL_NOTIFICA: true,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 2,
      tX_DESCRIPCION: 'Medida Cautelar',
      tX_ACRONIMO: 'MCA',
      fL_NOTIFICA: true,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 3,
      tX_DESCRIPCION: 'Levantamiento Medida Cautelar',
      tX_ACRONIMO: 'LMC',
      fL_NOTIFICA: true,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
  ];
};

export { GetTipos };
