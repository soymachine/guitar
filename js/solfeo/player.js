// Reproductor de lecciones: programa todas las notas en el reloj de audio y avisa de cuál suena.
import { audioCtx, scheduleNote, scheduleClick } from '../audio.js';
import { soundingMidi } from './notation.js';

/** @param {{onEvent?: (i:number)=>void, onEnd?: ()=>void}} hooks */
export function createPlayer({ onEvent, onEnd } = {}) {
  let cancels = [], raf = 0, running = false, current = -1;

  function stop() {
    cancels.forEach((c) => c());
    cancels = [];
    cancelAnimationFrame(raf);
    running = false;
  }

  /**
   * @param {object} parsed lección interpretada (notation.parseLesson)
   * @param {{bpm:number, from?:number, metronome?:boolean, countIn?:boolean, loop?:boolean}} o
   * bpm = pulsos por minuto (el pulso es la blanca en ¢ y la negra en C y 2/4)
   */
  function play(parsed, o) {
    stop();
    const ac = audioCtx();
    if (!ac) return false;
    const { meter, events } = parsed;
    const from = Math.min(Math.max(0, o.from ?? 0), events.length - 1);
    const spu = 60 / (o.bpm * meter.beat); // segundos por unidad (negra)
    let t0 = ac.currentTime + 0.12;

    if (o.countIn) {
      const pulses = meter.len / meter.beat;
      for (let k = 0; k < pulses; k++) cancels.push(scheduleClick(t0 + k * meter.beat * spu, k === 0));
      t0 += meter.len * spu;
    }

    // Instante y duración (en segundos) de cada figura; el calderón la alarga al doble
    const times = [];
    let at = t0;
    for (let i = from; i < events.length; i++) {
      const e = events[i];
      const d = e.dur * spu * (e.fermata ? 2 : 1);
      times.push({ i, at, d });
      at += d;
    }
    const endAt = at;

    times.forEach((tm, k) => {
      const e = events[tm.i];
      if (e.kind !== 'note') return;
      if (!e.strike && tm.i !== from) return; // continuación de una ligadura: no se vuelve a tocar
      let last = k;
      while (events[times[last].i].tieNext && times[last + 1] && events[times[last + 1].i].tiePrev) last++;
      const dur = times[last].at + times[last].d - tm.at;
      cancels.push(scheduleNote(soundingMidi(e), tm.at, dur * 0.97));
    });

    if (o.metronome) {
      const starts = new Set(parsed.measures.map((ms) => ms.events[0].t)); // acento en el primer pulso de cada compás
      times.forEach((tm) => {
        const e = events[tm.i];
        const scale = e.fermata ? 2 : 1;
        for (let u = Math.ceil(e.t / meter.beat - 1e-9) * meter.beat; u < e.t + e.dur - 1e-9; u += meter.beat) {
          cancels.push(scheduleClick(tm.at + (u - e.t) * spu * scale, starts.has(u)));
        }
      });
    }

    running = true;
    current = -1;
    let ptr = 0;
    const tick = () => {
      if (!running) return;
      const now = ac.currentTime;
      if (now >= endAt) {
        running = false;
        current = -1;
        onEvent?.(-1);
        onEnd?.();
        return;
      }
      if (now >= times[0].at) {
        while (ptr + 1 < times.length && now >= times[ptr + 1].at) ptr++;
        if (times[ptr].i !== current) { current = times[ptr].i; onEvent?.(current); }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return true;
  }

  return {
    play, stop,
    get running() { return running; },
    /** Índice de la figura que suena ahora (o -1). */
    get current() { return current; },
  };
}

/**
 * Clics sueltos para explicar el compás y los aires.
 * pattern: un valor por pulso del compás (true = parte fuerte). Devuelve la función que los cancela.
 */
export function playPulses({ bpm, pattern, cycles = 2 }) {
  const ac = audioCtx();
  if (!ac) return () => {};
  const t0 = ac.currentTime + 0.1;
  const stops = [];
  for (let n = 0; n < cycles * pattern.length; n++) {
    stops.push(scheduleClick(t0 + (n * 60) / bpm, pattern[n % pattern.length]));
  }
  return () => stops.forEach((s) => s());
}
