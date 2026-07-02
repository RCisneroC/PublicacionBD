//require('dotenv').config({path: '../../.env'})
import axios from 'axios';
import { OficioDTO } from '../models/oficioDTO';
import { handleApiResponse } from '../utils/handleApiResponse';
import apiClient from './apiClient';

const GetEstados = async (token) => {
  return [
    {
      cD_ID: 1,
      nU_ORDEN: 1,
      tX_DESCRIPCION: 'Nuevo',
      fL_CIERRA: false,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 2,
      nU_ORDEN: 2,
      tX_DESCRIPCION: 'Asignado',
      fL_CIERRA: false,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 3,
      nU_ORDEN: 3,
      tX_DESCRIPCION: 'Respondio',
      fL_CIERRA: false,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 4,
      nU_ORDEN: 4,
      tX_DESCRIPCION: 'Archivado',
      fL_CIERRA: true,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
    {
      cD_ID: 5,
      nU_ORDEN: 5,
      tX_DESCRIPCION: 'Rechazado',
      fL_CIERRA: true,
      ofJ_OFICIOS: [],
      ofJ_OFICIOS_HISTORIAL: [],
    },
  ];
};

export { GetEstados };
