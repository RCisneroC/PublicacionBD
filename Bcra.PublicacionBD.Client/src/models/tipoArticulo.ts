// Modelo principal de TipoArticulo
export interface TipoArticulo {
    cdTipoArticulo: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
    creadoPor?: string;
    fechaCreacion: Date;
    modificadoPor?: string;
    fechaModificacion?: Date;
  }
  
  // DTO para crear tipo de artículo
  export interface CrearTipoArticuloDto {
    txNombre: string;
    txDescripcion?: string;
    inActivo?: boolean;
  }
  
  // DTO para actualizar tipo de artículo
  export interface ActualizarTipoArticuloDto {
    cdTipoArticulo: number;
    txNombre: string;
    txDescripcion?: string;
    inActivo: boolean;
  }