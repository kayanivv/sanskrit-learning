/* Learn-by-doing: four ladders from simple to hard, each answer explained with animation. */
(function (root) {
  const G = root.GR, D = root.PD;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const options = (right, pool, n) => shuffle([right, ...sample([...new Set(pool)].filter(x => x !== right), n || 2)]);
  const VIB = ['', 'प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'सम्बोधन'];
  const VAC = ['', 'एकवचन', 'द्विवचन', 'बहुवचन'];
  const join = s => s.replace(/\s*\+\s*/g, '+');

  /* ---------- verb derivations (भ्वादि, लट्) ---------- */
  const ROOTS = [['path', 'पठ्'], ['vad', 'वद्'], ['khad', 'खाद्'], ['bhu', 'भू', 'भो', 'भव्'], ['ji', 'जि', 'जे', 'जय्'], ['ni', 'नी', 'ने', 'नय्'], ['smr', 'स्मृ', 'स्मर्']];
  const TIN = [['तिप्', 'ति'], ['तस्', 'तस्'], ['झि', 'झि'], ['सिप्', 'सि'], ['थस्', 'थस्'], ['थ', 'थ'], ['मिप्', 'मि'], ['वस्', 'वस्'], ['मस्', 'मस्']];
  function verbForms([, sa, guna, ay]) {
    return TIN.map(([up, end], i) => {
      const steps = [[`${sa} + लट्`, ['3.2.123']], [`${sa} + ${up}`, ['3.4.78', '1.4.99']], [`${sa} + शप् + ${up}`, ['3.1.68']]];
      const tags = ['1.3.8', '1.3.9'].concat(up.endsWith('प्') ? ['1.3.3'] : /स्$/.test(up) ? ['1.3.4'] : []);
      steps.push([`${sa} + अ + ${end}`, tags]);
      let base = sa;
      if (guna) { base = guna; steps.push([`${base} + अ + ${end}`, guna.endsWith('र्') ? ['7.3.84', '1.1.51'] : ['7.3.84']]); }
      if (ay) { base = ay; steps.push([`${base} + अ + ${end}`, ['6.1.78']]); }
      let stem = base.slice(0, -1); // drop virama: the विकरण अ joins
      let e = end;
      if (i === 2) { steps.push([`${base} + अ + अन्ति`, ['7.1.3']]); e = 'न्ति'; steps.push([`${stem} + न्ति`, ['6.1.97']]); }
      if (i >= 6) { stem += 'ा'; steps.push([`${stem} + ${e}`, ['7.3.101']]); }
      let out = stem + e;
      steps.push([out, []]);
      if (e.endsWith('स्')) {
        const s = out.slice(0, -2);
        steps.pop();
        steps.push([`${s}रुँ`, ['8.2.66']], [`${s}र्`, ['1.3.2', '1.3.9']], [`${s}ः`, ['8.3.15']]);
        out = s + 'ः';
      }
      return { f: out, label: `लट् · ${G.PUR[i / 3 | 0]} पुरुष ${VAC[i % 3 + 1]}`, steps };
    });
  }
  const VERBS = ROOTS.map(r => ({ w: r[1], id: r[0], meaning: (G.DHATU.find(d => d.id === r[0]) || {}).en || '', type: r[2] ? 'vowel root: गुण needed' : 'consonant root', forms: verbForms(r) }));
  /* the data starts after the first rule, so put "stem + ending" (4.1.2) in front */
  const SUP = [['सुँ', 'औ', 'जस्'], ['अम्', 'औट्', 'शस्'], ['टा', 'भ्याम्', 'भिस्'], ['ङे', 'भ्याम्', 'भ्यस्'], ['ङसिँ', 'भ्याम्', 'भ्यस्'], ['ङस्', 'ओस्', 'आम्'], ['ङि', 'ओस्', 'सुप्']];
  const NOUNS = D.words.map(w => Object.assign({}, w, { forms: w.forms.map(f => Object.assign({ label: `${VIB[f.v]} ${VAC[f.n]}` }, f,
    { steps: [[`${w.w} + ${SUP[f.v === 8 ? 0 : f.v - 1][f.n - 1]}`, ['4.1.2']], ...f.steps] })) }));

  /* ---------- explanation of a sūtra ---------- */
  const ROLE = { 1: 'the result / the thing named', 5: 'after this', 6: 'of this: what changes', 7: 'when this follows / in this case', 3: 'with this', 0: 'joining word' };
  const links = n => { const [a, p, s] = n.split('.'); return `<a href="https://ashtadhyayi.com/sutraani/${a}/${p}/${s}" target="_blank" rel="noopener">full commentary ↗</a> · <a href="https://ashtadhyayi.github.io/suutra/${a}.${p}/${n}/" target="_blank" rel="noopener">source ↗</a>`; };
  const name = n => D.sutras[n] ? D.sutras[n].s : n;
  function sutraCard(n) {
    const s = D.sutras[n]; if (!s) return '';
    let i = 0;
    const chip = (word, sub, cls) => `<span class="pc v${cls}" style="--d:${i++ * 140}ms"><b>${esc(word)}</b><small>${sub}</small></span>`;
    return `<div class="sutra-card"><div class="sc-head"><span class="num">${n}</span><span class="form">${esc(s.s)}</span></div>
      ${s.pc.length ? `<div class="sc-label">Word by word</div><div class="pcs">${s.pc.map(([w, v]) => chip(w, v ? `${VIB[v]} · ${ROLE[v] || ''}` : 'indeclinable', v)).join('')}</div>` : ''}
      ${s.an.length ? `<div class="sc-label">Carried down from earlier sūtras (अनुवृत्ति)</div><div class="pcs">${s.an.map(([w, from]) => chip(w, 'from ' + from, 'an')).join('')}</div>` : ''}
      ${s.ad.length ? `<div class="sc-label">Under the heading (अधिकार)</div><div class="pcs">${s.ad.map(([w, from]) => chip(w, from, 'ad')).join('')}</div>` : ''}
      ${s.en ? `<p class="sc-en">${esc(s.en)}</p>` : ''}<p class="sc-links">${links(n)}</p></div>`;
  }

  /* highlight what changed between two steps */
  const clusters = s => [...new Intl.Segmenter('sa', { granularity: 'grapheme' }).segment(s)].map(x => x.segment);
  /* "म + न् + आम्" reads as मनाम् once the parts run together */
  const MATRA = { 'अ': '', 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ऋ': 'ृ', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ' };
  const fuse = s => s.split(' + ').reduce((x, y) => x.endsWith('्') && y[0] in MATRA ? x.slice(0, -1) + MATRA[y[0]] + y.slice(1) : x + y);
  function changed(prev, cur) {
    if (prev.includes(' + ') && !cur.includes(' + ')) prev = fuse(prev);
    const a = clusters(prev), b = clusters(cur);
    let i = 0, j = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    const mid = x => x.slice(i, x.length - j).join(''), pre = b.slice(0, i).join(''), post = x => j ? x.slice(x.length - j).join('') : '';
    return { before: esc(pre) + `<del>${esc(mid(a))}</del>` + esc(post(a)), after: esc(pre) + `<ins>${esc(mid(b))}</ins>` + esc(post(b)) };
  }

  /* animated step-by-step player */
  function player(box, form) {
    let i = 0, timer = null;
    box.innerHTML = `<div class="player"><div class="pl-track">${form.steps.map((_, n) => `<button data-n="${n}" aria-label="step ${n + 1}"></button>`).join('')}</div>
      <div class="pl-stage" aria-live="polite"></div>
      <div class="pl-ctl"><button class="btn ghost small" data-c="prev">◂</button><button class="btn small" data-c="play">▶ Play</button><button class="btn ghost small" data-c="next">▸</button></div><div class="pl-why"></div></div>`;
    const stage = box.querySelector('.pl-stage'), why = box.querySelector('.pl-why'), play = box.querySelector('[data-c=play]');
    const stop = () => { clearInterval(timer); timer = null; play.textContent = '▶ Play'; };
    const draw = () => {
      const [text, nums] = form.steps[i];
      const d = i ? changed(form.steps[i - 1][0], text) : null;
      stage.innerHTML = `${d ? `<div class="pl-prev">${d.before}</div><div class="pl-arrow">↓</div>` : ''}<div class="pl-now${i === form.steps.length - 1 ? ' done' : ''}">${d ? d.after : esc(text)}</div>`;
      why.innerHTML = (nums.length ? nums.map((n, k) => `<details${k ? '' : ' open'}><summary>${n} ${esc(name(n))}</summary>${sutraCard(n)}</details>`).join('') : '<p class="note">The parts are joined. The word is ready.</p>');
      box.querySelectorAll('.pl-track button').forEach((b, n) => b.className = n < i ? 'past' : n === i ? 'cur' : '');
    };
    box.querySelector('.player').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.n !== undefined) { stop(); i = +b.dataset.n; }
      else if (b.dataset.c === 'prev') { stop(); i = Math.max(0, i - 1); }
      else if (b.dataset.c === 'next') { stop(); i = Math.min(form.steps.length - 1, i + 1); }
      else if (timer) return stop();
      else {
        if (i === form.steps.length - 1) i = 0;
        play.textContent = '❚❚ Pause';
        timer = setInterval(() => { if (!box.isConnected || i >= form.steps.length - 1) return stop(); i++; draw(); }, 2400);
      }
      draw();
    });
    draw();
  }

  /* ---------- question kinds ---------- */
  function choose(box, { prompt, opts, right, explain, fmt }, done) {
    box.innerHTML = `<div class="qtext">${prompt}</div><div class="options">${opts.map((o, i) => `<button class="opt" data-i="${i}">${fmt ? fmt(o) : esc(o)}</button>`).join('')}</div><div class="explain"></div>`;
    box.querySelector('.options').addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return;
      const ok = opts[+b.dataset.i] === right;
      box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === right) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      after(box, ok, explain);
      done(ok);
    });
  }
  function typed(box, { prompt, answer, explain }, done) {
    box.innerHTML = `<div class="qtext">${prompt}</div><div class="answer"><input data-sa autocomplete="off" spellcheck="false" aria-label="your answer" placeholder="उत्तरम् …"><button class="btn go">Check</button></div><div class="explain"></div>`;
    const input = box.querySelector('input'), btn = box.querySelector('.go');
    const norm = s => s.normalize('NFC').replace(/[\s।ँऽ]+/g, '').replace(/म्$/, 'ं');
    const check = () => {
      if (btn.disabled || !input.value.trim()) return;
      const ok = [].concat(answer).some(a => norm(a) === norm(input.value));
      btn.disabled = input.disabled = true;
      after(box, ok, explain, [].concat(answer)[0]);
      done(ok);
    };
    btn.addEventListener('click', check);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } });
    input.focus({ preventScroll: true });
  }
  /* tap tiles to build an answer. ordered: sequence matters (steps); otherwise any order (sentences) */
  function tiles(box, { prompt, right, extra, ordered, explain }, done) {
    const all = shuffle(right.concat(extra || []));
    let picked = [];
    box.innerHTML = `<div class="qtext">${prompt}</div><div class="slot${ordered ? ' col' : ''}"></div><div class="bank${ordered ? ' col' : ''}"></div><div class="row"><button class="btn go">Check</button></div><div class="explain"></div>`;
    const slot = box.querySelector('.slot'), bank = box.querySelector('.bank'), btn = box.querySelector('.go');
    const draw = () => {
      slot.innerHTML = picked.map(i => `<button class="tile-w in" data-i="${i}">${esc(all[i])}</button>`).join('') || '<span class="note">Tap the pieces below, in order.</span>';
      bank.innerHTML = all.map((t, i) => picked.includes(i) ? '' : `<button class="tile-w" data-i="${i}">${esc(t)}</button>`).join('');
    };
    const tap = e => { const b = e.target.closest('.tile-w'); if (!b || btn.disabled) return; const i = +b.dataset.i; picked = picked.includes(i) ? picked.filter(x => x !== i) : picked.concat(i); draw(); };
    slot.addEventListener('click', tap); bank.addEventListener('click', tap);
    btn.addEventListener('click', () => {
      if (!picked.length) return;
      const got = picked.map(i => all[i]);
      const ok = ordered ? got.join('|') === right.join('|') : got.slice().sort().join('|') === right.slice().sort().join('|');
      btn.disabled = true; slot.classList.add(ok ? 'ok' : 'no');
      after(box, ok, explain, right.join(ordered ? ' → ' : ' '));
      done(ok);
    });
    draw();
  }
  function after(box, ok, explain, answer) {
    const x = box.querySelector('.explain');
    x.innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b>${ok ? '✓ साधु!' : '✗ Not quite.'}</b>${!ok && answer ? ` Answer: <span class="form">${esc(answer)}</span>` : ''}</div><div class="ex-body"></div>`;
    explain && explain(x.querySelector('.ex-body'));
  }

  /* ---------- derivation ladders (nouns and verbs share them) ---------- */
  const heading = (w, f) => `<b class="big">${w.w}</b> · ${f.label}`;
  const usable = f => f.steps.some((s, i) => i && s[1].length);
  function derivLevels(list) {
    const pickForms = (w, n, min) => sample(w.forms.filter(f => f.steps.length >= (min || 2) && usable(f)), n);
    return [
      { name: 'Watch', hint: 'See each word being built. Press Play.', watch: true },
      { name: 'Which sūtra did that?', hint: 'One change at a time.', make: w => pickForms(w, 5).map(f => {
        const k = sample(f.steps.map((s, i) => i).filter(i => i && f.steps[i][1].length), 1)[0];
        const right = f.steps[k][1][0], d = changed(f.steps[k - 1][0], f.steps[k][0]);
        const all = [...new Set(w.forms.flatMap(x => x.steps.flatMap(s => s[1])))].filter(n => !f.steps[k][1].includes(n));
        return b => choose(b, { prompt: `${heading(w, f)}<div class="change"><span>${d.before}</span> → <span>${d.after}</span></div>Which sūtra makes this change?`, opts: shuffle([right, ...sample(all, 2)]), right, fmt: n => `${esc(name(n))} <small>${n}</small>`, explain: x => x.innerHTML = sutraCard(right) }, b.done);
      }) },
      { name: 'What comes next?', hint: 'Predict the next step.', make: w => pickForms(w, 5, 3).map(f => {
        const k = 1 + (Math.random() * (f.steps.length - 1) | 0);
        const right = f.steps[k][0];
        const pool = w.forms.flatMap(x => x.steps.map(s => s[0])).filter(s => s !== f.steps[k - 1][0]);
        const nums = f.steps[k][1];
        return b => choose(b, { prompt: `${heading(w, f)}<div class="change"><span>${esc(f.steps[k - 1][0])}</span> → ?</div>${nums.length ? 'Apply: ' + nums.map(n => `<b>${esc(name(n))}</b> (${n})`).join(', ') : 'Now join the parts.'}`, opts: options(right, pool), right, explain: x => player(x, f) }, b.done);
      }) },
      { name: 'Order the steps', hint: 'Rebuild the whole chain.', make: w => pickForms(w, 3, 3).map(f => b => {
        const chain = f.steps.map(s => s[0]).filter((s, i, a) => a.indexOf(s) === i);
        tiles(b, { prompt: `${heading(w, f)}<br>Put the steps in order, start to finish.`, right: chain, ordered: true, explain: x => player(x, f) }, b.done);
      }) },
      { name: 'Make the word', hint: 'From the root or stem to the finished word, on your own.', make: w => sample(w.forms, 5).map(f => b => typed(b, { prompt: `<b class="big">${w.w}</b> (${esc(w.meaning)}) · type the <b>${f.label}</b>`, answer: f.f, explain: x => player(x, f) }, b.done)) }
    ];
  }

  /* ---------- sandhi ladder ---------- */
  const SUTRA_NUM = { 'अकः सवर्णे दीर्घः': '6.1.101', 'आद्गुणः': '6.1.87', 'वृद्धिरेचि': '6.1.88', 'इको यणचि': '6.1.77', 'एचोऽयवायावः': '6.1.78', 'एङः पदान्तादति': '6.1.109' };
  const PAIRS = [
    ['देव', 'आलयः'], ['कवि', 'इन्द्रः'], ['गुरु', 'उपदेशः'], ['रत्न', 'आकरः'], ['मुनि', 'ईशः'],
    ['गण', 'ईशः'], ['सूर्य', 'उदयः'], ['महा', 'ऋषिः'], ['रमा', 'ईशः'], ['पर', 'उपकारः'],
    ['एक', 'एकम्'], ['सदा', 'एव'], ['महा', 'औषधिः'], ['तव', 'ओजः'], ['मत', 'ऐक्यम्'],
    ['इति', 'आदि'], ['प्रति', 'एकम्'], ['सु', 'आगतम्'], ['पितृ', 'आज्ञा'], ['मधु', 'अरिः'],
    ['ने', 'अनम्', 0], ['भो', 'अनम्', 0], ['नै', 'अकः', 0], ['पौ', 'अकः', 0],
    ['हरे', 'अव'], ['को', 'अपि'], ['वने', 'अत्र']
  ].map(([a, b, p]) => Object.assign(G.sandhi(a, b, p !== 0), { a, b }));
  const SUBS = [...new Set(PAIRS.map(r => r.sub))];
  function sandhiAnim(box, r) {
    const n = SUTRA_NUM[r.sutra];
    box.innerHTML = `<div class="collide"><span class="c-a">${r.stem}<em>${r.v1}</em></span><span class="c-b"><em>${r.v2}</em>${r.rest}</span><span class="c-out">${r.result}</span></div>
      <p class="center"><em>${r.v1}</em> + <em>${r.v2}</em> → <b class="big">${r.sub}</b> <button class="btn ghost small">↺ again</button></p>${sutraCard(n)}`;
    box.querySelector('button').addEventListener('click', () => { const c = box.querySelector('.collide'); c.replaceWith(c.cloneNode(true)); });
  }
  const sq = (fn, set, n) => sample(set || PAIRS, n || 5).map(r => b => fn(b, r));
  const joinQ = r => `<b class="big">${r.a} + ${r.b}</b>`;
  const SANDHI = [
    { name: 'Spot the meeting sounds', hint: 'Which two vowels touch?', make: () => sq((b, r) => choose(b, { prompt: `${joinQ(r)}<br>Which two sounds meet?`, opts: options(`${r.v1} + ${r.v2}`, PAIRS.map(x => `${x.v1} + ${x.v2}`), 3), right: `${r.v1} + ${r.v2}`, explain: x => sandhiAnim(x, r) }, b.done)) },
    { name: 'What replaces them?', hint: 'Pick the new sound.', make: () => sq((b, r) => choose(b, { prompt: `${joinQ(r)}<br>What new sound appears?`, opts: options(r.sub, SUBS, 3), right: r.sub, explain: x => sandhiAnim(x, r) }, b.done)) },
    { name: 'Name the rule', hint: 'Choose the sūtra.', make: () => sq((b, r) => choose(b, { prompt: `${joinQ(r)} → <b class="big">${r.result}</b>`, opts: options(r.sutra, Object.keys(SUTRA_NUM), 3), right: r.sutra, explain: x => sandhiAnim(x, r) }, b.done)) },
    { name: 'Join it yourself', hint: 'Type the result.', make: () => sq((b, r) => typed(b, { prompt: `Join ${joinQ(r)}`, answer: r.result, explain: x => sandhiAnim(x, r) }, b.done)) },
    { name: 'Split it back', hint: 'विच्छेद: undo the joining.', make: () => sq((b, r) => {
      const right = `${r.a} + ${r.b}`, first = r.a, last = first.slice(-1);
      const alt = [`${first} + अ${r.b}`, `${/[ािीुूृेैोौ]/.test(last) ? first.slice(0, -1) : first} + ${r.b}`, `${first}ा + ${r.b}`, `${first} + इ${r.b.slice(1)}`, `${first} + उ${r.b.slice(1)}`];
      choose(b, { prompt: `Split <b class="big">${r.result}</b>`, opts: shuffle([right, ...sample([...new Set(alt)].filter(a => a !== right && G.sandhi(...a.split(' + '))?.result !== r.result), 2)]), right, explain: x => sandhiAnim(x, r) }, b.done);
    }) }
  ];

  /* ---------- sentence ladder ---------- */
  const SUBJ = ['boy', 'student', 'king', 'girl', 'Sita'];
  const FRAMES = {
    reads: { obj: ['book', 'lesson', 'letter'], inst: ['mouth'], loc: ['school', 'house', 'forest'], pp: 'read' },
    writes: { obj: ['letter', 'book'], inst: ['hand'], loc: ['house', 'school'], pp: 'written' },
    eats: { obj: ['fruit', 'rice'], inst: ['hand'], loc: ['house', 'forest'], pp: 'eaten' },
    sees: { obj: ['tree', 'village', 'forest', 'friend'], loc: ['village', 'house'], pp: 'seen' },
    drinks: { obj: ['water'], inst: ['hand'], loc: ['house', 'forest'], pp: 'drunk' },
    goes: { obj: ['village', 'forest', 'house', 'school'] },
    gives: { obj: ['book', 'fruit', 'water'], rec: ['student', 'servant', 'friend'], pp: 'given' },
    falls: { src: ['tree', 'seat'], loc: ['house', 'forest'], subj: ['fruit', 'letter', 'boy'] }
  };
  const ROLES = { kartr: ['कर्तृ', 1, '2.3.46'], karma: ['कर्म', 2, '2.3.2'], karana: ['करण', 3, '2.3.18'], adhi: ['अधिकरण', 7, '2.3.36'], apa: ['अपादान', 5, '2.3.28'], samp: ['सम्प्रदान', 4, '2.3.13'], kartrP: ['कर्तृ', 3, '2.3.18'], karmaP: ['कर्म', 1, '2.3.46'] };
  const one = a => a[Math.random() * a.length | 0];
  const formOf = (k, vib) => D.lex[k].f[vib - 1];
  const the = k => k === 'Sita' ? 'Sita' : 'the ' + k;
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const goes = k => k === 'gives' || k === 'falls';
  function sentence(level) {
    let verb;
    if (level === 1) verb = one(['reads', 'writes', 'eats', 'sees', 'drinks', 'falls']);
    else if (level === 2) verb = one(['reads', 'writes', 'eats', 'sees', 'drinks', 'goes']);
    else if (level === 3) verb = one(['reads', 'writes', 'eats', 'sees', 'drinks']);
    else if (level === 4) verb = one(['gives', 'falls']);
    else verb = one(['reads', 'writes', 'eats', 'sees', 'drinks', 'gives']);
    const F = FRAMES[verb];
    const subj = one(F.subj || SUBJ), parts = [], passive = level === 5;
    const used = [subj];
    const add = (role, key) => { used.push(key); parts.push({ role, key }); };
    const obj = level > 1 && F.obj ? one(F.obj.filter(x => !used.includes(x))) : null;
    add(passive ? 'kartrP' : 'kartr', subj);
    if (level === 4 && verb === 'gives') add('samp', one(F.rec.filter(x => x !== subj)));
    if (level === 4 && verb === 'falls') add('apa', one(F.src));
    if (obj) add(passive ? 'karmaP' : 'karma', obj);
    if (level === 3) { const extra = F.inst && Math.random() < 0.5 ? ['karana', one(F.inst)] : ['adhi', one(F.loc.filter(x => !used.includes(x)))]; add(...extra); }
    const words = parts.map(p => Object.assign({ f: formOf(p.key, ROLES[p.role][1]) }, p));
    const V = D.verbs[verb];
    const vf = passive ? V.p : V.a;
    const get = r => (parts.find(p => p.role === r) || {}).key;
    let en;
    if (passive) en = `${cap(the(get('karmaP')))} is ${F.pp} by ${the(subj)}.`;
    else en = cap(the(subj)) + ' ' + verb + (verb === 'goes' ? ' to ' + the(obj) : obj ? ' ' + the(obj) : '') +
      (get('samp') ? ' to ' + the(get('samp')) : '') + (get('apa') ? ' from ' + the(get('apa')) : '') +
      (get('karana') ? ' with the ' + get('karana') : '') + (get('adhi') ? ' in the ' + get('adhi') : '') + '.';
    /* wrong forms of the same words, plus the other voice */
    const wrong = [];
    words.forEach(w => { const v = one([1, 2, 3, 6, 7].filter(v => formOf(w.key, v) !== w.f)); wrong.push(formOf(w.key, v)); });
    if (V.p && !goes(verb) && verb !== 'goes') wrong.push(passive ? V.a : V.p);
    const right = words.map(w => w.f).concat(vf);
    return { en, right, extra: [...new Set(wrong)].filter(x => !right.includes(x)).slice(0, level > 1 ? 3 : 2), words, verb: { f: vf, root: V.r, passive } };
  }
  function sentenceExplain(box, s) {
    const cards = s.words.map(w => {
      const [role, vib, num] = ROLES[w.role];
      const why = w.role === 'kartr' ? 'The verb ending already expresses the doer, so it stays प्रथमा.' : w.role === 'karmaP' ? 'The verb expresses the object here, so the object stays प्रथमा.' : w.role === 'kartrP' ? 'The verb speaks of the object, so the unexpressed doer takes तृतीया.' : `An unexpressed ${role} takes ${VIB[vib]}.`;
      return { w: w.f, tag: role, info: `${D.lex[w.key].w} (${w.key}) · ${VIB[vib]} एकवचन`, why, num };
    });
    cards.push({ w: s.verb.f, tag: 'क्रिया', info: `${s.verb.root} · लट् · प्रथम पुरुष एकवचन · ${s.verb.passive ? 'कर्मणि' : 'कर्तरि'}`, why: s.verb.passive ? 'यक् is added and the ending is आत्मनेपद: the verb now expresses the object.' : 'The ending ति / ते matches a single third-person doer.', num: s.verb.passive ? '3.1.67' : '3.4.78' });
    box.innerHTML = `<div class="parts">${cards.map((c, i) => `<button class="part" data-i="${i}" style="--d:${i * 220}ms"><span class="form">${esc(c.w)}</span><small>${c.tag}</small></button>`).join('')}</div><div class="part-info"></div><p class="note">Sanskrit word order is free, so any order is accepted. Tap a word for its reason.</p>`;
    const show = i => {
      const c = cards[i];
      box.querySelectorAll('.part').forEach((p, k) => p.classList.toggle('on', k === i));
      box.querySelector('.part-info').innerHTML = `<p><b>${esc(c.w)}</b>: ${esc(c.info)}<br>${c.why}</p><details><summary>${c.num} ${esc(name(c.num))}</summary>${sutraCard(c.num)}</details>`;
    };
    box.querySelector('.parts').addEventListener('click', e => { const p = e.target.closest('.part'); if (p) show(+p.dataset.i); });
    show(0);
  }
  const sentenceLevel = level => () => [1, 2, 3, 4, 5].map(() => b => { const s = sentence(level); tiles(b, { prompt: `Say in Sanskrit:<br><b class="big">${esc(s.en)}</b>`, right: s.right, extra: s.extra, explain: x => sentenceExplain(x, s) }, b.done); });
  const SENT = [
    { name: 'Who does it', hint: 'कर्तृ + क्रिया', make: sentenceLevel(1) },
    { name: 'Add what', hint: '+ कर्म', make: sentenceLevel(2) },
    { name: 'Add how or where', hint: '+ करण / अधिकरण', make: sentenceLevel(3) },
    { name: 'Add to whom or from where', hint: '+ सम्प्रदान / अपादान', make: sentenceLevel(4) },
    { name: 'Turn it around', hint: 'कर्मणि', make: sentenceLevel(5) }
  ];

  const LADDERS = {
    sentence: { title: 'Build sentences', sa: 'वाक्य-रचना', about: 'From two words to passive sentences.', levels: SENT },
    sandhi: { title: 'Join sounds', sa: 'सन्धि', about: 'Watch two vowels collide, then do it yourself.', levels: SANDHI },
    verb: { title: 'Build a verb', sa: 'तिङन्त-सिद्धि', about: 'Root to finished verb, rule by rule.', words: VERBS, levels: derivLevels(VERBS) },
    noun: { title: 'Build a noun form', sa: 'सुबन्त-सिद्धि', about: 'Stem to finished word, rule by rule.', words: NOUNS, levels: derivLevels(NOUNS) }
  };

  /* ---------- stars ---------- */
  const stars = () => { try { return JSON.parse(localStorage.getItem('sk.stars') || '{}'); } catch (e) { return {}; } };
  const star = key => { const s = stars(); s[key] = 1; localStorage.setItem('sk.stars', JSON.stringify(s)); };

  /* ---------- pages ---------- */
  function render(main, arg) {
    const [id, lv, wi] = (arg || '').split('-');
    const L = LADDERS[id], got = stars();
    if (!L) {
      main.innerHTML = `<h1>Learn by doing</h1><p>Four ladders. Start at the bottom step of any one.</p><div class="ladders">${Object.entries(LADDERS).map(([k, l], i) => {
        const n = l.levels.filter((_, j) => got[`${k}:${j}`]).length;
        return `<a class="ladder-card" href="#/play/${k}" style="--d:${i * 90}ms"><strong>${l.sa}</strong><span>${l.title}</span><small>${l.about}</small><em>${'★'.repeat(n)}${'☆'.repeat(l.levels.length - n)}</em></a>`;
      }).join('')}</div>`;
      return;
    }
    const word = L.words ? Math.min(+wi || 0, L.words.length - 1) : 0;
    if (!lv) {
      const next = L.levels.findIndex((l, j) => !l.watch && !got[`${id}:${j}`]);
      main.innerHTML = `<a class="back" href="#/play">← all ladders</a><h1>${L.sa} <small>${L.title}</small></h1>
        ${L.words ? `<label class="note">Word (simplest first) <select>${L.words.map((w, i) => `<option value="${i}"${i === word ? ' selected' : ''}>${i + 1}. ${w.w} · ${esc(w.meaning)} · ${w.type}</option>`).join('')}</select></label>` : ''}
        <ol class="steps-list">${L.levels.map((l, j) => `<li style="--d:${j * 80}ms"><a href="#/play/${id}-${j}-${word}" class="${got[`${id}:${j}`] ? 'good' : j === next ? 'next' : ''}"><b>${got[`${id}:${j}`] ? '★' : j + 1}</b><span><strong>${l.name}</strong><small>${l.hint}</small></span></a></li>`).join('')}</ol>`;
      const sel = main.querySelector('select');
      if (sel) sel.addEventListener('change', () => { location.hash = `#/play/${id}--${sel.value}`; });
      return;
    }
    const level = L.levels[+lv]; if (!level) return render(main, id);
    const w = L.words && L.words[word];
    const back = `#/play/${id}--${word}`;
    main.innerHTML = `<a class="back" href="${back}">← steps</a><h1>${level.name} <small>${L.sa}${w ? ' · ' + w.w : ''}</small></h1><div class="lvl"></div>`;
    const box = main.querySelector('.lvl');
    if (level.watch) {
      box.innerHTML = `<div class="chips">${w.forms.map((f, i) => `<button class="chip${i ? '' : ' on'}" data-i="${i}">${esc(f.f)}</button>`).join('')}</div><p class="note form-label"></p><div class="card"></div><div class="row end"><span></span><a class="btn" href="#/play/${id}-1-${word}">Now you try ▸</a></div>`;
      const show = i => { box.querySelector('.form-label').textContent = w.forms[i].label; player(box.querySelector('.card'), w.forms[i]); };
      box.querySelector('.chips').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; box.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c)); show(+c.dataset.i); });
      show(0);
      return;
    }
    const queue = level.make(w), total = queue.length, need = Math.ceil(total * 0.8);
    let i = 0, right = 0;
    box.innerHTML = `<div class="bar"><i></i></div><div class="card"></div><div class="row end"><span class="count"></span><button class="btn ghost next">Skip ▸</button></div>`;
    const card = box.querySelector('.card'), next = box.querySelector('.next');
    const show = () => {
      box.querySelector('.bar i').style.width = i / queue.length * 100 + '%';
      if (i >= queue.length) {
        const pass = right >= need;
        if (pass) star(`${id}:${+lv}`);
        card.innerHTML = `<div class="finish"><div class="bigstar${pass ? ' on' : ''}">★</div><h2>${right} / ${total} first time</h2><p>${pass ? 'Step cleared.' : `Get ${need} right first time to earn the star.`}</p><div class="row" style="justify-content:center"><button class="btn ghost again">Again</button>${L.levels[+lv + 1] ? `<a class="btn" href="#/play/${id}-${+lv + 1}-${word}">Next step ▸</a>` : `<a class="btn" href="#/play">More ladders ▸</a>`}</div></div>`;
        next.hidden = true; box.querySelector('.count').textContent = '';
        card.querySelector('.again').addEventListener('click', () => render(main, arg));
        return;
      }
      const retry = i >= total, q = queue[i];
      box.querySelector('.count').textContent = retry ? 'One more go at a miss' : `${i + 1} of ${total}`;
      next.textContent = 'Skip ▸'; next.classList.add('ghost');
      card.innerHTML = '<div></div>';
      const host = card.firstChild;
      root.SK && root.SK.reset();
      host.done = ok => {
        if (ok && !retry) right++;
        if (!ok && !retry) queue.push(q);
        next.textContent = 'Next ▸'; next.classList.remove('ghost');
      };
      q(host);
    };
    next.addEventListener('click', () => { i++; show(); window.scrollTo(0, 0); });
    show();
  }

  root.PLAY = { render, VERBS, NOUNS, PAIRS, SUTRA_NUM, sentence, LADDERS, stars, changed, player, sutraCard };
  if (typeof module !== 'undefined') module.exports = root.PLAY;
})(typeof window !== 'undefined' ? window : globalThis);
