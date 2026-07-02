// Modelo principal de TipoPublicacion
export interface TipoPublicacion {
    cdTipoPublicacion: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
    creadoPor?: string;
    fechaCreacion: Date;
    modificadoPor?: string;
    fechaModificacion?: Date;
  }
  
  // DTO para crear tipo de publicacion
  export interface CrearTipoPublicacionDto {
    txNombre: string;
    txDescripcion?: string;
    inActivo?: boolean;
  }
  
  // DTO para actualizar tipo de publicacion
  export interface ActualizarTipoPublicacionDto {
    cdTipoPublicacion: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
  }