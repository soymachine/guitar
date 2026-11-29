// Pestaña "Teoría" de Solfeo: resumen propio de los "Conocimientos preliminares" del método de Eslava.
import { h } from '../ui.js';
import { onLeave } from '../quiz.js';
import { miniScore } from './mini.js';
import { playPulses } from './player.js';
import { AIRES } from './notation.js';

const p = (...c) => h('p', {}, ...c);
const b = (t) => h('b', {}, t);
const em = (t) => h('em', {}, t);

function section(title, open, ...body) {
  const d = h('details', { class: 'th card', open }, h('summary', {}, h('h2', {}, title)), h('div', { class: 'th-body' }, ...body));
  return d;
}

/** Botón que marca el pulso con acentos para oír cómo se siente un compás o un aire. */
function pulseButton(label, { bpm, pattern, cycles = 2 }) {
  let stop = null, timer = 0;
  const btn = h('button', { class: 'btn-ghost', type: 'button' }, label);
  const reset = () => { stop = null; btn.textContent = label; };
  btn.onclick = () => {
    if (stop) { stop(); clearTimeout(timer); reset(); return; }
    stop = playPulses({ bpm, pattern, cycles });
    btn.textContent = '■ Parar';
    timer = setTimeout(reset, (cycles * pattern.length * 60 * 1000) / bpm + 200);
  };
  onLeave(() => { stop?.(); clearTimeout(timer); });
  return btn;
}

function figureRow(name, rest, src, partsBinary, partsCommon, note) {
  return h('div', { class: 'fig-row' },
    h('div', { class: 'fig-name' }, h('b', {}, name), h('span', { class: 'muted' }, `Silencio: ${rest}`)),
    miniScore(src, '2/2', { label: '▶ Figura y silencio' }),
    h('div', { class: 'fig-vals' },
      h('span', {}, h('small', {}, 'en ¢'), partsBinary),
      h('span', {}, h('small', {}, 'en C'), partsCommon)),
    note ? h('p', { class: 'muted fig-note' }, note) : null);
}

