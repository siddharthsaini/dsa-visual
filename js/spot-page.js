// The "Spot the pattern" page: ten short problems, four patterns to choose from, then the pattern runs on screen.
import { SPOT, PATTERNS, icon } from './spot.js';
import { ALL, esc, href } from './catalog.js';
import { patternGuessed } from './visits.js';

const SIZE = 10, KEY = 'leet75.spot';
const lesson = (z) => ALL.find((p) => p.slug === z.see);
const clues = (s, on) => esc(s).replace(/\*([^*]+)\*/g, on ? '<mark>$1</mark>' : '$1');
const mix = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// The last answer to every question: 1 right, 0 wrong. Kept in this browser only.
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const id = (z) => z.q.slice(0, 40);
const known = (t, seen) => { const a = SPOT.filter((z) => z.t === t).map((z) => seen[id(z)]).filter((x) => x !== undefined); return a.length ? a.every(Boolean) : null; };

// New questions first, then the ones that went wrong, and never two of the same pattern in one round.
function deal() {
  const seen = load(), rank = (z) => ({ 0: 1, 1: 2 }[seen[id(z)]] ?? 0), used = new Set(), out = [];
  for (const z of mix(SPOT).sort((a, b) => rank(a) - rank(b))) if (out.length < SIZE && !used.has(z.t)) { used.add(z.t); out.push(z); }
  return mix(out).map((z) => ({ z, opts: mix([z.t, ...Object.keys(z.no)]), pick: null, hint: false }));
}

let round = null, at = 0, app = null, play = null;
export const newRound = () => { round = deal(); at = 0; };
export function spotPage(el, playLesson) { app = el; play = playLesson; if (!round) newRound(); draw(); }

function draw() {
  if (at >= round.length) return result();
  const s = round[at], { z } = s, open = s.pick === null, right = s.pick === z.t, p = lesson(z);
  app.innerHTML = `
    <div class="spot${open ? '' : ' told'}">
      <div class="shead">
        <h1>Spot the pattern</h1>
        <div class="pips" aria-label="Question ${at + 1} of ${round.length}">${round.map((x, i) => `<i class="${x.pick === null ? (i === at ? 'cur' : '') : x.pick === x.z.t ? 'ok' : 'bad'}"></i>`).join('')}</div>
      </div>
      <div class="panel sask">
        <div class="stepno">Problem ${at + 1} of ${round.length}</div>
        <p class="prob">${clues(z.q, !open || s.hint)}</p>
        <p class="which">${open ? 'Which pattern solves it?' : right ? '<b class="ok">✓ Right.</b> It is ' + esc(z.t) + '.' : '<b class="bad">✗ Not quite.</b> It is ' + esc(z.t) + '.'}</p>
        <div class="popts">${s.opts.map((t, k) => `<button type="button" data-k="${k}" class="${open ? '' : t === z.t ? 'right' : t === s.pick ? 'wrong' : 'other'}">${icon(t)}<span>${esc(t)}</span></button>`).join('')}</div>
        ${open ? (s.hint ? '' : '<button type="button" class="skip" id="clueBtn">Show me the clue words</button>') : `
        <div class="told-why" role="status">
          <p class="not" id="whyNot"></p>
          <p><b>Why ${esc(z.t)}?</b> ${clues(z.why, true)}</p>
        </div>
        <p class="tip">Click another pattern to see why it does not fit.</p>
        <div class="nav"><button class="btn primary" id="spotNext" type="button">${at + 1 < round.length ? 'Next problem →' : 'See how you did →'}</button></div>`}
      </div>
      <div class="panel sscene">
        ${open ? '<div class="wait"><b>?</b><p>Pick a pattern, and watch it run here.</p></div>' : `
        <div class="sshow"><canvas id="demo" role="img" aria-label="${esc(z.t)} running on ${esc(p.title)}"></canvas><span class="demotag" id="demotag"></span></div>
        <p class="slink"><span><b>${esc(z.t)}</b> at work in “${esc(p.title)}”.</span> <a target="_blank" href="${href('/p/' + p.slug)}">Open the lesson →</a></p>`}
      </div>
    </div>`;
  app.querySelectorAll('.popts button').forEach((b) => b.addEventListener('click', () => choose(+b.dataset.k)));
  const on = (i, f) => { const b = document.getElementById(i); if (b) b.addEventListener('click', f); };
  on('clueBtn', () => { s.hint = true; draw(); });
  on('spotNext', next);
  if (!open) whyNot(s.pick);
  play(open ? null : p.slug);
}

