export class TipoDTO {
  constructor(id, descripcionTipo, acronimoTipo, notificaTIpo) {
    this.CD_ID = id;
    this.TX_DESCRIPCION = descripcionTipo;
    this.TX_ACRONIMO = acronimoTipo;
    this.FL_NOTIFICA = notificaTIpo;
  }
}
export default TipoDTO;
