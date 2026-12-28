// The lab shell: one graph, one step at a time, hints, saving, and the My work page.
import { readNumber, close, rounded, fmt } from './math.js';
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
  R(new RegExp('\\^' + g, 'g'), (m, a) => a.length === 1 || /^\(.*\)$/.test(a) ? '^' + a : `^(${a})`); R(new RegExp('_' + g, 'g'), (m, a) => '_' + a);
  return s.replace(/[{}\\]/g, '').replace(/\s+/g, ' ').trim();
}
export function toText(html) { const d = document.createElement('div'); d.innerHTML = String(html).replace(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g, (m, a, b) => ' ' + esc(plain((a ?? b).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))) + ' ');
  d.querySelectorAll('p,li,tr,h3,div').forEach(p => p.append(' ')); return d.textContent.replace(/\s+/g, ' ').replace(/ ([.,;:)?])/g, '$1').trim(); }

const ROLE = { hook: 'Predict', predict: 'Predict', explore: 'Explore', guide: 'Investigate', conjecture: 'Make a claim', stress: 'Test the claim', formalize: 'Name it', transfer: 'Use it', reflect: 'Look back' };

/**
 * def = { id, version, title, when, scene(stage, lab) -> { enter(step), refresh?() }, steps: [step] }
 * step = { id, role, title, optional?, items: [item], hints?: [html] }
 * Items appear one after another: an item stays hidden until every earlier item in the step is done.
 *   { html }                     text, or a function (lab) => html, redrawn on every change
 *   { id, choice: q, opts: [[key, label, feedback?]], right?, sol? }   no `right` = a prediction: locks, never graded
 *   { id, number: q, fields?: [{label, answer, tol}], answer?, tol?, fb?: [[value | (v)=>bool, html]], sol?, unit? }   no answer = prediction
 *   { id, text: q, model?, min?, optional? }     free writing; `model` is shown after saving, for comparison
 *   { id, todo: text | fn, done: lab => bool, record?: lab => string }    something to do in the graph
 *   { id, mount(node, lab) -> refresh?, done?: lab => bool, record?: lab => string }     anything else
 * Any item may have when: lab => bool. `idea: true` on an html item copies it to My work.
 */
