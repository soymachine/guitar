// Solfeo: método de Eslava (1ª parte) como lecciones interactivas.
import { h } from '../ui.js';
import { store } from '../store.js';
import * as T from '../theory.js';
import { createFretboard } from '../fretboard.js';
import { createScore } from '../solfeo/score.js';
import { createPlayer } from '../solfeo/player.js';
import { parseLesson, soundingMidi, solfaName, meterText, AIRES } from '../solfeo/notation.js';
import { LESSONS, SECTIONS, lessonByN } from '../solfeo/lessons.js';
import { theoryTab } from '../solfeo/theory-view.js';
import { playMidi } from '../audio.js';
import { onLeave, leaveView } from '../quiz.js';
import { tabs } from './shared.js';

export const solfeoDone = () => store.pref('solfeo.done', {});
const solfeoPlays = () => store.pref('solfeo.plays', {});
export const lessonCount = () => LESSONS.length;
export const doneCount = () => LESSONS.filter((l) => solfeoDone()[l.n]).length;

/** Tempo inicial: el del aire de la lección; en las primeras (sin aire) se empieza muy despacio. */
const defaultBpm = (l) => (l.aire ? AIRES[l.aire] : (l.meter === '2/2' ? 44 : 70));
const beatName = (meter) => (meter.beat === 2 ? 'blancas' : 'negras');

// ---------------------------------------------------------------- índice
function lessonsTab(host, rerender) {
  const done = solfeoDone(), plays = solfeoPlays();
  const total = LESSONS.length, nDone = doneCount();
  const last = store.pref('solfeo.last', null);
  host.replaceChildren(
    h('div', { class: 'card solfeo-progress' },
      h('div', {},
        h('p', { class: 'eyebrow' }, 'Tu avance'),
        h('h2', {}, `${nDone} de ${total} lecciones estudiadas`),
        h('div', { class: 'meter', role: 'img', 'aria-label': `${nDone} de ${total}` }, h('i', { style: `width:${(nDone / total) * 100}%` }))),
      last && lessonByN(last) ? h('button', { class: 'btn', type: 'button', onclick: () => openLesson(host, last, rerender) }, `Seguir con la lección ${last}`) : null),
    ...SECTIONS.map((sec) => {
      const items = LESSONS.filter((l) => l.section === sec.id);
      if (!items.length) return null;
      return h('section', { class: 'card' },
        h('div', {}, h('p', { class: 'eyebrow' }, `Lecciones ${items[0].n}–${items[items.length - 1].n}`), h('h2', {}, sec.title), h('p', { class: 'muted' }, sec.lead)),
        h('div', { class: 'lesson-grid' }, items.map((l) => h('button', {
          type: 'button', class: `lesson-card${done[l.n] ? ' done' : ''}`, onclick: () => openLesson(host, l.n, rerender),
        },
        h('span', { class: 'lesson-n' }, l.n),
        h('span', { class: 'lesson-title' }, l.title),
        h('span', { class: 'lesson-meta' }, `${meterText(parseLesson(l.src, l.meter).meter)}${l.aire ? ` · ${l.aire}` : ''}${plays[l.n] ? ` · ${plays[l.n]}×` : ''}`),
        done[l.n] ? h('span', { class: 'lesson-check', 'aria-label': 'Estudiada' }, '✓') : null))));
    }),
    h('p', { class: 'muted center' }, `Hay ${total} lecciones disponibles de las 58 de la primera parte (hasta la 26). Las siguientes se irán añadiendo.`),
  );
}

