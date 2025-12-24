// 5.1 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los valores que sean mayor que 18
const ages = [22, 14, 24, 55, 65, 21, 12, 13, 90];

const over18 = ages.filter(age => age > 18); // [22, 24, 55, 65, 21, 90] [web:140][web:146]
console.log(over18);


// 5.2 Dado el siguiente array, utiliza .filter() para generar un nuevo array con los valores que sean par.
const evenAges = ages.filter(age => age % 2 === 0); // [22, 14, 24, 12, 90] [web:144][web:147]
console.log(evenAges);


// 5.3 Dado el siguiente array, utiliza .filter() para generar un nuevo array 
// con los streamers que tengan el gameMorePlayed = 'League of Legends'.
const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' },
];

const lolStreamers = streamers.filter(
  streamer => streamer.gameMorePlayed === 'League of Legends'
); // Ibai y Reven [web:148][web:270]
console.log(lolStreamers);


// 5.4 Streamers que incluyan el caracter 'u' en .name
const streamersWithU = streamers.filter(streamer =>
  streamer.name.includes('u')
); // Rubius y AuronPlay [web:140]
console.log(streamersWithU);


// 5.5 Streamers que incluyan 'Legends' en .gameMorePlayed
// y poner gameMorePlayed en MAYÚSCULAS si age > 35
const legendsStreamers = streamers
  .filter(streamer => streamer.gameMorePlayed.includes('Legends')) // filtrar por substring [web:148][web:270]
  .map(streamer => ({
    ...streamer,
    gameMorePlayed:
      streamer.age > 35
        ? streamer.gameMorePlayed.toUpperCase()
        : streamer.gameMorePlayed,
  })); // transformación posterior con map [web:140]

console.log(legendsStreamers);
