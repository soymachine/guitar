// Dibujo de una partitura (clave de sol) en SVG, con varios sistemas que se ajustan al ancho disponible.
import { h, s } from '../ui.js';
import { solfaName } from './notation.js';

const HALF = 6;          // píxeles por paso del pentagrama (línea→espacio = 2 pasos = 12 px)
const STAFF_H = 48;      // cuatro espacios
const STEM = 36;
// Márgenes horizontales: se aprietan en pantallas estrechas (se fijan al empezar cada dibujo)
let PAD_L = 12, PAD_R = 6, CLEF_W = 38, SIG_W = 30, X_MARGIN = 6, COMPACT = 1;
function fitTo(avail) {
  if (avail < 460) { PAD_L = 8; PAD_R = 4; CLEF_W = 30; SIG_W = 24; X_MARGIN = 4; COMPACT = 0.66; }
  else if (avail < 600) { PAD_L = 10; PAD_R = 5; CLEF_W = 34; SIG_W = 28; X_MARGIN = 5; COMPACT = 0.82; }
  else { PAD_L = 12; PAD_R = 6; CLEF_W = 38; SIG_W = 30; X_MARGIN = 6; COMPACT = 1; }
}

/** Ancho que reclama cada figura dentro del compás (crece con su duración, pero poco). */
const slotWidth = (dur) => (24 + 20 * Math.sqrt(dur)) * COMPACT;

