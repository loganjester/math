import { createLab, el, table, typeset, esc } from '../lab/shared/lab.js';
import { Plane, animate } from '../lab/shared/plane.js';
import { solve, fixed, fmt } from '../lab/shared/math.js';
import { f, path, STARTS, FLAGS, level, FIELDS, rule, isRule, lineFacts } from './math.js';

const HOME = { x0: -4, x1: 5, y0: -4.5, y1: 3.5 }, NEAR = { x0: -.35, x1: .35, y0: -1.25, y1: -.75 }, LONG = { x0: -4, x1: 7, y0: -22, y1: 11 };
const F = lab => lab.data('flags', { list: [], extra: 0, at: [1, 1] }), RU = lab => lab.data('rule', { t: '', from: null, tries: [] });
const left = lab => FLAGS + F(lab).extra - F(lab).list.length;
const fits = lab => { try { const r = rule(RU(lab).t); return F(lab).list.map(([x, y]) => Math.abs(r({ x, y }) - f(x, y)) < 1e-6); } catch { return []; } };
const fresh = lab => RU(lab).from == null ? 0 : F(lab).list.length - RU(lab).from;
const ruled = lab => RU(lab).from != null && fresh(lab) >= 2 && fits(lab).every(Boolean);
const COL = ['focus', 'region', 'slice'];

