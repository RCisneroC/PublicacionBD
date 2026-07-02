
import { Afiliacion, CrearAfiliacionDto, ActualizarAfiliacionDto } from '../models/afiliacion';
import { RespuestaAPI } from "../models/RespuestaAPI";
import apiClient from './apiClient';

export class AfiliacionApi {


  async obtenerTodos(pageNumber: number = 1, pageSize: number = 10): Promise<RespuestaAPI<Afiliacion[]>> {
    const response = await apiClient.get<RespuestaAPI<Afiliacion[]>>('/Afiliaciones',{
    params: {
      PageNumber: pageNumber,
      PageSize: pageSize
    }
  });
  return response.data;
}
  


//   async obtenerTodos(pageNumber: number = 1, pageSize: number = 10): Promise<RespuestaAPI<Afiliacion[]>> {
//     const response = await apiClient.get<RespuestaAPI<Afiliacion[]>>('/Afiliaciones', {
//       params: {
//         PageNumber: pageNumber,
//         PageSize: pageSize
//       }
//     });
//     return response.data;
//   }

  async obtenerPorId(id: number): Promise<RespuestaAPI<Afiliacion>> {
    const response = await apiClient.get<RespuestaAPI<Afiliacion>>(`/${id}`);
    return response.data;
  }

  async obtenerActivos(): Promise<RespuestaAPI<Afiliacion[]>> {
    const response = await apiClient.get<RespuestaAPI<Afiliacion[]>>('/Afiliaciones/activos');
    return response.data;
  }

  async buscar(termino?: string): Promise<RespuestaAPI<Afiliacion[]>> {
    const params = termino ? { termino } : {};
    const response = await apiClient.get<RespuestaAPI<Afiliacion[]>>('/Afiliaciones/buscar', { params });
    return response.data;
  }

  
  async verificarNombre(nombre: string): Promise<boolean> {
    const response = await apiClient.get<RespuestaAPI<Afiliacion[]>>(`/Afiliaciones/buscar`, {
      params: { termino: nombre }
    });
  
    // Verificamos que data y result existan antes de la lógica
    if (!response.data || !response.data.result) {
      return false;
    }
  
    return response.data.result.length > 0;
  }

  async crear(afiliacion: CrearAfiliacionDto): Promise<RespuestaAPI<Afiliacion>> {
    const response = await apiClient.post<RespuestaAPI<Afiliacion>>('/Afiliaciones', afiliacion);
    return response.data;
  }

  async actualizar(id: number, afiliacion: ActualizarAfiliacionDto): Promise<RespuestaAPI<Afiliacion>> {
    const response = await apiClient.put<RespuestaAPI<Afiliacion>>(`/Afiliaciones/${id}`, afiliacion);
    return response.data;
  }

  async eliminar(id: number): Promise<RespuestaAPI<boolean>> {
    const response = await apiClient.delete<RespuestaAPI<boolean>>(`/Afiliaciones/${id}`);
    return response.data;
  }
}

export const afiliacionApi = new AfiliacionApi();