// ---------------------------------------------------------------- una lección
function openLesson(host, n, back) {
  leaveView();
  const lesson = lessonByN(n);
  if (!lesson) return back();
  store.setPref('solfeo.last', n);
  const parsed = parseLesson(lesson.src, lesson.meter);
  const meter = parsed.meter;
  const st = {
    names: store.pref('solfeo.names', true), fb: store.pref('solfeo.fb', true), metro: store.pref('solfeo.metro', false),
    countIn: store.pref('solfeo.countin', true), loop: false,
    bpm: store.pref(`solfeo.bpm.${n}`, defaultBpm(lesson)), start: 0,
  };

  const fb = createFretboard({ onPick: (s, f) => playMidi(T.midiAt(s, f)) });
  const showOnFretboard = (ev) => {
    if (!ev || ev.kind !== 'note') return fb.clear();
    const pos = T.positionsOfMidi(soundingMidi(ev)).sort((a, b) => a.f - b.f);
    fb.mark(pos.map((q, k) => ({ ...q, label: solfaName(ev), cls: k === 0 ? 'root' : 'faint' })));
  };

  const score = createScore({
    onNote: (ev) => {
      st.start = ev.i;
      score.setStart(ev.i);
      if (ev.kind === 'note') playMidi(soundingMidi(ev));
      if (st.fb) showOnFretboard(ev);
      updateStartLabel();
    },
  });

  const playBtn = h('button', { class: 'btn btn-lg play-btn', type: 'button', onclick: toggle }, '▶ Reproducir');
  const startLabel = h('span', { class: 'muted start-label' });
  const bpmOut = h('output', { class: 'bpm-out' });
  const slider = h('input', {
    type: 'range', min: 30, max: 160, step: 1, value: st.bpm, 'aria-label': 'Tempo',
    oninput: () => {
      st.bpm = Number(slider.value);
      store.setPref(`solfeo.bpm.${n}`, st.bpm);
      showBpm();
      if (player.running) startPlayback(Math.max(0, player.current), false); // sigue sonando al nuevo tempo
    },
  });
  const showBpm = () => { bpmOut.textContent = `${st.bpm} ${beatName(meter)}/min`; };
  const updateStartLabel = () => {
    startLabel.textContent = st.start > 0 ? `Empieza en el compás ${parsed.events[st.start].m + 1}` : '';
    resetBtn.hidden = st.start === 0;
  };
  const resetBtn = h('button', { class: 'link', type: 'button', hidden: true, onclick: () => { st.start = 0; score.setStart(-1); fb.clear(); updateStartLabel(); } }, 'Desde el principio');

  const player = createPlayer({
    onEvent: (i) => {
      score.setPlaying(i);
      if (i >= 0) {
        if (st.fb) showOnFretboard(parsed.events[i]);
        const sysEl = score.el.children[score.systemOf(i)];
        const r = sysEl?.getBoundingClientRect();
        if (r && (r.top < 70 || r.bottom > innerHeight - 70)) sysEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    },
    onEnd: () => {
      const pl = { ...solfeoPlays() };
      pl[n] = (pl[n] || 0) + 1;
      store.setPref('solfeo.plays', pl);
      if (st.loop) return startPlayback(st.start, false);
      setPlayingUi(false);
    },
  });

  function setPlayingUi(on) {
    playBtn.textContent = on ? '■ Parar' : '▶ Reproducir';
    playBtn.classList.toggle('on', on);
    if (!on) { score.clearPlaying(); if (st.fb) showOnFretboard(parsed.events[st.start]); }
  }
  function startPlayback(from, withCountIn = true) {
    const ok = player.play(parsed, { bpm: st.bpm, from, metronome: st.metro, countIn: st.countIn && withCountIn && from === 0, loop: st.loop });
    setPlayingUi(ok);
  }
  function toggle() {
    if (player.running) { player.stop(); setPlayingUi(false); return; }
    startPlayback(st.start);
  }

  const check = (label, key, get, set) => {
    const input = h('input', { type: 'checkbox', checked: get(), onchange: () => { set(input.checked); store.setPref(key, input.checked); } });
    return h('label', { class: 'check' }, input, h('span', {}, label));
  };

  const doneBtn = h('button', { class: 'btn-ghost', type: 'button', onclick: () => {
    const d = { ...solfeoDone() };
    d[n] ? delete d[n] : (d[n] = true);
    store.setPref('solfeo.done', d);
    paintDone();
  } });
  const paintDone = () => { const on = !!solfeoDone()[n]; doneBtn.textContent = on ? '✓ Estudiada' : 'Marcar como estudiada'; doneBtn.classList.toggle('is-done', on); };
  paintDone();

  const fbBox = h('div', { class: 'fb-scroll', hidden: !st.fb }, fb.el);
  const prev = lessonByN(n - 1), next = lessonByN(n + 1);

  const onKey = (ev) => {
    if (ev.code !== 'Space' || ev.target.closest?.('input, select, textarea, button, [role=button], summary')) return;
    ev.preventDefault(); toggle();
  };
  document.addEventListener('keydown', onKey);
  onLeave(() => { player.stop(); score.destroy(); document.removeEventListener('keydown', onKey); });

  host.replaceChildren(
    h('div', { class: 'card lesson' },
      h('div', { class: 'lesson-head' },
        h('button', { class: 'btn-ghost', type: 'button', onclick: () => { leaveView(); back(); } }, '← Lecciones'),
        doneBtn),
      h('div', {},
        h('p', { class: 'eyebrow' }, `Lección ${n}${lesson.aire ? ` · ${lesson.aire}` : ''}`),
        h('h2', {}, lesson.title),
        h('p', { class: 'muted' }, `${meter.label} · ${parsed.measures.length} compases`)),
      h('div', { class: 'paper score-paper' }, score.el),
      h('div', { class: 'player-bar' },
        playBtn,
        h('div', { class: 'tempo' }, h('span', { class: 'field-label' }, 'Tempo'), slider, bpmOut),
        h('div', { class: 'checks' },
          check('Metrónomo', 'solfeo.metro', () => st.metro, (v) => { st.metro = v; }),
          check('Compás de preparación', 'solfeo.countin', () => st.countIn, (v) => { st.countIn = v; }),
          check('Repetir', 'solfeo.loop', () => st.loop, (v) => { st.loop = v; }),
          check('Nombres de las notas', 'solfeo.names', () => st.names, (v) => { st.names = v; score.setNames(v); }),
          check('Ver en el mástil', 'solfeo.fb', () => st.fb, (v) => { st.fb = v; fbBox.hidden = !v; if (v) showOnFretboard(parsed.events[st.start]); else fb.clear(); }))),
      h('p', { class: 'start-row' }, startLabel, resetBtn),
      lesson.tip ? h('p', { class: 'lesson-tip' }, lesson.tip) : null,
      lesson.warning ? h('p', { class: 'lesson-warning', role: 'note' }, h('b', {}, 'Revisa esta lección con tu libro. '), lesson.warning) : null,
      fbBox,
      h('p', { class: 'muted' }, 'Pulsa una nota para oírla y empezar desde ella. Barra espaciadora: reproducir o parar. Tapa los nombres para leer de verdad.'),
      h('div', { class: 'lesson-nav' },
        prev ? h('button', { class: 'btn-ghost', type: 'button', onclick: () => openLesson(host, prev.n, back) }, `← Lección ${prev.n}`) : h('span'),
        next ? h('button', { class: 'btn', type: 'button', onclick: () => openLesson(host, next.n, back) }, `Lección ${next.n} →`) : h('span'))),
  );
  window.scrollTo({ top: 0 });
  score.setNames(st.names);
  score.setLesson(parsed);
  showBpm();
  updateStartLabel();
}

export function solfeoView(view) {
  tabs(view, {
    kicker: '04 · Solfeo', title: 'El método de Eslava',
    lede: 'Lecciones de solfeo para leer el ritmo y la melodía: óyelas, síguelas en el pentagrama y tócalas.',
    prefKey: 'solfeo.tab', defaultTab: 'practice',
    labels: { explore: 'Teoría', practice: 'Lecciones' },
    explorer: theoryTab, practice: lessonsTab,
  });
}
