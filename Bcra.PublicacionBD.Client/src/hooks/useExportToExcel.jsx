// src/hooks/useExportToExcel.js
import { useTheme } from '@mui/material/styles';
import { useCallback } from 'react';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export function useExportToExcel() {
  const theme = useTheme();

  // ExcelJS espera ARGB => 'FF' + RRGGBB (en mayúsculas)
  const toARGB = (hex) =>
    'FF' +
    String(hex || '')
      .replace('#', '')
      .toUpperCase();

  // Fecha dd/mm/aaaa hh:mm:ss
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return Number.isNaN(date.getTime())
      ? ''
      : date
          .toLocaleString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          })
          .replace(',', '');
  };

  const cleanHTML = (html) => {
    if (!html) return '';
    return html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/&nbsp;/gi, ' ')
      .replace(/<[^>]+>/g, '');
  };

  const getColumnsByReportType = (tipoReporte) => {
    switch (tipoReporte) {
      case 'ingreso':
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'Tipo', width: 20 },
          { header: 'Carátula', key: 'Caratula', width: 30 },
          { header: 'Expediente', key: 'Expediente', width: 20 },
          { header: 'Juzgado', key: 'Juzgado', width: 20 },
          {
            header: 'Juzgado Dirección',
            key: 'JuzgadoDireccionUnif',
            width: 25,
          },
          { header: 'Juzgado Email', key: 'JuzgadoEmail', width: 25 },
          { header: 'CBU Cta. Judicial', key: 'CBUCtaJudicial', width: 25 },
          {
            header: 'Req. Nombre o Denominacion',
            key: 'RequeridosNombreApellido',
            width: 40,
          },
          {
            header: 'Req. DNI-CUIT-Pasaporte',
            key: 'RequeridosDocumento',
            width: 40,
          },
        ];
      case 'asignado':
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'Tipo', width: 20 },
          { header: 'Carátula', key: 'Caratula', width: 30 },
          {
            header: 'Fecha Ultima Asignacion',
            key: 'FechaAsignado',
            width: 20,
          },
          { header: 'Asignado', key: 'Asignado', width: 20 },
          { header: 'Expediente', key: 'Expediente', width: 20 },
          { header: 'Juzgado', key: 'Juzgado', width: 20 },
          {
            header: 'Juzgado Dirección',
            key: 'JuzgadoDireccionUnif',
            width: 25,
          },
          { header: 'Juzgado Email', key: 'JuzgadoEmail', width: 25 },
          { header: 'CBU Cta. Judicial', key: 'CBUCtaJudicial', width: 25 },
          {
            header: 'Req. Nombre o Denominacion',
            key: 'RequeridosNombreApellido',
            width: 40,
          },
          {
            header: 'Req. DNI-CUIT-Pasaporte',
            key: 'RequeridosDocumento',
            width: 40,
          },
        ];
      case 'misoficios':
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'Tipo', width: 20 },
          { header: 'Carátula', key: 'Caratula', width: 30 },
          { header: 'Expediente', key: 'Expediente', width: 20 },
          { header: 'Juzgado', key: 'Juzgado', width: 20 },
          {
            header: 'Juzgado Dirección',
            key: 'JuzgadoDireccionUnif',
            width: 25,
          },
          { header: 'Juzgado Email', key: 'JuzgadoEmail', width: 25 },
          { header: 'CBU Cta. Judicial', key: 'CBUCtaJudicial', width: 25 },
          {
            header: 'Req. Nombre o Denominacion',
            key: 'RequeridosNombreApellido',
            width: 40,
          },
          {
            header: 'Req. DNI-CUIT-Pasaporte',
            key: 'RequeridosDocumento',
            width: 40,
          },
        ];
      case 'cerrado':
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'Tipo', width: 20 },
          { header: 'Estado', key: 'Estado', width: 20 },
          { header: 'Carátula', key: 'Caratula', width: 30 },
          { header: 'Fecha', key: 'Fecha', width: 20 },
          { header: 'Expediente', key: 'Expediente', width: 20 },
          { header: 'Juzgado', key: 'Juzgado', width: 20 },
          { header: 'Fecha Respuesta', key: 'FechaRespuesta', width: 40 },
          { header: 'Respuesta', key: 'Respuesta', width: 40 },
          { header: 'Comunicado', key: 'Comunicado', width: 40 },
          { header: 'Fecha Rechazo', key: 'FechaRechazo', width: 40 },
          { header: 'Tipo Rechazo', key: 'TipoRechazo', width: 40 },
          {
            header: 'Observacion Rechazo',
            key: 'ObservacionRechazo',
            width: 40,
          },
          { header: 'Fecha Archivado', key: 'FechaArchivado', width: 40 },
        ];
      case 'derivaciones':
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'TipoDer', width: 20 },
          { header: 'Fecha Derivacion', key: 'FechaDer', width: 20 },
          { header: 'Derivado', key: 'Derivado', width: 25 },
          { header: 'DerivadoUO', key: 'DerivadoUO', width: 25 },
          { header: 'Asignado', key: 'AsignadoDer', width: 25 },
          { header: 'Expediente', key: 'ExpedienteDer', width: 20 },
          { header: 'Fecha Respuesta', key: 'FechaRtaDer', width: 20 },
          { header: 'Respuesta', key: 'RespuestaDer', width: 25 },
        ];
      default:
        return [
          { header: 'ID', key: 'ID', width: 10 },
          { header: 'Tipo', key: 'Tipo', width: 20 },
          { header: 'Estado', key: 'Estado', width: 20 },
          { header: 'Carátula', key: 'Caratula', width: 30 },
          { header: 'Fecha', key: 'Fecha', width: 20 },
          { header: 'Expediente', key: 'Expediente', width: 20 },
          { header: 'Juzgado', key: 'Juzgado', width: 20 },
          {
            header: 'Juzgado Dirección',
            key: 'JuzgadoDireccionUnif',
            width: 25,
          },
          {
            header: 'Req. Nombre o Denominacion',
            key: 'RequeridosNombreApellido',
            width: 40,
          },
          {
            header: 'Req. DNI-CUIT-Pasaporte',
            key: 'RequeridosDocumento',
            width: 40,
          },
        ];
    }
  };

  return useCallback(
    async (data, tipoReporte) => {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Reporte');

      // columnas
      const columnas = getColumnsByReportType(tipoReporte);
      worksheet.columns = columnas;

      // título
      worksheet.mergeCells(1, 1, 1, columnas.length);
      const titleCell = worksheet.getCell('A1');
      titleCell.value = !tipoReporte
        ? 'Reporte de Oficios'
        : `Reporte de Oficios ${String(tipoReporte).toUpperCase()}`;
      titleCell.font = {
        size: 18,
        bold: true,
        color: { argb: toARGB(theme.palette.secondary.main) },
      };
      titleCell.alignment = { vertical: 'middle', horizontal: 'center' };
      titleCell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: toARGB(theme.palette.primary.main) },
      };

      // encabezados (fila 2)
      const headers = columnas.map((c) => c.header);
      worksheet.addRow(headers);
      const headerRow = worksheet.getRow(2);
      headerRow.height = 22;

      headerRow.eachCell((cell) => {
        cell.font = {
          bold: true,
          size: 14,
          color: { argb: toARGB(theme.palette.secondary.main) },
        };
        cell.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: toARGB(theme.palette.primary.main) },
        };
        cell.alignment = {
          wrapText: true,
          vertical: 'middle',
          horizontal: 'center',
        };
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' },
        };
      });

      // filas de datos
      data.forEach((item) => {
        const hasData =
          item &&
          (item.cD_ID ||
            item.tX_CARATULA ||
            item.tX_EXPEDIENTE ||
            (item.ofJ_REQUERIDO?.length ?? 0) > 0 ||
            item.ofJ_ASIGNADO_ULT?.cD_LEGAJO?.tX_NOMBRE ||
            (item.ofJ_RESPUESTA?.length ?? 0) > 0);

        if (!hasData) return;

        const row = worksheet.addRow({
          ID: item.cD_ID || '',
          Tipo: item.cD_TIPO?.tX_DESCRIPCION || '',
          Estado: item.cD_ESTADO?.tX_DESCRIPCION || '',
          Caratula: item.tX_CARATULA || '',
          Fecha: item.fC_FECHA ? formatDate(item.fC_FECHA) : '',
          Expediente: item.tX_EXPEDIENTE || '',
          Juzgado: item.tX_JUZGADO_NOMBRE || '',
          JuzgadoDireccion: item.tX_JUZGADO_DIRECCION || '',
          JuzgadoProvincia: item.tX_JUZGADO_PROVINCIA || '',
          JuzgadoLocalidad: item.tX_JUZGADO_LOCALIDAD || '',
          JuzgadoDireccionUnif: [
            item.tX_JUZGADO_DIRECCION,
            item.tX_JUZGADO_LOCALIDAD,
            item.tX_JUZGADO_PROVINCIA,
          ]
            .filter(Boolean)
            .join(', '),
          JuzgadoEmail: item.tX_JUZGADO_EMAIL || '',
          JuzgadoTelefono: item.tX_JUZGADO_TELEFONO || '',
          AutorizadoNombre: item.tX_AUTORIZA_NOMBRE || '',
          AutorizadoApellido: item.tX_AUTORIZA_APELLIDO || '',
          AutorizadoEmail: item.tX_AUTORIZA_EMAIL || '',
          CBUCtaJudicial: item.nU_CBU_CTA_JUDICIAL || '',

          // Derivaciones
          Derivado: item.derivado || '',
          DerivadoUO: item.derivadoUO || '',
          AsignadoDer: item.asignado || '',
          TipoDer: cleanHTML(item.cD_OFICIO?.cD_TIPO?.tX_ACRONIMO || ''),
          FechaDer: item.fC_FECHA ? formatDate(item.fC_FECHA) : '',
          FechaRtaDer: item.fC_FECHA_RTA ? formatDate(item.fC_FECHA_RTA) : '',
          ExpedienteDer: cleanHTML(item.cD_OFICIO?.tX_EXPEDIENTE || ''),
          RespuestaDer: item.tX_RESPUESTA || '',

          // Requeridos
          RequeridosNombreApellido:
            Array.isArray(item.ofJ_REQUERIDO) && item.ofJ_REQUERIDO.length > 0
              ? item.ofJ_REQUERIDO
                  .map((req) => `${req.tX_NOMBRE} ${req.tX_APELLIDO}`)
                  .join('\n')
              : '',
          RequeridosDocumento:
            Array.isArray(item.ofJ_REQUERIDO) && item.ofJ_REQUERIDO.length > 0
              ? item.ofJ_REQUERIDO.map((req) => req.tX_DOCUMENTO).join('\n')
              : '',

          // Archivos
          Archivos:
            Array.isArray(item.ofJ_ARCHIVO) && item.ofJ_ARCHIVO.length > 0
              ? item.ofJ_ARCHIVO.map((a) => a.tX_NOMBRE).join('\n')
              : '',

          // Asignado
          FechaAsignado: item.ofJ_ASIGNADO_ULT?.fC_FECHA
            ? formatDate(item.ofJ_ASIGNADO_ULT.fC_FECHA)
            : '',
          Asignado: item.ofJ_ASIGNADO_ULT?.cD_LEGAJO
            ? `${item.ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_NOMBRE || ''} ${
                item.ofJ_ASIGNADO_ULT.cD_LEGAJO.tX_APELLIDO || ''
              } (${item.ofJ_ASIGNADO_ULT.cD_LEGAJO.cD_ID_LEGAJO || ''})`
            : '',

          // Derivaciones (detalle)
          Derivaciones:
            Array.isArray(item.ofJ_DERIVACIONES) &&
            item.ofJ_DERIVACIONES.length > 0
              ? item.ofJ_DERIVACIONES
                  .map((derivado) =>
                    derivado.cD_UO
                      ? `${derivado.cD_UO.tX_DESCRIPCION}`
                      : `-${derivado.cD_LEGAJO?.tX_NOMBRE || ''} ${
                          derivado.cD_LEGAJO?.tX_APELLIDO || ''
                        } (${derivado.cD_LEGAJO?.cD_ID_LEGAJO || ''})`,
                  )
                  .join('\n')
              : '',

          // Respuesta
          FechaRespuesta:
            Array.isArray(item.ofJ_RESPUESTA) && item.ofJ_RESPUESTA.length > 0
              ? formatDate(item.ofJ_RESPUESTA[0].fC_FECHA)
              : '',
          Respuesta:
            Array.isArray(item.ofJ_RESPUESTA) && item.ofJ_RESPUESTA.length > 0
              ? cleanHTML(item.ofJ_RESPUESTA[0].tX_RESPUESTA || '')
              : '',
          Comunicado:
            Array.isArray(item.ofJ_RESPUESTA) && item.ofJ_RESPUESTA.length > 0
              ? item.ofJ_RESPUESTA[0].tX_COMUNICACION || ''
              : '',

          // Rechazo
          FechaRechazo:
            Array.isArray(item.ofJ_OFICIOS_RECHAZO) &&
            item.ofJ_OFICIOS_RECHAZO.length > 0
              ? formatDate(item.ofJ_OFICIOS_RECHAZO[0].fC_FECHA)
              : '',
          TipoRechazo:
            Array.isArray(item.ofJ_OFICIOS_RECHAZO) &&
            item.ofJ_OFICIOS_RECHAZO.length > 0
              ? item.ofJ_OFICIOS_RECHAZO[0].cD_TIPO_RECHAZO?.tX_DESCRIPCION ||
                ''
              : '',
          ObservacionRechazo:
            Array.isArray(item.ofJ_OFICIOS_RECHAZO) &&
            item.ofJ_OFICIOS_RECHAZO.length > 0
              ? cleanHTML(item.ofJ_OFICIOS_RECHAZO[0].tX_MOTIVO || '')
              : '',

          // Archivado
          FechaArchivado: item.fC_MODIFICACION
            ? formatDate(item.fC_MODIFICACION)
            : '',

          // Derivaciones Respuesta
          DerivacionesRespuesta:
            Array.isArray(item.ofJ_DERIVACIONES) &&
            item.ofJ_DERIVACIONES.length > 0
              ? cleanHTML(item.ofJ_DERIVACIONES[0].tX_RESPUESTA || '')
              : '',
        });

        row.eachCell((cell) => {
          cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
          };
          cell.alignment = { wrapText: true, vertical: 'middle' };
        });
      });

      // guardar
      const buffer = await workbook.xlsx.writeBuffer();
      saveAs(
        new Blob([buffer]),
        `Reporte_${!tipoReporte ? 'Reporte de Oficios' : tipoReporte}.xlsx`,
      );
    },
    [theme],
  );
}
