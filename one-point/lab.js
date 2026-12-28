import { createLab, el, segmented, table, typeset, esc } from '../lab/shared/lab.js';
import { Plane, animate, reduced } from '../lab/shared/plane.js';
import { readNumber, fixed, fmt } from '../lab/shared/math.js';
import { evalP, meters, through, GRIPS, RIVAL, miss, worst, sealed, CARD, COPY, CARD_A, CARD_B, fromCard, holds, derivativesOf, readFunction, fits, sameFunction } from './math.js';

const PI = Math.PI, ZOOMS = [1, 10, 100], SUB = '₀₁₂₃₄₅₆';
const WIDE = { x0: -3.5, x1: 3.5, y0: -2, y1: 2 }, SEALED = { x0: -1.6, x1: 1.6, y0: -3, y1: 14 };
let L;                                                  // the lab, for text that depends on the student's work
document.head.append(el('style', {}, `.board{position:absolute;inset:0;overflow:auto;background:var(--paper);display:grid;place-items:center;padding:10px;z-index:1}
.board table{border-collapse:collapse}.board :is(th,td){padding:9px 16px;text-align:center;border-bottom:1px solid var(--line-soft);font-size:17px;white-space:nowrap}.board th{font-weight:600}.board td:first-child,.board th:first-child{color:var(--muted);font-size:14px;text-align:left;font-weight:500}
.board :is(th,td):nth-child(3){background:var(--primary-c);color:var(--on-primary-c)}.board .zero{color:var(--muted)}.present .board :is(th,td){font-size:25px}.present .board td:first-child{font-size:19px}
.meters td{height:46px}.meters .ok{color:var(--success)}.meters td:last-child{white-space:nowrap}
@media(max-width:860px){.board{padding:4px}.board :is(th,td){padding:5px 7px;font-size:13.5px}.board td:first-child{font-size:12px}}`));

const fitData = () => L.data('fit', { y: [0, 0, 0, 0], moved: 0, saved: null, zoom: 1, looked: 0 });
const mine = () => { const d = fitData(); return through(GRIPS.map((x, i) => [x, (d.saved ?? d.y)[i]])); };
const build = () => L.data('build', { t: null, trials: [], matched: null });
const parse = t => t.map(s => { try { return readNumber(s); } catch { return NaN; } });
const copy = () => build().matched ? parse(build().matched) : COPY;       // later steps need a copy that matches the card
const open_ = () => L.data('open', { flag: 0, moved: 0, open: 0, probe: .5 });
const cardA = () => L.data('cardA', { d: '', tried: [] });
const good = () => { const out = []; for (const t of cardA().tried.filter(t => t.ok)) { const f = readFunction(t.src); if (!out.some(o => sameFunction(o.f, f))) out.push({ f, src: t.src }); } return out; };
const poly = c => { let s = ''; c.forEach((a, k) => { if (!(Math.abs(a) >= 5e-4)) return; const r = fmt(Math.abs(a), 3); s += (s ? (a < 0 ? ' − ' : ' + ') : a < 0 ? '−' : '') + (k && r === '1' ? '' : r) + (k ? 'x' + (k > 1 ? '²³⁴⁵⁶'[k - 2] : '') : ''); }); return s || '0'; };
const times = r => r >= 1000 ? (+r.toPrecision(2)).toLocaleString('en-US') : fmt(r, r < 10 ? 1 : 0);
/** Who is closer, in words that stay true for any copy. */
const versus = (a, b) => Math.abs(a - b) <= .05 * Math.max(a, b) ? 'about the same' : a < b ? `yours${a > 0 ? `, about ${times(b / a)} times closer` : ', exactly on the curve'}` : `the rival, about ${times(a / b)} times closer`;

