// The "Build the code" page (/p/<slug>#build): tap the mixed-up lines in the right order.
// After every line, the code so far really runs in the scene.
import { buildOf, cppLines, cppTrapOf, esc, fmt, href, javaLines } from './catalog.js';
import { goalOf, isGoal, runBuild, show } from './build-run.js';
import { codeBuilt } from './visits.js';

const games = new Map(); // slug -> { k: lines placed, order, misses, hints, hint, say }
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fresh = (b) => ({ k: 0, order: mix([...b.lines.keys(), ...b.traps.map((_, i) => 'x' + i)]), misses: 0, hints: 0, hint: false, say: null });
const of = (l) => [l[0]].flat(); // the Python line numbers of one mixed-up line

let now = null; // what is on screen: { app, p, b, g, lang, langs, play }
export function buildPage(app, p, lang, langs, play) {
  const b = buildOf(p.n), entering = !now || now.p !== p || !app.querySelector('.build');
  if (!games.has(p.slug)) games.set(p.slug, fresh(b));
  now = { app, p, b, g: games.get(p.slug), lang, langs, play };
  draw();
  if (entering) scrollTo({ top: 0, behavior: 'instant' });
}

// The solution, row by row. at: which mixed-up line a row belongs to (-1: already filled in).
function source() {
  const rows = now.lang === 'python'
    ? now.p.code.split('\n').map((text, i) => ({ text, tags: [i + 1], at: -1 }))
    : (now.lang === 'cpp' ? cppLines(now.p) : javaLines(now.p)).map((l) => ({ ...l, at: -1 }));
  now.b.lines.forEach((x, i) => { const mine = (r) => r && r.tags.some((n) => of(x).includes(n)); for (let r = rows.findIndex(mine); mine(rows[r]); r++) rows[r].at = i; });
  return rows;
}
function textOf(id, src) {
  if (typeof id === 'string') {
    const idx = +id.slice(1);
    return now.lang === 'python' ? now.b.traps[idx][2] : now.lang === 'cpp' ? cppTrapOf(now.p.n, idx) : now.b.traps[idx][1];
  }
  const rows = src.filter((l) => l.at === id).map((l) => l.text), pad = Math.min(...rows.map((x) => x.match(/^ */)[0].length));
  return rows.map((x) => x.slice(pad)).join('\n').replace(/^} /, '');
}

// Why a line cannot come yet: a name it needs, the block it belongs to, or simply the order.
const makes = (text) => text.split(';').flatMap((x) => { const m = x.match(/^\s*(?:for (.+?) in |([\w, =]+?) = )/); return m ? (m[1] || m[2]).split(/[ ,=()]+/).filter(Boolean) : []; });
function tooEarly(id, src) {
  const { b, g, p } = now, code = p.code.split('\n'), text = textOf(id, src), first = of(b.lines[id])[0], indent = (n) => code[n - 1].match(/^ */)[0].length;
  const waiting = b.lines.slice(g.k, id), open = new Set(b.lines.slice(g.k).flatMap(of)), there = new Set(code.flatMap((x, i) => (open.has(i + 1) ? [] : makes(x))));
  const name = waiting.flatMap((l) => of(l).flatMap((n) => makes(code[n - 1]))).find((n) => !there.has(n) && new RegExp(`\\b${n}\\b`).test(text));
  if (name) return `There is no \`${name}\` yet.`;
  if (/^(else|elif)/.test(text)) return 'It is the other case of a check that is not there yet.';
  if (waiting.some((l) => { const n = of(l)[0]; for (let i = n + 1; i <= first; i++) if (indent(i) <= indent(n)) return false; return true; })) return 'It belongs inside a line that is not there yet.';
  return 'Something else has to happen first.';
}

