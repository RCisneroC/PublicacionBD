import { getCurrentUser } from 'api/info.api';
import { getPerfil } from 'api/acua.api';
//import { descargarArchivoNombrado } from 'api/archivo.api';
import home from '../menu-items/home';

export const obtenerLegajo = () => {
  const usuarioJSON = sessionStorage.getItem('userData');
  let legajo = process.env.REACT_APP_LEGAJO;

  if (usuarioJSON && usuarioJSON !== '') {
    const usuario = JSON.parse(usuarioJSON);
    console.log('Legajo: ' + usuario.legajo);
    return usuario.legajo;
  }
  return legajo;
};

export const getCurrentUserLegajo = () => {
  return getCurrentUser()
    .then((data) => {
      if (data && Object.keys(data).length > 0) {
        return data.userName.split('\\')[1].replace(/L/g, '').replace(/l/g, '');
      }
      return null;
    })
    .catch((error) => {
      console.error('Error al obtener el legajo:', error);
      return null;
    });
};

export const getUserRoles = () => {
  const profileData = sessionStorage.getItem('profileData');
  if (!profileData) return [];
  try {
    const parsed = JSON.parse(profileData);
    if (parsed.roles && Array.isArray(parsed.roles)) {
      // Devuelve un array de strings con la descripción de cada rol
      return parsed.roles.map((r) => r.descripcion);
    }
    return [];
  } catch (e) {
    return [];
  }
};

// Función auxiliar para guardar en sessionStorage
export const saveDataToSessionStorage = (key, data) => {
  sessionStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data));
};

const Home = home;
export const getMenuItems = () => {
  let leg = obtenerLegajo();
  return getPerfil(leg).then((data) => {
    if (data && Object.keys(data).length > 0) {
      let perfil = JSON.parse(data);
      saveDataToSessionStorage('profileData', perfil);
      let listaMenu = perfil.menu.itemsMenu.map((menu) => menu.url);
      console.log('listaMenu:' + listaMenu);
      return listaMenu.map((nombreMenu) => {
        return eval(nombreMenu);
      });
    }
    return [Home];
  });
};

export const getMimeType = (extension) => {
  const mimeTypes = {
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    txt: 'text/plain',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg'
  };
  return mimeTypes[extension] || 'application/octet-stream'; // Valor predeterminado para tipos desconocidos
};

// export const handleDownload = async (file, showSnackbar) => {
//   //TODO
//   try {
//     const response = await descargarArchivoNombrado(file.cD_ID);
//     if (!response || !response.result || !response.result.fileContents) {
//       throw new Error('No se recibió ningún contenido del archivo');
//     }
//     debugger;

//     const fileContents = response.result.fileContents;
//     const fileName = response.result.fileDownloadName;

//     // Decodifica el contenido del archivo de base64
//     const byteCharacters = atob(fileContents);
//     const byteNumbers = new Array(byteCharacters.length);
//     for (let i = 0; i < byteCharacters.length; i++) {
//       byteNumbers[i] = byteCharacters.charCodeAt(i);
//     }
//     const byteArray = new Uint8Array(byteNumbers);

//     // Obtiene la extensión del archivo
//     const extension = file.tX_NOMBRE.split('.').pop().toLowerCase();
//     const mimeType = getMimeType(extension);

//     // Crea el Blob con el tipo MIME correcto
//     const blob = new Blob([byteArray], { type: mimeType });
//     const url = window.URL.createObjectURL(blob);

//     //let fileName = file.tX_NOMBRE.split('\\').pop();
//     //fileName = fileName.replace(/^\d+_/, '');
//     const archOficioTipos = {
//       1: 'Recibo',
//       2: 'Oficio',
//       3: 'RespuestaDerivacion',
//       4: 'RespuestaNota',
//       5: 'Providencia',
//     };

//     /* let fileName =
//        file.cD_OFICIO_ID
//          ? ''
//          : (file.cD_DERIVACION_ID ? file.cD_DERIVACION_ID + '_' : '') +
//          (archOficioTipos[file.cD_TIPO_ID] || 'Archivo');
//      */

//     if (extension === 'pdf') {
//       // Abre el archivo PDF en una nueva pestaña

//       // Crear un enlace invisible para abrir el archivo con un nombre específico
//       const newWindow = window.open(url, '_blank');
//       if (!newWindow) {
//         showSnackbar.current.showSnackbar(
//           'error',
//           'El navegador bloqueó la ventana emergente.',
//         );
//         return;
//       }
//       newWindow.onload = () => {
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = fileName;
//         a.click();

//         // Limpieza después de la descarga
//         window.URL.revokeObjectURL(url);
//       };
//       showSnackbar.current.showSnackbar(
//         'success',
//         `El archivo ${fileName} se abrió correctamente.`,
//       );
//     } else {
//       // Pregunta si el usuario desea descargar archivos que no son PDF
//       const confirmDownload = window.confirm(
//         `El archivo no se puede abrir en una pestaña. ¿Desea descargarlo?`,
//       );

//       if (confirmDownload) {
//         // Descarga el archivo
//         const link = document.createElement('a');
//         link.href = url;
//         link.setAttribute('download', fileName);
//         document.body.appendChild(link);
//         link.click();
//         link.remove();
//         showSnackbar.current.showSnackbar(
//           'success',
//           `El archivo ${fileName} fue descargado correctamente.`,
//         );
//       } else {
//         showSnackbar.current.showSnackbar(
//           'info',
//           'Descarga cancelada por el usuario.',
//         );
//       }
//     }
//   } catch (error) {
//     console.error('Error al descargar el archivo:', error);
//     showSnackbar.current.showSnackbar(
//       'error',
//       'Error al descargar el archivo: ' + error.message,
//     );
//   }
// };
