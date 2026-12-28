// The teacher page: every lab has notes, every link and lab address exists, no console errors, no sideways scroll.
import { serve, browser, assert, ROOT } from './harness.mjs'; import fs from 'node:fs'; import path from 'node:path';
import { notes } from '../teacher/notes.js';
const s = await serve(), b = await browser(), KD = process.env.KATEX_DIR, shots = process.env.SHOTS;
try {
  for (const n of notes) assert(fs.existsSync(path.join(ROOT, n.id, 'index.html')), 'no lab for ' + n.id);
  for (const d of fs.readdirSync(ROOT)) if (fs.existsSync(path.join(ROOT, d, 'lab.js'))) { assert(notes.some(n => n.id === d), 'no notes for ' + d); for (const f of ['README.md', 'index.html']) assert(fs.readFileSync(path.join(ROOT, f), 'utf8').includes(d + '/'), `${d} missing from ${f}`); assert(!/teacher\//.test(fs.readFileSync(path.join(ROOT, d, 'lab.js'), 'utf8')), 'student page links to teacher/'); }
  for (const o of [{ viewport: { width: 1366, height: 900 } }, { viewport: { width: 390, height: 844 }, colorScheme: 'dark' }]) {
    const c = await b.newContext(o), p = await c.newPage(), errors = []; p.on('pageerror', e => errors.push(String(e))); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && errors.push(m.text()));
    await c.route('https://cdn.jsdelivr.net/**', r => { const f = KD && path.join(KD, new URL(r.request().url()).pathname.split('/dist/')[1]); return f && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort(); }); await c.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
    for (const u of ['teacher/', '']) { await p.goto(s.url + u); if (u) { await p.waitForSelector('article'); await p.locator('details').first().waitFor(); for (const d of await p.locator('details').all()) await d.evaluate(e => { e.open = true; }); assert(await p.locator('article').count() === notes.length, 'articles'); assert(!await p.locator('.katex-error').count(), 'bad TeX'); }
      assert(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'sideways scroll on /' + u); if (shots) await p.screenshot({ path: `${shots}/${u ? 'teacher' : 'home'}-${o.viewport.width}.png`, fullPage: true });
      for (const h of await p.locator('a[href]').evaluateAll(a => a.map(x => x.href))) if (h.startsWith(s.url)) assert((await fetch(h)).ok, 'broken link ' + h); }
    assert(!errors.length, errors.join()); }
  console.log('PASS teacher');
} catch (e) { console.error('FAIL', e.message); process.exitCode = 1; } finally { await b.close(); s.close(); }
