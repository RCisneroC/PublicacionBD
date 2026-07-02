
import { Tema, CrearTemaDto, ActualizarTemaDto } from '../models/tema';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';



export class TemaApi {

  async obtenerTodos(pageNumber: number = 1, pageSize: number = 10): Promise<RespuestaAPI<Tema[]>> {
    const response = await apiClient.get<RespuestaAPI<Tema[]>>('/Temas', {
      params: {
        PageNumber: pageNumber,
        PageSize: pageSize
      }
    });
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<Tema>> {
    const response = await apiClient.get<RespuestaAPI<Tema>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<Tema[]>> {
    const response = await apiClient.get<RespuestaAPI<Tema[]>>('/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<Tema[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<Tema[]>>('/Temas/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<Tema[]>>(`/Temas/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(tema: CrearTemaDto): Promise<RespuestaAPI<Tema>> {
    const response = await apiClient.post<RespuestaAPI<Tema>>('/Temas', tema);
    return response.data;
  }

  async actualizar(id: number, tema: ActualizarTemaDto): Promise<RespuestaAPI<Tema>> {
    const response = await apiClient.put<RespuestaAPI<Tema>>(`/Temas/${id}`, tema);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/Temas/${id}`);
    return response.data;
  }
}

export const temaApi = new TemaApi();