// Draws my last 12 months on GitHub as a snake hunt. No dependencies.
// node trace.mjs <output folder> [saved API answer, for a test without network]
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname, [out = 'out', saved] = process.argv.slice(2);
const login = process.env.GITHUB_REPOSITORY_OWNER;
const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{
  totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}}}}}`;

async function calendar() {
  if (saved) return JSON.parse(fs.readFileSync(saved, 'utf8'));
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'trace' },
    body: JSON.stringify({ query, variables: { login } }),
  });
  if (!r.ok) throw new Error(`GitHub API answered ${r.status}`);
  return r.json();
}

const answer = await calendar();
const cal = answer.data?.user?.contributionsCollection?.contributionCalendar;
if (!cal) throw new Error('No calendar in the answer: ' + JSON.stringify(answer.errors ?? answer).slice(0, 300));

const GREEN = { FIRST_QUARTILE: '#0c5a27', SECOND_QUARTILE: '#0d8a37', THIRD_QUARTILE: '#08c23f', FOURTH_QUARTILE: '#00ff46' };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const BODY = 8;                                    // length of the snake in cells
const n = v => String(+v.toFixed(2));

/** Shortest way on the grid from `from` to the first cell that `hit` accepts. `wall` cells are closed. */
function walk(from, hit, wall, W) {
  const key = ([x, y]) => x * 7 + y, seen = new Map([[key(from), null]]), queue = [from];
  while (queue.length) {
    const c = queue.shift();
    if (c !== from && hit(c)) { const way = []; for (let p = c; p !== from; p = seen.get(key(p))) way.unshift(p); return way; }
    for (const [dx, dy] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
      const q = [c[0] + dx, c[1] + dy];
      if (q[1] < 0 || q[1] > 6 || q[0] < -1 || q[0] > W + BODY + 2 || seen.has(key(q)) || wall.has(key(q))) continue;
      seen.set(key(q), c); queue.push(q);
    }
  }
  return null;
}

/** Cell by cell route: in from the left, over every active day, out on the right. */
function route(food, W) {
  const key = ([x, y]) => x * 7 + y, left = new Set(food.map(key)), way = [];
  for (let x = -BODY - 2; x <= -1; x++) way.push([x, 3]);
  const go = hit => {
    const head = way.at(-1), wall = new Set(way.slice(-BODY, -1).map(key));
    const step = walk(head, hit, wall, W) ?? walk(head, hit, new Set([key(way.at(-2))]), W);
    if (!step) throw new Error('The snake is stuck');
    for (const c of step) { way.push(c); left.delete(key(c)); }
  };
  while (left.size) go(c => left.has(key(c)));
  go(c => c[0] === W + BODY + 2);
  return way;
}

function draw({ frame, weeks: count, x0, y0, pitch, cell, label }) {
  const weeks = cal.weeks.slice(-count), W = weeks.length, at = ([x, y]) => [x0 + x * pitch + pitch / 2, y0 + y * pitch + pitch / 2];
  const days = weeks.flatMap((w, x) => w.contributionDays.map(d => ({ ...d, x, y: d.weekday }))), food = days.filter(d => d.contributionCount > 0);
  const way = route(food.map(d => [d.x, d.y]), W), steps = way.length - 1;
  const ms = Math.min(95, Math.max(45, 26000 / steps)), D = steps * ms, pc = i => n(i / steps * 100);

  // turns are the only points the path needs
  let move = '', turn = '', last = '';
  way.forEach((c, i) => {
    const next = way[i + 1] ?? c, dir = [next[0] - c[0], next[1] - c[1]].join();
    if (dir === last && i < steps) return;
    const [x, y] = at(c); move += `${pc(i)}%{transform:translate(${n(x)}px,${n(y)}px)}`;
    if (i < steps) turn += `${pc(i)}%{transform:rotate(${{ '1,0': 0, '0,1': 90, '-1,0': 180, '0,-1': 270 }[dir]}deg)}`;
    last = dir;
  });

  const when = new Map(); way.forEach(([x, y], i) => { const k = x + ',' + y; if (!when.has(k)) when.set(k, i); });
  const off = (pitch - cell) / 2; let cells = '', bites = '';
  for (const d of days) {
    const box = `x="${n(x0 + d.x * pitch + off)}" y="${n(y0 + d.y * pitch + off)}" width="${cell}" height="${cell}" rx="${n(cell * .14)}"`;
    const color = GREEN[d.contributionLevel];
    if (!d.contributionCount) { cells += `<rect ${box} fill="#1a1a1e"/>`; continue; }
    const i = when.get(d.x + ',' + d.y), a = i / steps * 100;
    bites += `@keyframes e${i}{0%,${n(a)}%{fill:${color}}${n(a + .25)}%{fill:#fff}${n(a + 1.6)}%,97.5%{fill:#3d0e14}100%{fill:${color}}}`;
    cells += `<rect class="f" style="animation-name:e${i}" ${box} fill="${color}"/>`;
  }

  // the bar under the grid grows with every contribution that is eaten
  const total = food.reduce((s, d) => s + d.contributionCount, 0); let sum = 0, bar = '0%{transform:scaleX(0)}';
  for (const d of [...food].sort((a, b) => when.get(a.x + ',' + a.y) - when.get(b.x + ',' + b.y))) { sum += d.contributionCount; bar += `${pc(when.get(d.x + ',' + d.y))}%{transform:scaleX(${n(sum / total)})}`; }

  let names = '', free = -9;
  weeks.forEach((w, x) => {
    const m = +w.contributionDays[0].date.slice(5, 7), before = x ? +weeks[x - 1].contributionDays[0].date.slice(5, 7) : m;
    if (m !== before && x - free > 2 && x < W - 2) { names += `<text x="${n(x0 + x * pitch + off)}" y="${n(y0 - label * .55)}" font-size="${label}" fill="#8b8b91">${MONTHS[m - 1]}</text>`; free = x; }
  });

  // four beads per cell make a smooth body; it gets thinner and darker to the tail
  const beads = BODY * 4, mix = (a, b, t) => Math.round(a + (b - a) * t); let snake = '';
  for (let i = beads; i > 0; i--) {
    const t = i / beads, r = pitch * (.43 - .27 * t);
    snake += `<g class="s" style="animation-delay:${n(i * ms / 4)}ms"><circle r="${n(r)}" fill="rgb(${mix(230, 92, t)},${mix(57, 16, t)},${mix(70, 26, t)})"/></g>`;
  }
  const u = pitch / 17.5;
  snake += `<g class="s"><g class="d"><path class="t" d="M${n(8 * u)} 0h${n(6 * u)}m0 0l${n(3.4 * u)} ${n(-2.6 * u)}m${n(-3.4 * u)} ${n(2.6 * u)}l${n(3.4 * u)} ${n(2.6 * u)}" fill="none" stroke="#ff8a93" stroke-width="${n(1.5 * u)}"/>`
    + `<path d="M${n(-8 * u)} ${n(-7.4 * u)}H${n(1.5 * u)}Q${n(10.5 * u)} ${n(-5.5 * u)} ${n(10.5 * u)} 0T${n(1.5 * u)} ${n(7.4 * u)}H${n(-8 * u)}Z" fill="#ff4a58"/>`
    + [-1, 1].map(s => `<ellipse cx="${n(2.4 * u)}" cy="${n(s * 4 * u)}" rx="${n(2.7 * u)}" ry="${n(2 * u)}" fill="#ffe14d"/><rect x="${n(1.7 * u)}" y="${n(s * 4 * u - 1.8 * u)}" width="${n(1.4 * u)}" height="${n(3.6 * u)}" rx="${n(.7 * u)}" fill="#0a0a0b"/>`).join('') + '</g></g>';

  const css = `.s{animation:p ${n(D)}ms linear infinite both}@keyframes p{${move}}.d{animation:d ${n(D)}ms steps(1,end) infinite}@keyframes d{${turn}}`
    + `.f{animation:${n(D)}ms linear infinite}${bites}.pb{transform-box:fill-box;transform-origin:left;animation:b ${n(D)}ms steps(1,end) infinite}@keyframes b{${bar}}`
    + `.t{animation:t 1.3s steps(1,end) infinite}@keyframes t{0%,62%{opacity:0}63%,100%{opacity:1}}`;
  const grid = `<clipPath id="gr"><rect x="${n(x0 - 1)}" y="${n(y0 - pitch * .3)}" width="${n(W * pitch + 2)}" height="${n(7.6 * pitch)}"/></clipPath>${names}${cells}<g class="mv" clip-path="url(#gr)">${snake}</g>`;

  const all = cal.weeks.flatMap(w => w.contributionDays), now = new Date();
  const fill = {
    CSS: css, GRID: grid, TOTAL: cal.totalContributions.toLocaleString('en-US'), DAYS: all.filter(d => d.contributionCount).length,
    BEST: Math.max(...all.map(d => d.contributionCount)), DATE: `${now.getUTCDate()} ${MONTHS[now.getUTCMonth()]} ${now.getUTCFullYear()}`,
  };
  return [fs.readFileSync(path.join(here, frame), 'utf8').replace(/%(CSS|GRID|TOTAL|DAYS|BEST|DATE)%/g, (_, k) => fill[k]), steps, D];
}

fs.mkdirSync(out, { recursive: true });
for (const [name, layout] of Object.entries({
  'trace.svg': { frame: 'frame.svg', weeks: 53, x0: 36, y0: 174, pitch: 17.5, cell: 13.5, label: 13 },
  'trace-m.svg': { frame: 'frame-m.svg', weeks: 30, x0: 44, y0: 312, pitch: 30.66, cell: 24, label: 30 },
})) {
  const [svg, steps, ms] = draw(layout);
  fs.writeFileSync(path.join(out, name), svg);
  console.log(name, Math.round(svg.length / 1024) + ' KB', steps + ' steps', (ms / 1000).toFixed(1) + ' s');
}
