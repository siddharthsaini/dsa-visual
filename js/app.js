import { ALL, EVERY, TOPICS, A2Z_ALL, A2Z_BY_SLUG, A2Z_STEPS, easyOf, quizOf, esc, fmt, stepsOf, cppLines, javaLines, pageTitle, HOME_TITLE, SPOT_TITLE, BASE, href } from './catalog.js';
import { Stage } from './iso.js';
import { SPOT, icon } from './spot.js';
import { spotPage, spotKey } from './spot-page.js';
import { pageOpened, stepShown, guessed } from './visits.js';

const bySlug = new Map(EVERY.map((p) => [p.slug, p]));

const SHEETS = {
  leet75: {
    key: 'leet75', name: 'LeetCode 75', short: 'LeetCode 75', storage: 'leet75.done',
    eyebrow: '75 problems · 22 patterns',
    lede: 'Every problem in the LeetCode 75 study plan as a short walkthrough: the data on screen, the line of code that is running, and one plain sentence about what just happened.',
    total: ALL.length,
    groups: TOPICS,
    list: ALL,
    demo: 'move-zeroes',
  },
  a2z: {
    key: 'a2z', name: "Striver's A2Z DSA", short: "Striver's A2Z", storage: 'a2z.done',
    eyebrow: '420 entries · 18 steps',
    lede: "All 251 unique LeetCode problems and 169 non-LeetCode entries from Striver's A2Z DSA Sheet as animated walkthroughs in C++, Java and Python, with plain-English steps, quizzes, and build-the-code puzzles.",
    total: A2Z_ALL.length,
    groups: A2Z_STEPS,
    list: A2Z_ALL,
    demo: 'trapping-rain-water',
  },
};

let activeSheet = localStorage.getItem('leetvisual.sheet') === 'a2z' ? 'a2z' : 'leet75';
const sheetOf = (p) => {
  if (p && p.sheet === 'a2z') return 'a2z';
  if (p && activeSheet === 'a2z' && A2Z_BY_SLUG.has(p.slug)) return 'a2z';
  return 'leet75';
};

const app = document.getElementById('app');
const store = {
  doneFor(key = activeSheet) {
    try { return new Set(JSON.parse(localStorage.getItem(SHEETS[key].storage) || '[]')); } catch { return new Set(); }
  },
  get done() { return this.doneFor(activeSheet); },
  mark(slug, key = activeSheet) {
    const k = SHEETS[key].storage, d = this.doneFor(key);
    if (!d.has(slug)) { d.add(slug); localStorage.setItem(k, JSON.stringify([...d])); }
  },
  reset(key = activeSheet) { localStorage.removeItem(SHEETS[key].storage); },
};

const LANGS = { cpp: 'C++', java: 'Java', python: 'Python' };
let lang = LANGS[localStorage.getItem('leetvisual.lang')] ? localStorage.getItem('leetvisual.lang') : 'cpp';
// Returns the code lines for the chosen language and which of them match the given Python lines.
function codeLines(p, pyLines) {
  if (lang === 'python') return p.code.split('\n').map((text, k) => ({ text, cur: pyLines.includes(k + 1) }));
  const src = lang === 'cpp' ? cppLines(p) : javaLines(p);
  return src.map((l) => ({ text: l.text, cur: l.tags.some((x) => pyLines.includes(x)) }));
}
const langSwitch = () => `<span class="langs" role="group" aria-label="Code language">${Object.entries(LANGS).map(([k, v]) => `<button type="button" data-lang="${k}" class="${k === lang ? 'on' : ''}" aria-pressed="${k === lang}">${v}</button>`).join('')}</span>`;
function paintLang() { document.getElementById('topLang').innerHTML = langSwitch(); }

let playing = false, timer = null, query = '', focusSearch = false;
const stop = () => { clearTimeout(timer); playing = false; };
let stage = null, demo = null, demoTimer = null, speed = +localStorage.getItem('leet75.speed') || 1, codeKey = '', lastVars = {};
function closeStage() { if (stage) stage.destroy(); if (demo) demo.destroy(); clearInterval(demoTimer); stage = demo = null; codeKey = ''; lastVars = {}; }

