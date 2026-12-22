/* Turns the engine's plain data into pictures (SVG text). */
const Draw = (() => {
  const { SIDES, CELLS } = Engine, P = n => n.toFixed(1);
  const poly = (k, R = 40, turn = -90) => 'M' + Array.from({ length: k }, (_, i) => { const a = (turn + i * 360 / k) * Math.PI / 180; return P(R * Math.cos(a)) + ' ' + P(R * Math.sin(a)); }).join('L') + 'Z';
  const star = () => 'M' + Array.from({ length: 10 }, (_, i) => { const a = (-90 + i * 36) * Math.PI / 180, r = i % 2 ? 18 : 42; return P(r * Math.cos(a)) + ' ' + P(r * Math.sin(a)); }).join('L') + 'Z';
  const PATH = {
    circle: 'M-37 0a37 37 0 1 0 74 0a37 37 0 1 0 -74 0Z', square: 'M-33 -33H33V33H-33Z', triangle: 'M0 -38L40 32L-40 32Z', pentagon: poly(5), hexagon: poly(6, 40, 0), octagon: poly(8, 40, 22.5),
    rhombus: 'M0 -44L29 0L0 44L-29 0Z', star: star(), plus: 'M-13 -38H13V-13H38V13H13V38H-13V13H-38V-13H-13Z', heart: 'M0 36C-60 -4 -34 -48 0 -20C34 -48 60 -4 0 36Z', semi: 'M-40 18A40 40 0 0 1 40 18Z', arrow: 'M0 -42L30 -8H12V40H-12V-8H-30Z',
  };
  for (const [k, c] of Object.entries(CELLS)) {
    const w = Math.max(...c.map(p => p[0])) + 1, h = Math.max(...c.map(p => p[1])) + 1, u = 68 / Math.max(w, h, 3), on = (x, y) => c.some(p => p[0] === x && p[1] === y);
    /* walk the outer edge so the shape has no inside lines */
    const E = {}; for (const [x, y] of c) { if (!on(x, y - 1)) E[[x, y]] = [x + 1, y]; if (!on(x + 1, y)) E[[x + 1, y]] = [x + 1, y + 1]; if (!on(x, y + 1)) E[[x + 1, y + 1]] = [x, y + 1]; if (!on(x - 1, y)) E[[x, y + 1]] = [x, y]; }
    const s = Object.keys(E)[0]; let p = s, o = []; do { o.push(p.split(',').map(Number)); p = String(E[p]); } while (p !== s);
    PATH[k] = 'M' + o.map(([x, y]) => P((x - w / 2) * u) + ' ' + P((y - h / 2) * u)).join('L') + 'Z';
  }
  const FILLS = ['#fff', '#a9acb8', '#22222e', 'url(#stripes)'];
  const shape = (s, f, x, y, k, r = 0, m = 0, w = 3) => `<path d="${PATH[s]}" transform="translate(${x} ${y}) rotate(${r}) scale(${m ? -k : k} ${k})" fill="${FILLS[f]}" stroke="#22222e" stroke-width="${w / k}" stroke-linejoin="round"/>`;
  const SPOT = { 1: [[50, 50, 1]], 2: [[27, 50, .52], [73, 50, .52]], 3: [[50, 27, .5], [26, 72, .5], [74, 72, .5]], 4: [[27, 27, .5], [73, 27, .5], [27, 73, .5], [73, 73, .5]], 5: [[23, 23, .42], [77, 23, .42], [50, 50, .42], [23, 77, .42], [77, 77, .42]], 6: [[20, 30, .4], [50, 30, .4], [80, 30, .4], [20, 72, .4], [50, 72, .4], [80, 72, .4]] };
  const DOTS = n => { const rows = { 1: [1], 2: [2], 3: [1, 2], 4: [2, 2], 5: [2, 3], 6: [3, 3], 7: [2, 3, 2], 8: [3, 2, 3], 9: [3, 3, 3], 10: [3, 4, 3] }[n]; return rows.flatMap((k, i) => Array.from({ length: k }, (_, j) => [(j - (k - 1) / 2) * 13, (i - (rows.length - 1) / 2) * 13])); };
  const PT = i => [18 + (i % 3) * 32, 18 + (i / 3 | 0) * 32];
  const SEG = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8], [0, 4], [2, 4], [6, 4], [8, 4]];
  const pts = p => p.map(q => q.map(P).join(',')).join(' '), mid = p => [0, 1].map(k => p.reduce((s, q) => s + q[k], 0) / p.length);
  const svg = (body, label, box = '0 0 100 100') => `<svg viewBox="${box}" role="img" aria-label="${label}">${body}</svg>`;
  const HOLE = (x, y) => `<circle cx="${x}" cy="${y}" r=".38" fill="#22222e"/>`;
  function figure(g) {
    if (g.k === 'f') {
      if (g.n > 1) return svg(SPOT[g.n].map(([x, y, k]) => shape(g.s, g.f, x, y, k)).join(''), 'figure');
      const k = g.z ? 1.08 : .62; return svg(shape(g.s, g.f, 50, 50, k, g.r, g.m) + (g.is ? shape(g.is, g.if, 50, g.s === 'pentagon' ? 51 : 50, k * .4, 0, 0, 2.6) : ''), 'figure');
    }
    if (g.k === 'd') { const tri = g.s === 'triangle'; return svg(shape(g.s, 0, 50, 50, tri ? 1.2 : 1.12) + DOTS(g.c).map(([x, y]) => `<circle cx="${50 + x * (tri ? .8 : 1)}" cy="${(tri ? 67 : 50) + y * (tri ? .8 : 1)}" r="${tri ? 4 : 4.6}" fill="#22222e"/>`).join(''), 'figure'); }
    if (g.k === 'p') {
      const f = i => g.on.includes(i) ? FILLS[1] : '#fff', st = 'stroke="#22222e" stroke-width="2.6" stroke-linejoin="round"'; let o = '';
      if (g.s === 'circle') for (let i = 0; i < g.p; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / g.p, b = a + 2 * Math.PI / g.p, c = t => P(50 + 42 * Math.cos(t)) + ' ' + P(50 + 42 * Math.sin(t)); o += `<path d="M50 50L${c(a)}A42 42 0 0 1 ${c(b)}Z" fill="${f(i)}" ${st}/>`; }
      else if (g.s === 'bar') for (let i = 0; i < g.p; i++) o += `<rect x="${P(6 + i * 88 / g.p)}" y="28" width="${P(88 / g.p)}" height="44" fill="${f(i)}" ${st}/>`;
      else for (let i = 0, c = g.p / 2; i < g.p; i++) o += `<rect x="${P(10 + (i % c) * 80 / c)}" y="${10 + (i / c | 0) * 40}" width="${P(80 / c)}" height="40" fill="${f(i)}" ${st}/>`;
      return svg(o, 'figure');
    }
    if (g.k === 'l') return svg(Array.from({ length: 9 }, (_, i) => PT(i)).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#a9acb8"/>`).join('') + g.v.map(i => { const [a, b] = SEG[i].map(PT); return `<path d="M${a}L${b}" stroke="#22222e" stroke-width="5" stroke-linecap="round"/>`; }).join(''), 'figure');
    if (g.k === 'h') return svg(`<rect width="8" height="8" fill="#fff" stroke="#22222e" stroke-width=".12"/>` + g.v.map(i => HOLE(i % 8 + .5, (i >> 3) + .5)).join(''), `${g.v.length} holes`, '-.3 -.3 8.6 8.6');
  }
  function folds(st) {
    const box = '-.4 -.4 8.8 8.8', ghost = '<rect width="8" height="8" fill="none" stroke="#9a9dab" stroke-width=".09" stroke-dasharray=".28 .22"/>', paper = (p, c) => `<polygon points="${p.map(q => q.map(n => +n.toFixed(2))).join(' ')}" fill="${c}" stroke="#22222e" stroke-width=".12" stroke-linejoin="round"/>`;
    const step = st.v.map((f, i) => { const [a, b] = [mid(f.o), mid(f.b)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), c = [(a[0] + b[0]) / 2 - dy * .28, (a[1] + b[1]) / 2 + dx * .28], t = Math.atan2(b[1] - c[1], b[0] - c[0]), w = k => [b[0] - .62 * Math.cos(t + k), b[1] - .62 * Math.sin(t + k)].map(n => +n.toFixed(2)); return `<figure>${svg(ghost + paper(f.a, '#fff') + paper(f.b, '#ffdf8a') + (L > .4 ? `<path d="M${a}Q${c} ${b}" fill="none" stroke="#d6293e" stroke-width=".17"/><polygon points="${b} ${w(.5)} ${w(-.5)}" fill="#d6293e"/>` : ''), `Fold ${i + 1}`, box)}<figcaption>Fold ${i + 1}</figcaption></figure>`; });
    return step.join('') + `<figure>${svg(ghost + paper(st.v.at(-1).a, '#fff') + st.p.map(([x, y]) => HOLE(x, y)).join(''), 'Punch', box)}<figcaption>Punch</figcaption></figure>`;
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const sym = s => esc(s).replace(/D/g, '<i class="dia"></i>').replace(/O/g, '<i class="cir"></i>').replace(/\?/g, '<b class="q">?</b>');
  const math = s => s.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−').replace(/([+×÷−=])/g, ' $1 ');
  const tile = g => `<span class="tile">${figure(g)}</span>`, hole = '<span class="tile want">?</span>';
  function stim(s) {
    if (s.k === 'series') return `<div class="nums">${s.v.map(x => `<span>${x}</span>`).join('')}<b class="q">?</b></div>`;
    if (s.k === 'pairs') return `<div class="pairs">${s.v.map(([a, b]) => `<span><em>${esc(a)}</em> → ${b === '?' ? '<b class="q">?</b>' : `<em>${esc(b)}</em>`}</span>`).join('')}</div>`;
    if (s.k === 'eq') return `<div class="eqs">${s.v.map(e => `<span>${sym(math(e))}</span>`).join('')}</div>`;
    if (s.k === 'grid') return `<div class="grid" style="--c:${s.v[0].length}">${s.v.map(r => r.map(tile).join('')).join('') + hole}</div>`;
    if (s.k === 'row') return `<div class="row">${s.v.map(tile).join('')}</div>`;
    if (s.k === 'words') return `<div class="words">${s.v.map(w => `<span>${esc(w)}</span>`).join('')}</div>`;
    if (s.k === 'text') return `<p class="sent">${esc(s.v).replace(/___/g, '<u aria-label="blank"></u>')}</p>`;
    if (s.k === 'fold') return `<div class="folds">${folds(s)}</div>`;
  }
  const OP = { '*': '×', '/': '÷', '-': '−', '+': '+', '=': '=' };
  const why = q => q.stim.k !== 'eq' ? esc(q.why) : esc(q.why).replace(/(?<=[\d)]) ?([*\/+=-]) ?(?=[\d(])/g, (_, o) => ` ${OP[o]} `).replace(/\bD\b/g, '<i class="dia"></i>').replace(/\bO\b/g, '<i class="cir"></i>');
  return { stim, opt: o => o.t !== undefined ? `<span class="t">${esc(o.t)}</span>` : tile(o), why, esc };
})();
