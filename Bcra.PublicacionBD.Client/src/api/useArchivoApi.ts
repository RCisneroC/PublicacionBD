
import { Archivo } from '../models/archivo';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';
const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'https://localhost:7035/api';
//const API_BASE_URL = 'http://localhost:4000';
export class ArchivoApi {

  
  async obtenerPorId(vinculoId: number, archivoId: number): Promise<RespuestaAPI<any>> {
    // const response = await apiClient.get<RespuestaAPI<Archivo>>(`/Archivo/${id}`);
    // return response.data;

    const response = await apiClient.get<RespuestaAPI<any>>(
      `/Vinculo/Vinculo/${vinculoId}/Archivo/${archivoId}/Json`
    );
    return response.data;
  }

  async obtenerArchivoPorVinculo(vinculoId: number, archivoId: number): Promise<RespuestaAPI<any>> {
    // Ajustamos la ruta para que apunte al nuevo endpoint del controlador
    const response = await apiClient.get<RespuestaAPI<any>>(
      `/Vinculo/${vinculoId}/Archivo/${archivoId}/Json`
    );
    return response.data;
  }
}
export const archivoApi = new ArchivoApi();