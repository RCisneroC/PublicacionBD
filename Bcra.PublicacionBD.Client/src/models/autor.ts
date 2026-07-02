export interface Autor {
    cdAutor: number;
    txNombre: string;
    txApellido?: string;
    nombreCompleto?: string;
    inActivo: boolean;
    creadoPor?: string;
    fechaCreacion: Date | string;
    modificadoPor?: string;
    fechaModificacion?: Date | string;
  }
  
  // Para el POST/PUT, usualmente no mandas auditoría ni IDs automáticos
  export interface AutorDto extends Omit<Autor, 'cdAutor' | 'fechaCreacion' | 'fechaModificacion'> {}
    
    export interface CrearAutorDto {
      txNombre: string;
      txApellido?: string;
      nombreCompleto?: string;
      inActivo?: boolean;
    }
    
    export interface ActualizarAutorDto {
      cdAutor: number;
      txNombre: string;
      txApellido?: string;
      nombreCompleto?: string;
      inActivo: boolean;
    }
    
  