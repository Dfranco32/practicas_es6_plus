// Dado el siguiente javascript, utiliza .filter() para mostrar por consola 
// los streamers que incluyan la palabra introducida en el input. De esta forma, si 
// introduzco 'Ru' me deberia de mostrar solo el streamer 'Rubius'. Si
// introduzco 'i', me deberia de mostrar el streamer 'Rubius' e 'Ibai'.

const streamers = [
  { name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft' },
  { name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends' },
  { name: 'Reven', age: 43, gameMorePlayed: 'League of Legends' },
  { name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us' },
];


const input = document.querySelector('input[data-function="toFilterStreamers"]');

input.addEventListener('input', event => {
  const value = event.target.value.toLowerCase();

  const filtered = streamers.filter(streamer =>
    streamer.name.toLowerCase().includes(value)
  ); // filter + includes sobre texto [web:140][web:188][web:273][web:271][web:272]

  console.log(filtered);
});
