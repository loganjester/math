import { serve, browser, open, pick, click, write, next, overflow, assert } from './harness.mjs';
const shots = process.env.SHOTS; const s = await serve(), b = await browser(); const p = await open(b, s.url + 'fog-walk/');
let k = 0; const snap = async n => shots && p.screenshot({ path: `${shots}/fog-${String(++k).padStart(2, '0')}-${n}.png` });
const panel = p.locator('.panel');
try {
  const flag = p.getByRole('slider', { name: 'Your flag at x = 2' }); await flag.focus(); for (let i = 0; i < 8; i++) await p.keyboard.press('ArrowDown'); await snap('look');
  await pick(p, 'down'); await click(p, 'Lock in my prediction'); await write(p); await next(p);
  // hand walk by keyboard: follow marks for 2 then 8 steps
  const walk = async n => { await click(p, `${n} steps`); let x = 0, y = 1; const h = 2 / n; for (let i = 0; i < n; i++) { const t = y + h * (x - y); await p.getByRole('slider', { name: 'End of your next step' }).focus(); for (let j = Math.round(Math.abs(t - y) / .02); j > 0; j--) await p.keyboard.press(t > y ? 'ArrowUp' : 'ArrowDown'); y = y + Math.sign(t - y) * Math.round(Math.abs(t - y) / .02) * .02; x += h; await click(p, 'Take the step'); } };
  await walk(2); await snap('hand2'); await walk(8); await snap('hand8'); await write(p); await next(p);
  // the slip passes at h = 1
  const rule = panel.getByLabel('Rule for next y'); await rule.fill('y + q'); await click(p, 'Run it with h = 1'); assert(/Choose when/.test(await panel.innerText()), 'must choose'); await click(p, 'at every stop'); await click(p, 'Run it with h = 1'); assert(/can't read/.test(await panel.innerText()), 'bad rule message');
  await rule.fill('y + m'); await click(p, 'Run it with h = 1'); assert(/Landed at 1\.0000/.test(await p.locator('.readout').innerText()), 'slip at h=1'); await snap('robot');
  await pick(p, 'no'); await click(p, 'Lock in my prediction'); await next(p);
  await click(p, 'Run it with h = ½'); const slopes = async v => { for (let i = 0; i < 3; i++) await panel.getByLabel(`Slope of step ${i + 1}`).fill(String(v[i])); await click(p, 'Check the slopes'); };
  await slopes([-1, 0, 0]); assert(/Check step 1/.test(await panel.innerText()), 'wrong slope caught'); await slopes([-2, 1, 1]); assert(/does not follow/.test(await panel.innerText()), 'slip exposed: ' + await panel.innerText()); await snap('inspect-slip');
  assert(await p.locator('.foot .primary').isDisabled(), 'gate holds'); await rule.fill('y+h*m'); await click(p, 'Run it with h = ½'); await slopes([-1, 0, '1/2']); assert(/follows its mark at every stop/.test(await panel.innerText()), 'good robot'); await snap('inspect-good'); await write(p); await next(p);
  for (const h of ['1', '½', '¼', '⅛', '1/16']) await click(p, h); assert(/1\.2361/.test(await panel.innerText()), 'table'); await panel.getByRole('textbox').last().fill('1.27'); await click(p, 'Lock in my prediction'); await write(p); await snap('smaller'); await pick(p, 'a'); await click(p, 'Check'); await pick(p, 'c'); await click(p, 'Check'); await next(p);
  await snap('foggy'); await pick(p, 'true'); await click(p, 'Lock in my prediction'); await click(p, 'Lift the fog'); await write(p); await snap('lifted'); await pick(p, 'b'); await click(p, 'Check'); await next(p);
  await write(p); const r = p.getByRole('slider', { name: 'Step width h' }); await r.fill('1.5'); await snap('high'); await pick(p, 'c'); await click(p, 'Check'); await pick(p, 'a'); await click(p, 'Check'); await click(p, 'Show me'); await next(p);
  const num = panel.locator('input[type=text]:visible').last(); await num.fill('3'); await click(p, 'Check'); assert(/without multiplying/.test(await panel.innerText()), 'feedback'); await num.fill('2.75'); await click(p, 'Check'); await pick(p, 'low'); await click(p, 'Check'); await snap('name'); await next(p);
  await pick(p, 'half'); await click(p, 'Check'); await write(p); await write(p); await snap('wall'); await next(p); await write(p); await write(p); await snap('back'); await p.locator('.foot .primary').click(); await snap('work');
  const w = await p.locator('#work').innerText(); assert(/y \+ m/.test(w) && /Second|Key|Euler/.test(w), 'work page'); const [d] = await Promise.all([p.waitForEvent('download'), click(p, 'Download as text')]); if (shots) await d.saveAs(`${shots}/fog.txt`);
  assert(!p.errors.length, p.errors.join('\n')); await p.reload(); await p.waitForSelector('.scroll h2'); assert(/Look back/.test(await p.locator('.scroll h2').innerText()), 'resumes');
  for (const theme of ['light', 'dark']) { const q = await open(b, s.url + 'fog-walk/?open=1', { viewport: { width: 390, height: 844 }, colorScheme: theme }); for (let i = 1; i <= 10; i++) { await q.evaluate(n => { location.hash = n; }, i); await q.waitForTimeout(60); assert(await overflow(q) <= 0, `sideways scroll, step ${i}`); if (shots && [1, 7].includes(i)) await q.screenshot({ path: `${shots}/fog-m-${theme}-${i}.png` }); } assert(!q.errors.length, q.errors.join()); }
  console.log('PASS fog-walk');
} catch (e) { await snap('FAIL'); console.error('FAIL', e.message, p.errors); process.exitCode = 1; } finally { await b.close(); s.close(); }
