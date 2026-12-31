import { createLab, el, segmented, table, esc } from '../lab/shared/lab.js';
import { closing, wrote, guessed, mistake } from '../lab/shared/closing.js';
import { Plane, animate } from '../lab/shared/plane.js';
import { compile, euler, solve, fixed, fmt, deg } from '../lab/shared/math.js';
import { f, exact, square, robotWalk, obeys, STEPS } from './math.js';

const HOME = { x0: -.5, x1: 2.7, y0: -1.45, y1: 2.1 }, FAR = { x0: -.6, x1: 6.6, y0: -3, y1: 6.5 };
const name = h => STEPS.find(s => s[0] === h)?.[1] ?? fmt(h, 2);
const GOOD = 'y + h*m', CAREFUL = 6.5;
const careful = (lab, n) => lab.w.hand.walks.some(w => w.n === n && w.miss <= CAREFUL);
const R = lab => lab.data('robot', { rule: '', once: null, runs: [], tested: 0 });
const rule = lab => obeys(R(lab).rule, R(lab).once) ? R(lab).rule : GOOD;      // later steps need a robot that works
const landings = lab => lab.data('landings', []);

/* ================= the graph ================= */
function scene(stage, lab) {
  const host = el('div'), controls = el('div', { class: 'controls' }); stage.append(host, controls);
  const flag = lab.data('flag', { y: 1 }), hand = lab.data('hand', { n: 2, pts: [[0, 1]], aim: 1, walks: [] }), big = lab.data('big', { h: .5, found: null }), last = lab.data('last', { h: .5, seen: [.5] }), look = lab.data('look', { h: .5, lifted: false });
  const P = new Plane(host, { view: HOME, label: 'A foggy plane' }); let mode = '', shown = [], robot = null, run = null, lift = 0;

  P.handle({ label: 'Your flag at x = 2', axis: 'y', step: .05, color: 'slice', get: () => [2, flag.y], set: (x, y) => { flag.moved = true; flag.y = Math.round(Math.max(-1.4, Math.min(2, y)) * 100) / 100; readFlag(); lab.changed(); }, visible: () => mode === 'flag' && !lab.done('guess'), text: () => `height ${fmt(flag.y, 2)}` });
  P.handle({ label: 'Test point: the solution curve through here', step: .25, color: 'slice', get: () => big.probe || [3, 4], set: (x, y) => { big.probe = [Math.max(-.4, Math.min(6.4, x)), Math.max(-2.8, Math.min(6.4, y))]; if (bend() < -.05) big.bent = true; bigUI(); lab.changed(); }, visible: () => mode === 'big' && big.found != null, text: () => bend() < 0 ? 'bends down here' : 'bends up here' });
  const bend = () => { const [x, y] = big.probe || [3, 4]; return 1 - x + y; };                 // y'' = 1 - y' = 1 - x + y
  const stepW = () => 2 / hand.n, here = () => hand.pts.at(-1), finished = () => hand.pts.length > hand.n;
  P.handle({ label: 'End of your next step', axis: 'y', step: .02, get: () => [here()[0] + stepW(), hand.aim], set: (x, y) => { hand.aim = Math.round(y * 1000) / 1000; lab.save(); }, visible: () => mode === 'hand' && !finished(), text: () => `height ${fmt(hand.aim, 2)}`, onEnter: () => take() });

  /* fog with a clearing at (x,y) */
  function fog(points, r = 46) { const c = P.c, o = document.createElement('canvas'); o.width = P.w; o.height = P.h; const k = o.getContext('2d'); k.fillStyle = P.color('panel-mid'); k.fillRect(0, 0, P.w, P.h); k.globalAlpha = .35; k.fillStyle = P.color('paper');
    for (let i = 0; i < 26; i++) { const a = (i * 137.5) % 360, x = (i * 0.618 % 1) * P.w, y = (i * 0.414 % 1) * P.h; k.beginPath(); k.ellipse(x, y, 130 + (i % 5) * 26, 34 + (i % 4) * 9, a / 900, 0, 7); k.fill(); }
    k.globalAlpha = 1; k.globalCompositeOperation = 'destination-out'; for (const [x, y] of points) { const g = k.createRadialGradient(P.X(x), P.Y(y), r * .45, P.X(x), P.Y(y), r * 1.5); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); k.fillStyle = g; k.fillRect(0, 0, P.w, P.h); }
    c.save(); c.globalAlpha = (1 - lift) * (mode === 'lift' ? .985 : .9); c.drawImage(o, 0, 0, P.w, P.h); c.restore(); }
  const goal = () => { P.line([[2, P.y0], [2, P.y1]], 'slice', 1.5, [6, 5]); P.text('x = 2', 2, P.y1, { dy: 16, col: 'slice' }); };
  const trail = (pts, col = 'focus', w = 3) => { P.line(pts, col, w); pts.forEach(([x, y]) => P.dot(x, y, col, pts.length > 20 ? 2.5 : 5)); };

  P.paint = () => {
    const c = P.c; P.grid();
    if (mode === 'flag' || mode === 'hand' || mode === 'robot') {
      const at = mode === 'flag' ? [[0, 1]] : mode === 'hand' ? [here()] : (robot?.pts ?? [[0, 1]]); fog(at, mode === 'robot' ? 34 : 46); goal();
      if (mode === 'flag') { P.mark(0, 1, -1, 54, 'region', 5); P.dot(0, 1, 'ink', 5); P.text('You are here', 0, 1, { dy: -26 }); if (lab.done('guess')) { P.dot(2, flag.y, 'slice', 8); P.text('Your flag', 2, flag.y); } }
      if (mode === 'hand') { shown.forEach(w => P.line(w.pts, 'muted', 2, [4, 4], .8)); const [x, y] = here(); if (!finished()) { P.mark(x, y, f(x, y), 54, 'region', 5); P.line([[x, y], [x + stepW(), hand.aim]], 'focus', 2, [3, 5]); } trail(hand.pts); }
      if (mode === 'robot' && robot) { robot.pts.slice(0, robot.n ?? 99).forEach(([x, y]) => P.mark(x, y, f(x, y), 60, 'region', 5)); trail(robot.pts); robot.pts.length < 6 && robot.pts.forEach(([x, y], i) => P.text(i ? `stop ${i}` : 'start', x, y, { dy: 20, dx: 6, px: 12 })); }
      else if (mode === 'robot') { P.mark(0, 1, -1, 54, 'region', 5); P.dot(0, 1, 'ink'); }
    } else if (mode === 'lift' || mode === 'big') {
      P.field(f, { alpha: .55 }); const h = mode === 'lift' ? look.h : big.h, w = euler(f, 0, 1, h, Math.floor((mode === 'lift' ? 2 : 6) / h + 1e-9));
      if (mode === 'big' || look.lifted) { w.slice(1, mode === 'lift' ? -1 : undefined).slice(0, 16).forEach(([x, y]) => P.line(solve(f, x, y, P.x0, P.x1, { cap: 60 }), 'slice', 1.6, [], .75)); P.line(solve(f, 0, 1, P.x0, P.x1), 'region', 4); if (mode === 'big' && big.found != null) { const q = big.probe || [3, 4]; P.line(solve(f, ...q, P.x0, P.x1, { cap: 60 }), 'slice', 4); if (lab.done('whathappened')) { P.line([[P.x0, P.x0 - 1], [P.x1, P.x1 - 1]], 'ink', 1.8, [7, 6]); P.text('y = x − 1', 1, 0, { dx: 12, dy: 14 }); } } P.text('true curve', mode === 'lift' ? 2.3 : 5.4, exact(mode === 'lift' ? 2.3 : 5.4), { dy: -18, col: 'region', align: 'right' }); }
      if (mode === 'lift') goal(); trail(w); if (mode === 'lift' && !look.lifted) fog(w, 34); else if (mode === 'lift' && lift < 1) fog(w, 34);
    } else if (mode === 'wall') {
      if (lab.done('believe')) P.line(solve(square, 0, 1, 0, .995, { dx: .002, cap: 500 }), 'region', 4); [.5, .1, .01].forEach(h => h === last.h && trail(euler(square, 0, 1, h, Math.round(1 / h)), 'focus'));
      if (lab.done('believe')) { P.line([[1, P.y0], [1, P.y1]], 'slice', 1.5, [6, 5]); P.text('x = 1', 1, P.y1, { dy: 16, col: 'slice' }); }
    } else if (mode === 'end') { P.field(f, { alpha: .55 }); P.line(solve(f, 0, 1, P.x0, P.x1), 'region', 4); trail(euler(f, 0, 1, .25, 8)); P.dot(2, flag.y, 'slice', 8); P.text('Your flag', 2, flag.y); }
  };

  /* ---- controls ---- */
  const out = el('div', { class: 'readout', 'aria-live': 'polite' }), readFlag = () => { out.innerHTML = `Your flag: height <b>${fixed(flag.y, 2)}</b>`; };
  const takeB = el('button', { class: 'btn primary', onclick: () => take() }, 'Take the step'), againB = el('button', { class: 'btn', onclick: () => { startHand(hand.n); takeB.focus(); } }, 'Walk again'), showB = el('button', { class: 'btn', onclick: () => { const pts = euler(f, 0, 1, stepW(), hand.n); hand.pts = pts; hand.walks.push({ n: hand.n, end: pts.at(-1)[1], miss: 0, pts, auto: true }); out.innerHTML = `A careful walk lands at <b>${fixed(pts.at(-1)[1], 2)}</b>.`; handUI(true); P.draw(); lab.changed(); } }, 'Show me a careful walk');
  const handN = segmented('Number of steps', [[2, '2 steps'], [8, '8 steps']], n => startHand(n));
  function startHand(n) { hand.n = n; hand.pts = [[0, 1]]; hand.aim = 1; shown = hand.walks.filter(w => w.pts).slice(-3); handUI(); P.draw(); lab.save(); }
  const missOf = pts => { let s = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; s += Math.abs(deg(c - a, d - b) - deg(1, f(a, b))); } return s / (pts.length - 1); };
  function take() { if (finished()) return; const [x, y] = here(), nx = hand.pts.length * stepW(), miss = Math.abs(deg(nx - x, hand.aim - y) - deg(1, f(x, y))); hand.pts.push([nx, hand.aim]);
    let t = `That step was <b>${fixed(miss, 0)}°</b> away from the green mark.`; if (finished()) { hand.walks.push({ n: hand.n, end: hand.aim, miss: missOf(hand.pts), pts: hand.pts.slice() }); t += ` You landed at <b>${fixed(hand.aim, 2)}</b>.`; } if (finished() && hand.walks.at(-1).miss > CAREFUL) t += ` Your steps were <b>${fixed(hand.walks.at(-1).miss, 0)}°</b> off on average. Walk again, closer to the marks.`; out.innerHTML = t; handUI(true); P.draw(); lab.changed(); if (finished()) againB.focus(); else { const [a, b] = here(); lab.say(`You are at ${fmt(a, 2)}, ${fmt(b, 2)}. The slope here is ${fmt(f(a, b), 2)}.`); } }
  function handUI(keep) { handN.set(hand.n); takeB.hidden = finished(); againB.hidden = !finished(); showB.hidden = !finished() || hand.walks.some(w => w.n === hand.n && w.miss <= CAREFUL) || hand.walks.filter(w => w.n === hand.n).length < 2; if (!keep) out.textContent = 'Line up the blue dot with the green mark, then take the step.'; }

  const hs = segmented('Step width h', STEPS, h => { runRobot(rule(lab), false, h, h >= .125 ? 900 : 1100); if (!landings(lab).some(r => r.h === h)) { landings(lab).push({ h, y: robotWalk(rule(lab), false, h, 2 / h).pts.at(-1)[1] }); landings(lab).sort((a, b) => b.h - a.h); } hs.set(h); lab.changed(); });
  function runRobot(text, once, h, ms = 900) { run?.stop(); if (text == null) { robot = null; out.textContent = 'The robot is waiting for a rule it can read.'; P.draw(); return; } const n = Math.round(2 / h), w = robotWalk(text, once, h, n); run = animate(ms, t => { const k = t * n, i = Math.floor(k), p = w.pts.slice(0, i + 1); if (i < n) p.push([w.pts[i][0] + (k - i) * h, w.pts[i][1] + (k - i) * (w.pts[i + 1][1] - w.pts[i][1])]); robot = { pts: p, n: i + 1 }; P.draw(); }); const end = w.pts.at(-1)[1]; out.innerHTML = `h = <b>${name(h)}</b>, ${n} steps. Landed at <b>${fixed(end)}</b>.`; return w; }
  scene.runRobot = runRobot;

  const liftB = el('button', { class: 'btn primary', onclick: () => { look.lifted = true; liftB.hidden = true; liftUI(); lab.say('The fog has lifted.'); lookH.node.querySelector('button').focus(); animate(1400, t => { lift = t; P.draw(); }); lab.changed(); } }, 'Lift the fog');
  const lookH = segmented('Step width h', STEPS.slice(0, 4), h => { look.h = h; lookH.set(h); lab.save(); liftUI(); P.draw(); });
  const liftUI = () => { liftB.hidden = look.lifted; liftB.disabled = !(lab.open || lab.done('whose')); const y = euler(f, 0, 1, look.h, 2 / look.h).at(-1)[1]; out.innerHTML = look.lifted ? `Robot <b>${fixed(y)}</b>, true curve <b>${fixed(exact(2))}</b>` : liftB.disabled ? 'Lock in your prediction first.' : 'You can see slopes only near the robot’s stops.'; };
  const bigIn = el('input', { type: 'range', min: .1, max: 3, step: .05, 'aria-label': 'Step width h', oninput: () => { big.h = +bigIn.value; bigUI(); P.draw(); lab.changed(); } });
  function bigUI() { bigIn.value = big.h; const w = euler(f, 0, 1, big.h, Math.floor(6 / big.h + 1e-9)), up = w.find(([x, y], i) => i && y > exact(x) + 1e-6); if (up && !big.found) { big.found = big.h; lab.say('Too high found'); }
    out.innerHTML = `h = <b>${fixed(big.h, 2)}</b>. ` + (up ? `Too high at x = ${fmt(up[0], 2)}: robot <b>${fixed(up[1], 2)}</b>, true curve <b>${fixed(exact(up[0]), 2)}</b>.` : 'Every stop is on or below the true curve.') + (big.found != null ? ` The curve through your amber point bends <b>${bend() < 0 ? 'down' : 'up'}</b> there.` : ''); }
  const lastH = segmented('Step width h', [[.5, '0.5'], [.1, '0.1'], [.01, '0.01']], h => { last.h = h; if (!last.seen.includes(h)) last.seen.push(h); lastH.set(h); lastUI(); P.draw(); lab.changed(); });
  const lastUI = () => { const w = euler(square, 0, 1, last.h, Math.round(1 / last.h)); out.innerHTML = `At x = 0.5 the robot says <b>${fixed(w[w.length - 1 >> 1][1], 3)}</b>. At x = 1 it says <b>${fixed(w.at(-1)[1], 3)}</b>.`; };

  const M = { flag: () => { controls.replaceChildren(out); readFlag(); }, hand: () => { controls.replaceChildren(handN.node, takeB, againB, showB, out); shown = hand.walks.slice(-3); handUI(); },
    robot: s => { controls.replaceChildren(out); robot = null; out.textContent = 'The robot is waiting for a rule.'; if (s.id === 'smaller') { controls.prepend(hs.node); hs.set(null); out.textContent = 'Pick a step width h.'; } const q = R(lab); if (s.id === 'inspect' && q.inspected) runRobot(q.rule, q.once, .5, 0); if (s.id === 'robot' && q.tested) runRobot(q.rule, q.once, 1, 0); if (s.id === 'smaller' && landings(lab).length) { const h = landings(lab).at(-1).h; hs.set(h); runRobot(rule(lab), false, h, 0); } },
    lift: () => { controls.replaceChildren(liftB, lookH.node, out); lift = look.lifted ? 1 : 0; lookH.set(look.h); liftUI(); }, big: () => { controls.replaceChildren(el('label', { class: 'f' }, 'Step width h', bigIn), out); bigUI(); }, wall: () => { controls.replaceChildren(lastH.node, out); lastH.set(last.h); lastUI(); }, end: () => controls.replaceChildren() };
  return { enter(s) { run?.stop(); mode = s.scene; P.equal = mode !== 'wall'; P.want = mode === 'big' ? FAR : mode === 'wall' ? { x0: -.08, x1: 1.2, y0: -2, y1: 32 } : HOME; M[mode](s); P.draw(); P.describe({ flag: 'Fog covers the plane. You stand at (0, 1), where the slope mark points down at slope −1.', hand: 'Fog, with a clearing where you stand and a slope mark there.', robot: 'Fog, with the robot’s path and the slope mark at each stop.', lift: 'The robot’s path with the slope field. A different solution curve passes through each stop.', big: 'The robot’s path from x = 0 to 6 with the slope field and the true curve.', wall: 'The robot’s path for y′ = y², at the chosen step width.', end: 'The slope field, the true curve, a robot path and your flag.' }[mode]); }, refresh() { if (mode === 'lift' && !look.lifted) liftUI(); P.draw(); } };
}

