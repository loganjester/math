// Lets a simulated student play a lab through its screen only, and logs what they read, type and try.
//   node tests/playtest/play.mjs start <session> <lab> <level>     level: slow | typical | fast
//   ... <session> look | shot | click N | type N text | set N value | keys N ArrowRight 5 | tap X Y | drag X1 Y1 X2 Y2
//   ... <session> paper <minutes> <what>     work done on paper or in the head
//   ... <session> note <text>                anything confusing, tedious or good, logged with the step
//   ... <session> report | stop
// Needs PLAY_DIR (an existing folder outside the repo) and whatever the other tests need.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const DIR = process.env.PLAY_DIR; if (!DIR) { console.error('Set PLAY_DIR to an existing folder.'); process.exit(1); }
const F = (s, x) => path.join(DIR, s + x), die = t => { console.error(t); process.exit(1); };
// Assumptions, not measurements: words a minute reading mathematics and typing, seconds per click and per drag.
const RATE = { slow: { read: 90, type: 22, click: 4, drag: 12 }, typical: { read: 130, type: 30, click: 3, drag: 9 }, fast: { read: 170, type: 38, click: 2, drag: 6 } };

/* Runs in the page. Visible text, with every control numbered in place. */
function readPage() {
  let n = 0; document.querySelectorAll('[data-pt]').forEach(e => e.removeAttribute('data-pt'));
  const tag = e => { e.dataset.pt = ++n; return n; }, off = e => e.disabled ? ', disabled' : e.readOnly ? ', locked' : '';
  const walk = e => { if (e.nodeType === 3) return e.data.replace(/\s+/g, ' '); if (e.nodeType !== 1 || !e.checkVisibility() || e.matches('.sr,style,script,.steps')) return '';
    if (e.matches('.katex-display,.katex')) { const a = e.querySelector('annotation'); return ' $' + (a ? a.textContent.trim() : e.textContent) + '$ '; }
    if (e.matches('button')) return ` [${tag(e)}: button "${(e.getAttribute('aria-label') || e.innerText).trim()}"${e.getAttribute('aria-pressed') === 'true' ? ', on' : ''}${off(e)}] `;
    if (e.matches('input[type=radio],input[type=checkbox]')) return `\n[${tag(e)}: option${e.checked ? ', chosen' : ''}${off(e)}] `;
    if (e.matches('input[type=range]')) return ` [${tag(e)}: slider at ${e.value}, from ${e.min} to ${e.max}${off(e)}] `;
    if (e.matches('select')) return ` [${tag(e)}: menu, "${e.selectedOptions[0]?.text}" of ${[...e.options].map(o => o.text).join(' | ')}${off(e)}] `;
    if (e.matches('input,textarea')) return ` [${tag(e)}: box "${e.value}"${off(e)}] `;
    if (e.matches('.handle')) { const r = e.getBoundingClientRect(); return `\n[${tag(e)}: point you can drag, at pixel ${Math.round(r.x + r.width / 2)},${Math.round(r.y + r.height / 2)}] `; }
    if (e.matches('canvas')) { const r = e.getBoundingClientRect(); return `\n(graph, pixels ${Math.round(r.left)},${Math.round(r.top)} to ${Math.round(r.right)},${Math.round(r.bottom)}; use "shot" to see it)\n`; }
    const t = [...e.childNodes].map(walk).join(''), d = getComputedStyle(e).display; if (e.matches('td,th')) return t + ' | '; return /block|flex|grid|table|list/.test(d) && !d.startsWith('inline') ? '\n' + t + '\n' : t; };
  const at = document.body.classList.contains('at-work'), clean = t => t.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim();
  return { work: at, head: clean(walk(document.querySelector('header.bar'))), stage: at ? '' : clean(walk(document.querySelector('.stage'))), panel: clean(walk(document.querySelector(at ? '#work' : '.panel'))), step: at ? 'My work' : document.querySelector('.scroll h2')?.innerText || '' };
}

