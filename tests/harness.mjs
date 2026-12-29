// Browser test helpers. KATEX_DIR (npm katex@0.16.9 dist folder) stands in for the CDN where it is blocked.
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
export const ROOT = path.resolve(import.meta.dirname, '..'); const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2' };
export async function serve() { const s = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(e ? '' : d); }); }); await new Promise(k => s.listen(0, k)); return { url: `http://localhost:${s.address().port}/`, close: () => s.close() }; }
export async function browser() { return chromium.launch(); }
/** opts: Playwright context options. page.errors collects console errors and exceptions. */
export async function open(b, url, opts = {}) { const ctx = await b.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce', ...opts }); const K = process.env.KATEX_DIR;
  await ctx.route('https://cdn.jsdelivr.net/**', r => { const f = K && path.join(K, new URL(r.request().url()).pathname.split('/dist/')[1]); return f && fs.existsSync(f) ? r.fulfill({ path: f, contentType: T[path.extname(f)] }) : r.abort(); });
  await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.fulfill({ body: '', contentType: 'text/css' }));
  const p = await ctx.newPage(); p.errors = []; p.on('pageerror', e => p.errors.push(String(e))); p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) p.errors.push(m.text()); }); await p.goto(url); await p.waitForSelector('.scroll h2'); return p; }
const vis = p => p.locator('.panel');
export const pick = async (p, key) => { await vis(p).locator(`label[data-k="${key}"]:visible`).last().click(); };
export const click = (p, name) => p.getByRole('button', { name, exact: true }).locator('visible=true').last().click();
export const write = async (p, t = 'Because of the evidence I saw in the graph.') => { await vis(p).locator('textarea:visible:not([readonly])').last().fill(t); await click(p, 'Save'); };
export const next = async p => { const raw = (await p.locator('body').innerText()).match(/.{0,40}\\[([].{0,40}/); if (raw) throw new Error('math shown as raw code: ' + raw[0]); const b = p.locator('.foot .primary'); if (await b.isDisabled()) throw new Error('Next is disabled on: ' + await p.locator('.scroll h2').innerText() + ' :: ' + (await p.locator('.scroll').innerText()).slice(-300)); await b.click(); };
export const title = p => p.locator('.scroll h2').innerText();
export const overflow = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
export const assert = (c, m) => { if (!c) throw new Error(m); };
