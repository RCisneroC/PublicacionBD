// Modelo principal de Seccion
export interface Seccion {
    cdSeccion: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
    creadoPor?: string;
    fechaCreacion: Date;
    modificadoPor?: string;
    fechaModificacion?: Date;
  }
  
  // DTO para crear seccion
  export interface CrearSeccionDto {
    txNombre: string;
    txDescripcion?: string;
    inActivo?: boolean;
  }
  
  // DTO para actualizar seccion
  export interface ActualizarSeccionDto {
    cdSeccion: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
  }