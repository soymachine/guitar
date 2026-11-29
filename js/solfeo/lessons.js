// Lecciones del Método de solfeo de Hilarión Eslava (1ª parte), vueltas a escribir para esta web.
// Las partituras están rehechas a partir de la edición impresa; ver notation.js para el formato.

/** Bloques temáticos, en el orden del método. */
export const SECTIONS = [
  { id: 'figuras', title: 'La escala y las figuras', lead: 'Redondas, blancas y silencios sobre la escala de Do.', from: 1, to: 6 },
  { id: 'negras', title: 'La negra', lead: 'Grados conjuntos con negras, blancas y sus silencios.', from: 7, to: 10 },
  { id: 'terceras', title: 'Los intervalos', lead: 'Terceras, cuartas, quintas, sextas y octavas, con y sin preparación.', from: 11, to: 20 },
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
];

export const lessonByN = (n) => LESSONS.find((l) => l.n === n);