function pill(key = activeSheet) {
  const n = store.doneFor(key).size, total = SHEETS[key].total, el = document.getElementById('progressPill');
  el.textContent = `${n} / ${total} done`; el.hidden = !n; // nothing to show yet for a new visitor
}

// ---------- Home ----------

function home() {
  stop(); closeStage(); app.dataset.page = 'home';
  setHead(HOME_TITLE, '/');
  const S = SHEETS[activeSheet], done = store.doneFor(activeSheet), done75 = store.doneFor('leet75').size, doneA2z = store.doneFor('a2z').size;
  const next = S.list.find((x) => !done.has(x.slug)) || S.list[0];
  const pct = Math.round((done.size / S.total) * 100);
  app.innerHTML = `
    <section class="hero">
      <div>
        <p class="eyebrow">${esc(S.eyebrow)}</p>
        <h1>See each algorithm run, one step at a time.</h1>
        <p class="lede">${esc(S.lede)}</p>
        <div class="heroact">
          <a class="btn primary" target="_blank" href="${href('/p/' + next.slug)}">${done.size ? 'Continue' : 'Start'}: ${esc(next.title)} →</a>
          ${done.size ? '<button class="btn ghost" id="resetBtn" type="button">Reset progress</button>' : ''}
        </div>
      </div>
      <a class="herodemo" target="_blank" href="${href('/p/' + S.demo)}" aria-label="Open the featured lesson"><canvas id="demo"></canvas><span class="demotag" id="demotag"></span></a>
      ${done.size ? `<div class="herobar"><div class="bar"><i style="width:${pct}%"></i></div><span>${done.size} of ${S.total} done</span></div>` : ''}
      <ol class="ways">
        <li><b>Watch</b> the algorithm run, step by step.</li>
        <li><b>Guess</b> the next move before you see it.</li>
        <li><b>Build</b> the code yourself. <a target="_blank" href="${href('/p/move-zeroes#build')}">Try one</a></li>
        <li><b>Spot</b> which trick solves a new problem.</li>
      </ol>
    </section>
    <a class="spotcard" href="${href('/spot')}">
      <span class="pics">${['Two Pointers', 'Stack', 'Binary Tree · BFS', 'Sliding Window'].map(icon).join('')}</span>
      <span class="sct"><b>Spot the pattern</b><span>${SPOT.length} short problems, 10 at a time. Which trick solves each one? Knowing which one to use is half the work.</span></span>
      <span class="btn primary">Play →</span>
    </a>
    <div class="sheets" role="tablist" aria-label="Study sheets">
      <button type="button" role="tab" data-sheet="leet75" aria-selected="${activeSheet === 'leet75'}" class="sheettab${activeSheet === 'leet75' ? ' on' : ''}">LeetCode 75 <span class="cnt">${done75 ? `${done75}/` : ''}${ALL.length}</span></button>
      <button type="button" role="tab" data-sheet="a2z" aria-selected="${activeSheet === 'a2z'}" class="sheettab${activeSheet === 'a2z' ? ' on' : ''}">Striver's A2Z DSA <span class="cnt">${doneA2z ? `${doneA2z}/` : ''}${A2Z_ALL.length}</span></button>
    </div>
    ${activeSheet === 'a2z' ? `<p class="sheetnote">251 LeetCode problems + 169 non-LeetCode entries (420 total across Steps 1–18) from the Codolio sheet (saved 24 December 2026). Titles and difficulty labels follow Codolio.</p>` : ''}
    <div class="filter"><input id="q" type="search" aria-label="Search problems" placeholder="Search ${esc(S.name)} by title, topic, number or difficulty" value="${esc(query)}" autocomplete="off"></div>
    <div id="list">${cards()}</div>`;
  const reel = activeSheet === 'a2z' ? A2Z_REEL : HOME_REEL;
  startDemo(reel.map((s) => stepsOf(bySlug.get(s))), 1500);
  const input = document.getElementById('q');
  input.addEventListener('input', () => { query = input.value; document.getElementById('list').innerHTML = cards(); });
  if (focusSearch) { focusSearch = false; input.focus(); input.scrollIntoView({ block: 'center' }); }
  app.querySelectorAll('[data-sheet]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.sheet; if (k === activeSheet) return;
    activeSheet = k; localStorage.setItem('leetvisual.sheet', k); home();
  }));
  const rb = document.getElementById('resetBtn');
  if (rb) rb.addEventListener('click', () => { if (confirm(`Clear your progress on all ${S.total} problems in ${S.name}?`)) { store.reset(activeSheet); pill(activeSheet); home(); } });
  pill(activeSheet);
}

