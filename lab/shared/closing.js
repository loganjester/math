// The last two steps of every lab: write what you found, compare it with the main ideas, fix one thing, then three short problems.
import { el, typeset, esc, toText, segmented } from './lab.js';
const SAY = { wrote: 'I wrote this', left: 'I left this out', part: 'I wrote part of this' };
/** What the student wrote earlier, as a quotation. Nothing if they skipped it. */
export const wrote = (lab, id, where) => lab.ans(id)?.s === 'saved' ? `<p>${where} you wrote:</p><p class="quote">${esc(lab.ans(id).v)}</p>` : '';
export const guessed = (lab, id, where) => lab.ans(id)?.s === 'locked' ? `<p>${where} you predicted: “${esc(lab.recall(id))}”.</p>` : '';

/** c = { scene, practice?: another scene for the problems, about: what to write about, without the rule; earlier: lab => html; ideas: [html]; problems: [item]; hints } */
export function closing(c) {
  const st = lab => lab.data('ending', { m: {} }).m, all = lab => c.ideas.every((_, k) => st(lab)[k]), same = lab => all(lab) && c.ideas.every((_, k) => st(lab)[k] === 'wrote'); let L;
  const compare = { id: 'compared', need: 'choose one answer for each idea', label: 'Main ideas, compared with my summary', done: lab => all(L = lab), record: lab => c.ideas.map((h, k) => st(lab)[k] ? `${toText(h)} (${SAY[st(lab)[k]]})` : '').filter(Boolean).join('\n'),
    mount(node, lab) { L = lab; node.append(el('div', { class: 'q', html: 'Now compare. Here are the main ideas of this lab. Is each one in your summary?' }), ...c.ideas.map((h, k) => { const seg = segmented(`Idea ${k + 1}`, Object.entries(SAY), v => { st(lab)[k] = v; seg.set(v); lab.changed(); }); seg.set(st(lab)[k]); return el('div', { class: 'idea' }, el('p', { html: h }), seg.node); })); return null; } };
  return [
    { id: 'found', role: 'reflect', title: 'What did you find out?', scene: c.scene, ending: true, items: [
      { html: `<p>Write what you remember. Do not go back to earlier steps yet. Two short sentences are enough. The page does not grade this.</p><p>Write about <b>${c.about}</b>.</p>` },
      { id: 'sum-what', once: true, min: 25, text: 'Write two sentences. Start them like this: “Today I found out that …” and “This is true because …”' },
      { html: lab => c.earlier(lab) || '<p>Now compare your summary with the main ideas.</p>' }, compare,
      { id: 'sum-fix', once: true, when: lab => !same(lab), text: 'Pick one of these ideas that was missing, incomplete or wrong in your summary. Write it below in your own words.' },
      { id: 'sum-hard', once: true, when: same, text: 'Which idea was the hardest to see? What helped you see it?' } ],
      hints: [['sum-what', 'What surprised you? What can you do now that you could not do before?'], ['sum-what', 'For “because”: what did you see in the graph, in a table or in your work on paper that shows it?']] },
    { id: 'practice', role: 'transfer', title: 'Try it', scene: c.practice || c.scene, items: [
      { html: '<p>Three short problems. They do not all use the same method. Try each one on paper without looking back, and type only your answers. If you are stuck, use the hint first. Then you may open your summary sheet in <b>My work</b>.</p>' }, ...c.problems,
      { html: '<p>You are done. Press <b>See my work</b>. Your summary sheet is at the top: print it, or come back to it, for homework and for the test. Then press <b>Copy my work</b> and paste it into Canvas.</p>' } ], hints: c.hints } ];
}
/** "Find the mistake": the sample answer opens by itself once the student has saved. */
export const mistake = (id, claim, model) => ({ id, auto: true, text: `<p><b>Problem 2.</b> A classmate wrote this. It has a mistake.</p><p class="quote">${claim}</p>What is the mistake? Why is it wrong? Write one or two sentences.`, model: `${model}<br><b>Check yours:</b> Did you name the mistake? Did you give a reason?` });
