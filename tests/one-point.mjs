import { serve, browser, open, pick, click, write, next, overflow, assert } from './harness.mjs';
import * as M from '../one-point/math.js';
/* the numbers, in Node */
const near = (a, b, t = 1e-9) => Math.abs(a - b) <= t, same = (a, b, t) => a.length === b.length && a.every((v, i) => near(v, b[i], t));
assert(same(M.meters(M.CARD), [1, 2, 8, 48, 384]) && same(M.meters([1, 1, 1, 1, 1]), [1, 1, 2, 6, 24]) && same(M.meters(M.COPY), M.CARD, 1e-12), 'meters');
assert(same(M.fromCard(M.CARD_B), [1, -2, 3, -4, 5]) && near(M.miss(Math.sin, M.RIVAL, .1), 8.33e-8, 1e-10) && near(M.miss(Math.sin, M.RIVAL, 3), 1.641, 1e-3), 'copies');
const D = s => M.derivativesOf(M.readFunction(s)); assert(M.fits(D('e^x'), M.CARD_A) && M.fits(D('e^x+x^5'), M.CARD_A) && M.fits(D('1/(1+x)^2'), M.CARD_B) && !M.fits(D('1/(1-x)'), M.CARD_A) && D('abs(x)') === null && D('ln(x)') === null, 'reads derivatives');
assert(M.sameFunction(M.readFunction('e^x'), M.readFunction('exp(x)+0')) && !M.sameFunction(M.readFunction('e^x'), M.readFunction('e^x+x^5')), 'same function');

