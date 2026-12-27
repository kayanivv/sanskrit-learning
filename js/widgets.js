/* Interactive pictures and animations. Each widget: fn(element). */
(function () {
  const G = window.GR;
  const el = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const chips = (items, on) => `<div class="chips">${items.map(([v, l]) => `<button class="chip${v === on ? ' on' : ''}" data-v="${v}">${l}</button>`).join('')}</div>`;
  const onChip = (root, fn) => root.addEventListener('click', e => {
    const c = e.target.closest('.chip'); if (!c || !root.contains(c)) return;
    c.parentNode.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c));
    fn(c.dataset.v, c.parentNode);
  });
  const W = {};

  W.grid = box => {
    box.innerHTML = chips([['all', 'वर्ग'], ['hard', 'कर्कश'], ['soft', 'मृदु'], ['alpa', 'अल्पप्राण'], ['maha', 'महाप्राण'], ['nasal', 'अनुनासिक']], 'all') +
      '<div class="cgrid"></div><p class="note"></p>';
    const rows = [...G.VARGA, ['य', 'र', 'ल', 'व'], ['श', 'ष', 'स', 'ह']];
    const test = {
      all: () => false,
      hard: c => G.findPratyahara('ख', 'र्').includes(c),
      soft: c => G.findPratyahara('ह', 'श्').includes(c),
      maha: c => G.VARGA.some(r => r[1] === c || r[3] === c) || 'शषसह'.includes(c),
      alpa: c => !test.maha(c),
      nasal: c => G.VARGA.some(r => r[4] === c)
    };
    const note = { all: 'Five rows of five, then अन्तस्थ and ऊष्म.', hard: '1st and 2nd of each row, plus श ष स.', soft: '3rd, 4th, 5th, plus य र ल व ह.', alpa: '1st, 3rd, 5th, plus य र ल व: little breath.', maha: '2nd, 4th, plus श ष स ह: much breath.', nasal: '5th of each row (nasal यँ लँ वँ too).' };
    const draw = v => {
      box.querySelector('.cgrid').innerHTML = rows.map((r, i) => `<div class="crow">${r.map((c, j) => `<span class="sound${test[v](c) ? ' lit' : ''}" style="--d:${(i * 5 + j) * 15}ms">${c}्</span>`).join('')}</div>`).join('');
      box.querySelector('.note').textContent = note[v];
    };
    onChip(box, draw); draw('all');
  };

  W.mouth = box => {
    const P = { kantha: [205, 196], talu: [138, 102], murdha: [172, 96], danta: [92, 130], oshtha: [66, 142], nasika: [110, 62], kanthatalu: [172, 150], kanthoshtha: [132, 172], dantoshtha: [78, 148] };
    box.innerHTML = chips(G.STHANA.map(s => [s.id, s.sa]), 'kantha') +
      `<div class="mouth"><svg viewBox="0 0 300 250" role="img" aria-label="side view of the mouth">
      <path class="head" d="M150 12C90 12 62 50 60 86C58 100 40 108 44 116C48 122 60 118 60 124L58 134C66 136 74 134 74 140C74 146 62 148 64 154C68 158 72 158 70 168C68 188 90 194 116 194C140 196 152 214 152 244L252 244C244 200 280 170 280 112C280 52 222 12 150 12Z"/>
      <path class="palate" d="M82 126C96 98 140 84 180 92C204 100 218 128 218 160C218 190 214 216 212 240"/>
      <path class="tongue" d="M90 152C110 128 150 122 178 136C200 148 204 176 198 196C170 178 124 176 90 152Z"/>
      <path class="nose" d="M62 100C90 66 150 60 205 84"/>
      <circle class="spot s1" r="11"/><circle class="spot s2" r="11"/></svg><div class="mouth-text"></div></div>`;
    const draw = id => {
      const s = G.STHANA.find(x => x.id === id);
      const two = { kanthatalu: ['kantha', 'talu'], kanthoshtha: ['kantha', 'oshtha'], dantoshtha: ['danta', 'oshtha'] }[id] || [id];
      box.querySelectorAll('.spot').forEach((c, i) => { const p = P[two[i] || two[0]]; c.style.transform = `translate(${p[0]}px,${p[1]}px)`; });
      box.querySelector('.mouth-text').innerHTML = `<b class="big">${s.sa}</b><div>${s.en}</div><div class="soundline">${s.s.join(' ')}</div>`;
    };
    onChip(box, draw); draw('kantha');
  };

  W.pratyahara = box => {
    box.innerHTML = `<p class="note">Tap a starting sound, then a red marker after it.</p>
      <div class="ms">${G.MS.map((s, i) => `<span class="msl">${s.letters.map((c, j) => `<button class="ml" data-s="${i}" data-i="${j}">${c}</button>`).join('')}<button class="ml it" data-s="${i}">${s.it}</button></span>`).join('')}</div>
      <p class="result" aria-live="polite"></p>`;
    let start = null;
    const clear = () => box.querySelectorAll('.ml').forEach(b => b.classList.remove('lit', 'start', 'end'));
    box.querySelector('.ms').addEventListener('click', e => {
      const b = e.target.closest('.ml'); if (!b) return;
      const out = box.querySelector('.result');
      if (!b.classList.contains('it')) {
        clear(); start = b; b.classList.add('start'); out.innerHTML = `Start: <b>${b.textContent}</b>. Now pick a marker.`;
        return;
      }
      if (!start || +b.dataset.s < +start.dataset.s) { out.textContent = 'Pick a starting sound that comes before this marker.'; return; }
      clear(); start.classList.add('start'); b.classList.add('end');
      const s = +start.dataset.s, i = +start.dataset.i, en = +b.dataset.s;
      let n = 0;
      box.querySelectorAll('.ml:not(.it)').forEach(x => {
        const xs = +x.dataset.s;
        if (xs <= en && (xs > s || (xs === s && +x.dataset.i >= i))) { x.style.setProperty('--d', (n++ * 45) + 'ms'); x.classList.add('lit'); }
      });
      out.innerHTML = `<b class="big">${start.textContent}${b.textContent}</b> = ${G.pratyaharaAt(s, i, en).join(' ')}`;
    });
  };

  W.graph = box => {
    const N = {
      pra: [190, 45, 'प्रातिपदिक', 'base', 'A name for a thing: राम, जल, तरु. It takes सुँप्, तद्धित or स्त्री suffixes.'],
      dha: [520, 45, 'धातु', 'base', 'A name for an action: पठ्, गम्. It takes तिङ्, कृत् or सनादि suffixes.'],
      sup: [60, 160, 'सुँप्', 'suf', 'प्रातिपदिक + सुँप् → सुबन्त पद: राम + सुँ → रामः'],
      tad: [160, 160, 'तद्धित', 'suf', 'प्रातिपदिक → new प्रातिपदिक: दशरथ + इञ् → दाशरथि'],
      stri: [260, 160, 'स्त्री', 'suf', 'प्रातिपदिक → feminine प्रातिपदिक: सिंह + ङीष् → सिंही'],
      krt: [380, 160, 'कृत्', 'suf', 'धातु → प्रातिपदिक: गै + ण्वुल् → गायक'],
      san: [500, 160, 'सनादि', 'suf', 'Makes a new धातु: पा + सन् → पिपास'],
      ting: [630, 160, 'तिङ्', 'suf', 'धातु + तिङ् → तिङन्त पद: पठ् + तिप् → पठति'],
      pada: [345, 285, 'पद', 'pada', 'A finished word, ready for a sentence: सुप्तिङन्तं पदम्.']
    };
    const E = [['pra', 'sup', 'pada'], ['pra', 'tad', 'back'], ['pra', 'stri', 'back'], ['dha', 'krt', 'pra'], ['dha', 'san', 'back'], ['dha', 'ting', 'pada']];
    const path = (a, b, bend) => { const [x1, y1] = N[a], [x2, y2] = N[b]; return `M${x1} ${y1}Q${(x1 + x2) / 2 + bend} ${(y1 + y2) / 2} ${x2} ${y2}`; };
    let lines = '';
    E.forEach(([base, s, to]) => {
      lines += `<path class="edge e-${s}" d="${path(base, s, 0)}"/>`;
      const dest = to === 'back' ? base : to;
      lines += `<path class="edge out e-${s}" marker-end="url(#arr)" d="${path(s, dest, to === 'back' ? 50 : 0)}"/>`;
    });
    box.innerHTML = `<div class="scroll"><svg class="graph" viewBox="0 0 700 320"><defs><marker id="arr" viewBox="0 0 10 10" refX="34" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${lines}
      ${Object.entries(N).map(([k, [x, y, t, c]]) => `<g class="node ${c}" data-k="${k}" tabindex="0" role="button"><ellipse cx="${x}" cy="${y}" rx="${c === 'base' ? 66 : 46}" ry="28"/><text x="${x}" y="${y + 6}">${t}</text></g>`).join('')}</svg></div><p class="result">Tap a circle.</p>`;
    const show = g => {
      const k = g.dataset.k;
      box.querySelectorAll('.node').forEach(x => x.classList.toggle('on', x === g));
      box.querySelectorAll('.edge').forEach(x => x.classList.toggle('on', x.classList.contains('e-' + k) || (k === 'pra' && /e-(sup|tad|stri)/.test(x.getAttribute('class'))) || (k === 'dha' && /e-(krt|san|ting)/.test(x.getAttribute('class')))));
      box.querySelector('.result').textContent = N[k][4];
    };
    box.addEventListener('click', e => { const g = e.target.closest('.node'); if (g) show(g); });
    box.addEventListener('keydown', e => { const g = e.target.closest('.node'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g); } });
  };

  function stepper(box, presets) {
    box.innerHTML = chips(presets.map((p, i) => [i, p.name]), 0) + '<ol class="steps"></ol><button class="btn ghost next-step">Next step ▸</button>';
    let p = presets[0], n = 1;
    const draw = () => {
      box.querySelector('.steps').innerHTML = p.steps.slice(0, n).map(([f, why]) => `<li><span class="form">${f}</span><span class="why">${why}</span></li>`).join('');
      box.querySelector('.next-step').textContent = n < p.steps.length ? 'Next step ▸' : '↺ Replay';
    };
    onChip(box, v => { p = presets[v]; n = 1; draw(); });
    box.querySelector('.next-step').addEventListener('click', () => { n = n < p.steps.length ? n + 1 : 1; draw(); });
    draw();
  }
  const x = s => `<s>${s}</s>`;

  W.it = box => stepper(box, [
    { name: 'ल्युट्', steps: [['ल्युट्', 'the उपदेश (taught form)'], [`${x('ल्')} युट्`, 'लशक्वतद्धिते: initial ल् is इत्'], [`${x('ल्')} यु ${x('ट्')}`, 'हलन्त्यम्: final ट् is इत्'], ['यु', 'तस्य लोपः. Later युवोरनाकौ turns यु into अन']] },
    { name: 'जस्', steps: [['जस्', 'प्रथमा बहुवचन'], [`${x('ज्')} अस्`, 'चुटू: initial ज् is इत्'], ['अस्', 'final स् stays: न विभक्तौ तुस्माः']] },
    { name: 'डुकृञ्', steps: [['डुकृञ्', 'a root from the धातुपाठ'], [`${x('डु')} कृञ्`, 'आदिर्ञिटुडवः: initial डु is इत्'], [`${x('डु')} कृ ${x('ञ्')}`, 'हलन्त्यम्: final ञ् is इत्'], ['कृ', 'the ञ् tag means it is उभयपदी']] },
    { name: 'शप्', steps: [['शप्', 'the भ्वादि विकरण'], [`${x('श्')} अप्`, 'लशक्वतद्धिते'], [`${x('श्')} अ ${x('प्')}`, 'हलन्त्यम्'], ['अ', 'भू + अ + ति → भवति']] }
  ]);

  W.derive = box => stepper(box, [
    { name: 'दाशरथि', steps: [['दशरथ + इञ्', 'child of दशरथ'], [`दशरथ + इ ${x('ञ्')}`, 'हलन्त्यम्: ञ् is इत्, so the suffix is ञित्'], ['<b>दा</b>शरथ + इ', 'ञित्: first vowel takes वृद्धि'], [`दाशरथ् ${x('अ')} + इ`, 'यस्येति च: final अ drops'], ['दाशरथि', 'a new प्रातिपदिक. दाशरथिः']] },
    { name: 'राघव', steps: [['रघु + अण्', 'descendant of रघु'], [`रघु + अ ${x('ण्')}`, 'अण् is णित्'], ['<b>रा</b>घु + अ', 'first vowel takes वृद्धि'], ['राघ<b>ो</b> + अ', 'ओर्गुणः: final उ → ओ'], ['राघ<b>व्</b> + अ', 'एचोऽयवायावः: ओ → अव्'], ['राघव', 'राघवः']] },
    { name: 'नायक', steps: [['णीञ् + ण्वुल्', 'root नी, doer suffix'], [`नी + वु ${x('ण् ल्')}`, 'tags removed: णित्'], ['नी + <b>अक</b>', 'युवोरनाकौ: वु → अक'], ['न<b>ै</b> + अक', 'णित्: final vowel takes वृद्धि'], ['न<b>ाय्</b> + अक', 'एचोऽयवायावः: ऐ → आय्'], ['नायक', 'नायकः: one who leads']] },
    { name: 'नीत', steps: [['नी + क्त', 'past'], [`नी + त ${x('क्')}`, 'लशक्वतद्धिते: क् is इत्, so कित्'], ['नी + त', 'क्ङिति च: गुण is blocked'], ['नीत', 'नीतः: led']] },
    { name: 'कौन्तेय', steps: [['कुन्ती + ढक्', 'son of कुन्ती'], [`कुन्ती + ढ ${x('क्')}`, 'क् is इत्: कित्'], ['कुन्ती + <b>एय</b>', 'आयनेय…: ढ् → एय्'], ['<b>कौ</b>न्ती + एय', 'कित्: first vowel takes वृद्धि'], [`कौन्त् ${x('ई')} + एय`, 'यस्येति च: final ई drops'], ['कौन्तेय', 'कौन्तेयः']] }
  ]);

  W.decl = box => {
    box.innerHTML = chips(G.STEMS.map((s, i) => [i, s.sa]), 0) + '<label class="check"><input type="checkbox" class="hide-forms"> Hide forms (tap a cell to peek)</label><div class="scroll tbl"></div>';
    let cur = 0;
    const draw = () => {
      const s = G.STEMS[cur];
      box.querySelector('.tbl').innerHTML = `<table class="forms"><caption>${s.sa} · ${s.type}</caption><tr><th></th>${G.VAC.map(v => `<th>${v}</th>`).join('')}</tr>${s.t.map((r, i) => `<tr><th>${G.VIB[i]}</th>${r.map(f => `<td><span>${f}</span></td>`).join('')}</tr>`).join('')}</table>`;
    };
    onChip(box, v => { cur = +v; draw(); });
    box.querySelector('.hide-forms').addEventListener('change', e => box.querySelector('.tbl').classList.toggle('hidden-forms', e.target.checked));
    box.querySelector('.tbl').addEventListener('click', e => { const td = e.target.closest('td'); if (td) td.classList.toggle('peek'); });
    draw();
  };

  W.conj = box => {
    box.innerHTML = chips(G.DHATU.map((d, i) => [i, d.sa]), 0) + chips(Object.entries(G.LAKARA), 'lat').replace('chips', 'chips lak') + '<div class="scroll tbl"></div>';
    let d = 0, l = 'lat';
    const draw = () => {
      const t = G.conjugate(G.DHATU[d], l);
      box.querySelector('.tbl').innerHTML = t ? `<table class="forms"><caption>${G.DHATU[d].sa} “${G.DHATU[d].en}” · ${G.LAKARA[l]} · ${G.DHATU[d].atm ? 'आत्मनेपद' : 'परस्मैपद'}</caption><tr><th></th>${G.VAC.map(v => `<th>${v}</th>`).join('')}</tr>${t.map((r, i) => `<tr><th>${G.PUR[i]}</th>${r.map(f => `<td><span>${f}</span></td>`).join('')}</tr>`).join('')}</table>` : '<p class="note">This table covers लट् and लृट् for आत्मनेपद roots.</p>';
    };
    onChip(box, (v, group) => { if (group.classList.contains('lak')) l = v; else d = +v; draw(); });
    draw();
  };

  W.voice = box => {
    const V = {
      kartari: { words: [['बालः', 'कर्तृ · प्रथमा', 'hot'], ['ग्रन्थं', 'कर्म · द्वितीया', ''], ['पठति', 'क्रिया', 'verb']], to: 0, t: 'The ending of पठति expresses the doer. So the doer is अभिहित (प्रथमा) and the object still needs द्वितीया.' },
      karmani: { words: [['बालेन', 'कर्तृ · तृतीया', ''], ['ग्रन्थः', 'कर्म · प्रथमा', 'hot'], ['पठ्यते', 'क्रिया', 'verb']], to: 1, t: 'पठ्यते expresses the object. So the object takes प्रथमा and the doer needs तृतीया.' },
      bhave: { words: [['बालेन', 'कर्तृ · तृतीया', ''], ['सुप्यते', 'भाव', 'verb hot']], to: -1, t: 'सुप् (sleep) has no object. The verb expresses only the action, stays प्रथम singular, and the doer takes तृतीया.' }
    };
    box.innerHTML = chips([['kartari', 'कर्तरि'], ['karmani', 'कर्मणि'], ['bhave', 'भावे']], 'kartari') + '<div class="voice"></div><p class="result"></p>';
    const draw = k => {
      const v = V[k];
      box.querySelector('.voice').innerHTML = v.words.map(([w, r, c]) => `<div class="word ${c}"><span class="form">${w}</span><small>${r}</small></div>`).join('') +
        (v.to >= 0 ? `<div class="express">verb ➜ expresses <b>${v.words[v.to][0]}</b></div>` : '<div class="express">verb ➜ expresses the action itself</div>');
      box.querySelector('.result').textContent = v.t;
    };
    onChip(box, draw); draw('kartari');
  };

  W.sandhi = box => {
    box.innerHTML = chips([['इति|आदि', 'इति + आदि'], ['ने|अनम्|0', 'ने + अनम्'], ['महा|ईशः', 'महा + ईशः'], ['सदा|एव', 'सदा + एव'], ['रवि|इन्द्रः', 'रवि + इन्द्रः'], ['को|अपि', 'को + अपि']], 'इति|आदि') +
      `<div class="pair"><input data-sa class="w1" aria-label="first word"> <span>+</span> <input data-sa class="w2" aria-label="second word"> <button class="btn run">Join ▸</button></div><div class="stage" aria-live="polite"></div>`;
    const stage = box.querySelector('.stage');
    let timers = [], pada = true;
    const run = () => {
      timers.forEach(clearTimeout); timers = [];
      const a = box.querySelector('.w1').value.trim(), b = box.querySelector('.w2').value.trim();
      const r = a && b && G.sandhi(a, b, pada);
      if (!r) { stage.innerHTML = '<p class="note">The first word must end in a vowel and the second must start with one (अ आ इ …).</p>'; return; }
      const frames = [
        `<span class="tok">${a}</span><span class="op">+</span><span class="tok">${b}</span>`,
        `<span class="tok">${r.stem || ''}<em>${r.v1}</em></span><span class="op">+</span><span class="tok"><em>${r.v2}</em>${r.rest}</span>`,
        `<span class="tok">${r.stem || ''}</span><span class="tok new">${r.sub}</span><span class="tok">${r.both ? '' : r.v2}${r.rest}</span>`,
        `<span class="tok done">${r.result}</span>`
      ];
      const labels = ['the two parts', 'find the two vowels that meet', `${r.sutra} (${r.num})`, 'joined'];
      frames.forEach((f, i) => timers.push(setTimeout(() => { stage.innerHTML = `<div class="frame">${f}</div><p class="note">${i + 1}/4 · ${labels[i]}</p>` + (i === 3 ? `<p class="result">${r.sutra} · ${r.num}</p>` : ''); }, i * 1100)));
    };
    const load = v => { const [a, b, p] = v.split('|'); pada = p !== '0'; box.querySelector('.w1').value = a; box.querySelector('.w2').value = b; run(); };
    onChip(box, load);
    box.querySelector('.run').addEventListener('click', run);
    box.querySelectorAll('input[data-sa]').forEach(i => { i.addEventListener('input', () => pada = true); i.addEventListener('keydown', e => { if (e.key === 'Enter') run(); }); });
    load('इति|आदि');
  };

  W.krt = box => {
    box.innerHTML = chips(G.KRT.map((r, i) => [i, r[0]]), 0) + '<div class="cards-mini"></div>';
    const draw = i => { box.querySelector('.cards-mini').innerHTML = G.KRT_COLS.map((c, j) => `<div class="mini-card" style="--d:${j * 40}ms"><small>${c}</small><span class="form">${G.KRT[i][j + 1]}</span></div>`).join(''); };
    onChip(box, v => draw(+v)); draw(0);
  };

  /* sentence analysis in the order used on Pratipatti: पद-स्वरूप, then क्रिया-कारक. Original sentences. */
  W.analyse = box => {
    // [word, role, पद-स्वरूप]
    const S = [
      [['शिष्यः', 'कर्तृ', 'शिष्य, पुं, १/१'], ['लेखन्या', 'करण', 'लेखनी, स्त्री, ३/१'], ['पत्रं', 'कर्म', 'पत्र, नपुं, २/१'], ['लिखति', 'क्रिया', 'लिख्; लट्; प्रथम/१; अभिहित-कर्तृक']],
      [['माता', 'कर्तृ', 'मातृ, स्त्री, १/१'], ['पुत्राय', 'सम्प्रदान', 'पुत्र, पुं, ४/१'], ['दुग्धं', 'कर्म', 'दुग्ध, नपुं, २/१'], ['यच्छति', 'क्रिया', 'दा (यच्छ्); लट्; प्रथम/१; अभिहित-कर्तृक']],
      [['वानरः', 'कर्तृ', 'वानर, पुं, १/१'], ['शाखायाः', 'अपादान', 'शाखा, स्त्री, ५/१'], ['भूमौ', 'अधिकरण', 'भूमि, स्त्री, ७/१'], ['पतति', 'क्रिया', 'पत्; लट्; प्रथम/१; अभिहित-कर्तृक']],
      [['कविना', 'कर्तृ', 'कवि, पुं, ३/१'], ['सभायां', 'अधिकरण', 'सभा, स्त्री, ७/१'], ['श्लोकः', 'कर्म', 'श्लोक, पुं, १/१'], ['पठ्यते', 'क्रिया', 'पठ्; लट्; प्रथम/१; अभिहित-कर्मक']],
      [['सैनिकः', 'कर्तृ', 'सैनिक, पुं, १/१'], ['अश्वेन', 'करण', 'अश्व, पुं, ३/१'], ['नगरात्', 'अपादान', 'नगर, नपुं, ५/१'], ['वनं', 'कर्म', 'वन, नपुं, २/१'], ['गच्छति', 'क्रिया', 'गम्; लट्; प्रथम/१; अभिहित-कर्तृक']]
    ];
    const R = ['कर्तृ', 'कर्म', 'करण', 'सम्प्रदान', 'अपादान', 'अधिकरण', 'क्रिया'];
    let n = 0, sel = 0, done;
    box.innerHTML = '<p class="note">Tap a word, then its role. Start with the क्रिया.</p><div class="sent"></div><div class="chips roles">' + R.map(r => `<button class="chip role" data-r="${r}">${r}</button>`).join('') + '</div><p class="result" aria-live="polite"></p><div class="summary"></div><button class="btn ghost another">Another sentence ▸</button>';
    const draw = () => {
      box.querySelector('.sent').innerHTML = S[n].map(([w, r], i) => `<button class="word${i === sel ? ' sel' : ''}${done[i] ? ' ok' : ''}" data-i="${i}"><span class="form">${w}</span><small>${done[i] ? r : '?'}</small></button>`).join('');
      box.querySelector('.summary').innerHTML = S[n].every((_, i) => done[i]) ? '<h3>पद-स्वरूप</h3><table class="mini">' + S[n].map(([w, , s]) => `<tr><td>${w}</td><td>${s}</td></tr>`).join('') + '</table><h3>क्रिया-कारक</h3><p>' + S[n].filter(x => x[1] === 'क्रिया')[0][0] + ' — ' + S[n].filter(x => x[1] !== 'क्रिया').map(x => x[1] + ': ' + x[0]).join(', ') + '</p>' : '';
    };
    const load = () => { done = {}; sel = 0; box.querySelector('.result').textContent = ''; draw(); };
    box.addEventListener('click', e => {
      const w = e.target.closest('.word'), r = e.target.closest('.role'), out = box.querySelector('.result');
      if (w) { sel = +w.dataset.i; draw(); }
      else if (r) {
        const [word, role, info] = S[n][sel];
        if (r.dataset.r === role) {
          done[sel] = true; const next = S[n].findIndex((_, i) => !done[i]);
          out.textContent = next < 0 ? 'All correct. साधु!' : `Yes, ${word} is ${role} (${info}).`; sel = next; draw();
        } else out.textContent = `Not ${r.dataset.r}. Look at the ending of ${word} and what it does in the event.`;
      } else if (e.target.closest('.another')) { n = (n + 1) % S.length; load(); }
    });
    load();
  };

  /* reverse lookup over every table in the app */
  let index;
  const build = () => {
    index = new Map();
    const key = s => s.normalize('NFC').replace(/ँ/g, '').replace(/ं$/, 'म्');
    const put = (forms, text) => forms.split('/').forEach(f => { const k = key(f); if (!index.has(k)) index.set(k, new Set()); index.get(k).add(text); });
    G.STEMS.forEach(s => s.t.forEach((r, v) => r.forEach((f, n) => put(f, `सुबन्त · ${s.sa} · ${G.VIB[v]} ${G.VAC[n]}वचन`))));
    G.DHATU.forEach(d => Object.keys(G.LAKARA).forEach(l => { const t = G.conjugate(d, l); if (t) t.forEach((r, p) => r.forEach((f, n) => put(f, `तिङन्त · ${d.sa} “${d.en}” · ${G.LAKARA[l]} · ${G.PUR[p]} पुरुष ${G.VAC[n]}वचन`))); }));
    G.KRT.forEach(r => G.KRT_COLS.forEach((c, i) => put(r[i + 1], `कृदन्त · ${r[0]} + ${c}`)));
    return key;
  };
  let keyOf;
  W.lookup = box => {
    keyOf = keyOf || build();
    box.innerHTML = '<p class="note">Type a word as it appears in a sentence. It searches the tables in this app only.</p><div class="pair"><input data-sa aria-label="word to look up" placeholder="पदम् …" autocomplete="off"></div><div class="found" aria-live="polite"></div>';
    const input = box.querySelector('input'), out = box.querySelector('.found');
    input.addEventListener('input', () => {
      const w = input.value.trim();
      if (!w) { out.textContent = ''; return; }
      const hits = index.get(keyOf(w));
      out.innerHTML = hits ? '<ul>' + [...hits].map(h => `<li>${h}</li>`).join('') + '</ul>' : '<p class="note">Not in these tables. Try ashtadhyayi.com.</p>';
    });
  };

  window.WIDGETS = W;
  window.WIDGET_NAMES = { lookup: 'What is this word?', analyse: 'Sentence analyser', sandhi: 'Sandhi machine', pratyahara: 'प्रत्याहार picker', mouth: 'Mouth map', grid: 'Consonant grid', graph: 'प्रकृति-प्रत्यय map', it: 'इत् remover', derive: 'Word builder', voice: 'Voice switcher', decl: 'Noun tables', conj: 'Verb tables', krt: 'कृदन्त forms' };
})();
