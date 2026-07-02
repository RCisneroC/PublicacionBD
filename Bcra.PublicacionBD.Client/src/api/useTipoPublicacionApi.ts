import axios, { AxiosInstance } from 'axios';
import { TipoPublicacion, CrearTipoPublicacionDto, ActualizarTipoPublicacionDto } from '../models/tipoPublicacion';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class TipoPublicacionApi {

  async obtenerTodos(): Promise<RespuestaAPI<TipoPublicacion[]>> {
    const response = await apiClient.get<RespuestaAPI<TipoPublicacion[]>>('/TipoPublicacion');
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<TipoPublicacion>> {
    const response = await apiClient.get<RespuestaAPI<TipoPublicacion>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<TipoPublicacion[]>> {
    const response = await apiClient.get<RespuestaAPI<TipoPublicacion[]>>('/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<TipoPublicacion[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<TipoPublicacion[]>>('/TipoPublicacion/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<TipoPublicacion[]>>(`/TipoPublicacion/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(tipoPublicacion: CrearTipoPublicacionDto): Promise<RespuestaAPI<TipoPublicacion>> {
    const response = await apiClient.post<RespuestaAPI<TipoPublicacion>>('/TipoPublicacion', tipoPublicacion);
    return response.data;
  }

  async actualizar(id: number, tipoPublicacion: ActualizarTipoPublicacionDto): Promise<RespuestaAPI<TipoPublicacion>> {
    const response = await apiClient.put<RespuestaAPI<TipoPublicacion>>(`/TipoPublicacion/${id}`, tipoPublicacion);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/TipoPublicacion/${id}`);
    return response.data;
  }
}

export const tipoPublicacionApi = new TipoPublicacionApi();