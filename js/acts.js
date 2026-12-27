/* The game mechanics. Each act: ACTS[kind](host, spec, finish). finish(ok, {why, s, answer}).
   host.solve() plays the act correctly (used by the automatic test). */
(function (root) {
  const G = root.GR, D = root.PD, Q = root.QD, P = root.PLAY;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sfx = (n, a) => root.FX && FX.play(n, a);
  const norm = s => s.normalize('NFC').replace(/[\s।॥ऽँ\u200c\u200d+]+/g, '').replace(/म्(?=[क-ह]|$)/g, 'ं');
  const A = {};

  /* one-line meanings, in plain words */
  const GIST = {
    '1.3.2': 'A nasal vowel is a tag.', '1.3.3': 'A final consonant is a tag.', '1.3.4': 'Shield! In endings, a final त-row letter, स् or म् is safe.', '1.3.5': 'ञि, टु, डु at the front of a root are tags.', '1.3.6': 'ष् at the front of a suffix is a tag.', '1.3.7': 'A च-row or ट-row letter at the front of a suffix is a tag.', '1.3.8': 'ल्, श् or a क-row letter at the front of a suffix is a tag.', '1.3.9': 'Tags vanish.',
    '4.1.2': 'Attach a case ending.', '8.2.66': 'A word-final स् turns into रुँ.', '8.3.15': 'A word-final र् turns into ः before a hard sound or a pause.', '8.3.14': 'र् before another र् drops.', '8.3.17': 'After अ or आ, before a vowel or soft consonant, रुँ → य्.', '8.3.34': 'Before a hard sound, ः → स्.', '8.3.35': 'If श ष स stands right behind that hard sound, ः stays.', '8.3.36': 'Before श ष स, ः may stay.', '8.3.37': 'Before क ख प फ, ः stays or turns into a puff (≍).', '6.1.113': 'रुँ between two short अs → उ.', '6.1.114': 'रुँ between short अ and a soft consonant → उ.', '6.1.132': 'सः and एषः drop सुँ before a consonant.', '6.3.111': 'When र् or ढ् drops before its twin, the अ, इ or उ in front grows long.', '6.1.69': 'When calling someone, the leftover स् drops.',
    '6.1.77': 'इ उ ऋ → य् व् र् before a different vowel.', '6.1.78': 'ए ओ ऐ औ → अय् अव् आय् आव् before a vowel.', '6.1.87': 'अ + इ / उ / ऋ → ए / ओ / अर्.', '6.1.88': 'अ + ए / ओ → ऐ / औ.', '6.1.101': 'Twin vowels → one long vowel.', '6.1.109': 'Word-final ए / ओ swallows अ.', '6.1.107': 'Before the अ of अम्, only the first vowel stays.', '6.1.102': 'In cases 1 and 2, both vowels become the long form of the first.', '6.1.103': 'Masculine “them”: the final स् becomes न्.', '6.1.97': 'अ + another अ, ए or ओ → only the second stays.',
    '7.1.12': 'After अ: टा → इन, ङसिँ → आत्, ङस् → स्य.', '7.1.9': 'After अ: भिस् → ऐस्.', '7.1.13': 'After अ: ङे → य.', '7.3.102': 'अ grows long before an ending like य or भ्याम्.', '7.3.103': 'In the plural, अ becomes ए before भ्यस् or सु.', '7.3.104': 'Before ओस्, अ becomes ए.', '7.1.54': 'Slip in a न् before आम्.', '6.4.3': 'Before नाम्, the vowel grows long.', '8.4.2': 'After र् or ष्, न् bends into ण्.', '8.3.59': 'After ए, इ, उ…, the स् of an ending bends into ष्.', '8.2.39': 'A hard stop at the end of a word softens.', '8.4.56': 'At a pause it may harden back.',
    '6.1.68': 'After a consonant, or a long feminine आ / ई, a lone स् of सुँ drops.', '7.1.18': 'After feminine आ: औ → ई.', '7.3.105': 'Feminine आ becomes ए before टा and ओस्.', '7.3.113': 'After feminine आ, slip in या before a ङ्-tagged ending.', '7.3.116': 'After feminine आ: ङि → आम्.', '7.3.106': 'When calling her, आ becomes ए.',
    '7.1.24': 'Neuter अ-stems: सुँ and अम् → अम्.', '7.1.19': 'Neuter: औ → ई.', '7.1.20': 'Neuter plural: जस् and शस् → इ.', '7.1.72': 'Neuter plural: slip in a न्.', '6.4.8': 'Before a strong ending, the vowel in front of the final न् grows long.', '7.1.23': 'Neuter: सुँ and अम् simply vanish.', '7.1.73': 'Neuter इ / उ / ऋ stems: slip in a न् before a vowel ending.',
    '7.3.109': 'Before जस्, a short final vowel takes गुण.', '7.3.120': 'After हरि-type words: टा → ना (not feminine).', '7.3.111': 'हरि-type words take गुण before a ङ्-tagged ending.', '6.1.110': 'ए / ओ swallows the अ of ङसिँ and ङस्.', '7.3.119': 'After हरि-type words: ङि → औ, and the stem vowel → अ.', '7.3.108': 'When calling one person, a short final vowel takes गुण.',
    '7.1.94': 'ऋ-stems swap ऋ for अन् before सुँ.', '8.2.7': 'A stem’s final न् drops at the end of a word.', '7.3.110': 'ऋ → अर् before ङि and the strong endings.', '8.2.24': 'After र्, a word-final स् drops.', '8.2.30': 'At the end of a word, a च-row letter turns into its क-row partner.', '8.4.55': 'Before a hard sound, a stop turns hard.', '6.4.134': 'In weak forms, the अ of अन् drops out.', '8.4.40': 'Next to श् or a च-row letter, स् and त-row letters shift to the palate.', '8.2.8': 'When calling someone, that final न् stays.',
    '8.4.41': 'Next to ष् or a ट-row letter, स् and त-row letters curl to the roof.', '8.4.42': 'After a word-final ट-row letter, nothing curls (except नाम्).', '8.4.43': 'Before ष्, a त-row letter does not curl.', '8.4.44': 'After श्, a त-row letter stays put.', '8.4.45': 'Before a nasal, a word-final consonant may turn into its own nasal.', '8.4.53': 'Before a soft stop, a stop turns soft (3rd of its row).', '8.3.23': 'Word-final म् becomes ं before a consonant.', '8.3.24': 'Inside a word, न् or म् becomes ं before a झल् sound.', '8.4.58': 'ं becomes the nasal of the next sound’s row.', '8.4.59': 'At the end of a word, that is only a choice.', '8.4.60': 'Before ल, a त-row letter becomes ल्.', '8.4.62': 'After a stop, ह् may become the 4th letter of that row.', '8.4.63': 'After a stop, श् may become छ्.', '8.4.1': 'Right after र् or ष्, न् bends into ण्.', '6.1.73': 'A short vowel before छ् gets a त् beside it.', '6.1.75': 'So does a long vowel.', '6.1.76': 'At the end of a word, a long vowel has the choice.', '8.3.32': 'Final ङ् ण् न् after a short vowel doubles before a vowel.', '7.1.58': 'A root with the tag इ gets a न् after its vowel.', '8.4.46': 'After vowel + र् / ह्, a consonant may double.', '8.4.47': 'After a vowel, with no vowel next, a consonant may double.', '8.3.19': 'Word-final य् or व् after अ / आ may drop.', '8.3.22': 'Before a consonant, that य् always drops.', '1.1.46': 'ट्-tag: sit before. क्-tag: sit after.', '1.1.47': 'म्-tag: sit after the last vowel.', '8.2.1': 'What comes later is invisible to what comes earlier.', '6.4.22': 'From here to the quarter’s end, rules cannot see each other’s work.', '6.4.35': 'शास् → शा before हि.', '6.4.101': 'हि → धि after हु or a झल् sound.', '6.1.86': 'A vowel merger is invisible to the ष्-rule and to तुक्.',
    '3.2.123': 'Now-time: use लट्.', '3.4.78': 'लट् is swapped for one of 18 endings.', '1.4.99': 'The endings are परस्मैपद by default.', '3.1.68': 'Slide शप् in before a doer ending.', '7.3.84': 'The root’s final vowel strengthens (गुण).', '1.1.51': 'ऋ always brings a र् along.', '7.1.3': 'झ् → अन्त्.', '7.3.101': 'अ grows long before म or व endings.'
  };
  const gist = n => GIST[n] || ((D.sutras[n] || {}).en || '').split(/(?<=[.।])\s/)[0] || '';
  const sname = n => (D.sutras[n] || {}).s || n;

  /* ---- say: the parrot tells you one thing ---- */
  A.say = (h, a, fin) => {
    h.innerHTML = `<div class="say">${root.FX ? FX.parrot('talk') : ''}<div class="bubble"><p>${a.t}</p></div></div>${a.show ? `<div class="showbox">${a.show}</div>` : ''}`;
    const b = document.createElement('button'); b.className = 'btn big'; b.textContent = a.btn || 'Got it'; b.onclick = () => fin(null); h.appendChild(b);
    h.solve = () => b.click();
  };

  /* ---- pick ---- */
  A.pick = (h, a, fin) => {
    const opts = shuffle(a.o);
    h.innerHTML = `<div class="ask">${a.q}</div><div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${o}</span></button>`).join('')}</div>`;
    const bs = [...h.querySelectorAll('.opt')];
    bs.forEach((b, i) => b.onclick = () => {
      const ok = opts[i] === a.o[0];
      bs.forEach((x, j) => { x.disabled = true; if (opts[j] === a.o[0]) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      fin(ok, { why: a.why, s: a.s, at: b });
    });
    h.keys = k => bs[+k - 1] && !bs[+k - 1].disabled && bs[+k - 1].click();
    h.solve = () => bs[opts.indexOf(a.o[0])].click();
  };

  /* ---- type ---- */
  A.type = (h, a, fin) => {
    const ans = [].concat(a.a);
    h.innerHTML = `<div class="ask">${a.q}</div><div class="answer"><input ${a.plain ? 'autocapitalize="off"' : 'data-sa'} autocomplete="off" spellcheck="false" aria-label="your answer" placeholder="${a.ph || 'उत्तरम् …'}"><button class="btn go">Check</button></div>`;
    const i = h.querySelector('input'), b = h.querySelector('.go');
    const check = () => { if (b.disabled || !i.value.trim()) return; b.disabled = i.disabled = true; const nz = a.plain ? s => s.toLowerCase().replace(/[^a-z]/g, '') : norm; fin(ans.some(x => nz(x) === nz(i.value)), { why: a.why, s: a.s, answer: ans[0], at: i }); };
    b.onclick = check; i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(); } };
    i.focus({ preventScroll: true });
    h.solve = () => { i.value = ans[0]; check(); };
  };

  /* ---- build a sentence from tiles, any order ---- */
  A.build = (h, a, fin) => {
    const all = shuffle(a.right.concat(a.extra || [])); let got = [];
    h.innerHTML = `<div class="ask">${a.ask || 'Say it in Sanskrit'}<br><b class="en">${esc(a.en)}</b></div><div class="slot"></div><div class="bank"></div><button class="btn big go">Check</button>`;
    const slot = h.querySelector('.slot'), bank = h.querySelector('.bank'), go = h.querySelector('.go');
    const draw = () => { slot.innerHTML = got.map(i => `<button class="tile-w in" data-i="${i}">${all[i]}</button>`).join('') || `<span class="note">${a.order ? 'Tap the words in order.' : 'Any order works.'}</span>`; bank.innerHTML = all.map((t, i) => `<button class="tile-w${got.includes(i) ? ' ghosted' : ''}" data-i="${i}">${t}</button>`).join(''); };
    h.onclick = e => { const b = e.target.closest('.tile-w'); if (!b || go.disabled) return; const i = +b.dataset.i; got = got.includes(i) ? got.filter(x => x !== i) : got.concat(i); sfx('tap'); draw(); };
    go.onclick = e => { e.stopPropagation(); if (!got.length || go.disabled) return; go.disabled = true; const said = got.map(i => all[i]), ok = a.order ? said.join('|') === a.right.join('|') : said.sort().join('|') === a.right.slice().sort().join('|'); slot.classList.add(ok ? 'ok' : 'no'); fin(ok, { why: a.why, s: a.s, answer: a.right.join(' '), at: slot }); };
    draw();
    h.solve = () => { got = a.right.map(r => all.indexOf(r)); go.click(); };
  };

  /* ---- match pairs ---- */
  A.match = (h, a, fin) => {
    const L = shuffle(a.pairs.map((p, i) => [p[0], i])), R = shuffle(a.pairs.map((p, i) => [p[1], i]));
    h.innerHTML = `<div class="ask">${a.q || 'Match the pairs'}</div><div class="match">${[L, R].map((c, s) => `<div>${c.map(([t, i]) => `<button class="mt" data-s="${s}" data-i="${i}">${t}</button>`).join('')}</div>`).join('')}</div>`;
    let sel = null, left = a.pairs.length, miss = 0;
    h.onclick = e => {
      const b = e.target.closest('.mt'); if (!b || b.classList.contains('gone')) return;
      if (!sel || sel.dataset.s === b.dataset.s) { sel && sel.classList.remove('sel'); sel = b; b.classList.add('sel'); sfx('tap'); return; }
      const ok = sel.dataset.i === b.dataset.i, x = sel; sel = null; x.classList.remove('sel');
      if (ok) { [x, b].forEach(y => y.classList.add('gone')); sfx('pop'); if (root.FX) FX.at(b, 8); if (!--left) fin(miss <= 1, { why: a.why, s: a.s, at: b }); }
      else { miss++; sfx('bad'); [x, b].forEach(y => { y.classList.remove('shake'); void y.offsetWidth; y.classList.add('shake'); }); }
    };
    h.solve = () => a.pairs.forEach((_, i) => h.querySelectorAll(`[data-i="${i}"]`).forEach(b => b.click()));
  };

  /* ---- sort a stream of items into bins ---- */
  A.sort = (h, a, fin) => {
    const items = shuffle(a.items).slice(0, a.n || 8); let i = 0, miss = 0, lock = false;
    h.innerHTML = `<div class="ask">${a.q}</div><div class="sorter"><div class="s-item"></div></div><div class="s-note" aria-live="polite"></div><div class="bins">${a.bins.map((b, k) => `<button class="bin" data-b="${k}"><kbd>${k + 1}</kbd>${b}</button>`).join('')}</div>`;
    const it = h.querySelector('.s-item'), nt = h.querySelector('.s-note');
    const show = () => { it.className = 's-item'; void it.offsetWidth; it.classList.add('in'); it.innerHTML = items[i][0]; };
    const drop = k => {
      if (lock || i >= items.length) return; lock = true;
      const ok = k === items[i][1], bin = h.querySelectorAll('.bin')[k];
      if (ok) { sfx('good', i); it.classList.add('out'); bin.classList.add('yum'); if (root.FX) FX.at(bin, 8); nt.textContent = ''; }
      else { miss++; sfx('bad'); it.classList.add('no'); nt.innerHTML = `${items[i][0]} → <b>${a.bins[items[i][1]]}</b>`; }
      setTimeout(() => { bin.classList.remove('yum'); lock = false; if (!h.isConnected) return; if (++i < items.length) show(); else fin(miss <= 1, { why: a.why, s: a.s, at: it }); }, h.fast ? 0 : ok ? 330 : 1300);
    };
    h.querySelector('.bins').onclick = e => { const b = e.target.closest('.bin'); if (b) drop(+b.dataset.b); };
    h.keys = k => a.bins[+k - 1] !== undefined && drop(+k - 1);
    h.solve = () => { h.fast = true; const t = setInterval(() => { if (i >= items.length || !h.isConnected) return clearInterval(t); drop(items[i][1]); }, 4); };
    show();
  };

  /* ---- burst the tag letters (इत्) ---- */
  A.tag = (h, a, fin) => {
    const on = new Set();
    h.innerHTML = `<div class="ask">${a.q || 'Tap the letters that are only tags, then burst them.'}</div><div class="tagrow">${a.parts.map(([l], i) => `<button class="lt" data-i="${i}" style="--d:${i * 90}ms">${l}</button>`).join('')}</div><button class="btn big go">Burst!</button>`;
    const go = h.querySelector('.go'), ls = [...h.querySelectorAll('.lt')];
    ls.forEach((b, i) => b.onclick = () => { if (go.disabled) return; on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('mark'); sfx('tap'); });
    go.onclick = () => {
      go.disabled = true;
      const ok = a.parts.every((p, i) => !!p[1] === on.has(i));
      ls.forEach((b, i) => { if (a.parts[i][1]) { setTimeout(() => { if (b.isConnected) { sfx('pop'); if (root.FX) FX.at(b, 12); b.classList.add('boom'); } }, h.fast ? 0 : 180 * i); } else b.classList.add('stay'); });
      const why = a.parts.filter(p => p[1]).map(p => `<b>${p[0]}</b>: ${gist(p[1])}`).concat(a.shield ? [`<b>${a.shield}</b>: ${gist('1.3.4')}`] : []).join('<br>');
      setTimeout(() => fin(ok, { why: `${why || 'No tags here.'}<br>Left: <b>${a.left}</b>${a.note ? '. ' + a.note : ''}`, s: (a.parts.find(p => p[1]) || [0, '1.3.4'])[1], at: go }), h.fast ? 0 : 700);
    };
    h.solve = () => { h.fast = true; a.parts.forEach((p, i) => p[1] && ls[i].click()); go.click(); };
  };

  /* ---- paint a प्रत्याहार on the माहेश्वर सूत्र ---- */
  A.paint = (h, a, fin) => {
    const goal = G.findPratyahara(a.start, a.it, a.nth || 1);
    h.innerHTML = `<div class="ask">${a.q || `Paint <b class="big">${a.name}</b>: tap its first sound, then its marker.`}</div><div class="ms game">${G.MS.map((s, i) => `<span class="msl">${s.letters.map((c, j) => `<button class="ml" data-s="${i}" data-i="${j}">${c}</button>`).join('')}<button class="ml it" data-s="${i}">${s.it}</button></span>`).join('')}</div>`;
    let st = null, done = false;
    h.querySelector('.ms').onclick = e => {
      const b = e.target.closest('.ml'); if (!b || done) return;
      if (!b.classList.contains('it')) { h.querySelectorAll('.start').forEach(x => x.classList.remove('start')); st = b; b.classList.add('start'); sfx('tap'); return; }
      if (!st || +b.dataset.s < +st.dataset.s) return;
      done = true; b.classList.add('end');
      const s = +st.dataset.s, i = +st.dataset.i, en = +b.dataset.s, got = G.pratyaharaAt(s, i, en); let n = 0;
      h.querySelectorAll('.ml:not(.it)').forEach(x => { const xs = +x.dataset.s; if (xs <= en && (xs > s || (xs === s && +x.dataset.i >= i))) { x.style.setProperty('--d', n++ * 40 + 'ms'); x.classList.add('lit'); } });
      fin(got.join() === goal.join(), { why: `<b>${a.name}</b> = ${goal.join(' ')}${a.why ? '. ' + a.why : ''}`, at: b });
    };
    h.solve = () => {
      const s = G.MS.findIndex(x => x.letters.includes(a.start)), i = G.MS[s].letters.indexOf(a.start);
      h.querySelector(`.ml[data-s="${s}"][data-i="${i}"]`).click(); let n = 0;
      for (let e = s; e < G.MS.length; e++) if (G.MS[e].it === a.it && ++n === (a.nth || 1)) return h.querySelector(`.ml.it[data-s="${e}"]`).click();
    };
  };

  /* ---- forge: play sūtras as cards until the word is finished ---- */
  const formOf = a => a.chain ? root.CHAINS[a.chain] : a.verb ? P.VERBS.find(v => v.id === a.verb).forms[a.i] : P.NOUNS.find(w => w.w === a.w).forms.find(f => f.v === a.v && f.n === a.n);
  const deckOf = a => a.chain ? Object.values(root.CHAINS).flatMap(c => c.steps.flatMap(s => s[1])) : (a.verb ? P.VERBS.find(v => v.id === a.verb) : P.NOUNS.find(w => w.w === a.w)).forms.flatMap(f => f.steps.flatMap(s => s[1]));
  A.forge = (h, a, fin) => {
    const f = formOf(a), steps = f.steps.filter((s, i) => !i || s[0] !== f.steps[i - 1][0]); let i = 0, miss = 0, used = [];
    const all = [...new Set(deckOf(a))].filter(n => GIST[n]);
    h.innerHTML = `<div class="ask">${a.q || `Forge the word: <b>${f.label}</b>`}</div><div class="anvil"><div class="metal"></div></div><div class="f-note" aria-live="polite">${a.guide ? 'Play the glowing card.' : 'Which sūtra acts now?'}</div><div class="hand"></div>`;
    const metal = h.querySelector('.metal'), hand = h.querySelector('.hand'), note = h.querySelector('.f-note');
    const deal = () => {
      if (i >= steps.length - 1) return end();
      const nums = steps[i + 1][1];
      if (!nums.length) return strike(null);
      const right = nums[0], traps = Object.keys(steps[i + 1][2] || {}), c = shuffle([right, ...[...traps, ...shuffle(all.filter(n => !nums.includes(n) && !traps.includes(n)))].slice(0, a.guide ? 1 : 2)]);
      hand.innerHTML = c.map((n, k) => `<button class="scard${a.guide && n === right ? ' glow' : ''}" data-n="${n}" style="--d:${k * 80}ms;--r:${(k - (c.length - 1) / 2) * 3}deg"><small>${n}</small><b>${esc(sname(n))}</b><span>${gist(n)}</span></button>`).join('');
      h.right = right;
    };
    const strike = n => {
      const d = P.changed(steps[i][0], steps[i + 1][0]); i++;
      metal.innerHTML = d.after; metal.classList.remove('hit'); void metal.offsetWidth; metal.classList.add('hit');
      if (n) { used.push(n); sfx('card'); if (root.FX) FX.at(metal, 14); note.innerHTML = gist(n); }
      hand.innerHTML = '';
      setTimeout(() => h.isConnected && deal(), h.fast ? 0 : 620);
    };
    const end = () => { metal.classList.add('done'); note.innerHTML = ''; fin(miss <= 1, { why: `<b>${steps[0][0]}</b> became <b>${f.f}</b>.`, cards: used, at: metal, player: f }); };
    hand.onclick = e => {
      const b = e.target.closest('.scard'); if (!b || b.classList.contains('dead')) return;
      if (steps[i + 1][1].includes(b.dataset.n)) return strike(b.dataset.n);
      miss++; sfx('bad'); b.classList.add('dead'); note.innerHTML = (steps[i + 1][2] || {})[b.dataset.n] || `Not now. That card says: ${gist(b.dataset.n)}`;
    };
    h.keys = k => { const b = hand.querySelectorAll('.scard')[+k - 1]; b && b.click(); };
    metal.innerHTML = esc(steps[0][0]); deal();
    h.solve = () => { h.fast = true; const t = setInterval(() => { if (!h.isConnected || i >= steps.length - 1) return clearInterval(t); const b = hand.querySelector(`[data-n="${h.right}"]`); b && b.click(); }, 4); };
  };

  /* ---- theatre: change the endings, change the scene ---- */
  const EMO = { elephant: '🐘', mouse: '🐁', lion: '🦁', monkey: '🐒', king: '🤴', boy: '👦', horse: '🐎', parrot: '🦜', tree: '🌳', mountain: '⛰️', village: '🏘️', stick: '🪵', fruit: '🥭', forest: '🌲', house: '🏠', flower: '🌸', snake: '🐍', fish: '🐟', moon: '🌙' };
  const ROLE = { 1: 'doer', 2: 'target', 3: 'with', 4: 'to / for', 5: 'from', 6: 'of', 7: 'in / on' };
  const word = (k, v) => Q.lex[k].f[v - 1];
  const list = a => a.map(k => 'the ' + k).join(' and ');
  function describe(ns, vs, verb, passive) {
    const by = v => ns.filter((_, i) => vs[i] === v), doer = by(passive ? 3 : 1), obj = by(passive ? 1 : 2);
    const own = by(6).length ? `, ${list(by(6)).replace('the ', 'the ')}’s` : '';
    if (!doer.length && !passive) return { ok: false, t: 'Nobody is doing it! No word has the doer ending.' };
    if (doer.length > 1 && !passive) return { ok: false, t: `Too many doers: ${list(doer)}. The verb wants just one.` };
    const tail = (passive ? '' : by(3).length ? ` with ${list(by(3))}` : '') + (by(4).length ? ` to ${list(by(4))}` : '') + (by(5).length ? ` from ${list(by(5))}` : '') + (by(7).length ? ` in ${list(by(7))}` : '') + (by(6).length ? ` (something of ${list(by(6))})` : '');
    if (passive) return obj.length === 1 ? { ok: true, t: `The ${obj[0]} is ${{ eats: 'eaten', sees: 'seen', gives: 'given', leads: 'led' }[verb]}${doer.length ? ' by ' + list(doer) : ''}${tail}.` } : { ok: false, t: 'The verb is about the target now, so one target must take प्रथमा.' };
    return { ok: true, t: `The ${doer[0]} ${verb}${obj.length ? (verb === 'goes' ? ' to ' : ' ') + list(obj) : ''}${tail}.` };
  }
  A.stage = (h, a, fin) => {
    const ns = a.nouns, vs = a.start.slice(), verbForm = () => Q.verbs[a.verb][a.passive ? 'p' : 'a']; let done = false, busy = false, turns = 0;
    h.innerHTML = `<div class="ask">${a.free ? 'Change any ending. Watch what happens.' : `Make this happen:<br><b class="en">${esc(a.en)}</b>`}</div>
      <div class="theatre v-${a.verb}"><div class="sky"></div>${ns.map((n, i) => `<div class="actor" data-i="${i}"><span class="emo">${EMO[n]}</span><i>${n}</i></div>`).join('')}<div class="ground"></div></div>
      <div class="live" aria-live="polite"></div>
      <div class="wheels">${ns.map((n, i) => `<div class="wheel"><button data-i="${i}" data-d="1"></button><small></small></div>`).join('')}<div class="wheel verbw"><span>${verbForm()}</span><small>${a.passive ? 'is ' + { eats: 'eaten', sees: 'seen', gives: 'given', leads: 'led' }[a.verb] : a.verb}</small></div></div>
      <p class="note center">Tap a word to change its ending.</p><button class="btn big act">Action! 🎬</button>`;
    const T = h.querySelector('.theatre'), act = h.querySelector('.act'), live = h.querySelector('.live');
    const POS = { 1: [32, 58, 1], 2: [64, 58, .95], 3: [43, 74, .5], 4: [88, 58, .9], 5: [13, 48, 1.35], 6: [80, 24, .5], 7: [50, 38, 2] };
    const draw = () => {
      const seen = {};
      ns.forEach((n, i) => {
        const v = a.passive ? ({ 1: 2, 3: 1 }[vs[i]] || vs[i]) : vs[i], k = seen[v] = (seen[v] || 0) + 1, p = POS[v], e = T.querySelector(`[data-i="${i}"]`);
        e.style.left = p[0] + (k - 1) * 11 + '%'; e.style.top = p[1] - (k - 1) * 8 + '%'; e.style.setProperty('--s', p[2]);
        e.className = 'actor r' + v;
        const w = h.querySelector(`.wheel button[data-i="${i}"]`); w.textContent = word(n, vs[i]); w.className = 'e' + vs[i]; w.nextElementSibling.textContent = `${n} · ${ROLE[v]}`;
      });
      live.innerHTML = describe(ns, vs, a.verb, a.passive).t;
      T.classList.remove('go', 'huh');
    };
    const okNow = () => ns.every((n, i) => word(n, vs[i]) === word(n, a.goal[i]) && (vs[i] === a.goal[i] || Q.lex[n].l === 'N'));
    h.querySelector('.wheels').onclick = e => { const b = e.target.closest('button'); if (!b || done || busy) return; const i = +b.dataset.i, E = a.endings, k = E.indexOf(vs[i]); vs[i] = E[(k + 1) % E.length]; sfx('tap'); draw(); };
    act.onclick = () => {
      if (done || busy) return; busy = true; T.classList.remove('go', 'huh'); void T.offsetWidth; T.classList.add(describe(ns, vs, a.verb, a.passive).ok ? 'go' : 'huh'); sfx('card'); turns++;
      const good = !a.free && okNow();
      if (good) done = true;
      setTimeout(() => {
        busy = false; if (!h.isConnected || a.free) return;
        if (good) fin(turns <= 3, { why: a.why, s: a.s, at: T });
        else { sfx('bad'); live.innerHTML = `<b>What you said:</b> ${describe(ns, vs, a.verb, a.passive).t} Try again.`; }
      }, h.fast ? 0 : 1250);
    };
    draw();
    h.solve = () => { h.fast = true; a.goal.forEach((g, i) => vs[i] = g); draw(); act.click(); };
  };

  /* ---- clash: two consonants meet ---- */
  A.clash = (h, a, fin) => {
    const e = a.h, C = ['च्', 'ज्', 'ञ्', 'ट्', 'ड्', 'ण्', 'त्', 'द्', 'न्', 'ल्', 'क्', 'ग्', 'ङ्', 'प्', 'ब्', 'म्', 'श्', 'ष्', 'ं'];
    const opts = shuffle([e.to, ...(e.opt ? [] : [e.x]), ...shuffle(C.filter(c => c !== e.to && c !== e.x))].slice(0, 4)), em = `<em>${e.x === 'ं' ? '◌ं' : e.x}</em>`;
    h.innerHTML = `<div class="ask">${e.opt ? 'If the optional change happens, what does' : 'What does'} <b class="hot">${e.x === 'ं' ? 'ं' : e.x}</b> become?</div><div class="clash"><span class="r-a">${e.side ? e.l : e.l + em}</span><span class="r-mid">?</span><span class="r-b">${e.side ? em + e.r : e.r}</span></div><div class="orbs">${opts.map((o, i) => `<button class="orb" data-i="${i}">${o === 'ं' ? '◌ं' : o}</button>`).join('')}</div>`;
    const ring = h.querySelector('.clash'), bs = [...h.querySelectorAll('.orb')];
    bs.forEach((b, i) => b.onclick = () => {
      bs.forEach((x, j) => { x.disabled = true; if (opts[j] === e.to) x.classList.add('right'); });
      const ok = opts[i] === e.to; if (!ok) b.classList.add('wrong'); ring.classList.add('crash');
      setTimeout(() => { if (!h.isConnected) return; ring.innerHTML = `<span class="r-out">${e.out}</span>`; if (root.FX) FX.at(ring, 24); fin(ok, { why: `<b>${e.a} + ${e.b} → ${e.out}</b>. ${gist(e.n)}`, s: e.n }); }, h.fast ? 0 : 560);
    });
    h.keys = k => bs[+k - 1] && !bs[+k - 1].disabled && bs[+k - 1].click();
    h.solve = () => { h.fast = true; bs[opts.indexOf(e.to)].click(); };
  };

  /* ---- duel: two sūtras fit; the later one is invisible to the earlier ---- */
  const place = n => { const [x, y, z] = n.split('.').map(Number); return ((x - 1) * 4 + (y - 1) + Math.min(.95, z / 200)) / 32 * 100; };
  const cmp = (m, n) => { const x = m.split('.'), y = n.split('.'); for (let i = 0; i < 3; i++) if (+x[i] !== +y[i]) return x[i] - y[i]; return 0; };
  A.duel = (h, a, fin) => {
    const win = cmp(a.a, a.b) < 0 ? a.a : a.b, lose = win === a.a ? a.b : a.a, two = shuffle([a.a, a.b]);
    h.innerHTML = `<div class="ask">Both rules fit. Who acts <b>now</b>?</div><div class="anvil"><div class="metal">${a.f}</div></div>
      <div class="strip" aria-hidden="true"><i></i><u style="left:${place(win)}%">${win}</u><u class="lo" style="left:${place(lose)}%">${lose}</u><span>1 … 8.1 सपादसप्ताध्यायी</span><span class="tri">त्रिपादी</span></div>
      <div class="hand">${two.map((n, k) => `<button class="scard" data-n="${n}" style="--d:${k * 90}ms;--r:${k ? 3 : -3}deg"><small>${n}</small><b>${esc(sname(n))}</b><span>${gist(n)}</span></button>`).join('')}</div>`;
    let done = false; const metal = h.querySelector('.metal');
    h.querySelector('.hand').onclick = ev => {
      const b = ev.target.closest('.scard'); if (!b || done) return; done = true; const ok = b.dataset.n === win;
      h.querySelector(`.scard[data-n="${lose}"]`).classList.add('ghost'); h.querySelector(`.scard[data-n="${win}"]`).classList.add('glow'); h.querySelector('.strip').classList.add('show');
      setTimeout(() => { if (!h.isConnected) return; metal.innerHTML = P.changed(a.f, a.r).after; metal.classList.add('hit'); fin(ok, { why: root.tripadi(win) ? `Both live in the त्रिपादी. ${lose} comes later, so to ${win} it does not exist.` : `${lose} is in the त्रिपादी, so ${win} cannot see it.`, s: '8.2.1', at: metal }); }, h.fast ? 0 : 750);
    };
    h.keys = k => { const b = h.querySelectorAll('.scard')[+k - 1]; b && b.click(); };
    h.solve = () => { h.fast = true; h.querySelector(`.scard[data-n="${win}"]`).click(); };
  };

  /* ---- collide: two vowels meet ---- */
  A.collide = (h, a, fin) => {
    const r = P.PAIRS.find(p => p.a === a.a && p.b === a.b) || Object.assign(G.sandhi(a.a, a.b, a.pada), { a: a.a, b: a.b });
    const pool = shuffle(['आ', 'ई', 'ऊ', 'ए', 'ओ', 'अर्', 'ऐ', 'औ', 'य्', 'व्', 'र्', 'अय्', 'अव्', 'आय्', 'आव्', 'एऽ', 'ओऽ'].filter(x => x !== r.sub)).slice(0, 3), opts = shuffle([r.sub, ...pool]);
    h.innerHTML = `<div class="ask">They are about to collide. What sound is born?</div><div class="clash"><span class="r-a">${r.stem}<em>${r.v1}</em></span><span class="r-mid">?</span><span class="r-b"><em>${r.v2}</em>${r.rest}</span></div><div class="orbs">${opts.map((o, i) => `<button class="orb" data-i="${i}">${o}</button>`).join('')}</div>`;
    const ring = h.querySelector('.clash'), bs = [...h.querySelectorAll('.orb')];
    bs.forEach((b, i) => b.onclick = () => {
      bs.forEach((x, j) => { x.disabled = true; if (opts[j] === r.sub) x.classList.add('right'); });
      const ok = opts[i] === r.sub; if (!ok) b.classList.add('wrong');
      ring.classList.add('crash');
      setTimeout(() => { if (!h.isConnected) return; ring.innerHTML = `<span class="r-out">${r.result}</span>`; if (root.FX) FX.at(ring, 24); fin(ok, { why: `${r.v1} + ${r.v2} → <b>${r.sub}</b>. ${gist(P.SUTRA_NUM[r.sutra])}`, s: P.SUTRA_NUM[r.sutra] }); }, h.fast ? 0 : 560);
    });
    h.keys = k => bs[+k - 1] && !bs[+k - 1].disabled && bs[+k - 1].click();
    h.solve = () => { h.fast = true; bs[opts.indexOf(r.sub)].click(); };
  };

  root.ACTS = A; root.ACTK = { GIST, gist, sname, norm, shuffle, esc, describe, word, formOf, EMO };
  if (typeof module !== 'undefined') module.exports = A;
})(typeof window !== 'undefined' ? window : globalThis);
