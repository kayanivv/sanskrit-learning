/* Router, views, quiz and spaced repetition. */
(function () {
  const main = document.getElementById('app');
  const KEY = 'sk.progress';
  const GAP = [0, 10 * 60e3, 864e5, 3 * 864e5, 7 * 864e5, 21 * 864e5]; // Leitner boxes
  let store = { items: {}, pos: {}, days: {} };
  try { Object.assign(store, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* start fresh */ }
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));

  /* every question gets an id and a topic */
  const ALL = {};
  TOPICS.forEach(t => {
    t.cards.forEach((c, i) => { if (c.q) { c.q.id = t.id + ':c:' + i; c.q.topic = t.id; ALL[c.q.id] = c.q; } });
    (POOLS[t.id] || []).forEach(q => ALL[q.id] = q);
    t.all = [...t.cards.filter(c => c.q).map(c => c.q), ...(POOLS[t.id] || [])];
  });
  const topic = id => TOPICS.find(t => t.id === id);

  const dayKey = d => new Date(d - new Date().getTimezoneOffset() * 60e3).toISOString().slice(0, 10);
  function record(q, ok) {
    const it = store.items[q.id] || { box: 0, seen: 0, miss: 0 };
    it.seen++;
    if (ok) it.box = Math.min(5, it.box + (it.due && it.due > Date.now() && it.box > 1 ? 0 : 1) + (it.seen === 1 ? 1 : 0));
    else { it.box = 1; it.miss++; }
    it.due = Date.now() + (ok ? GAP[it.box] : 60e3);
    store.items[q.id] = it;
    const d = store.days[dayKey(Date.now())] = store.days[dayKey(Date.now())] || [0, 0];
    d[0]++; if (ok) d[1]++;
    save(); badge();
  }
  const due = () => Object.keys(store.items).filter(id => ALL[id] && store.items[id].due <= Date.now()).map(id => ALL[id]);
  /* lesson questions count for most of a topic's score; drills add depth */
  function mastery(t) {
    const strength = q => Math.min(store.items[q.id] ? store.items[q.id].box : 0, 3) / 3;
    const cq = t.cards.filter(c => c.q).map(c => c.q);
    const core = cq.reduce((a, q) => a + strength(q), 0) / (cq.length || 1);
    const pool = POOLS[t.id] || [];
    const need = Math.min(30, pool.length);
    const deep = need ? Math.min(1, pool.reduce((a, q) => a + strength(q), 0) / need) : core;
    return Math.round((core * 0.5 + deep * 0.5) * 100);
  }

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* weak and due first, then new (common forms first), then the rest */
  function pick(pool, n) {
    const now = Date.now();
    const score = q => {
      const it = store.items[q.id];
      if (!it) return 2 + (q.common || 0) + Math.random();
      if (it.due <= now) return 4 - it.box * 0.3 + Math.random() * 0.5;
      return 1 - it.box * 0.1 + Math.random() * 0.3;
    };
    return shuffle(pool.map(q => [score(q), q]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]));
  }

  const norm = s => s.normalize('NFC').replace(/[\s\u200c\u200d।.!?]+/g, '').replace(/ँ/g, '').replace(/म्$/, 'ं');
  const matches = (q, val) => q.a.some(a => norm(a) === norm(val));

  /* draw one question into box; done(ok) once answered */
  function ask(box, q, done, opts) {
    opts = opts || {};
    let answered = false;
    const finish = (ok, given) => {
      if (answered) return; answered = true;
      const before = store.items[q.id] && Object.assign({}, store.items[q.id]);
      record(q, ok);
      box.querySelectorAll('button.opt, input, .check-btn, .hint, .giveup').forEach(b => b.disabled = true);
      const fb = box.querySelector('.fb');
      fb.className = 'fb ' + (ok ? 'ok' : 'no');
      const right = q.t === 'mc' ? q.o[0] : q.a[0];
      fb.innerHTML = `<b>${ok ? '✓ साधु! Correct.' : '✗ Not quite.'}</b> ${ok ? '' : `Answer: <span class="form">${right}</span>. `}${q.why && q.why !== right ? `<div>${q.why}</div>` : ''}`;
      done && done(ok, given);
      if (!ok && given) {
        const b = document.createElement('button');
        b.className = 'btn ghost small'; b.textContent = 'My answer was right too';
        b.addEventListener('click', () => {
          if (before) store.items[q.id] = before; else delete store.items[q.id];
          store.days[dayKey(Date.now())][0]--;
          record(q, true);
          fb.className = 'fb ok'; fb.textContent = 'Counted as correct.';
          opts.undo && opts.undo();
        });
        fb.appendChild(b);
      }
    };
    if (q.t === 'mc') {
      const opts2 = shuffle(q.o);
      box.innerHTML = `<div class="qtext">${q.q}</div><div class="options">${opts2.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
      box.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        const chosen = opts2[+b.dataset.i], ok = chosen === q.o[0];
        b.classList.add(ok ? 'right' : 'wrong');
        box.querySelectorAll('.opt').forEach(x => { if (opts2[+x.dataset.i] === q.o[0]) x.classList.add('right'); });
        finish(ok);
      }));
    } else {
      box.innerHTML = `<div class="qtext">${q.q}</div><div class="answer"><input data-sa type="text" autocomplete="off" spellcheck="false" placeholder="उत्तरम् …" aria-label="your answer"><button class="btn check-btn">Check</button><button class="btn ghost hint">Hint</button><button class="btn ghost giveup">Show me</button></div><div class="fb" aria-live="polite"></div>`;
      const input = box.querySelector('input');
      let hinted = 0;
      const check = () => { if (input.value.trim()) finish(matches(q, input.value), input.value); };
      box.querySelector('.check-btn').addEventListener('click', check);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!answered) check(); else opts.enter && opts.enter(); } });
      box.querySelector('.giveup').addEventListener('click', () => finish(false));
      box.querySelector('.hint').addEventListener('click', () => {
        const parts = [...new Intl.Segmenter('sa', { granularity: 'grapheme' }).segment(q.a[0])].map(x => x.segment);
        hinted = Math.min(parts.length - 1, hinted + 1);
        box.querySelector('.fb').className = 'fb tip';
        box.querySelector('.fb').textContent = 'Starts with: ' + parts.slice(0, hinted).join('') + ' …';
      });
      if (opts.focus) input.focus({ preventScroll: true });
    }
  }

  /* a run of questions */
  function session(title, qs, back) {
    let i = 0, right = 0;
    const missed = [];
    main.innerHTML = `<a class="back" href="${back}">← back</a><h1>${title}</h1><div class="bar"><i></i></div><div class="card quiz"></div><div class="row end"><span class="count"></span><button class="btn next">Skip ▸</button></div>`;
    const card = main.querySelector('.quiz'), next = main.querySelector('.next');
    const show = () => {
      main.querySelector('.bar i').style.width = (i / qs.length * 100) + '%';
      if (i >= qs.length) {
        card.innerHTML = `<h2>${right} / ${qs.length}</h2><p>${right === qs.length ? 'Perfect round.' : right >= qs.length * 0.7 ? 'Solid. The misses will come back soon.' : 'Good practice. These will come back until they stick.'}</p>${missed.length ? `<ul class="missed">${missed.map(q => `<li>${q.q.replace(/<br>/g, ' ')} → <b>${q.t === 'mc' ? q.o[0] : q.a[0]}</b></li>`).join('')}</ul>` : ''}<div class="row"><button class="btn again">Another round</button><a class="btn ghost" href="${back}">Done</a></div>`;
        next.hidden = true; main.querySelector('.count').textContent = '';
        card.querySelector('.again').addEventListener('click', route);
        return;
      }
      main.querySelector('.count').textContent = `${i + 1} of ${qs.length}`;
      next.textContent = 'Skip ▸'; next.classList.add('ghost');
      SK.reset();
      ask(card, qs[i], ok => { if (ok) right++; else missed.push(qs[i]); next.textContent = 'Next ▸'; next.classList.remove('ghost'); setTimeout(() => next.focus({ preventScroll: true }), 30); }, { focus: true, enter: () => next.click(), undo: () => { right++; missed.pop(); } });
    };
    next.addEventListener('click', () => { i++; show(); });
    show();
  }

  const weak = () => Object.keys(store.items).filter(id => ALL[id] && store.items[id].miss && store.items[id].box <= 2).map(id => ALL[id]);
  /* new questions only from lessons already opened */
  const fresh = () => TOPICS.filter(t => store.pos[t.id] !== undefined).flatMap(t =>
    t.cards.slice(0, store.pos[t.id] + 1).filter(c => c.q).map(c => c.q).concat(POOLS[t.id] || []).filter(q => !store.items[q.id]));
  function today() {
    const qs = shuffle(due()).slice(0, 10).concat(pick(fresh(), 5));
    if (!qs.length) { main.innerHTML = '<h1>Today</h1><p>Nothing waiting. Open a lesson to add new material.</p><a class="btn" href="#/">To the course map</a>'; return; }
    session('Today’s round', qs, '#/');
  }
  function weakRound() {
    const w = weak();
    if (!w.length) { main.innerHTML = '<h1>Weak spots</h1><p>No weak spots right now.</p><a class="btn" href="#/practice">Practice</a>'; return; }
    session('Weak spots', shuffle(w).slice(0, 10), '#/practice');
  }

  /* fill a whole paradigm from memory; each cell counts for review */
  function tables(arg) {
    const G = GR, L = Object.entries(G.LAKARA);
    const [kind, id, lak] = (arg || 'noun-rama').split('-');
    const verb = kind === 'verb';
    const item = (verb ? G.DHATU : G.STEMS).find(x => x.id === id) || (verb ? G.DHATU[0] : G.STEMS[0]);
    const l = lak || 'lat';
    const rows = verb ? G.PUR : G.VIB.slice(0, 7);
    const qid = (r, n) => verb ? 'tinganta:d:' + item.id + l + r + n : 'subanta:d:' + item.id + r + n;
    const opt = (v, label, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${label}</option>`;
    main.innerHTML = `<a class="back" href="#/practice">← practice</a><h1>Fill the table</h1>
      <div class="row picker"><select aria-label="word"><optgroup label="Nouns">${G.STEMS.map(s => opt('noun-' + s.id, s.sa, 'noun-' + item.id)).join('')}</optgroup><optgroup label="Verbs">${G.DHATU.map(d => opt('verb-' + d.id, d.sa + ' · ' + d.en, 'verb-' + item.id)).join('')}</optgroup></select>
      ${verb ? `<select aria-label="लकार">${L.map(([k, v]) => opt(k, v, l)).join('')}</select>` : ''}</div>
      <p class="note">Enter moves to the next box. Empty boxes count as not known.</p>
      <div class="scroll"><table class="forms fill"><tr><th></th>${G.VAC.map(v => `<th>${v}</th>`).join('')}</tr>${rows.map((name, r) => `<tr><th>${name}</th>${[0, 1, 2].map(n => `<td><input data-sa autocomplete="off" spellcheck="false" data-id="${qid(r, n)}" aria-label="${name} ${G.VAC[n]}"><small></small></td>`).join('')}</tr>`).join('')}</table></div>
      <div class="row"><button class="btn check-all">Check table</button><button class="btn ghost retry">Clear</button><span class="result" aria-live="polite"></span></div>`;
    const sel = main.querySelectorAll('select'), inputs = [...main.querySelectorAll('.fill input')];
    const go = () => { const h = '#/tables/' + sel[0].value + (sel[0].value.startsWith('verb') ? '-' + (sel[1] ? sel[1].value : 'lat') : ''); location.hash = h; };
    sel.forEach(s => s.addEventListener('change', go));
    const checkBtn = main.querySelector('.check-all');
    const check = () => {
      if (checkBtn.disabled || !inputs.some(i => i.value.trim())) return;
      let right = 0;
      inputs.forEach(i => {
        const q = ALL[i.dataset.id], ok = matches(q, i.value);
        if (ok) right++; else i.nextElementSibling.textContent = q.why;
        i.parentNode.className = ok ? 'ok' : 'no'; i.readOnly = true;
        record(q, ok);
      });
      checkBtn.disabled = true;
      main.querySelector('.result').textContent = right + ' / ' + inputs.length + (right === inputs.length ? ' · साधु!' : '');
    };
    checkBtn.addEventListener('click', check);
    main.querySelector('.retry').addEventListener('click', route);
    inputs.forEach((i, k) => i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inputs[k + 1] ? inputs[k + 1].focus() : check(); } }));
    inputs[0].focus({ preventScroll: true });
  }

  function home() {
    const d = due(), seen = Object.keys(store.items).length;
    const nextTopic = TOPICS.find(t => mastery(t) < 60) || TOPICS[0];
    main.innerHTML = `
      <section class="hero"><h1>पाणिनीय व्याकरणम्</h1><p>Learn it once, then keep it.</p>
        <div class="row"><a class="btn" href="#/topic/${nextTopic.id}">${seen ? 'Continue' : 'Start'}: ${nextTopic.sa}</a>
        ${seen ? `<a class="btn ghost" href="#/today">Today’s round${d.length ? ` · ${d.length} due` : ''}</a>` : ''}
        <a class="btn ghost" href="#/play">Learn by doing</a>
        <a class="btn ghost" href="#/tables">Fill a table</a></div></section>
      <h2>Course map</h2>
      <ol class="map">${TOPICS.map(t => { const m = mastery(t); return `<li><a href="#/topic/${t.id}" class="${m >= 60 ? 'good' : m > 0 ? 'mid' : ''}"><span class="ring" style="--p:${m}"><b>${t.n}</b></span><span><strong>${t.sa}</strong><small>${t.en}</small></span><em>${m}%</em></a></li>`; }).join('')}</ol>`;
  }

  function lesson(id) {
    const t = topic(id); if (!t) return home();
    let i = Math.min(store.pos[id] || 0, t.cards.length - 1);
    main.innerHTML = `<a class="back" href="#/course">← course map</a><h1>${t.sa} <small>${t.en}</small></h1>
      <div class="dots">${t.cards.map((c, n) => `<button data-n="${n}" title="${c.h}" aria-label="card ${n + 1}: ${c.h}"></button>`).join('')}</div>
      <article class="card"></article>
      <div class="row end"><button class="btn ghost prev">◂ Back</button><span class="count"></span><button class="btn next">Next ▸</button></div>
      <p class="center"><a class="btn ghost" href="#/practice/${id}">Practice this topic</a></p>`;
    const art = main.querySelector('article');
    const show = () => {
      const c = t.cards[i];
      store.pos[id] = i; save(); SK.reset();
      art.innerHTML = `<h2>${c.h}</h2>${c.b}${c.w ? '<div class="widget"></div>' : ''}${c.q ? '<div class="check-box"><span class="tag">Quick check</span><div class="inner"></div></div>' : ''}`;
      if (c.w) WIDGETS[c.w](art.querySelector('.widget'));
      if (c.q) ask(art.querySelector('.inner'), c.q, () => dots());
      main.querySelector('.prev').disabled = i === 0;
      main.querySelector('.next').textContent = i === t.cards.length - 1 ? 'Practice ▸' : 'Next ▸';
      main.querySelector('.count').textContent = `${i + 1} / ${t.cards.length}`;
      dots();
    };
    const dots = () => main.querySelectorAll('.dots button').forEach((b, n) => {
      const q = t.cards[n].q, it = q && store.items[q.id];
      b.className = (n === i ? 'cur ' : '') + (it ? (it.box > 1 ? 'good' : 'weak') : '');
    });
    main.querySelector('.prev').addEventListener('click', () => { if (i > 0) { i--; show(); } });
    main.querySelector('.next').addEventListener('click', () => {
      if (i < t.cards.length - 1) { i++; show(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else location.hash = '#/practice/' + id;
    });
    main.querySelector('.dots').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { i = +b.dataset.n; show(); } });
    show();
  }

  function practiceMenu() {
    main.innerHTML = `<h1>Practice</h1><p>Ten questions at a time. Weak ones come back more often.</p>
      <div class="row"><a class="btn" href="#/tables">Fill a whole table</a><a class="btn ghost" href="#/weak">Weak spots (${weak().length})</a></div>
      <div class="grid2">${TOPICS.map(t => `<a class="tile" href="#/practice/${t.id}"><strong>${t.sa}</strong><small>${t.all.length} questions · ${mastery(t)}%</small></a>`).join('')}</div>`;
  }

  function review() {
    let qs = shuffle(due()).slice(0, 10);
    if (qs.length < 10) {
      const rest = Object.keys(store.items).map(k => ALL[k]).filter(q => q && !qs.includes(q));
      qs = qs.concat(pick(rest, 10 - qs.length));
    }
    if (!qs.length) { main.innerHTML = '<h1>Review</h1><p>Nothing to review yet. Answer a few questions in a lesson first.</p><a class="btn" href="#/">To the course map</a>'; return; }
    session('Mixed review', qs, '#/');
  }

  function lab(name) {
    if (name && WIDGETS[name]) {
      main.innerHTML = `<a class="back" href="#/lab">← all tools</a><h1>${WIDGET_NAMES[name]}</h1><div class="card"><div class="widget"></div></div>`;
      WIDGETS[name](main.querySelector('.widget'));
    } else main.innerHTML = `<h1>Lab</h1><p>Play with the grammar.</p><div class="grid2">${Object.entries(WIDGET_NAMES).map(([k, v]) => `<a class="tile" href="#/lab/${k}"><strong>${v}</strong></a>`).join('')}</div>`;
  }

  function sutras() {
    main.innerHTML = `<h1>सूत्र-पाठ</h1><p>Tap a card to reveal the meaning. <a class="btn small" href="#/sutraquiz">Quiz me</a></p>
      <label class="check"><input type="checkbox" id="hide-num"> Hide numbers too</label>
      <div class="sutras">${SUTRAS.slice().sort((a, b) => a[1].localeCompare(b[1], undefined, { numeric: true })).map(([s, n, m]) => `<div class="sutra-item"><button class="sutra"><span class="num">${n}</span><span class="form">${s}</span><span class="mean">${m}</span></button><a class="src" href="https://ashtadhyayi.github.io/suutra/${n.replace(/\.\d+$/, '')}/${n}/" target="_blank" rel="noopener" aria-label="open ${n} on the source site">↗</a></div>`).join('')}</div>`;
    main.querySelector('.sutras').addEventListener('click', e => { const b = e.target.closest('.sutra'); if (b) b.classList.toggle('open'); });
    main.querySelector('#hide-num').addEventListener('change', e => main.querySelector('.sutras').classList.toggle('nonum', e.target.checked));
  }
  const sutraQuiz = () => session('सूत्र quiz', pick(Object.values(ALL).filter(q => /:d:(mean|name)/.test(q.id)), 10), '#/sutras');

  function progress() {
    const days = [...Array(14)].map((_, i) => { const d = Date.now() - (13 - i) * 864e5; return [dayKey(d), store.days[dayKey(d)] || [0, 0]]; });
    const max = Math.max(10, ...days.map(d => d[1][0]));
    const boxes = [0, 0, 0];
    Object.values(store.items).forEach(i => boxes[i.box <= 1 ? 0 : i.box <= 3 ? 1 : 2]++);
    main.innerHTML = `<h1>Progress</h1>
      <div class="stats"><div><b>${boxes[2]}</b><small>strong</small></div><div><b>${boxes[1]}</b><small>learning</small></div><div><b>${boxes[0]}</b><small>shaky</small></div></div>
      <h2>Answers in the last 14 days</h2>
      <div class="chart">${days.map(([k, [n, r]]) => `<div title="${k}: ${r} of ${n} correct"><span class="n">${n || ''}</span><i style="height:${n / max * 100}%"><u style="height:${n ? r / n * 100 : 0}%"></u></i><small>${k.slice(8)}</small></div>`).join('')}</div>
      <p class="note">Dark part = answered correctly.</p>
      <h2>By topic</h2>${TOPICS.map(t => `<div class="hbar"><span>${t.sa}</span><i><u style="width:${mastery(t)}%"></u></i><em>${mastery(t)}%</em></div>`).join('')}
      <h2>Your data</h2><p class="note">Everything you do is saved automatically in this browser, even halfway through a stop. There is no account, and nobody else can see it. To move to another device, download a backup here and restore it there. Clearing browser data erases it.</p>
      <div class="row"><button class="btn ghost" id="export">Download a backup</button><label class="btn ghost">Restore backup<input type="file" id="import" accept=".json" hidden></label><button class="btn ghost" id="reset">Reset progress</button></div>`;
    main.querySelector('#export').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(Object.assign({ stars: PLAY.stars(), quest: QUEST.state, runs: QUEST.runs }, store))], { type: 'application/json' }));
      a.download = 'sanskrit-progress.json'; a.click(); URL.revokeObjectURL(a.href);
    });
    main.querySelector('#import').addEventListener('change', e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { const s = JSON.parse(t); if (!s.items) throw 0; store = { items: s.items, pos: s.pos || {}, days: s.days || {} }; save(); if (s.stars) localStorage.setItem('sk.stars', JSON.stringify(s.stars)); if (s.quest) QUEST.restore(s.quest, s.runs); route(); })
        .catch(() => e.target.parentNode.firstChild.textContent = 'Not a backup file');
    });
    let armed = false;
    main.querySelector('#reset').addEventListener('click', e => {
      if (!armed) { armed = true; e.target.textContent = 'Tap again to erase everything'; return; }
      store = { items: {}, pos: {}, days: {} }; localStorage.removeItem('sk.stars'); QUEST.reset(); save(); route();
    });
  }

  function badge() {
    const n = due().length, b = document.getElementById('due'); if (!b) return;
    b.textContent = n || ''; b.hidden = !n;
  }

  function route() {
    const [, page, arg] = (location.hash || '#/').split('/');
    SK.reset();
    if (page === 'topic') lesson(arg);
    else if (page === 'practice') { const t = topic(arg); t ? session(t.sa + ' practice', pick(t.all, 10), '#/topic/' + arg) : practiceMenu(); }
    else if (page === 'review') review();
    else if (page === 'today') today();
    else if (page === 'weak') weakRound();
    else if (page === 'tables') tables(arg);
    else if (page === 'play') PLAY.render(main, arg);
    else if (page === 'lab') lab(arg);
    else if (page === 'sutras') sutras();
    else if (page === 'sutraquiz') sutraQuiz();
    else if (page === 'progress') progress();
    else if (page === 'course') home();
    else if (page === 'go') QUEST.go(main, arg);
    else if (page === 'refresh') QUEST.refresh(main);
    else if (page === 'puzzle') QUEST.puzzle(main, arg);
    else if (page === 'saying') QUEST.saying(main, arg);
    else if (page === 'read') READING.read(main, arg);
    else if (page === 'ram') RAMA.page(main, arg, location.hash.split('/')[3]);
    else if (page === 'words') WORDS.page(main, arg);
    else if (page === 'word') WORDS.round(main, arg);
    else if (page === 'skip') QUEST.skip(main, arg);
    else if (page === 'arcade') QUEST.arcade(main, arg);
    else if (page === 'cards') QUEST.cards(main);
    else if (page === 'more') QUEST.more(main);
    else QUEST.home(main);
    document.body.dataset.page = page || 'home';
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + ({ '': '', go: '', refresh: '', puzzle: '', saying: '', skip: '', world: '', step: '', again: '', read: '', arcade: 'arcade', cards: 'cards', words: 'words', word: 'words' }[page || ''] ?? 'more')));
    badge();
  }
  window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
  SK.mount();
  route();
})();