/* ================= pieces of the panel ================= */
function robotForm(h, tag) { return { id: 'form-' + tag, need: 'type a rule, choose when the robot reads the slope, and run it',
  mount(node, lab) { const r = R(lab), inp = el('input', { type: 'text', value: r.rule, placeholder: '?', 'aria-label': 'Rule for next y', style: 'width:11em', autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', onkeydown: e => e.key === 'Enter' && go() });
    const once = segmented('When the robot reads the slope', [[true, 'once, at the start'], [false, 'at every stop']], v => { r.once = v; once.set(v); lab.save(); }); once.set(r.once);
    const msg = el('div', { class: 'say', 'aria-live': 'polite' });
    const go = () => { if (r.once == null) { msg.className = 'say no'; msg.textContent = 'Choose when the robot reads the slope.'; return; } try { compile(inp.value, ['x', 'y', 'm', 'h']); } catch (e) { msg.className = 'say no'; msg.textContent = e.message + ' Use only x, y, m, h, numbers and + − * / ( ).'; scene.runRobot(null); return; } r.rule = inp.value.trim(); msg.className = 'say'; msg.textContent = '';
      const w = scene.runRobot(r.rule, r.once, h), end = w.pts.at(-1)[1]; r.runs.push({ rule: r.rule, once: r.once, h, end }); r[tag] = (r[tag] || 0) + 1; if (tag === 'inspected') r.marks = {}; lab.changed(); };
    node.append(el('div', { class: 'row' }, el('label', { class: 'f' }, 'next y =', inp)), el('div', { class: 'row' }, el('span', { style: 'font-weight:500' }, 'When does it read the slope m?'), once.node), el('div', { class: 'row' }, el('button', { class: 'btn primary', onclick: go }, `Run it with h = ${name(h)}`)), msg); return null; },
  done: lab => !!R(lab)[tag], label: `Robot rule, h = ${name(h)}`, record: lab => R(lab).runs.filter(q => q.h === h).map(q => `next y = ${q.rule}, slope read ${q.once ? 'once' : 'at every stop'}: landed at ${fixed(q.end)}`).join('\n') }; }

const inspect = { id: 'inspect', need: 'fill in the slopes and press “Check the slopes”', done: lab => { const r = R(lab); return !!r.marks?.ok; }, label: 'Slopes of the robot’s first three steps, h = ½',
  record: lab => R(lab).marks?.v ? R(lab).marks.v.join(', ') : '',
  mount(node, lab) { let key; return () => { const r = R(lab); const k = r.rule + r.once + (r.inspected || 0); if (!r.inspected || k === key) return; key = k; const w = robotWalk(r.rule, r.once, .5, 4), S = [0, 1, 2].map(i => (w.pts[i + 1][1] - w.pts[i][1]) / .5);
    const inp = S.map((s, i) => el('input', { type: 'text', 'aria-label': `Slope of step ${i + 1}`, autocomplete: 'off', value: r.marks?.v?.[i] ?? '' })), msg = el('div', { class: 'say', 'aria-live': 'polite' });
    node.innerHTML = `<p>For each step, work out the slope the robot really walked: rise over run.</p>` + table(['From', 'To', 'Mark there', 'Slope walked'], S.map((s, i) => [`(${fmt(w.pts[i][0], 2)}, ${fmt(w.pts[i][1], 3)})`, `(${fmt(w.pts[i + 1][0], 2)}, ${fmt(w.pts[i + 1][1], 3)})`, fmt(w.ms[i], 3), '<span></span>']));
    node.querySelectorAll('td span').forEach((sp, i) => sp.replaceWith(inp[i]));
    const show = () => { if (!r.marks?.ok) return; const good = S.every((s, i) => Math.abs(s - w.ms[i]) < 1e-9); const all = obeys(r.rule, r.once), q = robotWalk(r.rule, r.once, .25, 1), s4 = (q.pts[1][1] - 1) / .25; msg.className = 'say ' + (all ? 'yes' : 'no'); msg.innerHTML = all ? 'Every slope matches its mark.' : !good ? 'So this robot does not follow its marks. Change the rule above and run it again.' : Math.abs(s4 + 1) > 1e-9 ? `It matches at h = ½. But with h = ¼, your rule’s first step has slope ${fmt(s4, 2)}, and the mark says −1. Find a rule that works for any width.` : 'It matches here, but it would leave its marks at other stops or widths. Find a rule that works anywhere.'; };
    node.append(el('button', { class: 'btn primary', onclick: () => { let v; try { v = inp.map(x => compile(x.value)({})); } catch { msg.className = 'say no'; msg.textContent = 'Fill in all three slopes.'; return; } const bad = v.findIndex((x, i) => Math.abs(x - S[i]) > .011); if (bad >= 0) { msg.className = 'say no'; msg.textContent = `Check step ${bad + 1}: change in y divided by change in x. The run is 0.5.`; return; } r.marks = { ok: true, v: inp.map(x => x.value) }; show(); lab.changed(); } }, 'Check the slopes'), msg); show(); }; } };

const landTable = lab => { const L = landings(lab); return table(['h', 'Landed at', 'Moved by'], L.map((r, i) => [name(r.h), fixed(r.y), i && L[i - 1].h === 2 * r.h ? fixed(r.y - L[i - 1].y) : '–'])); };

/* ================= the lesson ================= */
const steps = [
  { id: 'look', role: 'hook', title: 'Where will you end up?', scene: 'flag', items: [
    { html: `<p>You are standing in fog at \\((0, 1)\\). All you can see is the slope of the ground under your feet.</p><p>The ground obeys one rule: at any point, the slope is \\(x - y\\). You will walk to the line \\(x = 2\\), always following the slope.</p>` },
    { todo: 'Drag the flag to the height where you think you will arrive.', done: lab => !!lab.w.flag.moved },
    { id: 'guess', choice: 'What will the walk look like?', opts: [['down', 'Downhill the whole way'], ['turn', 'Downhill, then uphill'], ['flat', 'Downhill, then level'], ['up', 'Uphill the whole way']] } ] },
  { id: 'hand', role: 'explore', title: 'Walk it yourself', scene: 'hand', items: [
    { html: `<p>The green mark shows the slope where you stand, and nowhere else. Drag the blue dot so that your step lines up with the green mark. Then press <b>Take the step</b>.</p><p>Walk twice: once in 2 long steps, once in 8 short ones. If you have a partner, share one screen and take turns.</p>` },
    { todo: 'Walk to \\(x = 2\\) in 2 steps, following the marks. The angle between your steps and the marks should average 6° or less.', done: lab => careful(lab, 2), label: 'My walk in 2 steps', record: lab => walkText(lab, 2) },
    { todo: 'Do the same in 8 steps.', done: lab => careful(lab, 8), label: 'My walk in 8 steps', record: lab => walkText(lab, 8) },
    { html: lab => { const b = n => lab.w.hand.walks.filter(w => w.n === n).sort((a, c) => a.miss - c.miss)[0], a = b(2), c = b(8); if (!a || !c) return ''; return table(['Steps', 'Landed at', 'Average angle off'], [a, c].map(w => [w.n, fixed(w.end, 2), fixed(w.miss, 0) + '°'])); } },
    { id: 'differ', text: 'Suppose you follow the marks perfectly on both walks. The 2-step walk and the 8-step walk still land at different heights. Why?', model: 'A mark tells the truth only at the spot where you stand. On a long step you keep using a slope that has gone out of date. Eight steps update it more often.' } ],
    hints: [['differ', 'Look at the 2-step walk. How far do you travel before you check the slope again?'], ['differ', 'Is the slope at the middle of a long step the same as the slope where the step began?']] },
  { id: 'robot', role: 'conjecture', title: 'Build a robot that needs no eyes', scene: 'robot', items: [
    { html: `<p>The robot takes steps of width \\(h\\). At a stop it knows four numbers:</p>` + table(['Symbol', 'Meaning', 'At the start'], [['x, y', 'where it stands', '0, 1'], ['m', 'the slope it reads', '−1'], ['h', 'the width of its step', '1 for this first run']]) + `<p>Write a rule for its next height, using any of these letters. The robot does exactly what you type.</p>` },
    robotForm(1, 'tested'),
    { html: '<p>One run cannot show whether your rule is right. In the next step you will test it.</p>' } ],
    hints: [['form-tested', 'What did your hand do? You used your height and the mark. What else decides how far up or down you go?'], ['form-tested', 'A slope of 3 means 3 up for every 1 across. How far up is that if you go only half a unit across?'], ['form-tested', 'From (0, 1) with slope −1 and a step 0.5 wide, the height changes by −0.5. Write that with letters.']] },
  { id: 'inspect', role: 'guide', title: 'Inspect the robot', scene: 'robot', items: [
    { html: '<p>Now give the robot shorter steps. Run it. Then compare the slope of each step with the green mark where that step begins.</p>' }, robotForm(.5, 'inspected'), inspect,
    { id: 'obeys', todo: 'The robot follows its mark at every stop.', done: lab => !!R(lab).marks?.ok && obeys(R(lab).rule, R(lab).once) } ],
    hints: [['obeys', 'If a slope you worked out is twice the mark, what does the rule leave out? Your rule should work for any h.'], ['obeys', 'If the first step is right and a later one is wrong, when is the robot reading the slope?'], ['obeys', 'Change in height = slope × width of step. Your rule adds that change to y.']] },
  { id: 'smaller', role: 'guide', title: 'Nobody has told you the true height', scene: 'robot', items: [
    { html: lab => obeys(R(lab).rule, R(lab).once) ? `<p>Your robot follows its marks. Run it with smaller and smaller steps.</p>` : `<p>For the rest of the lab you will use another team’s robot, which follows its marks: <span class="num">next y = y + h·m</span>. Run it with smaller and smaller steps.</p>` },
    { todo: 'Run at least four step widths.', done: lab => landings(lab).length >= 4 },
    { mount: (node, lab) => () => { node.innerHTML = landings(lab).length ? landTable(lab) : ''; }, done: () => true, label: 'Landing heights at x = 2', record: lab => landings(lab).map(r => `h = ${name(r.h)}: ${fixed(r.y)}`).join('\n') },
    { id: 'truth', number: 'What do you think the true height at \\(x = 2\\) is, to two decimal places?' },
    { id: 'whytruth', optional: true, text: 'If you have time: Explain how you got that number from the table.', model: 'Each time the step is halved, the landing moves by about half as much as before. Halves of halves add up to about one more jump, so the true height is roughly the last landing plus the last move. The table suggests this. It does not prove it.' },
    { html: `<p>Another team’s robot uses <span class="num">next y = y + m</span>, with no <span class="num">h</span>. Here is their table.</p>` + table(['h', 'Landed at', 'Moved by'], STEPS.map(([h, t], i) => { const e = robotWalk('y+m', false, h, 2 / h).pts.at(-1)[1]; return [t, fixed(e), i ? fixed(e - robotWalk('y+m', false, 2 * h, 1 / h).pts.at(-1)[1]) : '–']; })) },
    { id: 'neat', choice: 'Their numbers also get closer and closer to one value. What does that tell you?', right: 'c', opts: [['a', 'Their answer, 2, must be right.', 'Their robot walks steps of slope 2m when h = ½. It ignores its marks, and it still settles.'], ['b', 'Both teams are right, for different walks.', 'There is one landscape and one starting point. Following the slope exactly leads to one height.'], ['c', 'Only that their robot agrees with itself as h shrinks.', 'Settling shows the answers agree with each other. To trust the value, you also need a rule that follows the slope.']] } ],
    hints: [['truth', 'Compare each “moved by” with the one above it.'], ['truth', 'If the moves keep halving, how much movement is left after the last one?'], ['neat', 'What does this robot do with the slope when h = ½?']] },
  { id: 'lift', role: 'predict', title: 'Lift the fog', scene: 'lift', items: [
    { html: '<p>Before you look: think of the robot at one of its later stops, where it is no longer at the true height.</p>' },
    { id: 'whose', choice: 'Which slope does it read there?', opts: [['true', 'The true curve’s slope at that x'], ['other', 'The slope of a different solution curve, one that passes through the robot'], ['first', 'The slope it started with']] },
    { todo: 'Press <b>Lift the fog</b>, next to the graph.', done: lab => lab.w.look.lifted },
    { html: `<p>The green curve is the true path from \\((0,1)\\). Each amber (yellow-orange) curve is another solution of the same rule, drawn through one of the robot’s stops. Try different step widths.</p>` },
    { html: lab => `<p>You predicted: “${esc(lab.recall('whose'))}.”</p>` },
    { id: 'see', text: 'At its later stops, which curve is the robot following? Why does that keep it from landing on the green curve?', model: 'At every stop after the first, the robot is on a different solution curve and leaves along that curve’s tangent. It is no longer reading the true curve’s slope, and each step adds a new small miss. (Here the curves come closer together, so old misses shrink, but they do not disappear.)' },
    { html: `<p>This equation has an exact solution, \\(y = x - 1 + 2e^{-x}\\). You can check it the way you did last class. It gives the true height, \\(1 + 2e^{-2} \\approx 1.2707\\).</p>` + table(['h', 'Robot landed at', 'Error'], STEPS.slice(0, 4).map(([h, t]) => { const y = euler(f, 0, 1, h, 2 / h).at(-1)[1]; return [t, fixed(y), fixed(exact(2) - y)]; })) },
    { id: 'half', choice: 'When the step width is cut in half, the error is…', right: 'b', opts: [['a', 'the same', 'Read down the error column.'], ['b', 'cut roughly in half', 'Roughly, and closer to half as h gets small.'], ['c', 'cut to about a quarter', 'Divide one error by the next one down.'], ['d', 'gone', 'The error at h = 1/8 is small but not zero.']] } ],
    hints: [['see', 'Follow one amber curve. Where does the robot touch it?'], ['see', 'At that touching point, compare the direction of the robot’s next step with the amber curve.']] },
  { id: 'high', role: 'stress', title: 'Can the robot land too high?', scene: 'big', items: [
    { html: '<p>In your table, every landing was too low.</p>' },
    { id: 'whylow', text: 'Why? Use the shape of the true curve.', model: 'The curves the robot leaves are bending upward, so each tangent step lands underneath.' },
    { html: '<p>The walk now goes on to \\(x = 6\\), and you control \\(h\\).</p>' },
    { id: 'toohigh', todo: 'Find a step width that makes the robot land <b>too high</b> at some stop.', done: lab => lab.w.big.found != null, label: 'A step width that lands too high', record: lab => lab.w.big.found ? `h = ${fmt(lab.w.big.found, 2)}` : '' },
    { id: 'bent', todo: 'Drag the amber point. Find a place where the solution curves bend <b>downward</b> (concave down).', done: lab => !!lab.w.big.bent },
    { id: 'whathappened', choice: 'The true curve bends upward everywhere. So how did the robot get above it?', right: 'b', opts: [['a', 'The true curve bends downward later on.', 'On the true curve, \\(y\'\' = 2e^{-x}\\), which is positive for every x.'], ['b', 'A long step dropped it among solution curves that bend downward.', 'Below the line \\(y = x - 1\\), solution curves bend down, and a tangent step there lands on the high side.'], ['c', 'It used the wrong rule.', 'It is the same robot. Only h changed.']], sol: '<p>The first long step dropped the robot below the line \\(y = x - 1\\). Solution curves there bend downward, so the next tangent step landed on the high side.</p>' },
    { idea: true, html: `<h3>Too low or too high?</h3><p>If the solution curves are concave up <b>everywhere the walk goes</b>, each step lands too low. If they are concave down everywhere it goes, too high. If the walk crosses from one kind to the other, you cannot tell from concavity alone.</p>` } ],
    hints: [['toohigh', 'Small steps always came out low. Go the other way.'], ['bent', 'Put the amber point on the robot’s first stop at h = 1.5. Which way does that curve bend?']] },
  { id: 'name', role: 'formalize', title: 'Give it its name', scene: 'lift', items: [
    { html: lab => `<p>The robot’s procedure is <b>Euler’s method</b>, published by Leonhard Euler in 1768. ${rule(lab) === R(lab).rule ? 'You' : 'The other team'} wrote:</p><p class="quote">next y = ${esc(rule(lab).replace(/^.*=/, ''))}</p>` },
    { idea: true, html: `<h3>Euler’s method</h3><p>For \\(y' = f(x, y)\\), \\(y(x_0) = y_0\\), with step size \\(h\\):</p>\\[x_{n+1} = x_n + h, \\qquad y_{n+1} = y_n + h\\,f(x_n, y_n)\\]` },
    { idea: true, html: `<h3>What we know, and how</h3><p><span class="kind obs">Observed:</span> halving \\(h\\) roughly halved the error at \\(x = 2\\).</p><p><span class="kind der">Derived, roughly:</span> each step is straight, but the solution curve bends away from it. Make a step half as wide, and it misses by about a quarter as much. But you need twice as many steps. Twice as many misses, each a quarter as big, add up to about half the error. This ignores how earlier misses are carried along.</p><p><span class="kind thm">Theorem:</span> if the solution exists all the way to that \\(x\\), and \\(f\\) is smooth enough near it, the error at a fixed \\(x\\) is at most a constant times \\(h\\) for small \\(h\\).</p>` },
    { id: 'byhand', number: `<p>Work this out on paper: \\(\\dfrac{dy}{dx} = 2x - y\\) and \\(y(1) = 3\\). Use Euler’s method with two equal steps to estimate \\(y(2)\\).</p>`, answer: 2.75, tol: .001, fb: [[2, 'That uses the first slope for both steps. Read the slope again at the new point.'], [3, 'That adds the slope without multiplying by the step size.'], [2.5, 'That is the value at x = 1.5. One more step.'], [2.25, 'The second slope needs x = 1.5, not x = 1.'], [3.25, 'For the second step, use the slope at the point you are leaving, x = 1.5.']], yes: 'Slopes −1, then 0.5.', sol: `Step size 0.5. At (1, 3) the slope is −1, so y goes to 2.5. At (1.5, 2.5) the slope is 0.5, so y goes to 2.75.` },
    { id: 'side', choice: 'For that problem, \\(y\'\' = 2 - y\' = 2 - 2x + y\\). Your estimate of 2.75 is…', right: 'low', opts: [['low', 'too low', 'At every point of your walk, y″ is positive. The curves there are concave up, so each tangent step lands underneath. (The exact value is \\(2 + 3/e \\approx 3.104\\).)'], ['high', 'too high', 'Concave-up curves lie above their tangent lines.'], ['no', 'impossible to say', 'Put each point of your walk into y″. What sign do you get every time?']] } ],
    hints: [['byhand', 'Two equal steps from x = 1 to x = 2. How wide is each?'], ['byhand', 'Make a small table: x, y, slope, slope × h, next y.'], ['side', 'Put the points of your walk, (1, 3) and (1.5, 2.5), into y″. Is it positive or negative?']] },
  { id: 'wall', role: 'transfer', title: 'Should you believe the robot?', optional: true, scene: 'wall', items: [
    { html: `<p>New ground: \\(y' = y^2\\), starting at \\((0, 1)\\). The robot is asked for the height at \\(x = 0.5\\) and at \\(x = 1\\).</p>` },
    { todo: 'Run all three step widths.', done: lab => lab.w.last.seen.length === 3 },
    { html: lab => table(['h', 'at x = 0.5', 'at x = 1'], [.5, .1, .01].filter(h => lab.w.last.seen.includes(h)).map(h => { const w = euler(square, 0, 1, h, Math.round(1 / h)); return [h, fixed(w[w.length - 1 >> 1][1], 3), fixed(w.at(-1)[1], 3)]; })) },
    { id: 'believe', choice: 'Which answers would you trust?', right: 'half', opts: [['both', 'Both, if h is small enough', 'Follow each column down. Does each one settle?'], ['half', 'The one at x = 0.5, but not the one at x = 1', 'The first column settles near 2. The second keeps growing as h shrinks.'], ['none', 'Neither', 'Look at the first column again: 1.5, 1.8, 1.97.']] },
    { id: 'check', text: 'Check that \\(y = \\dfrac{1}{1-x}\\) solves the equation and starts at \\((0,1)\\). Then explain what happens to the solution at \\(x = 1\\), and why the robot does not notice.', model: 'If \\(y = (1-x)^{-1}\\) then \\(y\' = (1-x)^{-2} = y^2\\), and \\(y(0) = 1\\). This solution has a vertical asymptote at x = 1, so it has no height there. The robot takes finite steps and never notices.' },
    { html: '<p>A test for any answer: halve \\(h\\) and look again. If the answer barely changes, that is good evidence, though not proof.</p>' } ],
    hints: [['believe', 'Read down each column as h gets smaller.'], ['check', 'What happens to 1/(1 − x) as x approaches 1 from the left?']] },
  ...closing({ scene: 'end', about: 'how the robot walks, and why it misses the true height',
    earlier: lab => `<p>You planted your flag at height <span class="num">${fixed(lab.w.flag.y, 2)}</span>. The true height is about <span class="num">1.27</span>.</p>` + guessed(lab, 'guess', 'In step 1'),
    ideas: ['New height = old height + step width × slope.', 'Read the slope again at every stop.', 'After the first step, the slope usually comes from a different solution curve, not the true one.', 'A step half as wide gives about half the error. But if the answers settle on one number, that alone does not prove the rule is right.'],
    problems: [
      { id: 'p1', number: '<b>Problem 1.</b> \\(y\' = x + 2y\\) and \\(y(0) = 1\\). Use Euler’s method with two equal steps to estimate \\(y(1)\\).', answer: 4.25, fb: [[3, 'That uses the first slope for both steps. Read the slope again at the new point.'], [9.5, 'That adds the slope without multiplying by the step size.'], [2, 'That is the value at x = 0.5. One more step.'], [4, 'The second slope needs x = 0.5, not x = 0.'], [4.5, 'For the second step, use the x of the point you are leaving, 0.5.']], sol: 'Step size 0.5. At (0, 1) the slope is 2, so y goes to 2. At (0.5, 2) the slope is 4.5, so y goes to 2 + 0.5 · 4.5 = 4.25.', yes: 'Slopes 2, then 4.5.' },
      mistake('p2', 'In Problem 1, the second step uses the slope of the true solution curve at \\(x = 0.5\\).', 'The second step uses the slope at (0.5, 2), where Euler’s method landed. The true curve is not there: its height at x = 0.5 is about 2.90. So the slope belongs to a different solution curve, the one through (0.5, 2).'),
      { id: 'p3', number: '<b>Problem 3.</b> With step size 0.2, the error of an Euler estimate is 0.24. About how big will the error be with step size 0.05?', answer: .06, tol: .0005, fb: [[.12, 'That is the error for step size 0.1. Halve the step once more.'], [.015, 'The error goes down by the same factor as the step, not by its square.'], [.96, 'A smaller step gives a smaller error.']], yes: 'The step is 4 times smaller, so the error is about 4 times smaller.', sol: 'The step is halved twice, so the error is halved about twice: 0.24, 0.12, 0.06.' } ],
    hints: [['p1', 'How wide is each step? Make a small table: x, y, slope, slope × h, next y.'], ['p2', 'Where is the robot at x = 0.5? Is the true curve at the same height?'], ['p3', 'How many times do you halve 0.2 to get 0.05?']] })
];
function walkText(lab, n) { return lab.w.hand.walks.filter(w => w.n === n).map(w => `landed at ${fixed(w.end, 2)}, average miss ${fixed(w.miss, 0)}°${w.auto ? ' (shown by the lab)' : ''}`).join('\n'); }

const r = String.raw;
/** The summary sheet on My work. Numbers are checked in docs/verification/i_sheets.py. */
const sheet = {
  rules: [
    r`<b>Euler’s method</b> for \(y'=f(x,y)\) with step size \(h\): \(x_{n+1}=x_n+h\) and \(y_{n+1}=y_n+h\,f(x_n,y_n)\).`,
    r`<b>Error</b>: for small steps, half the step size gives about half the error. This needs a smooth \(f\) and a solution that exists on the whole interval.`,
    r`<b>Too high or too low</b>: if the solution curves are concave up everywhere the walk goes, the estimate is too low. If they are concave down everywhere, it is too high. If this changes, concavity alone does not tell you.` ],
  how: 'How to do it', choose: [
    r`Make a table with these columns: \(x\), \(y\), slope, slope × \(h\), next \(y\).` ],
  example: r`\(y'=x+y\), \(y(0)=2\), \(h=0.5\). At (0, 2) the slope is 2, so \(y=2+0.5\cdot2=3\) at \(x=0.5\). At (0.5, 3) the slope is 3.5, so \(y=3+0.5\cdot3.5=4.75\) at \(x=1\).`,
  watch: [
    r`Multiply the slope by \(h\).`,
    r`Find the slope again at each new point.`,
    r`If the answers settle on one number, that alone does not prove the rule is right.` ] };
createLab({ id: 'fog-walk', version: 1, title: 'Walk in the fog', when: 'Lesson 12, Friday, January 15', steps, sheet, scene });
