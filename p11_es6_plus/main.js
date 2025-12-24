// Dado el siguiente javascript usa forof y forin para saber cuantas veces ha sido cada sonido agregado por los usuarios a favorito.

const users = [
  {
    name: 'Alberto',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 50 },
      rain: { format: 'ogg', volume: 60 },
      firecamp: { format: 'mp3', volume: 80 },
    },
  },
  {
    name: 'Antonio',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 30 },
      shower: { format: 'ogg', volume: 55 },
      train: { format: 'mp3', volume: 60 },
    },
  },
  {
    name: 'Pedro',
    favoritesSounds: {
      shower: { format: 'mp3', volume: 50 },
      train: { format: 'ogg', volume: 60 },
      firecamp: { format: 'mp3', volume: 80 },
    },
  },
  {
    name: 'Cristina',
    favoritesSounds: {
      waves: { format: 'mp3', volume: 67 },
      wind: { format: 'ogg', volume: 35 },
      firecamp: { format: 'mp3', volume: 60 },
    },
  },
];

// Usaremos un objeto como mapa de frecuencias: clave = nombre del sonido, valor = cuántas veces aparece [web:214][web:217][web:295][web:297]
const soundCounter = {};

// for...of para recorrer los usuarios [web:298][web:299]
for (const user of users) {
  // for...in para recorrer las claves (nombres de sonidos) del objeto favoritesSounds [web:219]
  for (const soundName in user.favoritesSounds) {
    // Incrementamos el contador de ese sonido
    soundCounter[soundName] = (soundCounter[soundName] || 0) + 1;
  }
}

console.log(soundCounter);
// Resultado esperado aproximado:
// {
//   waves: 3,
//   rain: 1,
//   firecamp: 3,
//   shower: 2,
//   train: 2,
//   wind: 1
// }
