// Usando la función anterior beneficiate de poder conocer el indice del array para crear una función llamada removeItem que pasandole un array y un texto como parametros (los mismos parametros que en el anterior ejercicio) llame a la función anteriormente creada findArrayIndex y obten el indice para posteriormente usar la función de javascript .splice() para eliminar el elemento del array. Finalmente retorna el array. De nuevo haz varios ejemplos para practicar y comprueba que funcionan correctamente.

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
  return array.indexOf(text);
}

function removeItem(array, text) {
  const index = findArrayIndex(array, text);

  if (index !== -1) {
    // Eliminamos 1 elemento en la posición index [web:230][web:231][web:234][web:235][web:237][web:305]
    array.splice(index, 1);
  }

  return array;
}

// Ejemplos:
let chars1 = [...mainCharacters];
console.log(removeItem(chars1, 'Luke'));
// ['Leia', 'Han Solo', 'Chewbacca', 'Rey', 'Anakin', 'Obi-Wan']

let chars2 = [...mainCharacters];
console.log(removeItem(chars2, 'Han Solo'));
// ['Luke', 'Leia', 'Chewbacca', 'Rey', 'Anakin', 'Obi-Wan']

let chars3 = [...mainCharacters];
console.log(removeItem(chars3, 'Vader'));
// No existe -> el array se queda igual
// ['Luke', 'Leia', 'Han Solo', 'Chewbacca', 'Rey', 'Anakin', 'Obi-Wan']
