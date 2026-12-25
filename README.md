# DSA Visual, Step by Step

See each algorithm run, one step at a time. Interactive animated walkthroughs in C++, Java, and Python for **LeetCode 75** and **Striver's A2Z DSA Sheet** (including all LeetCode and non-LeetCode entries).

**Live site: [www.siddharthsaini.com/dsa-visual](https://www.siddharthsaini.com/dsa-visual/)**

[![Container With Most Water, played step by step: water fills between two walls, and the lesson asks which wall to move](docs/water.gif)](https://www.leet-visual.app/p/container-with-most-water)

Try a lesson: [Container With Most Water](https://www.leet-visual.app/p/container-with-most-water) · [Reverse Linked List](https://www.leet-visual.app/p/reverse-linked-list) · [Move Zeroes](https://www.leet-visual.app/p/move-zeroes) · [Number of Provinces](https://www.leet-visual.app/p/number-of-provinces) · [Daily Temperatures](https://www.leet-visual.app/p/daily-temperatures)

## Screenshots

**A lesson.** The scene, the plain-English steps and the running line of code move together.

[![Daily Temperatures: thermometers, the stack of waiting days, and the answers](docs/lesson.png)](https://www.leet-visual.app/p/daily-temperatures#7)

**Spot the pattern.** Read a short problem, pick the trick that solves it, and watch it run.

[![Spot the pattern: the clue words light up, a wrong pick is explained, and a sliding window runs next to it](docs/spot.png)](https://www.leet-visual.app/spot)

**Build the code.** Put the mixed-up lines in order. After every line, your unfinished code really runs, so you see what is still missing.

[![Build the code: the lines of Non-overlapping Intervals in order, and the intervals next to them](docs/build.png)](https://www.leet-visual.app/p/non-overlapping-intervals#build)

**Home page.** All 75 lessons by topic, with your progress.

[![Home page with an animated preview and the Spot the pattern card](docs/home.png)](https://www.leet-visual.app/)

| Dark mode | Phone |
| --- | --- |
| [<img src="docs/lesson-dark.png" alt="Number of Provinces in dark mode" width="620">](https://www.leet-visual.app/p/number-of-provinces#4) | [<img src="docs/phone.png" alt="Koko Eating Bananas on a phone" width="190">](https://www.leet-visual.app/p/koko-eating-bananas#3) |

## What you get

- **Animated 3D scenes.** Blocks swap places, pointers slide, values fly to where they land, and links turn around. Drag with the mouse to turn the scene.
- **Guess the next move.** Every lesson pauses two or three times and asks what happens next. The code and hints stay covered until you ask for them.
- **Spot the pattern.** 105 short problems, 5 for each of 21 patterns. Pick the pattern, see the clue words, and learn why the others fail.
- **Build the code.** Every lesson has a puzzle: tap its lines in the right order, in Java or Python. Two lines do not belong, and a wrong pick says why.
- **Real objects.** Water fills the container, asteroids blow up, arrows pop balloons, and thermometers show the temperature. The camera moves closer when there is less to show.
- **The easy way.** Every solution is explained in 2 to 4 plain sentences, and the one that is running lights up.
- **Java and Python.** Switch at any time; the running line is highlighted in both. Java is the default.
- **Your pace.** Step by hand or press Play, replay a step, and pick a speed from 0.5× to 2×.
- **Progress.** Finished lessons are remembered in your browser. There is no account.
- **Dark mode**, phone layout, and support for the "reduce motion" system setting.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `→` / `←` | Next / previous step |
| `Space` | Play or pause |
| `R` | Back to the first step |
| `Ctrl K` | Search problems |

## Run it locally

It is plain HTML, CSS and JavaScript: no build step and nothing to install to run it. JavaScript modules need a web server, so opening `index.html` directly will not work. With Node.js:

```sh
npx serve -l 4375 .
```

Then open http://localhost:4375. The analytics script only exists on Vercel, so a 404 for `/_vercel/insights/script.js` is normal locally.

## How it is built

| File | What it does |
| --- | --- |
| `index.html`, `styles.css` | Page shell and all styling |
| `js/catalog.js` | The ordered lesson list and shared text helpers |
| `js/app.js` | Home page, lesson page, routing, playback, progress |
| `js/iso.js` | Draws the 3D scene on a canvas and animates between steps |
| `js/skins.js` | Real-looking objects for the scene: water, flowers, asteroids, oranges, bananas, houses, candies, thermometers, hills, balloons, hedges, locked rooms |
| `js/quiz.js` | The "guess the next move" questions, by problem number |
| `js/spot.js` | "Spot the pattern": the problems, the clue words and why the other patterns fail |
| `js/spot-page.js` | The page at `/spot` that plays them |
| `js/build.js` | "Build the code": the mixed-up lines, the hints and the traps, by problem number |
| `js/build-run.js` | Runs a solution with some lines missing and turns the run into scenes |
| `js/pyrun.js` | The tiny Python runner behind it |
| `js/build-page.js` | The page at `/p/<name>#build` that plays them |
| `js/visits.js` | Cookieless visit counts with PostHog, on the live site only |
| `js/trace.js` | Helpers a lesson uses to record its steps |
| `js/problems/p1.js` to `p5.js` | The 75 problems: text, Python solution, and the run that produces the steps |
| `js/java.js` | Java solutions, by problem number |
| `js/easy.js` | The plain-English sentences, by problem number |
| `tools/build-pages.mjs` | Writes the pages for search engines and AI agents (see below) |

Each lesson really runs its algorithm in JavaScript and records a step whenever something worth showing happens:

```js
t('Swap forward', 'Text for this step.', 5, arr('nums', nums, { ptr: { w, r }, hi: { [w]: 'ok' } }));
//  title          explanation          line  what to draw
```

The line number refers to the **Python** solution. Three other files follow those numbers:

- In `js/java.js`, a comment such as `//@5` at the end of a line links it to Python line 5. These comments are hidden on the site.
- In `js/easy.js`, each sentence is stored with the last Python line it covers.

- In `js/build.js`, each mixed-up line and each trap is stored with its Python line.

If you change a Python solution, update those files as well, then run `node tools/check-build.mjs all`. It checks that every finished puzzle gives the right answer, that every trap really fails, and that no two mixed-up lines could trade places.

## Pages for search engines and AI agents

Every lesson has its own address, such as `/p/move-zeroes`, and its full text and code are in the HTML, so it can be read without running JavaScript. After changing a lesson, a "Spot the pattern" problem, or `index.html`, run:

```sh
node tools/build-pages.mjs
```

It rewrites `p/*.html`, `spot.html`, the marked parts of `index.html`, `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt`. Do not edit those by hand. If the site moves to another domain, change `SITE` at the top of that script first.

## Contributing

Fixes, clearer explanations and new ideas are welcome.

1. For a mistake or an idea, [open an issue](https://github.com/pptyasar/leet-visual/issues).
2. For a change, fork the repository, edit, and check the lesson locally.
3. Run `node tools/build-pages.mjs`, commit the result too, and open a pull request.

## Deploy

Vercel deploys every push to `main`. Page views are counted with Vercel Web Analytics and PostHog, one per lesson opened. PostHog also records how long a visit lasts and which step a lesson was left at. It uses no cookies, and it only runs on the live domain, so forks and local copies send nothing.

## Note

An independent study aid, not affiliated with LeetCode. Problem names refer to the LeetCode 75 study plan; the explanations are original.

## License

[MIT](LICENSE)