/* ================= the graph ================= */
function scene(stage, lab) {
  L = lab; const host = el('div'), controls = el('div', { class: 'controls' }), board = el('div', { class: 'board', hidden: true }); stage.append(host, controls); host.append(board);
  const fit = fitData(), op = open_(), P = new Plane(host, { view: WIDE, label: 'Graph' }); let mode = '', lift = 0, run = null;
  const locked = () => fit.saved != null;
  GRIPS.forEach((x, i) => P.handle({ label: `Dot ${i + 1} on your curve, at x = ${fmt(x, 1)}`, axis: 'y', step: .05, big: 4, get: () => [x, fit.y[i]], set: (_, y) => { fit.y[i] = Math.round(Math.max(-1.95, Math.min(1.95, y)) * 100) / 100; fit.moved |= 1 << i; fitUI(); lab.save(); }, visible: () => mode === 'fit' && !locked(), text: () => `height ${fmt(fit.y[i], 2)}` }));
  P.handle({ label: 'Flag: how far right you trust your copy', axis: 'x', step: .05, color: 'slice', get: () => [op.flag, 0], set: x => { op.flag = Math.round(Math.max(0, Math.min(1.5, x)) * 100) / 100; op.moved = 1; openUI(); lab.changed(); }, visible: () => mode === 'open' && !op.open, text: () => `x = ${fmt(op.flag, 2)}` });
  const probe = P.handle({ label: 'Compare at x', axis: 'x', step: .05, color: 'slice', get: () => [op.probe, 0], set: x => { op.probe = Math.round(Math.max(-1.5, Math.min(1.5, x)) * 100) / 100; openUI(); lab.save(); }, visible: () => mode === 'open' && !!op.open, text: () => `x = ${fmt(op.probe, 2)}` });

  /* names of the curves, in a corner the curves leave free */
  function legend(rows, bottom, right) { const c = P.c, h = P.big ? 28 : 21; P.font(14, '--f-body', 600); const w = Math.max(...rows.map(r => c.measureText(r[0]).width)) + 48, x = right ? P.w - w - 8 : 8, y = bottom ? P.h - 8 - h * rows.length - 8 : 8;
    c.save(); c.globalAlpha = .92; c.fillStyle = P.color('paper'); c.fillRect(x, y, w, h * rows.length + 8); c.restore(); c.textAlign = 'left'; c.textBaseline = 'middle';
    rows.forEach(([t, col, lw, dash], i) => { const Y = y + 4 + h * (i + .5); c.strokeStyle = P.color(col); c.lineWidth = lw; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x + 6, Y); c.lineTo(x + 34, Y); c.stroke(); c.setLineDash([]); c.fillStyle = P.color('ink'); c.fillText(t, x + 41, Y); }); }
  /* a curtain with a slit at x = 0; it opens outward */
  function curtain() { const c = P.c, m = P.X(0), w = 9 + lift * Math.max(m, P.w - m); c.save(); for (const [a, b] of [[-2, m - w], [m + w, P.w + 2]]) { if (b <= a) continue; c.fillStyle = P.color('panel-mid'); c.fillRect(a, 0, b - a, P.h); c.save(); c.beginPath(); c.rect(a, 0, b - a, P.h); c.clip(); c.strokeStyle = P.color('line'); c.lineWidth = 1.5; for (let x = a - (a % 26); x < b; x += 26) { c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 5, P.h * .3, x - 5, P.h * .7, x, P.h); c.stroke(); } c.strokeStyle = P.color('muted'); c.lineWidth = 2; c.strokeRect(a, -4, b - a, P.h + 8); c.restore(); } c.restore();
    if (lift < .05) P.text('sealed', P.x0 + (P.x1 - P.x0) * .8, P.y0 + (P.y1 - P.y0) * .09, { dx: 0, dy: 0, align: 'center', col: 'muted', px: 16 }); }

  P.paint = () => {
    const x0 = P.x0, x1 = P.x1;
    if (mode === 'fit' || mode === 'rival' || mode === 'end') {
      P.grid(); [-PI, PI].forEach((x, i) => { P.line([[x, P.y0], [x, P.y1]], 'line', 1.5, [5, 5]); if (fit.zoom === 1 || mode !== 'rival') P.text(i ? 'π' : '−π', x, P.y1, { dy: 14, dx: i ? -6 : 6, align: i ? 'right' : 'left', col: 'muted' }); });
      P.fn(Math.sin, x0, x1, 'region', 5, [], .85); P.fn(x => evalP(mine(), x), x0, x1, 'focus', 2.5);
      const rows = [['sin x', 'region', 5], [locked() ? 'your copy' : 'your curve', 'focus', 2.5]]; if (mode === 'rival' || mode === 'end') { P.fn(x => evalP(RIVAL, x), x0, x1, 'slice', 2.5, [7, 6]); rows.push(['rival copy', 'slice', 2.5, [7, 6]]); }
      legend(rows, mode !== 'rival' || fit.zoom === 1);
    } else if (mode === 'sealed' || mode === 'open') {
      if (lift) P.grid(); P.fn(sealed, x0, x1, 'region', 5); if (lift < 1) curtain(); if (!lift) P.grid(); if (lift < 1) { P.dot(0, 1, 'region', 5); }
      const c = lab.step.id === 'card' ? null : lab.step.id === 'trials' ? parse(build().t ?? []) : copy();
      if (c && c.every(Number.isFinite)) { P.fn(x => evalP(c, x), x0, x1, 'focus', 2.5); legend([...(lift > .5 ? [['the sealed curve', 'region', 5]] : []), [lab.step.id === 'trials' ? 'your polynomial' : 'your copy', 'focus', 2.5]]); }
      if (mode === 'open' && op.open && lift === 1) { const x = op.probe, a = sealed(x), b = evalP(copy(), x); P.line([[x, 0], [x, Math.max(a, b)]], 'slice', 1.5, [4, 4]); P.dot(x, a, 'region', 5); P.dot(x, b, 'focus', 4); if (op.flag !== x) { P.line([[op.flag, 0], [op.flag, 1.6]], 'slice', 2.5); P.text('your flag', op.flag, 1.6, { dx: 0, dy: -8, align: 'center', col: 'slice' }); } }
    } else if (mode === 'cards') {
      P.grid(); const B = lab.ans('cb')?.s && !cardA().tried.length, A = ['right', 'shown'].includes(lab.ans('ca')?.s), rows = [];
      if (['right', 'shown'].includes(lab.ans('cb')?.s) && B) { P.fn(x => evalP(fromCard(CARD_B), x), x0, x1, 'focus', 2.5); rows.push(['your copy, card B', 'focus', 2.5]); }
      else if (A) { good().slice(0, 4).forEach((g, i) => { P.fn(g.f, x0, x1, i ? 'slice' : 'region', i ? 3 : 5, i ? [[8, 6], [2, 6], [12, 4, 2, 4]][i - 1] : []); rows.push([g.src.length > 24 ? g.src.slice(0, 22) + '…' : g.src, i ? 'slice' : 'region', i ? 3 : 5, i ? [[8, 6], [2, 6], [12, 4, 2, 4]][i - 1] : []]); }); P.fn(x => evalP(fromCard(CARD_A), x), x0, x1, 'focus', 2); rows.push(['your copy, card A', 'focus', 2]); }
      else { P.dot(0, 1, 'region', 6); P.text('Both cards say f(0) = 1', 0, 1, { dx: 12, dy: -14 }); }
      if (rows.length) legend(rows, 0, 0);
    }
  };

  /* ---- controls ---- */
  const out = el('div', { class: 'readout', 'aria-live': 'polite' });
  const saveB = el('button', { class: 'btn primary', onclick: () => { fit.saved = fit.y.slice(); fitUI(); P.draw(); lab.changed(); (editB.hidden ? stage : editB).focus(); } }, 'Save my copy'), editB = el('button', { class: 'btn', onclick: () => { fit.saved = null; fitUI(); P.draw(); lab.changed(); } }, 'Change it');
  function fitUI() { saveB.hidden = locked(); saveB.disabled = !fit.moved; editB.hidden = !locked() || !!lab.ans('closer') || lab.work.reached > 0 && !lab.open; out.innerHTML = `Your curve: y = <b>${poly(mine())}</b>`; }
  const zoom = segmented('Zoom', ZOOMS.map(z => [z, `×${z}`]), z => { fit.zoom = z; if (z >= 100) fit.looked = 1; zoom.set(z); P.setView(zoomed(z), 1400); lab.changed(); }), zoomed = z => Object.fromEntries(Object.entries(WIDE).map(([k, v]) => [k, v / z]));
  const zoomUI = () => { const can = lab.done('factor') || lab.open; zoom.enable(z => z === 1 || can); out.textContent = can ? 'The microscope is centered at (0, 0).' : 'The microscope opens after your prediction.'; };
  const openB = el('button', { class: 'btn primary', onclick: () => { op.open = 1; run = animate(1600, t => { lift = t; P.draw(); }); openUI(); lab.changed(); probe.place(); probe.el.focus({ preventScroll: true }); lab.say('The seal is broken.'); } }, 'Break the seal');
  function openUI() { openB.hidden = !!op.open; openB.disabled = !op.moved; const x = op.probe, a = sealed(x), b = evalP(copy(), x); out.innerHTML = op.open ? `x = <b>${fmt(x, 2)}</b>: curve <b>${fixed(a, 3)}</b>, your copy <b>${fixed(b, 3)}</b>, miss <b>${fmt(Math.abs(a - b), 4)}</b>` : `Your flag: x = <b>${fixed(op.flag, 2)}</b>`; }
  const cardText = d => ['f(0)', 'f′(0)', 'f″(0)', 'f‴(0)', 'f⁽⁴⁾(0)'].map((n, i) => `<span style="white-space:nowrap">${n} = <b>${fmt(d[i])}</b></span>`).join(' &nbsp; ');

  /* ---- the table of repeated derivatives ---- */
  function drawBoard() { const n = lab.data('taps', { n: 0 }).n, cell = (k, t) => { if (t > k) return '<span class="zero">0</span>'; const f = []; for (let j = 0; j < t; j++) f.push(k - j); const p = k - t; return `\\(${f.join('{\\cdot}')}${f.length ? '\\,' : ''}c_${k}${p ? 'x' + (p > 1 ? `^${p}` : '') : ''}\\)`; };
    const nm = ['term', '1st derivative', '2nd', '3rd', '4th', '5th'], small = matchMedia('(max-width:860px)').matches, rows = []; for (let t = 0; t <= n; t++) rows.push(`<tr><td>${small && t === 1 ? '1st' : nm[t]}</td>${[4, 5, 6].map(k => `<td>${cell(k, t)}</td>`).join('')}</tr>`);
    if (lab.done('lower') && lab.done('higher') && n === 5) rows.push('<tr><td>at x = 0</td><td>0</td><td>120\\(\\,c_5\\)</td><td>0</td></tr>');
    board.innerHTML = `<table><caption class="sr">Three terms of a polynomial and their repeated derivatives</caption><tbody>${rows.join('')}</tbody></table>`; typeset(board); }

  const M = {
    fit: () => { controls.replaceChildren(saveB, editB, out); fitUI(); }, rival: () => { controls.replaceChildren(zoom.node, out); zoom.set(fit.zoom); zoomUI(); },
    sealed: s => { controls.replaceChildren(out); out.innerHTML = 'Card: ' + cardText(CARD) + (s.id === 'missing' ? ` &nbsp; <span style="white-space:nowrap">f⁽⁵⁾(0) = <b>32</b></span>` : ''); }, taps: () => { controls.replaceChildren(); drawBoard(); },
    open: () => { controls.replaceChildren(openB, out); lift = op.open ? 1 : 0; openUI(); }, cards: () => { controls.replaceChildren(out); out.innerHTML = `Card A: <b>1, 1, 1, 1, 1</b> &nbsp; Card B: <b>1, −2, 6, −24, 120</b>`; }, end: () => controls.replaceChildren() };
  const VIEW = { fit: () => WIDE, rival: () => zoomed(fit.zoom), end: () => WIDE, sealed: () => SEALED, taps: () => SEALED, open: () => SEALED, cards: () => ({ x0: -2.6, x1: 2.6, y0: -3, y1: 9 }) };
  return {
    enter(s) { run?.stop(); P.anim?.stop(); mode = s.scene; lift = 0; P.equal = ['fit', 'rival', 'end'].includes(mode); P.want = VIEW[mode](); board.hidden = mode !== 'taps'; M[mode](s); P.draw();
      P.describe({ fit: 'The curve y = sin x from −π to π, and your curve through four draggable dots.', rival: 'The curve y = sin x with your copy and a rival copy. The microscope enlarges the graph around (0, 0).', end: 'The curve y = sin x with your copy and the rival copy.', sealed: 'A curtain hides a curve. Only a slit at x = 0 is open. Your polynomial is drawn over the curtain.', taps: 'Repeated derivatives of three terms.', open: 'The sealed curve and your copy.', cards: 'Your copies and the functions you tried.' }[mode]); },
    refresh() { if (mode === 'rival') zoomUI(); if (mode === 'fit') fitUI(); if (mode === 'taps') drawBoard(); P.draw(); } };
}