function cards() {
  const S = SHEETS[activeSheet], done = store.doneFor(activeSheet), q = query.trim().toLowerCase();
  const groupOf = (x) => (activeSheet === 'a2z' ? x.step : x.topic);
  const match = (x) => !q || x.title.toLowerCase().includes(q) || groupOf(x).toLowerCase().includes(q) || String(x.n) === q || x.diff.toLowerCase() === q || (x.p && x.p.title.toLowerCase().includes(q));
  let sections = '';
  for (const g of S.groups) {
    const ps = S.list.filter((x) => groupOf(x) === g && match(x));
    if (!ps.length) continue;
    const total = S.list.filter((x) => groupOf(x) === g), d = total.filter((x) => done.has(x.slug)).length;
    sections += `<section class="topic"><h2>${icon(g)}${esc(g)} <span>${d} / ${total.length}</span></h2><div class="cards">` +
      ps.map((x) => `<a class="card${done.has(x.slug) ? ' done' : ''}" target="_blank" href="${href('/p/' + x.slug)}">
        <span class="num">${String(x.pos).padStart(activeSheet === 'a2z' ? 3 : 2, '0')}</span>
        <span class="ct">${esc(x.title)}</span>
        <span class="meta"><span class="diff ${x.diff.toLowerCase()}">${x.diff}</span><span class="tick">${done.has(x.slug) ? '✓ done' : x.nonLc ? 'A2Z' : '#' + x.n}</span></span>
      </a>`).join('') + '</div></section>';
  }
  return sections || '<p class="none">No problems match that search.</p>';
}

// Plays lists of steps on their own, one after another, in the box with the "demo" canvas. once: stop at the end.
const HOME_REEL = ['container-with-most-water', 'asteroid-collision', 'daily-temperatures', 'reverse-linked-list'];
const A2Z_REEL = ['trapping-rain-water', 'n-queens', 'candy', 'burst-balloons'];
function startDemo(reel, pause, once) { // once: play it one time, and call this for every step
  let r = 0, i = 0;
  demo = new Stage(document.getElementById('demo'), { interactive: false, max: 54, hud: !!once && innerWidth > 980 });
  const put = () => { document.getElementById('demotag').textContent = reel[r][i].title; demo.show(i); if (once) once(reel[r][i]); };
  if (once && demo.still) i = reel[0].length - 1;
  demo.setLesson(reel[0]); put();
  if (demo.still) return;
  demoTimer = setInterval(() => {
    if (document.hidden) return;
    if (once && i === reel[0].length - 1) { clearInterval(demoTimer); return; }
    if (++i >= reel[r].length) { i = 0; r = (r + 1) % reel.length; demo.setLesson(reel[r]); }
    put();
  }, pause);
}

// ---------- Spot the pattern ----------

function spot() {
  stop(); closeStage();
  setHead(SPOT_TITLE, '/spot');
  spotPage(app, (slug) => { closeStage(); if (slug) startDemo([stepsOf(bySlug.get(slug))], 2200); });
  pill();
}

// ---------- Build the code ----------

