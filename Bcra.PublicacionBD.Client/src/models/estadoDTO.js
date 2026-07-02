export class EstadoDTO {
  constructor(id, ordenEstado, descripcionEstado, cierraEstado) {
    this.CD_ID = id;
    this.NU_ORDEN = ordenEstado;
    this.TX_DESCRIPCION = descripcionEstado;
    this.FL_CIERRA = cierraEstado;
  }
}
export default EstadoDTO;
