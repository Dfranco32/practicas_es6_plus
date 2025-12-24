// Crea una función llamada rollDice() que reciba como parametro el numero de caras que queramos que tenga el dado que deberá simular el codigo dentro de la función. Como hemos dicho, que la función use el parametro para simular una tirada de dado y retornar el resultado. Si no se te ocurre como hacer un numero aleatorio no te preocupes! Busca información sobre la función de javascript Math.random()

function rollDice(faces) {
  // Número entero aleatorio entre 1 y faces (ambos incluidos) [web:242][web:243][web:248][web:244]
  return Math.floor(Math.random() * faces) + 1;
}

// Ejemplos de uso:
console.log(rollDice(6));  // dado de 6 caras
console.log(rollDice(20)); // dado de 20 caras
console.log(rollDice(4));  // dado de 4 caras