const onBuild = (c) => c && location.hash === '#build';
let builder = null; // build-page.js, loaded the first time somebody builds
function build(p) {
  stop(); closeStage(); delete app.dataset.slug;
  setHead(`Build the code: ${p.title} | DSA Visual`, `/p/${p.slug}`);
  const draw = () => builder.buildPage(app, p, lang, langSwitch(), (steps, pause, each) => { closeStage(); startDemo([steps], pause, each); });
  if (builder) draw();
  else { app.innerHTML = '<p class="bload" role="status">Getting your lines ready…</p>'; import('./build-page.js').then((m) => { builder = m; if (onBuild(current()) && current().p === p) draw(); }); }
  pill(sheetOf(p));
}

// ---------- Lesson ----------

// Guess the next move, and "Think first". Kept in memory only: opening the page again asks again.
const guesses = new Map(), peek = new Map(); // "slug:step" -> chosen option, slug -> { hints, code }
const quizAt = (p, step) => (quizOf(p.n) || []).find((x) => x.at === step);
const waitingGuess = (p, step) => { const z = quizAt(p, step); return z && !guesses.has(p.slug + ':' + step) && !unread(p, step) ? z : null; };
// A question on step 1 waits for "Start", so the problem can be read first.
const begun = new Set();
const unread = (p, step) => step === 1 && !begun.has(p.slug) && !!quizAt(p, 1);
const forward = (p, step) => { if (unread(p, step)) { begun.add(p.slug); route(); } else go(p, step + 1); };
function guess(p, step, choice) { // choice -1 = skipped
  const z = waitingGuess(p, step); if (!z || choice >= z.o.length) return;
  guesses.set(p.slug + ':' + step, choice);
  if (choice >= 0) guessed(p, step, choice, choice === z.a);
  route();
}
function quizHtml(p, step) {
  const z = quizAt(p, step); if (!z || unread(p, step)) return '';
  const got = guesses.get(p.slug + ':' + step), open = got === undefined;
  return `<div class="quiz"><p class="qq"><b>${open ? 'Your turn' : got === z.a ? '✓ Right' : got < 0 ? 'Skipped' : '✗ Not quite'}</b> ${esc(z.q)}</p>
    <div class="opts">${z.o.map((x, k) => `<button type="button" data-guess="${k}" class="${open ? '' : k === z.a ? 'right' : k === got ? 'wrong' : 'other'}" ${open ? '' : 'disabled'}>${esc(x)}</button>`).join('')}</div>
    ${open ? '' : `<p class="why" role="status">${esc(z.why)}</p>`}</div>`;
}
function scoreHtml(p) {
  const all = quizOf(p.n); if (!all) return '';
  const right = all.filter((z) => guesses.get(p.slug + ':' + z.at) === z.a).length;
  return `<p class="score"><b>${right} of ${all.length}</b> guesses right. <button type="button" class="skip" id="againBtn">Try them again</button></p>`;
}

