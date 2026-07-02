
import { TipoArticulo, CrearTipoArticuloDto, ActualizarTipoArticuloDto } from '../models/tipoArticulo';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class TipoArticuloApi {

  async obtenerTodos(): Promise<RespuestaAPI<TipoArticulo[]>> {
    const response = await apiClient.get<RespuestaAPI<TipoArticulo[]>>('/TipoArticulo');
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<TipoArticulo>> {
    const response = await apiClient.get<RespuestaAPI<TipoArticulo>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<TipoArticulo[]>> {
    const response = await apiClient.get<RespuestaAPI<TipoArticulo[]>>('/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<TipoArticulo[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<TipoArticulo[]>>('/TipoArticulo/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<TipoArticulo[]>>(`/TipoArticulo/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(tipoArticulo: CrearTipoArticuloDto): Promise<RespuestaAPI<TipoArticulo>> {
    const response = await apiClient.post<RespuestaAPI<TipoArticulo>>('/TipoArticulo', tipoArticulo);
    return response.data;
  }

  async actualizar(id: number, tipoArticulo: ActualizarTipoArticuloDto): Promise<RespuestaAPI<TipoArticulo>> {
    const response = await apiClient.put<RespuestaAPI<TipoArticulo>>(`/TipoArticulo/${id}`, tipoArticulo);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/TipoArticulo/${id}`);
    return response.data;
  }
}

export const tipoArticuloApi = new TipoArticuloApi();