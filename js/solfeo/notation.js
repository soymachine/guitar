// Formato de texto de las lecciones de solfeo y su interpretación.
//
//   compases separados por "|" ("||" = doble barra); en cada compás, figuras separadas por espacios.
//   nota:    <letra><octava><duración>[.][~][^]     p. ej.  c4h  g4q.  d5w~  e4h^
//   silencio: r<duración>[.]                          p. ej.  rw  rh  rq
//   duración: w redonda · h blanca · q negra · e corchea · s semicorchea
//   "."  puntillo (×1,5)   "~"  ligadura con la nota siguiente   "^"  calderón
//   alteración (opcional, delante de la letra): "+" sostenido · "-" bemol · "=" becuadro
//
// Las alturas son las ESCRITAS (do central = c4); la guitarra suena una octava más grave.
import * as T from '../theory.js';

const LETTERS = { c: 0, d: 1, e: 2, f: 3, g: 4, a: 5, b: 6 };
const DURATIONS = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
const ACC = { '+': 1, '-': -1, '=': 0 };

/** Compases: len = unidades (negras) por compás · beat = unidades por pulso. */
export const METERS = {
  '2/2': { key: '2/2', glyph: 'cut', len: 4, beat: 2, label: 'Compasillo binario ¢ (2 partes)' },
  '4/4': { key: '4/4', glyph: 'common', len: 4, beat: 1, label: 'Compasillo C (4 partes)' },
  '2/4': { key: '2/4', glyph: '2/4', len: 2, beat: 1, label: 'Compás de 2 por 4' },
};

/** Tempos orientativos (pulsos por minuto) de los "aires" del método. */
export const AIRES = {
  Largo: 46, Adagio: 58, Andantino: 68, Andante: 80, Maestoso: 92,
  'Allegro moderato': 100, Allegretto: 104, Allegro: 126,
};

/**
 * Interpreta una lección. Devuelve { meter, measures, events, problems, minStep, maxStep }.
 * Cada evento: { i, m, kind, step, acc, dur, dots, t, tieNext, tiePrev, fermata, strike, soundDur }
 */
export function parseLesson(src, meterKey) {
  const meter = METERS[meterKey];
  if (!meter) throw new Error(`Compás desconocido: ${meterKey}`);
  const problems = [];
  const measures = [];
  const events = [];
  let t = 0;

  const parts = src.split(/(\|\|?)/); // contenido, separador, contenido, separador…
  const chunks = [];
  for (let k = 0; k < parts.length; k += 2) {
    const text = parts[k].trim();
    if (text) chunks.push({ text, double: parts[k + 1] === '||' });
  }
  chunks.forEach(({ text: chunk, double }, m) => {
    const measure = { n: m + 1, events: [], dur: 0, double };
    for (const tok of chunk.split(/\s+/)) {
      const ev = parseToken(tok);
      if (!ev) { problems.push(`compás ${m + 1}: figura no válida «${tok}»`); continue; }
      ev.i = events.length;
      ev.m = m;
      ev.t = t;
      t += ev.dur;
      measure.dur += ev.dur;
      measure.events.push(ev);
      events.push(ev);
    }
    if (Math.abs(measure.dur - meter.len) > 1e-9) {
      problems.push(`compás ${m + 1}: suma ${measure.dur} y debería sumar ${meter.len}`);
    }
    measures.push(measure);
  });

  // Ligaduras: la nota ligada no se vuelve a tocar, se alarga la primera
  events.forEach((ev, i) => {
    ev.strike = ev.kind === 'note';
    ev.soundDur = ev.dur;
  });
  events.forEach((ev, i) => {
    if (ev.kind !== 'note' || !ev.tieNext) return;
    const next = events[i + 1];
    if (!next || next.kind !== 'note' || next.step !== ev.step || (next.acc ?? 0) !== (ev.acc ?? 0)) {
      problems.push(`compás ${ev.m + 1}: la ligadura no une dos notas iguales`);
      ev.tieNext = false;
      return;
    }
    next.tiePrev = true;
    next.strike = false;
  });
  for (let i = events.length - 1; i >= 0; i--) {
    const ev = events[i];
    if (ev.kind === 'note' && ev.tieNext && events[i + 1]?.tiePrev) ev.soundDur = ev.dur + events[i + 1].soundDur;
  }

  const steps = events.filter((e) => e.kind === 'note').map((e) => e.step);
  return {
    meter, measures, events, problems,
    minStep: steps.length ? Math.min(...steps) : 30,
    maxStep: steps.length ? Math.max(...steps) : 38,
    total: t,
  };
}

function parseToken(tok) {
  const m = tok.match(/^([+\-=]?)([a-gr])(\d?)([whqes])(\.?)([~^]*)$/);
  if (!m) return null;
  const [, acc, letter, octave, d, dot, flags] = m;
  const dur = DURATIONS[d] * (dot ? 1.5 : 1);
  const common = { dur, dots: dot ? 1 : 0, fermata: flags.includes('^'), tieNext: flags.includes('~'), tiePrev: false, d };
  if (letter === 'r') return acc || octave ? null : { ...common, kind: 'rest', step: null, acc: 0 };
  if (octave === '') return null;
  return { ...common, kind: 'note', step: Number(octave) * 7 + LETTERS[letter], acc: acc ? ACC[acc] : 0, hasAcc: !!acc };
}

/** Altura que suena en la guitarra (MIDI) de una nota del texto. */
export const soundingMidi = (ev) => T.stepToNote(ev.step, ev.acc || 0).midi;

/** Nombre de la nota (Do, Re, …) según la notación elegida en Ajustes. */
export const solfaName = (ev) => T.letterName(T.mod(ev.step, 7));

/** Texto de compás para mostrar. */
export const meterText = (meter) => (meter.key === '2/2' ? '¢' : meter.key === '4/4' ? 'C' : meter.key);
