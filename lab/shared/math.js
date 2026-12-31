// Pure functions shared by the labs. No DOM, so Node can test them.

/* ---- expressions typed by students: compile('y+h*m', ['x','y','h','m']) -> f({x,y,h,m}) ---- */
const FN = { sqrt: Math.sqrt, cbrt: Math.cbrt, sin: Math.sin, cos: Math.cos, tan: Math.tan, arctan: Math.atan,
  exp: Math.exp, ln: Math.log, log: Math.log, abs: Math.abs };
const factorial = n => { if (!Number.isInteger(n) || n < 0 || n > 170) return NaN; let p = 1; for (let k = 2; k <= n; k++) p *= k; return p; };
const CONST = { pi: Math.PI, e: Math.E };

export function compile(src, vars = []) {
  const s = String(src).trim().toLowerCase().replace(/^[a-z_'′ ]*=\s*/, '').replace(/π/g, 'pi').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/½/g, '(1/2)').replace(/√\s*(\d+\.?\d*(?![\d.]*\s*[a-z(])|[a-z](?![a-z(]))/g, 'sqrt($1)').replace(/√/g, 'sqrt').replace(/\*\*/g, '^')
    .replace(/(^|[-+(=])\s*(\d+)\s+(\d+)\s*\/\s*(\d+)(?![\d.])/g, '$1($2+$3/$4)');   // √3, and mixed numbers such as 4 2/3
  const words = [...Object.keys(FN), ...Object.keys(CONST), ...vars].sort((a, b) => b.length - a.length);
  const tk = [];
  for (let i = 0; i < s.length;) {
    if (/\s/.test(s[i])) { i++; continue; }
    const n = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (n) { tk.push({ k: 'n', v: parseFloat(n[0]) }); i += n[0].length; continue; }
    if ('+-*/^()!'.includes(s[i])) { tk.push({ k: s[i] }); i++; continue; }
    const w = words.find(w => s.startsWith(w, i));
    if (!w) throw new Error(`I can't read “${s[i]}”.`);
    tk.push(FN[w] && !vars.includes(w) ? { k: 'f', v: w } : vars.includes(w) ? { k: 'v', v: w } : { k: 'n', v: CONST[w] });
    i += w.length;
  }
  if (!tk.length) throw new Error('Type something first.');
  let p = 0; const at = k => tk[p] && tk[p].k === k;
  const sum = () => { let a = prod(); while (at('+') || at('-')) { const op = tk[p++].k, l = a, r = prod(); a = op === '+' ? e => l(e) + r(e) : e => l(e) - r(e); } return a; };
  const prod = () => { let a = unary(); for (;;) {
    if (at('*') || at('/')) { const op = tk[p++].k, l = a, r = unary(); a = op === '*' ? e => l(e) * r(e) : e => l(e) / r(e); }
    else if (at('n') || at('v') || at('f') || at('(')) { const l = a, r = power(); a = e => l(e) * r(e); }
    else return a; } };
  const unary = () => { if (at('-')) { p++; const a = unary(); return e => -a(e); } if (at('+')) { p++; return unary(); } return power(); };
  const power = () => { const b = prim(); if (at('^')) { p++; const x = unary(); return e => Math.pow(b(e), x(e)); } return b; };
  const prim = () => { let a = atom(); while (at('!')) { p++; const b = a; a = e => factorial(b(e)); } return a; };
  const atom = () => { const t = tk[p++]; if (!t) throw new Error('That looks unfinished.');
    if (t.k === 'n') return () => t.v;
    if (t.k === 'v') return e => e[t.v];
    if (t.k === 'f') { if (!at('(')) throw new Error(`Put parentheses after ${t.v}.`); const a = prim(); return e => FN[t.v](a(e)); }
    if (t.k === '(') { const a = sum(); if (!at(')')) throw new Error('A parenthesis is missing.'); p++; return a; }
    throw new Error('That looks unfinished.'); };
  const f = sum();
  if (p < tk.length) throw new Error('I got lost partway through.');
  return f;
}
/** A typed number or exact expression such as 2/3 or 1+2e^(-2). Throws with a readable message. */
export function readNumber(src) { const v = compile(src)({}); if (!Number.isFinite(v)) throw new Error('That is not a finite number.'); return v; }
/** True when a typed decimal such as .27 is the answer, rounded. */
export const rounded = (raw, v, answer) => { const d = /^[-−–]?\d*\.(\d{2,})$/.exec(String(raw).trim()); return !!d && Math.abs(v - answer) <= .50001 * 10 ** -d[1].length; };
export const close = (a, b, tol) => Math.abs(a - b) <= (tol ?? Math.max(1e-6, 0.004 * Math.abs(b)));
/** True if f and g (functions of an env object) agree at every sample. */
export const sameRule = (f, g, envs) => envs.every(e => { const a = f(e), b = g(e); return Number.isFinite(a) && Math.abs(a - b) < 1e-7 * (1 + Math.abs(b)); });

/* ---- differential equations y' = f(x,y) ---- */
export function euler(f, x, y, h, n) { const p = [[x, y]]; for (let i = 0; i < n; i++) { y += h * f(x, y); x += h; p.push([x, y]); } return p; }
/** Accurate solution curve through (x0,y0) from x=a to x=b; stops when it leaves |y|<=cap. */
export function solve(f, x0, y0, a, b, { dx = 0.01, cap = 1e3 } = {}) {
  const go = end => { const out = []; let x = x0, y = y0; const n = Math.ceil(Math.abs(end - x0) / dx), h = n ? (end - x0) / n : 0;
    for (let i = 0; i < n; i++) { const k1 = f(x, y), k2 = f(x + h / 2, y + h * k1 / 2), k3 = f(x + h / 2, y + h * k2 / 2), k4 = f(x + h, y + h * k3);
      y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x = x0 + (i + 1) * h; if (!(Math.abs(y) <= cap)) break; out.push([x, y]); } return out; };
  return [...go(a).reverse(), [x0, y0], ...go(b)];
}

/* ---- display ---- */
export function fmt(v, d = 4) {
  if (v == null || Number.isNaN(v)) return '–'; if (!Number.isFinite(v)) return v > 0 ? '∞' : '−∞';
  if (v !== 0 && (Math.abs(v) >= 1e6 || Math.abs(v) < 0.5 * 10 ** -d)) { const [m, e] = v.toExponential(2).split('e'); return `${m.replace('-', '−')}×10${[...String(+e)].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] ?? '⁻').join('')}`; }
  return v.toFixed(d).replace(/\.?0+$/, m => d ? '' : m).replace(/^-0$/, '0').replace('-', '−');
}
export const fixed = (v, d = 4) => (Number.isFinite(v) ? v.toFixed(d) : '–').replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export const deg = (dx, dy) => Math.atan2(dy, dx) * 180 / Math.PI;
export function niceStep(range, target = 6) { const raw = range / target, p = 10 ** Math.floor(Math.log10(raw)); return [1, 2, 5, 10].find(m => raw <= m * p * 1.0001) * p; }