export function theoryTab(host) {
  host.replaceChildren(
    section('Qué es el solfeo', true,
      p(b('Música'), ' es el arte de combinar bien los sonidos y el tiempo. Todo lo que se escribe en una partitura pertenece a una de esas dos cosas:'),
      h('ul', {},
        h('li', {}, b('Sonido: '), 'las claves, los signos (las notas), las alteraciones y los matices como ', em('p'), ' (piano) o ', em('f'), ' (forte).'),
        h('li', {}, b('Tiempo: '), 'los aires, los compases, las figuras, los puntillos, los silencios y los calderones.')),
      p(b('Solfeo'), ' es el fundamento de todo lo demás: el arte de medir bien y entonar, dando a cada signo su propio nombre. Por eso el método empieza por aquí.'),
      p('Cada lección se estudia en dos pasos: primero se ', b('lee el ritmo'), ' (se cuentan las partes con la mano o con el pie) y después se ', b('entona'), ' con los nombres de las notas.')),

    section('El pentagrama, los signos y la clave de sol', false,
      p('El ', b('pentagrama'), ' son cinco líneas y cuatro espacios, que se cuentan de abajo arriba: 1.ª línea, 1.er espacio, 2.ª línea…'),
      p('Los ', b('signos'), ' son siete: ', b('Do, Re, Mi, Fa, Sol, La, Si'), '. Repetidos hacia arriba y hacia abajo forman todos los sonidos.'),
      p('La ', b('clave'), ' es la señal del principio que fija el lugar de cada signo. La ', b('clave de sol'), ' se coloca en la 2.ª línea: esa línea es Sol, y a partir de ahí es fácil saber dónde está el resto. Las notas que no caben en el pentagrama usan ', b('líneas adicionales'), '.'),
      miniScore('g4w | a4w | b4w | c5w | d5w | e5w | f5w | g5w | a5w | b5w | c6w', '2/2', { names: true, label: '▶ Hacia arriba' }),
      miniScore('g4w | f4w | e4w | d4w | c4w | b3w | a3w | g3w', '2/2', { names: true, label: '▶ Hacia abajo' }),
      p(h('span', { class: 'muted' }, 'Para guitarristas: la guitarra se escribe una octava más aguda de lo que suena. Aquí las notas suenan como lo haría tu guitarra, y al pulsar una nota en la partitura se ve su posición en el mástil.'))),

    section('El compás', false,
      p('El ', b('compás'), ' es una pequeña porción de tiempo dividida en 2, 3 o 4 partes, que sirve para medir el valor de las figuras. Se indica con una señal junto a la clave, y una ', b('línea divisoria'), ' separa un compás de otro.'),
      h('div', { class: 'two-col' },
        h('div', {},
          h('h3', {}, 'Compás binario ¢'),
          p('Se divide en ', b('dos partes'), ' que se marcan con dos movimientos de la mano: ', em('dar'), ' (abajo) y ', em('alzar'), ' (arriba). La 1.ª parte es fuerte y la 2.ª, débil.'),
          miniScore('c4h c4h | d4h d4h | e4w', '2/2', { names: true }),
          pulseButton('▶ Oír las 2 partes', { bpm: 60, pattern: [true, false] })),
        h('div', {},
          h('h3', {}, 'Compasillo C'),
          p('Se divide en ', b('cuatro partes'), '. La 1.ª y la 3.ª son fuertes; la 2.ª y la 4.ª, débiles.'),
          miniScore('c4q d4q e4q f4q | g4h f4h | e4w', '4/4', { names: true }),
          pulseButton('▶ Oír las 4 partes', { bpm: 72, pattern: [true, false, true, false] }))),
      p(h('span', { class: 'muted' }, 'Las partes fuertes y débiles del compás son en música lo que las sílabas acentuadas y las átonas en el lenguaje.'))),

    section('Las figuras y sus silencios', false,
      p('La ', b('figura'), ' es la forma que se da a una nota para fijar su duración. Cada figura tiene su ', b('silencio'), ', que dura lo mismo pero no suena. Las tres primeras:'),
      figureRow('Redonda', 'barra colgada de una línea', 'b4w | rw', '1 compás (2 partes)', '4 partes', 'Vale un compás entero.'),
      figureRow('Blanca', 'barra apoyada sobre una línea', 'b4h b4h | rh rh', '1 parte', '2 partes', 'Es la mitad de una redonda.'),
      figureRow('Negra', 'zigzag, en cualquier parte del pentagrama', 'b4q b4q b4q b4q | rq rq rq rq', '½ parte', '1 parte', 'Es la mitad de una blanca.'),
      p(h('span', { class: 'muted' }, 'Unas veces el silencio va al final del compás y otras al principio: cuéntalo siempre con la misma regularidad que si estuvieras cantando.'))),

    section('Ligadura, puntillo y calderón', false,
      p(b('Ligadura: '), 'cuando dos notas del mismo nombre y sonido están unidas por una línea curva, no se pronuncia la segunda: se prolonga la primera y se le suma el valor de la otra.'),
      miniScore('g4w~ | g4w | rw', '2/2', { names: true }),
      p(b('Puntillo: '), 'el punto a la derecha de una nota le suma la mitad de su valor. Una redonda con puntillo vale uno y medio compases; una blanca con puntillo, tres partes en el compasillo.'),
      miniScore('g4h. a4q | b4w', '4/4', { names: true }),
      p(b('Calderón'), ' (punto de reposo, también «fermata»): un semicírculo con un punto, sobre o bajo una nota o silencio, que interrumpe un momento el discurso musical y suspende el compás. Aquí se mantiene el doble.'),
      miniScore('c4q d4q e4q f4q | g4w^ | c4w', '4/4', { names: true })),

    section('Los aires', false,
      p('El ', b('aire'), ' indica lo deprisa o despacio que se lleva el compás. Se escribe con una palabra italiana al principio de la pieza. Son cuatro los principales:'),
      h('div', { class: 'aires' },
        ...[['Allegro', 'aprisa'], ['Andante', 'muy moderado'], ['Adagio', 'despacio'], ['Largo', 'muy despacio']]
          .map(([name, desc]) => h('div', { class: 'aire' }, h('div', {}, b(name), h('span', { class: 'muted' }, ` · ${desc}`)),
            pulseButton('▶ Pulso', { bpm: AIRES[name], pattern: [true, false, false, false], cycles: 2 })))),
      p('Y estas son las modificaciones que van apareciendo en las lecciones:'),
      h('ul', {},
        h('li', {}, b('Andantino: '), 'más lento que el Andante (según Eslava, que lo considera su diminutivo).'),
        h('li', {}, b('Allegro moderato: '), 'algo más aprisa que el Andante y más despacio que el Allegro.'),
        h('li', {}, b('Allegretto: '), 'igual que el Allegro moderato, de carácter más sencillo y ligero.'),
        h('li', {}, b('Maestoso: '), 'un poco más despacio que el Allegretto, de carácter majestuoso.')),
      p(h('span', { class: 'muted' }, 'El libro solo da el orden relativo. Los pulsos por minuto de los botones y de las lecciones son una referencia mía, con el metrónomo de hoy; ajusta el tempo como te convenga. Al empezar una lección conviene cantarla despacio, aunque el aire sea rápido.'))),

    section('Los intervalos y la «preparación»', false,
      p('Un ', b('intervalo'), ' es la distancia de un sonido a otro. Los ', b('conjuntos'), ' son los de notas vecinas (de un tono o de medio tono, un semitono) y los ', b('disjuntos'), ' son los saltos: terceras, cuartas, quintas, sextas y octavas.'),
      p('En las lecciones de saltos el método distingue dos formas de trabajarlos. En las ', b('con preparación'), ' las notas del salto se oyen antes por grados conjuntos, así que el oído ya lleva la referencia. Mira la lección 11: primero ', em('Do Re Do Re'), ', luego el salto a ', em('Mi'), ' y la vuelta a ', em('Do'), '.'),
      miniScore('c4q d4q c4q d4q | e4h c4h | e4h rh', '2/2', { names: true, label: '▶ Tercera con preparación' }),
      p(h('span', { class: 'muted' }, 'Las lecciones «sin preparación» presentan el salto directamente, sin esa introducción.'))),

    section('Sobre esta sección', false,
      p('Está basada en la ', b('1.ª parte del Método de solfeo de Hilarión Eslava'), ' (un método clásico del siglo XIX), a partir de la edición de Ediciones Musicales Mega (1999) que te ha facilitado tu profesor.'),
      p('Los textos están resumidos y reescritos, y las partituras se han ', b('vuelto a escribir'), ' para poder oírlas y seguirlas; no se reproduce el escaneo del libro. Se omiten los consejos para la emisión de la voz y los comentarios sobre canto.'),
      p('Comprueba las partituras con el libro delante: si ves una diferencia, dímela y la corrijo.')),
  );
}
