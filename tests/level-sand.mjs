import { serve, browser, open, pick, click, write, next, overflow, ending, assert } from './harness.mjs';
import * as M from '../level-sand/math.js';
const near = (a, b, d = 1e-3) => assert(Math.abs(a - b) <= d, `${a} should be ${b}`);
{ const int = (f, a, b, n = 2e5) => { let t = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) t += h * f(a + (i + .5) * h); return t; }; for (const h of [0, 1.3, 3, 4.5, 9]) { near(M.over(h), int(x => Math.max(0, M.sand(x) - h), 0, 6), 1e-4); near(M.under(h), int(x => Math.max(0, h - M.sand(x)), 0, 6), 1e-4); } near(M.over(3), M.under(3), 1e-9); near(int(M.jump, 0, 2) / 2, 3, 1e-4); }
async function play() {
  await num('4.5'); await snap('start'); await next(p);
  await slide('Height of the level line', 4.5); await readout(/3\.73.*12\.73/, 'amounts at 4.5'); await slide('Height of the level line', 3); await readout(/6\.93.*6\.93.*match/, 'balance'); await has(/You guessed 4\.5/, 'guess'); await check('tri', 'rect'); await num('54'); await has(/divide by 3/, 'fb'); await num('18'); await check('round', 'much'); await snap('level'); await next(p);
  await write(p); await num('2'); await has(/That is the area/, 'fb'); await num('2/pi'); await snap('sine'); await next(p);
  await guess('pos'); await num('-6'); await has(/use the width/, 'fb'); await num('-1'); await num('3'); await has(/middle/, 'fb'); await num('x = 2√3'); await check('yes', 'no'); await snap('below'); await next(p);
  await check('height', 'slope'); await num('4.5'); await num('6'); await snap('name'); await next(p);
  await check('yes', 'no'); { const f = panel.locator('input[type=text]:visible:not([readonly])'); await f.nth(0).fill('13'); await f.nth(1).fill('10'); await press(); await has(/wrong way around/, 'fb'); await f.nth(0).fill('10'); await f.nth(1).fill('13'); await press(); } await snap('more'); await next(p);
  await ending(p, async q => { await q.boxes('2e-2'); await q.has(/Divide by the width/); await q.boxes('e-1'); await q.spot(); await q.boxes('28', '7'); await q.has(/width is 7/); await q.boxes('20', '7'); }); await snap('end');
}
const shots = process.env.SHOTS, s = await serve(), b = await browser(), ID = 'level-sand', p = await open(b, s.url + ID + '/'), panel = p.locator('.panel');
let k = 0; const snap = async n => shots && p.screenshot({ path: `${shots}/level-sand-${String(++k).padStart(2, '0')}-${n}.png` });
const has = async (re, m) => { const t = await panel.innerText(); assert(re.test(t), m + ' :: ' + t.slice(-500)); }, readout = async (re, m) => { const t = await p.locator('.controls .readout').innerText(); assert(re.test(t), m + ' :: ' + t); };
const slide = (name, v) => p.getByRole('slider', { name, exact: true }).fill(String(v)), press = async () => { await panel.getByRole('button', { name: /^(Check|Lock in my prediction)$/ }).locator('visible=true').last().click(); }, num = async v => { await panel.locator('input[type=text]:visible:not([readonly])').last().fill(v); await press(); }, check = async (...keys) => { for (const x of keys) { await pick(p, x); await press(); } }, guess = check;
try {
  await play();
  await p.locator('.foot .primary').click(); await snap('work'); const w = await p.locator('#work').innerText(); assert(/Summary to keep/.test(w) && !/undefined|NaN|\\\(/.test(w), 'My work :: ' + w);
  assert(!p.errors.length, p.errors.join('\n')); await p.waitForTimeout(250); const saved = await p.evaluate(k => localStorage.getItem(k), `lab:${ID}:v1`), N = await p.evaluate(() => window.__lab.steps.length); assert(await p.evaluate(() => window.__lab.steps.every(s => s.optional || s.items.every(i => i.html != null || !i.id || window.__lab.done(i.id)))), 'everything is done'); await p.reload(); await p.waitForSelector('.scroll h2'); assert(/Try it/.test(await p.locator('.scroll h2').innerText()), 'resumes');
  await Promise.all(['light', 'dark'].map(async theme => { const q = await open(b, s.url + ID + '/?open=1', { viewport: { width: 390, height: 844 }, colorScheme: theme }); await q.evaluate(([k, v]) => localStorage.setItem(k, v), [`lab:${ID}:v1:open`, saved]); await q.evaluate(() => { addEventListener('pagehide', e => e.stopImmediatePropagation(), true); }); await q.goto('about:blank'); await q.goto(s.url + ID + '/?open=1'); await q.waitForSelector('.scroll h2');
    for (let i = 1; i <= N; i++) { await q.evaluate(n => window.__lab.go(n - 1), i); await q.waitForTimeout(60); assert(await overflow(q) <= 0, `sideways scroll, step ${i}`); if (shots) await q.screenshot({ path: `${shots}/level-sand-m-${theme}-${i}.png` }); } assert(!q.errors.length, q.errors.join()); }));
  const pr = await open(b, s.url + ID + '/?present=1', { viewport: { width: 1600, height: 900 } }); for (let i = 1; i <= N; i++) { await pr.evaluate(n => window.__lab.go(n - 1), i); for (let j = 0; j < 9; j++) { const m = pr.getByRole('button', { name: 'Show next part' }); if (await m.isVisible()) await m.click(); } } assert(!pr.errors.length, pr.errors.join());
  console.log('PASS ' + ID);
} catch (e) { await snap('FAIL'); console.error('FAIL', e.message, p.errors); process.exitCode = 1; } finally { await b.close(); s.close(); }
