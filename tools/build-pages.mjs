// Writes everything search engines and AI agents read, from the lesson files:
//   index.html (its marked parts), spot.html, p/<slug>.html, sitemap.xml, robots.txt, llms.txt, llms-full.txt
// Run after changing a lesson:  node tools/build-pages.mjs
import fs from 'node:fs';
import { ALL, EVERY, TOPICS, A2Z_ALL, A2Z_STEPS, easyOf, esc, fmt, stepsOf, cppLines, javaLines, pageTitle, HOME_TITLE, SPOT_TITLE } from '../js/catalog.js';
import { SPOT } from '../js/spot.js';

const BASE = '/dsa-visual';
const SITE = 'https://www.siddharthsaini.com/dsa-visual'; // GitHub Pages custom domain + repo subpath
const root = new URL('../', import.meta.url);
const write = (f, s) => fs.writeFileSync(new URL(f, root), s);
const url = (p) => `${SITE}/p/${p.slug}`;
const link = (path) => (path === '/' ? `${BASE}/` : `${BASE}${path}`);
const plain = (s) => s.replace(/`/g, '');
const cpp = (p) => cppLines(p).map((l) => l.text).join('\n').trimEnd();
const java = (p) => javaLines(p).map((l) => l.text).join('\n').trimEnd();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '') + '…');

const HOME_DESC = 'All 75 LeetCode 75 problems and 420 Striver A2Z DSA entries (251 LeetCode + 169 non-LeetCode) as animated, step-by-step walkthroughs. Plain-English explanations with C++, Java and Python solutions. Free, no sign-up.';
const desc = (p) => cut(`${p.title}, animated step by step with C++, Java and Python code. ${plain(p.ask)}`, 158);

function head({ title, description, path, type, data }) {
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c');
  return `
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="DSA Visual">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${SITE}/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${ld}</script>
  `;
}

const shell = fs.readFileSync(new URL('index.html', root), 'utf8').replace(/\r\n/g, '\n');
function page(meta, body) {
  const put = (s, tag, v) => {
    const a = `<!--${tag}-->`, b = `<!--/${tag}-->`, i = s.indexOf(a), j = s.indexOf(b);
    if (i < 0 || j < i) throw new Error(`index.html lost its ${a} marker`);
    return s.slice(0, i + a.length) + v + s.slice(j);
  };
  return put(put(shell, 'head', head(meta)), 'app', body);
}

// ---------- Lessons ----------

fs.mkdirSync(new URL('p/', root), { recursive: true });
EVERY.forEach((p, i) => {
  const prev = EVERY[i - 1], next = EVERY[i + 1], steps = stepsOf(p);
  const label = p.nonLc ? p.title : `${p.title} (LeetCode ${p.n})`;
  const data = [
    { '@type': 'LearningResource', name: label, description: desc(p), url: url(p), inLanguage: 'en', isAccessibleForFree: true,
      learningResourceType: 'Interactive walkthrough', educationalLevel: p.diff, teaches: p.topic, image: `${SITE}/og.png`,
      isPartOf: { '@type': 'WebSite', name: 'DSA Visual', url: SITE + '/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'All problems', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: p.title, item: url(p) }] },
  ];
  write(`p/${p.slug}.html`, page({ title: pageTitle(p), description: desc(p), path: `/p/${p.slug}`, type: 'article', data }, `
<article class="doc">
<p><a href="${link('/')}">All problems</a> / ${esc(p.topic)}</p>
<h1>${esc(p.title)}</h1>
<p>${p.nonLc ? "Striver's A2Z" : `LeetCode ${p.n}`} · ${p.diff} · ${esc(p.topic)} · Time ${esc(p.time)} · Space ${esc(p.space)}</p>
<p>${fmt(p.ask)}</p>
<p>Example: <code>${esc(p.input)}</code></p>
<h2>The easy way</h2>
<ol>${easyOf(p.n).map(([, t]) => `<li>${fmt(t)}</li>`).join('')}</ol>
<p><strong>Remember:</strong> ${fmt(p.idea)}</p>
<h2>C++ solution</h2>
<pre><code>${esc(cpp(p))}</code></pre>
<h2>Java solution</h2>
<pre><code>${esc(java(p))}</code></pre>
<h2>Python solution</h2>
<pre><code>${esc(p.code)}</code></pre>
<h2>Walkthrough of the example</h2>
<ol>${steps.map((s) => `<li><strong>${esc(s.title)}.</strong> ${fmt(s.text)}</li>`).join('\n')}</ol>
<p>${prev ? `Previous: <a href="${link('/p/' + prev.slug)}">${esc(prev.title)}</a>. ` : ''}${next ? `Next: <a href="${link('/p/' + next.slug)}">${esc(next.title)}</a>.` : ''}</p>
</article>`));
});

// ---------- Home ----------

const topics = TOPICS.map((t) => [t, ALL.filter((p) => p.topic === t)]).filter(([, ps]) => ps.length);
const a2zSteps = A2Z_STEPS.map((s) => [s, A2Z_ALL.filter((e) => e.step === s)]).filter(([, ps]) => ps.length);
write('index.html', page({ title: HOME_TITLE, description: HOME_DESC, path: '/', type: 'website', data: [
  { '@type': 'WebSite', name: 'DSA Visual', url: SITE + '/', description: HOME_DESC, inLanguage: 'en' },
  { '@type': 'ItemList', name: 'LeetCode 75 problems', numberOfItems: ALL.length, itemListElement: ALL.map((p) => ({ '@type': 'ListItem', position: p.pos, name: p.title, url: url(p) })) },
  { '@type': 'ItemList', name: "Striver's A2Z DSA Sheet", numberOfItems: A2Z_ALL.length, itemListElement: A2Z_ALL.map((e) => ({ '@type': 'ListItem', position: e.pos, name: e.title, url: url(e.p) })) },
] }, `
<div class="doc">
<h1>See each algorithm run, one step at a time.</h1>
<p>${HOME_DESC}</p>
<p><a href="${link('/spot')}">Spot the pattern</a>: read a short problem and pick the pattern that solves it.</p>
<h2>LeetCode 75</h2>
${topics.map(([t, ps]) => `<h3>${esc(t)}</h3>\n<ul>${ps.map((p) => `<li><a href="${link('/p/' + p.slug)}">${esc(p.title)}</a> (LeetCode ${p.n}, ${p.diff})</li>`).join('')}</ul>`).join('\n')}
<h2>Striver's A2Z DSA Sheet</h2>
${a2zSteps.map(([s, ps]) => `<h3>${esc(s)}</h3>\n<ul>${ps.map((e) => `<li><a href="${link('/p/' + e.slug)}">${esc(e.title)}</a> (${e.nonLc ? "A2Z, " : `LeetCode ${e.n}, `}${e.diff})</li>`).join('')}</ul>`).join('\n')}
</div>`));

// ---------- Spot the pattern ----------

const SPOT_DESC = `${SPOT.length} short coding problems. Read one, pick the pattern that solves it, see why the others fail, and watch it run. Free, no sign-up.`;
const bare = (s) => esc(s.replace(/\*/g, ''));
write('spot.html', page({ title: SPOT_TITLE, description: SPOT_DESC, path: '/spot', type: 'website', data: [
  { '@type': 'LearningResource', name: 'Spot the pattern', description: SPOT_DESC, url: SITE + '/spot', inLanguage: 'en', isAccessibleForFree: true, learningResourceType: 'Quiz', teaches: 'Choosing the right algorithm pattern' },
] }, `
<div class="doc">
<p><a href="${link('/')}">All problems</a></p>
<h1>Spot the pattern</h1>
<p>${SPOT_DESC}</p>
${TOPICS.filter((t) => SPOT.some((z) => z.t === t)).map((t) => `<h2>${esc(t)}</h2>\n${SPOT.filter((z) => z.t === t).map((z) => `<p>${bare(z.q)}</p>\n<p><strong>Why ${esc(t)}:</strong> ${bare(z.why)} <a href="${link('/p/' + z.see)}">See it run</a>.</p>`).join('\n')}`).join('\n')}
</div>`));

// ---------- Files for crawlers and AI agents ----------

write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[SITE + '/', SITE + '/spot', ...EVERY.map(url)].map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);

const intro = `# DSA Visual, Step by Step\n\n> ${HOME_DESC}\n\nEach lesson has a short plain-English explanation, a C++, Java and Python solution, time and space complexity, and a step-by-step run of an example. Add \`#4\` to a lesson address to open its fourth step. An independent study aid, not affiliated with LeetCode.\n`;
write('llms.txt', `${intro}\nEverything in one file: ${SITE}/llms-full.txt\n\nPractice choosing a pattern: ${SITE}/spot\n\n# LeetCode 75\n\n${topics.map(([t, ps]) => `## ${t}\n\n${ps.map((p) => `- [${p.title}](${url(p)}): LeetCode ${p.n}, ${p.diff}. ${plain(p.idea)}`).join('\n')}`).join('\n\n')}\n\n# Striver's A2Z DSA Sheet\n\n${a2zSteps.map(([s, ps]) => `## ${s}\n\n${ps.map((e) => `- [${e.title}](${url(e.p)}): ${e.nonLc ? "A2Z" : `LeetCode ${e.n}`}, ${e.diff}. ${plain(e.p.idea)}`).join('\n')}`).join('\n\n')}\n`);
write('llms-full.txt', `${intro}\n${EVERY.map((p) => `## ${p.title}${p.nonLc ? '' : ` (LeetCode ${p.n})`}

Page: ${url(p)}
Topic: ${p.topic}. Difficulty: ${p.diff}. Time: ${p.time}. Space: ${p.space}.

${p.ask}

Example: \`${p.input}\`

${easyOf(p.n).map(([, t], k) => `${k + 1}. ${t}`).join('\n')}

Key idea: ${p.idea}

\`\`\`cpp
${cpp(p)}
\`\`\`

\`\`\`java
${java(p)}
\`\`\`

\`\`\`python
${p.code}
\`\`\``).join('\n\n')}\n`);

console.log(`${EVERY.length} lesson pages (${ALL.length} LeetCode 75, ${A2Z_ALL.length} Striver A2Z), sitemap, robots.txt, llms.txt and llms-full.txt written`);
