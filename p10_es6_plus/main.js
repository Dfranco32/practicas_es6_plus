// Dado el siguiente javascript usa forof y forin para hacer la media del volumen de todos los sonidos favoritos que tienen los usuarios.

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

let totalVolume = 0;
let count = 0;

// for...of para recorrer el array de usuarios [web:203][web:205][web:207][web:204]
for (const user of users) {
  // for...in para recorrer las propiedades del objeto favoritesSounds [web:208][web:293][web:294]
  for (const soundName in user.favoritesSounds) {
    const sound = user.favoritesSounds[soundName];
    totalVolume += sound.volume;
    count++;
  }
}

const averageVolume = totalVolume / count; // media = suma / cantidad [web:209][web:212]
console.log('Volumen medio de todos los sonidos favoritos:', averageVolume);
