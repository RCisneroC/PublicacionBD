export interface Tema {
  cdTema: number;
  txNombre: string;
  txDescripcion?: string;
  txCodigoJel?: string;
  inActivo: boolean;
  creadoPor?: string;
  fechaCreacion: Date | string;
  modificadoPor?: string;
  fechaModificacion?: Date | string;
}

// Para el POST/PUT, usualmente no mandas auditoría ni IDs automáticos
export interface TemaDto extends Omit<Tema, 'cdTema' | 'fechaCreacion' | 'fechaModificacion'> {}
  
  export interface CrearTemaDto {
    txNombre: string;
    txDescripcion?: string;
    txCodigoJel?: string;
    inActivo?: boolean;
  }
  
  export interface ActualizarTemaDto {
    cdTema: number;
    txNombre: string;
    txDescripcion?: string;
    txCodigoJel?: string;
    inActivo: boolean;
  }
  
