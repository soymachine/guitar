// Lecciones del Método de solfeo de Hilarión Eslava (1ª parte), vueltas a escribir para esta web.
// Las partituras están rehechas a partir de la edición impresa; ver notation.js para el formato.

/** Bloques temáticos, en el orden del método. */
export const SECTIONS = [
  { id: 'figuras', title: 'La escala y las figuras', lead: 'Redondas, blancas y silencios sobre la escala de Do.', from: 1, to: 6 },
  { id: 'negras', title: 'La negra', lead: 'Grados conjuntos con negras, blancas y sus silencios.', from: 7, to: 10 },
  { id: 'terceras', title: 'Los intervalos', lead: 'Terceras, cuartas, quintas, sextas y octavas, con y sin preparación.', from: 11, to: 20 },
  { id: 'compasillo', title: 'El compasillo', lead: 'Cuatro partes por compás, con calderón, puntillo y silencio de negra.', from: 21, to: 29 },
];

export const LESSONS = [
  {
    n: 1, section: 'figuras', title: 'La escala', meter: '2/2',
    tip: 'Cada nota es una redonda: dura un compás entero. Entona despacio y con la afinación exacta.',
    src: 'c4w | d4w | e4w | f4w | g4w | a4w | b4w | c5w | c5w | b4w | a4w | g4w | f4w | e4w | d4w | c4w',
  },
  {
    n: 2, section: 'figuras', title: 'La escala con silencios de redonda', meter: '2/2',
    tip: 'El silencio de redonda dura un compás completo, como la figura. Cuéntalo sin cantar.',
    src: 'rw | c4w | d4w | e4w | f4w | rw | g4w | a4w | b4w | c5w | rw | c5w | b4w | a4w | g4w | rw | f4w | e4w | d4w | c4w',
  },
  {
    n: 3, section: 'figuras', title: 'La blanca', meter: '2/2',
    tip: 'Entran dos blancas en cada compás y cada una vale una parte.',
    src: 'c4h c4h | d4h d4h | e4h e4h | f4h f4h | g4h g4h | a4h a4h | b4h b4h | c5h c5h | b4h b4h | a4h a4h | g4h g4h | f4h f4h | e4h e4h | d4h d4h | c4w',
  },
  {
    n: 4, section: 'figuras', title: 'La ligadura', meter: '2/2',
    tip: 'Dos notas iguales unidas por una línea curva suenan como una sola, con la duración de las dos.',
    src: 'c4h c4h | d4w | e4h f4h | g4w | a4h b4h | c5w | rw | c5h c5h | b4w | a4h g4h | f4w | e4h d4h | c4w~ | c4w',
  },
  {
    n: 5, section: 'figuras', title: 'El silencio de blanca', meter: '2/2',
    tip: 'El silencio de blanca vale una parte: se sitúa sobre una línea del pentagrama.',
    src: 'rh c4h | c4h d4h | d4h e4h | e4h f4h | f4h g4h | g4h a4h | a4h b4h | b4h c5h | c5w | rh c5h | c5h b4h | b4h a4h | a4h g4h | g4h f4h | f4h e4h | e4h d4h | d4h c4h | c4w~ | c4w',
  },
  {
    n: 6, section: 'figuras', title: 'Blancas y silencios de blanca', meter: '2/2',
    tip: 'Fíjate en dónde cae el silencio de blanca dentro del compás: unas veces va al final y otras al principio.',
    src: 'c4h d4h | c4h rh | d4h e4h | d4h rh | e4h f4h | e4h rh | f4h g4h | f4h rh | g4h a4h | g4h a4h | b4h a4h | b4h c5h | b4h rh | rh c5h | b4h c5h | rh b4h | a4h b4h | rh a4h | g4h a4h | g4h f4h | g4h f4h | e4h f4h | e4h d4h | e4h d4h | c4h d4h | c4w~ | c4w~ | c4w',
  },
  {
    n: 7, section: 'negras', title: 'La escala de blanca en blanca', meter: '2/2',
    tip: 'Sube y baja la escala de dos en dos notas por compás. Llega al Do agudo y vuelve.',
    src: 'c4h d4h | e4h f4h | g4h a4h | b4h c5h | d5h e5h | f5h e5h | d5h c5h | b4h a4h | g4h f4h | e4h d4h | c4w',
  },
  {
    n: 8, section: 'negras', title: 'La negra', meter: '2/2',
    tip: 'La negra vale la mitad de una blanca: entran cuatro en cada compás y cada una vale media parte.',
    src: 'c4q d4q e4q f4q | g4h rh | g4q a4q b4q c5q | d5h rh | d5q e5q f5q e5q | d5h rh | d5q c5q b4q a4q | g4h rh | g4q f4q e4q d4q | c4h rh | c4q d4q e4q e4q | f4h rh | f4q g4q a4q a4q | b4h rh | b4q c5q d5q d5q | e5h rh | e5q d5q c5q b4q | a4q g4q f4q e4q | d4w | c4w',
  },
  {
    n: 9, section: 'negras', title: 'Negras con silencios de blanca', meter: '2/2',
    tip: 'Cuatro negras, silencio de blanca, y vuelta a empezar una nota más arriba o más abajo.',
    src: 'c4q c4q d4q e4q | f4q g4q a4q b4q | c5q b4q c5q b4q | a4h rh | g4q g4q a4q b4q | c5q d5q e5q f5q | e5q d5q c5q b4q | c5h rh | c5q c5q d5q e5q | f5h rh | f5q e5q d5q c5q | b4h rh | b4q b4q c5q d5q | e5h rh | e5q d5q c5q b4q | a4h rh | a4q a4q b4q c5q | d5h rh | d5q c5q b4q a4q | g4h rh | g4q g4q a4q b4q | c5q b4q a4q g4q | a4q g4q f4q e4q | f4h rh | f4q f4q g4q a4q | b4q a4q g4q f4q | g4q f4q e4q d4q | e4h rh | e4q e4q f4q g4q | a4w | g4q f4q e4q d4q | c4w',
  },
  {
    n: 10, section: 'negras', title: 'Grados conjuntos con negras', meter: '2/2',
    tip: 'Las redondas que cierran cada frase te dan tiempo para comprobar la afinación antes de seguir.',
    src: 'c4q d4q e4q f4q | g4q g4q f4q e4q | d4q e4q f4q g4q | a4h rh | a4q b4q c5q d5q | e5q e5q d5q c5q | b4q a4q g4q f4q | e4h rh | e4q d4q e4q f4q | g4w | f4q e4q f4q g4q | a4w | a4q g4q a4q b4q | c5w | b4q a4q b4q c5q | d5w | c5q b4q c5q d5q | e5w | d5q c5q d5q e5q | f5w | e5q d5q c5q d5q | c5w | c5q b4q a4q b4q | a4w | a4q g4q f4q g4q | f4w | e4q d4q c4q d4q | c4w~ | c4w~ | c4w',
  },
  {
    n: 11, section: 'terceras', title: 'Terceras con preparación', meter: '2/2',
    tip: 'Antes de cada salto de tercera, el oído recibe las notas por grados conjuntos (Do Re Do Re…) y después llega el salto.',
    src: 'c4q d4q c4q d4q | e4h c4h | e4h rh | d4q e4q d4q e4q | f4h d4h | f4h rh | e4q f4q e4q f4q | g4h e4h | g4h rh | f4q g4q f4q g4q | a4h f4h | a4h rh | g4q a4q g4q a4q | b4h g4h | b4h rh | a4q b4q a4q b4q | c5h a4h | c5h rh | b4q c5q b4q c5q | d5h b4h | d5h rh | c5q d5q c5q d5q | e5h c5h | e5h rh | e5q d5q e5q d5q | c5h e5h | c5h rh | d5q c5q d5q c5q | b4h d5h | b4h rh | c5q b4q c5q b4q | a4h c5h | a4h rh | b4q a4q b4q a4q | g4h b4h | g4h rh | a4q g4q a4q g4q | f4h a4h | f4h rh | g4q f4q g4q f4q | e4h g4h | e4h rh | f4q e4q f4q e4q | d4h f4h | d4h rh | e4q d4q e4q d4q | c4h e4h | c4w',
  },
  {
    n: 12, section: 'terceras', title: 'Terceras sin preparación', meter: '2/2',
    tip: 'Aquí el salto de tercera llega directamente, sin la introducción por grados conjuntos de la lección anterior.',
    src: 'c4h e4h | d4h f4h | e4w | c4h rh | e4h g4h | f4h a4h | g4w | e4h rh | g4q a4q b4q c5q | d5h rh | d5q c5q b4q a4q | g4h rh | g4h b4h | a4h c5h | b4w | g4h rh | b4h d5h | c5h e5h | d5w | b4h rh | d5q c5q d5q e5q | f5w | e5w | d5h rh | f5h d5h | e5h c5h | d5w | b4h rh | c5h a4h | b4h g4h | a4w | f4h rh | a4h f4h | e4h g4h | f4h d4h | c4h rh || c4h e4h | g4w | f4h a4h | c5w | b4h d5h | f5h d5h | b4h g4h | f4h d4h | c4w',
  },
  {
    n: 13, section: 'terceras', title: 'Cuartas con preparación', meter: '2/2',
    tip: 'Antes de cada salto de cuarta, las notas se oyen por grados conjuntos.',
    src: 'c4q c4q d4q e4q | f4h c4h | f4h rh | d4q d4q e4q f4q | g4h d4h | g4h rh | e4q e4q f4q g4q | a4h e4h | a4h rh | g4q g4q a4q b4q | c5h g4h | c5h rh | a4q a4q b4q c5q | d5h a4h | d5h rh | b4q b4q c5q d5q | e5h b4h | e5h rh | c5q c5q d5q e5q | f5h c5h | f5h rh | f5q f5q e5q d5q | c5h f5h | c5h rh | e5q e5q d5q c5q | b4h e5h | b4h rh | d5q d5q c5q b4q | a4h d5h | a4h rh | c5q c5q b4q a4q | g4h c5h | g4h rh | a4q a4q g4q f4q | e4h a4h | e4h rh | g4q g4q f4q e4q | d4h g4h | d4h rh | f4q f4q e4q d4q | c4h f4h | c4w~ | c4w',
  },
  {
    n: 14, section: 'terceras', title: 'Cuartas sin preparación', meter: '2/2',
    tip: 'Saltos de cuarta directos, de dos en dos blancas.',
    src: 'c4h f4h | d4h g4h | e4h a4h | f4h rh | g4h c5h | a4h d5h | b4h e5h | c5h rh | c5h f5h | c5h e5h | b4h d5h | c5h rh | e5h b4h | d5h a4h | c5w | g4h rh | a4h e4h | g4h d4h | f4w | c4h rh | c4h e4h | c4h f4h | d4h g4h | c4w || c4h e4h | g4h c5h | a4h rh | a4h d5h | f5h d5h | b4h rh | b4h d5h | b4h g4h | d4h g4h | c4w',
  },
  {
    n: 15, section: 'terceras', title: 'Quintas con preparación', meter: '2/2',
    tip: 'Cuatro negras por grados conjuntos preparan cada salto de quinta. Fíjate en las dos redondas que sustituyen al silencio.',
    src: 'c4q d4q e4q f4q | g4h c4h | g4h rh | d4q e4q f4q g4q | a4h d4h | a4h rh | e4q f4q g4q a4q | b4h e4h | b4w | e4h rh | f4q g4q a4q b4q | c5h f4h | c5h rh | g4q a4q b4q c5q | d5h g4h | d5h rh | a4q b4q c5q d5q | e5h a4h | e5h rh | e5q d5q c5q b4q | a4h e5h | a4h rh | d5q c5q b4q a4q | g4h d5h | g4h rh | c5q b4q a4q g4q | f4h c5h | f4w | c5h rh | b4q a4q g4q f4q | e4h b4h | e4h rh | a4q g4q f4q e4q | d4h a4h | d4h rh | g4q f4q e4q d4q | c4h g4h | c4w',
  },
  {
    n: 16, section: 'terceras', title: 'Quintas sin preparación', meter: '2/2',
    tip: 'Quintas directas, con silencios de blanca al principio o al final del compás.',
    src: 'rh c4h | g4h d4h | a4h e4h | b4w | e4h rh | rh f4h | c5h g4h | d5h a4h | e5w | a4h rh | rh e5h | a4h d5h | g4h c5h | f4w | c5h rh | rh b4h | e4h a4h | d4h g4h | c4w || c4h g4h | g4w | c5h rh | f4h c5h | c5w | f5h rh | d5h g4h | g4w | d4h a4h | g4w | c4w',
  },
  {
    n: 17, section: 'terceras', title: 'Sextas con preparación', meter: '2/2',
    tip: 'Cada sexta se prepara con una nota repetida y una escala corta de cuatro negras.',
    src: 'c4h c4h | d4q e4q f4q g4q | a4h c4h | a4h rh | d4h d4h | e4q f4q g4q a4q | b4h d4h | b4h rh | e4h e4h | f4q g4q a4q b4q | c5h e4h | c5h rh | f4h f4h | g4q a4q b4q c5q | d5h f4h | d5h rh | g4h g4h | a4q b4q c5q d5q | e5h g4h | e5h rh | a4h a4h | b4q c5q d5q e5q | f5h a4h | f5h rh | f5h f5h | e5q d5q c5q b4q | a4h f5h | a4h rh | e5h e5h | d5q c5q b4q a4q | g4h e5h | g4h rh | d5h d5h | c5q b4q a4q g4q | f4h d5h | f4h rh | c5h c5h | b4q a4q g4q f4q | e4h c5h | e4h rh | b4h b4h | a4q g4q f4q e4q | d4h b4h | d4h rh | a4h a4h | g4q f4q e4q d4q | c4h a4h | c4w',
  },
  {
    n: 18, section: 'terceras', title: 'Sextas sin preparación', meter: '2/2',
    tip: 'Las sextas suben entre un compás y el siguiente; dentro del compás, la quinta baja.',
    src: 'c4w | a4h d4h | b4h e4h | c5h rh | f4w | d5h g4h | e5h a4h | f5h rh | f5w | a4h e5h | g4h d5h | f4h rh | c5w | e4h b4h | d4h a4h | c4h rh || e4h c5h | g4h e5h | d5h rh | f4h d5h | a4h f5h | d5h rh | d5h b4h | g4h b4h | d4h g4h | c4w',
  },
  {
    n: 19, section: 'terceras', title: 'Octavas con preparación', meter: '2/2',
    tip: 'Una escala de dos compases lleva hasta la octava; cada salto de octava vuelve a la nota de partida.',
    src: 'c4q d4q e4q f4q | g4q a4q b4q c5q | c4h c5h | c4h rh | d4q e4q f4q g4q | a4q b4q c5q d5q | d4h d5h | d4h rh | e4q f4q g4q a4q | b4q c5q d5q e5q | e4h e5h | e4h rh | f4q g4q a4q b4q | c5q d5q e5q f5q | f4h f5h | f4h rh | f5q e5q d5q c5q | b4q a4q g4q f4q | f5h f4h | f5h rh | e5q d5q c5q b4q | a4q g4q f4q e4q | e5h e4h | e5h rh | d5q c5q b4q a4q | g4q f4q e4q d4q | d5h d4h | d5h rh | c5q b4q a4q g4q | f4q e4q d4q c4q | c5w | c4w',
  },
  {
    n: 20, section: 'terceras', title: 'Octavas sin preparación', meter: '2/2',
    tip: 'Antes de pasar a la lección 21 conviene estar seguro de todos los intervalos anteriores. Esta lección termina en el Do agudo.',
    src: 'c4h c5h | c4w | a4h g4h | d4h rh | d4h d5h | d4w | a4h g4h | e4h rh | e4h e5h | e4w | c5h b4h | a4h rh | f4h f5h | f4w | d5h c5h | b4h rh | e5h e4h | e4h a4h | d5h d4h | d4h g4h | c5h c4h | c4h f4h | e4h e5h | d5h d4h | c4h rh || c4h c5h | e4h e5h | d5h rh | d4h d5h | f4h f5h | e5h rh | e5h e4h | e5w | d5h d4h | b4w | c5w',
  },
  {
    n: 21, section: 'compasillo', title: 'Primera lección en compasillo', meter: '4/4', aire: 'Andante',
    tip: 'Ahora cada compás tiene cuatro partes: la 1.ª y la 3.ª son fuertes. Una negra vale una parte; la redonda, cuatro.',
    src: 'c4q d4q c4q d4q | e4q f4q e4q f4q | g4w | e4h rh | d4q e4q d4q e4q | f4q g4q f4q g4q | a4w | f4h rh | f4q g4q f4q d4q | e4w | g4q a4q g4q e4q | f4w | f4q g4q f4q d4q | e4q f4q e4q c4q | d4w | g4h rh | c4q d4q e4q f4q | g4q a4q b4q c5q | a4w | f4h rh | g4q a4q b4q c5q | d5q e5q f5q d5q | e5w | c5h rh | e5q f5q e5q d5q | c5w | b4q d5q c5q b4q | a4h rh | b4q d5q c5q b4q | c5q e5q d5q c5q | b4q d5q c5q b4q | a4q c5q b4q a4q | g4w~ | g4w | rw | rw | c4q d4q c4q d4q | e4q f4q e4q f4q | g4w | e4h rh | d4q e4q d4q e4q | f4q g4q f4q g4q | a4w | f4h rh | d4q e4q f4q d4q | e4q f4q g4q e4q | f4q g4q a4q f4q | g4q a4q b4q g4q | c5w | g4w | e4w | g4w | c4w',
  },
  {
    n: 22, section: 'compasillo', title: 'El calderón', meter: '4/4', aire: 'Andante',
    tip: 'El calderón (punto de reposo) suspende el compás: en el compás 24 la blanca se sostiene más de lo que vale.',
    src: 'c4q e4q c4q e4q | g4h c5h | b4q a4q g4q f4q | e4h c4h | e4q g4q e4q g4q | c5h e5h | d5q c5q b4q a4q | g4h rh | d5q c5q b4q a4q | g4h b4h | a4q c5q b4q a4q | b4h g4h | d5q c5q b4q a4q | g4h b4h | a4q c5q b4q a4q | g4h rh | g4q a4q g4q a4q | b4h g4h | b4q c5q b4q c5q | d5h g4h | d5q e5q d5q e5q | f5h d5h | b4q g4q a4q f4q | d4h^ rh | c4q e4q c4q e4q | g4h c5h | b4q a4q g4q f4q | e4h c4h | e4q g4q e4q g4q | c5h e5h | d5q f5q e5q d5q | c5h g4h | b4q d5q c5q b4q | c5h e5h | a4q f5q e5q d5q | g4q e5q d5q c5q | b4q g4q a4q b4q | c5w~ | c5w | e4h g4h | c5q g4q e4q g4q | c4w',
  },
  {
    n: 23, section: 'compasillo', title: 'Saltos con notas repetidas', meter: '4/4', aire: 'Andante',
    tip: 'Fíjate en cómo se repiten las notas antes de cada salto de octava (Do-Do-Do agudo-Do agudo).',
    src: 'c5w | g4h f4h | e4q d4q e4q f4q | d4h rh | d5w | a4h g4h | f4q e4q f4q g4q | e4h rh | a4w | a4q d4q e4q f4q | g4q e4q a4q g4q | f4h rh | g4w | g4q c4q d4q e4q | f4q d4q g4q f4q | e4h rh | c4q c4q c5q c5q | c5h f4h | d4q d4q d5q d5q | d5h g4h | e4q e4q e5q e5q | e5h a4h | d5q d5q c5q c5q | b4h rh | c5w | g4h f4h | e4q d4q e4q g4q | f4h rh | a4q a4q a4q a4q | d5w | g4q g4q g4q g4q | c5q c5q e4q e4q | a4q a4q g4q g4q | c4w',
  },
  {
    n: 24, section: 'compasillo', title: 'Silencios dentro del compás', meter: '4/4', aire: 'Andante',
    tip: 'Los silencios de blanca van unas veces al principio y otras al final del compás: cuéntalos como si cantaras.',
    src: 'rh c5h | e5h a4h | c5h f4h | a4w | a4q d4q rh | d5h f5h | d5h g4h | g4w | g4q c4q rh | c5q e4q rh | a4q b4q c5q a4q | b4q e5q rh || e5q a4q rh | a4q d5q rh | d5q g4q rh | g4q c5q c5q e5q | d5q b4q b4q g4q | d5q c5q c5q a4q | g4h rh | rh g4q a4q | b4h c5h | rh a4q g4q | f4h rh | rh d5q c5q | b4h rh | rh g4q f4q | e4q g4q g4q c5q | c5q e5q e5q a4q | d5h b4h | c5w',
  },
  {
    n: 25, section: 'compasillo', title: 'El puntillo', meter: '4/4', aire: 'Andante',
    tip: 'El puntillo suma a la figura la mitad de su valor: la blanca con puntillo vale tres partes y la negra que le sigue completa el compás.',
    warning: 'En el escaneo, los compases 46, 47 y 48 solo muestran unos puntos al principio de cada compás y les falta la figura. Aquí se han completado con silencios para que sumen: compruébalos con tu libro.',
    src: 'c5h. g4q | d5h. g4q | e5h d5q c5q | c5h b4q c5q | d5h. g4q | e5h. c5q | f5h e5q d5q | d5h c5q d5q | e5h. e4q | e4h. b4q | c5h c5q b4q | a4h rh | d5h. d4q | d4h. a4q | b4h b4q a4q | g4h rh | a4h. c5q | b4h. g4q | a4q b4q c5h | c5q b4q a4h | b4h. d5q | c5h. a4q | b4q c5q d5h | d5q c5q b4h | b4h. d5q | c5h. g4q | f4h. f4q | e4h. e4q | d4q a4q g4h | g4q c5q b4h | b4q e5q d5h | rw | c5h. g4q | d5h. g4q | e5h d5q c5q | c5h b4q c5q | d5h. g4q | e5h. c5q | f5h e5q d5q | d5h c5q d5q | e5h. c5q | a4h. d5q | g4h g4q c5q | b4h b4q d5q | c5w | rh g4h | rq g4q e4h | rq e4q g4h | c4w',
  },
  {
    n: 26, section: 'compasillo', title: 'El silencio de negra', meter: '4/4', aire: 'Andante',
    tip: 'El silencio de negra vale una parte y se escribe en cualquier lugar del pentagrama.',
    src: 'c4h. e4q | g4h. c5q | f4h. a4q | g4h e4q rq | a4h. d5q | g4h. c5q | f4q g4q e4q g4q | d4h g4q rq | d5h. c5q | b4h. g4q | c5h. e4q | a4h f4q rq | f5h. d5q | e5h. c5q | a4h. b4q | c5h c4q rq | g4h. c4q | a4h. f4q | e4q g4q c4q c5q | f4h rh | g4h. d5q | g4h. e5q | d5q a4q b4q g4q | c5q rq rq e4q | a4q rq rq d4q | rq e4q rq d4q | c4w',
  },
];

export const lessonByN = (n) => LESSONS.find((l) => l.n === n);