function lesson(p, stepNo) {
  const sk = sheetOf(p), S = SHEETS[sk], entry = sk === 'a2z' ? A2Z_BY_SLUG.get(p.slug) : p;
  const list = S.list, pos = entry.pos, title = entry.title, diff = entry.diff, topic = sk === 'a2z' ? entry.step : p.topic;
  const steps = stepsOf(p), n = steps.length;
  const i = Math.min(Math.max(stepNo, 1), n) - 1, s = steps[i];
  if (i === n - 1) { store.mark(p.slug, sk); stop(); }
  setHead(pageTitle(p), `/p/${p.slug}`);
  const lines = [].concat(s.line || []);
  const code = codeLines(p, lines), easy = easyOf(p.n), first = Math.min(...lines);
  const phase = i === n - 1 ? easy.length - 1 : Math.max(0, easy.findIndex(([end]) => first <= end));
  const prev = list[pos - 2], next = list[pos];
  const quiz = quizOf(p.n), ask = waitingGuess(p, i + 1), secret = ask && ask.hide;
  if (!peek.has(p.slug)) peek.set(p.slug, { hints: 0, code: !quiz || store.doneFor(sk).has(p.slug) });
  const pk = peek.get(p.slug); if (i === n - 1) pk.code = true;
  const shown = pk.code ? easy.length : Math.max(pk.hints, i ? phase + 1 : 0); // sentences of "the easy way" already uncovered
  const sameShell = app.dataset.slug === p.slug;
  const cardHtml = `<div class="cbody">
    <div class="stepno">Step ${i + 1} of ${n}</div>
    <h3>${esc(s.title)}</h3>
    <p>${secret ? 'Look at the scene, then make your guess.' : fmt(s.text)}</p>
    ${quizHtml(p, i + 1)}
    ${i === n - 1 ? `<p class="remember"><b>Remember</b> ${fmt(p.idea)}</p>${scoreHtml(p)}<a class="btn buildbtn" href="${href('/p/' + p.slug + '#build')}">Now build the code yourself →</a>` : ''}
    </div>
    <div class="nav">
      <button class="btn ghost playbtn" type="button"></button>
      <button class="btn ghost" id="backBtn" type="button" ${i === 0 ? 'disabled' : ''}>← Back</button>
      ${ask ? '<button class="btn ghost skipbtn" type="button" data-guess="-1">Skip this question →</button>' : i < n - 1
    ? `<button class="btn primary" id="nextBtn" type="button">${unread(p, i + 1) ? 'Start' : 'Next: ' + esc(steps[i + 1].title)} →</button>`
    : next ? `<a class="btn primary" href="${href('/p/' + next.slug)}">Next problem: ${esc(next.title)} →</a>` : `<a class="btn primary" href="${href('/')}">All ${S.total} done. Back to the list</a>`}
    </div>
    <div class="keys"><kbd>←</kbd><kbd>→</kbd> step · <kbd>Space</kbd> ${playing && !ask ? 'pause' : 'play'} · <kbd>R</kbd> restart</div>`;
  const tl = steps.map((x, k) => `<a aria-label="Step ${k + 1}" class="dot${k === i ? ' cur' : k < i ? ' past' : ''}" href="${href('/p/' + p.slug + '#' + (k + 1))}" title="${quiz && k > i ? 'Step ' + (k + 1) : esc(x.title)}">${k + 1}</a>`).join('');

  if (!sameShell) {
    stop(); closeStage();
    app.dataset.slug = p.slug;
    app.innerHTML = `
      <div class="lesson">
        <div class="lhead">
          <p class="crumb"><a href="${href('/')}">All problems</a>${sk === 'a2z' ? ` / ${esc(S.short)}` : ''} / ${esc(topic)} / Problem ${pos} of ${S.total}</p>
          <h1>${esc(title)}</h1>
          <div class="badges">
            <span class="diff ${diff.toLowerCase()}">${diff}</span>
            <span class="badge">Time ${esc(p.time)}</span><span class="badge">Space ${esc(p.space)}</span>
            <span class="badge">${n} steps</span>
            ${p.nonLc && p.url ? `<a class="badge link" href="${esc(p.url)}" target="_blank" rel="noopener">Practice / Read ↗</a>` : `<a class="badge link" href="https://leetcode.com/problems/${p.slug}/" target="_blank" rel="noopener">Try it on LeetCode ↗</a>`}
            <a class="badge link" href="${href('/p/' + p.slug + '#build')}">Build the code</a>
          </div>
          <p class="ask">${fmt(p.ask)}</p>
          <p class="input"><b>Example</b> <code>${esc(p.input)}</code></p>
        </div>
        <div class="main">
          <div class="idea"><small>The idea</small><ol id="easy">${easy.map((_, k) => `<li><b>${k + 1}</b><span>${fmt(easy[k][1])}</span></li>`).join('')}</ol></div>
          <div class="stage" id="stage">
            <div class="scroller"><canvas id="cv" role="img"></canvas></div>
            <div class="hud" id="hud"></div>
            <div class="tools">
              <button type="button" id="replayBtn" title="Play this step again" aria-label="Replay step">↻<span> Replay step</span></button>
              <button type="button" id="speedBtn" title="Animation speed"></button>
            </div>
            <span class="hint">drag to turn</span>
          </div>
        </div>
        <aside class="side">
          <div class="panel step" id="card"></div>
          <div class="panel codep"><div class="codehead" id="codehead"></div><div class="cover" id="cover"></div><div class="code" id="code"></div></div>
        </aside>
        <div class="timeline">
          <button class="btn ghost small playbtn" type="button"></button>
          <div class="dots" id="dots"></div>
          <div class="pn">
            ${prev ? `<a href="${href('/p/' + prev.slug)}" title="${esc(prev.title)}">← Previous problem</a>` : ''}
            ${next ? `<a href="${href('/p/' + next.slug)}" title="${esc(next.title)}">Next problem →</a>` : ''}
          </div>
        </div>
      </div>`;
    document.getElementById('replayBtn').addEventListener('click', () => stage.replay());
    const sb = document.getElementById('speedBtn'), paint = () => { sb.textContent = speed + '×'; stage.speed = speed; };
    sb.addEventListener('click', () => { const o = [0.5, 1, 1.5, 2]; speed = o[(o.indexOf(speed) + 1) % o.length]; localStorage.setItem('leet75.speed', speed); paint(); if (playing) route(); });
    stage = new Stage(document.getElementById('cv')); paint(); stage.setLesson(steps);
    window.scrollTo(0, 0);
  }
  if (stage.idx !== i) stage.show(i);
  document.getElementById('cv').setAttribute('aria-label', secret ? s.title : `${s.title}. ${s.text}`);
  hud(s, steps);
  [...document.getElementById('easy').children].forEach((el, k) => {
    el.className = (k === phase ? 'now' : k < phase ? 'was' : '') + (k < shown ? '' : ' veiled');
  });
  document.querySelector('.codep').classList.toggle('covered', !pk.code);
  document.getElementById('cover').innerHTML = pk.code ? '' : `
    <p><b>Think first.</b> Try to solve it in your head before you look.</p>
    ${pk.hints ? `<ol>${easy.slice(0, pk.hints).map(([, tx]) => `<li>${fmt(tx)}</li>`).join('')}</ol>` : ''}
    <div class="coverbtns">${pk.hints < easy.length ? `<button type="button" id="hintBtn">Hint ${pk.hints + 1} of ${easy.length}</button>` : ''}<button type="button" id="codeBtn">Show the code</button></div>`;
  const card = document.getElementById('card');
  card.innerHTML = cardHtml;
  card.classList.toggle('opening', !i && !card.querySelector('.quiz'));
  const body = card.firstElementChild, long = () => body.scrollHeight > body.clientHeight;
  card.classList.remove('tight'); card.classList.toggle('tight', long()); // too much for the card: smaller words, so all of it shows
  if (card.querySelector('.why') && long()) body.scrollTop = body.scrollHeight;
  const box = document.getElementById('code');
  if (codeKey !== p.slug + lang) { // build once, then only move the highlight
    codeKey = p.slug + lang;
    box.innerHTML = code.map((l, k) => `<div class="ln"><span>${k + 1}</span><pre>${esc(l.text) || ' '}</pre></div>`).join('');
    document.getElementById('codehead').innerHTML = `<h4>Solution</h4>${langSwitch()}`;
  }
  code.forEach((l, k) => box.children[k].classList.toggle('cur', l.cur));
  document.getElementById('dots').innerHTML = tl;
  document.querySelectorAll('.playbtn').forEach((b) => {
    const on = playing && !ask;
    b.innerHTML = on ? '❚❚<span> Pause</span>' : '▶<span> Play</span>'; b.ariaLabel = on ? 'Pause' : 'Play';
    b.title = ask ? 'Skip the question and play on' : ''; b.onclick = () => toggle(p);
  });
  const cur = document.querySelector('#code .cur');
  if (cur && box.scrollHeight > box.clientHeight) box.scrollTo({ top: Math.max(0, cur.offsetTop - box.clientHeight / 2), behavior: 'smooth' });
  document.getElementById('backBtn').addEventListener('click', () => go(p, i));
  const nb = document.getElementById('nextBtn');
  if (nb) nb.addEventListener('click', () => forward(p, i + 1));
  document.querySelectorAll('#card [data-guess]').forEach((b) => b.addEventListener('click', () => guess(p, i + 1, +b.dataset.guess)));
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.addEventListener('click', f); };
  on('hintBtn', () => { pk.hints++; route(); });
  on('codeBtn', () => { pk.code = true; route(); });
  on('againBtn', () => { for (const z of quiz) guesses.delete(p.slug + ':' + z.at); begun.delete(p.slug); go(p, 1); });
  keepSceneInView(!sameShell);
  // Playing: move on once there was time to read. A question waits for its answer, and then the lesson plays on.
  clearTimeout(timer);
  const z = quizAt(p, i + 1), read = s.text.length + (z && !unread(p, i + 1) ? z.q.length + z.why.length : 0);
  if (playing && !ask) timer = setTimeout(() => forward(p, i + 1), Math.min(Math.max(2600, 1200 + read * 25), 7000) / speed);
  if (!sameShell) { // text can still re-wrap while the page settles, so measure again
    const again = () => { if (app.dataset.slug === p.slug) keepSceneInView(true); };
    requestAnimationFrame(again); if (document.readyState !== 'complete') window.addEventListener('load', again, { once: true });
  }
  pill(sk);
}