// After answering, a click on another pattern tells why it does not fit. The scene keeps running.
function whyNot(t) {
  const { z, opts } = round[at], el = document.getElementById('whyNot');
  el.hidden = t === z.t;
  el.innerHTML = t === z.t ? '' : `<b>Why not ${esc(t)}?</b> ${esc(z.no[t])}`;
  app.querySelectorAll('.popts button').forEach((b, k) => b.classList.toggle('look', opts[k] === t));
}

function choose(k) {
  const s = round[at], t = s && s.opts[k]; if (!t) return;
  if (s.pick !== null) return whyNot(t);
  s.pick = t;
  localStorage.setItem(KEY, JSON.stringify({ ...load(), [id(s.z)]: t === s.z.t ? 1 : 0 }));
  patternGuessed(s.z.t, t, t === s.z.t, s.hint);
  draw();
  const w = app.querySelector('.told-why'), low = w.getBoundingClientRect().bottom - (innerHeight - 90); // keep the reason on a phone screen
  if (low > 0) scrollBy({ top: low });
}
function next() { at++; draw(); scrollTo({ top: 0, behavior: 'instant' }); }

function result() {
  play(null);
  const seen = load(), right = round.filter((s) => s.pick === s.z.t).length, missed = round.filter((s) => s.pick !== s.z.t);
  const can = PATTERNS.filter((t) => known(t, seen)).length;
  app.innerHTML = `
    <div class="spot-end">
      <div class="panel send">
        <p class="eyebrow">Spot the pattern</p>
        <h1>${right} of ${round.length} right</h1>
        <p>${right === round.length ? 'Perfect. You saw the trick every time.' : missed.length === 1 ? 'Just one slipped away. Watch it run once and it will stick.' : 'Watch the ones you missed run once. They come back in your next rounds.'}</p>
        <div class="heroact"><button class="btn primary" id="moreBtn" type="button">Play 10 more →</button><a class="btn ghost" href="${href('/')}">All lessons</a></div>
      </div>
      ${missed.length ? `<h2>Look at these again</h2><div class="missed">${missed.map(({ z }) => `<a class="card miss" target="_blank" href="${href('/p/' + lesson(z).slug)}">${icon(z.t)}<span class="ct">${esc(z.t)}</span><span class="mq">${clues(z.q, true)}</span><span class="go">Watch it run →</span></a>`).join('')}</div>` : ''}
      <h2>Your pattern map <span>${can} of ${PATTERNS.length} spotted</span></h2>
      <div class="pmap">${PATTERNS.map((t) => { const k = known(t, seen); return `<div class="pcell${k ? ' ok' : k === false ? ' bad' : ''}">${icon(t)}<span>${esc(t)}</span><small>${k ? '✓ spotted' : k === false ? 'try again' : 'not seen yet'}</small></div>`; }).join('')}</div>
    </div>`;
  document.getElementById('moreBtn').addEventListener('click', () => { newRound(); draw(); scrollTo({ top: 0, behavior: 'instant' }); });
}

export function spotKey(e) {
  if (!round || at >= round.length) return;
  if (/^[1-4]$/.test(e.key)) choose(e.key - 1);
  else if (e.key === 'ArrowRight' && round[at].pick !== null) next();
}
