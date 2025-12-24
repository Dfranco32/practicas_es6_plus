// 3.1 Dado el siguiente array, crea una copia usando spread operators.
const pointsList = [32, 54, 21, 64, 75, 43];

const pointsListCopy = [...pointsList]; // copia superficial del array [web:119][web:123][web:120][web:127]
console.log(pointsListCopy);


// 3.2 Dado el siguiente objeto, crea una copia usando spread operators.
const toy = { name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor' };

const toyCopy = { ...toy }; // copia superficial del objeto [web:119][web:262][web:263][web:265]
console.log(toyCopy);


// 3.3 Dado los siguientes arrays, crea un nuevo array juntandolos usando spread operators.
const pointsList2 = [54, 87, 99, 65, 32];

const allPoints = [...pointsList, ...pointsList2]; // concatenar arrays [web:119][web:262]
console.log(allPoints);


// 3.4 Dado los siguientes objetos. Crea un nuevo objeto fusionando los dos con spread operators.
const toyUpdate = { lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk'] };

const toyMerged = { ...toy, ...toyUpdate }; // merge de objetos, propiedades de toyUpdate sobrescriben si coinciden [web:119][web:265]
console.log(toyMerged);


// 3.5 Dado el siguiente array. Crear una copia de él eliminando la posición 2 pero sin editar el array inicial. De nuevo, usando spread operators.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

// hacemos copia sin el índice 2 ('amarillo') usando slice + spread [web:264][web:266][web:119][web:123]
const colorsCopy = [...colors.slice(0, 2), ...colors.slice(3)];
console.log(colorsCopy); // ['rojo', 'azul', 'verde', 'naranja']
console.log(colors);     // ['rojo', 'azul', 'amarillo', 'verde', 'naranja'] (sin mutar)