const shots = process.env.SHOTS; const s = await serve(), b = await browser(); const p = await open(b, s.url + 'one-point/');
let k = 0; const snap = async n => shots && p.screenshot({ path: `${shots}/one-${String(++k).padStart(2, '0')}-${n}.png` });
const panel = p.locator('.panel'), text = () => panel.innerText(), has = async (re, m) => assert(re.test(await text()), m + ' :: ' + (await text()).slice(-400));
const box = n => panel.locator('input[type=text]:visible').nth(n), num = async v => { await panel.locator('input[type=text]:visible:not([readonly])').last().fill(v); await click(p, 'Check'); };
const five = async (v, btn) => { const i = panel.locator('input[type=text]:visible:not([readonly])'); const n = await i.count(); for (let j = 0; j < v.length; j++) await i.nth(n - v.length + j).fill(String(v[j])); await click(p, btn); };
const coef = async (j, v) => panel.getByLabel(`Coefficient c${'₀₁₂₃₄'[j]}`).fill(v);
try {
  assert(await p.getByRole('button', { name: 'Save my copy' }).isDisabled(), 'save waits for a drag');
  const drag = async (i, x, y) => { const h = p.getByRole('slider', { name: `Dot ${i}` }); const r = await h.boundingBox(); await h.focus(); for (let j = Math.round(Math.abs(y) / .05); j > 0; j--) await p.keyboard.press(y > 0 ? 'ArrowUp' : 'ArrowDown'); assert(r, 'dot'); };
  await snap('start'); await drag(1, -2.5, -.6); await drag(2, -1, -.85); await drag(3, 1, .85); await drag(4, 2.5, .6); await click(p, 'Save my copy'); await write(p); await snap('fit'); await next(p);
  await pick(p, 'mine'); await click(p, 'Lock in my prediction'); await snap('rival'); assert(await p.getByRole('button', { name: '×100' }).isDisabled(), 'microscope waits'); await pick(p, '10'); await click(p, 'Lock in my prediction');
  await click(p, '×10'); await snap('zoom10'); await click(p, '×100'); await has(/Closer at 0\.1: the rival, about [\d,]+ times closer/, 'who is closer'); await has(/1\.6411/, 'rival at 3'); await has(/Closer at 3: yours/, 'mine at 3'); await snap('zoom100'); await write(p); await click(p, 'Compare with a sample answer'); await has(/It depends on the job/, 'model');
  await pick(p, 'peak'); await click(p, 'Check'); await has(/misses the peak by 0\.075/, 'peak feedback'); await pick(p, 'zero'); await click(p, 'Check'); await next(p);
  await snap('sealed'); await five([1, 2, 4, 8, 16], 'Lock in my prediction'); await next(p);
  await has(/1, 2, 8, 48, 384/, 'first guess is trial 1'); await snap('trial1'); assert(!/n!|factorial/i.test(await text()), 'no spoiler');
  await click(p, 'Record this trial'); await has(/just recorded/, 'repeat'); await coef(3, 'q'); await click(p, 'Record this trial'); await has(/Fill in all five/, 'bad number'); await coef(3, '9'); await click(p, 'Record this trial'); await has(/54/, 'one change');
  await pick(p, 'below'); await click(p, 'Check'); await pick(p, 'own'); await click(p, 'Check'); for (let j = 0; j < 5; j++) await coef(j, '1'); await click(p, 'Record this trial'); await has(/1, 1, 2, 6, 24/, 'all ones'); await snap('ones');
  await coef(1, '2'); await coef(2, '2'); await coef(3, '1.32'); await has(/exact fraction/, 'nudge to a fraction'); await coef(3, '4/3'); await coef(4, '2/3'); await snap('match'); await next(p);
  await num('0.1'); await has(/how far the coefficient moves/, 'fb'); await num('120'); await has(/whole 1/, 'fb'); await num('12'); await num('32'); await num('32/120'); await write(p, 'Divide the card by 120 because five powers come down.'); await snap('missing'); await next(p);
  const tap = async v => { await panel.getByLabel('Factor that comes down').fill(v); await click(p, 'Differentiate'); }; await tap('4'); await has(/new power/, 'tap fb'); await tap('5'); await tap('5'); await has(/first derivative/, 'tap fb 2'); for (const v of '4321') await tap(v); await snap('taps');
  await pick(p, 'b'); await click(p, 'Check'); await pick(p, 'a'); await click(p, 'Check'); await pick(p, 'c'); await click(p, 'Check'); await pick(p, 'b'); await click(p, 'Check'); await write(p); await snap('proof'); await next(p);
  assert(await p.getByRole('button', { name: 'Break the seal' }).isDisabled(), 'flag first'); const flag = p.getByRole('slider', { name: 'Flag' }); await flag.focus(); for (let i = 0; i < 20; i++) await p.keyboard.press('ArrowRight'); await snap('flag'); await click(p, 'Break the seal'); await has(/−0\.87 to x = 0\.78|−0\.87/, 'range'); await write(p); await snap('open'); await next(p);
  await five([1, 1, 1, 1, 1], 'Check'); await has(/tried these before/, 'naive'); await five([1, 1, '1/2', '1/3', '1/4'], 'Check'); await has(/meter 3 would read/, 'divide by n'); await five([1, 1, '1/2', '1/6', '1/24'], 'Check'); await five([1, 2, 3, 4, 5], 'Check'); await has(/signs/, 'signs'); await five([1, -2, 3, -4, 5], 'Check'); await snap('cardB');
  const fn = async v => { await panel.getByLabel('Your function f(x)').fill(v); await click(p, 'Read its derivatives'); }; await fn('1/(1-x)'); await has(/is 2, and the card says 1/, 'misfit'); await fn('sin'); await fn('e^x'); await has(/different one/, 'one fit'); await fn('exp(x)'); await has(/same function/, 'same'); await fn('e^x + x^5'); await has(/different function/, 'two'); await write(p); await snap('cards'); await next(p);
  await five([0, 1, 0, -1], 'Check'); await has(/still have to divide/, 'slip'); await five([0, 1, 0, '-1/6'], 'Check'); await has(/rival copy/, 'rival named'); await num('1'); await num('24'); await snap('name'); await next(p);
  await has(/1, 2, 4, 8, 16/, 'guess recalled'); await write(p); await write(p); await snap('back'); await p.locator('.foot .primary').click(); await snap('work');
  const w = await p.locator('#work').innerText(); assert(/1, 2, 8, 48, 384/.test(w) && /Taylor/.test(w) && !/undefined|NaN/.test(w), 'work page'); const [d] = await Promise.all([p.waitForEvent('download'), click(p, 'Download as text')]); if (shots) await d.saveAs(`${shots}/one.txt`);
  assert(!p.errors.length, p.errors.join('\n')); await p.reload(); await p.waitForSelector('.scroll h2'); assert(/Look back/.test(await p.locator('.scroll h2').innerText()), 'resumes'); await p.evaluate(() => { location.hash = 4; }); await has(/54/, 'trials survive a reload');

  /* a student whose first guess is the right one, and whose cubic is nearly the rival */
  const r = await open(b, s.url + 'one-point/'); await r.evaluate(() => { const l = window.__lab; Object.assign(l.w.fit, { y: [.1, -.83, .83, -.1], saved: [.1, -.83, .83, -.1], moved: 15, looked: 1 }); l.work.a = { guess: { v: ['1', '2', '2', '4/3', '2/3'], s: 'locked' }, closer: { v: 'mine', s: 'locked' }, factor: { v: '1', s: 'locked' }, criteria: { v: 'x', s: 'saved' } }; l.work.reached = 9; l.go(9); });
  assert(/already matched the card/.test(await r.locator('.panel').innerText()), 'right first guess'); await r.evaluate(() => window.__lab.go(1)); assert(/Closer at 3: (yours|about the same|the rival)/.test(await r.locator('.panel').innerText()), 'wording for a near-rival'); assert(!r.errors.length, r.errors.join());

  /* animations finish when motion is allowed */
  const a = await open(b, s.url + 'one-point/?open=1#2', { reducedMotion: 'no-preference' }); await a.waitForTimeout(200); await click(a, '×100'); await a.waitForTimeout(1900); assert(await a.evaluate(() => window.__lab.w.fit.zoom === 100), 'zoom'); assert(!a.errors.length, a.errors.join());
  const pr = await open(b, s.url + 'one-point/?present=1', { viewport: { width: 1600, height: 900 } }); for (const i of [1, 4, 6, 8]) { await pr.evaluate(n => window.__lab.go(n - 1), i); await pr.waitForTimeout(80); if (shots) await pr.screenshot({ path: `${shots}/one-p-${i}.png` }); } assert(!pr.errors.length, pr.errors.join());
  for (const theme of ['light', 'dark']) { const q = await open(b, s.url + 'one-point/?open=1', { viewport: { width: 390, height: 844 }, colorScheme: theme }); await q.evaluate(saved => { const o = JSON.parse(saved); Object.assign(window.__lab.work.a, o.a); for (const x in o.w) window.__lab.w[x] = Object.assign(window.__lab.w[x] || {}, o.w[x]); }, await p.evaluate(() => localStorage.getItem('lab:one-point:v1')));
    for (let i = 1; i <= 10; i++) { await q.evaluate(n => window.__lab.go(n - 1), i); await q.waitForTimeout(60); assert(await overflow(q) <= 0, `sideways scroll, step ${i}`); if (shots) await q.screenshot({ path: `${shots}/one-m-${theme}-${i}.png` }); } assert(!q.errors.length, q.errors.join()); }
  console.log('PASS one-point');
} catch (e) { await snap('FAIL'); console.error('FAIL', e.message, p.errors); process.exitCode = 1; } finally { await b.close(); s.close(); }