export function createLab(def) {
  const qs = new URLSearchParams(location.search), present = qs.has('present'), open = present || qs.has('open');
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
  const isDone = i => { if (i.html != null || i.optional) return true; if (i.when && !i.when(lab)) return true; if (i.done) return !!i.done(lab); return ['locked', 'right', 'shown', 'saved'].includes(work.a[i.id]?.s); };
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
  const themeB = el('button', { class: 'btn icon', onclick: () => { const d = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; root.dataset.theme = d ? 'light' : 'dark'; try { localStorage.setItem('lab-theme', root.dataset.theme); } catch {} }, 'aria-label': 'Switch between light and dark' }, '◐');
  const workB = el('button', { class: 'btn', onclick: () => showWork(!document.body.classList.contains('at-work')) }, 'My work');
  const workEl = el('main', { id: 'work' });
  document.body.append(el('div', { id: 'lab' }, el('header', { class: 'bar' }, el('h1', {}, def.title), el('span', { class: 'when' }, def.when), el('span', { class: 'sp' }), workB, themeB), stage,
    el('section', { class: 'panel', 'aria-label': 'Steps and questions' }, nav, scroll, notice, el('div', { class: 'foot' }, back, el('span', { class: 'sp' }), more1, skip, next))), workEl, live);
  if (open) work.reached = steps.length - 1;
  steps.forEach((s, n) => nav.append(el('li', {}, el('button', { onclick: () => go(n) }))));

  const scene = def.scene(stage, lab); let live_items = [];

  /* ---- one step ---- */
  function go(n, quiet) {
    n = Math.max(0, Math.min(steps.length - 1, n)); work.step = n; work.reached = Math.max(work.reached, n); save(); showWork(false, true);
    const s = steps[n]; scroll.replaceChildren(); live_items = [];
    const h2 = el('h2', { tabindex: -1 }, s.title); scroll.append(el('div', { class: 'role' }, ROLE[s.role], el('span', { class: 'n' }, `Step ${n + 1} of ${steps.length}${s.optional ? ', optional' : ''}`)), h2);
    s.items.forEach(i => { const node = el('div', { class: 'item' }); scroll.append(node); live_items.push({ i, node, refresh: mount(i, node) }); });
    if (s.hints) scroll.append(hintBox(s)); typeset(scroll); scene.enter?.(s); refresh();
    if (!quiet) { h2.focus({ preventScroll: true }); scroll.scrollTop = 0; if (matchMedia('(max-width:860px)').matches) scrollTo(0, 0); }
    if (!present || quiet) history.replaceState(null, '', '#' + (n + 1));
  }
  function refresh() {
    let openSoFar = true, pass = open ? peek[lab.step.id] || 0 : 0, waiting = false;
    for (const { i, node, refresh: r } of live_items) { node.hidden = !openSoFar || !!(i.when && !i.when(lab)); if (!node.hidden) r?.(); else if (!openSoFar) waiting = true; if (openSoFar && !isDone(i) && pass-- <= 0) openSoFar = false; }
    more1.hidden = !open || !waiting;
    const s = lab.step, ok = stepDone(s); if (ok) delete work.skip[s.id]; next.textContent = work.step === steps.length - 1 ? 'See my work' : 'Next'; next.disabled = !ok && !open && !s.optional; skip.hidden = !next.disabled; back.disabled = work.step === 0;
    [...nav.querySelectorAll('button')].forEach((b, k) => { const t = steps[k], can = k <= work.reached; b.disabled = !can; b.className = can && k < work.reached + 1 && stepDone(t) ? 'done' : work.skip[t.id] ? 'skip' : ''; b.setAttribute('aria-label', `Step ${k + 1}${can ? ': ' + t.title + (stepDone(t) ? ', done' : work.skip[t.id] ? ', skipped' : '') : ', not open yet'}`); k === work.step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); });
    scene.refresh?.(s);
  }
  function hintBox(s) { const box = el('div', { class: 'hints' }), draw = () => { const n = work.hints[s.id] || 0; box.replaceChildren(); if (n < s.hints.length) box.append(el('button', { class: 'btn', onclick: () => { work.hints[s.id] = n + 1; save(); draw(); } }, n ? 'Another hint' : 'Give me a hint')); if (n) box.append(typeset(el('ol', {}, ...s.hints.slice(0, n).map(h => el('li', { html: h }))))); }; draw(); return box; }

  /* ---- items ---- */
  function mount(i, node) {
    if (i.html != null) { let last; if (i.idea) node.className = 'item idea'; return () => { const h = typeof i.html === 'function' ? i.html(lab) : i.html; if (h !== last) { node.innerHTML = last = h; typeset(node); } }; }
    if (i.mount) return i.mount(node, lab);
    if (i.todo) { const box = el('span', { class: 'box', 'aria-hidden': 'true' }), t = el('span'), sr = el('span', { class: 'sr' }), d = el('div', { class: 'todo' }, box, el('span', {}, t, sr)); node.append(d); let last; return () => { const ok = isDone(i), h = typeof i.todo === 'function' ? i.todo(lab) : i.todo; d.classList.toggle('done', ok); box.textContent = ok ? '✓' : ''; sr.textContent = ok ? ' (done)' : ''; if (h !== last) { t.innerHTML = last = h; typeset(t); } }; }
    if (i.choice) return choice(i, node); if (i.number) return number(i, node); return text(i, node);
  }
  const put = (id, v) => { work.a[id] = Object.assign(work.a[id] || { n: 0 }, v); save(); };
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
    function check() { const raw = inp.map(x => x.value.trim()); let v; try { v = raw.map(readNumber); } catch (e) { say(out, 'no', '', esc(e.message) + ' Numbers like 1.25, −3 or 2/3 work.'); return; }
      const a = work.a[i.id], val = { v: one ? raw[0] : raw, x: v, n: (a?.n || 0) + 1, first: a?.first ?? raw.join(', ') };
      if (predict) put(i.id, { ...val, s: 'locked' }); else { const bad = F.map((f, k) => close(v[k], typeof f.answer === 'function' ? f.answer(lab) : f.answer, f.tol) ? -1 : k).filter(k => k >= 0); put(i.id, { ...val, bad, s: bad.length ? 'wrong' : 'right' }); } show(); refresh(); }
    function show() { const a = work.a[i.id], end = ['locked', 'right', 'shown'].includes(a?.s); const kept = !end && a?.d || (a?.v != null ? [a.v].flat() : []); kept.forEach((t, k) => { inp[k].value = t; }); inp.forEach(x => { x.readOnly = end; }); btn.hidden = end; tell.hidden = end || (a?.n || 0) < 2 || !i.sol;
      if (a?.s === 'right') say(out, 'yes', 'Yes.', i.yes); else if (a?.s === 'shown') say(out, '', '', i.sol); else if (a?.s === 'locked') say(out, '', '', 'Locked in.');
      else if (a?.s === 'wrong') { const hit = (i.fb || []).find(([t]) => typeof t === 'function' ? t(one ? a.x[0] : a.x) : one && close(a.x[0], t)), near = !hit && a.bad.every(k => rounded([a.v].flat()[k], a.x[k], typeof F[k].answer === 'function' ? F[k].answer(lab) : F[k].answer)); if (near) say(out, 'no', 'Right idea, but rounded.', 'Type the exact value, such as a fraction.'); else say(out, 'no', one ? 'Not yet.' : `Not yet: check ${a.bad.map(k => toText(F[k].label)).join(', ')}.`, hit?.[1]); } else out.className = 'say', out.textContent = ''; }
    show(); return null;
  }
  function text(i, node) {
    const t = el('textarea', { 'aria-label': toText(i.text), oninput: () => { put(i.id, { d: t.value }); } }), out = el('div', { class: 'say', 'aria-live': 'polite' }), more = el('textarea', { 'aria-label': 'Second thought', oninput: () => put(i.id, { more: more.value }) });
    const cmp = el('button', { class: 'btn', onclick: () => { put(i.id, { seen: 1 }); show(); } }, 'Compare with a sample answer'), btn = el('button', { class: 'btn primary', onclick: () => { const v = t.value.trim(); if (v.length < (i.min ?? 15)) { say(out, 'no', '', 'Write a full thought first. A rough one is fine.'); return; } put(i.id, { v, s: 'saved' }); show(); refresh(); } }, 'Save'), add = el('button', { class: 'btn', onclick: () => { put(i.id, { more: work.a[i.id].more ?? '' }); show(); more.focus(); } }, 'Add a second thought');
    node.append(el('div', { class: 'q', html: i.text }), t, el('div', { class: 'row' }, btn), out, el('div', { class: 'row' }, cmp, add), more);
    function show() { const a = work.a[i.id], end = a?.s === 'saved'; t.value = (end ? a.v : a?.d) || ''; t.readOnly = end; btn.hidden = end; add.hidden = !end || a.more != null; more.hidden = !end || a.more == null; if (end && a.more != null) more.value = a.more;
      cmp.hidden = !end || !i.model || a.seen; add.textContent = a?.seen ? 'What would you change?' : 'Add a second thought'; if (end && i.model && a.seen) say(out, '', 'Sample answer:', i.model); else if (end) say(out, '', '', 'Saved to My work.'); else out.className = 'say', out.textContent = ''; }
    show(); return null;
  }

  /* ---- My work ---- */
  const STAT = { right: a => a.n > 1 ? `Correct after ${a.n} tries. First answer: ${a.first}` : 'Correct on the first try', wrong: () => 'Not solved yet', shown: a => `Answer shown after ${a.n} tries` };
  function entries(s) { const out = []; for (const i of s.items) { if (i.idea) { const h = typeof i.html === 'function' ? i.html(lab) : i.html; if (stepDone(s)) out.push({ idea: h }); continue; } if (i.record) { const r = i.record(lab); if (r) out.push({ q: i.label || (typeof i.todo === 'function' ? i.todo(lab) : i.todo) || '', a: r }); continue; }
      const a = i.id && work.a[i.id]; if (!a || i.html != null || i.todo) continue; const q = i.choice || i.number || i.text; if (!q || !a.s) continue; const A = i.fields ? i.fields.map((f, k) => `${toText(f.label)}: ${a.v[k]}`).join('; ') : lab.recall(i.id);
      const first = i.choice && a.first != null ? { ...a, first: toText(i.opts.find(o => o[0] === a.first)?.[1] ?? '') } : a; out.push({ q, a: A + (a.more ? `\nSecond thought: ${a.more}` : ''), m: [STAT[a.s]?.(first), a.s === 'shown' ? toText(i.sol || '') : ''].filter(Boolean).join('. ') }); }
    const h = work.hints[s.id]; if (h) out.push({ m: `Hints opened: ${h} of ${s.hints.length}` }); if (work.skip[s.id]) out.push({ m: 'Moved on before finishing this step.' }); return out; }
  function showWork(on, quiet) {
    document.body.classList.toggle('at-work', on); workB.textContent = on ? 'Back to the lab' : 'My work'; if (!on) { if (!quiet) go(work.step, true); return; }
    const name = el('input', { type: 'text', class: 'name', id: 'who', value: work.name, oninput: () => { work.name = name.value; save(); } });
    const reset = el('button', { class: 'btn danger', onclick: () => { if (!reset.classList.contains('armed')) { reset.classList.add('armed'); reset.textContent = 'Click again to erase everything'; setTimeout(() => { reset.classList.remove('armed'); reset.textContent = 'Start over'; }, 4000); return; } wiped = true; try { localStorage.removeItem(KEY); } catch {} location.hash = ''; location.reload(); } }, 'Start over');
    workEl.replaceChildren(el('h2', {}, 'My work'), el('p', {}, `${def.title}${/[?!.]$/.test(def.title) ? '' : '.'} ${def.when}`), el('div', { class: 'row' }, el('label', { class: 'f', for: 'who' }, 'Name', name)),
      el('p', { class: 'noprint' }, canSave ? 'Saved in this browser on this device only. Download it or save it as a PDF to turn it in.' : 'This browser is not saving your work. Download it before you close the page.'),
      el('div', { class: 'tools noprint' }, el('button', { class: 'btn primary', onclick: download }, 'Download as text'), el('button', { class: 'btn', onclick: () => print() }, 'Print or save as PDF'), reset));
    steps.slice(0, work.reached + 1).forEach((s, n) => { const E = entries(s); if (!E.length) return; workEl.append(el('h3', {}, `${n + 1}. ${s.title}`), ...E.map(e => e.idea ? el('div', { class: 'idea', html: e.idea }) : el('div', { class: 'entry' }, e.q ? el('p', { class: 'q', html: e.q }) : null, e.a ? el('p', { class: 'a' }, e.a) : null, e.m ? el('p', { class: 'm' }, e.m) : null))); });
    typeset(workEl); scrollTo(0, 0); workEl.querySelector('h2').tabIndex = -1; workEl.querySelector('h2').focus({ preventScroll: true });
  }
  function download() { const L = [def.title, def.when, 'Name: ' + (work.name || ''), '']; steps.slice(0, work.reached + 1).forEach((s, n) => { const E = entries(s); if (!E.length) return; L.push('', `${n + 1}. ${s.title.toUpperCase()}`); E.forEach(e => { if (e.idea) L.push('', 'Key idea: ' + toText(e.idea)); else { L.push(''); if (e.q) L.push(toText(e.q)); if (e.a) L.push('  > ' + e.a.replace(/\n/g, '\n  > ')); if (e.m) L.push('  (' + e.m + ')'); } }); });
    const u = URL.createObjectURL(new Blob([L.join('\r\n')], { type: 'text/plain;charset=utf-8' })), a = el('a', { href: u, download: `${def.id}${work.name ? '-' + work.name.trim().replace(/\W+/g, '-') : ''}.txt` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1e4); }

  const want = parseInt(location.hash.slice(1), 10); go(want >= 1 && (open || want - 1 <= work.reached) ? want - 1 : work.step, true);
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (n >= 1 && n - 1 !== work.step && (open || n - 1 <= work.reached)) go(n - 1); });
  addEventListener('load', () => typeset(scroll)); window.__lab = lab; return lab;
}

/** A labelled group of buttons. opts: [[value, label]]. Returns { node, set(value), onlyEnable(fn) }. */
export function segmented(label, opts, pick) { const bs = opts.map(([v, t]) => el('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { pick(v); } }, t)), node = el('div', { class: 'seg', role: 'group', 'aria-label': label }, ...bs); return { node, set: v => bs.forEach((b, k) => b.setAttribute('aria-pressed', String(opts[k][0] === v))), enable: f => bs.forEach((b, k) => { b.disabled = !f(opts[k][0]); }) }; }
export const table = (head, rows, cap) => `<div class="tw"><table class="data">${cap ? `<caption class="sr">${cap}</caption>` : ''}<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
