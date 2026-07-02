
import { Vinculo, CrearVinculoDto, ActualizarVinculoDto } from '../models/vinculo';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class VinculoApi {


  async obtenerTodos(pageNumber: number = 1, pageSize: number = 10,filters: any): Promise<RespuestaAPI<Vinculo[]>> {
    const response = await apiClient.get<RespuestaAPI<Vinculo[]>>('/Vinculo', {
      params: {
        PageNumber: pageNumber,
        PageSize: pageSize,
        ...filters
      }
    });
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<Vinculo>> {
    const response = await apiClient.get<RespuestaAPI<Vinculo>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<Vinculo[]>> {
    const response = await apiClient.get<RespuestaAPI<Vinculo[]>>('/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<Vinculo[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<Vinculo[]>>('/Vinculo/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<Vinculo[]>>(`/Vinculo/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(vinculo: CrearVinculoDto): Promise<RespuestaAPI<Vinculo>> {
    const config = vinculo instanceof FormData 
      ? { headers: { 'Content-Type': undefined } } 
      : {};
    const response = await apiClient.post<RespuestaAPI<Vinculo>>('/Vinculo', vinculo,config);
    return response.data;
  }

  async actualizar(id: number, vinculo: ActualizarVinculoDto): Promise<RespuestaAPI<Vinculo>> {
    const config = vinculo instanceof FormData 
    ? { headers: { 'Content-Type': undefined } } 
    : {};
    const response = await apiClient.put<RespuestaAPI<Vinculo>>(`/Vinculo/${id}`, vinculo,config);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/Vinculo/${id}`);
    return response.data;
  }
}

export const vinculoApi = new VinculoApi();