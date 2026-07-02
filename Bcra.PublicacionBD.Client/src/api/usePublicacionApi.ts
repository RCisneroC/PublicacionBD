import axios, { AxiosInstance } from 'axios';
import { Publicacion, CrearPublicacionDto, ActualizarPublicacionDto } from '../models/publicacion';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class PublicacionApi {
 

 

  // async obtenerTodos(pageNumber: number = 1, pageSize: number = 10,filters): Promise<RespuestaAPI<Publicacion[]>> {
  //   const response = await apiClient.get<RespuestaAPI<Publicacion[]>>('/Publicaciones', {
  //     params: {
  //       PageNumber: pageNumber,
  //       PageSize: pageSize,
  //       ...filters
  //     }
  //   });
  //   return response.data;
  // }

  async obtenerTodos(pageNumber: number = 1, pageSize: number = 10, filters: any): Promise<RespuestaAPI<Publicacion[]>> {
    const response = await apiClient.get<RespuestaAPI<Publicacion[]>>('/Publicaciones', {
      params: {
        PageNumber: pageNumber,
        PageSize: pageSize,
        ...filters // Usamos el spread operator (...) para enviar search, cdTema, etc. directamente
      }
    });
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<Publicacion>> {
    const response = await apiClient.get<RespuestaAPI<Publicacion>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<Publicacion[]>> {
    const response = await apiClient.get<RespuestaAPI<Publicacion[]>>('/Publicaciones/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<Publicacion[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<Publicacion[]>>('/Publicaciones/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(titulo: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<Publicacion[]>>(`/Publicaciones/buscar`, {
      params: { titulo: titulo }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(publicacion: CrearPublicacionDto): Promise<RespuestaAPI<Publicacion>> {
    const response = await apiClient.post<RespuestaAPI<Publicacion>>('/Publicaciones', publicacion);
    return response.data;
  }

  async actualizar(id: number, publicacion: ActualizarPublicacionDto): Promise<RespuestaAPI<Publicacion>> {
    const response = await apiClient.put<RespuestaAPI<Publicacion>>(`/Publicaciones/${id}`, publicacion);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/Publicaciones/${id}`);
    return response.data;
  }
}

export const publicacionApi = new PublicacionApi();