function scene(stage, lab) {
  const host = el('div'), controls = el('div', { class: 'controls' }); stage.append(host, controls);
  const P = new Plane(host, { view: HOME, label: 'An empty plane' }); let mode = '', fieldA = 0, run = 1, anim;
  const lines = lab.data('lines', { t: null }), go = lab.data('go', { field: false, sent: false }), lev = lab.data('lev', { y: 1, sent: false }), two = lab.data('two', { a: -.5, b: -1.5, zoom: false, zoomed: false });
  const out = el('div', { class: 'readout', 'aria-live': 'polite' }), half = v => Math.round(v * 2) / 2, cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const planting = () => mode === 'flags' || mode === 'rule';
  const move = (x, y) => { F(lab).at = [cl(half(x), -4, 5), cl(half(y), -4, 3)]; spot(); };
  P.handle({ label: 'Place for your next flag', step: .5, big: 2, get: () => F(lab).at, set: (x, y) => { move(x, y); lab.save(); }, visible: planting, onEnter: () => plant() });
  P.cv.addEventListener('click', e => { if (!planting()) return; const r = P.cv.getBoundingClientRect(); move(...P.inv(e.clientX - r.left, e.clientY - r.top)); lab.save(); P.draw(); });
  P.handle({ label: 'Starting height of a walker', axis: 'y', step: .1, get: () => [0, lev.y], set: (x, y) => { lev.y = Math.round(cl(y, -1, 3.4) * 20) / 20; lev.moved = true; levelUI(); lab.changed(); }, visible: () => mode === 'level' && lev.sent });
  ['a', 'b'].forEach((k, i) => P.handle({ label: `Starting height of walker ${i + 1}`, axis: 'y', step: .05, color: i ? 'slice' : 'focus', get: () => [0, two[k]], set: (x, y) => { two[k] = Math.round(cl(y, -3, 1.5) * 100) / 100; twoUI(); lab.save(); }, visible: () => mode === 'two' && !two.zoom }));

  const flagsDraw = () => F(lab).list.forEach(([x, y]) => { P.mark(x, y, f(x, y), 34, 'region', 5); P.dot(x, y, 'region', 3, false); P.text(fmt(f(x, y), 1), x, y, { dx: 10, dy: 15, px: 13, col: 'region' }); });
  const walkers = (t = 1, lab_ = true) => STARTS.forEach((s, i) => { const g = path(s), X = 5 * t; P.fn(g, 0, X, COL[i], 4); P.dot(X, g(X), COL[i], 6); if (lab_ && t === 1) P.text(fmt(g(5), 2), 5, g(5), { dx: 12, dy: 0, col: COL[i] }); });
  P.paint = () => {
    if (mode === 'match') { panels(); return; }
    P.grid();
    if (mode === 'start') { P.line([[5, P.y0], [5, P.y1]], 'slice', 1.5, [6, 5]); STARTS.forEach((s, i) => { P.dot(0, s, COL[i], 6); if (P.x1 - P.x0 < 3) P.text(`starts at ${fmt(s, 1)}`, 0, s, { dx: 14, dy: 0, col: COL[i] }); }); if (P.x1 - P.x0 > 6) P.text('three walkers', 0, -1, { dx: -14, dy: 18, align: 'right' }); }
    if (planting()) { flagsDraw(); STARTS.forEach((s, i) => P.dot(0, s, COL[i], 4)); }
    if (mode === 'lines') { flagsDraw(); if (lines.t) { try { const L = lineFacts(lines.t); P.fn(L.L, P.x0, P.x1, 'focus', 2); for (let x = -4; x <= 5; x += .5) P.mark(x, L.L(x), f(x, L.L(x)), 26, 'region', 4); } catch { /* unfinished typing */ } } STARTS.forEach((s, i) => P.dot(0, s, COL[i], 5)); }
    if (mode === 'go') { if (go.field) P.field(f, { alpha: .75 * fieldA }); else flagsDraw(); if (go.sent) walkers(run); else STARTS.forEach((s, i) => P.dot(0, s, COL[i], 5)); }
    if (mode === 'name') { P.field(f, { alpha: .6 }); [-3, -2, 0, .5].forEach(s => P.fn(path(s), P.x0, P.x1, 'muted', 1.6, [5, 4])); STARTS.forEach((s, i) => P.fn(path(s), P.x0, P.x1, COL[i], 3)); }
    if (mode === 'level') { P.field(level, { alpha: .7 }); if (lev.sent) { [.5, 3, -.5].forEach((s, i) => { const c = solve(level, 0, s, 0, 9, { cap: 60 }), n = Math.max(1, Math.round(c.length * run)); P.line(c.slice(0, n), COL[i], 3.5); P.dot(0, s, COL[i], 5); }); P.line(solve(level, 0, lev.y, 0, 9, { cap: 60 }), 'ink', 2, [6, 5]); } else [.5, 3, -.5].forEach((s, i) => { P.dot(0, s, COL[i], 6); P.text(fmt(s, 1), 0, s, { dx: -12, dy: 0, align: 'right', col: COL[i] }); }); }
    if (mode === 'two') { P.field(f, { alpha: .5 }); P.fn(path(two.a), P.x0, P.x1, 'focus', 3.5); P.fn(path(two.b), P.x0, P.x1, 'slice', 3.5); }
  };
  function panels() { const c = P.c, w = P.w / 2, h = P.h / 2, keep = [P.x0, P.x1, P.y0, P.y1, P.w, P.h]; FIELDS.forEach(([n, , g], i) => { c.save(); c.translate(i % 2 * w, (i >> 1) * h); c.beginPath(); c.rect(0, 0, w, h); c.clip(); P.w = w; P.h = h; const s = Math.max(5.2 / w, 5.2 / h); P.x0 = -s * w / 2; P.x1 = s * w / 2; P.y0 = -s * h / 2; P.y1 = s * h / 2; P.grid({ labels: false });
      const d = P.x1 > 4.2 ? .5 : .5; for (let x = Math.ceil(P.x0 / d) * d; x <= P.x1; x += d) for (let y = Math.ceil(P.y0 / d) * d; y <= P.y1; y += d) { const m = g(x, y); if (!Number.isNaN(m)) P.mark(x, y, m, Math.min(18, .36 / s), 'region', 2); }
      P.text(n, P.x0, P.y1, { dx: 12, dy: 18, px: 20, wt: 700 }); c.strokeStyle = P.color('line'); c.lineWidth = 1; c.strokeRect(0, 0, w, h); c.restore(); }); [P.x0, P.x1, P.y0, P.y1, P.w, P.h] = keep; }

  const plantB = el('button', { class: 'btn primary', onclick: () => plant() }, 'Plant a flag'), moreB = el('button', { class: 'btn', onclick: () => { F(lab).extra += 3; spot(); lab.changed(); } }, 'Ask for 3 more flags');
  function spot() { const [x, y] = F(lab).at, used = F(lab).list.some(p => p[0] === x && p[1] === y), n = left(lab); plantB.disabled = used || n < 1; moreB.hidden = n > 0; let say = `Flags left: <b>${n}</b>. Next at (${fmt(x, 1)}, ${fmt(y, 1)}).`; if (mode === 'rule' && RU(lab).from != null && !used) try { say += ` Your rule says <b>${fmt(rule(RU(lab).t)({ x, y }), 2)}</b> here.`; } catch { /* unfinished typing */ } out.innerHTML = say; }
  scene.spot = () => planting() && spot();
  function plant() { const p = F(lab).at; if (plantB.disabled) return; F(lab).list.push(p.slice()); spot(); out.innerHTML += ` Slope measured: <b>${fmt(f(...p), 1)}</b>.`; P.draw(); lab.changed(); }
  const zoomB = el('button', { class: 'btn', onclick: () => { const near = zoomB.textContent === 'Zoom in'; zoomB.textContent = near ? 'Zoom out' : 'Zoom in'; P.setView(near ? NEAR : HOME, 700); } }, 'Zoom in');
  const fieldB = el('button', { class: 'btn primary', onclick: () => { go.field = true; goUI(); anim = animate(900, t => { fieldA = t; P.draw(); }); lab.changed(); } }, 'Show every slope'), sendB = el('button', { class: 'btn primary', onclick: async () => { go.sent = true; run = 0; goUI(); lab.save(); await P.setView(LONG, 900); anim = animate(2600, t => { run = t; P.draw(); }); await anim.done; lab.changed(); } }, 'Send the walkers');
  const goUI = () => { fieldB.hidden = go.field; sendB.hidden = !go.field || go.sent; out.textContent = go.sent ? 'Heights at x = 5 are marked.' : ''; };
  const levB = el('button', { class: 'btn primary', onclick: () => { lev.sent = true; run = 0; levelUI(); anim = animate(2000, t => { run = t; P.draw(); }); lab.changed(); } }, 'Send the walkers'), levelUI = () => { levB.hidden = lev.sent; out.innerHTML = lev.sent ? `Drag the dot at x = 0 to try any start. Now: height <b>${fmt(lev.y, 2)}</b>.` : ''; };
  const twoB = el('button', { class: 'btn primary', onclick: () => { two.zoom = !two.zoom; two.zoomed = true; const x = -6, m = (path(two.a)(x) + path(two.b)(x)) / 2, d = Math.max(1e-5, Math.abs(path(two.a)(x) - path(two.b)(x))); P.setView(two.zoom ? { x0: x - d, x1: x + d, y0: m - d, y1: m + d } : { x0: -7, x1: 2, y0: -3, y1: 6 }, 0); twoUI(); lab.changed(); } }), twoUI = () => { twoB.textContent = two.zoom ? 'Zoom out' : 'Zoom in at x = −6'; out.innerHTML = `Gap at x = 0: <b>${fixed(Math.abs(two.a - two.b), 2)}</b>. Gap at x = −6: <b>${fixed(Math.abs(two.a - two.b) * Math.exp(-6), 5)}</b>.`; };
  const M = { start: () => { zoomB.textContent = 'Zoom in'; controls.replaceChildren(zoomB); }, flags: () => { controls.replaceChildren(plantB, moreB, out); spot(); }, rule: () => { controls.replaceChildren(plantB, moreB, out); spot(); }, lines: () => controls.replaceChildren(), go: () => { fieldA = go.field ? 1 : 0; run = 1; controls.replaceChildren(fieldB, sendB, out); goUI(); }, name: () => controls.replaceChildren(), level: () => { run = 1; controls.replaceChildren(levB, out); levelUI(); }, match: () => controls.replaceChildren(), two: () => { two.zoom = false; controls.replaceChildren(twoB, out); twoUI(); } };
  const V = { go: go.sent ? LONG : HOME, level: { x0: -1, x1: 7.5, y0: -1.6, y1: 3.6 }, two: { x0: -7, x1: 2, y0: -3, y1: 6 }, name: { x0: -4, x1: 4, y0: -5, y1: 4 } };
  return { enter(s) { P.anim?.stop(); anim?.stop(); mode = s.scene; M[mode](); P.want = mode === 'go' ? (go.sent ? LONG : HOME) : V[mode] || HOME; P.draw(); P.describe({ start: 'Three walkers at x = 0, at heights −0.9, −1 and −1.1. No slopes are shown.', flags: 'A plane with the flags you have planted, each showing a slope.', rule: 'A plane with the flags you have planted, each showing a slope.', lines: 'Your flags, and the line you typed with its slope marks.', go: 'The three walkers’ paths on the slope field.', name: 'A slope field with a family of solution curves.', level: 'A slope field whose slopes depend only on height, zero at y = 0 and y = 2.', match: 'Four slope fields. A: flat along the x-axis, steeper away from it, the same across each row. B: vertical along the x-axis, flat along the y-axis, circling the origin. C: flat along the y-axis, the same down each column. D: flat along both axes, uphill in the upper right and lower left.', two: 'Two solution curves that squeeze together to the left.' }[mode]); }, refresh() { P.draw(); } };
}

