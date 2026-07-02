export class OficioDTO {
  constructor(
    caratula,
    expediente,
    juzgado,
    direccionJuzgado,
    localidadJuzgado,
    provinciaJuzgado,
    telefonoJuzgado,
    email,
    tipoOficio,
    cbuCuentaJudicial,
    listaRequeridos,
    nombrePersonaAutorizada,
    apellidoPersonaAutorizada,
    documentoPersonaAutorizada,
    emailPersonaAutorizada,
    archivos,
  ) {
    this.TX_CARATULA = caratula;
    this.TX_EXPEDIENTE = expediente;
    this.TX_JUZGADO_NOMBRE = juzgado;
    this.TX_JUZGADO_DIRECCION = direccionJuzgado;
    this.TX_JUZGADO_LOCALIDAD = localidadJuzgado;
    this.TX_JUZGADO_PROVINCIA = provinciaJuzgado;
    this.TX_JUZGADO_EMAIL = email;
    this.TX_JUZGADO_TELEFONO = telefonoJuzgado;
    this.CD_TIPO_ID = tipoOficio;
    this.NU_CBU_CTA_JUDICIAL = cbuCuentaJudicial;
    this.OFJ_REQUERIDO = listaRequeridos;
    this.TX_AUTORIZA_NOMBRE = nombrePersonaAutorizada;
    this.TX_AUTORIZA_APELLIDO = apellidoPersonaAutorizada;
    this.TX_AUTORIZA_DOCUMENTO = documentoPersonaAutorizada;
    this.TX_AUTORIZA_EMAIL = emailPersonaAutorizada;
    this.OFJ_ARCHIVO = archivos;
  }
}
export default OficioDTO;
