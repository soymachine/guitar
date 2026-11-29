// Partituras pequeñas con botón de escucha, para ilustrar la teoría.
import { h } from '../ui.js';
import { onLeave } from '../quiz.js';
import { playMidi } from '../audio.js';
import { createScore } from './score.js';
import { createPlayer } from './player.js';
import { parseLesson, soundingMidi } from './notation.js';

/**
 * @param {string} src partitura en el formato de notation.js
 * @param {string} meterKey '2/2' | '4/4' | '2/4'
 * @param {{names?: boolean, bpm?: number, label?: string}} o
 */
export function miniScore(src, meterKey, { names = false, bpm, label = '▶ Escuchar' } = {}) {
  const parsed = parseLesson(src, meterKey);
  if (parsed.problems.length) console.warn('Partitura de ejemplo con problemas:', parsed.problems);
  const score = createScore({ onNote: (ev) => { if (ev.kind === 'note') playMidi(soundingMidi(ev)); } });
  score.setNames(names);
  const btn = h('button', { class: 'btn-ghost mini-play', type: 'button' }, label);
  const player = createPlayer({
    onEvent: (i) => score.setPlaying(i),
    onEnd: () => { btn.textContent = label; },
  });
  const tempo = bpm || (parsed.meter.beat === 2 ? 44 : 72);
  btn.onclick = () => {
    if (player.running) { player.stop(); score.clearPlaying(); btn.textContent = label; return; }
    btn.textContent = '■ Parar';
    player.play(parsed, { bpm: tempo, from: 0, metronome: false, countIn: false });
  };
  onLeave(() => player.stop());
  score.setLesson(parsed);
  return h('div', { class: 'mini-score' }, h('div', { class: 'paper' }, score.el), btn);
}