// On phones the step card sits at the bottom of the screen. Leave room for it, and keep the scene above it.
function keepSceneInView(opening) { // opening: jump, because a glide is cut short while the page still loads
  const card = document.getElementById('card'), fixed = getComputedStyle(card).position === 'fixed';
  app.style.paddingBottom = fixed ? card.offsetHeight + 24 + 'px' : '';
  if (!fixed || ((current()?.step || 1) < 2 && !card.querySelector('.quiz'))) return;
  const top = document.querySelector('.top').offsetHeight + 8, r = document.getElementById('stage').getBoundingClientRect();
  if (r.top < top || r.bottom > innerHeight - card.offsetHeight) window.scrollBy({ top: r.top - top, behavior: opening || stage.still ? 'instant' : 'smooth' });
}

// Small cards over the scene for counters and running values. A card flashes when its value changes.
function hud(s, steps) {
  const el = document.getElementById('hud'), v = s.parts.filter((x) => x.type === 'vars').flatMap((x) => x.items);
  el.innerHTML = v.map(([k, x]) => `<div class="metric${k in lastVars && lastVars[k] !== x ? ' hit' : ''}"><small>${esc(k)}</small><b>${esc(x)}</b></div>`).join('');
  lastVars = Object.fromEntries(v);
}

// Addresses: "/" is the list, "/p/<slug>" a lesson, "/p/<slug>#4" its fourth step.
// Moving around inside the site swaps the content without loading a new page.
// The steps of one lesson share one place in the history, so Back leaves the lesson instead of walking through its steps.
const relPath = (p = location.pathname) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) || '/' : p);
const visit = (url) => {
  const full = url.startsWith(BASE + '/') || url === BASE ? url : href(url);
  const sameLesson = full.split('#')[0] === location.pathname && !full.endsWith('#build') && location.hash !== '#build';
  if (full !== location.pathname + location.hash) history[sameLesson ? 'replaceState' : 'pushState'](null, '', full);
  route();
};
const go = (p, stepNo) => visit(`/p/${p.slug}${stepNo > 1 ? '#' + stepNo : ''}`);
const onSpot = () => /^\/spot(?:\.html)?\/?$/.test(relPath());
const current = () => {
  const m = relPath().match(/^\/p\/([^/]+?)(?:\.html)?\/?$/);
  return m && bySlug.has(m[1]) ? { p: bySlug.get(m[1]), step: parseInt(location.hash.slice(1), 10) || 1 } : null;
};
function setHead(title, path) {
  document.title = title;
  const c = document.querySelector('link[rel="canonical"]');
  if (c) c.href = new URL(href(path), c.href).href;
}

