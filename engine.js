/* Question engine. No page access in here, so it can be tested by itself.
   Every generator returns plain data: {type,fam,prompt,stim,opts,ans,why,sig,soft}
   sig  = what makes the question "the same question" (never repeats on this device)
   soft = the idea behind it (never repeats inside one test) */
const Engine = (() => {
  const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[int(0, a.length - 1)];
  const chance = p => Math.random() < p;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const mod = (a, n) => ((a % n) + n) % n;

  /* Put the right answer among four different wrong ones. Null if there are not enough. */
  function choose(right, wrongs, key) {
    const seen = new Set([key(right)]), w = [];
    for (const x of wrongs) { const k = key(x); if (!seen.has(k)) { seen.add(k); w.push(x); } if (w.length === 4) break; }
    if (w.length < 4) return null;
    const ans = int(0, 4); w.splice(ans, 0, right);
    return { opts: w, ans };
  }

  /* ---------- Number series ---------- */
  const NICE = { 1: ['', '', '', ''], 2: ['', '½'], 4: ['', '¼', '½', '¾'] };
  const show = (n, den) => den === 10 ? (n / 10).toFixed(1) : den === 1 ? String(n)
    : (Math.floor(n / den) || (n % den ? '' : '0')) + NICE[den][n % den];

  /* Every simple rule that explains the numbers shown, and what each says comes next.
     A series is used only when all of them agree. */
  function seriesPredictions(s) {
    const n = s.length, last = s[n - 1], out = new Set(), d = s.slice(1).map((x, i) => x - s[i]), m = d.length;
    const same = a => a.every(x => x === a[0]);
    const nextSimple = a => {
      const r = [], dd = a.slice(1).map((x, i) => x - a[i]);
      if (a.length >= 3 && same(dd)) r.push(a.at(-1) + dd[0]);
      if (a.length >= 3 && a.every(x => x !== 0)) { const q = a[1] / a[0]; if (a.slice(1).every((x, i) => x === a[i] * q)) r.push(a.at(-1) * q); }
      return r;
    };
    nextSimple(s).forEach(x => out.add(x));
    if (m >= 4 && d.every((x, i) => i < 2 || x === d[i - 2])) out.add(last + d[m - 2]);
    if (m >= 5 && d.every((x, i) => i < 3 || x === d[i - 3])) out.add(last + d[m - 3]);
    if (m >= 3) nextSimple(d).forEach(x => out.add(last + x));
    if (n >= 4 && s[1] !== s[0]) {
      const a = (s[2] - s[1]) / (s[1] - s[0]), b = s[1] - a * s[0];
      if ([2, 3, 4, 5, .5].includes(a) && s.slice(1).every((x, i) => x === a * s[i] + b)) out.add(a * last + b);
    }
    if (m >= 4) {
      const ops = (st) => {
        const r = [], idx = []; for (let i = st; i < m; i += 2) idx.push(i);
        if (idx.length < 2) return r;
        if (idx.every(i => d[i] === d[idx[0]])) r.push(x => x + d[idx[0]]);
        if (idx.every(i => s[i] !== 0)) { const q = s[idx[0] + 1] / s[idx[0]]; if (idx.every(i => s[i + 1] === s[i] * q)) r.push(x => x * q); }
        return r;
      };
      const next = ops(m % 2), other = ops((m + 1) % 2);
      if (other.length) next.forEach(f => out.add(f(last)));
      const sg = d.map((x, i) => i % 2 ? -x : x);
      if (same(sg.map(Math.sign)) && sg[0]) nextSimple(sg).forEach(x => out.add(last + (m % 2 ? -x : x)));
    }
    if (n >= 5 && s.every((x, i) => i < 2 || x === s[i - 1] + s[i - 2])) out.add(last + s[n - 2]);
    if (n >= 6) {
      const A = s.filter((_, i) => i % 2 === n % 2), B = s.filter((_, i) => i % 2 !== n % 2);
      if (nextSimple(B).length) nextSimple(A).forEach(x => out.add(x));
    }
    return [...out];
  }
  const run = (start, n, f) => { const s = [start]; for (let i = 0; i < n; i++) s.push(f(s[i], i, s)); return s; };
  const SER = {
    step: { d: [1, 2], g() { const k = int(4, 19) * pick([1, -1]), a = k > 0 ? int(3, 60) : int(-k * 5 + 3, -k * 5 + 60); return { s: run(a, 5, x => x + k), id: k, why: `${k > 0 ? 'Add' : 'Subtract'} ${Math.abs(k)} each time.` }; } },
    twoAdds: { d: [1, 3], g() { const a = int(2, 14), b = int(2, 14); if (a === b) return; return { s: run(int(3, 40), 6, (x, i) => x + (i % 2 ? b : a)), id: a + ',' + b, why: `The steps take turns: +${a}, then +${b}.` }; } },
    upDown: { d: [2, 4], g() { const a = int(5, 20), b = int(2, 15); if (a === b) return; const st = int(12, 60), f = chance(.5); return { s: run(st, 6, (x, i) => x + ((i % 2 === 0) === f ? a : -b)), id: a + ',-' + b + f, why: f ? `The steps take turns: +${a}, then −${b}.` : `The steps take turns: −${b}, then +${a}.` }; } },
    growing: { d: [2, 4], g() { const a = int(1, 9), k = int(1, 6), up = chance(.6), n = 5, st = up ? int(1, 30) : int(70, 140); return { s: run(st, n, (x, i) => x + (up ? 1 : -1) * (a + k * i)), id: a + ',' + k + up, why: `The amount ${up ? 'added' : 'subtracted'} goes up by ${k} each time: ${a}, ${a + k}, ${a + 2 * k}, and so on.` }; } },
    times: { d: [2, 3], g() { const q = pick([2, 3]), n = q === 2 ? 5 : 4, a = int(2, q === 2 ? 13 : 7); let s = run(a, n, x => x * q); const down = chance(.5); if (down) s = s.reverse(); return { s, id: q + ',' + a + down, why: `Each number is ${down ? 'divided' : 'multiplied'} by ${q}.` }; } },
    parts: { d: [3, 4], g() { const den = pick([2, 4, 4, 10]), a = int(1, den === 10 ? 19 : 9), b = chance(.5) ? a : int(1, den === 10 ? 19 : 9); if (a % den === 0 && b % den === 0) return; return { den, s: run(int(1, 30), a === b ? 5 : 6, (x, i) => x + (i % 2 ? b : a)), id: [den, a, b], why: a === b ? `Add ${show(a, den)} each time.` : `The steps take turns: +${show(a, den)}, then +${show(b, den)}.` }; } },
    timesPlus: { d: [3, 5], g() { const q = pick([2, 2, 3]), c = int(1, 9) * pick([1, -1]), a = int(2, 12); return { s: run(a, 5, x => x * q + c), id: q + ',' + c, why: `Multiply by ${q}, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}, every time.` }; } },
    timesTurns: { d: [3, 5], g() { const c = int(2, 12) * pick([1, -1]), f = chance(.5), q = pick([2, 2, 3]); return { s: run(int(3, 14), q === 3 ? 5 : 6, (x, i) => (i % 2 === 0) === f ? x * q : x + c), id: [q, c, f], why: `The steps take turns: ×${q} and ${c > 0 ? '+' : '−'}${Math.abs(c)}.` }; } },
    threeSteps: { d: [3, 5], g() { const k = [int(2, 15), int(2, 15), -int(2, 12)]; if (chance(.4)) k[2] = -k[2]; const o = shuffle(k); if (uniq(o).length < 3) return; return { s: run(int(8, 40), 7, (x, i) => x + o[i % 3]), id: o, why: `Three steps repeat: ${o.map(x => (x > 0 ? '+' : '−') + Math.abs(x)).join(', ')}.` }; } },
    twoLists: { d: [3, 5], g() { const a = int(2, 12) * pick([1, -1]), b = int(2, 12) * pick([1, 1, -1]); if (a === b) return; const x = a < 0 ? int(45, 80) : int(2, 40), y = b < 0 ? int(45, 80) : int(2, 40), n = pick([6, 7]); const s = []; for (let i = 0; i <= n; i++) s.push(i % 2 ? y + b * (i - 1) / 2 : x + a * i / 2); const w = k => `${k > 0 ? 'adds' : 'subtracts'} ${Math.abs(k)}`; return { s, id: [a, b], why: `Two lists are mixed together. The 1st, 3rd, 5th numbers form a list that ${w(a)}. The 2nd, 4th, 6th form a list that ${w(b)}.` }; } },
    addLastTwo: { d: [4, 5], g() { const a = int(1, 9), b = int(1, 12); return { s: run(a, 6, (x, i, s) => i ? x + s[i - 1] : b), id: a + ',' + b, why: 'Each number is the sum of the two numbers before it.' }; } },
    doublingSteps: { d: [4, 5], g() { const a = int(1, 5), st = int(1, 40); return { s: run(st, 5, (x, i) => x + a * 2 ** i), id: a, why: `The amount added doubles each time: ${a}, ${2 * a}, ${4 * a}, and so on.` }; } },
    swing: { d: [5, 5], g() { const a = int(1, 5), k = int(1, 4), st = int(20, 60); return { s: run(st, 6, (x, i) => x + (i % 2 ? -1 : 1) * (a + k * i)), id: [a, k], why: `The steps switch between + and −, and each step is ${k} bigger: +${a}, −${a + k}, +${a + 2 * k}, and so on.` }; } },
    listTimes: { d: [5, 5], g() { const x = int(1, 8), q = pick([2, 3]), b = int(2, 11) * pick([1, -1]), y = b < 0 ? int(40, 70) : int(2, 40), f = chance(.5), s = []; for (let i = 0; i <= 7; i++) s.push((i % 2 === 0) === f ? x * q ** (i >> 1) : y + b * (i >> 1)); return { s, id: [q, b, f], why: `Two lists are mixed together, taking turns. One multiplies by ${q}; the other ${b > 0 ? 'adds' : 'subtracts'} ${Math.abs(b)}.` }; } },
  };
  function series(fam) {
    const g = SER[fam].g(); if (!g) return;
    const den = g.den || 1, all = g.s, ans = all.at(-1), s = all.slice(0, -1);
    if (all.some(x => x < 0 || x > 400 || !Number.isInteger(x))) return;
    const p = seriesPredictions(s); if (p.length !== 1 || p[0] !== ans) return;
    const last = s.at(-1), d = s.slice(1).map((x, i) => x - s[i]);
    const near = shuffle(uniq([...d.slice(-3).map(x => last + x), last + d[0], 2 * ans - last, s.at(-2) + d.at(-1), ans + 1, ans - 1, ans + 2, ans - 2])).slice(0, 7);
    const c = choose(ans, [...near, ans + 3, ans - 3, ans + 5, ans + 10, ans + 4].filter(x => x >= 0 && x !== last), String); if (!c) return;
    return { type: 'Number Series', fam, prompt: 'What number comes next?', stim: { k: 'series', v: s.map(x => show(x, den)) }, opts: c.opts.map(x => ({ t: show(x, den) })), ans: c.ans, why: `${g.why} The next number is ${show(ans, den)}.`, sig: 'S' + den + ':' + s, soft: 'S' + fam + g.id, chk: { s, ans } };
  }

  /* ---------- Number analogies ---------- */
  function pairPredictions([a, b], [c, e], x) {
    const out = new Set(), p = (e - b) / (c - a), q = b - p * a, near = (u, v) => Math.abs(u - v) < 1e-9;
    if (((p >= 1 && p <= 12 && Number.isInteger(p)) || p === -1 || [2, 3, 4, 5, 6, 7, 8, 9, 10].some(k => near(p, 1 / k)))) out.add(Math.round((p * x + q) * 1e6) / 1e6);
    if (b - a * a === e - c * c && Math.abs(b - a * a) <= 12) out.add(x * x + b - a * a);
    return [...out];
  }
  const ANA = {
    add: { d: [1, 1], g() { const k = int(6, 45); return { f: x => x + k, x: [2, 60], t: `Add ${k}.`, id: k }; } },
    sub: { d: [1, 2], g() { const k = int(6, 45); return { f: x => x - k, x: [k + 1, k + 60], t: `Subtract ${k}.`, id: k }; } },
    mul: { d: [1, 2], g() { const k = int(3, 12); return { f: x => x * k, x: [2, 12], t: `Multiply by ${k}.`, id: k }; } },
    div: { d: [2, 3], g() { const k = int(2, 9); return { f: x => x / k, x: [2, 14], m: k, t: `Divide by ${k}.`, id: k }; } },
    mulAdd: { d: [2, 5], g() { const k = int(2, 7), c = int(1, 12); return { f: x => x * k + c, x: [2, 14], t: `Multiply by ${k}, then add ${c}.`, id: [k, c] }; } },
    mulSub: { d: [3, 5], g() { const k = int(2, 7), c = int(1, 12); return { f: x => x * k - c, x: [3, 14], t: `Multiply by ${k}, then subtract ${c}.`, id: [k, c] }; } },
    fromTotal: { d: [3, 5], g() { const k = pick([20, 24, 25, 30, 36, 40, 45, 48, 50, 60, 64, 72, 75, 80, 90, 100, 120, 144]); return { f: x => k - x, x: [2, k - 2], t: `The two numbers always add up to ${k}.`, id: k }; } },
    divAdd: { d: [3, 5], g() { const k = int(2, 8), c = int(1, 15); return { f: x => x / k + c, x: [1, 14], m: k, t: `Divide by ${k}, then add ${c}.`, id: [k, c] }; } },
    divSub: { d: [4, 5], g() { const k = int(2, 6), c = int(1, 6); return { f: x => x / k - c, x: [c + 1, 20], m: k, t: `Divide by ${k}, then subtract ${c}.`, id: [k, c] }; } },
    square: { d: [4, 5], g() { const c = pick([0, 0, 1, -1, 2, -2, 3, 5, 10, -3]); return { f: x => x * x + c, x: [2, 12], t: `Multiply the number by itself${c ? `, then ${c > 0 ? 'add' : 'subtract'} ${Math.abs(c)}` : ''}.`, id: c }; } },
  };
  function analogy(fam) {
    const r = ANA[fam].g(), xs = []; while (xs.length < 3) { const x = int(...r.x) * (r.m || 1); if (!xs.includes(x)) xs.push(x); }
    const [a, b, x] = xs, y = xs.map(r.f), P = [[a, y[0]], [b, y[1]]], ans = y[2];
    if (y.some(v => v < 0 || v > 250) || y.some((v, i) => v === xs[i])) return;
    const p = pairPredictions(...P, x); if (p.length !== 1 || p[0] !== ans) return;
    /* wrong answers a child gets by checking only one of the pairs */
    const one = P.flatMap(([u, v]) => [x + v - u, v % u === 0 ? x * v / u : -1, u % v === 0 ? x / (u / v) : -1, 2 * x + v - 2 * u]);
    const c = choose(ans, [...shuffle(uniq(one)).slice(0, 3), ...shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans - 10, ans + 3]), ans + 4, ans + 5].filter(v => v >= 0 && Number.isInteger(v)), String); if (!c) return;
    return { type: 'Number Analogies', fam, prompt: 'The same rule changes the first number into the second in every pair. What number goes in place of the question mark?', stim: { k: 'pairs', v: [...P, [x, '?']] }, opts: c.opts.map(t => ({ t: String(t) })), ans: c.ans, why: `${r.t} Check: ${a} → ${y[0]} and ${b} → ${y[1]}, so ${x} → ${ans}.`, sig: 'A' + [...P].sort((u, v) => u[0] - v[0]) + '>' + x, soft: 'A' + fam + r.id, chk: { P, x, ans } };
  }

  /* ---------- Number puzzles: equations with ? and two helper symbols (D, O) ---------- */
  function parse(src) {
    const t = src.match(/\d+|[?DO()+\-*/=]/g); let i = 0;
    const atom = () => { const c = t[i++]; if (c === '(') { const e = sum(); i++; return e; } if (/\d/.test(c)) { const v = +c; return () => v; } return v => v[c]; };
    const prod = () => { let l = atom(); while (t[i] === '*' || t[i] === '/') { const o = t[i++], a = l, b = atom(); l = o === '*' ? v => a(v) * b(v) : v => a(v) / b(v); } return l; };
    const sum = () => { let l = prod(); while (t[i] === '+' || t[i] === '-') { const o = t[i++], a = l, b = prod(); l = o === '+' ? v => a(v) + b(v) : v => a(v) - b(v); } return l; };
    const L = sum(); i++; const R = sum();
    return v => Math.abs(L(v) - R(v)) < 1e-9;
  }
  /* Try every whole number and collect all values of ? that make every equation true. */
  function solvePuzzle(eqs) {
    const E = eqs.map(s => ({ f: parse(s), q: s.includes('?') })), has = c => eqs.some(s => s.includes(c)), R = (c, n) => has(c) ? n : 0, out = new Set();
    const help = E.filter(e => !e.q), main = E.filter(e => e.q);
    for (let D = 0; D <= R('D', 150); D++) for (let O = 0; O <= R('O', 150); O++) {
      const v = { D, O, '?': 0 }; if (!help.every(e => e.f(v))) continue;
      for (let q = 0; q <= 400; q++) { v['?'] = q; if (main.every(e => e.f(v))) out.add(q); }
    }
    return [...out];
  }
  const PUZ = {
    balance: { d: [1, 2], g() { const a = int(12, 60), b = int(12, 60), c = int(8, 50); return chance(.5) ? [`${a}+${b}=${c}+?`] : [`${a + b}-${b}=?-${c}`]; } },
    timesBalance: { d: [1, 3], g() { const a = int(3, 12), b = int(3, 12), c = int(5, 40); return [pick([`${a}*${b}=?+${c}`, `${a}*${b}=?-${c}`])]; } },
    twoProducts: { d: [2, 3], g() { const a = int(2, 9), b = int(2, 6), c = int(2, 9); return [`${a * b}*${c}=${a}*?`]; } },
    undo: { d: [2, 3], g() { const a = int(3, 9), q = int(3, 14), b = int(3, 30); return [pick([`${a}*?+${b}=${a * q + b}`, a * q > b ? `${a}*?-${b}=${a * q - b}` : `${a}*?+${b}=${a * q + b}`, `(?+${b})*${a}=${a * (q + b)}`])]; } },
    divideUndo: { d: [2, 4], g() { const a = int(2, 9), q = int(2, 12), b = int(2, 20); return [pick([`?/${a}+${b}=${q + b}`, `?/${a}-${Math.min(b, q)}=${q - Math.min(b, q)}`])]; } },
    bothSides: { d: [3, 5], g() { const a = int(2, 6), k = int(1, 4), q = int(2, 12), b = int(1, 20); return [`${a + k}*?+${b}=${a}*?+${b + k * q}`]; } },
    groups: { d: [3, 4], g() { const a = int(2, 9), b = int(2, 9), c = int(2, 9), e = int(2, 12), t = (a + b) * c; if (t % e || e === c) return; return [pick([`(${a}+${b})*${c}=${e}*?`, `(${a}+${b})*${c}=?*${e}`])]; } },
    given: { d: [3, 4], g() { const D = int(3, 12), a = int(2, 9), b = int(2, 25); return pick([[`D=${D}`, `?=D*${a}-${b}`], [`D=${D}`, `D*${a}=?+${b}`], [`D=${D}`, `?-D=D*${a}`], [`D=${D}`, `D*D=?+${b}`]]); } },
    chain: { d: [4, 5], g() { const O = int(3, 12), a = int(2, 9), c = int(2, 6), D = O + a; return pick([[`O=${O}`, `D=O+${a}`, `?=D*${c}`], [`O=${O}`, `D=O*${c}`, `?=D-O+${a}`], [`O=${O * c}`, `O=D*${c}`, `D+?=O`], [`D=${D}`, `D-O=${a}`, `D+?=O*${c}`]]); } },
    findSymbol: { d: [4, 5], g() { const D = int(3, 14), a = int(2, 9), b = int(2, 20); return pick([[`D+D=${2 * D}`, `D*${a}=?+${b}`], [`D+D+D=${3 * D}`, `?=D*${a}+${b}`], [`D*D=${D * D}`, `?+D=${a}*D`], [`${a}*D=${a * D}`, `?-D=D+${b}`]]); } },
    twoSymbols: { d: [5, 5], g() { const D = int(4, 20), O = int(2, 15), k = int(2, 5); if (D <= O) return; return pick([[`D+O=${D + O}`, `D-O=${D - O}`, `?=D*${k}`], [`D+O=${D + O}`, `D-O=${D - O}`, `?=O*${k}`], [`D+D+O=${2 * D + O}`, `D+O=${D + O}`, `?=D*${k}-O`]]); } },
    ratio: { d: [5, 5], g() { const O = int(2, 12), k = int(2, 5); return pick([[`D=${k}*O`, `D+O=${(k + 1) * O}`, `?=D-O`], [`D=${k}*O`, `D-O=${(k - 1) * O}`, `?=D+O`], [`D=O+${k}`, `D+O=${2 * O + k}`, `?=D*O`]]); } },
  };
  function puzzle(fam) {
    const eqs = PUZ[fam].g(); if (!eqs) return;
    const sol = solvePuzzle(eqs); if (sol.length !== 1) return; const ans = sol[0]; if (ans < 1 || ans > 250) return;
    const nums = eqs.join(' ').match(/\d+/g).map(Number), big = Math.max(...nums);
    const slips = uniq([big - nums[0], big + nums.at(-1), Math.abs(ans - nums.at(-1)), ans + nums[0], ans * 2, ans % 2 ? ans + 3 : ans / 2, ans + nums.at(-1)]).filter(x => x > 0 && x < 300);
    const c = choose(ans, [...shuffle(slips).slice(0, 2), ...shuffle([ans + 1, ans - 1, ans + 2, ans - 2, ans + 10, ans + 3]).slice(0, 4), ans + 4, ans + 5].filter(x => x >= 0), String); if (!c) return;
    const two = eqs.length > 1;
    let why;
    if (two) { const env = {}; for (let D = 0; D <= 150; D++) for (let O = 0; O <= 150; O++) if (eqs.every(e => parse(e)({ D, O, '?': ans }))) { env.D ??= D; env.O ??= O; }
      why = `First find ${['D', 'O'].filter(k => eqs.some(e => e.includes(k))).map(k => `${k} = ${env[k]}`).join(' and ')}. Then ? = ${ans}. Put the numbers back in: ${eqs.map(e => e.replace(/[DO?]/g, k => k === '?' ? ans : env[k])).join(' ;  ')}.`; }
    else why = `Put ${ans} in place of ? and both sides match: ${eqs[0].replace(/\?/g, ans)}. Both sides equal ${sideValue(eqs[0], ans)}.`;
    return { type: 'Number Puzzles', fam, prompt: two ? 'All of these are true. What number goes in place of the question mark?' : 'What number goes in place of the question mark to make both sides equal?', stim: { k: 'eq', v: eqs }, opts: c.opts.map(t => ({ t: String(t) })), ans: c.ans, why, sig: 'P' + eqs, soft: 'P' + fam + ans, chk: { eqs, ans } };
  }
  function sideValue(eq, q) { const r = eq.split('=')[1]; for (let v = 0; v <= 2000; v++) if (parse(`${r}=${v}`)({ '?': q })) return v; }

  /* ---------- Figures ----------
     f: a shape {s shape, r turn, m mirrored, f fill, z big?, n how many, is inner shape, if inner fill}
     d: polygon with dots   p: shape cut in equal parts   l: line drawing on a 3x3 lattice */
  const SIDES = { triangle: 3, square: 4, rhombus: 4, pentagon: 5, hexagon: 6, octagon: 8 };
  const PERIOD = { circle: 1, square: 90, plus: 90, hexagon: 60, octagon: 45, pentagon: 72, star: 72, triangle: 120, rhombus: 180, S: 180, Z: 180 };
  const CELLS = { L: [[0, 0], [0, 1], [0, 2], [1, 2]], S: [[1, 0], [2, 0], [0, 1], [1, 1]], F: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], P: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], N: [[1, 0], [1, 1], [0, 1], [0, 2], [0, 3]], Y: [[1, 0], [0, 1], [1, 1], [1, 2], [1, 3]], Z: [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]], J: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]] };
  const CHIRAL = Object.keys(CELLS), FILL = ['white', 'gray', 'black', 'striped'];
  const NAME = { L: 'shape', S: 'shape', F: 'shape', P: 'shape', N: 'shape', Y: 'shape', Z: 'shape', J: 'shape', semi: 'half circle', plus: 'plus sign', rhombus: 'diamond' };
  const nm = s => NAME[s] || s;
  const fig = o => ({ k: 'f', r: 0, m: 0, f: 0, z: 1, n: 1, is: '', if: 0, ...o });
  const key = g => {
    if (g.k === 'f') return ['f', g.s, mod(g.r, PERIOD[g.s] || 360), CELLS[g.s] ? g.m : 0, g.f, g.z, g.n, g.is, g.is ? g.if : 0].join('.');
    if (g.k === 'd') return ['d', g.s, g.c].join('.');
    if (g.k === 'p') return ['p', g.s, g.p, g.on].join('.');
    if (g.k === 'l') return 'l' + [...g.v].sort((a, b) => a - b);
    if (g.k === 'h') return 'h' + [...g.v].sort((a, b) => a - b);
  };
  const HOLD = ['circle', 'square', 'pentagon', 'hexagon', 'rhombus', 'octagon'], INNER = ['circle', 'square', 'triangle', 'star', 'plus', 'rhombus', 'heart'];
  const SOLO = ['circle', 'square', 'triangle', 'pentagon', 'hexagon', 'rhombus', 'star', 'plus', 'heart', 'semi'], TURN = ['arrow', 'heart', 'semi', ...CHIRAL];
  const ok = g => !g.is || (g.f !== g.if && g.is !== g.s || g.same) && !(g.f === 3 && g.if === 1);
  const other = (list, not) => pick(list.filter(x => !not.includes(x)));

  /* ---------- Figure matrices ---------- */
  const VALS = { s: HOLD, f: [0, 1, 2, 3], z: [0, 1], is: INNER, if: [0, 1, 2] };
  const say = { s: (a, b) => `the outside shape changes from ${nm(a)} to ${nm(b)}`, f: (a, b) => `the outside changes from ${FILL[a]} to ${FILL[b]}`, z: (a, b) => a ? 'the figure gets smaller' : 'the figure gets bigger', is: (a, b) => `the inside shape changes from ${nm(a)} to ${nm(b)}`, if: (a, b) => `the inside changes from ${FILL[a]} to ${FILL[b]}` };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  /* a turn or flip: [turn, flip]. All 16 are tried, so a figure never fits two different moves */
  const OPS = []; for (let q = 0; q < 360; q += 45) OPS.push([q, 0], [q, 1]);
  const move = (g, [q, e]) => ({ ...g, r: mod(q + (e ? -g.r : g.r), 360), m: g.m ^ e });
  const opResults = (shown, from) => uniq(OPS.filter(o => shown.every(([a, b]) => key({ ...move(a, o), f: b.f }) === key(b))).map(o => key(move(from, o))));
  const opName = ([q, e]) => e ? (q === 0 ? 'flips left to right, like in a mirror' : 'flips upside down') : q === 180 ? 'makes a half turn' : `turns ${q > 180 ? 360 - q : q}° ${q > 180 ? 'counterclockwise' : 'clockwise'}`;
  const tweak = g => { const o = []; for (const a of ['s', 'f', 'z', 'is', 'if']) if (g.is || a === 's' || a === 'f' || a === 'z') for (const v of a === 's' && !g.is ? SOLO : VALS[a]) { if (g.n > 1 && a === 'z') continue; const h = { ...g, [a]: v }; if (ok(h)) o.push(h); } return shuffle(o); };
  const MAT = {
    change: { d: [1, 3], g(d) {
      const at = shuffle(['s', 'f', 'z', 'is', 'if']), nx = d === 1 ? 1 : 2, X = at.slice(0, nx), Y = at.slice(nx, nx + (d === 3 ? 3 : 2));
      const A = fig({ s: pick(HOLD), f: int(0, 3), z: int(0, 1), is: pick(INNER), if: int(0, 2) }), nv = {};
      for (const a of [...X, ...Y]) nv[a] = other(VALS[a], [A[a]]);
      const set = (g, L) => ({ ...g, ...Object.fromEntries(L.map(a => [a, nv[a]])) }), B = set(A, X), C = set(A, Y), D = set(C, X);
      if (![A, B, C, D].every(ok)) return;
      const near = shuffle(X).map(a => ({ ...D, [a]: C[a] })), w = [...near, ...shuffle([B, ...Y.map(a => ({ ...D, [a]: A[a] }))]), ...tweak(D)];
      return { rows: [[A, B], [C]], D, w: w.filter(ok), why: cap(X.map(a => say[a](A[a], nv[a])).join(', and ')) + '. Everything else stays the same.', id: X.map(a => a + A[a] + nv[a]).sort() };
    } },
    howMany: { d: [1, 3], g(d) {
      const k = pick([1, 2, 3, -1, -2]), a = int(1, 6), c = int(1, 6), [s, t] = shuffle(SOLO), f = int(0, 2), f2 = int(0, 2), ch = d > 1, g1 = ch ? other([0, 1, 2], [f]) : f, C0 = ch ? f : f2;
      if ([a + k, c + k].some(x => x < 1 || x > 6) || a === c) return;
      const p = uniq([c + k, (a + k) % a === 0 ? c * (a + k) / a : c + k, a % (a + k) === 0 ? c / (a / (a + k)) : c + k]); if (p.length > 1) return;
      const D = fig({ s: t, f: ch ? g1 : C0, n: c + k });
      const w = shuffle([{ ...D, n: c }, { ...D, n: a + k }, { ...D, f: other([0, 1, 2], [D.f]) }, { ...D, s }, { ...D, n: D.n + 1 }, { ...D, n: D.n - 1 }].filter(g => g.n > 0 && g.n < 7));
      return { rows: [[fig({ s, f, n: a }), fig({ s, f: g1, n: a + k })], [fig({ s: t, f: C0, n: c })]], D, w, why: `There ${Math.abs(k) === 1 ? 'is' : 'are'} ${Math.abs(k)} ${k > 0 ? 'more' : 'fewer'}${ch ? `, and the color changes from ${FILL[f]} to ${FILL[g1]}` : ''}.`, id: [k, f, g1] };
    } },
    turn: { d: [2, 4], g(d) {
      const o = pick(d === 2 ? [[90, 0], [180, 0], [270, 0]] : [[90, 0], [180, 0], [270, 0], [45, 0], [135, 0], [315, 0], [0, 1], [180, 1]]), [s, t] = shuffle(d > 3 ? CHIRAL : TURN), f = int(0, 2), g = d > 2 ? other([0, 1, 2], [f]) : f, step = d === 2 ? 90 : 45;
      const A = fig({ s, r: step * int(0, 7), m: CELLS[s] ? int(0, 1) : 0, f }), C = fig({ s: t, r: step * int(0, 7), m: CELLS[t] ? int(0, 1) : 0, f }), B = { ...move(A, o), f: g }, D = { ...move(C, o), f: g };
      if (key({ ...B, f }) === key(A) || key({ ...D, f }) === key(C)) return; const p = opResults([[A, B]], C); if (p.length !== 1) return;
      const w = [...shuffle(OPS.map(x => ({ ...move(C, x), f: g }))).slice(0, d > 2 ? 3 : 4), { ...D, f }, ...OPS.map(x => ({ ...move(C, x), f: g }))];
      return { rows: [[A, B], [C]], D, w, why: `The shape ${opName(o)}${g !== f ? `, and it changes from ${FILL[f]} to ${FILL[g]}` : ''}.`, id: [o, f, g, d > 2 ? s : ''] , op: [[A, B]], C };
    } },
    swap: { d: [3, 5], g(d) {
      const L = shuffle(['circle', 'square', 'hexagon', 'rhombus', 'pentagon']), T = chance(.5), fl = () => shuffle([0, 1, 2]).slice(0, 2), [f1, f2] = fl(), [f3, f4] = d > 3 ? fl() : [f1, f2];
      const mk = (s, i, f, g) => fig({ s, is: i, f, if: g }), sw = g => T ? mk(g.is, g.s, g.if, g.f) : mk(g.is, g.s, g.f, g.if), A = mk(L[0], L[1], f1, f2), C = mk(L[2], L[3], f3, f4), D = sw(C);
      const w = [T ? mk(D.s, D.is, C.f, C.if) : mk(D.s, D.is, C.if, C.f), C, mk(C.s, C.is, C.if, C.f), ...shuffle([mk(D.s, L[4], D.f, D.if), mk(L[4], D.is, D.f, D.if), sw(A)]), ...tweak(D)];
      return { rows: [[A, sw(A)], [C]], D, w: w.filter(ok), why: `The inside and outside shapes trade places. ${T ? 'Each shape keeps its own color.' : 'The colors stay where they were: only the shapes trade.'}`, id: [T, L[0], L[1], f1, f2] };
    } },
    grid: { d: [3, 5], g(d) {
      const M = { row: (r, c) => r, col: (r, c) => c, dia: (r, c) => (r + c) % 3, ant: (r, c) => (r + 2 * c) % 3 };
      const useN = chance(.4), at = useN ? ['s', 'f', 'n'] : ['s', 'f', 'is'], modes = d === 3 ? shuffle(['row', 'col']) : d === 4 ? shuffle([pick(['dia', 'ant']), pick(['row', 'col'])]) : shuffle(['dia', 'ant', pick(['row', 'col'])]);
      const A = d === 5 ? at : shuffle(at).slice(0, 2), md = Object.fromEntries(A.map((a, i) => [a, modes[i]]));
      const V = { s: shuffle(useN ? SOLO : HOLD).slice(0, 3), f: [0, 1, 2], n: pick([[1, 2, 3], [2, 3, 4], [2, 4, 6], [1, 3, 5]]), is: shuffle(INNER).slice(0, 3) }; V.f = shuffle(V.f);
      const base = fig({ s: V.s[0], f: useN || A.includes('is') ? 0 : 0, n: useN ? V.n[0] : 1 }), cell = (r, c) => { const g = { ...base }; for (const a of A) g[a] = V[a][M[md[a]](r, c)]; if (g.is) { g.if = g.f === 0 ? 2 : 0; } return g; };
      const R = [0, 1, 2].map(r => [0, 1, 2].map(c => cell(r, c))); if (!R.flat().every(ok)) return; const D = R[2].pop();
      const alt = []; for (const a of A) for (const v of V[a]) { const g = { ...D, [a]: v }; if (g.is) g.if = g.f === 0 ? 2 : 0; if (ok(g)) alt.push(g); }
      const word = { s: 'shape', f: 'color', n: 'number of shapes', is: 'inside shape' };
      const how = a => md[a] === 'row' ? `the ${word[a]} stays the same across each row` : md[a] === 'col' ? `the ${word[a]} stays the same down each column` : `each row and each column has all three ${word[a] === 'number of shapes' ? 'amounts' : word[a] + 's'} once`;
      return { rows: R, D, w: [...shuffle(alt), ...tweak(D)], why: cap(A.map(how).join('; ')) + '.', id: A.map(a => a + md[a]) + V.s + V.f };
    } },
    turnRow: { d: [4, 5], g() {
      const o = [pick([45, 90, 135, 270, 315, 225]), 0], S = shuffle([...CHIRAL, 'arrow']).slice(0, 3), F = shuffle([0, 1, 2]);
      const R = S.map((s, i) => { const a = fig({ s, r: 45 * int(0, 7), m: CELLS[s] ? int(0, 1) : 0, f: F[i] }), b = move(a, o); return [a, b, move(b, o)]; }), D = R[2].pop(), C = R[2][1];
      const P = R.flatMap(r => r.slice(1).map((b, i) => [r[i], b])); if (opResults(P, C).length !== 1 || uniq(R.map(r => key(r[0]))).length < 3 || key(C) === key(D)) return;
      return { rows: R, D, w: shuffle(OPS.map(x => move(C, x))), why: `Moving across each row, the shape ${opName(o)} every time.`, id: [o, S[2]], op: P, C };
    } },
    combine: { d: [4, 5], g(d) {
      const op = d === 4 ? 'all' : pick(['all', 'only', 'both']), F = { all: (a, b) => uniq([...a, ...b]), only: (a, b) => [...a.filter(x => !b.includes(x)), ...b.filter(x => !a.includes(x))], both: (a, b) => a.filter(x => b.includes(x)), minus: (a, b) => a.filter(x => !b.includes(x)) };
      const some = n => shuffle([...Array(16).keys()]).slice(0, n), srt = a => String([...a].sort((x, y) => x - y));
      const R = [0, 1, 2].map(() => { const c = some(op === 'both' ? 3 : 2), r = some(16).filter(x => !c.includes(x)), a = [...c, ...r.slice(0, 2)], b = [...c, ...r.slice(2, 4)]; return [a, b, F[op](a, b)]; });
      const fits = Object.keys(F).filter(k => R.slice(0, 2).every(([a, b, c]) => srt(F[k](a, b)) === srt(c))), [a, b, D] = R[2];
      if (uniq(fits.map(k => srt(F[k](a, b)))).length !== 1) return;
      const L = v => ({ k: 'l', v }), w = [...['all', 'only', 'both', 'minus'].filter(k => k !== op).map(k => F[k](a, b)), D.slice(1), [...D.slice(1), some(16).find(x => !D.includes(x))], D.slice(0, -1)].filter(x => x.length);
      return { rows: [R[0].map(L), R[1].map(L), [L(a), L(b)]], D: L(D), w: [...shuffle(w.slice(0, 4)), ...w.slice(4)].map(L), why: { all: 'In each row, put the first two pictures on top of each other to get the third.', only: 'In each row, put the first two pictures on top of each other. Lines found in both disappear; lines found in only one stay.', both: 'In each row, the third picture keeps only the lines found in both of the first two.' }[op], id: op + srt(D) };
    } },
  };
  function matrix(fam, d) {
    const g = MAT[fam].g(d); if (!g) return;
    if (uniq(g.rows.flat().map(key)).length < g.rows.flat().length && fam !== 'grid') return;
    const c = choose(g.D, g.w, key); if (!c) return;
    return { type: 'Figure Matrices', fam, prompt: g.rows.length === 2 ? 'The two pictures on top go together in a certain way. Which picture goes with the bottom one in the same way?' : 'Which picture belongs in the empty box?', stim: { k: 'grid', v: g.rows }, opts: c.opts, ans: c.ans, why: g.why, sig: 'M' + g.rows.map(r => r.map(key).join('_')).join('/'), soft: 'M' + fam + g.id, chk: g.op ? { op: g.op, C: g.C, D: g.D } : null };
  }

  /* ---------- Figure classification ---------- */
  const feats = g => g.k === 'f' ? (CELLS[g.s] ? { s: g.s, m: g.m, f: g.f, r: mod(g.r, PERIOD[g.s] || 360) } : { s: g.s, f: g.f, is: g.is, if: g.if, same: g.s === g.is, less: SIDES[g.s] && SIDES[g.is] ? SIDES[g.s] - SIDES[g.is] : null, z: g.z })
    : g.k === 'd' ? { s: g.s, c: g.c, gap: g.c - SIDES[g.s], odd: g.c % 2 } : { s: g.s, p: g.p, on: g.on.length, frac: g.on.length / g.p };
  /* what all three example pictures have in common, planned or by accident */
  const shared = G => { const F = G.map(feats), o = {}; for (const k in F[0]) if (F.every(f => f[k] === F[0][k])) o[k] = F[0][k]; return o; };
  const has = (g, o) => { const f = feats(g); return Object.keys(o).every(k => f[k] === o[k]); };
  const FEAT = { s: v => `a ${nm(v)} on the outside`, f: v => `a ${FILL[v]} outside`, is: v => `a ${nm(v)} inside`, if: v => `a ${FILL[v]} inside shape` };
  const frac = (s, p, n) => { const st = int(0, p - 1), on = chance(.5) ? [...Array(n).keys()].map(i => (i + st) % p) : shuffle([...Array(p).keys()]).slice(0, n); return { k: 'p', s, p, on: on.sort((a, b) => a - b) }; };
  const CLS = {
    features: { d: [1, 4], g(d) {
      const n = d === 1 ? 1 : d < 4 ? 2 : 3, P = shuffle(['s', 'f', 'is', 'if']).slice(0, n), base = { s: pick(HOLD), f: int(0, 3), is: pick(INNER), if: int(0, 2) }, rnd = () => fig({ s: pick(HOLD), f: int(0, 3), is: pick(INNER), if: int(0, 2) }), fix = (g, L) => ({ ...g, ...Object.fromEntries(L.map(a => [a, base[a]])) });
      const yes = Array.from({ length: 4 }, () => fix(rnd(), P)), no = Array.from({ length: 12 }, (_, i) => { const q = n === 1 ? [] : P.filter((_, j) => j !== i % n); return fix(rnd(), q); });
      return { G: yes.slice(0, 3), D: yes[3], w: no, need: Object.fromEntries(P.map(a => [a, base[a]])), why: `All three have ${P.map(a => FEAT[a](base[a])).join(' and ')}.`, id: P.map(a => a + base[a]).sort() };
    } },
    twins: { d: [3, 4], g() { const L = ['circle', 'square', 'hexagon', 'rhombus', 'pentagon', 'octagon'], t = s => { const [a, b] = shuffle([0, 1, 2]); return fig({ s, is: s, f: a, if: b, same: 1 }); }, o = shuffle(L); const w = shuffle(L).flatMap(s => { const [a, b] = shuffle([0, 1, 2]); return [fig({ s, is: other(L, [s]), f: a, if: b })]; }); return { G: o.slice(0, 3).map(t), D: t(o[3]), w, need: { same: true }, why: 'In all three, the inside shape is the same kind of shape as the outside.', id: o.slice(0, 4).sort() }; } },
    dots: { d: [3, 5], g(d) { const S = shuffle(['triangle', 'square', 'pentagon', 'hexagon', 'octagon']), k = d === 3 ? 0 : pick([1, -1, 0, 2]), mk = (s, c) => ({ k: 'd', s, c }); const w = shuffle(['triangle', 'square', 'pentagon', 'hexagon', 'octagon'].flatMap(s => [-2, -1, 0, 1, 2].filter(x => x !== k).map(x => mk(s, SIDES[s] + x)))); return { G: S.slice(0, 3).map(s => mk(s, SIDES[s] + k)), D: mk(S[3], SIDES[S[3]] + k), w, need: { gap: k }, why: k ? `In all three, the number of dots is ${Math.abs(k)} ${k > 0 ? 'more' : 'less'} than the number of sides.` : 'In all three, the number of dots equals the number of sides.', id: k }; } },
    fractions: { d: [2, 5], g(d) { const [a, b] = pick(d === 2 ? [[1, 2], [1, 4]] : [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), S = ['circle', 'bar', 'square'], opt = shuffle(S.flatMap(s => [2, 3, 4, 6, 8].filter(p => p % b === 0 && !(s === 'square' && p % 2)).map(p => frac(s, p, p * a / b)))); if (opt.length < 4) return; const w = shuffle(S.flatMap(s => [3, 4, 6, 8].filter(p => !(s === 'square' && p % 2)).flatMap(p => [...Array(p - 1).keys()].map(i => i + 1).filter(n => n * b !== p * a && Math.abs(n / p - a / b) < .3).map(n => frac(s, p, n))))); return { G: opt.slice(0, 3), D: opt[3], w, need: { frac: a / b }, why: `In all three, ${{ '1,2': 'one half', '1,3': 'one third', '2,3': 'two thirds', '1,4': 'one fourth', '3,4': 'three fourths' }[[a, b]]} of the shape is shaded.`, id: a + '/' + b }; } },
    sameTurn: { d: [4, 5], g() { const s = pick(CHIRAL), m = int(0, 1), f = int(0, 2), R = shuffle([0, 45, 90, 135, 180, 225, 270, 315]), mk = (r, m) => fig({ s, r, m, f }); return { G: R.slice(0, 3).map(r => mk(r, m)), D: mk(R[3], m), w: shuffle(R).map(r => mk(r, 1 - m)), need: { m }, why: 'All three are the same shape, only turned. Every wrong choice is a mirror image: you would have to flip it over to match.', id: s + m }; } },
    oneLess: { d: [5, 5], g() { const P = [['square', 'triangle'], ['rhombus', 'triangle'], ['pentagon', 'square'], ['pentagon', 'rhombus'], ['hexagon', 'pentagon']], fl = () => shuffle([0, 1, 2]), mk = ([a, b]) => { const [x, y] = fl(); return fig({ s: a, is: b, f: x, if: y }); }, o = shuffle(P), pol = ['triangle', 'square', 'rhombus', 'pentagon', 'hexagon', 'octagon']; const w = shuffle(['square', 'rhombus', 'pentagon', 'hexagon', 'octagon'].flatMap(a => pol.filter(b => b !== a && SIDES[a] - SIDES[b] !== 1).map(b => mk([a, b])))); return { G: o.slice(0, 3).map(mk), D: mk(o[3]), w, need: { less: 1 }, why: 'In all three, the inside shape has exactly one side fewer than the outside shape.', id: o.slice(0, 4).map(String).sort() }; } },
  };
  function classify(fam, d) {
    const g = CLS[fam].g(d); if (!g) return; const all = [...g.G, g.D];
    if (uniq(all.map(key)).length < 4 || !all.every(x => x.k !== 'f' || ok(x))) return;
    const S = shared(g.G); if (!has(g.D, S)) return;               // the answer shares everything the three share
    if (!Object.keys(g.need).every(k => k in S)) return;
    if (fam === 'features' && Object.keys(S).filter(k => ['s', 'f', 'is', 'if'].includes(k)).length > Object.keys(g.need).length) return;
    const w = g.w.filter(x => !has(x, g.need) && (x.k !== 'f' || ok(x)) && !g.G.some(y => key(y) === key(x)));
    const c = choose(g.D, w, key); if (!c) return;
    return { type: 'Figure Classification', fam, prompt: 'The three pictures on top are alike in some way. Which picture below belongs with them?', stim: { k: 'row', v: g.G }, opts: c.opts, ans: c.ans, why: g.why, sig: 'C' + g.G.map(key).sort() + '>' + key(g.D), soft: 'C' + fam + g.id, chk: { need: g.need } };
  }

  /* ---------- Paper folding: the paper is an 8x8 sheet, really folded and unfolded ---------- */
  const side = ([a, b, c], [x, y]) => a * x + b * y - c;                  // > 0 means this part moves
  const flip = (L, p) => { const t = 2 * side(L, p) / (L[0] ** 2 + L[1] ** 2); return [p[0] - t * L[0], p[1] - t * L[1]]; };
  const clip = (P, L, sg) => { const o = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = sg * side(L, p), b = sg * side(L, q); if (a >= -1e-9) o.push(p); if (a * b < -1e-9) { const t = a / (a - b); o.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } }); return o; };
  const area = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
  const inside = (P, p, e = 1e-9) => { let s = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); if (Math.abs(c) < e) continue; if (s && Math.sign(c) !== s) return false; s = Math.sign(c); } return true; };
  const SQ = [[0, 0], [8, 0], [8, 8], [0, 8]];
  const LINES = []; for (const c of [2, 4, 6]) LINES.push([1, 0, c], [-1, 0, -c], [0, 1, c], [0, -1, -c]);
  for (const c of [4, 8, 12]) LINES.push([1, 1, c], [-1, -1, -c]); for (const c of [-4, 0, 4]) LINES.push([1, -1, c], [-1, 1, -c]);
  function foldOnce(S, L) { const mv = clip(S, L, 1), st = clip(S, L, -1); if (mv.length < 3 || st.length < 3 || area(mv) < 1.9 || area(st) < 3.9) return; const fl = mv.map(p => flip(L, p)); if (!fl.every(p => inside(st, p))) return; return { L, before: S, after: st, flap: fl, from: mv }; }
  const unfold = (pts, F) => { let H = pts.slice(); for (let i = F.length - 1; i >= 0; i--) for (const h of H.slice()) { const q = flip(F[i].L, h); if (side(F[i].L, h) < -1e-9 && inside(F[i].before, q)) H.push(q); } return H; };
  const idx = ([x, y]) => Math.round(x - .5) + 8 * Math.round(y - .5), ctr = i => [i % 8 + .5, (i >> 3) + .5];
  /* second, separate method: follow all 64 spots of the flat sheet through the folds and see which land under a punch */
  const punchedSpots = (Ls, pts) => [...Array(64).keys()].filter(i => { let p = ctr(i); for (const L of Ls) if (side(L, p) > 1e-9) p = flip(L, p); return pts.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < .01); });
  const diag = L => L[0] && L[1], half = f => Math.abs(area(f.from) - area(f.before) / 2) < .01;
  const FOLD = { one: { d: [1, 2], n: 1, h: [1, 3] }, oneSlant: { d: [1, 3], n: 1, h: [1, 3], x: F => diag(F[0].L) && half(F[0]) }, two: { d: [2, 4], n: 2, h: [1, 2], x: F => F.every(half) && !F.some(f => diag(f.L)) }, twoSlant: { d: [3, 5], n: 2, h: [1, 2], x: F => F.some(f => diag(f.L)) }, part: { d: [3, 5], n: 2, h: [2, 3], x: F => F.some(f => !half(f)) }, three: { d: [4, 5], n: 3, h: [1, 2] } };
  function folding(fam) {
    const T = FOLD[fam], F = []; let S = SQ;
    while (F.length < T.n) { const o = LINES.map(L => foldOnce(S, L)).filter(Boolean); if (!o.length) return; const f = pick(o); F.push(f); S = f.after; }
    if (fam === 'one' && (!half(F[0]) || diag(F[0].L)) || T.x && !T.x(F)) return;
    const clean = p => { const n = unfold([p], F).length; return inside(S, p) && [...Array(8).keys()].every(k => { const q = [p[0] + .5 * Math.cos(k * Math.PI / 4), p[1] + .5 * Math.sin(k * Math.PI / 4)]; return inside(S, q) && unfold([q], F).length === n; }); };
    const spots = shuffle([...Array(64).keys()].map(ctr).filter(clean)), n = int(...T.h), P = spots.slice(0, n); if (P.length < n) return;
    const H = uniq(unfold(P, F).map(idx)); if (H.length < 2 || H.length > 12 || H.length === n) return;
    const Ls = F.map(f => f.L); if (String(punchedSpots(Ls, P)) !== String([...H].sort((a, b) => a - b))) return;
    const hole = v => ({ k: 'h', v: uniq(v) }), mv = (v, g) => v.map(i => g(i % 8, i >> 3)).map(([x, y]) => mod(x, 8) + 8 * mod(y, 8));
    const flips = [(x, y) => [7 - x, y], (x, y) => [x, 7 - y], (x, y) => [y, x], (x, y) => [7 - y, 7 - x], (x, y) => [7 - x, 7 - y], (x, y) => [y, 7 - x]], pi = P.map(idx);
    const j = pick(H), nudge = v => { const x = v % 8, y = v >> 3, o = [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < 8 && b < 8).map(([a, b]) => a + 8 * b).filter(k => !H.includes(k)); return o.length ? pick(o) : v; };
    const slips = [...(F.length > 1 ? [unfold(P, F.slice(1)).map(idx).concat(pi), unfold(P, F.slice(0, -1)).map(idx)] : []), ...shuffle(flips).slice(0, 2).map(g => mv(H, g)), ...shuffle(flips).slice(0, 2).map(g => [...pi, ...mv(pi, g)]), H.map(v => v === j ? nudge(v) : v), H.filter(v => v !== j), ...flips.map(g => [...pi, ...mv(pi, g)]), pi];
    const c = choose(hole(H), slips.map(hole).filter(o => o.v.length), key); if (!c) return;
    const sym = [(x, y) => [x, y], (x, y) => [7 - x, y], (x, y) => [x, 7 - y], (x, y) => [7 - x, 7 - y], (x, y) => [y, x], (x, y) => [7 - y, x], (x, y) => [y, 7 - x], (x, y) => [7 - y, 7 - x]].map(g => String(mv(H, g).sort((a, b) => a - b))).sort()[0];
    const each = P.map(p => unfold([p], F).length), way = f => diag(f.L) ? 'slanted fold line' : f.L[0] ? 'up-and-down fold line' : 'side-to-side fold line';
    return { type: 'Paper Folding', fam, prompt: `The paper is folded, then ${n === 1 ? 'one hole is' : n + ' holes are'} punched through all the layers. How will the paper look when it is unfolded?`, stim: { k: 'fold', v: F.map(f => ({ a: f.after, b: f.flap, o: f.from })), p: P }, opts: c.opts, ans: c.ans, why: `Unfold one step at a time, last fold first. Each time, copy the holes across the ${uniq(F.map(way)).join(' or the ')}, but only where there was paper on top. ${n === 1 ? `The punch goes through ${each[0]} layers` : `The punches go through ${each.join(' + ')} layers`}, so there are ${H.length} holes.`, sig: 'F' + Ls.join('|') + '@' + [...pi].sort((a, b) => a - b), soft: 'F' + sym, chk: { Ls, P } };
  }

  /* ---------- Verbal: built from the word bank in words.js ---------- */
  const lines = t => t.trim().split('\n').map(l => l.trim()).filter(Boolean);
  const text = l => l.map(t => ({ t })), str = x => x;
  const VA = {}, VC = {}, VS = {};
  for (const [k, g] of Object.entries(WORDS.ANALOGY)) VA[k] = { d: g.d, why: g.why, p: lines(g.t).map(l => { const [a, b, w] = l.split('>'); return { a, b, w: w.split(',') }; }) };
  WORDS.GROUPS.forEach(([d, why, y, n], i) => { VC['g' + i] = { d: [Math.max(1, d - 1), d], why, y: y.split(','), n: n.split(',') }; });
  for (const [k, t] of Object.entries(WORDS.SENTENCES)) VS['s' + k] = { d: [k - 1, +k], p: lines(t).map(l => { const [s, a, w] = l.split('|'); return { s, a, w: w.split(',') }; }) };
  function wordPair(fam) {
    const R = VA[fam], [m, q] = shuffle(R.p).slice(0, 2); if (m.b === q.b || q.w.includes(m.b) || q.w.includes(m.a)) return;
    const c = choose(q.b, q.w, str); if (!c) return;
    return { type: 'Verbal Analogies', fam, prompt: 'The first two words go together in a certain way. Which word goes with the third word in the same way?', stim: { k: 'pairs', v: [[m.a, m.b], [q.a, '?']] }, opts: text(c.opts), ans: c.ans, why: `${cap(m.a)} → ${m.b}: ${R.why}. In the same way, ${q.a} → ${q.b}.`, sig: 'VA' + m.a + '>' + q.a + '>' + q.b, soft: 'VA' + q.a, fresh: 'VA' + q.a };
  }
  function wordGroup(fam) {
    const R = VC[fam], y = shuffle(R.y), c = choose(y[3], shuffle(R.n), str); if (!c) return;
    return { type: 'Verbal Classification', fam, prompt: 'The three words on top are alike in some way. Which word below belongs with them?', stim: { k: 'words', v: y.slice(0, 3) }, opts: text(c.opts), ans: c.ans, why: `They are all ${R.why}.`, sig: 'VC' + y.slice(0, 3).sort() + '>' + y[3], soft: 'VC' + fam, fresh: 'VC' + fam };
  }
  function sentence(fam) {
    const q = pick(VS[fam].p), c = choose(q.a, q.w, str), two = q.a.includes(' ... ');
    return { type: 'Sentence Completion', fam, prompt: two ? 'Which pair of words fits the blanks best?' : 'Which word fits the blank best?', stim: { k: 'text', v: q.s }, opts: text(c.opts), ans: c.ans, why: `“${q.a.split(' ... ').reduce((s, w) => s.replace('___', w), q.s)}”`, sig: 'VS' + q.s, soft: 'VS' + q.s };
  }

  /* ---------- Putting a test together ---------- */
  const KIND = { 'Verbal Analogies': [VA, wordPair], 'Sentence Completion': [VS, sentence], 'Verbal Classification': [VC, wordGroup], 'Number Series': [SER, series], 'Number Analogies': [ANA, analogy], 'Number Puzzles': [PUZ, puzzle], 'Figure Matrices': [MAT, matrix], 'Figure Classification': [CLS, classify], 'Paper Folding': [FOLD, folding] };
  const BATTERY = { verbal: ['Verbal Analogies', 'Sentence Completion', 'Verbal Classification'], quant: ['Number Series', 'Number Analogies', 'Number Puzzles'], nonverbal: ['Figure Matrices', 'Figure Classification', 'Paper Folding'] };
  const LEVEL = { grade: 1, hard: 2, expert: 3 };
  const hash = s => { let h = 5381, g = 52711; for (let i = 0; i < s.length; i++) { h = (h * 33) ^ s.charCodeAt(i); g = (g * 31) ^ s.charCodeAt(i); } return ((h >>> 0) * 1024 + ((g >>> 0) & 1023)).toString(36); };
  const optKey = o => o.t !== undefined ? o.t : key(o);

  /* Share the right answers evenly among the letters, never the same letter three times in a row. */
  function dealLetters(qs) {
    const n = qs[0].opts.length;
    for (;;) {
      const deck = shuffle(qs.map((_, i) => i % n)); if (deck.some((x, i) => i > 1 && x === deck[i - 1] && x === deck[i - 2])) continue;
      qs.forEach((q, i) => { const o = q.opts, t = deck[i];[o[t], o[q.ans]] = [o[q.ans], o[t]]; q.ans = t; }); return;
    }
  }

  /* seen: a Set of hashes of every question already used on this device. Repeats are never let through:
     when one kind of question runs out, another level or another kind takes its place. */
  function buildTest({ battery, level = 'hard', each = 15, choices = 5, seen = new Set() }) {
    const soft = new Set(), out = [], used = {};
    const find = (type, d0) => {
      const [G, make] = KIND[type], u = used[type] ??= {};
      for (const fresh of [true, false]) for (const d of [d0, d0 - 1, d0 + 1, d0 - 2, d0 + 2, d0 - 3, d0 + 3]) {
        const F = shuffle(Object.keys(G).filter(f => G[f].d[0] <= d && d <= G[f].d[1])).sort((a, b) => (u[a] || 0) - (u[b] || 0));
        for (const fam of F) for (let t = 0; t < 120; t++) {
          const q = make(fam, d);
          if (q && !soft.has(q.soft) && !seen.has(hash(q.sig)) && !(fresh && q.fresh && seen.has(hash(q.fresh)))) { u[fam] = (u[fam] || 0) + 1; q.d = d; return q; }
        }
      }
    };
    for (const type of BATTERY[battery]) {
      const part = [];
      for (let i = 0; i < each; i++) {
        const d = LEVEL[level] + Math.floor(i * 3 / each);
        const q = [type, ...shuffle(BATTERY[battery].filter(t => t !== type))].reduce((r, t) => r || find(t, d), null);
        if (!q) throw new Error('No new question left');
        soft.add(q.soft); seen.add(hash(q.sig)); if (q.fresh) seen.add(hash(q.fresh));
        if (choices === 4) { const rm = pick([0, 1, 2, 3, 4].filter(k => k !== q.ans)); q.opts.splice(rm, 1); if (rm < q.ans) q.ans--; }
        part.push(q);
      }
      out.push(...part);
    }
    dealLetters(out);
    return out.map(({ sig, soft, fresh, chk, fam, ...q }) => ({ ...q, fam, sig, soft, chk }));
  }
  return { buildTest, KIND, BATTERY, SIDES, CELLS, FILL, key, optKey, hash, seriesPredictions, pairPredictions, solvePuzzle, punchedSpots, opResults, feats, idx };
})();
