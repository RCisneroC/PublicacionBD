const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..', '..');
const versionFilePath = path.join(rootDir, 'public', 'version.json');
const packageJson = require(path.join(rootDir, 'package.json'));

// Verificar si ya existe un archivo version.json para incrementar el build
let previousVersion = { version: packageJson.version, buildNumber: 0 };
if (fs.existsSync(versionFilePath)) {
  previousVersion = JSON.parse(fs.readFileSync(versionFilePath, 'utf-8'));
}

// Obtener la versión base (ejemplo: 2.0.5)
const baseVersion = packageJson.version;

// Incrementar el número de build
const newBuildNumber = previousVersion.buildNumber + 1;

// Formatear el número de build a 3 dígitos (ej: 001, 002, 003...)
const formattedBuildNumber = String(newBuildNumber).padStart(3, '0');

// Formatear la fecha en formato "DD/MM/YYYY HH:mm:ss"
const buildTime = new Date()
  .toLocaleString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
  .replace(',', ''); // Quita la coma en algunas implementaciones

// Guardar la nueva versión con el número de build
const versionData = {
  version: `${baseVersion}.${formattedBuildNumber}`,
  buildTime: buildTime,
  buildNumber: newBuildNumber
};

// Ensure public directory exists
fs.mkdirSync(path.dirname(versionFilePath), { recursive: true });
fs.writeFileSync(versionFilePath, JSON.stringify(versionData, null, 2));

console.log('✅ Archivo version.json generado:', versionData);
