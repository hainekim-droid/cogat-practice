{
  /* Address of the family results store (see worker/). Empty: results stay on this device. */
  const SYNC = 'https://cogat-results.hainekim.workers.dev';
  const $ = i => document.getElementById(i), { stim, opt, why, esc } = Draw, L = 'ABCDE';
  const mem = {}, load = (k, d) => { try { return JSON.parse(localStorage.getItem('cogat.' + k)) ?? mem[k] ?? d; } catch { return mem[k] ?? d; } };
  const save = (k, v) => { mem[k] = v; try { v === null ? localStorage.removeItem('cogat.' + k) : localStorage.setItem('cogat.' + k, JSON.stringify(v)); return true; } catch { return false; } };
  const BAT = { verbal: ['Verbal', 'Word pairs, sentences, word groups', '언어'], quant: ['Quantitative', 'Number series, analogies, puzzles', '수리'], nonverbal: ['Nonverbal', 'Shape patterns, groups, paper folding', '비언어'] };
  const LVL = { grade: ['Warm-up', 'Easier questions to learn how each kind works.', '기본'], hard: ['Hard', 'Starts medium and gets harder. A good place to begin.', '어려움'], expert: ['Expert', 'The toughest questions, for when Hard feels easy.', '최상위'] };
  const TIME = { 60: ['60 min', 'Plenty of time to think.'], 30: ['30 min', 'Fast, closer to the speed of the real test.'] };
  const CH = { 5: ['5 (A–E)', 'Like the real test for this grade.'], 4: ['4 (A–D)', 'One wrong choice is taken away.'] };
  const KO = { 'Verbal Analogies': '단어 유추', 'Sentence Completion': '문장 완성', 'Verbal Classification': '단어 분류', 'Number Series': '수열', 'Number Analogies': '수 유추', 'Number Puzzles': '수 퍼즐', 'Figure Matrices': '도형 행렬', 'Figure Classification': '도형 분류', 'Paper Folding': '종이접기' };
  const set = { who: '', bat: 'quant', lvl: 'hard', time: '60', ch: '5', ...load('set', {}) };
  const pct = r => Math.round(r.ok / r.n * 1000) / 10, mmss = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
  const page = id => { for (const p of ['home', 'test', 'result', 'parents']) $(p).hidden = p !== id; scrollTo(0, 0); };
  /* "sam", "SAM " and "Sam" are one child: match names without case or extra spaces, show one spelling. */
  const same = n => n.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  const oneName = R => { const N = {}; for (const r of [...R].sort((a, b) => a.at - b.at)) { const n = r.who.trim().replace(/\s+/g, ' '); N[same(n)] = n[0].toUpperCase() + n.slice(1); } return R.map(r => ({ ...r, who: N[same(r.who)] })); };
  let T = null, tick = 0;

  /* ---------- Home ---------- */
  const choice = (box, items, k, draw) => { $(box).innerHTML = Object.keys(items).map(v => `<button type="button" class="pick" data-v="${v}" aria-pressed="${set[k] === v}">${draw(v)}</button>`).join(''); $(box).onclick = e => { const b = e.target.closest('[data-v]'); if (b) { set[k] = b.dataset.v; save('set', set); home(); } }; };
  const EG = { verbal: 'cub → bear', quant: '3, 7, 15, 31', nonverbal: opt({ k: 'f', s: 'circle', r: 0, m: 0, f: 2, z: 1, n: 1, is: 'star', if: 0 }) + opt({ k: 'f', s: 'hexagon', r: 0, m: 0, f: 0, z: 1, n: 1, is: 'square', if: 2 }) };
  function home() {
    const R = oneName(load('results', [])), names = [...new Set(R.map(r => r.who))]; if (T) { clearInterval(tick); }
    $('names').innerHTML = names.map((n, i) => `<button type="button" class="pick" data-i="${i}" aria-pressed="${same(n) === same(set.who)}">${esc(n)}</button>`).join('');
    $('names').onclick = e => { const b = e.target.closest('[data-i]'); if (b) { set.who = names[b.dataset.i]; save('set', set); home(); } };
    $('nick').value = set.who;
    choice('bats', BAT, 'bat', v => `<span class="eg">${EG[v]}</span><b>${BAT[v][0]}</b><small>${BAT[v][1]}</small>`);
    choice('lvls', LVL, 'lvl', v => LVL[v][0]); $('lvlhint').textContent = LVL[set.lvl][1];
    choice('times', TIME, 'time', v => TIME[v][0]); $('timehint').textContent = TIME[set.time][1];
    choice('chs', CH, 'ch', v => CH[v][0]); $('chhint').textContent = CH[set.ch][1];
    const now = load('now', null); $('resume').hidden = !now;
    if (now) { $('resume').innerHTML = `<p><b>${esc(now.who)}</b> has a ${BAT[now.bat][0]} test open, with ${now.a.filter(x => x !== null).length} of ${now.q.length} answered.</p><button type="button" class="go">Go back to it</button>`; $('resume').lastChild.onclick = () => { T = now; open(); }; }
    const K = load('kept', []);
    $('past').innerHTML = R.length ? `<h2>Finished tests on this computer</h2><div class="plist">${R.slice(-12).reverse().map(r => `<button type="button" data-r="${r.id}"${K.some(k => k.id === r.id) ? '' : ' disabled'}><b>${esc(r.who)}</b><span>${BAT[r.bat][0]}, ${LVL[r.lvl][0]}</span><span class="d">${new Date(r.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span><b>${r.ok} / ${r.n}</b></button>`).join('')}</div>` : '';
    $('past').onclick = e => { const b = e.target.closest('[data-r]'), k = b && K.find(k => k.id === b.dataset.r); if (k) result(R.find(r => r.id === k.id), k); };
    page('home'); net();
  }
  $('nick').oninput = e => { set.who = e.target.value.trim(); save('set', set); $('err').textContent = ''; };
  $('setup').onsubmit = e => {
    e.preventDefault(); set.who = $('nick').value.trim(); save('set', set);
    if (!set.who) { $('err').textContent = 'Type a nickname first, so your score is saved under it.'; $('nick').focus(); return; }
    set.who = oneName([...load('results', []), { at: Infinity, who: set.who }]).at(-1).who; save('set', set);
    begin();
  };
  function begin() {
    const seen = new Set(load('seen', [])), q = Engine.buildTest({ battery: set.bat, level: set.lvl, choices: +set.ch, seen });
    save('seen', [...seen]);
    const now = Date.now(); T = { id: now.toString(36) + Math.random().toString(36).slice(2, 8), who: set.who, bat: set.bat, lvl: set.lvl, limit: set.time * 60, from: now, i: 0, a: q.map(() => null), f: [], q: q.map(({ type, prompt, stim, opts, ans, why }) => ({ type, prompt, stim, opts, ans, why })) };
    save('now', T); open();
  }

  /* ---------- Taking the test ---------- */
  const left = () => Math.max(0, Math.ceil(T.limit - (Date.now() - T.from) / 1000));
  function open() { page('test'); $('ask').hidden = true; $('tname').textContent = `${T.who}, ${BAT[T.bat][0]}`; clearInterval(tick); tick = setInterval(clock, 500); clock(); if (T) show(); }
  function clock() { const s = left(); $('clock').textContent = mmss(s); $('clock').classList.toggle('low', s <= 300); if (!s) done(); }
  const kindOf = q => q.opts[0].t === undefined ? 'pic' : /^[\d½¼¾.]+$/.test(q.opts[0].t) ? 'num' : 'wide';
  function show() {
    const q = T.q[T.i], n = T.a.filter(x => x !== null).length;
    $('q').innerHTML = `<p class="kind">Question ${T.i + 1} of ${T.q.length}, ${q.type}</p><p class="ask">${q.prompt}</p><div class="stim">${stim(q.stim)}</div><div class="opts ${kindOf(q)}" style="--n:${q.opts.length}">${q.opts.map((o, k) => `<button class="opt" data-k="${k}" aria-pressed="${T.a[T.i] === k}" aria-label="Choice ${L[k]}${o.t ? ': ' + esc(o.t) : ''}"><span class="dot">${L[k]}</span>${opt(o)}</button>`).join('')}</div>`;
    $('done').textContent = `${n} of ${T.q.length} answered`;
    let last = ''; $('map').innerHTML = T.q.map((x, k) => (x.type !== last ? `<h3>${last = x.type}</h3>` : '') + `<button data-i="${k}" class="${T.a[k] !== null ? 'on' : ''}${T.f.includes(k) ? ' fl' : ''}"${k === T.i ? ' aria-current="true"' : ''} aria-label="Question ${k + 1}">${k + 1}</button>`).join('');
    $('prev').disabled = !T.i; $('next').textContent = T.i === T.q.length - 1 ? 'Finish' : 'Next'; $('flag').setAttribute('aria-pressed', T.f.includes(T.i));
  }
  const go = i => { if (i < 0) return; if (i >= T.q.length) return ask(); T.i = i; save('now', T); show(); scrollTo(0, 0); };
  const mark = k => { if (k >= T.q[T.i].opts.length) return; T.a[T.i] = T.a[T.i] === k ? null : k; save('now', T); show(); };
  const flag = () => { T.f = T.f.includes(T.i) ? T.f.filter(x => x !== T.i) : [...T.f, T.i]; save('now', T); show(); };
  const ask = () => { const n = T.a.filter(x => x === null).length; $('askp').textContent = n ? `${n} question${n > 1 ? 's have' : ' has'} no answer yet. A wrong guess costs nothing, so it is better to guess than to leave a blank.` : 'Every question has an answer.'; $('ask').hidden = false; $('yes').focus(); };
  $('q').onclick = e => { const b = e.target.closest('[data-k]'); if (b) mark(+b.dataset.k); };
  $('map').onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); };
  $('prev').onclick = () => go(T.i - 1); $('next').onclick = () => go(T.i + 1); $('flag').onclick = flag; $('finish').onclick = ask; $('no').onclick = () => { $('ask').hidden = true; }; $('yes').onclick = () => done();
  addEventListener('keydown', e => {
    if ($('test').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!$('ask').hidden) { if (e.key === 'Escape') $('ask').hidden = true; return; }
    const k = L.indexOf(e.key.toUpperCase()); if (e.key.length === 1 && k >= 0) mark(k); else if (e.key === 'ArrowRight') go(T.i + 1); else if (e.key === 'ArrowLeft') go(T.i - 1); else if (e.key.toLowerCase() === 'f') flag();
  });
  function done() {
    clearInterval(tick); const types = [...Engine.BATTERY[T.bat]], by = types.map(t => { const x = T.q.map((q, i) => [q, i]).filter(([q]) => q.type === t); return [x.filter(([q, i]) => q.ans === T.a[i]).length, x.length]; });
    const r = { id: T.id, at: Date.now(), who: T.who, bat: T.bat, lvl: T.lvl, n: T.q.length, ok: by.reduce((s, b) => s + b[0], 0), secs: Math.min(T.limit, Math.round((Date.now() - T.from) / 1000)), limit: T.limit, by };
    const kept = { id: T.id, q: T.q, a: T.a }; save('results', [...load('results', []), r]);
    for (let K = [...load('kept', []), kept].slice(-8); !save('kept', K) && K.length > 1;) K = K.slice(1);
    save('now', null); T = null; push(); result(r, kept);
  }

  /* ---------- Score and review ---------- */
  const bar = (n, [a, b]) => `<div class="hb"><span>${n}</span><i><b style="width:${b ? a / b * 100 : 0}%"></b></i><span>${b ? `${a} / ${b}` : '–'}</span></div>`;
  function result(r, k) {
    const goal = Math.ceil(r.n * .97), blank = k.a.filter(x => x === null).length;
    $('result').innerHTML = `<header class="score"><div class="in"><div><div class="big">${r.ok}<small> / ${r.n}</small></div><b>${pct(r)}% correct</b></div><div><p><b>${esc(r.who)}, ${BAT[r.bat][0]}, ${LVL[r.lvl][0]}.</b> ${r.ok >= goal ? `Goal reached: ${goal} or more right.` : `The goal is ${goal}. ${goal - r.ok} more to go.`} Time used: ${mmss(r.secs)}.${blank ? ` ${blank} left blank.` : ''}</p>${Engine.BATTERY[r.bat].map((t, i) => bar(t, r.by[i])).join('')}</div></div></header>
      <div class="pg"><div class="acts"><button class="go" id="again">New test, new questions</button><button class="plain" id="back">Home</button></div><p class="net" hidden></p>
      <h2>Look at your answers</h2><div class="seg" id="flt" style="margin-bottom:18px"></div><div id="list"></div></div>`;
    $('again').onclick = () => { set.who = r.who; set.bat = r.bat; save('set', set); begin(); }; $('back').onclick = home; review($('flt'), $('list'), k); page('result'); net();
  }
  const EN = { miss: 'Missed', all: 'All', right: 'right', none: a => `no answer, it was ${a}`, wrong: (m, a) => `you chose ${m}, it was ${a}`, clean: 'Nothing missed. Every answer is right.', type: t => t };
  const KR = { miss: '틀린 문제', all: '전체', right: '맞음', none: a => `답 안 함, 정답 ${a}`, wrong: (m, a) => `고른 답 ${m}, 정답 ${a}`, clean: '틀린 문제가 없어요. 전체를 누르면 푼 문제를 다 볼 수 있어요.', type: t => KO[t] || t };
  function review(flt, list, k, W = EN) {
    const miss = k.q.map((q, i) => i).filter(i => k.a[i] !== k.q[i].ans); let f = miss.length ? 'miss' : 'all';
    const draw = () => {
      flt.innerHTML = [['miss', `${W.miss} (${miss.length})`], ['all', `${W.all} (${k.q.length})`]].map(([v, t]) => `<button class="pick" data-f="${v}" aria-pressed="${v === f}">${t}</button>`).join('');
      list.innerHTML = (f === 'miss' ? miss : k.q.map((_, i) => i)).map(i => { const q = k.q[i], a = k.a[i], ok = a === q.ans; return `<article class="rev"><h3>${i + 1}. ${W.type(q.type)}: <span class="${ok ? 'yes' : 'no'}">${ok ? W.right : a === null ? W.none(L[q.ans]) : W.wrong(L[a], L[q.ans])}</span></h3><p>${q.prompt}</p><div class="stim">${stim(q.stim)}</div><div class="opts ${kindOf(q)}" style="--n:${q.opts.length}">${q.opts.map((o, j) => `<div class="opt${j === q.ans ? ' right' : j === a ? ' mine' : ''}"><span class="dot">${L[j]}</span>${opt(o)}</div>`).join('')}</div><p class="why">${why(q)}</p></article>`; }).join('') || `<p>${W.clean}</p>`;
    };
    flt.onclick = e => { const b = e.target.closest('[data-f]'); if (b) { f = b.dataset.f; draw(); } }; draw();
  }

  /* ---------- Family store: results are sent by themselves and tried again later if offline ---------- */
  let cloud = [], state = 'local', rich = false; const told = new Set();
  const code = () => load('family', ''), call = (o = {}, at = '') => fetch(SYNC + at, { ...o, headers: { 'x-family': code(), 'content-type': 'application/json' } });
  /* Deleting overwrites the stored result with an empty one under the same id. The empty one stays,
     so every device learns that the result is gone and none sends it again. */
  const GONE = '__deleted__', gone = () => new Set([...load('gone', []), ...cloud.filter(r => r.who === GONE).map(r => r.id)]);
  function tidy() { const g = gone(); for (const k of ['results', 'kept']) { const a = load(k, []), b = a.filter(r => !g.has(r.id)); if (b.length < a.length) save(k, b); } }
  const waiting = () => { const out = new Set([...cloud.map(r => r.id), ...load('sent', [])]); return load('results', []).filter(r => !out.has(r.id)); };
  async function push() {
    if (!SYNC || !code()) { state = 'local'; return net(); }
    await pull(); if (state !== 'live') return net(); tidy();
    /* A result goes with its questions and answers. Older results whose questions are still on this computer are filled in. */
    const wait = new Set(waiting().map(r => r.id)), has = new Set(cloud.filter(r => r.d).map(r => r.id)), K = new Map(rich ? load('kept', []).map(k => [k.id, k]) : []);
    for (const r of load('results', [])) {
      const k = K.get(r.id), more = k && !has.has(r.id) && !told.has(r.id); if (!wait.has(r.id) && !more) continue;
      try {
        let x = await call({ method: 'POST', body: JSON.stringify(more ? { ...r, d: { q: k.q, a: k.a } } : r) }); if (x.ok && more) told.add(r.id);
        if (!x.ok && more && wait.has(r.id)) x = await call({ method: 'POST', body: JSON.stringify(r) });
        if (x.ok && wait.has(r.id)) save('sent', [...load('sent', []), r.id]);
      } catch { state = 'off'; break; }
    }
    net();
  }
  /* Tell the child (and a parent looking on) whether scores leave this computer. */
  function net() {
    const n = waiting().length, few = n === 1 ? '1 score is' : `${n} scores are`;
    const t = !SYNC ? '' : !code() ? ['Scores stay on this computer for now. Ask a parent to open the family link here.', '부모님: 이 컴퓨터에서 아이용 링크를 한 번 열어 주세요. 이미 본 시험 결과도 같이 올라가요.']
      : state === 'code' ? ['The family link on this computer is not right. Ask a parent to open it again.', '부모님: 아이용 링크를 다시 열어 주세요.']
      : state === 'live' && !n ? ['Scores from this computer go to the parents’ page.', ''] : state === 'local' ? ''
      : [n ? `${few} waiting to be sent. Nothing is lost.` : 'The parents’ page cannot be reached right now. Scores are kept here.', '부모님: 인터넷이 연결되면 저절로 올라가요. 계속 이러면 이 컴퓨터에서 결과 저장소가 막혀 있을 수 있어요.'];
    for (const p of document.querySelectorAll('.net')) { p.hidden = !t; p.classList.toggle('warn', !!t && !!t[1]); p.innerHTML = t ? t[0] + (t[1] ? `<br><span lang="ko">${t[1]}</span>` : '') : ''; }
  }
  async function pull() { try { const x = await call(); state = x.ok ? 'live' : x.status === 401 ? 'code' : 'off'; rich = x.headers.get('x-detail') === '1'; if (x.ok) cloud = (await x.json()).filter(r => r && BAT[r.bat] && LVL[r.lvl] && Array.isArray(r.by)); } catch { state = 'off'; } }
  async function erase(list) {
    for (const r of list) {
      if (SYNC && code()) { try { const x = await call({ method: 'POST', body: JSON.stringify({ id: r.id, at: r.at, who: GONE, bat: r.bat, lvl: r.lvl, n: 1, ok: 0, secs: 0, limit: 0, by: [] }) }); if (!x.ok) return false; } catch { return false; } }
      save('gone', [...load('gone', []), r.id]);
    }
    tidy(); return true;
  }

  /* ---------- Parents' dashboard (in Korean) ---------- */
  const day = t => new Date(t).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });
  const mayErase = () => !SYNC || !code() || load('parent', false);
  const canSee = r => r.d || load('kept', []).some(k => k.id === r.id);
  const every = () => { const g = gone(); return [...new Map([...load('results', []), ...cloud].map(r => [r.id, r])).values()].filter(r => !g.has(r.id)); };
  function board(R, note) {
    R = oneName(R);
    const kids = [...new Set(R.map(r => r.who))].sort();
    $('parents').innerHTML = `<header class="hero"><div class="in" style="grid-template-columns:1fr"><div><h1>아이들 결과</h1><p>${note}</p></div></div></header><div class="pg"><div class="acts"><button class="plain" id="re">새로고침</button><button class="plain" id="ph">시험 화면으로</button></div>
    ${kids.map(w => { const M = R.filter(r => r.who === w).sort((a, b) => a.at - b.at), av = b => { const x = M.filter(r => r.bat === b).slice(-3); return x.length ? x.reduce((s, r) => s + r.ok, 0) / x.reduce((s, r) => s + r.n, 0) * 100 : null; };
      const rank = Object.keys(BAT).filter(b => av(b) !== null).sort((a, b) => av(b) - av(a)), top = rank.length === 3 ? rank.slice(0, 2) : [];
      const ty = Object.keys(BAT).flatMap(b => Engine.BATTERY[b].map((t, i) => [KO[t], M.filter(r => r.bat === b).slice(-3).reduce((s, r) => [s[0] + r.by[i][0], s[1] + r.by[i][1]], [0, 0])])).filter(x => x[1][1]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]);
      return `<section class="kid"><h2>${esc(w)}</h2><div class="trio">${Object.keys(BAT).map(b => { const x = M.filter(r => r.bat === b), a = av(b); return `<div class="${top.includes(b) ? 'top' : ''}"><h3>${BAT[b][2]} ${top.includes(b) ? '<span class="tag">강한 영역</span>' : ''}</h3><div class="n">${a === null ? '–' : a.toFixed(0) + '%'}</div><div class="bars" role="img" aria-label="${BAT[b][2]} 정답률 변화">${x.slice(-10).map(r => `<i style="height:${Math.max(3, pct(r))}%" title="${day(r.at)} ${r.ok}/${r.n}"></i>`).join('')}</div><div class="sm">${x.length ? `최근 ${x.at(-1).ok} / ${x.at(-1).n}, 모두 ${x.length}회` : '아직 본 시험이 없어요'}</div></div>`; }).join('')}</div>
      <h2 style="margin-top:28px">유형별 정답 (약한 순서)</h2>${ty.map(x => bar(...x)).join('')}
      <h2 style="margin-top:28px">최근 시험</h2><table><thead><tr><th>날짜</th><th>영역</th><th>난이도</th><th>점수</th><th>걸린 시간</th>${mayErase() ? '<th><span class="vh">지우기</span></th>' : ''}</tr></thead><tbody>${M.slice(-10).reverse().map(r => `<tr><td>${day(r.at)}</td><td>${BAT[r.bat][2]}</td><td>${LVL[r.lvl][2]}</td><td><b>${r.ok} / ${r.n}</b>${canSee(r) ? `<button class="see" data-see="${r.id}" aria-label="${day(r.at)} ${BAT[r.bat][2]} 문제 보기">문제 보기</button>` : ''}</td><td>${Math.max(1, Math.round(r.secs / 60))}분</td>${mayErase() ? `<td class="x"><button class="del" data-id="${r.id}" aria-label="${day(r.at)} ${BAT[r.bat][2]} 기록 지우기">지우기</button></td>` : ''}</tr>`).join('')}</tbody></table>${rich && M.slice(-10).some(r => !canSee(r)) ? '<p class="sm">“문제 보기”가 없는 시험은 아이 크롬북에서 연습 페이지를 한 번 열면 올라와요. 그 크롬북에서 본 최근 8개까지 돼요.</p>' : ''}${mayErase() ? `<p style="margin-top:14px"><button class="del" data-kid="${kids.indexOf(w)}">${esc(w)} 기록 모두 지우기 (${M.length}개)</button></p>` : ''}</section>`; }).join('') || '<p>아직 끝낸 시험이 없어요. 아이가 시험을 끝내면 여기에 나타나요.</p>'}
    <p class="sm">큰 숫자는 영역별 최근 3회 정답률이에요. 학교에서 말하는 97은 보통 백분위(또래 중 상위 3%)라서 정답률과는 다른 숫자예요. 이 연습 시험으로는 백분위를 알 수 없어요.${mayErase() ? '' : ' 기록 지우기는 부모용 링크를 연 기기에서만 할 수 있어요.'}</p></div>`;
    for (const b of $('parents').querySelectorAll('.del')) b.onclick = () => sure(b.dataset.id ? R.filter(r => r.id === b.dataset.id) : R.filter(r => r.who === kids[b.dataset.kid]));
    for (const b of $('parents').querySelectorAll('.see')) b.onclick = () => { location.hash = '#test-' + b.dataset.see; };
    $('ph').onclick = () => { location.hash = ''; }; $('re').onclick = parents;
  }
  function sure(list) {
    const a = list[0], box = document.createElement('div'); box.className = 'sure'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML = `<div><h2>${list.length > 1 ? `${esc(a.who)} 기록 ${list.length}개를 모두 지울까요?` : '이 기록을 지울까요?'}</h2><p>${list.length > 1 ? '' : `${esc(a.who)}, ${day(a.at)}, ${BAT[a.bat][2]} ${a.ok} / ${a.n}. `}지우면 모든 기기에서 없어지고 되돌릴 수 없어요.</p><p class="err"></p><button class="go">지우기</button><button class="plain">그대로 두기</button></div>`;
    const [yes, no] = box.querySelectorAll('button'), shut = () => box.remove(); no.onclick = shut; box.onkeydown = e => { if (e.key === 'Escape') shut(); };
    yes.onclick = async () => { yes.disabled = true; yes.textContent = '지우는 중'; if (await erase(list)) { shut(); parents(); } else { yes.disabled = false; yes.textContent = '다시 지우기'; box.querySelector('.err').textContent = '다 지우지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'; } };
    document.body.append(box); no.focus();
  }
  async function parents() {
    page('parents');
    const N = { local: '이 기기에서 본 시험 결과예요.', live: '모든 기기의 결과가 자동으로 모여요.', code: '가족 링크가 맞지 않아요. 받은 링크를 다시 열어 주세요. 지금은 이 기기의 결과만 보여요.', off: '인터넷 연결이 안 돼서 이 기기의 결과만 보여요.' };
    if (!SYNC || !code()) return board(every(), N.local); board(every(), '결과를 불러오는 중이에요.'); await push(); if (!$('parents').hidden && location.hash === '#parents') board(every(), N[state]);
  }

  /* One finished test for parents: every question, the child's answer, the right one and why. */
  async function look(id) {
    const here = () => location.hash === '#test-' + id, box = $('parents');
    const top = (h, p) => `<header class="score"><div class="in">${h}</div></header><div class="pg"><div class="acts"><button class="plain" id="up">결과 목록으로</button></div>${p}</div>`;
    const put = (h, p) => { box.innerHTML = top(h, p); $('up').onclick = () => { location.hash = '#parents'; }; };
    page('parents'); put('<b>문제를 불러오는 중이에요.</b>', ''); if (!every().some(r => r.id === id)) await push(); if (!here()) return;
    const r = oneName(every()).find(r => r.id === id); let k = load('kept', []).find(k => k.id === id);
    if (r && !k && code()) try { const x = await call({}, `?test=${r.at}:${id}`); if (x.ok) k = JSON.parse(await x.text(), (_, v) => typeof v === 'string' ? v.replace(/[<>]/g, '').replace(/"/g, '”') : v); } catch { }
    if (!here()) return; if (!r || !k) return put('<b>이 시험의 문제를 불러오지 못했어요.</b>', '<p>인터넷 연결을 확인하고 목록에서 다시 눌러 주세요.</p>');
    put(`<div><div class="big">${r.ok}<small> / ${r.n}</small></div><b>정답률 ${pct(r)}%</b></div><div><p><b>${esc(r.who)}, ${BAT[r.bat][2]}, ${LVL[r.lvl][2]}</b><br>${day(r.at)}, ${mmss(r.secs)} 걸림</p>${Engine.BATTERY[r.bat].map((t, i) => bar(KO[t], r.by[i])).join('')}</div>`, '<div class="seg" style="margin-bottom:18px"></div><div></div>');
    const flt = box.querySelector('.seg'); review(flt, flt.nextElementSibling, k, KR);
  }

  /* One family link sets up a device: …/#family-CODE for the children, …/#parents-CODE for parents. */
  function route() {
    const m = location.hash.match(/^#(family|parents)-([\w-]{8,64})$/); if (m) { save('family', m[2]); if (m[1] === 'parents') save('parent', true); try { history.replaceState(null, '', m[1] === 'parents' ? '#parents' : location.pathname); } catch { } }
    const one = location.hash.match(/^#test-([a-z0-9]{6,24})$/); if (one) look(one[1]); else if (m ? m[1] === 'parents' : location.hash === '#parents') parents(); else { const now = load('now', null); if (now && !T) T = now; T ? open() : home(); }
  }
  $('bubbles').innerHTML = [2, 0, 4, 1].map((a, r) => `<text x="6" y="${40 + r * 46}" font-size="20" font-weight="700" fill="#1d1b2e">${r + 1}</text>` + [0, 1, 2, 3, 4].map(c => `<circle cx="${54 + c * 50}" cy="${33 + r * 46}" r="17" fill="${c === a ? '#22222e' : '#fff'}" stroke="#b3152b" stroke-width="2.5"/>` + (c === a ? '' : `<text x="${54 + c * 50}" y="${39 + r * 46}" text-anchor="middle" font-size="16" fill="#b3152b">${L[c]}</text>`)).join('')).join('');
  addEventListener('hashchange', () => { route(); push(); }); addEventListener('online', push); document.addEventListener('visibilitychange', () => { if (!document.hidden && waiting().length) push(); }); route(); push();
}