function draw() {
  const { app, p, b, g, lang, langs } = now, src = source(), done = g.k === b.lines.length, r = now.r = runBuild(p, b, g.k), goal = goalOf(p, b);
  const row = (text, cls = '') => `<div class="bl ${cls}"><pre>${text}</pre></div>`;
  const code = src.map((l, n) => {
    const pad = l.text.match(/^\s*/)[0], top = l.at !== src[n - 1]?.at;
    if (l.at < 0) return row(esc(l.text), 'given');
    if (l.at < g.k) return row(esc(l.text), l.at === g.k - 1 ? 'mine last' : 'mine');
    return row(`${pad}<i>${l.at === g.k && top ? '? next line' : ''}</i>`, l.at === g.k ? 'gap next' : 'gap');
  }).join('');
  const note = g.k ? fmt(b.lines[g.k - 1][2]) + (r.state === 'error' ? ` It breaks: ${fmt(r.why)}.` : !done && isGoal(p, b, r) ? ' The answer is right for this example, but only by luck.' : '') : '';
  const gives = done ? show(r.result, lang) : r.state === 'forever' ? 'never stops' : !g.k || r.state === 'error' ? (g.k ? 'it breaks' : 'nothing yet') : r.result == null || b.calls && r.result.every((x) => x == null) ? 'nothing yet' : show(r.result, lang);
  const left = g.order.filter((id) => (typeof id === 'string' ? !done : id >= g.k));
  const wide = innerWidth > 980; // a computer: the lines to pick from go next to the code, not below it
  const tools = `<div class="bsay ${done ? 'ok' : g.say ? g.say.kind : ''}" role="status">${done
    ? `<b>✓ You built it.</b> ${note} ${g.misses ? `${g.misses} wrong ${g.misses === 1 ? 'try' : 'tries'} on the way. Do it again and aim for none.` : 'Not one wrong try.'}`
    : g.say ? g.say.html : g.hint ? `<b>Hint.</b> ${fmt(b.lines[g.k][1])}` : g.k ? `<b>Good.</b> ${note}` : '<b>Your turn.</b> Which line comes first? Two of these do not belong.'}</div>
        ${done ? `<div class="bend"><a class="btn primary" href="${p.nonLc && p.url ? esc(p.url) : `https://leetcode.com/problems/${p.slug}/`}" target="_blank" rel="noopener">${p.nonLc ? 'Practice / Read more ↗' : 'Now write it on LeetCode ↗'}</a><button type="button" class="btn ghost" id="bAgain">Build it again</button></div>`
    : `<div class="tray">${left.map((id) => `<button type="button" data-id="${id}">${esc(textOf(id, src))}</button>`).join('')}</div>
        <button type="button" class="skip" id="bHint">${g.hint ? 'Put the line in for me' : 'Give me a hint'}</button>`}`;
  app.innerHTML = `
    <div class="spot build${wide ? ' wide' : ''}">
      <div class="shead">
        <div class="btitle"><p class="crumb"><a href="${href('/p/' + p.slug)}">← Back to the lesson</a></p><h1>Build the code: ${esc(p.title)}</h1><p class="btask">${fmt(p.ask)} <span>For example: <code>${esc(p.input)}</code></span></p></div>
        <span class="bcount">${g.k} of ${b.lines.length} lines</span>
      </div>
      <div class="panel bcode">
        <div class="codep"><div class="codehead"><h4>Your code</h4>${langs}</div><div class="bls">${code}</div></div>
        ${wide ? '' : tools}
      </div>
      <div class="panel sscene brun">
        <div class="sshow"><canvas id="demo" role="img" aria-label="Your code running"></canvas><div class="btop"><span class="demotag" id="demotag"></span><span id="bVars"></span></div><button type="button" class="again" id="bRun" aria-label="Run it again">↻<span> Run again</span></button></div>
        <div class="bout"><span><small>Your code gives</small><b class="${done ? 'ok' : ''}" id="bGives">${esc(gives)}</b></span><span><small>We want</small><b>${esc(show(goal, lang))}</b></span></div>
        ${wide ? `<div class="bpick">${tools}</div>` : ''}
      </div>
    </div>`;
  app.querySelectorAll('.tray button').forEach((el) => el.addEventListener('click', () => pick(el)));
  const on = (id, f) => { const el = document.getElementById(id); if (el) el.addEventListener('click', f); };
  on('bRun', run);
  on('bAgain', () => { games.set(p.slug, now.g = fresh(b)); draw(); });
  on('bHint', () => { g.hints++; g.say = null; if (g.hint) place(); else { g.hint = true; draw(); } });
  if (wide) { // the scene takes the room the lines leave free
    const scene = app.querySelector('.sshow'), rest = app.querySelector('.brun').offsetHeight - scene.offsetHeight, start = app.querySelector('.bcode').getBoundingClientRect().top + scrollY;
    scene.style.height = Math.max(134, Math.min(400, innerHeight - start - rest - 34)) + 'px';
  }
  run();
  inView();
}

// On phones the scene stays at the top. Keep the message below it, not behind it.
function inView() {
  const box = now.app.querySelector('.brun'), top = document.querySelector('.top').offsetHeight;
  box.style.top = top + 6 + 'px';
  if (innerWidth > 980 || !now.g.k && !now.g.say) return;
  const say = now.app.querySelector('.bsay').getBoundingClientRect(), hidden = top + 14 + box.offsetHeight - say.top; // behind the scene
  const spare = innerHeight - 16 - now.app.querySelector('.bcode').getBoundingClientRect().bottom; // room below: show more of the code
  const below = say.bottom + 130 - innerHeight; // the message and the first lines to pick from are too low
  const up = Math.max(hidden, spare); // how far the page must come down
  if (up > 0) scrollBy({ top: -up, behavior: 'instant' });
  else if (below > 0) scrollBy({ top: Math.min(below, -hidden), behavior: 'instant' });
}

// The row that is running lights up while the scene plays.
function run() {
  const rows = [...now.app.querySelectorAll('.bl')], src = source(), { steps } = now.r;
  const values = document.getElementById('bVars');
  now.play(steps, Math.max(430, Math.min(950, Math.round(17000 / steps.length))), (s) => {
    rows.forEach((el, i) => el.classList.toggle('run', s.line > 0 && src[i].tags.includes(s.line)));
    values.innerHTML = s.parts.filter((q) => q.type === 'vars').flatMap((q) => q.items).slice(0, 5).map(([n, v]) => `<span>${esc(n)} <b>${esc(v)}</b></span>`).join('');
  });
}

function place() {
  const { g, b, p, lang } = now;
  g.k++; g.hint = false; g.say = null;
  if (g.k === b.lines.length) codeBuilt(p, lang, g.misses, g.hints);
  draw();
}

function pick(el) {
  const { g, b } = now, raw = el.dataset.id, id = raw[0] === 'x' ? raw : +raw;
  if (id === g.k) return place();
  g.misses++;
  const why = typeof id === 'string' ? b.traps[id.slice(1)][3] : 'Not yet. ' + tooEarly(id, source());
  g.say = { kind: 'bad', html: `<b>✗</b> <code>${esc(el.textContent)}</code> ${fmt(why)}` };
  const box = now.app.querySelector('.bsay'); // the scene keeps running, so only the message changes
  box.className = 'bsay bad'; box.innerHTML = g.say.html; inView();
  el.animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 200);
}

matchMedia('(max-width: 980px)').addEventListener('change', () => { if (now && document.contains(now.app.querySelector('.build'))) draw(); });

export function buildKey(e) {
  const el = now && now.app.querySelectorAll('.tray button')[e.key - 1];
  if (/^[1-9]$/.test(e.key) && el) pick(el);
}