/* ================= pieces of the panel ================= */
const builder = { done: () => build().trials.length > 0, label: 'My trials (coefficients, then meters)', record: () => build().trials.map((t, i) => `${i + 1}. ${t.t.join(', ')}  gives  ${t.m.map(v => fmt(v, 3)).join(', ')}`).join('\n'),
  mount(node, lab) { const b = build(), a = lab.ans('guess'); if (!b.trials.length && Array.isArray(a?.v)) { b.t = a.v.slice(); b.trials.push({ t: b.t.slice(), m: meters(parse(b.t)) }); } b.t ??= ['0', '0', '0', '0', '0'];
    node.innerHTML = `<div class="tw"><table class="data meters"><thead><tr><th scope="col"></th><th scope="col">You set</th><th scope="col">Meter</th><th scope="col">Card</th></tr></thead><tbody>${CARD.map((c, k) => `<tr><td>c${SUB[k]}</td><td></td><td></td><td>${c}</td></tr>`).join('')}</tbody></table></div>`;
    const rows = [...node.querySelectorAll('tbody tr')], msg = el('div', { class: 'say', 'aria-live': 'polite' }), log = el('div');
    const inp = CARD.map((_, k) => { const i = el('input', { type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': `Coefficient c${SUB[k]}`, value: b.t[k], oninput: () => { b.t[k] = i.value; msg.className = 'say'; msg.textContent = ''; read(); lab.changed(); }, onkeydown: e => e.key === 'Enter' && keep() }); rows[k].cells[1].append(i); return i; });
    function read() { const c = parse(b.t), ok = c.every(Number.isFinite), m = c.map((v, k) => Number.isFinite(v) ? meters(c.map(x => Number.isFinite(x) ? x : 0))[k] : NaN); m.forEach((v, k) => { const hit = Math.abs(v - CARD[k]) <= .011; rows[k].cells[2].innerHTML = fmt(v, 3) + (hit ? ' <span class="ok">✓</span><span class="sr"> matches the card</span>' : ''); });
      if (ok && m.every((v, k) => Math.abs(v - CARD[k]) <= .011)) { if (!b.matched) lab.say('All five meters match the card.'); b.matched = b.t.slice(); } else if (ok && m.some((v, k) => { const d = Math.abs(v - CARD[k]); return d > .011 && d < .1; })) { msg.className = 'say no'; msg.textContent = 'One meter is very close but not on the card. You can type an exact fraction, such as 5/7.'; } return { c, m, ok }; }
    function keep() { const r = read(); if (!r.ok) { msg.className = 'say no'; msg.textContent = 'Fill in all five coefficients. Numbers like 1.25, −3 or 5/7 work.'; return; } const last = b.trials.at(-1); if (last && last.t.every((v, k) => readNumber(v) === r.c[k])) { msg.className = 'say no'; msg.textContent = 'That is the trial you just recorded. Change something first.'; return; } b.trials.push({ t: b.t.slice(), m: r.m }); lab.say('Recorded. Meters read ' + r.m.map(v => fmt(v, 3)).join(', ')); draw(); lab.changed(); }
    function draw() { log.innerHTML = b.trials.length ? table(['Trial', 'Coefficients', 'Meters'], b.trials.slice(-6).map((t, i) => [Math.max(0, b.trials.length - 6) + i + 1, esc(t.t.join(', ')), t.m.map(v => fmt(v, 3)).join(', ')]), 'Recorded trials') : ''; }
    node.append(el('div', { class: 'row', style: 'margin:0 0 12px' }, el('button', { class: 'btn primary', onclick: keep }, 'Record this trial')), msg, log); read(); draw(); return null; } };
const oneChange = () => { const T = build().trials.map(t => parse(t.t)); return T.some((t, i) => i && t.filter((v, k) => v !== T[i - 1][k]).length === 1); };
const allOnes = () => build().trials.some(t => parse(t.t).every(v => v === 1));

const taps = { done: lab => lab.data('taps', { n: 0 }).n === 5, label: 'Differentiating \\(c_5x^5\\) five times', record: lab => lab.w.taps?.n ? 'Factors I brought down: ' + [5, 4, 3, 2, 1].slice(0, lab.w.taps.n).join(', ') : '',
  mount(node, lab) { const d = lab.data('taps', { n: 0 }), q = el('p', { class: 'q' }), inp = el('input', { type: 'text', 'aria-label': 'Factor that comes down', style: 'width:5em', autocomplete: 'off', onkeydown: e => e.key === 'Enter' && go() }), msg = el('div', { class: 'say', 'aria-live': 'polite' }), row = el('div', { class: 'row' }, el('label', { class: 'f' }, 'factor', inp), el('button', { class: 'btn primary', onclick: () => go() }, 'Differentiate'));
    const show = () => { const p = 5 - d.n; row.hidden = p === 0; q.innerHTML = p ? `Derivative ${d.n + 1}: the blue term now has \\(${p > 1 ? `x^${p}` : 'x'}\\). What new factor comes down?` : 'Five derivatives, and the blue term has no x left.'; typeset(q); };
    const go = () => { let v; const p = 5 - d.n; try { v = readNumber(inp.value); } catch { v = NaN; } if (v !== p) { msg.className = 'say no'; msg.textContent = Number.isNaN(v) ? 'Type one number.' : v === p - 1 ? `${v} is the new power. The old power is what comes down.` : v === 5 ? 'The 5 came down on the first derivative. The power has dropped since then.' : v === 0 ? 'The x is still there, so its power still comes down.' : [5, 20, 60, 120][d.n] === v || [5, 20, 60, 120][d.n - 1] === v ? 'That is a whole product. Type only the new factor.' : 'Use the power rule: the derivative of xⁿ is n times xⁿ⁻¹.'; return; }
      d.n++; inp.value = ''; msg.className = 'say'; msg.textContent = ''; show(); lab.changed(); if (d.n < 5) inp.focus({ preventScroll: true }); };
    node.append(q, row, msg); show(); return null; } };

const chooser = { done: () => good().length >= 2, label: 'Functions I tried for card A', record: () => cardA().tried.map(t => `f(x) = ${t.src}: ${t.d ? t.d.map(v => fmt(v, 3)).join(', ') : 'no derivatives read'}${t.ok ? ' (fits)' : ''}`).join('\n'),
  mount(node, lab) { const s = cardA(), msg = el('div', { class: 'say', 'aria-live': 'polite' }), log = el('div'), inp = el('input', { type: 'text', value: s.d, 'aria-label': 'Your function f(x)', style: 'width:13em', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', oninput: () => { s.d = inp.value; lab.save(); }, onkeydown: e => e.key === 'Enter' && go() });
    const say = (c, t) => { msg.className = 'say ' + c; msg.textContent = t; }, draw = () => { log.innerHTML = s.tried.length ? table(['f(x)', 'Derivatives at 0', 'Fits?'], s.tried.slice(-6).map(t => [esc(t.src), t.d ? t.d.map(v => fmt(v, 3)).join(', ') : '–', t.ok ? 'yes' : 'no']), 'Functions tried') : ''; };
    const go = () => { const src = inp.value.trim().replace(/^[^=]*=\s*/, ''); let f; try { f = readFunction(src); f(0); } catch (e) { say('no', e.message + ' Use x, numbers, + − * / ^ ( ), and e, exp, sin, cos, ln, sqrt.'); return; }
      const d = derivativesOf(f), ok = fits(d, CARD_A), before = good().length; if (s.tried.some(t => t.src === src)) { say('no', 'You already tried that one.'); return; } s.tried.push({ src, d, ok }); draw(); lab.changed(); const now = good().length;
      if (!d) say('no', 'The lab cannot read five derivatives at 0 for that one. It may be undefined there or have a corner.'); else if (!ok) { const k = CARD_A.findIndex((v, n) => Math.abs(d[n] - v) >= 1e-3); say('no', `${['f(0)', 'f′(0)', 'f″(0)', 'f‴(0)', 'f⁽⁴⁾(0)'][k]} is ${fmt(d[k], 3)}, and the card says 1.`); } else if (now === before) say('no', 'It fits, but it is the same function as before in a different form.'); else say('yes', now === 1 ? 'It fits the card. Now find a different one that also fits.' : 'It fits too, and it is a different function.'); };
    node.append(el('div', { class: 'row', style: 'margin-top:0' }, el('label', { class: 'f' }, 'f(x) =', inp), el('button', { class: 'btn primary', onclick: go }, 'Read its derivatives')), msg, el('div', { style: 'height:10px' }), log); draw(); return null; } };

const coefFields = c => c.map((v, k) => ({ label: `\\(c_${k}\\)`, answer: v, tol: .0006 }));
const like = (...v) => x => v.every((a, k) => Math.abs(a - x[k]) < .002);
const missTable = () => { const c = mine(), r = [['x = 0.1', miss(Math.sin, c, .1), miss(Math.sin, RIVAL, .1)], ['x = 3', miss(Math.sin, c, 3), miss(Math.sin, RIVAL, 3)], ['worst, −π to π', worst(Math.sin, c, -PI, PI), worst(Math.sin, RIVAL, -PI, PI)]]; return { r, html: table(['Miss', 'Your copy', 'Rival'], r.map(([n, a, b]) => [n, fmt(a, 4), fmt(b, 4)]), 'How far each copy is from sin x') }; };
const quoteGuess = () => { const g = L.ans('guess')?.v; return Array.isArray(g) ? g : null; };

/* ================= the lesson ================= */
const steps = [
  { id: 'fit', role: 'hook', title: 'Make the best copy you can', scene: 'fit', items: [
    { html: `<p>The green curve is \\(y = \\sin x\\). Your blue curve is a cubic polynomial, \\(c_0 + c_1x + c_2x^2 + c_3x^3\\).</p><p>Drag the four dots until your cubic is the best copy of \\(\\sin x\\) you can make between \\(-\\pi\\) and \\(\\pi.\\) You decide what “best” means.</p>` },
    { id: 'saved', todo: 'Save your copy.', done: lab => lab.w.fit?.saved != null, label: 'My copy of sin x', record: () => fitData().saved ? 'y = ' + poly(mine()) : '' },
    { id: 'criteria', text: 'What did you look at to decide it was good enough?' } ] },
  { id: 'rival', role: 'predict', title: 'A rival copy', scene: 'rival', items: [
    { html: `<p>Another team also used a cubic. Theirs is the dashed amber curve.</p><p>Before you zoom in, think about \\(x = 0.1\\), just to the right of the middle.</p>` },
    { id: 'closer', choice: 'At \\(x = 0.1\\), whose copy is closer to \\(\\sin x\\)?', opts: [['mine', 'Mine'], ['rival', 'The rival’s'], ['tie', 'About the same']] },
    { id: 'factor', choice: 'How many times closer?', opts: [['1', 'Less than 2 times'], ['10', 'About 10 times'], ['1000', 'About 1,000 times'], ['big', 'More than 10,000 times']] },
    { todo: 'Put the copies under the microscope, up to ×100.', done: lab => !!lab.w.fit?.looked },
    { mount: node => () => { const { r, html } = missTable(); const h = html + `<p>Closer at 0.1: <b>${versus(r[0][1], r[0][2])}</b>. Closer at 3: <b>${versus(r[1][1], r[1][2])}</b>.</p>`; if (node.dataset.h !== h) { node.dataset.h = h; node.innerHTML = h; } }, done: () => true, label: 'How far each copy misses', record: () => fitData().looked ? missTable().r.map(([n, a, b]) => `${n}: mine ${fmt(a, 4)}, rival ${fmt(b, 4)}`).join('\n') : '' },
    { id: 'best', text: 'Which copy is “best”? Use numbers from the table.', get model() { const { r } = missTable(); return `It depends on the job. At x = 0.1, closer: ${versus(r[0][1], r[0][2])}. From −π to π, the worst miss is ${fmt(r[2][1], 2)} for yours and ${fmt(r[2][2], 2)} for the rival. “Best” has no meaning until you say where the copy will be used.`; } },
    { id: 'where', choice: 'The rival team looked at \\(\\sin x\\) in one place only. Where?', right: 'zero', opts: [['ends', 'At the ends, x = ±π', `At π the rival misses by ${fmt(miss(Math.sin, RIVAL, PI), 2)}.`], ['peak', 'At the peak, x = π/2', `The rival misses the peak by ${fmt(miss(Math.sin, RIVAL, PI / 2), 3)}.`], ['zero', 'At x = 0', 'They used no other point. How they did it is today’s question.'], ['all', 'They checked points all along the curve', 'Then they would have noticed how far off they are at x = 3.']] } ],
    hints: ['Look at ×100. Which two curves can you not tell apart?', 'Where in the table is the rival’s miss tiny, and where is it large?'] },
  { id: 'card', role: 'predict', title: 'The sealed curve', scene: 'sealed', items: [
    { html: `<p>Now you try it their way. Behind the curtain is a curve \\(y = f(x)\\). You may look only at \\(x = 0\\), and all you get is this card.</p>` + table(['', 'at x = 0'], [['f', 1], ['f′', 2], ['f″', 4], ['f‴', 8], ['f⁽⁴⁾', 16]]) + `<p>You will build a copy, \\(c_0 + c_1x + c_2x^2 + c_3x^3 + c_4x^4\\).</p>` },
    { id: 'guess', number: 'Which five coefficients would you try first?', fields: CARD.map((_, k) => ({ label: `\\(c_${k}\\)` })) } ] },
  { id: 'trials', role: 'guide', title: 'What does your polynomial say about itself?', scene: 'sealed', items: [
    { html: () => (quoteGuess() ? '<p>Your first guess is loaded as trial 1.' : '<p>Set five coefficients and record them as trial 1.') + ` Each meter shows a derivative of <b>your</b> polynomial at 0: the top meter is its value, the next its first derivative, and so on.</p>` },
    builder,
    { todo: 'Change <b>one</b> coefficient, leave the rest, and record it.', done: oneChange },
    { id: 'moved', choice: 'When you changed that one coefficient, which meters moved?', right: 'own', opts: [['own', 'Only the meter in its own row', 'Remember this. You will explain it soon.'], ['below', 'Its own meter and the ones below it', 'Compare your last two trials in the table, one meter at a time.'], ['above', 'Its own meter and the ones above it', 'Compare your last two trials in the table, one meter at a time.'], ['all', 'All of them', 'Compare your last two trials in the table. Most of the meter readings are repeated.']] },
    { todo: 'Set <b>every</b> coefficient to 1 and record it.', done: allOnes },
    { todo: 'Now make all five meters match the card.', done: () => !!build().matched, label: 'Coefficients that match the card', record: () => build().matched?.join(', ') ?? '' } ],
    hints: ['In the all-ones trial, each coefficient is 1. What does each meter read?', 'If a coefficient of 1 gives a meter reading of 6, what reading does a coefficient of 2 give?', 'You need a reading of 8 on a meter that reads 6 for each 1. Divide.'] },
  { id: 'missing', role: 'conjecture', title: 'The missing meter', scene: 'sealed', items: [
    { html: '<p>The card has one more line: \\(f^{(5)}(0) = 32\\). You may add a term \\(c_5x^5\\), but the lab has no meter for it.</p>' },
    { id: 'rate', number: 'If you raised \\(c_5\\) by 0.1, how far would the missing meter move?', answer: 12, tol: .01, fb: [[.1, 'That is how far the coefficient moves. In your trials, did a meter move by the same amount as its coefficient?'], [.5, 'Try that rule on meter 4: would raising c₄ by 1 move it by 4? Your all-ones trial says otherwise.'], [2.4, 'That is how far meter 4 would move if you raised c₄.'], [3.2, 'That is a tenth of the card’s value. The question is how the meter responds to c₅.'], [120, 'That is for a whole 1. You raised it by 0.1.'], [2.5, 'Try your rule on meter 4 first. The all-ones trial shows how it responds.']], yes: 'So the meter would read 120 for each 1.', sol: 'The all-ones readings are 1, 1, 2, 6, 24. Each is the one before it times the next whole number, so the next is 24 · 5 = 120. A tenth of that is 12.' },
    { id: 'c5', number: 'So what should \\(c_5\\) be?', answer: 4 / 15, tol: .0006, fb: [[32, 'Then the missing meter would read far more than 32.'], [32 / 5, 'With 6.4, the meter would read 6.4 · 120 = 768.'], [32 / 24, '24 belongs to the row above.'], [32 / 12, '12 is the change for 0.1, not for 1.'], [3.75, 'Upside down. The coefficient times 120 has to give 32.'], [16 / 120, 'The new line of the card says 32.']], yes: '32/120 = 4/15.', sol: 'The coefficient times 120 must equal 32, so \\(c_5 = 32/120 = 4/15\\).' },
    { id: 'rule', text: 'Write your rule for any coefficient \\(c_n\\). What do you divide by, and what do you think that number is counting?' } ],
    hints: ['Look at the trial where you moved one coefficient.', 'When \\(c_4\\) goes up by 1, meter 4 goes up by 24. When \\(c_3\\) goes up by 1, meter 3 goes up by 6. What would do that?', 'Differentiate \\(x^5\\) five times.'] },
  { id: 'taps', role: 'formalize', title: 'Where does that number come from?', scene: 'taps', items: [
    { html: '<p>Follow one term, \\(c_5x^5\\), and the terms on either side of it. The lab does the outside columns.</p>' }, taps,
    { id: 'lower', choice: 'Look at the \\(c_4x^4\\) column. Why does it add nothing to the fifth derivative?', right: 'a', opts: [['a', 'After four derivatives it is a constant, so the fifth is 0', 'The same happens to every lower power.'], ['b', 'Because we plug in x = 0', 'Look at the last row. It is 0 before anything is plugged in.'], ['c', 'Because c₄ is small', 'The column is 0 whatever c₄ is.']] },
    { id: 'higher', choice: 'And the \\(c_6x^6\\) column?', right: 'b', opts: [['a', 'It is also 0 after five derivatives', 'It still has an x in it.'], ['b', 'An x is left over, and at x = 0 that makes it 0', 'Every higher power also has at least one x left.'], ['c', 'It does add something, so our copy is slightly wrong', 'The meter reads the derivative at x = 0. What is 720·c₆·x there?']] },
    { idea: true, html: `<h3>One coefficient, one meter</h3><p><span class="kind der">Derived:</span> let \\(P(x) = c_0 + c_1x + c_2x^2 + \\cdots\\) be a polynomial. In the \\(n\\)th derivative at 0, lower powers are gone and higher powers still carry an \\(x\\). Only one term is left:</p>\\[P^{(n)}(0) = n(n-1)\\cdots 2\\cdot 1\\cdot c_n = n!{}c_n\\]<p>To match \\(f^{(n)}(0)\\), take \\(c_n = \\dfrac{f^{(n)}(0)}{n!}\\).</p>` },
    { id: 'compare', text: 'Compare this with the rule you wrote in the last step. What is the factorial counting?', model: 'Each time you differentiate, the current power comes down as a factor: n, then n − 1, and so on to 1. Dividing by n! cancels those factors.' } ],
    hints: ['The power rule brings the power down in front and lowers it by one.', 'Read each column from top to bottom. When does the x disappear?'] },
  { id: 'open', role: 'explore', title: 'Behind the curtain', scene: 'open', items: [
    { html: () => `<p>Your copy matches the card: <span class="num">y = ${poly(copy())}</span>. It was built from \\(x = 0\\) alone.</p>` },
    { todo: 'Drag the flag to the place where you think your copy is first off by more than 0.1.', done: lab => !!lab.w.open?.moved, label: 'Where I expected my copy to fail', record: lab => lab.w.open?.moved ? `x = ${fmt(lab.w.open.flag, 2)}` : '' },
    { todo: 'Break the seal.', done: lab => !!lab.w.open?.open },
    { html: () => { const [a, b] = holds(sealed, copy(), .1); return `<p>The curve is \\(y = e^{2x}\\). Your copy stays within 0.1 of it from about <span class="num">x = ${fixed(a, 2)}</span> to <span class="num">x = ${fixed(b, 2)}</span>. Your flag was at <span class="num">${fixed(open_().flag, 2)}</span>. Drag the amber dot to compare at other places.</p>`; } },
    { id: 'told', text: 'You were told about one point. Why does the copy also work <b>near</b> that point? Why does it fail farther out?', model: 'The derivatives at 0 say how the curve starts to rise, bend, and change its bend, so the copy leaves 0 in the same way. Higher derivatives were left out, and their terms, such as (4/15)x⁵, grow quickly as x moves away from 0.' } ] },
  { id: 'cards', role: 'stress', title: 'Two more cards, no meters', scene: 'cards', items: [
    { id: 'ca', number: '<p><b>Card A.</b> At 0, the function and its first four derivatives are 1, 1, 1, 1, 1. Find the coefficients.</p>', fields: coefFields(fromCard(CARD_A)), fb: [[like(...CARD_A), 'You tried these before. What did the meters read?'], [like(1, 1, .5, 1 / 3, .25), 'Test it: with c₃ = 1/3, meter 3 would read 6 · 1/3 = 2.'], [like(1, 1, 2, 6, 24), 'You multiplied. With c₄ = 24, meter 4 would read 576.']], sol: 'Divide by 0!, 1!, 2!, 3!, 4!. The coefficients are 1, 1, 1/2, 1/6, 1/24.' },
    { id: 'cb', number: '<p><b>Card B.</b> 1, −2, 6, −24, 120.</p>', fields: coefFields(fromCard(CARD_B)), fb: [[like(...CARD_B), 'Those are the derivatives, not the coefficients.'], [like(1, 2, 3, 4, 5), 'The sizes are right. Check the signs on the card.'], [like(1, -2, 3, -8, 30), 'You divided by n. Meter 3 reads 6 for each 1, not 3.']], yes: 'The derivatives on this card looked wild, but the coefficients are tame.', sol: 'Divide by 1, 1, 2, 6, 24. The coefficients are 1, −2, 3, −4, 5.' },
    { html: '<p>Back to card A. Type a function that fits it. It does not have to be a polynomial. Then find a <b>second</b>, different one.</p>' }, chooser,
    { id: 'only', text: 'Five numbers fixed your polynomial. Did they fix the function? Explain how you made the second one.', model: 'No. Adding a term such as x⁵ changes the function but none of its first four derivatives at 0, so the card cannot tell the two apart.' } ],
    hints: ['Which function is equal to its own derivative?', 'Look at the table of derivatives from step 6. What could you add that leaves the first four derivatives at 0 alone?', 'Your degree-4 copy also fits its own card.'] },
  { id: 'name', role: 'formalize', title: 'Give it its name', scene: 'end', items: [
    { html: lab => { const r = lab.ans('rule')?.v; return (r ? `<p>You wrote:</p><p class="quote">${esc(r)}</p>` : '') + `<p>Use the rule by hand once more.</p>`; } },
    { id: 'sine', number: 'Build the cubic for \\(f(x) = \\sin x\\) from its derivatives at 0.', fields: coefFields(RIVAL), fb: [[like(0, 1, 0, -1), 'The third derivative at 0 is −1. What do you still have to divide by?'], [like(0, 1, 0, 1 / 6), 'Check the sign. The derivatives go cos x, −sin x, −cos x.'], [like(0, 1, 0, -1 / 3), 'Divide by 3!, not by 3.'], [like(1, 0, -.5, 0), 'That is cos x. Start with sin 0.']], yes: 'And \\(x - \\frac{x^3}{6}\\) is the rival copy from step 2.', sol: 'sin 0 = 0, cos 0 = 1, −sin 0 = 0, −cos 0 = −1. Dividing by 0!, 1!, 2!, 3! gives 0, 1, 0, −1/6. This is the rival copy from step 2.' },
    { idea: true, html: `<h3>Taylor polynomials at 0</h3><p>If \\(f\\) has \\(n\\) derivatives at 0, its <b>Taylor polynomial of degree \\(n\\) centered at 0</b> is</p><p>\\(T_n(x) = f(0) + f'(0)x + \\dfrac{f''(0)}{2!}x^2 + \\cdots + \\dfrac{f^{(n)}(0)}{n!}x^n.\\)</p><p>If \\(f\\) has derivatives of every order at 0, keep going. The result is the <b>Taylor series at 0</b>, also called the <b>Maclaurin series</b>: \\(\\displaystyle\\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!}x^n\\).</p>` },
    { id: 'geo', number: `<p>You already know one of these. For \\(|x| < 1\\), \\(\\dfrac{1}{1-x} = 1 + x + x^2 + x^3 + x^4 + \\cdots\\), and this is its Maclaurin series. Every coefficient is 1. So what is the <b>fourth derivative</b> of \\(\\dfrac{1}{1-x}\\) at 0?</p>`, answer: 24, tol: .01, fb: [[1, 'That is the coefficient. The derivative is the coefficient times something.'], [1 / 24, 'Other way around: coefficient = derivative ÷ 4!.'], [4, 'Four derivatives bring down four factors, not one.'], [6, 'That is the third derivative at 0.'], [120, 'That is the fifth derivative at 0.']], yes: 'You saw it as a meter reading in the all-ones trial.', sol: 'The coefficient is f⁽⁴⁾(0)/4! = 1, so f⁽⁴⁾(0) = 4! = 24.' },
    { idea: true, html: `<h3>What we know, and how</h3><p><span class="kind obs">Observed:</span> the copy of \\(e^{2x}\\) was close near 0 and poor farther away.</p><p><span class="kind der">Derived:</span> \\(P^{(n)}(0) = n!{}c_n\\) for every polynomial.</p><p><span class="kind thm">Theorem:</span> if \\(f\\) has \\(n\\) derivatives at 0, exactly one polynomial of degree at most \\(n\\) has the same value and first \\(n\\) derivatives at 0. It is \\(T_n\\).</p><p><b>Not settled yet:</b> how far from 0 you can trust \\(T_n\\), and whether adding terms always helps.</p>` } ],
    hints: ['Write f, f′, f″, f‴ for sin x. Put in x = 0. Then divide.'] },
  { id: 'back', role: 'reflect', title: 'Look back', scene: 'end', items: [
    { html: () => { const g = quoteGuess(); if (!g) return '<p>Think back to the first coefficients you would have tried for the sealed curve.</p>'; const m = meters(parse(g)), ok = m.every((v, k) => Math.abs(v - CARD[k]) <= .011); return `<p>In step 3 you wrote <span class="num">${esc(g.join(', '))}</span> for the card 1, 2, 4, 8, 16. ${ok ? 'Those already matched the card.' : `The meters answered <span class="num">${m.map(v => fmt(v, 3)).join(', ')}</span>.`}</p>`; } },
    { id: 'tell', text: 'What would you tell the person who wrote that? If the guess was already right, explain it to someone who wrote 1, 2, 4, 8, 16.', model: 'A coefficient is not a derivative. Differentiating n times multiplies cₙ by n!, so divide each number on the card by n! first.' },
    { id: 'point', text: 'What can one point tell you about a whole curve, and what can it not?' } ] }
];

createLab({ id: 'one-point', version: 1, title: 'One point', when: 'Lesson 21, Wednesday, February 10', steps, scene });
