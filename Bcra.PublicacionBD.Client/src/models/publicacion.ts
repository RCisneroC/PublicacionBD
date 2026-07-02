import { Seccion } from "./seccion";
import { Tema } from "./tema";
import { TipoArticulo } from "./tipoArticulo";
import { TipoPublicacion } from "./tipoPublicacion";

export interface Publicacion {
    cdPublicacion: number;
    txSeccion?: string;
    txTipo?: string;
    fcFecha?: Date;
    txTitulo?: string;
    txDescripcion?: string;
    fcFechaHasta?: Date;
    txAutor?: string;
    txTema?: string;
    txTipoArt?: string;
    numeroEnsayo?: number; // Mapeado de NU_Ensayo
    fcFechaAprobacion?: Date;
    txCodigoJel?: string;
    txDoi?: string;
    txPagina?: string;
    txTextoTrabajo?: string;
    txPalabrasClaves ?: string;
  
    // Relaciones (N:1)
    tipoPublicacion?: TipoPublicacion;
    tema?: Tema;
    tipoArticulo?: TipoArticulo;
    seccion?: Seccion;
  
    // Relaciones (Colecciones)
     //publicacionAutores?: PublicacionAutor[];
     //vinculos?: PublicacionVinculo[];
  }

  export interface CrearPublicacionDto {
    txSeccion: string;
    txTipo: string;
    fcFecha: Date;
    txTitulo: string;
    txDescripcion: string;
    fcFechaHasta?: Date;
    txAutor?: string;
    txTema?: string;
    txTipoArt?: string;
    numeroEnsayo?: number;
    fcFechaAprobacion?: Date;
    txCodigoJel?: string;
    txDoi?: string;
    txPagina?: string;
    txTextoTrabajo?: string;
    txPalabrasClaves ?: string;
    
    // Solo enviamos los IDs para las relaciones
    cdTipoPublicacion: number;
    cdTema: number;
    cdTipoArticulo: number;
    cdSeccion: number;
  }

  export interface ActualizarPublicacionDto {
    cdPublicacion: number;
    txSeccion: string;
    txTipo: string;
    fcFecha: string;
    txTitulo: string;
    txDescripcion: string;
    fcFechaHasta?: string;
    txAutor?: string;
    txTema?: string;
    txTipoArt?: string;
    numeroEnsayo?: number;
    fcFechaAprobacion?: string;
    txCodigoJel?: string;
    txDoi?: string;
    txPagina?: string;
    txTextoTrabajo?: string;
    txPalabrasClaves ?: string;
    
    // Solo enviamos los IDs para las relaciones
    cdTipoPublicacion: number;
    cdTema: number;
    cdTipoArticulo: number;
    cdSeccion: number;
  }