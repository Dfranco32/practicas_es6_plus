// Crea una función llamada findArrayIndex que reciba como parametros un array de textos y un texto y devuelve la posición del array cuando el valor del array sea igual al valor del texto que enviaste como parametro.

const mainCharacters = [
  'Luke',
  'Leia',
  'Han Solo',
  'Chewbacca',
  'Rey',
  'Anakin',
  'Obi-Wan',
];

function findArrayIndex(array, text) {
  // Usamos indexOf para obtener el índice del elemento [web:99][web:300][web:228][web:303]
  return array.indexOf(text);
}

// Ejemplos:
console.log(findArrayIndex(mainCharacters, 'Luke'));      // 0
console.log(findArrayIndex(mainCharacters, 'Han Solo'));  // 2
console.log(findArrayIndex(mainCharacters, 'Rey'));       // 4
console.log(findArrayIndex(mainCharacters, 'Vader'));     // -1 (no existe)
