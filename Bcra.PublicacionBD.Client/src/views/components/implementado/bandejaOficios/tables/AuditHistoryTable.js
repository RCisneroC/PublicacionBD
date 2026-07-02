import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  Typography,
  Box,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';

const formatActionType = (action) => {
  switch (action) {
    case 'I':
      return 'Alta';
    case 'U':
      return 'Modificó';
    default:
      return action;
  }
};

const formatTableType = (table) => {
  switch (table) {
    case 'OFJ_OFICIOS':
      return 'OFCIOS';
    case 'OFJ_ARCHIVO':
      return 'ARCHIVOS';
    case 'OFJ_ASIGNADO':
      return 'ASIGNACION';
    case 'OFJ_DERIVACIONES':
      return 'DERIVACION';
    case 'OFJ_OFICIOS_RECHAZO':
      return 'RECHAZO';
    case 'OFJ_RESPUESTA':
      return 'RESPUESTA';
    default:
      return table;
  }
};

const formatCampoType = (campo) => {
  switch (campo) {
    case 'CD_ESTADO_ID':
      return 'ESTADO';
    case 'CD_TIPO_ID':
      return 'ARCHIVOS';
    case 'CD_LEGAJO_ID':
      return 'ASIGNADO';
    case 'FC_FECHA':
      return 'FECHA';
    case 'TX_RESPUESTA':
      return 'RESPUESTA';
    case 'TX_CARATULA':
      return 'CARATULA';
    case 'TX_EXPEDIENTE':
      return 'EXPEDIENTE';
    case 'FC_FECHA_VTO':
      return 'VENCIMIENTO';
    case 'TX_COMUNICACION':
      return 'COMUNICADO';
    case 'TX_PROVIDENCIA':
      return 'PROVIDENCIA';
    default:
      return campo;
  }
};

const AuditHistoryTable = ({ auditData }) => (
  <TableContainer
    component={Card}
    sx={{
      border: '1px solid rgba(224, 224, 224, 1)',
      maxHeight: 600,
      overflow: 'auto',
    }}
  >
    <Table>
      <TableHead>
        <TableRow>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Fecha Modificación
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Usuario
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Acción
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Tabla
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Campo
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Valor Anterior
          </TableCell>
          <TableCell sx={{ color: '#FF9937', textAlign: 'center' }}>
            Valor Actual
          </TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {auditData && auditData.length > 0 ? (
          auditData.map((row, index) => (
            <TableRow key={index}>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                  fontWeight: 'bold',
                }}
              >
                {row.fC_MODIFICACION
                  ? new Date(row.fC_MODIFICACION).toLocaleString('es-ES', {
                    day: '2-digit',
                    month: '2-digit',
                    year: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })
                  : ''}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                }}
              >
                <PersonIcon sx={{ marginRight: 1, fontSize: '1rem' }} />
                {row.tX_USUARIO_APP}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                }}
              >
                {formatActionType(row.tX_TIPO_ACCION)}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                }}
              >
                {formatTableType(row.tX_TABLA)}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                }}
              >
                {formatCampoType(row.tX_CAMPO)}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',

                  backgroundColor: '#9e9e9e',
                  color: 'white',
                }}
              >
                {row.tX_VAL_ANTERIOR || ''}
              </TableCell>
              <TableCell
                sx={{
                  border: '1px solid rgba(224, 224, 224, 1)',
                  textAlign: 'center',
                  backgroundColor: '#ffae5c',
                  color: 'white',
                }}
              >
                {row.tX_VAL_ACTUAL || ''}
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={8}
              sx={{ textAlign: 'center', padding: '16px' }}
            >
              <Typography variant='body2'>No hay datos disponibles.</Typography>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  </TableContainer>
);

export default AuditHistoryTable;
