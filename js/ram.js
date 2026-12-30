/* सङ्क्षेप-रामायणम्: the whole book, verse by verse. Study page, practice round, reading page, test for each part. */
(function (root) {
  const { DATA, SECTIONS } = root.RAM, TEXT = root.RAM_TEXT, N = TEXT.length;
  const VIB = ['', 'प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'सम्बोधनम्'], VAC = ['', 'एकवचनम्', 'द्विवचनम्', 'बहुवचनम्'];
  const PUR = ['', 'उत्तमपुरुषः', 'मध्यमपुरुषः', 'प्रथमपुरुषः'], LIN = { m: 'पुं', f: 'स्त्री', n: 'नपुं', x: '' };
  const KIND = { t2: 'द्वितीया-तत्पुरुषः', t3: 'तृतीया-तत्पुरुषः', t4: 'चतुर्थी-तत्पुरुषः', t5: 'पञ्चमी-तत्पुरुषः', t6: 'षष्ठी-तत्पुरुषः', t7: 'सप्तमी-तत्पुरुषः', kd: 'कर्मधारयः', bv: 'बहुव्रीहिः', up: 'उपपद-तत्पुरुषः', nan: 'नञ्-तत्पुरुषः', dv: 'द्वन्द्वः', dg: 'द्विगुः', av: 'अव्ययीभावः' };
  const HINT = { bv: 'It points to someone outside the compound (यस्य, येन…).', up: 'A verb is hiding in the second half.', kd: 'Both halves are the same thing: one describes the other.', nan: 'It starts with “not”.', dv: '“This and that”.', dg: 'A number comes first.', av: 'It never changes, and the first word leads.' };
  const E = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  const shuffle = a => root.ACTK.shuffle(a), some = (a, n) => shuffle(a).slice(0, n), uniq = a => [...new Set(a)];
  /* the grammar line under a word */
  const gram = w => w.k === 'a' ? 'अव्ययम्' : w.k === 'v' ? `${w.stem} · ${w.x} · ${PUR[w.a]} ${VAC[w.b]}` : `${w.stem}${LIN[w.x] ? ` (${LIN[w.x]})` : ''} · ${VIB[w.a]} ${VAC[w.b]}`;
  const made = w => w.kind ? `${KIND[w.kind]} · ${w.vi}` : w.how || '';
  const full = w => `<b>${w.w}</b> ${w.m}<br><small>${gram(w)}${made(w) ? `<br>${made(w)}` : ''}</small>`;
  const ALL = Object.values(DATA), WORDS = ALL.flatMap(v => v.words);
  const small = new Set(['च', 'एव', 'तु', 'ह', 'न', 'अपि', 'इति', 'नु', 'हि']);
  const secOf = n => SECTIONS.findIndex(s => n >= s[0] && n <= s[1]);

  /* ---------- questions made from the analysis ---------- */
  const NOT = { 1: [2, 8], 2: [1, 8], 3: [4, 5], 4: [3, 5, 6], 5: [3, 4, 6], 6: [4, 5, 7], 7: [6, 1, 2] };
  const caseQ = (v, w) => { const c = [2, 3, 4, 5, 6, 7].filter(x => x !== w.a && !NOT[w.a].includes(x)), t = x => `${VIB[x]} ${VAC[w.b]}`; return { k: 'pick', q: `<b class="big">${w.w}</b><br>${w.m}<br>Which ending is this?`, o: [t(w.a), ...some(c, 3).map(t)], why: `${gram(w)}. ${made(w)}` }; };
  const verbQ = (v, w) => { const t = x => `${x.stem}, ${x.x}`; return { k: 'pick', q: `<b class="big">${w.w}</b><br>${w.m}<br>What is this verb made of?`, o: [t(w), ...some(uniq(WORDS.filter(x => x.k === 'v' && x.stem !== w.stem).map(t)), 2)], why: gram(w) }; };
  const kindQ = (v, w) => { const no = { t3: ['t6', 'nan'], t6: ['t3', 't7', 'up'], t7: ['t6'], up: ['t6', 't7', 't2', 't5', 'bv'], bv: ['nan', 'up'], nan: ['kd', 'bv'], kd: ['nan', 't6', 't3'], t5: ['t6'], t2: ['up'], t4: ['t6'], dv: [], dg: ['kd', 't6'], av: [] }[w.kind], o = ['t3', 't6', 't7', 'kd', 'bv', 'up', 'dv'].filter(x => x !== w.kind && !no.includes(x)); return { k: 'pick', q: `<b class="big">${w.w}</b><br>${w.m}<br>What kind of समास is it?`, o: [KIND[w.kind], ...some(o, 2).map(x => KIND[x])], why: `${w.vi}. ${HINT[w.kind] || 'The first half has a hidden ending: ' + VIB[+w.kind[1]] + '.'}` }; };
  const meanQ = v => { const near = ALL.filter(x => x !== v && Math.abs(x.n - v.n) < 9); return { k: 'pick', q: `<div class="vq">${TEXT[v.n - 1].join('<br>')}</div>What does the verse say?`, o: [v.en, ...some(near, 2).map(x => x.en)], why: v.note }; };
  const pairs = (list, f, n) => { const o = [], a = new Set(), b = new Set(); shuffle(list).forEach(w => { const r = f(w); if (o.length < n && !a.has(w.w) && !b.has(r)) { a.add(w.w); b.add(r); o.push([w.w, r]); } }); return o; };
  const casable = v => v.words.filter(w => w.k === 'n' && w.a > 1 && w.a < 8 && w.x !== 'x'), verbs = v => v.words.filter(w => w.k === 'v'), comps = v => v.words.filter(w => w.kind);
  function acts(n) {
    const v = DATA[n], L = [{ k: 'vread', n }];
    v.lines.forEach((_, i) => L.push({ k: 'vsplit', n, i }));
    const mp = pairs(v.words.filter(w => !small.has(w.w)), w => w.m, 5); if (mp.length > 2) L.push({ k: 'match', q: 'Match each word to its meaning', pairs: mp });
    some(uniq(casable(v).map(w => w.w)).map(x => casable(v).find(w => w.w === x)), 2).forEach(w => L.push(caseQ(v, w)));
    some(verbs(v), 1).forEach(w => L.push(verbQ(v, w)));
    const c = comps(v), cp = pairs(c, w => w.vi, 4); if (cp.length > 2) L.push({ k: 'match', q: 'Untie the compounds: match each to its विग्रह', pairs: cp });
    some(c, 1).forEach(w => L.push(kindQ(v, w)));
    L.push({ k: 'vtap', n }, { k: 'vprose', n }, meanQ(v));
    return L;
  }
  function testActs(s) {
    const vs = ALL.filter(v => v.n >= SECTIONS[s][0] && v.n <= SECTIONS[s][1]), L = some(vs, 3).map(v => ({ k: 'vtap', n: v.n }));
    some(vs, 3).forEach(v => L.push(meanQ(v))); some(vs.filter(v => casable(v).length), 3).forEach(v => L.push(caseQ(v, some(casable(v), 1)[0])));
    some(vs.filter(v => verbs(v).length), 2).forEach(v => L.push(verbQ(v, some(verbs(v), 1)[0]))); some(vs.filter(v => comps(v).length), 2).forEach(v => L.push(kindQ(v, some(comps(v), 1)[0])));
    return shuffle(L);
  }

  /* ---------- activities ---------- */
  const say = t => root.VOICE.btn(t), A = root.ACTS;
  const lineHtml = n => TEXT[n - 1].map((l, i) => `${l} ${i === TEXT[n - 1].length - 1 ? '॥' : '।'}`).join('<br>');
  A.vread = (h, a, fin) => {
    h.innerHTML = `<div class="ask">Read it aloud, slowly. You don’t need to understand it yet.</div><div class="vbig">${lineHtml(a.n)}<br>${say(TEXT[a.n - 1].join(' । '))}</div><p class="center"><button class="btn big">I have read it</button></p>`;
    h.querySelector('.btn.big').onclick = () => fin(null); h.solve = () => fin(null);
  };
  /* pull one line apart: tap its words in order */
  A.vsplit = (h, a, fin) => {
    const ws = DATA[a.n].lines[a.i], tiles = shuffle(ws.map(w => w.w)); let at = 0, bad = 0;
    h.innerHTML = `<div class="ask">Pull the line apart. Tap its words in the order you hear them.</div><div class="vbig">${TEXT[a.n - 1][a.i]}</div><div class="vs-out" aria-live="polite"></div><div class="vtiles">${tiles.map(t => `<button type="button">${t}</button>`).join('')}</div><div class="gl" role="status">Sandhi has hidden some endings. The tiles show the words as they were.</div>`;
    const out = h.querySelector('.vs-out'), gl = h.querySelector('.gl');
    h.querySelector('.vtiles').onclick = e => {
      const b = e.target.closest('button'); if (!b || b.disabled || at >= ws.length) return;
      if (b.textContent !== ws[at].w) { bad++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (bad % 2 === 0) gl.innerHTML = `Next comes the word for “${ws[at].m}”.`; return; }
      b.disabled = true; root.FX && FX.play('tap'); out.insertAdjacentHTML('beforeend', `<span>${ws[at].w}</span> `); gl.innerHTML = `<b>${ws[at].w}</b> ${ws[at].m}`; at++;
      if (at === ws.length) fin(bad <= Math.max(1, ws.length / 4), { why: ws.map(w => `<b>${w.w}</b> ${w.m}`).join(' · '), answer: ws.map(w => w.w).join(' ') });
    };
    h.solve = () => { while (at < ws.length) { const b = [...h.querySelectorAll('.vtiles button')].find(x => !x.disabled && x.textContent === ws[at].w); b.click(); } };
  };
  /* tap every word that answers a question */
  A.vtap = (h, a, fin) => {
    const v = DATA[a.n], need = v.tap.w;
    h.innerHTML = `<div class="ask">${v.tap.q}</div><div class="vtiles v">${v.lines.map(l => `<p>${l.map(w => `<button type="button" aria-pressed="false">${w.w}</button>`).join(' ')}</p>`).join('')}</div><p class="center"><button class="btn big" disabled>Check</button></p>`;
    const T = [...h.querySelectorAll('.vtiles button')], ck = h.querySelector('.btn.big'), on = b => b.getAttribute('aria-pressed') === 'true';
    h.querySelector('.vtiles').onclick = e => { const b = e.target.closest('button'); if (!b || ck.dataset.done) return; b.setAttribute('aria-pressed', !on(b)); ck.disabled = !T.some(on); };
    ck.onclick = () => {
      if (ck.dataset.done) return; ck.dataset.done = 1; ck.disabled = true;
      const got = T.filter(on).map(b => b.textContent), ok = uniq(need).every(w => got.includes(w)) && got.every(w => need.includes(w));
      T.forEach(b => { if (need.includes(b.textContent)) b.classList.add('yes'); else if (on(b)) b.classList.add('nope'); });
      fin(ok, { why: uniq(need).map(w => { const x = v.words.find(y => y.w === w); return `<b>${w}</b> ${x.m}, <small>${gram(x)}</small>`; }).join('<br>'), answer: need.join(' ') });
    };
    h.solve = () => { uniq(need).forEach(w => T.find(b => b.textContent === w).click()); ck.click(); };
  };
  A.vprose = (h, a, fin) => {
    const v = DATA[a.n];
    h.innerHTML = `<div class="ask">The same words in plain order (अन्वयः): who, whom, how, then the verb. Words in ( ) are understood.</div><div class="vprose">${v.anvaya} ${say(v.anvaya.replace(/[()]/g, ''))}</div><p class="center"><button class="btn big">Now I see it</button></p>`;
    h.querySelector('.btn.big').onclick = () => fin(null); h.solve = () => fin(null);
  };

  /* ---------- pages ---------- */
  const done = () => { const S = QUEST.state; return S.ram = S.ram || {}; };
  const next = () => { const D = done(); for (let i = 1; i <= N; i++) if (!D[i]) return i; return 0; };
  const HEAD = 'सङ्क्षेप-रामायणम्';
  const card = () => { QUEST.load(); const n = next(), d = Object.keys(done()).length; return `<a class="ramcard" href="#/ram${n ? '/' + n : ''}"><span>📜</span><span><b>${HEAD}</b><small>${n ? `${d ? 'Next: verse' : 'Start with verse'} ${n}, ${DATA[n].title}` : 'You have read all of it. Read it again?'}</small><i><u style="width:${d / N * 100}%"></u></i></span><em>${d}/${N}</em></a>`; };
  function index(main) {
    const D = done(), n = next(), d = Object.keys(D).length;
    main.innerHTML = `<a class="back" href="#/">← home</a><h1>${HEAD}</h1><p>The story of Rāma in ${N} verses, told by Nārada to Vālmīki. Every word is explained. Do one verse a day, or as many as you like.</p>
      <div class="rambar"><i><u style="width:${d / N * 100}%"></u></i><small>${d} of ${N} verses</small></div>
      <p><a class="btn big" href="#/ram/${n || 1}">${n ? (d ? 'Next verse: ' : 'Begin: verse ') + n : 'Read again from verse 1'} ▸</a></p>
      ${RAMLIVE.map(D, QUEST.state.heart || {})}
      ${SECTIONS.map(([a, b, t, s], i) => `<section class="ramsec"><h2>${t}</h2><p>${s}</p><div class="vnums">${Array.from({ length: b - a + 1 }, (_, k) => a + k).map(k => `<a href="#/ram/${k}" class="${(QUEST.state.heart || {})[k] ? 'lotus ' : ''}${D[k] ? 'ok' : ''}${k === n ? ' cur' : ''}" title="${E(DATA[k].title)}" aria-label="verse ${k}: ${E(DATA[k].title)}${D[k] ? ', done' : ''}">${k}</a>`).join('')}</div><p class="ramlinks"><a href="#/ram/s${i + 1}">Read this part through</a> · <a href="#/ram/s${i + 1}/play">Test myself on it</a></p></section>`).join('')}`;
    RAMLIVE.walk(main);
  }
  const words = v => v.lines.map(l => l.map(w => `<div class="vw2"><b>${w.w}</b><span>${w.m}</span><small>${gram(w)}</small>${made(w) ? `<small class="mk">${made(w)}</small>` : ''}</div>`).join('')).join('<hr>');
  function verse(main, n) {
    const v = DATA[n], s = SECTIONS[secOf(n)], nav = `<div class="vnav">${n > 1 ? `<a href="#/ram/${n - 1}">◂ ${n - 1}</a>` : '<span></span>'}<a href="#/ram">all verses</a>${n < N ? `<a href="#/ram/${n + 1}">${n + 1} ▸</a>` : '<span></span>'}</div>`;
    main.innerHTML = `<a class="back" href="#/ram">← ${HEAD}</a><p class="vsec">${s[2]} · verse ${n}${done()[n] ? ' · ✅' : ''}</p><h1>${v.title}</h1>
      <div class="vbig card">${lineHtml(n)}<br>${say(TEXT[n - 1].join(' । '))}</div>
      <p class="center"><a class="btn big" href="#/ram/${n}/play">Learn this verse ▸</a></p><p class="vacts"><a class="btn ghost" href="#/ram/${n}/chant">🎵 Chant it</a><a class="btn ghost" href="#/ram/${n}/heart">🪷 By heart</a></p>
      <details class="vd"><summary>Word by word (पदच्छेदः)</summary><div class="vwords">${words(v)}</div></details>
      <details class="vd"><summary>In plain order (अन्वयः)</summary><p class="vprose">${v.anvaya}</p></details>
      <details class="vd"><summary>Meaning</summary><p>${v.en}</p></details>
      <details class="vd"><summary>Worth noticing</summary><p>${v.note}</p></details>${nav}`;
  }
  function part(main, i) {
    const [a, b, t, s] = SECTIONS[i];
    main.innerHTML = `<a class="back" href="#/ram">← ${HEAD}</a><h1>${t}</h1><p>${s} Tap a word for help, ⓘ for the meaning.</p><div class="ps rampart">${ALL.filter(v => v.n >= a && v.n <= b).map(v => `<article><div class="vbig">${lineHtml(v.n)}</div><p>${v.lines.map(l => l.map(w => `<button type="button" class="gw" data-n="${v.n}" data-w="${v.words.indexOf(w)}">${w.w}</button>`).join(' ')).join(' <i>/</i> ')} <button type="button" class="tr" aria-label="meaning of verse ${v.n}">ⓘ</button><span class="tl" hidden>${v.en}</span></p><small><a href="#/ram/${v.n}">verse ${v.n}</a></small></article>`).join('')}</div><div class="gl" role="status">Tap any word.</div>`;
    const gl = main.querySelector('.gl');
    main.querySelector('.ps').onclick = e => { const g = e.target.closest('.gw'), x = e.target.closest('.tr'); if (g) { main.querySelectorAll('.gw.on').forEach(y => y.classList.remove('on')); g.classList.add('on'); gl.innerHTML = full(DATA[g.dataset.n].words[g.dataset.w]); } if (x) { const y = x.nextElementSibling; y.hidden = !y.hidden; } };
  }
  function page(main, arg, sub) {
    QUEST.load(); const m = /^s(\d)$/.exec(arg || ''), n = +arg;
    if (m && SECTIONS[m[1] - 1]) { const i = m[1] - 1; if (sub !== 'play') return part(main, i);
      return QUEST.run(main, { title: SECTIONS[i][2], hue: 28, home: '#/ram', acts: testActs(i), end: () => '', next: () => '<a class="btn big go-next" href="#/ram">The book ▸</a>' }); }
    if (!DATA[n]) return index(main);
    if (sub === 'chant') return RAMLIVE.chant(main, n);
    if (sub === 'heart') return RAMLIVE.heart(main, n);
    if (sub !== 'play') return verse(main, n);
    QUEST.run(main, { title: `Verse ${n}: ${DATA[n].title}`, hue: 28, home: '#/ram/' + n, acts: acts(n), end: (acc, st) => { const D = done(); D[n] = Math.max(D[n] || 0, st); QUEST.tick('read'); return `<div class="vbig">${lineHtml(n)}</div><p>${DATA[n].en}</p>`; },
      next: () => n < N ? `<a class="btn big go-next" href="#/ram/${n + 1}">Verse ${n + 1} ▸</a>` : '<a class="btn big go-next" href="#/ram">The whole book is yours ▸</a>' });
  }
  root.RAMA = { page, card, acts, testActs, next, gram, KIND };
  if (typeof module !== 'undefined') module.exports = root.RAMA;
})(typeof window !== 'undefined' ? window : globalThis);