/** @param {{onNote?: (ev:object)=>void}} opts */
export function createScore({ onNote } = {}) {
  const el = h('div', { class: 'score' });
  let lesson = null, showNames = true, lastWidth = 0, playing = -1, startAt = -1, frame = 0;
  const groups = new Map(); // índice de figura -> <g> de la figura

  function build() {
    el.replaceChildren();
    groups.clear();
    if (!lesson) return;
    const avail = Math.max(240, Math.floor(el.clientWidth || 720));
    lastWidth = avail;
    fitTo(avail);
    const m = metrics(lesson);
    const systems = breakSystems(lesson, avail);
    systems.forEach((sys, k) => el.append(drawSystem(sys, k, m, avail, k === systems.length - 1)));
    if (playing >= 0) setPlaying(playing);
    if (startAt >= 0) setStart(startAt);
  }

  // ---- medidas verticales comunes a todos los sistemas ----
  function metrics(l) {
    const hasFermata = l.events.some((e) => e.fermata);
    const top = 30 + Math.max(0, l.maxStep - 38) * HALF + (hasFermata ? 16 : 0);
    const noteY = (step) => top + (38 - step) * HALF;
    const bottomLine = top + STAFF_H;
    const lowest = noteY(l.minStep);
    let stemEnd = bottomLine;
    l.events.forEach((e) => { if (e.kind === 'note' && e.step >= 34 && e.d !== 'w') stemEnd = Math.max(stemEnd, noteY(e.step) + STEM); });
    const below = Math.max(bottomLine + 12, lowest + 12, stemEnd + 4);
    const namesY = below + 14;
    const height = (showNames ? namesY + 10 : below + 4);
    return { top, noteY, bottomLine, namesY, height };
  }

  // ---- reparto de compases en sistemas ----
  function breakSystems(l, avail) {
    const natural = l.measures.map((ms) => {
      const slots = ms.events.map((e) => slotWidth(e.dur));
      return { ms, slots, w: PAD_L + slots.reduce((a, b) => a + b, 0) + PAD_R };
    });
    const systems = [];
    let cur = [], used = 0;
    const head = (k) => X_MARGIN + CLEF_W + (k === 0 ? SIG_W : 0);
    natural.forEach((nm) => {
      const room = avail - head(systems.length) - 4;
      if (cur.length && used + nm.w > room) { systems.push(cur); cur = []; used = 0; }
      cur.push(nm); used += nm.w;
    });
    if (cur.length) systems.push(cur);
    systems.forEach((measures, k) => measures.forEach((nm) => nm.ms.events.forEach((e) => { e.__sys = k; })));
    return systems.map((measures, k) => ({ k, measures, room: avail - head(k) - 4, x0: head(k), natural: measures.reduce((a, b) => a + b.w, 0) }));
  }

  // ---- un sistema ----
  function drawSystem(sys, k, m, avail, last) {
    const { top, noteY, bottomLine } = m;
    const svg = s('svg', { class: 'sc-system', viewBox: `0 0 ${avail} ${m.height}`, width: avail, height: m.height, role: 'img', 'aria-label': `Sistema ${k + 1} de la partitura` });
    // ancho extra a repartir (el último sistema no se estira del todo)
    const stretch = last && sys.natural < sys.room * 0.7 ? 1 : sys.room / sys.natural;
    const xEnd = sys.x0 + sys.natural * stretch;
    // pentagrama
    for (let i = 0; i < 5; i++) svg.append(s('line', { x1: X_MARGIN, x2: xEnd, y1: top + i * 12, y2: top + i * 12, class: 'sc-line' }));
    svg.append(s('line', { x1: X_MARGIN, x2: X_MARGIN, y1: top, y2: bottomLine, class: 'sc-line' }));
    svg.append(s('text', { x: X_MARGIN + 2, y: top + 36, class: 'sc-clef' }, '𝄞'));
    if (k === 0) drawSignature(svg, lesson.meter, top);
    let x = sys.x0;
    sys.measures.forEach((nm, j) => {
      const mw = nm.w * stretch;
      drawMeasure(svg, nm, x, mw, m, sys, j);
      x += mw;
      barline(svg, x, top, bottomLine, nm.ms.n === lesson.measures.length, nm.ms.double);
    });
    if (k > 0) svg.append(s('text', { x: sys.x0 + 3, y: top - 10, class: 'sc-mnum' }, String(sys.measures[0].ms.n)));
    // ligaduras que cruzan el sistema
    sys.measures.forEach((nm) => nm.ms.events.forEach((e) => {
      if (e.kind !== 'note') return;
      drawTies(svg, e, sys, m, avail);
      drawTieIn(svg, e, sys, m);
    }));
    return svg;
  }

  function drawSignature(svg, meter, top) {
    const x = X_MARGIN + CLEF_W + 4, cy = top + 24;
    if (meter.glyph === 'cut' || meter.glyph === 'common') {
      // una C abierta por la derecha; si es ¢ lleva una barra vertical
      svg.append(s('path', { d: `M ${x + 15} ${cy - 10} A 11.5 11.5 0 1 0 ${x + 15} ${cy + 10}`, class: 'sc-ts' }));
      if (meter.glyph === 'cut') svg.append(s('line', { x1: x + 7, x2: x + 7, y1: top + 4, y2: top + STAFF_H - 4, class: 'sc-tsbar' }));
    } else {
      const [a, b] = meter.key.split('/');
      svg.append(s('text', { x: x + 8, y: top + 21, class: 'sc-num' }, a), s('text', { x: x + 8, y: top + 45, class: 'sc-num' }, b));
    }
  }

  function barline(svg, x, top, bottom, final, double) {
    if (final) {
      svg.append(s('line', { x1: x - 5, x2: x - 5, y1: top, y2: bottom, class: 'sc-bar' }), s('rect', { x: x - 2.5, y: top, width: 4, height: bottom - top, class: 'sc-final' }));
    } else if (double) {
      svg.append(s('line', { x1: x - 3.5, x2: x - 3.5, y1: top, y2: bottom, class: 'sc-bar' }), s('line', { x1: x, x2: x, y1: top, y2: bottom, class: 'sc-bar' }));
    } else svg.append(s('line', { x1: x, x2: x, y1: top, y2: bottom, class: 'sc-bar' }));
  }

  // ---- un compás ----
  function drawMeasure(svg, nm, x0, mw, m, sys, j) {
    const evs = nm.ms.events;
    const inner = mw - PAD_L - PAD_R;
    const sumSlots = nm.slots.reduce((a, b) => a + b, 0);
    let cx = x0 + PAD_L;
    evs.forEach((ev, idx) => {
      const slot = nm.slots[idx] * (inner / sumSlots);
      // un compás con una sola figura se centra; si no, la figura va al principio de su espacio
      const x = evs.length === 1 ? x0 + mw / 2 : cx + Math.min(10, slot / 3);
      ev.__x = x;
      drawEvent(svg, ev, x, m);
      cx += slot;
    });
  }

  function drawEvent(svg, ev, x, m) {
    const g = s('g', { class: `sc-ev ${ev.kind}`, 'data-i': ev.i });
    if (ev.kind === 'rest') drawRest(g, ev, x, m);
    else drawNote(g, ev, x, m);
    if (ev.fermata) {
      const yTop = Math.min(m.top, ev.kind === 'note' ? m.noteY(ev.step) - (ev.step >= 34 || ev.d === 'w' ? 10 : STEM + 6) : m.top) - 8;
      g.append(s('path', { d: `M ${x - 9} ${yTop} A 9 9 0 0 1 ${x + 9} ${yTop}`, class: 'sc-ferm' }), s('circle', { cx: x, cy: yTop - 2.5, r: 1.8, class: 'sc-fdot' }));
    }
    if (onNote) {
      g.addEventListener('click', () => onNote(ev));
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', ev.kind === 'note' ? `Nota ${solfaName(ev)}` : 'Silencio');
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onNote(ev); } });
    }
    // zona de pulsación cómoda
    g.prepend(s('rect', { x: x - 14, y: m.top - 14, width: 28, height: STAFF_H + 28, class: 'sc-hit' }));
    svg.append(g);
    (groups.get(ev.i) || groups.set(ev.i, []).get(ev.i)).push(g);
  }

  function drawNote(g, ev, x, m) {
    const y = m.noteY(ev.step);
    const up = ev.step < 34;
    // líneas adicionales
    for (let st = 28; st >= ev.step; st -= 2) g.append(s('line', { x1: x - 13, x2: x + 13, y1: m.noteY(st), y2: m.noteY(st), class: 'sc-ledger' }));
    for (let st = 40; st <= ev.step; st += 2) g.append(s('line', { x1: x - 13, x2: x + 13, y1: m.noteY(st), y2: m.noteY(st), class: 'sc-ledger' }));
    // alteración
    if (ev.hasAcc) g.append(s('text', { x: x - 17, y, class: 'sc-acc' }, ev.acc > 0 ? '♯' : ev.acc < 0 ? '♭' : '♮'));
    // cabeza
    if (ev.d === 'w') g.append(s('ellipse', { cx: x, cy: y, rx: 8.4, ry: 5.6, class: 'sc-head open whole' }));
    else {
      const open = ev.d === 'h';
      g.append(s('ellipse', { cx: x, cy: y, rx: 7.2, ry: 5.2, transform: `rotate(-22 ${x} ${y})`, class: `sc-head ${open ? 'open' : 'solid'}` }));
    }
    // plica
    if (ev.d !== 'w') {
      const sx = up ? x + 6.6 : x - 6.6;
      g.append(s('line', { x1: sx, x2: sx, y1: y + (up ? -1.5 : 1.5), y2: y + (up ? -STEM : STEM), class: 'sc-stem' }));
    }
    // puntillo (en el espacio de encima si la nota está sobre una línea)
    if (ev.dots) g.append(s('circle', { cx: x + 13, cy: y - (ev.step % 2 === 0 ? 6 : 0), r: 1.9, class: 'sc-dot' }));
    // nombre
    if (showNames) g.append(s('text', { x, y: m.namesY, class: 'sc-name' }, solfaName(ev)));
  }

  function drawRest(g, ev, x, m) {
    const line = (n) => m.top + (n - 1) * 12;  // n = 1 (línea superior) … 5 (inferior)
    if (ev.d === 'w') g.append(s('rect', { x: x - 8, y: line(2), width: 16, height: 6, class: 'sc-restbar' }));
    else if (ev.d === 'h') g.append(s('rect', { x: x - 8, y: line(3) - 6, width: 16, height: 6, class: 'sc-restbar' }));
    else if (ev.d === 'q') g.append(s('text', { x, y: line(3) + 14, class: 'sc-rest4' }, '𝄽'));
    else g.append(s('text', { x, y: line(3) + 14, class: 'sc-rest4' }, '𝄾'));
    if (ev.dots) g.append(s('circle', { cx: x + 11, cy: line(3) - 3, r: 1.9, class: 'sc-dot' }));
  }

  // ---- ligaduras ----
  function drawTies(svg, ev, sys, m, avail) {
    if (!ev.tieNext) return;
    const next = lesson.events[ev.i + 1];
    if (!next) return;
    const y = m.noteY(ev.step);
    const below = ev.step < 34;
    const dy = below ? 9 : -9, bulge = below ? 9 : -9;
    const tie = (x1, x2) => svg.append(s('path', { d: `M ${x1} ${y + dy} Q ${(x1 + x2) / 2} ${y + dy + bulge} ${x2} ${y + dy}`, class: 'sc-tie' }));
    if (ev.__sys === next.__sys) tie(ev.__x + 5, next.__x - 5);
    else if (ev.__sys === sys.k) tie(ev.__x + 5, avail - 10);
  }
  // la parte final de una ligadura que viene del sistema anterior
  function drawTieIn(svg, ev, sys, m) {
    if (!ev.tiePrev) return;
    const prev = lesson.events[ev.i - 1];
    if (!prev || prev.__sys === ev.__sys) return;
    const y = m.noteY(ev.step), below = ev.step < 34, dy = below ? 9 : -9;
    svg.append(s('path', { d: `M ${sys.x0 + 2} ${y + dy} Q ${(sys.x0 + ev.__x) / 2} ${y + dy + (below ? 9 : -9)} ${ev.__x - 5} ${y + dy}`, class: 'sc-tie' }));
  }

  // ---- resaltado ----
  function setPlaying(i) {
    (groups.get(playing) || []).forEach((g) => g.classList.remove('playing'));
    playing = i;
    (groups.get(i) || []).forEach((g) => g.classList.add('playing'));
  }
  function setStart(i) {
    (groups.get(startAt) || []).forEach((g) => g.classList.remove('start'));
    startAt = i;
    (groups.get(i) || []).forEach((g) => g.classList.add('start'));
  }

  // Cuando cambia el ancho (giro de pantalla, ventana), se vuelve a repartir
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
    if (!lesson || Math.abs((el.clientWidth || 0) - lastWidth) < 4) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(build);
  }) : null;
  ro?.observe(el);

  return {
    el,
    setLesson(parsed) { lesson = parsed; playing = -1; startAt = -1; build(); },
    setNames(on) { showNames = on; build(); },
    setPlaying,
    setStart,
    clearPlaying() { setPlaying(-1); },
    rebuild: build,
    /** Sistema (0..n) en el que está dibujada una figura. */
    systemOf: (i) => lesson?.events[i]?.__sys ?? 0,
    destroy() { ro?.disconnect(); cancelAnimationFrame(frame); },
  };
}