/* ---- panel pieces ---- */
const flagTable = { mount: (n, lab) => () => { const L = F(lab).list; n.innerHTML = L.length ? table(['x', 'y', 'Slope'], L.map(([x, y]) => [fmt(x, 1), fmt(y, 1), fmt(f(x, y), 1)])) : ''; }, done: () => true, label: 'My flags (x, y): slope', record: lab => F(lab).list.map(([x, y]) => `(${fmt(x, 1)}, ${fmt(y, 1)}): ${fmt(f(x, y), 1)}`).join('\n') };
const ruleForm = { label: 'My rule', record: lab => RU(lab).tries.map(t => 'slope = ' + t).join('\n') + (F(lab).extra ? `\nAsked for ${F(lab).extra} extra flags` : ''), done: lab => RU(lab).from != null && fits(lab).every(Boolean),
  mount(node, lab) { const r = RU(lab), inp = el('input', { type: 'text', value: r.t, placeholder: '?', style: 'width:10em', 'aria-label': 'Rule for the slope', autocomplete: 'off', spellcheck: 'false', onkeydown: e => e.key === 'Enter' && set() }), msg = el('div', { class: 'say', 'aria-live': 'polite' });
    const set = () => { try { rule(inp.value); } catch (e) { msg.className = 'say no'; msg.textContent = e.message + ' Use x, y and numbers.'; return; } r.t = inp.value.trim(); r.from = F(lab).list.length; r.tries.push(r.t); scene.spot(); lab.changed(); };
    node.append(el('div', { class: 'row' }, el('label', { class: 'f' }, 'slope =', inp), el('button', { class: 'btn primary', onclick: set }, 'Try this rule')), msg);
    return () => { if (r.from == null) return; const k = fits(lab), n = k.filter(Boolean).length, bad = F(lab).list[k.indexOf(false)]; msg.className = 'say ' + (bad ? 'no' : ''); msg.innerHTML = bad ? `It fits ${n} of your ${k.length} flags. At (${fmt(bad[0], 1)}, ${fmt(bad[1], 1)}) it says ${fmt(rule(r.t)({ x: bad[0], y: bad[1] }), 2)}, but the flag says ${fmt(f(...bad), 1)}.` : `It fits all ${k.length} of your flags.`; }; } };
