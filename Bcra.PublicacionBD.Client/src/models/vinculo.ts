export interface Vinculo {
  cdPublicacionVinculo: number;
  txTipo: string;
  txDescripcion?: string;
  txLink: string;
}

export interface CrearVinculoDto {
  cdPublicacion: string;
  txTipo: string;
  txDescripcion?: string;
  txLink: string;
}

export interface ActualizarVinculoDto {
  cdPublicacionVinculo: number;
  cdPublicacion: string;
  txTipo: string;
  txDescripcion?: string;
  txLink: string;
}