// Play always moves at once: it skips an open question, and at the end it starts again from step 1.
function toggle(p) {
  const step = Math.min(Math.max(current().step, 1), stepsOf(p).length), ask = waitingGuess(p, step);
  if (playing && !ask) { stop(); route(); return; }
  playing = true;
  if (ask) guess(p, step, -1);
  else if (step === stepsOf(p).length) go(p, 1);
  else forward(p, step);
}

// Count one page view per lesson opened, not one per step.
let lastView = '';
function countView(path, route) {
  if (path === lastView) return;
  lastView = path;
  if (window.va) window.va('pageview', { route, path });
  pageOpened();
}

function route() {
  const c = current(); delete app.dataset.page;
  if (onBuild(c)) build(c.p);
  else if (c) lesson(c.p, c.step);
  else { delete app.dataset.slug; if (onSpot()) spot(); else home(); }
  if (c) countView('/p/' + c.p.slug, '/p/[slug]'); else if (onSpot()) countView('/spot', '/spot'); else countView('/', '/'); // after drawing, so the page title is right
  if (c && !onBuild(c)) { const n = stepsOf(c.p).length; stepShown(c.p, Math.min(Math.max(c.step, 1), n), n, lang); }
}

window.addEventListener('popstate', route);
// Problems open in a tab of their own. When one is finished there, the list in this tab shows it.
window.addEventListener('storage', (e) => { if (e.key !== 'leet75.done' && e.key !== 'a2z.done') return; const c = current(); if (c) pill(sheetOf(c.p)); else if (onSpot()) pill(); else home(); });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="/"]');
  if (!a || a.target || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const raw = a.getAttribute('href'), url = relPath(raw);
  if (url !== '/' && url !== '/spot' && !url.startsWith('/p/')) return;
  e.preventDefault(); stop(); visit(url);
  if (!url.startsWith('/p/')) window.scrollTo(0, 0);
});
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); return; }
  if (e.target.matches('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const c = current();
  if (onSpot()) spotKey(e);
  if (!c) return;
  if (onBuild(c)) { if (builder) builder.buildKey(e); return; }
  const n = stepsOf(c.p).length, asking = waitingGuess(c.p, c.step);
  if (asking && /^[1-9]$/.test(e.key)) guess(c.p, c.step, e.key - 1);
  else if (asking && e.key === 'ArrowRight') document.querySelector('.quiz').animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], 180);
  else if (e.key === 'ArrowRight' && c.step < n) forward(c.p, c.step);
  else if (e.key === 'ArrowLeft' && c.step > 1) go(c.p, c.step - 1);
  else if (e.key === ' ') { e.preventDefault(); toggle(c.p); }
  else if (e.key.toLowerCase() === 'r') go(c.p, 1);
});

function openSearch() {
  stop(); focusSearch = true;
  if (current() || onSpot()) visit('/'); else home();
}
document.getElementById('searchBtn').addEventListener('click', openSearch);
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lang]');
  if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; localStorage.setItem('leetvisual.lang', lang);
  paintLang();
  if (current()) route();
});
paintLang();
document.getElementById('themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; localStorage.setItem('leet75.theme', t);
  if (stage) stage.colors(); if (demo) demo.colors();
});

// Links from before lessons had their own address: "#/p/<slug>/<step>"
const old = location.hash.match(/^#\/(?:p\/([^/]+)(?:\/(\d+))?)?/);
if (old) history.replaceState(null, '', href(old[1] && bySlug.has(old[1]) ? `/p/${old[1]}${old[2] > 1 ? '#' + old[2] : ''}` : '/'));
route();
