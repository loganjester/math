// The lab shell: one graph, one step at a time, hints, saving, and the My work page.
import { compile, readNumber, close, rounded, fmt } from './math.js';
export { fmt };
export const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v == null || v === false) continue; if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.filter(k => k != null)); return e; };
export const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function typeset(node) { try { window.renderMathInElement?.(node, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch { /* raw TeX stays readable */ } return node; }

/* TeX to plain text, for the download */
function plain(s) {
  const g = '\\{((?:[^{}]|\\{[^{}]*\\})*)\\}', R = (re, f) => { for (let i = 0; i < 6; i++) { const t = s.replace(re, f); if (t === s) break; s = t; } };
  s = s.replace(/\\(displaystyle|left|right|big|Big|quad|qquad)(?![A-Za-z])/g, ' ').replace(/\\[,;!]/g, ' ').replace(/\\[lr]vert(?![A-Za-z])/g, '|').replace(/\\[td]frac/g, '\\frac');
  R(new RegExp('\\\\(?:text|mathrm)' + g, 'g'), (m, a) => a); R(new RegExp('\\\\sqrt' + g, 'g'), (m, a) => `√(${a})`);
  R(new RegExp('\\\\frac' + g + g, 'g'), (m, a, b) => (/^[\w.'′]+$/.test(a) ? a : `(${a})`) + '/' + (/^[\w.'′]+$/.test(b) ? b : `(${b})`) + ' ');
  s = s.replace(/\\frac(\w)(\w)/g, '$1/$2');
  const S = { infty: '∞', to: '→', pi: 'π', theta: 'θ', Delta: 'Δ', le: '≤', ge: '≥', cdot: '·', cdots: '…', ldots: '…', dots: '…', approx: '≈', times: '×', int: '∫', sum: 'Σ', neq: '≠', ne: '≠', pm: '±', xi: 'ξ' };
  s = s.replace(/\\Delta\s*/g, 'Δ').replace(/\\([A-Za-z]+)/g, (m, a) => S[a] ?? a).replace(/\\\\/g, ' ');
  R(new RegExp('\\^' + g, 'g'), (m, a) => a.length === 1 || /^\(.*\)$/.test(a) ? '^' + a : `^(${a})`); R(new RegExp('_' + g, 'g'), (m, a) => '_' + a); s = s.replace(/_(\d)/g, (m, d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  return s.replace(/[{}\\]/g, '').replace(/\s+/g, ' ').trim();
}
export function toText(html) { const d = document.createElement('div'); d.innerHTML = String(html).replace(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g, (m, a, b) => ' ' + esc(plain((a ?? b).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))) + ' ');
  d.querySelectorAll('p,li,tr,h3,div').forEach(p => p.append(' ')); return d.textContent.replace(/\s+/g, ' ').replace(/ ([.,;:)?])/g, '$1').trim(); }

const ROLE = { hook: 'Predict', predict: 'Predict', explore: 'Explore', guide: 'Investigate', conjecture: 'Make a claim', stress: 'Test the claim', formalize: 'Name it', transfer: 'Use it', reflect: 'Summary' };

/* Students may type an unsimplified expression in x where the answer is a constant. */
const constant = t => { const g = compile(t, ['x']), a = g({ x: .37 }), b = g({ x: 2.11 }); if (Math.abs(a - b) > 1e-9) throw new Error('That still changes with x.'); if (!Number.isFinite(a)) return readNumber(t); return a; };
/* A saved copy comes from outside, so any tag in it that the labs do not write themselves is broken before it can reach the page. */
const tame = v => typeof v === 'string' ? v.replace(/<(?!\/?(?:b|i|em|p|sub|sup|br)>|\/span>|span class="lead">)(?=[a-z\/!?])/gi, '< ') : Array.isArray(v) ? v.map(tame) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== '__proto__').map(([k, x]) => [k, tame(x)])) : v;
/** Reads the text of a saved copy. Returns the work, or throws a message for the student. */
export function readCopy(t, def, blank) { let f; try { f = JSON.parse(t); } catch { f = null; } const obj = v => v && typeof v === 'object' && !Array.isArray(v);
  if (f?.app !== 'calculus-discovery-lab' || !obj(f.work)) throw new Error('That file is not a saved copy of a lab. Choose the file that “Save a copy” made. Its name ends in .json.');
  if (f.lab !== def.id) throw new Error(`That is a copy of a different lab, “${String(f.title)}”. Open that lab first, then choose the file there.`);
  if (f.version !== def.version) throw new Error('That copy was made with an older version of this lab, so it cannot be opened here.');
  const w = Object.assign(blank, tame(f.work)), n = def.steps.length - 1, step = k => Number.isInteger(k) ? Math.max(0, Math.min(n, k)) : 0; for (const k of ['a', 'w', 'hints', 'skip']) if (!obj(w[k])) w[k] = {}; w.step = step(w.step); w.reached = step(w.reached); w.name = String(w.name ?? ''); return w; }

