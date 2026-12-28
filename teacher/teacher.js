import { el, typeset } from '../lab/shared/lab.js';
import { notes } from './notes.js';
const main = document.querySelector('main'), day = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
main.append(el('h1', {}, 'Teacher notes: MTH 590B labs'), el('p', {}, 'No student page links here, but the site is public, so anyone with the address can read it. Keep answer keys for graded work somewhere else.'));
const cal = await fetch('../docs/curriculum.json').then(r => r.json()).then(d => d.lessons).catch(() => []), today = new Date().toLocaleDateString('en-CA');
const nextUp = cal.find(l => l.date >= today)?.number, tools = { 3: ['vector-explorer', 'Vector explorer'], 5: ['polar-area', 'Polar area'], 8: ['improper-integrals', 'Improper integrals lesson'] };
if (cal.length) main.append(el('h2', {}, 'Calendar'), el('div', { class: 'tw' }, el('table', { class: 'data cal' }, el('thead', { html: '<tr><th scope="col">Lesson</th><th scope="col">Date</th><th scope="col">Min.</th><th scope="col">Topic</th><th scope="col">Lab or tool</th></tr>' }), el('tbody', {}, ...cal.map(l => {
  const n = notes.find(n => n.lessons.includes(l.number)), t = tools[l.number]; return el('tr', { class: l.number === nextUp ? 'next' : l.kind === 'instruction' ? '' : 'off' }, el('td', {}, String(l.number)), el('td', {}, day(l.date)), el('td', {}, String(l.durationMinutes)), el('td', {}, l.topicAsPrinted), el('td', {}, n ? el('a', { href: '#' + n.id }, n.title) : t ? el('a', { href: `../${t[0]}/` }, t[1]) : ''));
})))), nextUp ? el('p', {}, 'The next class meeting is highlighted.') : null);
for (const n of notes) {
  const url = new URL(`../${n.id}/`, location.href).href, copy = el('button', { class: 'btn', onclick: async () => { try { await navigator.clipboard.writeText(url); copy.textContent = 'Copied'; } catch { copy.textContent = url; } setTimeout(() => { copy.textContent = 'Copy student link'; }, 2500); } }, 'Copy student link');
  main.append(el('article', { id: n.id }, el('h2', {}, n.title), el('p', { class: 'date' }, n.when), el('p', { html: n.goal }),
    el('div', { class: 'go' }, el('a', { class: 'btn primary', href: `../${n.id}/` }, 'Open as a student'), el('a', { class: 'btn', href: `../${n.id}/?present=1` }, 'Project it'), el('a', { class: 'btn', href: `../${n.id}/?open=1` }, 'Preview all steps'), copy),
    el('h3', {}, 'Plan'), el('div', { class: 'tw' }, el('table', { class: 'data plan' }, el('thead', { html: '<tr><th scope="col">Min.</th><th scope="col">Steps</th><th scope="col">Bring the class together for</th></tr>' }), el('tbody', {}, ...n.plan.map(r => el('tr', {}, ...r.map(c => el('td', { html: c }))))))), n.short ? el('p', { html: `<b>If time is short:</b> ${n.short}` }) : null,
    el('h3', {}, 'What students are likely to think'), el('ul', {}, ...n.think.map(h => el('li', { html: h }))),
    el('h3', {}, 'Questions to ask'), el('ul', {}, ...n.ask.map(h => el('li', { html: h }))),
    el('h3', {}, 'Watch for'), el('ul', {}, ...n.watch.map(h => el('li', { html: h }))),
    el('details', {}, el('summary', {}, 'The mathematics, with answers'), ...n.math.map(h => el('p', { html: h })))));
}
main.append(el('h2', {}, 'Using the labs'), el('ul', { html: `<li><b>Project it</b> uses larger type, shows every question, opens every step, and keeps its data apart from your own student view. Go to a step by adding its number to the address, such as <span class="num">?present=1#7</span>.</li><li><b>Preview all steps</b> opens every step at student size. It also keeps its own data.</li><li>To clear a lab, use Start over on its My work page.</li><li>Student work stays in each student’s browser. You see it only when they download or print My work. It shows first answers, number of tries, hints opened, and steps skipped.</li><li>Writing is saved but not graded. After saving, students see one possible answer to compare with theirs.</li><li>Plans are estimates. Nothing here has been used with a class yet.</li>` }));
addEventListener('load', () => typeset(main)); typeset(main); if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
