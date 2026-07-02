import axios, { AxiosInstance } from 'axios';
import { Autor, CrearAutorDto, ActualizarAutorDto } from '../models/autor';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class AutorApi {



  async obtenerTodos(pageNumber: number = 1, pageSize: number = 10): Promise<RespuestaAPI<Autor[]>> {
    const response = await apiClient.get<RespuestaAPI<Autor[]>>('/Autores', {
      params: {
        PageNumber: pageNumber,
        PageSize: pageSize
      }
    });
    return response.data;
  }

  async obtenerPorId(id: number): Promise<RespuestaAPI<Autor>> {
    const response = await apiClient.get<RespuestaAPI<Autor>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<Autor[]>> {
    const response = await apiClient.get<RespuestaAPI<Autor[]>>('/Autores/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<Autor[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<Autor[]>>('/Autores/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<Autor[]>>(`/Autores/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(autor: CrearAutorDto): Promise<RespuestaAPI<Autor>> {
    const response = await apiClient.post<RespuestaAPI<Autor>>('/Autores', autor);
    return response.data;
  }

  async actualizar(id: number, autor: ActualizarAutorDto): Promise<RespuestaAPI<Autor>> {
    const response = await apiClient.put<RespuestaAPI<Autor>>(`/Autores/${id}`, autor);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/Autores/${id}`);
    return response.data;
  }
}

export const autorApi = new AutorApi();