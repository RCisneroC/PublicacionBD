export interface Afiliacion {
    cdAfiliacion: number;
    txNombreAfiliacion: string;
    inActivo: boolean;
    creadoPor?: string;
    fechaCreacion: Date | string;
    modificadoPor?: string;
    fechaModificacion?: Date | string;
  }
  
  // Para el POST/PUT, usualmente no mandas auditoría ni IDs automáticos
  export interface AfiliacionDto extends Omit<Afiliacion, 'cdAfiliacion' | 'fechaCreacion' | 'fechaModificacion'> {}
    
    export interface CrearAfiliacionDto {
      txNombreAfiliacion: string;
      inActivo?: boolean;
    }
    
    export interface ActualizarAfiliacionDto {
      cdAfiliacion: number;
      txNombreAfiliacion: string;
      inActivo: boolean;
    }
    
  