const lineForm = (key, label, test) => ({ label: toLabel(label), record: lab => (lab.w.lines[key + 'All'] || []).map(t => 'y = ' + t).join('\n'), done: lab => !!lab.w.lines[key],
  mount(node, lab) { const w = lab.w.lines, inp = el('input', { type: 'text', value: w[key] || '', placeholder: '?', style: 'width:10em', 'aria-label': 'Line, y equals', autocomplete: 'off', spellcheck: 'false', onkeydown: e => e.key === 'Enter' && go() }), msg = el('div', { class: 'say', 'aria-live': 'polite' });
    const go = () => { let L; try { L = lineFacts(inp.value); } catch (e) { msg.className = 'say no'; msg.textContent = e.message + ' Use x and numbers.'; return; } w.t = inp.value.trim(); (w[key + 'All'] ??= []).push(w.t); const [ok, t] = test(L); if (ok) w[key] = w.t; msg.className = 'say ' + (ok ? 'yes' : 'no'); msg.innerHTML = t; lab.changed(); };
    node.append(el('div', { class: 'q', html: label }), el('div', { class: 'row' }, el('label', { class: 'f' }, 'y =', inp), el('button', { class: 'btn primary', onclick: go }, 'Draw it')), msg); return null; } });
function toLabel(h) { return h; }
const along = L => !L.straight ? 'That is not a straight line.' : L.hi - L.lo > 1e-9 ? `Along that line the slopes run from ${fmt(L.lo, 1)} to ${fmt(L.hi, 1)} (for x from −3 to 3). They should all be equal.` : null;

