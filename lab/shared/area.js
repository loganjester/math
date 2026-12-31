// Pieces shared by the improper integral labs: shaded regions, sliders that cover powers of ten, and typed formulas.
import { el, typeset, esc } from './lab.js';
import { compile, sameRule } from './math.js';

/** Shade between y = f(x) and the x-axis from a to b. Stays inside the graph even where f is huge. */
export function shade(P, f, a, b, col = 'region', alpha = .24) { a = Math.max(a, P.x0); b = Math.min(b, P.x1); if (!(b > a)) return; const c = P.c, n = Math.max(2, Math.ceil(P.X(b) - P.X(a))), cap = y => Math.max(-50, Math.min(P.h + 50, y)); c.save(); c.globalAlpha = alpha; c.fillStyle = P.color(col); c.beginPath(); c.moveTo(P.X(a), P.Y(0)); for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; c.lineTo(P.X(x), cap(P.Y(f(x)))); } c.lineTo(P.X(b), P.Y(0)); c.fill(); c.restore(); }
export const upright = (P, x, t, col = 'slice', left) => { P.line([[x, P.y0], [x, P.y1]], col, 2, [6, 5]); if (t) P.text(t, x, P.y1, { dy: 18, dx: left ? -8 : 8, align: left ? 'right' : 'left', col }); };
/** Color key in a corner. rows: [[text, color, width, dash?]]. right: true, false, or 'axis' to sit just right of the y-axis. */
export function legend(P, rows, right = true) { const c = P.c, h = P.big ? 28 : 21; P.font(14, '--f-body', 600); const w = Math.max(...rows.map(r => c.measureText(r[0]).width)) + 48, x = right === 'axis' ? Math.max(8, P.X(0) + 12) : right ? P.w - w - 8 : 8, y = 34; c.save(); c.globalAlpha = .92; c.fillStyle = P.color('paper'); c.fillRect(x, y, w, h * rows.length + 8); c.restore(); c.textAlign = 'left'; c.textBaseline = 'middle';
  rows.forEach(([t, col, lw, dash], i) => { const Y = y + 4 + h * (i + .5); c.strokeStyle = P.color(col); c.lineWidth = lw; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x + 6, Y); c.lineTo(x + 34, Y); c.stroke(); c.setLineDash([]); c.fillStyle = P.color('ink'); c.fillText(t, x + 41, Y); }); }
/** A slider with a visible name. on(v) while it moves, end(v) when it is let go. */
export function slider(name, { min, max, step, label = name }, on, end = () => {}) { const i = el('input', { type: 'range', min, max, step, 'aria-label': label, oninput: () => on(+i.value), onchange: () => { on(+i.value); end(+i.value); } }); return { node: el('label', { class: 'f', style: 'display:inline-flex;align-items:center;gap:8px;flex:1 1 220px' }, el('span', { html: name }), Object.assign(i, { style: 'flex:1;min-width:110px' })), input: i, set: (v, t) => { i.value = v; if (t) i.setAttribute('aria-valuetext', t); } }; }
/** 10^v, rounded the way it is shown, so that the area on screen belongs to the number on screen. */
export const ten = v => +(10 ** v).toPrecision(2);
/** Two decimals, but a value just short of a whole number never reads as that number. */
export const shy = (v, show) => { const d = Math.abs(v - Math.round(v)); return d === 0 || d >= .005 || v >= 1000 ? show(v) : d >= .0005 ? v.toFixed(3) : '≈ ' + Math.round(v); };
/** Whole powers of ten read as 1,000,000; the rest to a few figures. */
export const big = v => v >= 1e4 ? Math.round(v).toLocaleString('en-US') : String(+v.toPrecision(3));
export const small = v => v >= .001 ? String(+v.toPrecision(3)) : v.toFixed(Math.min(9, 2 - Math.floor(Math.log10(v)))).replace(/0+$/, '');

/** A typed formula in one variable, checked by value. `lead` goes in front of the box. slips: [[formula, feedback]]. at: sample values. */
export function formula({ id, q, name, v, at, answer, slips = [], sol, yes = '', other = '', lead = 'Area = ' }) { const envs = at.map(x => ({ [v]: x })), is = (f, g) => sameRule(f, compile(g, [v]), envs); let L; const st = () => L.data('f-' + id, { v: '', n: 0, ok: 0 });
  return { id, need: 'type a formula, then press “Check”', label: q, done: lab => { L = lab; return !!st().ok; }, record: lab => { L = lab; const s = st(); return s.n || s.ok ? `${s.v}  (${s.shown ? 'answer shown' : s.ok ? s.n > 1 ? `correct after ${s.n} tries` : 'correct on the first try' : 'not solved yet'})` : ''; },
    mount(node, lab) { L = lab; const s = st(), msg = el('div', { class: 'say', 'aria-live': 'polite' }), inp = el('input', { type: 'text', value: s.v, 'aria-label': name, style: 'width:12em;max-width:100%', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', oninput: () => { s.v = inp.value; lab.save(); }, onkeydown: e => e.key === 'Enter' && go() });
      const say = (c, h) => { msg.className = 'say ' + c; msg.innerHTML = h; typeset(msg); }, btn = el('button', { class: 'btn primary', onclick: () => go() }, 'Check'), tell = el('button', { class: 'btn', onclick: () => { s.ok = s.shown = 1; show(); lab.changed(); } }, 'Show me');
      const show = () => { inp.readOnly = !!s.ok; btn.hidden = !!s.ok; tell.hidden = !!s.ok || s.n < 2; if (s.ok) say(s.shown ? '' : 'yes', s.shown ? sol : `<span class="lead">Yes.</span> ${yes}`); };
      const go = () => { if (s.ok) return; let f; try { f = compile(inp.value.replace(/^[^=]*=\s*/, ''), [v]); } catch (e) { s.n++; show(); say('no', `${esc(e.message)} Use ${v}, numbers, + − * / ^, sqrt( ), ln( ) and e^( ).`); lab.save(); return; } s.v = inp.value; s.n++; if (is(f, answer)) s.ok = 1; show(); if (!s.ok) say('no', `<span class="lead">Not yet.</span> ${slips.find(([g]) => is(f, g))?.[1] || other || 'Check your antiderivative by differentiating it. Then subtract its value at the bottom limit from its value at the top.'}`); lab.changed(); };
      node.append(el('div', { class: 'q', html: q }), el('div', { class: 'row' }, el('label', { class: 'f' }, lead, inp), btn, tell), msg); show(); return null; } }; }
