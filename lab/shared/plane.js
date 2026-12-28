// A coordinate plane on canvas, with draggable points that are real focusable controls.
import { niceStep, fmt } from './math.js';
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Runs f(t) for t in 0..1; resolves when finished. Jumps to the end under reduced motion. */
export function animate(ms, f) {
  if (reduced() || ms <= 0) { f(1); return { done: Promise.resolve(), stop() {} }; }
  let id, res, over = false; const done = new Promise(r => res = r), t0 = performance.now();
  const stop = () => { if (over) return; over = true; cancelAnimationFrame(id); res(); };
  const tick = now => { if (over) return; const t = Math.min(1, (now - t0) / ms); f(t); if (t < 1) id = requestAnimationFrame(tick); else stop(); };
  id = requestAnimationFrame(tick); return { done, stop };
}
export class Plane {
  /** view: {x0,x1,y0,y1}. equal: same scale on both axes (keep true wherever slope is judged by eye). */
  constructor(host, { view, equal = true, label = 'Graph', xName = 'x', yName = 'y' }) {
    this.host = host; host.classList.add('plane'); this.cv = document.createElement('canvas');
    this.cv.setAttribute('role', 'img'); this.cv.setAttribute('aria-label', label); host.append(this.cv);
    this.c = this.cv.getContext('2d'); Object.assign(this, { equal, xName, yName, want: view, handles: [], paint: () => {} });
    new ResizeObserver(() => this.draw()).observe(host);
    new MutationObserver(() => this.draw()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => this.draw());
    document.fonts?.ready.then(() => this.draw());
  }
  describe(t) { this.cv.setAttribute('aria-label', t); }
  setView(v, ms = 0) { this.anim?.stop(); const a = this.want; if (!ms) { this.want = v; this.draw(); return Promise.resolve(); }
    this.anim = animate(ms, t => { const s = t * t * (3 - 2 * t); this.want = Object.fromEntries(Object.keys(v).map(k => [k, a[k] + (v[k] - a[k]) * s])); this.draw(); }); return this.anim.done; }
  fit() {
    const w = this.host.clientWidth, h = this.host.clientHeight, r = Math.min(window.devicePixelRatio || 1, 3); if (!w || !h) return false;
    if (this.cv.width !== Math.round(w * r) || this.cv.height !== Math.round(h * r)) { this.cv.width = Math.round(w * r); this.cv.height = Math.round(h * r); }
    this.c.setTransform(r, 0, 0, r, 0, 0); this.w = w; this.h = h;
    let { x0, x1, y0, y1 } = this.want;
    if (this.equal) { const s = Math.max((x1 - x0) / w, (y1 - y0) / h), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; x0 = cx - s * w / 2; x1 = cx + s * w / 2; y0 = cy - s * h / 2; y1 = cy + s * h / 2; }
    Object.assign(this, { x0, x1, y0, y1 }); return true;
  }
  X(x) { return (x - this.x0) / (this.x1 - this.x0) * this.w; }
  Y(y) { return (this.y1 - y) / (this.y1 - this.y0) * this.h; }
  inv(px, py) { return [this.x0 + px / this.w * (this.x1 - this.x0), this.y1 - py / this.h * (this.y1 - this.y0)]; }
  color(name) { return css('--' + name) || name; }
  draw() { if (!this.fit()) return; this.big = document.documentElement.classList.contains('present'); const c = this.c; c.clearRect(0, 0, this.w, this.h); this.paint(this); this.handles.forEach(h => h.place()); }
  font(px, fam = '--f-mono', wt = 500) { this.c.font = `${wt} ${this.big ? px * 1.35 : px}px ${css(fam)}`; }
  grid({ axes = true, labels = true } = {}) {
    const c = this.c, sx = niceStep(this.x1 - this.x0, Math.max(5, this.w / 90)), sy = this.equal ? sx : niceStep(this.y1 - this.y0, Math.max(4, this.h / 70));
    c.lineWidth = 1; c.strokeStyle = this.color('grid'); c.beginPath();
    const xs = [], ys = []; for (let i = Math.ceil(this.x0 / sx); i * sx <= this.x1; i++) xs.push(i * sx); for (let i = Math.ceil(this.y0 / sy); i * sy <= this.y1; i++) ys.push(i * sy);
    xs.forEach(x => { c.moveTo(this.X(x), 0); c.lineTo(this.X(x), this.h); }); ys.forEach(y => { c.moveTo(0, this.Y(y)); c.lineTo(this.w, this.Y(y)); }); c.stroke();
    if (axes) { c.strokeStyle = this.color('muted'); c.lineWidth = 1.4; c.beginPath(); c.moveTo(this.X(0), 0); c.lineTo(this.X(0), this.h); c.moveTo(0, this.Y(0)); c.lineTo(this.w, this.Y(0)); c.stroke(); }
    if (labels) { this.font(12); c.fillStyle = this.color('muted'); const cl = (v, a, b) => Math.max(a, Math.min(b, v)), ay = cl(this.Y(0), 0, this.h - 20), ax = cl(this.X(0), 34, this.w);
      c.textBaseline = 'top'; c.textAlign = 'center'; xs.forEach(x => { if (Math.abs(x) > sx / 9 && this.X(x) > 14 && this.X(x) < this.w - 26) c.fillText(fmt(x, 3), this.X(x), ay + 5); });
      c.textAlign = 'right'; c.textBaseline = 'middle'; ys.forEach(y => { if (Math.abs(y) > sy / 9 && this.Y(y) > 24 && this.Y(y) < this.h - 14) c.fillText(fmt(y, 3), ax - 6, this.Y(y)); });
      c.font = `italic 500 ${this.big ? 20 : 15}px Georgia,serif`; c.fillText(this.xName, this.w - 8, ay + 13); c.textAlign = 'left'; c.fillText(this.yName, ax + 8, 13); }
  }
  /** pts: [[x,y],...]; a null entry lifts the pen. */
  line(pts, col = 'region', w = 2.5, dash = [], alpha = 1) { const c = this.c; c.save(); c.globalAlpha = alpha; c.strokeStyle = this.color(col); c.lineWidth = this.big ? w * 1.4 : w; c.setLineDash(dash); c.lineJoin = c.lineCap = 'round'; c.beginPath(); let up = true;
    for (const p of pts) { if (!p || !Number.isFinite(p[1]) || !Number.isFinite(p[0])) { up = true; continue; } const X = Math.max(-1e4, Math.min(1e4, this.X(p[0]))), Y = Math.max(-1e4, Math.min(1e4, this.Y(p[1]))); up ? c.moveTo(X, Y) : c.lineTo(X, Y); up = false; } c.stroke(); c.restore(); }
  fn(f, a = this.x0, b = this.x1, col, w, dash, alpha) { const n = Math.max(2, Math.ceil(Math.abs(this.X(b) - this.X(a)) / 2)), p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; p.push([x, f(x)]); } this.line(p, col, w, dash, alpha); }
  /** Short mark of slope m centred at (x,y), len pixels long. */
  mark(x, y, m, len = 22, col = 'muted', w = 1.6, alpha = 1) { const sx = this.w / (this.x1 - this.x0), sy = this.h / (this.y1 - this.y0), X = this.X(x), Y = this.Y(y); let dx = sx, dy = -m * sy; if (!Number.isFinite(m)) { dx = 0; dy = 1; } const k = len / 2 / Math.hypot(dx, dy), c = this.c;
    c.save(); c.globalAlpha = alpha; c.strokeStyle = this.color(col); c.lineWidth = this.big ? w * 1.4 : w; c.lineCap = 'round'; c.beginPath(); c.moveTo(X - dx * k, Y - dy * k); c.lineTo(X + dx * k, Y + dy * k); c.stroke(); c.restore(); }
  field(f, { col = 'muted', gap = 34, len = 18, alpha = .75, w } = {}) { const s = niceStep(gap * (this.x1 - this.x0) / this.w * 1, 1), sy = this.equal ? s : niceStep(gap * (this.y1 - this.y0) / this.h, 1);
    for (let i = Math.ceil(this.x0 / s); i * s <= this.x1; i++) for (let j = Math.ceil(this.y0 / sy); j * sy <= this.y1; j++) { const m = f(i * s, j * sy); if (!Number.isNaN(m)) this.mark(i * s, j * sy, m, len, col, w, alpha); } }
  dot(x, y, col = 'focus', r = 5, ring = true) { const c = this.c; if (this.big) r *= 1.35; c.beginPath(); c.arc(this.X(x), this.Y(y), r, 0, 7); c.fillStyle = this.color(col); c.fill(); if (ring) { c.lineWidth = 2; c.strokeStyle = this.color('paper'); c.stroke(); } }
  arrow(x, y, dx, dy, col = 'focus', w = 3) { const c = this.c, X = this.X(x), Y = this.Y(y), A = this.X(x + dx), B = this.Y(y + dy), L = Math.hypot(A - X, B - Y); if (L < 1) return; const u = (A - X) / L, v = (B - Y) / L, s = Math.min(this.big ? 16 : 12, L * .6);
    c.strokeStyle = c.fillStyle = this.color(col); c.lineWidth = this.big ? w * 1.4 : w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(X, Y); c.lineTo(A - u * s * .8, B - v * s * .8); c.stroke(); c.beginPath(); c.moveTo(A, B); c.lineTo(A - u * s - v * s * .5, B - v * s + u * s * .5); c.lineTo(A - u * s + v * s * .5, B - v * s - u * s * .5); c.fill(); }
  /** Text beside a point, with a halo so it reads over a grid. Offsets in pixels. */
  text(t, x, y, { col = 'ink', dx = 8, dy = -10, align = 'left', px = 13, wt = 600 } = {}) { const c = this.c; this.font(px, '--f-body', wt); c.textAlign = align; c.textBaseline = 'middle'; const w = c.measureText(t).width, off = align === 'left' ? 0 : align === 'right' ? w : w / 2;
    let X = Math.max(4 + off, Math.min(this.w - 4 - w + off, this.X(x) + dx)), Y = Math.max(10, Math.min(this.h - 10, this.Y(y) + dy)); c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = this.color('paper'); c.strokeText(t, X, Y); c.fillStyle = this.color(col); c.fillText(t, X, Y); }
  /** A draggable point. o: {label, get()->[x,y], set(x,y), text()->spoken value, step, big, axis:'x'|'y'|'both', color, visible(), onEnter} */
  handle(o) {
    const b = document.createElement('div'); b.className = 'handle'; b.tabIndex = 0; b.setAttribute('role', 'slider'); b.setAttribute('aria-label', o.label); b.style.setProperty('--hc', `var(--${o.color || 'focus'})`); this.host.append(b);
    const step = o.step || .1, axis = o.axis || 'both'; let grab = null;
    const h = { el: b, place: () => { const vis = !o.visible || o.visible(); b.hidden = !vis; if (!vis) return; const [x, y] = o.get(); b.style.transform = `translate(${Math.max(0, Math.min(this.w, this.X(x)))}px,${Math.max(0, Math.min(this.h, this.Y(y)))}px)`; b.setAttribute('aria-valuenow', String(+(axis === 'x' ? x : y).toFixed(3))); b.setAttribute('aria-valuetext', o.text ? o.text() : `${fmt(x, 2)}, ${fmt(y, 2)}`); },
      remove: () => { b.remove(); this.handles = this.handles.filter(k => k !== h); } };
    const put = (x, y) => { const [a, c] = o.get(); o.set(axis === 'y' ? a : x, axis === 'x' ? c : y); this.draw(); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.focus({ preventScroll: true }); b.setPointerCapture(e.pointerId); const r = this.cv.getBoundingClientRect(), [x, y] = o.get(); grab = [e.clientX - r.left - this.X(x), e.clientY - r.top - this.Y(y)]; b.classList.add('on'); });
    b.addEventListener('pointermove', e => { if (!grab) return; const r = this.cv.getBoundingClientRect(); put(...this.inv(e.clientX - r.left - grab[0], e.clientY - r.top - grab[1])); });
    const end = () => { grab = null; b.classList.remove('on'); }; b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('keydown', e => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (e.key === 'Enter' && o.onEnter) { e.preventDefault(); o.onEnter(); return; } if (!k) return; e.preventDefault(); const s = e.shiftKey ? step * (o.big || 5) : step, [x, y] = o.get(); put(x + k[0] * s, y + k[1] * s); });
    this.handles.push(h); h.place(); return h;
  }
}