/**
 * def = { id, version, title, when, scene(stage, lab) -> { enter(step), refresh?() }, steps: [step] }
 * step = { id, role, title, optional?, items: [item], hints?: [[item id, html]] }
 * Items appear one after another: an item stays hidden until every earlier item in the step is done.
 * A hint is [item id, html]. It sits under that item, and is offered only until the item is finished.
 *   { html }                     text, or a function (lab) => html, redrawn on every change
 *   { id, choice: q, opts: [[key, label, feedback?]], right?, sol? }   no `right` = a prediction: locks, never graded
 *   { id, number: q, fields?: [{label, answer, tol, x?: true if it may contain x}], answer?, tol?, fb?: [[value | (v)=>bool, html]], sol?, lead?: shown in place of “Yes.”, unit? }   no answer = prediction
 *   { id, text: q, model?, min?, optional?, auto?, once? }     free writing; `model` can be opened after saving, or opens by itself with `auto`; `once` offers no second thought
 *   { id, todo: text | fn, done: lab => bool, record?: lab => string }    something to do in the graph
 *   { id, mount(node, lab) -> refresh?, done?: lab => bool, record?: lab => string }     anything else
 * Any item may have when: lab => bool. `idea: true` on an html item copies it to My work.
 */
export function createLab(def) {
  const qs = new URLSearchParams(location.search), framed = window.top !== window, present = qs.has('present'), open = present || qs.has('open');
  const KEY = `lab:${def.id}:v${def.version}${present ? ':present' : open ? ':open' : ''}`, root = document.documentElement;
  let work, canSave = true, wiped = false; const blank = () => ({ step: 0, reached: 0, a: {}, w: {}, hints: {}, skip: {}, name: '' });
  try { work = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); localStorage.setItem(KEY + ':t', '1'); localStorage.removeItem(KEY + ':t'); } catch { work = blank(); canSave = false; }
  if (present) root.classList.add('present');
  let theme = null; try { theme = localStorage.getItem('lab-theme'); } catch {} if (theme) root.dataset.theme = theme;
  let timer; const write = () => { if (wiped || !canSave) return; try { localStorage.setItem(KEY, JSON.stringify(work)); } catch { canSave = false; notice.hidden = false; } };
  const save = () => { clearTimeout(timer); timer = setTimeout(write, 200); }; addEventListener('pagehide', write); addEventListener('visibilitychange', () => document.hidden && write());

  const steps = def.steps, items = steps.flatMap(s => s.items), byId = Object.fromEntries(items.filter(i => i.id).map(i => [i.id, i]));
  const lab = {
    work, present, open, save, w: work.w, steps,
    /** Scene data for this lab, created on first use. */
    data(key, init) { return work.w[key] ??= init; },
    ans: id => work.a[id], done: id => isDone(byId[id]),
    /** What the student answered, as display text. */
    recall: id => { const i = byId[id], a = work.a[id]; if (!a) return '(no answer)'; if (i.choice) return toText(i.opts.find(o => o[0] === a.v)?.[1] ?? '(no answer)'); return Array.isArray(a.v) ? a.v.join(', ') : a.v; },
    /** Call after anything in the graph changes that a step might depend on. */
    changed() { save(); refresh(); }, say(t) { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); },
    go, get step() { return steps[work.step]; }
  };
  /** The student has dealt with this item. An optional one can be unanswered and still not hold up the step (isDone). */
  const answered = i => i.done ? !!i.done(lab) : ['locked', 'right', 'shown', 'saved'].includes(work.a[i.id]?.s);
  const isDone = i => i.html != null || !!i.optional || !!(i.when && !i.when(lab)) || answered(i);
  const stepDone = s => s.items.every(isDone);

  /* ---- frame ---- */
  document.title = def.title;
  const live = el('div', { class: 'sr', 'aria-live': 'polite' });
  const stage = el('section', { class: 'stage', 'aria-label': 'Graph' }), nav = el('ol', { class: 'steps', 'aria-label': 'Steps' });
  const scroll = el('div', { class: 'scroll' }), back = el('button', { class: 'btn', onclick: () => go(work.step - 1) }, 'Back');
  const next = el('button', { class: 'btn primary', onclick: () => work.step === steps.length - 1 ? showWork(true) : go(work.step + 1) });
  const skip = el('button', { class: 'link', onclick: () => { work.skip[lab.step.id] = 1; save(); work.step === steps.length - 1 ? showWork(true) : go(work.step + 1); } }, 'Move on anyway');
  const more1 = el('button', { class: 'btn', onclick: () => { peek[lab.step.id] = (peek[lab.step.id] || 0) + 1; refresh(); } }, 'Show next part'), peek = {};
  const notice = el('p', { class: 'notice', hidden: canSave }, 'This browser is not saving your work. Download it from My work before you close the page.');
  const left = el('button', { class: 'left', hidden: true, onclick: () => { const k = undone(); if (!k) return; k.node.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); k.node.querySelector('input:not([disabled]):not([readonly]),textarea:not([readonly]),select,button:not([hidden]):not([disabled])')?.focus({ preventScroll: true }); } });
  const undone = () => live_items.find(k => !k.node.hidden && !isDone(k.i) && !k.i.optional) || live_items.find(k => !k.node.hidden && k.i.optional && !answered(k.i));
  /** Says what is still to do in this step, so a gray Next button is never a mystery. */
  function sayLeft() { const k = open ? null : undone(), i = k?.i; left.hidden = !k; if (!k) return; const a = i.id && work.a[i.id], part = i.fields || i.number ? a?.d?.some(x => x.trim()) : i.choice ? a?.v : a?.d?.trim();
    left.textContent = 'To do: ' + (i.todo ? 'the task marked with an empty circle' : i.choice || i.number ? part && !a?.s ? `press “${(i.choice ? i.right == null : (i.fields || [i]).every(f => f.answer == null)) ? 'Lock in my prediction' : 'Check'}”` : (i.choice ? a?.s === 'wrong' ? 'choose another answer' : 'choose an answer' : a?.s === 'wrong' ? 'change your answer, then press “Check”' : 'fill in your answer') + (i.optional ? ' (optional)' : '') : i.text ? (part ? 'press “Save”' : 'write your answer, then press “Save”') + (i.optional ? ' (optional)' : '') : (typeof i.need === 'function' ? i.need() : i.need) || 'finish the question above'); }
  const saved = el('p', { class: 'saved', hidden: true }, framed ? 'Your work saves by itself in this browser. If you stop before you finish, open My work and save a copy, to be safe.' : 'Your work saves by itself on this device. To move it or turn it in, open My work.');
  const full = framed && document.fullscreenEnabled ? el('button', { class: 'btn', onclick: () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen().catch(() => {}) }, 'Full screen') : null; if (full) document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  const themeB = el('button', { class: 'btn icon', onclick: () => { const d = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; root.dataset.theme = d ? 'light' : 'dark'; try { localStorage.setItem('lab-theme', root.dataset.theme); } catch {} }, 'aria-label': 'Switch between light and dark' }, '◐');
  const workB = el('button', { class: 'btn', onclick: () => showWork(!document.body.classList.contains('at-work')) }, 'My work');
  const workEl = el('main', { id: 'work' });
  document.body.append(el('div', { id: 'lab' }, el('header', { class: 'bar' }, el('h1', {}, def.title), el('span', { class: 'when' }, def.when), el('span', { class: 'sp' }), full, workB, themeB), stage,
    el('section', { class: 'panel', 'aria-label': 'Steps and questions' }, nav, scroll, saved, left, notice, el('div', { class: 'foot' }, back, el('span', { class: 'sp' }), more1, skip, next))), workEl, live);
  if (open) work.reached = steps.length - 1;
  steps.forEach((s, n) => nav.append(el('li', {}, el('button', { onclick: () => go(n) }))));

  const scene = def.scene(stage, lab); let live_items = [];

  /** For when class time runs out: jumps to the closing steps, and marks what was passed over. */
  const last = steps.findIndex(s => s.ending), toEnd = () => { steps.slice(0, last).forEach(s => { if (!s.optional && !stepDone(s)) work.skip[s.id] = 1; }); go(last); };

  /* ---- one step ---- */
  function go(n, quiet) {
    n = Math.max(0, Math.min(steps.length - 1, n)); work.step = n; work.reached = Math.max(work.reached, n); save(); showWork(false, true);
    const s = steps[n]; scroll.replaceChildren(); live_items = [];
    const h2 = el('h2', { tabindex: -1 }, s.title); scroll.append(el('div', { class: 'role' }, ROLE[s.role], el('span', { class: 'n' }, `Step ${n + 1} of ${steps.length}${s.optional ? ', optional' : ''}`), last > n ? el('button', { class: 'link', onclick: toEnd }, 'Go to the ending') : null), h2);
    s.items.forEach(i => { const node = el('div', { class: 'item' }); scroll.append(node); const refresh = mount(i, node), hints = i.id && s.hints?.some(h => h[0] === i.id) ? hintBox(s, i) : null; if (hints) node.append(hints); live_items.push({ i, node, refresh, hints }); });
    typeset(scroll); scene.enter?.(s); refresh();
    saved.hidden = n > 0 || present || !canSave;
    if (!quiet) { h2.focus({ preventScroll: true }); scroll.scrollTop = 0; if (matchMedia('(max-width:860px)').matches) scrollTo(0, 0); }
    if (!present || quiet) history.replaceState(null, '', '#' + (n + 1));
  }
  function refresh() {
    let openSoFar = true, pass = open ? peek[lab.step.id] || 0 : 0, waiting = false;
    for (const { i, node, refresh: r } of live_items) { node.hidden = !openSoFar || !!(i.when && !i.when(lab)); if (!node.hidden) r?.(); else if (!openSoFar) waiting = true; if (openSoFar && !isDone(i) && pass-- <= 0) openSoFar = false; }
    more1.hidden = !open || !waiting;
    const s = lab.step, ok = stepDone(s); if (ok) delete work.skip[s.id]; next.textContent = work.step === steps.length - 1 ? 'See my work' : 'Next'; next.disabled = !ok && !open && !s.optional; skip.hidden = !next.disabled; back.disabled = work.step === 0;
    [...nav.querySelectorAll('button')].forEach((b, k) => { const t = steps[k], can = k <= work.reached; b.disabled = !can; b.className = can && k < work.reached + 1 && stepDone(t) ? 'done' : work.skip[t.id] ? 'skip' : ''; b.setAttribute('aria-label', `Step ${k + 1}${can ? ': ' + t.title + (stepDone(t) ? ', done' : work.skip[t.id] ? ', skipped' : '') : ', not open yet'}`); k === work.step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    scene.refresh?.(s); sayLeft(); live_items.forEach(k => k.hints?.redraw());
  }
  function hintBox(s, i) {
    const box = el('div', { class: 'hints' }), mine = s.hints.map((h, n) => n).filter(n => s.hints[n][0] === i.id); let last;
    const draw = () => { const S = Array.isArray(work.hints[s.id]) ? work.hints[s.id] : [], L = answered(i) ? [] : mine, shown = L.filter(n => S.includes(n)), more = L.filter(n => !S.includes(n)), key = shown + '|' + more; if (key === last) return; last = key; box.hidden = !L.length; box.replaceChildren();
      if (shown.length) box.append(typeset(el('ol', {}, ...shown.map(n => el('li', { html: '<b>Hint:</b> ' + s.hints[n][1] }))))); if (more.length) box.append(el('button', { class: 'btn', onclick: () => { work.hints[s.id] = [...S, more[0]]; save(); draw(); box.querySelector('button')?.focus({ preventScroll: true }); } }, shown.length ? 'Another hint' : 'Give me a hint')); };
    box.redraw = draw; return box; }

  /* ---- items ---- */
  function mount(i, node) {
    if (i.html != null) { let last; if (i.idea) node.className = 'item idea'; return () => { const h = typeof i.html === 'function' ? i.html(lab) : i.html; if (h !== last) { node.innerHTML = last = h; typeset(node); } }; }
    if (i.mount) return i.mount(node, lab);
    if (i.todo) { const box = el('span', { class: 'box', 'aria-hidden': 'true' }), t = el('span'), sr = el('span', { class: 'sr' }), d = el('div', { class: 'todo' }, box, el('span', {}, t, sr)); node.append(d); let last; return () => { const ok = isDone(i), h = typeof i.todo === 'function' ? i.todo(lab) : i.todo; d.classList.toggle('done', ok); box.textContent = ok ? '✓' : ''; sr.textContent = ok ? ' (done)' : ''; if (h !== last) { t.innerHTML = last = h; typeset(t); } }; }
    if (i.choice) return choice(i, node); if (i.number) return number(i, node); return text(i, node);
  }
  const put = (id, v) => { work.a[id] = Object.assign(work.a[id] || { n: 0 }, v); save(); sayLeft(); };
  const say = (box, cls, lead, html) => { box.className = 'say ' + cls; box.innerHTML = (lead ? `<span class="lead">${lead}</span> ` : '') + (html || ''); typeset(box); };
  function choice(i, node) {
    const predict = i.right == null, name = 'q-' + i.id, set = el('fieldset', { class: 'opts' }, el('legend', { html: i.choice })), out = el('div', { class: 'say', 'aria-live': 'polite' });
    i.opts.forEach(([k, t]) => set.append(el('label', { 'data-k': k }, el('input', { type: 'radio', name, value: k, onchange: () => { put(i.id, { v: k }); btn.disabled = false; } }), el('span', { html: t }))));
    const btn = el('button', { class: 'btn primary', onclick: () => { const a = work.a[i.id]; if (!a?.v) return; if (predict) put(i.id, { s: 'locked' }); else { const ok = a.v === i.right; put(i.id, { s: ok ? 'right' : 'wrong', n: a.n + 1, first: a.first ?? a.v }); } show(); refresh(); } }, predict ? 'Lock in my prediction' : 'Check');
    const tell = el('button', { class: 'btn', onclick: () => { put(i.id, { s: 'shown' }); show(); refresh(); } }, 'Show me'); node.append(set, el('div', { class: 'row' }, btn, tell), out);
    function show() { const a = work.a[i.id], end = ['locked', 'right', 'shown'].includes(a?.s); node.classList.toggle('locked', end); set.querySelectorAll('input').forEach(x => { x.checked = x.value === a?.v; x.disabled = end; }); btn.hidden = end; btn.disabled = !a?.v; tell.hidden = end || (a?.n || 0) < 2;
      set.querySelectorAll('label').forEach(l => l.classList.toggle('right', !predict && end && l.dataset.k === i.right)); const fb = i.opts.find(o => o[0] === a?.v)?.[2];
      if (a?.s === 'right') say(out, 'yes', 'Yes.', fb); else if (a?.s === 'shown') say(out, '', '', i.sol || i.opts.find(o => o[0] === i.right)[2]); else if (a?.s === 'wrong') say(out, 'no', 'Not that one.', fb || 'Look at the graph again.'); else if (a?.s === 'locked') say(out, '', '', 'Locked in.'); else out.className = 'say', out.textContent = ''; }
    show(); return null;
  }
  function number(i, node) {
    const F = i.fields || [{ label: i.label || '', answer: i.answer, tol: i.tol }], predict = F.every(f => f.answer == null), out = el('div', { class: 'say', 'aria-live': 'polite' }), one = !i.fields;
    const inp = F.map((f, k) => el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': f.label ? toText(f.label) : toText(i.number), oninput: () => put(i.id, { d: inp.map(x => x.value) }), onkeydown: e => e.key === 'Enter' && check() }));
    const btn = el('button', { class: 'btn primary', onclick: check }, predict ? 'Lock in my prediction' : 'Check'), tell = el('button', { class: 'btn', onclick: () => { put(i.id, { s: 'shown' }); show(); refresh(); } }, 'Show me');
    node.append(el('div', { class: 'q', html: i.number }), el('div', { class: 'row' }, ...F.map((f, k) => el('label', { class: 'f' }, f.label ? el('span', { html: f.label }) : null, inp[k])), i.unit ? el('span', {}, i.unit) : null), el('div', { class: 'row' }, btn, tell), out);
    function check() { const raw = inp.map(x => x.value.trim()); const v = []; for (const [k, t] of raw.entries()) { try { v.push(F[k].x ? constant(t) : readNumber(t)); } catch (e) { say(out, 'no', '', `${one ? '' : `In the box “${esc(toText(F[k].label))}”: `}${t ? esc(e.message) + ' Type' : 'type'.replace(/^t/, one ? 'T' : 't')} one number, such as 1.25, −3 or 2/3.`); inp[k].focus(); return; } }
      const a = work.a[i.id], val = { v: one ? raw[0] : raw, x: v, n: (a?.n || 0) + 1, first: a?.first ?? raw.join(', ') };
      if (predict) put(i.id, { ...val, s: 'locked' }); else { const bad = F.map((f, k) => close(v[k], typeof f.answer === 'function' ? f.answer(lab) : f.answer, f.tol) ? -1 : k).filter(k => k >= 0); put(i.id, { ...val, bad, s: bad.length ? 'wrong' : 'right' }); } show(); refresh(); }
    function show() { const a = work.a[i.id], end = ['locked', 'right', 'shown'].includes(a?.s); const kept = !end && a?.d || (a?.v != null ? [a.v].flat() : []); kept.forEach((t, k) => { inp[k].value = t; }); inp.forEach(x => { x.readOnly = end; }); btn.hidden = end; tell.hidden = end || (a?.n || 0) < 2 || !i.sol;
      if (a?.s === 'right') say(out, 'yes', i.lead ?? 'Yes.', i.yes); else if (a?.s === 'shown') say(out, '', '', i.sol); else if (a?.s === 'locked') say(out, '', '', 'Locked in.');
      else if (a?.s === 'wrong') { const hit = (i.fb || []).find(([t]) => typeof t === 'function' ? t(one ? a.x[0] : a.x) : one && close(a.x[0], t)), near = !hit && a.bad.every(k => rounded([a.v].flat()[k], a.x[k], typeof F[k].answer === 'function' ? F[k].answer(lab) : F[k].answer)); if (near) say(out, 'no', 'Right idea, but rounded.', 'Type the exact value, such as a fraction.'); else say(out, 'no', one ? 'Not yet.' : `Not yet. Look again at ${a.bad.map(k => toText(F[k].label)).join(' and ')}.`, hit?.[1]); } else out.className = 'say', out.textContent = ''; }
    show(); return null;
  }
  function text(i, node) {
    const t = el('textarea', { 'aria-label': toText(i.text), oninput: () => { put(i.id, { d: t.value }); } }), out = el('div', { class: 'say', 'aria-live': 'polite' }), more = el('textarea', { 'aria-label': 'Second thought', placeholder: 'Your new version. It saves as you type.', oninput: () => put(i.id, { more: more.value }) });
    const cmp = el('button', { class: 'btn', onclick: () => { put(i.id, { seen: 1 }); show(); } }, 'Compare with a sample answer'), btn = el('button', { class: 'btn primary', onclick: () => { const v = t.value.trim(); if (v.length < (i.min ?? 15)) { say(out, 'no', '', 'Write a little more: at least one sentence. It does not have to be right.'); return; } put(i.id, { v, s: 'saved', ...(i.auto ? { seen: 1 } : {}) }); show(); refresh(); } }, 'Save'), add = el('button', { class: 'btn', onclick: () => { put(i.id, { more: work.a[i.id].more ?? '' }); show(); more.focus(); } }, 'Add a second thought');
    node.append(el('div', { class: 'q', html: i.text }), t, el('div', { class: 'row' }, btn), out, el('div', { class: 'row' }, cmp, add), more);
    function show() { const a = work.a[i.id], end = a?.s === 'saved'; t.value = (end ? a.v : a?.d) || ''; t.readOnly = end; btn.hidden = end; add.hidden = !end || a.more != null || !!i.once; more.hidden = !end || a.more == null; if (end && a.more != null) more.value = a.more;
      cmp.hidden = !end || !i.model || a.seen; add.textContent = a?.seen ? 'Improve my answer (optional)' : 'Add a second thought'; if (end && i.model && a.seen) say(out, '', 'Sample answer:', i.model); else if (end) say(out, '', '', 'Saved to My work.'); else out.className = 'say', out.textContent = ''; }
    show(); return null;
  }

  /* ---- My work ---- */
  const STAT = { right: a => a.n > 1 ? `Correct after ${a.n} tries. First answer: ${a.first}` : 'Correct on the first try', wrong: () => 'Not solved yet', shown: a => `Answer shown after ${a.n} tries` };
  /** The summary sheet: def.sheet = { rules: [html], how: title, choose: [html], ordered?, example: html, watch: [html], also?: html }. Locked until the student has compared a summary of their own with the main ideas. */
  const sheetOpen = () => open || !!lab.ans('sum-what') && lab.done('compared');
  const sheetBody = () => { const S = def.sheet, ul = (L, t = 'ul') => el(t, {}, ...L.map(h => el('li', { html: h }))); return [el('h4', {}, 'Rules'), ul(S.rules), el('h4', {}, S.how), ul(S.choose, S.ordered ? 'ol' : 'ul'), el('h4', {}, 'Example'), el('p', { html: S.example }), el('h4', {}, 'Watch out'), ul(S.watch), S.also ? el('p', { class: 'm', html: S.also }) : null]; };
  const printSheet = () => { document.body.classList.add('only-sheet'); print(); document.body.classList.remove('only-sheet'); };
  const sheet = () => { if (!def.sheet) return null; if (!sheetOpen()) return el('p', { class: 'noprint' }, 'Your summary sheet, with the rules from this lab, will appear here after you write your own summary and compare it with the main ideas.');
    const mine = [lab.ans('sum-what')?.v, lab.ans('sum-fix')?.v].filter(Boolean); return el('section', { class: 'sheet' }, el('h3', {}, 'Summary to keep'), mine.length ? el('h4', {}, 'In my words') : null, ...mine.map(t => el('p', { class: 'quote' }, t)), ...sheetBody(), el('div', { class: 'tools noprint' }, el('button', { class: 'btn', onclick: printSheet }, 'Print the summary only'))); };
  function entries(s) { const out = []; for (const i of s.items) { if (i.idea) { if (def.sheet && !s.optional && sheetOpen()) continue; const h = typeof i.html === 'function' ? i.html(lab) : i.html; if (stepDone(s)) out.push({ idea: h }); continue; } if (i.record) { const r = i.record(lab); if (r) out.push({ q: i.label || (typeof i.todo === 'function' ? i.todo(lab) : i.todo) || '', a: r }); continue; }
      const a = i.id && work.a[i.id]; if (!a || i.html != null || i.todo) continue; const q = i.choice || i.number || i.text; if (!q || !a.s) continue; const A = i.fields ? i.fields.map((f, k) => `${toText(f.label)}: ${a.v[k]}`).join('; ') : lab.recall(i.id);
      const first = i.choice && a.first != null ? { ...a, first: toText(i.opts.find(o => o[0] === a.first)?.[1] ?? '') } : a; out.push({ q, a: A + (a.more ? `\nSecond thought: ${a.more}` : ''), m: [STAT[a.s]?.(first), i.auto && a.v ? 'Sample answer shown after saving.' : '', a.s === 'shown' ? toText(i.sol || '') : ''].filter(Boolean).join('. ') }); }
    const h = work.hints[s.id]?.length; if (h) out.push({ m: `Hints opened: ${h} of ${s.hints.length}` }); if (work.skip[s.id]) out.push({ m: 'Moved on before finishing this step.' }); return out; }
  const swap = el('div', { class: 'say swap', 'aria-live': 'polite' }), file = el('input', { type: 'file', accept: '.json,application/json', hidden: true, 'aria-label': 'Saved copy', onchange: async () => { const f = file.files[0]; file.value = ''; if (!f) return; let w; try { w = readCopy(await f.text(), def, blank()); } catch (e) { swap.className = 'say swap no'; swap.textContent = e.message; return; }
    const load = () => { try { localStorage.setItem(KEY, JSON.stringify(w)); } catch { swap.className = 'say swap no'; swap.textContent = 'This browser would not save that copy.'; return; } clearTimeout(timer); wiped = true; history.replaceState(null, '', location.pathname + location.search + '#' + (w.step + 1)); location.reload(); };
    if (!Object.keys(work.a).length && !work.reached) return load(); const stay = el('button', { class: 'btn', onclick: () => { swap.className = 'say swap'; swap.textContent = ''; } }, 'Keep the work I have here');
    swap.className = 'say swap no'; swap.replaceChildren(el('p', {}, `The copy${w.name ? ` belongs to ${w.name} and` : ''} stops at step ${w.reached + 1}. Opening it replaces the work on this page.`), el('div', { class: 'row' }, el('button', { class: 'btn primary', onclick: load }, 'Replace with the copy'), stay)); stay.focus(); } });
  const give = (text, type, ext) => { const u = URL.createObjectURL(new Blob([text], { type })), a = el('a', { href: u, download: `${def.id}${work.name.trim() ? '-' + work.name.trim().replace(/[^\p{L}\p{N}]+/gu, '-') : ''}.${ext}` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1e4); };
  const saveCopy = () => { give(JSON.stringify({ app: 'calculus-discovery-lab', lab: def.id, version: def.version, title: def.title, work }), 'application/json', 'json'); swap.className = 'say swap'; swap.textContent = 'Copy saved to your downloads. Open it from this lab, on any device.'; };
  function showWork(on, quiet) {
    document.body.classList.toggle('at-work', on); workB.textContent = on ? 'Back to the lab' : 'My work'; if (!on) { if (!quiet) go(work.step, true); return; }
    const name = el('input', { type: 'text', class: 'name', id: 'who', value: work.name, oninput: () => { work.name = name.value; save(); } });
    const reset = el('button', { class: 'btn danger', onclick: () => { if (!reset.classList.contains('armed')) { reset.classList.add('armed'); reset.textContent = 'Click again to erase everything'; setTimeout(() => { reset.classList.remove('armed'); reset.textContent = 'Start over'; }, 4000); return; } wiped = true; try { localStorage.removeItem(KEY); } catch {} location.hash = ''; location.reload(); } }, 'Start over');
    workEl.replaceChildren(el('h2', {}, 'My work'), el('p', {}, `${def.title}${/[?!.]$/.test(def.title) ? '' : '.'} ${def.when}`), el('div', { class: 'row' }, el('label', { class: 'f', for: 'who' }, 'Name', name)), sheet() ?? '',
      el('section', { class: 'noprint keep' }, el('h3', {}, 'Turn it in'), el('p', {}, 'Type your name above. Press “Copy my work.” Then go to the assignment in Canvas, start your submission, choose Text Entry, paste, and submit.'),
        el('div', { class: 'tools' }, el('button', { class: 'btn primary', onclick: copyWork }, 'Copy my work'), el('button', { class: 'btn', onclick: () => print() }, 'Print or save as PDF'), el('button', { class: 'btn', onclick: download }, 'Download as text')), copied,
        el('h3', {}, 'Finish it later'), el('p', {}, canSave ? framed ? 'Come back to this page in the same browser, and your work should be here. Some browsers, such as Safari, erase it when you quit, so save a copy too.' : 'On this device, in this browser: close the page and come back. Your work will be here. In a private window, or on a device you share, save a copy too.' : 'This browser is not saving your work. Turn it in or print it before you close the page.'),
        canSave ? el('p', {}, 'On another device: save a copy, move the file there, open this lab, and choose “Open a saved copy”.') : null,
        el('div', { class: 'tools' }, el('button', { class: 'btn', onclick: saveCopy }, 'Save a copy'), canSave ? el('button', { class: 'btn', onclick: () => file.click() }, 'Open a saved copy') : null, file, reset), swap));
    steps.slice(0, work.reached + 1).forEach((s, n) => { const E = entries(s); if (!E.length) return; workEl.append(el('h3', {}, `${n + 1}. ${s.title}`), ...E.map(e => e.idea ? el('div', { class: 'idea', html: e.idea }) : el('div', { class: 'entry' }, e.q ? el('p', { class: 'q', html: e.q }) : null, e.a ? el('p', { class: 'a' }, e.a) : null, e.m ? el('p', { class: 'm' }, e.m) : null))); });
    typeset(workEl); scrollTo(0, 0); workEl.querySelector('h2').tabIndex = -1; workEl.querySelector('h2').focus({ preventScroll: true });
  }
  /** My work as plain lines: [kind, text], where kind is h (heading), q (question), a (answer) or m (note). */
  function lines() { const need = steps.filter(s => !s.optional), n = need.filter(s => steps.indexOf(s) <= work.reached && stepDone(s)).length, L = [['h', def.title], ['m', def.when], ['m', 'Name: ' + (work.name || '')], ['m', `Finished ${n} of ${need.length} required steps.`]];
    steps.slice(0, work.reached + 1).forEach((s, n) => { const E = entries(s); if (!E.length) return; L.push(['h', `${n + 1}. ${s.title}`]); E.forEach(e => { if (e.idea) L.push(['m', 'Key idea: ' + toText(e.idea)]); else { if (e.q) L.push(['q', toText(e.q)]); if (e.a) L.push(['a', e.a]); if (e.m) L.push(['m', e.m]); } }); }); return L; }
  const asText = () => lines().map(([k, t]) => k === 'h' ? '\r\n' + t.toUpperCase() : k === 'q' ? '\r\n' + t : k === 'a' ? '  > ' + t.replace(/\n/g, '\r\n  > ') : t).join('\r\n').trim();
  const asHtml = () => lines().map(([k, t]) => { const h = esc(t).replace(/\n/g, '<br>'); return k === 'h' ? `<h3>${h}</h3>` : k === 'q' ? `<p><strong>${h}</strong></p>` : k === 'a' ? `<blockquote>${h}</blockquote>` : `<p>${h}</p>`; }).join('');
  const copied = el('div', { class: 'say', 'aria-live': 'polite' });
  /* The copy event works inside a Canvas page, where the newer clipboard call may be blocked. */
  async function copyWork() { const text = asText(), html = asHtml(); let ok = false; const put = e => { e.clipboardData.setData('text/html', html); e.clipboardData.setData('text/plain', text); e.preventDefault(); e.stopImmediatePropagation(); ok = true; };
    document.addEventListener('copy', put, true); try { ok = document.execCommand('copy') && ok; } catch { ok = false; } document.removeEventListener('copy', put, true); if (!ok) try { await navigator.clipboard.writeText(text); ok = true; } catch {}
    if (ok) { copied.className = 'say yes'; copied.textContent = 'Copied. In Canvas, start your submission, choose Text Entry, paste, and submit.'; } else { const t = el('textarea', { readonly: true, 'aria-label': 'My work as text' }); t.value = text; copied.className = 'say no'; copied.replaceChildren('This browser blocked copying. Select all of the text in this box and copy it.', t); t.focus(); t.select(); } }
  function download() { give(asText(), 'text/plain;charset=utf-8', 'txt'); }

  if (qs.has('sheet') && def.sheet) { document.body.classList.add('at-work', 'just-sheet'); workEl.replaceChildren(el('h2', {}, 'Summary: ' + def.title), el('p', {}, def.when), el('section', { class: 'sheet' }, ...sheetBody()), el('div', { class: 'tools noprint' }, el('button', { class: 'btn', onclick: () => print() }, 'Print or save as PDF'), el('a', { class: 'btn', href: './' }, 'Open the lab'))); typeset(workEl); addEventListener('load', () => typeset(workEl)); window.__lab = lab; return lab; }
  const want = parseInt(location.hash.slice(1), 10); go(want >= 1 && (open || want - 1 <= work.reached) ? want - 1 : work.step, true);
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n - 1 !== work.step && (open || n - 1 <= work.reached)) go(n - 1); });
  addEventListener('load', () => typeset(scroll)); window.__lab = lab; return lab;
}

/** A labelled group of buttons. opts: [[value, label]]. Returns { node, set(value), onlyEnable(fn) }. */
export function segmented(label, opts, pick) { const bs = opts.map(([v, t]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { pick(v); } }, t)), node = el('div', { class: 'seg', role: 'group', 'aria-label': label }, ...bs); return { node, set: v => bs.forEach((b, k) => b.setAttribute('aria-pressed', String(opts[k][0] === v))), enable: f => bs.forEach((b, k) => { b.disabled = !f(opts[k][0]); }) }; }
export const table = (head, rows, cap) => `<div class="tw"><table class="data">${cap ? `<caption class="sr">${cap}</caption>` : ''}<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
