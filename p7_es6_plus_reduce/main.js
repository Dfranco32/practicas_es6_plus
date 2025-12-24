// 7.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de 
// los alumnos usando la función .reduce().

const exams = [
  { name: 'Yuyu Cabeza Crack', score: 5 },
  { name: 'Maria Aranda Jimenez', score: 1 },
  { name: 'Cristóbal Martínez Lorenzo', score: 6 },
  { name: 'Mercedez Regrera Brito', score: 7 },
  { name: 'Pamela Anderson', score: 3 },
  { name: 'Enrique Perez Lijó', score: 6 },
  { name: 'Pedro Benitez Pacheco', score: 8 },
  { name: 'Ayumi Hamasaki', score: 4 },
  { name: 'Robert Kiyosaki', score: 2 },
  { name: 'Keanu Reeves', score: 10 },
];

const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0); // suma con reduce [web:176][web:178][web:177][web:179][web:281][web:282]
console.log('Suma total:', totalScore);


// 7.2 Suma de las notas de los alumnos aprobados (por ejemplo, score >= 5)
const totalApproved = exams.reduce((acc, exam) => {
  return exam.score >= 5 ? acc + exam.score : acc;
}, 0); // reduce con condición [web:181]
console.log('Suma aprobados:', totalApproved);


// 7.3 Media de las notas de todos los exámenes
const averageScore = totalScore / exams.length; // media = suma / número de elementos [web:185][web:283]
console.log('Media:', averageScore);
