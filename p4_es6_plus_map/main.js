// 4.1 Dado el siguiente array, devuelve un array con sus nombres utilizando .map().
const users = [
  { id: 1, name: 'Abel' },
  { id: 2, name: 'Julia' },
  { id: 3, name: 'Pedro' },
  { id: 4, name: 'Amanda' },
];

const userNames = users.map(user => user.name); // ['Abel', 'Julia', 'Pedro', 'Amanda'] [web:129][web:268][web:130][web:267]
console.log(userNames);


// 4.2 Devuelve una lista con los .name y cambia a 'Anacleto' si empiezan por 'A'.
const userNamesAnacleto = users.map(user =>
  user.name.startsWith('A') ? 'Anacleto' : user.name
); // ['Anacleto', 'Julia', 'Pedro', 'Anacleto'] [web:268][web:134][web:269]
console.log(userNamesAnacleto);


// 4.3 Lista con .name y añadir ' (Visitado)' si isVisited = true.
const cities = [
  { isVisited: true, name: 'Tokyo' },
  { isVisited: false, name: 'Madagascar' },
  { isVisited: true, name: 'Amsterdam' },
  { isVisited: false, name: 'Seul' },
];

const cityNamesVisited = cities.map(city =>
  city.isVisited ? `${city.name} (Visitado)` : city.name
); // ['Tokyo (Visitado)', 'Madagascar', 'Amsterdam (Visitado)', 'Seul'] [web:129][web:268][web:133]
console.log(cityNamesVisited);
