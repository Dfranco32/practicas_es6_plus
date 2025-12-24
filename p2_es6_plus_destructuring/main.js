// 2.1 En base al siguiente javascript, crea variables en base a las propiedades del objeto usando object destructuring e imprimelas por consola. Cuidado, no hace falta hacer destructuring del array, solo del objeto.

const game = {
  title: 'The last us 2',
  gender: ['action', 'zombie', 'survival'],
  year: 2020,
};

const { title, gender, year } = game; // object destructuring [web:109][web:110][web:111][web:117]
console.log(title);
console.log(gender);
console.log(year);

// 2.2 En base al siguiente javascript, usa destructuring para crear 3 variables llamadas fruit1, fruit2 y fruit3, con los valores del array. Posteriormente imprimelo por consola.

const fruits = ['Banana', 'Strawberry', 'Orange'];

const [fruit1, fruit2, fruit3] = fruits; // array destructuring [web:112][web:114][web:109][web:260]
console.log(fruit1);
console.log(fruit2);
console.log(fruit3);

// 2.3 En base al siguiente javascript, usa destructuring para crear 2 variables igualandolo a la función e imprimiendolo por consola.

const animalFunction = () => {
  return { name: 'Bengal Tiger', race: 'Tiger' };
};

const { name, race } = animalFunction(); // destructuring directamente del return de la función [web:113][web:261]
console.log(name);
console.log(race);

// 2.4 En base al siguiente javascript, usa destructuring para crear las variables name y itv con sus respectivos valores.
// Posteriormente crea 3 variables usando igualmente el destructuring para cada uno de los años y comprueba que todo esta bien imprimiendolo.

const car = { name: 'Mazda 6', itv: [2015, 2011, 2020] };

const { name: carName, itv } = car; // renombrar variable con alias [web:111][web:117]
console.log(carName);
console.log(itv);

const [itv1, itv2, itv3] = itv; // destructuring del array interno [web:112][web:114]
console.log(itv1);
console.log(itv2);
console.log(itv3);