const matcher = { label: 'Matching fields to equations', record: lab => lab.w.match?.v ? FIELDS.map(([n], i) => `${n}: y′ = ${lab.w.match.v[i]}`).join('\n') + `\nChecked ${lab.w.match.n} time(s)` : '', done: lab => !!lab.w.match?.ok,
  mount(node, lab) { const w = lab.data('match', { v: ['', '', '', ''], n: 0, ok: false }), T = { x: 'x', y: 'y', xy: 'xy', '-x/y': '−x/y' }, WHY = { A: 'A: compare the marks across one row, then down one column.', B: 'B: look at the marks along the x-axis, where y = 0.', C: 'C: compare the marks down one column, then across one row.', D: 'D: find every place where the marks are flat.' }, msg = el('div', { class: 'say', 'aria-live': 'polite' });
    const sel = FIELDS.map(([n], i) => { const s = el('select', { 'aria-label': `Equation for field ${n}`, onchange: () => { w.v[i] = s.value; lab.save(); } }, el('option', { value: '' }, 'choose'), ...['x', '-x/y', 'xy', 'y'].map(k => el('option', { value: k }, 'y′ = ' + T[k]))); s.value = w.v[i]; return s; });
    const done = () => { if (w.ok) { msg.className = 'say yes'; msg.textContent = 'All four match.'; sel.forEach(s => { s.disabled = true; }); b.hidden = true; } };
    const b = el('button', { class: 'btn primary', onclick: () => { w.n++; const bad = FIELDS.filter(([, k], i) => w.v[i] !== k); w.ok = !bad.length; if (bad.length) { msg.className = 'say no'; msg.innerHTML = `${4 - bad.length} of 4 match. ` + WHY[bad[0][0]]; } done(); lab.changed(); } }, 'Check');
    node.append(el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px' }, ...sel.map((s, i) => el('label', { class: 'f' }, FIELDS[i][0], s))), el('div', { class: 'row' }, b), msg); done(); return null; } };

const three = (id, q) => ({ id, number: q, fields: STARTS.map(s => ({ label: `from ${fmt(s, 1)}` })) });
const steps = [
  { id: 'start', role: 'hook', title: 'Three walkers, a tenth apart', scene: 'start', items: [
    { html: `<p>Every point of this plane has a slope, but you can’t see any of them. Three walkers start at \\(x = 0\\), at heights −0.9, −1 and −1.1. Each one always moves in the direction of the slope underfoot.</p><p>Zoom in to see that there really are three.</p>` },
    three('first', 'You have nothing to go on yet. Guess each walker’s height at \\(x = 5\\).'),
    { id: 'spread', choice: 'By \\(x = 5\\), the three will be…', opts: [['same', 'still about a tenth apart'], ['close', 'closer together'], ['far', 'a little farther apart'], ['very', 'very far apart']] } ] },
  { id: 'flags', role: 'explore', title: 'Spend your flags', scene: 'flags', items: [
    { html: `<p>You have 12 flags. A flag measures the slope where you plant it. Choose a place by clicking the plane or dragging the dot, then plant.</p><p>Learn enough to defend a better forecast. Keep at least two flags for later.</p>` },
    { todo: 'Plant at least 5 flags.', done: lab => F(lab).list.length >= 5 }, flagTable,
    { id: 'notice', text: 'What do you notice about the slopes?' } ],
    hints: ['Plant two flags side by side, at the same height. What changed?', 'Now plant two, one above the other. What changed?'] },
  { id: 'rule', role: 'conjecture', title: 'What sets the slopes?', scene: 'rule', items: [
    { html: '<p>One rule gives the slope at every point. Write it using \\(x\\) and \\(y\\).</p>' }, ruleForm,
    { todo: lab => `Test it: plant 2 new flags in places that could prove you wrong. (${Math.min(2, Math.max(0, fresh(lab)))} of 2)`, done: ruled }, flagTable,
    { id: 'sure', choice: 'Your rule passed every test. Does that prove it is the rule everywhere?', right: 'no', opts: [['yes', 'Yes', 'You checked a handful of points out of infinitely many. What could still go wrong?'], ['no', 'No, but it is good evidence', 'Tests can only fail to break a rule. (This one does hold: \\(y\' = x + y\\).)']] } ],
    hints: ['Look at flags on the x-axis, where y = 0. How does the slope compare with x?', 'Now flags on the y-axis, where x = 0.', 'Put those two patterns together and check a flag that is on neither axis.'] },
  { id: 'lines', role: 'guide', title: 'No more flags needed', scene: 'lines', items: [
    { html: '<p>The rule is \\(y\' = x + y\\). An equation like this, relating a function to its own derivative, is a <b>differential equation</b>. Now you can find slopes without planting anything.</p>' },
    lineForm('two', 'Name a line where <b>every</b> slope is 2.', L => { const a = along(L); return a ? [false, a] : Math.abs(L.lo - 2) > 1e-9 ? [false, `Every slope on that line is ${fmt(L.lo, 2)}. Close idea, but it should be 2.`] : [true, 'Every mark on that line has slope 2.']; }),
    { html: '<p>On that line the marks all agree with each other, but they cut across the line.</p>' },
    lineForm('own', 'Is there a line whose marks all point <b>along the line itself</b>? Find it.', L => { const a = along(L); return a ? [false, a] : Math.abs(L.lo - L.slope) > 1e-9 ? [false, `The marks have slope ${fmt(L.lo, 2)}. The line has slope ${fmt(L.slope, 2)}.`] : [true, 'The marks lie along the line.']; }),
    { id: 'rider', choice: 'Which walker starts on that line?', right: 'b', opts: [['a', 'the one at −0.9', 'Put x = 0 into your line.'], ['b', 'the one at −1', 'Your line passes through (0, −1), so this walker starts on it.'], ['c', 'the one at −1.1', 'Put x = 0 into your line.']] },
    { id: 'then', text: 'What will that walker do? What about the two who start just above and just below the line?', model: 'The middle walker starts on the line and every slope there points along it, so it stays on the line. Just above, slopes are a little greater than −1, so that walker pulls away upward and meets still greater slopes. Just below, the reverse.' } ],
    hints: ['Slopes are 2 wherever x + y = 2. Solve for y.', 'Lines with equal slopes all look like y = c − x. What is the slope of such a line itself?', 'You need x + y to equal the slope of the line, −1.'] },
  { id: 'go', role: 'predict', title: 'Send the walkers', scene: 'go', items: [
    three('second', 'Forecast again, using what you know. Rough numbers are fine.'),
    { todo: 'Show every slope.', done: lab => lab.w.go.field }, { todo: 'Send the walkers to \\(x = 5\\).', done: lab => lab.w.go.sent },
    { html: lab => table(['Start', 'First guess', 'Second', 'Arrived'], STARTS.map((s, i) => [fmt(s, 1), esc(lab.ans('first')?.v?.[i] ?? '–'), esc(lab.ans('second')?.v?.[i] ?? '–'), fixed(path(s)(5), 2)])) },
    { id: 'why', text: 'The walkers began a tenth apart. Use the slopes to explain how they ended up nearly 30 apart.', model: 'The line \\(y = -x - 1\\) divides the plane. Above it the slope is greater than −1, so a walker there climbs away from the line, and the farther away it gets the greater the slope. Below the line it works the other way. The start decides which side you are on.' } ],
    hints: ['The middle walker stays on your line. Where is that line when x = 5?', 'You are not expected to get the other two exactly. Which way does each one go, and does it speed up?'] },
  { id: 'name', role: 'formalize', title: 'Give these things names', scene: 'name', items: [
    { idea: true, html: `<h3>Slope field</h3><p>A picture of \\(y' = f(x, y)\\): at each point \\((x, y)\\), a short segment with slope \\(f(x, y)\\).</p>` },
    { idea: true, html: `<h3>Solution curve</h3><p>The graph of a function that satisfies the equation. At every point it passes through, it is tangent to the segment there. An <b>initial condition</b> such as \\(y(0) = -0.9\\) picks one curve from the family.</p>` },
    { id: 'sub', number: 'The picture suggests that \\(y = -x - 1\\) is a solution. Prove it: work out both sides of \\(y\' = x + y\\).', fields: [{ label: '\\(y\' =\\)', answer: -1 }, { label: '\\(x + y =\\)', answer: -1 }], yes: 'Both sides are −1 for every x. That is a proof, not just a picture.', sol: 'Left side: the derivative of −x − 1 is −1. Right side: x + (−x − 1) = −1.' },
    { id: 'family', choice: 'Which family contains all three walkers’ paths?', right: 'c', opts: [['a', '\\(y = Ce^{x}\\)', 'Its derivative is \\(Ce^x = y\\). That solves \\(y\' = y\\), with no x.'], ['b', '\\(y = \\tfrac{x^2}{2} + xy + C\\)', 'You can’t integrate x + y as if y were a constant. y changes with x.'], ['c', '\\(y = -x - 1 + Ce^{x}\\)', 'Left: \\(-1 + Ce^x\\). Right: \\(x + (-x - 1 + Ce^x) = -1 + Ce^x\\). They agree for every C.'], ['d', '\\(y = -x + Ce^{x}\\)', 'Left: \\(-1 + Ce^x\\). Right: \\(Ce^x\\). They differ by 1.']] },
    { id: 'C', number: 'What is \\(C\\) for the walker who starts at −0.9?', answer: .1, tol: .0001, fb: [[-.9, 'That is y(0). Put x = 0 into the whole formula.'], [-1.9, 'Watch the sign: −0.9 = −1 + C.']], sol: '\\(-0.9 = -0 - 1 + C\\), so \\(C = 0.1\\).', yes: 'A C of 0.1, 0 or −0.1 is the only difference among the three.' } ],
    hints: ['To test a family, find its derivative, then find x + y, and compare.', 'e⁰ = 1.'] },
  { id: 'level', role: 'transfer', title: 'Read a field without solving it', scene: 'level', items: [
    { html: '<p>A new field: \\(y\' = \\tfrac12\\,y(2 - y)\\). Walkers start at heights 0.5, 3 and −0.5. Predict before you send them.</p>' },
    { id: 'l1', choice: 'The walkers from 0.5 and 3 will…', opts: [['two', 'both settle toward height 2'], ['cross', 'cross each other near height 2'], ['zero', 'both head for height 0'], ['up', 'both climb forever']] },
    { id: 'l2', choice: 'The walker from −0.5 will…', opts: [['zero', 'settle toward 0'], ['two', 'climb to 2'], ['down', 'fall, faster and faster'], ['flat', 'stay near −0.5']] },
    { todo: 'Send the walkers.', done: lab => lab.w.lev.sent }, { todo: 'Try other starts. Find two heights where a walker never moves up or down.', done: lab => [0, 2].every(v => (lab.w.lev.seen ??= []).includes(v)) || (lab.w.lev.y === 0 || lab.w.lev.y === 2) && !lab.w.lev.seen.includes(lab.w.lev.y) && lab.w.lev.seen.push(lab.w.lev.y) === 2 },
    { id: 'eq', text: 'How could you have found those two heights from the equation alone? What makes them different from each other?', model: 'Set the slope to zero: \\(y(2 - y) = 0\\) gives y = 0 and y = 2. Constant solutions like these are called <b>equilibrium solutions</b>. Nearby walkers move toward 2 and away from 0.' } ],
    hints: ['Where are the marks flat?', 'Between those two heights, are the slopes positive or negative? Above 2? Below 0?'] },
  { id: 'match', role: 'transfer', title: 'Match the fields', scene: 'match', items: [
    { html: '<p>Four fields, four equations. Look for one feature that settles each match. Do not compute more than you need to.</p>' }, matcher,
    { id: 'feature', text: 'Choose one field. What single feature rules out the other three equations?', model: 'Good features: marks that match along whole rows (the slope depends only on y), marks that match down whole columns (only on x), places where the marks are flat, and places where they are vertical.' } ],
    hints: ['If the slope depends only on x, which marks must be parallel to each other?', 'Where is each equation equal to 0? Where is it undefined?'] },
  { id: 'two', role: 'stress', title: 'Can two paths ever meet?', optional: true, scene: 'two', items: [
    { html: '<p>Back to \\(y\' = x + y\\). Follow two paths to the <b>left</b>. Drag the starting points and look near \\(x = -6\\).</p>' },
    { id: 'meet', choice: 'Do the two paths meet?', opts: [['yes', 'Yes, they merge'], ['no', 'No, they only get close']] }, { todo: 'Zoom in at \\(x = -6\\).', done: lab => lab.w.two.zoomed },
    { id: 'gap', text: 'Use the formula \\(y = -x - 1 + Ce^x\\) to settle it for these two paths.', model: 'The gap between two paths is \\(|C_1 - C_2|\\,e^x\\). That shrinks as x goes to −∞, but it is never 0.' },
    { idea: true, html: `<h3>When paths cannot meet</h3><p><span class="kind thm">Theorem:</span> if \\(f\\) and \\(\\partial f/\\partial y\\) are continuous near a point, exactly one solution curve passes through it. So two different solution curves cannot meet there.</p><p>The condition matters. For \\(y' = 3y^{2/3}\\), both \\(y = 0\\) and \\(y = x^3\\) pass through the origin.</p>` } ] },
  { id: 'back', role: 'reflect', title: 'Look back', scene: 'name', items: [
    { html: lab => `<p>Before you knew anything, you guessed heights of <span class="num">${esc([lab.ans('first')?.v ?? '–'].flat().join(', '))}</span> and said the walkers would be “${esc(lab.recall('spread'))}.”</p>` },
    { id: 'less', text: 'You started with 12 flags. Now that you know how to read the equation, how few would you need, and where would you put them?' },
    { id: 'next', text: 'A slope field shows the shape of a solution. Suppose you needed an actual number, such as the height at \\(x = 2\\), and had no formula. How might you get one from the slopes?' } ] }
];
createLab({ id: 'twelve-flags', version: 1, title: 'Twelve flags', when: 'Lesson 11, Wednesday, January 13', steps, scene });
