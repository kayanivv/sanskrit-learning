/* The learning system: map, runs, fading stops, cards. */
(function () {
  const J = JOURNEY, K = ACTK, KEY = 'sk.quest', DAY = 864e5, GAP = [0, 1, 3, 7, 21, 60];
  let S = { stops: {}, cards: {}, best: {}, xp: 0, days: {}, said: {} };
  const load = () => { try { S = Object.assign({ stops: {}, cards: {}, best: {}, xp: 0, days: {}, said: {} }, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* fresh start */ } };
  load();
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const FLAT = J.flatMap(c => c.stops.map(s => Object.assign(s, { ch: c, key: c.id + '.' + s.id })));
  const byKey = Object.fromEntries(FLAT.map(s => [s.key, s]));
  const done = s => !!S.stops[s.key], fading = s => done(s) && S.stops[s.key].due <= Date.now();
  const nextStop = () => FLAT.find(s => !done(s));
  const chDone = id => J.find(c => c.id === id).stops.every(done);
  const RANKS = [[0, 'बटुः', 'beginner'], [150, 'शिष्यः', 'disciple'], [500, 'छात्रः', 'student'], [1200, 'स्नातकः', 'graduate'], [2500, 'पण्डितः', 'scholar'], [4500, 'वैयाकरणः', 'grammarian']];
  const rank = () => { let i = 0; while (RANKS[i + 1] && S.xp >= RANKS[i + 1][0]) i++; const lo = RANKS[i][0], hi = RANKS[i + 1] ? RANKS[i + 1][0] : lo + 1; return { i, name: RANKS[i][1], en: RANKS[i][2], pct: RANKS[i + 1] ? (S.xp - lo) / (hi - lo) * 100 : 100, next: RANKS[i + 1] }; };
  const tier = n => n >= 12 ? 3 : n >= 5 ? 2 : n >= 1 ? 1 : 0;
  const earn = (n, k) => { if (!n || !PD.sutras[n]) return false; const isNew = !S.cards[n]; S.cards[n] = (S.cards[n] || 0) + (k || 1); return isNew; };

  /* ---------- map ---------- */
  function hills(hue, seed) { let d = 'M0 60'; for (let x = 0; x <= 400; x += 40) d += ` Q${x + 20} ${18 + ((x * 7 + seed * 53) % 34)} ${x + 40} ${40 + ((x * 3 + seed * 31) % 18)}`; return `<svg class="hills" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d} V60Z"/></svg>`; }
  function verse() {
    return `<section class="verse-strip" aria-label="Your goal"><small>Your goal: read this in the original</small><div class="vs">${VERSE.map((w, i) => `<button class="vw${chDone(w[3]) ? ' lit' : ''}" data-i="${i}">${w[0]}</button>${w[4] ? '' : ' '}${i === 3 ? '<br>' : ''}`).join('')}</div><p class="vinfo">${VERSE.filter(w => chDone(w[3])).length} of ${VERSE.length} words lit. ${VERSE.every(w => chDone(w[3])) ? 'Tap any word to see how it is built.' : 'Finish chapters to light the rest.'}</p></section>`;
  }
  /* today: three small things, about five minutes. Nothing is lost by missing a day. */
  const today = () => 'p' + DAILY.dayNo(), did = k => (S.days[today()] || {})[k];
  const tick = k => { const d = S.days[today()] = S.days[today()] || {}; d[k] = 1; };
  const todaySaying = () => { const id = (S.days[today()] || {}).sid, fresh = SAYINGS.filter(x => !S.said[x.id]); return id ? SAYINGS.find(x => x.id === id) : (fresh.length ? fresh : SAYINGS)[fresh.length ? 0 : DAILY.dayNo() % SAYINGS.length]; };
  function todayBox(nx) {
    const n = Object.keys(S.days).length, f = FLAT.some(fading);
    const L = [['puzzle', '#/puzzle', '🧩', 'Today’s word', 'guess the form'], ['saying', '#/saying/' + todaySaying().id, '🪷', 'A real saying', 'read it, own it'], ['word', WORDS.nextLink(), '🌱', 'Words', WORDS.known() ? `${WORDS.known()} of ${WORDS.ALL.length} met` : 'five new ones'], ['read', '#/read/' + READING.nextRead().id, '📖', 'Read', READING.nextRead().en.split('.')[0]], ['stop', f ? '#/refresh' : nx ? '#/go/' + nx.key : '#/arcade', '⛰️', f ? 'Refresh' : nx ? 'One stop' : 'Arcade', f ? 'keep it yours' : nx ? nx.name : 'play a round']];
    return `<section class="today"><h2>A few minutes today</h2><div class="t3">${L.map(([k, h, i, a, b]) => `<a href="${h}" class="${did(k) ? 'ok' : ''}"><i>${did(k) ? '✅' : i}</i><b>${a}</b><small>${b}</small></a>`).join('')}</div><p>${L.every(l => did(l[0])) ? 'All done. साधु! Stop here with a clear conscience.' : n ? `You have played on ${n} day${n > 1 ? 's' : ''}. Miss one, lose nothing.` : 'Any order. Any one of them counts.'}</p></section>`;
  }
  const puzzle = (main, arg) => { load(); DAILY.puzzle(main, arg ? 'more' : '', (day, gain) => { if (!day || !did('puzzle')) S.xp += gain; tick('puzzle'); save(); }); };
  function saying(main, id) {
    load(); const s = SAYINGS.find(x => x.id === id); if (!s) return sayings(main);
    run(main, { title: s.t, hue: 330, acts: DAILY.sayActs(s), end: () => { S.said[s.id] = 1; const first = !did('saying'); tick('saying'); if (first) S.days[today()].sid = s.id; return `<p>${VOICE.btn(s.t)} ${s.m}</p><p class="note">${Object.keys(S.said).length} of ${SAYINGS.length} sayings are yours. <a href="#/saying">See them all</a></p>`; }, next: () => '<a class="btn big go-next" href="#/">Home ▸</a>' });
  }
  function sayings(main) {
    main.innerHTML = `<a class="back" href="#/">← home</a><h1>Sayings</h1><p>Real Sanskrit people still quote. About a minute each.</p><div class="grid2">${SAYINGS.map(s => `<a class="tile" href="#/saying/${s.id}"><strong>${S.said[s.id] ? '🪷 ' : ''}${s.t}</strong><small>${S.said[s.id] ? s.m : 'open it'}</small></a>`).join('')}</div>`;
  }
  /* already know a chapter? prove it in one go */
  function skip(main, id) {
    load(); const c = J.find(x => x.id === id); if (!c) return home(main);
    const per = Math.max(1, Math.ceil(9 / c.stops.length)), acts = K.shuffle(c.stops.flatMap(s => K.shuffle(playable(s)).slice(0, per).map(a => Object.assign(a, { from: s.name })))).slice(0, 12);
    run(main, { title: 'Test-out: ' + c.name, hue: c.hue, acts, end: acc => { const ok = acc >= 0.8; if (ok) c.stops.forEach(s => { if (!done(s)) mark(s, 1, acc); }); return ok ? `<p><b>${c.name} is yours.</b> All ${c.stops.length} stops are marked done. They will come back in Refresh.</p>` : '<p>You need 80% first time to skip. Nothing lost: the stops are short, and you now know which ones to play.</p>'; },
      next: () => { const n = nextStop(); return n ? `<a class="btn big go-next" href="#/go/${n.key}">${n.name} ▸</a>` : '<a class="btn big go-next" href="#/">Home ▸</a>'; } });
  }
  function home(main) {
    load();
    const lr = lastRun(), nx = nextStop(), f = FLAT.filter(fading), r = rank(), n = FLAT.filter(done).length;
    main.innerHTML = `<div class="quest">
      <section class="hq"><div class="hq-bird">${FX.parrot(f.length ? 'think' : 'happy')}</div><div class="hq-main"><div class="rank"><b>${r.name}</b> <small>${r.en} · ${S.xp} points${r.next ? ` · next: ${r.next[1]} at ${r.next[0]}` : ''}</small><i><u style="width:${r.pct}%"></u></i></div>
        <p class="hq-say">${!n ? 'नमस्ते! I am शुक. Two minutes from now you will have made a mouse eat an elephant, in correct Sanskrit.' : f.length ? `${f.length} ${f.length > 1 ? 'ideas are' : 'idea is'} fading. A quick refresh keeps ${f.length > 1 ? 'them' : 'it'} yours.` : nx ? `Next: <b>${nx.name}</b>. About two or three minutes.` : 'You have walked the whole road. Refresh, or play in the arcade.'}</p>
        ${lr ? `<p class="carry"><a class="btn big" href="${K.esc(lr[0])}">Carry on: ${K.esc(lr[1].title)} ▸</a> <small>${lr[1].i} of ${lr[1].q.length} done</small></p>` : ''}
        <div class="row">${lr && nx && lr[0] === '#/go/' + nx.key ? '' : nx ? `<a class="btn${lr ? ' ghost' : ''} big" href="#/go/${nx.key}">${n ? 'Continue' : 'Start'} ▸</a>` : '<a class="btn big" href="#/arcade">Arcade ▸</a>'}${n ? `<a class="btn ghost big${f.length ? ' pulse' : ''}" href="#/refresh">Refresh${f.length ? ' ' + f.length : ''}</a>` : ''}</div></div></section>
      ${todayBox(nx)}
      ${RAMA.card()}
      ${verse()}
      ${J.map((c, ci) => `<section class="chap" style="--h:${c.hue}">${hills(c.hue, ci + 1)}<header><h2>${c.name}</h2><span>${c.sa}</span><p>${c.blurb}</p>${chDone(c.id) ? '' : `<a class="skip" href="#/skip/${c.id}">I know this. Test me and skip ⏭</a>`}</header><ol class="path">${c.stops.map((s, i) => {
        const st = S.stops[s.key], cur = s === nx, x = [0, 34, 48, 34, 0, -34, -48, -34][i % 8];
        return `<li style="--x:${x}px"><a href="#/go/${s.key}" class="stop${st ? ' done' : ''}${fading(s) ? ' fade' : ''}${cur ? ' cur' : ''}${s.boss ? ' boss' : ''}"${cur ? ' id="cur"' : ''}><span class="pad">${st ? '✓' : s.boss ? '♛' : i + 1}</span><span class="nm">${s.name}<small>${st ? '★'.repeat(st.stars) + '☆'.repeat(3 - st.stars) + (fading(s) ? ' · fading' : '') : ''}</small></span></a></li>`;
      }).join('')}</ol></section>`).join('')}</div>`;
    main.querySelector('.vs').onclick = e => { const b = e.target.closest('.vw'); if (!b) return; const w = VERSE[+b.dataset.i], c = J.find(x => x.id === w[3]); main.querySelector('.vinfo').innerHTML = chDone(w[3]) ? `<b>${w[0]}</b> ${w[1]}. ${w[2]}.` : `Finish <b>${c.name}</b> to light this word.`; };
  }

  /* ---------- unfinished runs: kept after every answer, so closing the tab loses nothing ---------- */
  const RUNS = 'sk.run';
  const runs = () => { try { const r = JSON.parse(localStorage.getItem(RUNS) || '{}'); return Object.fromEntries(Object.entries(r).filter(([h, x]) => (/^#\/(go|saying|skip|word|ram)\//.test(h) || READS.some(r => h === '#/read/' + r.id)) && x && Array.isArray(x.q) && x.i < x.q.length && Date.now() - x.t < 30 * DAY && x.q.every(a => a && ACTS[a.k]))); } catch (e) { return {}; } };
  const keep = (id, r) => { const a = runs(); delete a[id]; if (r) a[id] = r; localStorage.setItem(RUNS, JSON.stringify(Object.fromEntries(Object.entries(a).sort((x, y) => y[1].t - x[1].t).slice(0, 5)))); };
  const lastRun = () => Object.entries(runs()).sort((x, y) => y[1].t - x[1].t)[0];

  /* ---------- a run ---------- */
  const CHEER = ['साधु!', 'शोभनम्!', 'उत्तमम्!', 'बाढम्!', 'अतिशोभनम्!'];
  function run(main, o) { // o: {title, hue, acts, end(right,total)->html, back}
    let q = o.acts.slice(), i = 0, combo = 0, bestCombo = 0, right = 0, total = q.filter(a => a.k !== 'say' && a.k !== 'read' && a.k !== 'passage' && a.k !== 'meet' && a.k !== 'vread' && a.k !== 'vprose').length, pts = 0; const cards = [];
    const id = /^#\/(go|read|saying|skip|word|ram)\//.test(location.hash) && !/^#\/word\/review/.test(location.hash) ? location.hash : '', old = id && runs()[id]; let resumed = false;
    if (old) { q = old.q; i = old.i; combo = old.combo; bestCombo = old.best; right = old.right; total = old.total; pts = old.pts; cards.push(...old.cards); resumed = true; }
    const hold = at => { if (id && at > 0) keep(id, at < q.length ? { title: o.title, q, i: at, combo, best: bestCombo, right, total, pts, cards, t: Date.now() } : null); };
    main.innerHTML = `<div class="run" style="--h:${o.hue}"><div class="run-top"><a class="x" href="${o.home || '#/'}" aria-label="leave">✕</a><div class="pbar"><i></i></div><span class="combo"></span></div><div class="act-tag"></div><div class="card act-card"></div><div class="sheet" hidden></div></div>`;
    const R = main.querySelector('.run'), card = R.querySelector('.act-card'), sheet = R.querySelector('.sheet'), cb = R.querySelector('.combo'), tagEl = R.querySelector('.act-tag');
    let host, waiting = false;
    const show = () => {
      sheet.hidden = true; waiting = false; R.querySelector('.pbar i').style.width = i / q.length * 100 + '%';
      if (i >= q.length) return finish();
      const a = q[i]; tagEl.textContent = a.retry ? 'One more go' : a.from ? 'From before: ' + a.from : '';
      if (resumed) { resumed = false; cb.textContent = combo > 1 ? `🔥 ${combo}` : ''; tagEl.innerHTML = 'Picked up where you left off · <button class="linkish" type="button">start over</button>'; tagEl.firstElementChild.onclick = () => { keep(id); run(main, o); }; }
      card.innerHTML = '<div></div>'; host = card.firstChild; card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter'); window.SK && SK.reset();
      ACTS[a.k](host, a, (ok, x) => {
        if (waiting) return; if (ok === null) { i++; hold(i); FX.play('tap'); return show(); }
        waiting = true; x = x || {};
        if (ok) { combo++; bestCombo = Math.max(bestCombo, combo); if (!a.retry) right++; pts += 10 + Math.min(10, combo); FX.play('good', combo); FX.at(x.at || card, 12 + combo * 3); }
        else { combo = 0; FX.play('bad'); if (!a.retry) q.push(Object.assign({}, a, { retry: 1 })); }
        if (o.res && !a.retry) { o.res(a, !!ok); save(); }
        [].concat(x.cards || [], x.s || []).forEach(n => { if (ok && earn(n)) cards.push(n); });
        hold(i + 1); if (cards.length) save();
        cb.textContent = combo > 1 ? `🔥 ${combo}` : ''; cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
        sheet.className = 'sheet ' + (ok ? 'ok' : 'no');
        sheet.innerHTML = `<div class="sh-in">${FX.parrot(ok ? 'happy' : 'think')}<div class="sh-t"><b>${ok ? CHEER[Math.random() * CHEER.length | 0] : 'Not yet.'}</b>${!ok && x.answer ? ` It is <span class="form">${x.answer}</span>.` : ''}<p>${x.why || ''}</p>${x.s ? `<details><summary>${x.s} ${K.esc(K.sname(x.s))}</summary>${PLAY.sutraCard(x.s)}</details>` : ''}${x.player ? '<details class="pl"><summary>Watch it slowly</summary><div></div></details>' : ''}</div><button class="btn big cont">Continue</button></div>`;
        if (x.player) sheet.querySelector('.pl').addEventListener('toggle', e => { if (e.target.open && !e.target.lastElementChild.innerHTML) PLAY.player(e.target.lastElementChild, x.player); });
        sheet.hidden = false; const c = sheet.querySelector('.cont'); c.onclick = () => { i++; show(); }; setTimeout(() => c.isConnected && c.focus({ preventScroll: true }), 60);
      });
    };
    const key = e => { if (!R.isConnected) return document.removeEventListener('keydown', key); if (!waiting && host && host.keys && /^[1-9]$/.test(e.key) && !/INPUT/.test(document.activeElement.tagName)) host.keys(e.key); };
    document.addEventListener('keydown', key);
    const finish = () => {
      const acc = total ? right / total : 1, stars = acc >= 0.9 ? 3 : acc >= 0.65 ? 2 : 1, before = rank().i; pts += stars * 10; S.xp += pts;
      const extra = o.end(acc, stars) || ''; save(); if (id) keep(id); const up = rank().i > before;
      FX.play('win'); FX.burst(innerWidth / 2, innerHeight / 3, 90); R.querySelector('.pbar i').style.width = '100%'; cb.textContent = ''; tagEl.textContent = '';
      card.innerHTML = `<div class="fin">${FX.parrot('dance')}<h2>${o.title}</h2><div class="stars3">${[1, 2, 3].map(n => `<span class="${n <= stars ? 'on' : ''}" style="--d:${n * 180}ms">★</span>`).join('')}</div><p>${right} of ${total} first time · best run ${bestCombo} · +${pts} points</p>${up ? `<p class="rankup">New rank: <b>${rank().name}</b>, ${rank().en}</p>` : ''}${extra}${cards.length ? `<h3>New sūtra cards</h3><div class="won">${[...new Set(cards)].map((n, k) => `<div class="scard mini" style="--d:${300 + k * 120}ms"><small>${n}</small><b>${K.esc(K.sname(n))}</b></div>`).join('')}</div>` : ''}<div class="row" style="justify-content:center"><a class="btn ghost big" href="#/">Map</a>${o.next ? o.next() : ''}</div></div>`;
      const b = card.querySelector('.go-next'); b && b.focus({ preventScroll: true });
    };
    show();
    main.autoSolve = () => { if (!R.isConnected) return 'gone'; if (card.querySelector('.fin')) return 'fin'; if (waiting) { sheet.querySelector('.cont').click(); return 'cont'; } host.solve(); return 'solve'; };
    main.state = () => ({ i, n: q.length, right, total, k: q[i] && q[i].k });
  }

  const playable = s => s.acts().filter(a => a.k !== 'say');
  const mark = (s, stars, acc) => { const o = S.stops[s.key], box = o ? (acc >= 0.6 ? Math.min(5, o.box + (o.due <= Date.now() ? 1 : 0)) : 1) : 1; S.stops[s.key] = { box, stars: Math.max(stars, o ? o.stars : 0), due: Date.now() + GAP[box] * DAY }; };
  function go(main, key) {
    const s = byKey[key]; if (!s) return home(main);
    /* two questions from earlier stops first: mixing old with new is what makes it stick */
    const old = K.shuffle(FLAT.filter(x => done(x) && x !== s)).sort((a, b) => S.stops[a.key].due - S.stops[b.key].due).slice(0, 2).map(x => Object.assign(K.shuffle(playable(x))[0], { from: x.name }));
    const acts = s.acts(), head = acts[0].k === 'say' ? 1 : 0; let lit = [];
    run(main, { title: s.name, hue: s.ch.hue, acts: [...acts.slice(0, head), ...acts.slice(head, head + 2), ...old, ...acts.slice(head + 2)],
      end: (acc, stars) => { const was = chDone(s.ch.id); mark(s, stars, acc); tick('stop'); if (!was && chDone(s.ch.id)) lit = VERSE.filter(w => w[3] === s.ch.id); if (key === 'verse.whole') { [400, 1000, 1700].forEach((t, k) => setTimeout(() => FX.burst(innerWidth * (k + 1) / 4, innerHeight / 3, 70, ['🪷', '🌼', '✨']), t)); return `<div class="lit-box grand"><small>The ascetic Vālmīki asked Nārada, devoted to austerity and study, best of the masters of speech, foremost of sages.</small>${VERSE.map((w, i) => `<b class="vw lit" style="--d:${600 + i * 260}ms">${w[0]}</b>${w[4] ? '' : ' '}${i === 3 ? '<br>' : ''}`).join('')}</div><p><b>You read the रामायण.</b> Every ending in it was yours to explain.</p>`; } return lit.length ? `<div class="lit-box"><small>${s.ch.name} complete. The verse lights up:</small>${lit.map(w => `<b class="vw lit">${w[0]}</b>`).join(' ')}</div>` : `<p class="note"><a href="#/topic/${s.t}">Read more about this</a></p>`; },
      next: () => { const n = nextStop(); return n ? `<a class="btn big go-next" href="#/go/${n.key}">${n.name} ▸</a>` : '<a class="btn big go-next" href="#/arcade">Arcade ▸</a>'; } });
  }
  function refresh(main) {
    const ds = FLAT.filter(done).sort((a, b) => S.stops[a.key].due - S.stops[b.key].due).slice(0, 4);
    if (!ds.length) return home(main);
    const acts = ds.flatMap(s => K.shuffle(playable(s)).slice(0, 2).map(a => Object.assign(a, { from: s.name })));
    run(main, { title: 'Refreshed', hue: 145, acts: K.shuffle(acts), end: acc => { ds.forEach(s => mark(s, S.stops[s.key].stars, acc)); tick('stop'); return `<p class="note">Kept fresh: ${ds.map(s => s.name).join(', ')}</p>`; }, next: () => FLAT.some(fading) ? `<a class="btn big go-next" href="#/refresh/${S.xp}">Refresh more ▸</a>` : '' });
  }

  /* ---------- cards ---------- */
  function cards(main) {
    load(); const all = Object.keys(PD.sutras).filter(n => K.GIST[n] || S.cards[n] || SUTRAS.some(x => x[1] === n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })), have = all.filter(n => S.cards[n]);
    main.innerHTML = `<h1>Sūtra cards <small>${have.length} of ${all.length}</small></h1><p>Use a sūtra correctly to win its card. Use it often and it turns silver, then gold.</p><div class="deck">${all.map((n, i) => S.cards[n] ? `<button class="scard t${tier(S.cards[n])}" data-n="${n}" style="--d:${Math.min(i, 30) * 20}ms"><small>${n}</small><b>${K.esc(K.sname(n))}</b><span>${K.gist(n)}</span><em>used ${S.cards[n]}×</em></button>` : `<div class="scard locked"><small>${n}</small><b>?</b></div>`).join('')}</div><dialog class="cdlg"><div></div><button class="btn">Close</button></dialog>`;
    const d = main.querySelector('dialog');
    main.querySelector('.deck').onclick = e => { const b = e.target.closest('button.scard'); if (!b) return; d.firstElementChild.innerHTML = `<p class="gist">${K.gist(b.dataset.n)}</p>${PLAY.sutraCard(b.dataset.n)}`; d.showModal(); };
    d.lastElementChild.onclick = () => d.close();
  }
  const arcade = (main, arg) => ARCADE.open(main, arg, S.best, (id, sc, n) => { const rec = sc > (S.best[id] || 0); if (rec) S.best[id] = sc; S.xp += Math.min(40, n); tick('stop'); save(); return rec; });
  function more(main) {
    const L = [['ram', 'सङ्क्षेप-रामायणम्', 'All 97 verses, every word explained'], ['words', 'Words', '1,000 words in 50 small sets'], ['read', 'Reading', 'Short Sanskrit stories, a meaning behind every word'], ['saying', 'Sayings', 'Real Sanskrit, one minute each'], ['puzzle', 'Mystery word', 'Guess the form from sound clues'], ['course', 'Lessons', 'Every class topic as short cards'], ['practice', 'Practice', '2,500 questions by topic'], ['play', 'Ladders', 'Step-by-step building, easy to hard'], ['tables', 'Fill a table', 'A whole paradigm from memory'], ['today', 'Drill review', 'Questions due from lessons and practice'], ['sutras', 'सूत्र list', 'Numbers, meanings, links'], ['lab', 'Lab', 'Word lookup, sentence analyser, tools'], ['progress', 'Progress and backup', 'Charts, export, reset']];
    main.innerHTML = `<h1>More</h1><p>Study tools for when you want to go deeper.</p><div class="grid2">${L.map(([h, a, b]) => `<a class="tile" href="#/${h}"><strong>${a}</strong><small>${b}</small></a>`).join('')}</div><p class="note">🔊 reads Sanskrit with your browser’s Hindi voice, so a final short अ may go unheard. In Chrome the voices are online: tapping 🔊 sends that text to Google to be spoken. Nothing is sent unless you tap.</p>`;
  }
  window.QUEST = { run, tick, save, home, go, puzzle, saying, skip, refresh, cards, arcade, more, FLAT, get state() { return S; }, get runs() { return runs(); }, load, reset() { localStorage.removeItem(KEY); localStorage.removeItem(RUNS); localStorage.removeItem('sk.puzzle'); load(); }, restore(o, r) { localStorage.setItem(KEY, JSON.stringify(o)); localStorage.setItem(RUNS, JSON.stringify(r || {})); load(); } };
})();
