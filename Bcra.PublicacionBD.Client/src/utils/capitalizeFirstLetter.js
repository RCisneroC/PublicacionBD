const exceptions = {
  gp: 'GP',
  sist: 'Sist',
  de: 'de',
  y: 'y', // Puedes agregar más excepciones aquí
};

function capitalizeFirstLetter(str) {
  if (!str) return '';
  return str
    .split(/\b/) // Dividir por palabras y conservar caracteres especiales
    .map((word) => {
      const lowerWord = word.toLowerCase(); // Convertir todo a minúsculas para hacer la comparación

      // Verificar si la palabra está en las excepciones
      if (exceptions[lowerWord]) {
        return exceptions[lowerWord];
      }

      // Capitalizar solo si es una palabra (si contiene letras)
      if (/^[a-zA-Z]/.test(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }

      // Si no es una palabra (ej: caracteres especiales), retornarlo tal cual
      return word;
    })
    .join(''); // Unir todo sin agregar espacios
}

export default capitalizeFirstLetter;
