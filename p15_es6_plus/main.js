// Crea una función llamada swap que reciba un array y dos parametros que sean indices del array. La función deberá intercambiar la posición de los valores de los indices que hayamos enviado como parametro. Retorna el array resultante.

const fantasticFour = [
  'La antorcha humana',
  'Mr. Fantástico',
  'La mujer invisible',
  'La cosa',
];

function swap(array, index1, index2) {
  // Intercambio clásico con variable temporal [web:250][web:251][web:254]
  const temp = array[index1];
  array[index1] = array[index2];
  array[index2] = temp;

  return array;
}

// Ejemplos:
console.log(swap([...fantasticFour], 0, 3));
// ['La cosa', 'Mr. Fantástico', 'La mujer invisible', 'La antorcha humana']

console.log(swap([...fantasticFour], 1, 2));
// ['La antorcha humana', 'La mujer invisible', 'Mr. Fantástico', 'La cosa']