async function host(session, lab, level) {
  const { serve, browser, open } = await import('../harness.mjs'); const site = await serve(), b = await browser(), p = await open(b, site.url + lab + '/');
  const log = { session, lab, level, events: [] }, seen = {}; let shots = 0; const keep = () => fs.writeFileSync(F(session, '.log.json'), JSON.stringify(log, null, 1));
  const words = t => (t.replace(/\[\d+: [^\]]*\]/g, ' ').match(/\S+/g) || []).length;
  async function look() { const r = await p.evaluate(readPage), had = seen[r.step] ??= new Set(); let fresh = 0; if (!r.work) for (const l of (r.stage + '\n' + r.panel).split('\n')) { const k = l.replace(/\[\d+: [^\]]*\]/g, '').trim(); if (k && !had.has(k)) { had.add(k); fresh += words(k); } }
    return { r, fresh, text: `GRAPH SIDE\n${r.stage}\n\nSTEP SIDE\n${r.panel}\n\nTOP BAR ${r.head}` + (p.errors.length ? `\n\nPAGE ERRORS ${p.errors.join(' / ')}` : '') }; }
  const el = n => { if (!/^\d+$/.test(n)) throw new Error('Give the number of a control from the last look.'); return p.locator(`[data-pt="${n}"]`); };
  async function run([cmd, ...a]) { if (cmd === 'tap' || cmd === 'drag') { a = a.join(' ').split(/[ ,]+/); if (a.length !== (cmd === 'tap' ? 2 : 4) || a.some(v => !v || isNaN(v))) throw new Error('Give pixels: tap X Y, or drag X1 Y1 X2 Y2.'); }
    const before = await look(), say = { cmd, args: a, step: before.r.step }; if (cmd === 'report') return report(log); let note = '';
    if (cmd === 'click') { const e = el(a[0]); say.on = (await e.evaluate(x => x.getAttribute('aria-label') || x.closest('label')?.innerText || x.innerText || '')).slice(0, 80); await e.click({ timeout: 3000 }); }
    else if (cmd === 'type') { await el(a[0]).fill(a.slice(1).join(' '), { timeout: 3000 }); say.chars = a.slice(1).join(' ').length; }
    else if (cmd === 'set') await el(a[0]).evaluate((x, v) => { x.value = v; for (const t of ['input', 'change']) x.dispatchEvent(new Event(t, { bubbles: true })); }, a[1]);
    else if (cmd === 'keys') { await el(a[0]).focus(); for (let i = 0; i < Math.min(200, +a[2] || 1); i++) await p.keyboard.press(a[1]); }
    else if (cmd === 'tap') await p.mouse.click(+a[0], +a[1]);
    else if (cmd === 'drag') { await p.mouse.move(+a[0], +a[1]); await p.mouse.down(); await p.mouse.move(+a[2], +a[3], { steps: 12 }); await p.mouse.up(); }
    else if (cmd === 'shot') { const f = F(session, `-${++shots}.png`); await p.waitForTimeout(150); await p.screenshot({ path: f }); note = 'Picture saved: ' + f; }
    else if (cmd === 'paper') { say.min = +a[0]; if (!(say.min >= 0)) throw new Error('paper <minutes> <what>'); note = 'Logged.'; }
    else if (cmd === 'note') { say.text = a.join(' '); note = 'Logged.'; }
    else if (cmd !== 'look') throw new Error('Unknown command ' + cmd);
    await p.waitForTimeout(120); const now = await look(); say.after = now.r.step; say.words = before.fresh + (now.r.step === before.r.step ? now.fresh : 0); say.next = now.r.step === before.r.step ? 0 : now.fresh; log.events.push(say); keep();
    return note || now.text;
  }
  const s = http.createServer((q, r) => { let d = ''; q.on('data', c => d += c); q.on('end', async () => { const a = JSON.parse(d); let t; try { t = a[0] === 'stop' ? 'Stopped.' : await run(a); } catch (e) { t = 'That did not work: ' + e.message.split('\n')[0]; } r.end(t); if (a[0] === 'stop') { await b.close(); site.close(); s.close(); fs.rmSync(F(session, '.port'), { force: true }); process.exit(0); } }); });
  s.listen(0, '127.0.0.1', () => fs.writeFileSync(F(session, '.port'), String(s.address().port))); keep();
  setTimeout(() => process.exit(0), 3 * 36e5);
}

/** Estimated minutes for each step, from the log and RATE. */
export function report(log) {
  const R = RATE[log.level], S = {}; const at = k => S[k] ??= { read: 0, type: 0, move: 0, paper: 0, checks: 0, hints: 0, shown: 0, skipped: 0 };
  for (const e of log.events) { const s = at(e.step); s.read += (e.words || 0) / R.read; if (e.next) at(e.after).read += e.next / R.read; s.type += (e.chars || 0) / 5 / R.type; s.paper += e.min || 0; s.move += (e.cmd === 'click' ? R.click : ['set', 'keys', 'tap', 'drag'].includes(e.cmd) ? R.drag : 0) / 60;
    if (/^(Draw and )?check/i.test(e.on || '')) s.checks++; if (/hint/i.test(e.on || '')) s.hints++; if (/^Show me$/.test(e.on || '')) s.shown++; if (/Move on anyway/.test(e.on || '')) s.skipped++; }
  const f = x => x.toFixed(1).padStart(6), rows = Object.entries(S).filter(([k]) => k !== 'My work'), tot = s => s.read + s.type + s.move + s.paper;
  return `${log.session}: ${log.lab}, ${log.level}. Estimated minutes, before any class discussion.\n total   read   type   move  paper checks hints shown skipped  step\n` + rows.map(([k, s]) => f(tot(s)) + f(s.read) + ' ' + f(s.type) + ' ' + f(s.move) + ' ' + f(s.paper) + `${s.checks}`.padStart(6) + `${s.hints}`.padStart(6) + `${s.shown}`.padStart(6) + `${s.skipped}`.padStart(6) + '    ' + k).join('\n') + `\n${f(rows.reduce((a, [, s]) => a + tot(s), 0))}  whole lab`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) { const [a, ...rest] = process.argv.slice(2);
  if (a === 'host') await host(...rest);
  else if (a === 'start') { const [s, lab, level = 'typical'] = rest; if (!RATE[level] || !lab) die('start <session> <lab> slow|typical|fast'); if (fs.existsSync(F(s, '.port'))) die('That session is already running.'); const err = fs.openSync(F(s, '.err'), 'w'); spawn(process.execPath, [fileURLToPath(import.meta.url), 'host', s, lab, level], { detached: true, stdio: ['ignore', err, err] }).unref();
    for (let i = 0; i < 150 && !fs.existsSync(F(s, '.port')); i++) await new Promise(r => setTimeout(r, 200)); if (!fs.existsSync(F(s, '.port'))) die('Did not start: ' + fs.readFileSync(F(s, '.err'), 'utf8')); console.log('Ready.'); }
  else if (a === 'summary') for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.log.json')).sort()) console.log(report(JSON.parse(fs.readFileSync(path.join(DIR, f)))) + '\n');
  else { if (!fs.existsSync(F(a, '.port'))) die('No session called ' + a); const r = await fetch('http://127.0.0.1:' + fs.readFileSync(F(a, '.port'), 'utf8'), { method: 'POST', body: JSON.stringify(rest) }); console.log(await r.text()); } }
