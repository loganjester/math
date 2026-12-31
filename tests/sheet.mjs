// The summary sheet: locked until the student has compared, then on My work, printable alone, left out of the copied work; ?sheet=1 shows only the sheet.
import { serve, browser, open, click, overflow, assert } from './harness.mjs'; import fs from 'node:fs';
const s = await serve(), b = await browser(), shots = process.env.SHOTS, LABS = ['endless-region', 'hidden-wall', 'straight-rods', 'level-sand', 'what-it-knows', 'twelve-flags', 'fog-walk', 'lost-solution', 'one-point', 'how-far', 'two-throttles'];
try {
  for (const l of LABS) {
    const p = await open(b, s.url + l + '/'), work = p.locator('#work'); await click(p, 'Go to the ending'); await click(p, 'My work');
    assert(/will appear here/.test(await work.innerText()) && !await p.locator('.sheet').count(), l + ': locked before the student writes');
    await p.evaluate(() => { const L = window.__lab; L.work.a['sum-what'] = { v: 'My own two sentences.', s: 'saved' }; }); await click(p, 'Back to the lab'); await click(p, 'My work'); assert(!await p.locator('.sheet').count(), l + ': locked before comparing');
    await p.evaluate(() => { const L = window.__lab; L.data('ending', { m: {} }).m = { 0: 'wrote', 1: 'left', 2: 'part', 3: 'wrote' }; }); await click(p, 'Back to the lab'); await click(p, 'My work');
    const t = await p.locator('.sheet').innerText(); assert(/In my words/.test(t) && /My own two sentences/.test(t) && /Rules/.test(t) && /Example/.test(t) && /Watch out/.test(t) && !/\\\(|undefined/.test(t), l + ': sheet ' + t.slice(0, 200)); assert(!await p.locator('.sheet .katex-error').count(), l + ': TeX');
    const [d] = await Promise.all([p.waitForEvent('download'), click(p, 'Download as text')]), txt = fs.readFileSync(await d.path(), 'utf8'); assert(/My own two sentences/.test(txt) && !/Watch out/i.test(txt), l + ': the copy holds only student work');
    await p.evaluate(() => document.body.classList.add('only-sheet')); await p.emulateMedia({ media: 'print' }); assert(await p.locator('.sheet').isVisible() && !await p.locator('#work > h2').isVisible() && !await p.locator('#work .entry').first().isVisible(), l + ': prints alone'); if (shots) await p.pdf({ path: `${shots}/sheet-${l}.pdf`, format: 'Letter' }); const pages = (await p.pdf({ format: 'Letter' })).toString('latin1').match(/\/Type\s*\/Page\b/g).length; assert(pages === 1, l + ': fits one page, not ' + pages);
    assert(!p.errors.length, l + p.errors); await p.context().close();
    for (const [w, colorScheme] of [[390, 'dark'], [1100, 'light']]) { const q = await open(b, s.url + l + '/?sheet=1', { viewport: { width: w, height: 1000 }, colorScheme }, '.sheet'); assert(await q.locator('.sheet').isVisible() && !await q.locator('.scroll').isVisible() && !await q.getByRole('button', { name: 'My work' }).isVisible(), l + ': only the sheet'); assert(await overflow(q) <= 0, l + ': sideways scroll'); if (shots) await q.screenshot({ path: `${shots}/sheet-${l}-${w}.png`, fullPage: true }); assert(!q.errors.length, l + q.errors); await q.context().close(); }
  }
  console.log('PASS sheet');
} catch (e) { console.error('FAIL sheet:', e.message); process.exitCode = 1; } finally { await b.close(); s.close(); }
