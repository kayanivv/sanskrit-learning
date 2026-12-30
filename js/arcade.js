/* Arcade: quick endless games built from the same grammar. */
(function (root) {
  const G = root.GR, K = root.ACTK, Q = root.QD, P = root.PLAY, sh = K.shuffle, one = a => a[Math.random() * a.length | 0];
  const masc = Object.keys(Q.lex).filter(k => Q.lex[k].l === 'P');
  const VOW = ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ए', 'ऐ', 'ओ', 'औ'], MAT = { 'अ': '', 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ऋ': 'ृ', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ' };
  const BIN = { 'अकः सवर्णे दीर्घः': 0, 'आद्गुणः': 1, 'वृद्धिरेचि': 2, 'इको यणचि': 3, 'एचोऽयवायावः': 4 };
  /* verb forms that belong to exactly one लकार and one person */
  const LK = ['lat', 'lan', 'lrt', 'lot', 'vlin']; let vf = null;
  const verbs = () => {
    if (vf) return vf; const seen = {};
    G.DHATU.forEach(d => LK.forEach((l, li) => { const t = G.conjugate(d, l); t && t.forEach((r, p) => r.forEach(c => c.split('/').forEach(f => { (seen[f] = seen[f] || []).push([li, p]); }))); }));
    return vf = Object.entries(seen).filter(([, a]) => new Set(a.map(x => x[0])).size === 1 && new Set(a.map(x => x[1])).size === 1).map(([f, a]) => [f, a[0][0], a[0][1]]);
  };
  const HB = { '8.4.40': 0, '8.4.41': 1, '8.2.39': 2, '8.4.53': 2, '8.4.55': 3, '8.4.45': 4, '8.4.58': 4 }, HALS = root.HAL.filter(h => HB[h.n] !== undefined);
  const VB = { o: 0, gone: 1, r: 2, sib: 3, stay: 4 }, VISS = root.VIS.filter(v => v.b && VB[v.fate] !== undefined);
  let rule = null, left = 0;
  const KNOT = root.SAMASA.SAM.filter(x => x.k !== 'dg' && x.v.length < 26), ITS = root.SAMASA.IT.filter(x => x.t !== 'V');
  const DECKS = {
    cases: { name: 'Case Storm', icon: '🌪️', d: 'Which case is it?', bins: ['प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी'], item: () => { const v = Math.random() * 7 | 0; return { t: Q.lex[one(masc)].f[v], b: v }; } },
    sandhi: { name: 'Vowel Crash', icon: '💥', d: 'Which rule fires?', bins: ['दीर्घ', 'गुण', 'वृद्धि', 'यण्', 'अय्-अव्'], item: () => { for (;;) { const a = one(VOW), b = one(VOW.slice(0, 11)), r = G.sandhi('क' + MAT[a], b, false); if (r && BIN[r.sutra] !== undefined) return { t: `${a} + ${b}`, b: BIN[r.sutra], w: `→ ${r.sub}` }; } } },
    hal: { name: 'Consonant Clash', icon: '⚡', d: 'What happens where they meet?', bins: ['श्चुत्व → च-row', 'ष्टुत्व → ट-row', 'जश्त्व → soft', 'चर्त्व → hard', 'nasal'], item: () => { const x = one(HALS); return { t: `${x.a} + ${x.b}`, b: HB[x.n], w: '→ ' + x.out }; } },
    vis: { name: 'Follow the स्', icon: '🎭', d: 'What becomes of the final sound?', bins: ['ओ', 'vanishes', 'र्', 'श् ष् स्', 'विसर्गः'], item: () => { const x = one(VISS); return { t: `${x.a} + ${x.b}`, b: VB[x.fate], w: '→ ' + x.out[0] }; } },
    knot: { name: 'Untie the Knot', icon: '🪢', d: 'Which family of compound?', bins: root.SAMASA.FAMILY, item: () => { const x = one(KNOT); return { t: x.v, b: x.fam, w: '→ ' + x.w }; } },
    seti: { name: 'The Tiny इ', icon: '🐜', d: 'Does this root take इ before तुम्?', bins: ['सेट् takes it', 'अनिट् refuses'], item: () => { const x = one(ITS); return { t: x.r, b: x.t === 'S' ? 0 : 1, w: '→ ' + x.f[0] }; } },
    time: { name: 'Time Machine', icon: '⏳', d: 'Past, present, future, order or advice?', bins: ['लट् now', 'लङ् past', 'लृट् future', 'लोट् order', 'विधिलिङ् should'], item: () => { const x = one(verbs()); return { t: x[0], b: x[1] }; } },
    who: { name: 'Who Said That?', icon: '🗣️', d: 'I, you, or they?', bins: ['I / we', 'you', 'he / they'], item: () => { const x = one(verbs()); return { t: x[0], b: 2 - x[2] }; } },
    place: { name: 'Mouth Map', icon: '👄', d: 'Send each sound home.', bins: ['कण्ठ', 'तालु', 'मूर्धा', 'दन्त', 'ओष्ठ'], item: () => { const b = Math.random() * 5 | 0; return { t: one(G.STHANA[b].s.filter(c => c !== 'ः')), b }; } },
    code: { name: 'Codebreaker', icon: '🔐', d: 'Is the sound in the set? The set keeps changing.', bins: ['yes, inside', 'no, outside'], item: () => {
      if (!rule || left-- <= 0) { const r = one([['इक्', 'इ', 'क्'], ['यण्', 'य', 'ण्'], ['एच्', 'ए', 'च्'], ['जश्', 'ज', 'श्'], ['झष्', 'झ', 'ष्'], ['खर्', 'ख', 'र्'], ['अक्', 'अ', 'क्'], ['हश्', 'ह', 'श्'], ['शर्', 'श', 'र्']]); rule = [r[0], G.findPratyahara(r[1], r[2], 1)]; left = 5; }
      const inn = Math.random() < 0.5, all = G.MS.flatMap(s => s.letters); return { t: one(inn ? rule[1] : all.filter(c => !rule[1].includes(c))), b: inn ? 0 : 1, banner: rule[0], w: `${rule[0]} = ${rule[1].join(' ')}` }; } }
  };

  function menu(main, best) {
    main.innerHTML = `<h1>Arcade</h1><p>Quick games. <b>Calm</b> waits for you. <b>Fast</b> does not.</p><div class="arc">${Object.entries(DECKS).map(([k, d], i) => `<div class="arc-card" style="--d:${i * 60}ms"><span class="ico">${d.icon}</span><strong>${d.name}</strong><small>${d.d}</small><em>Best: ${best[k] || 0}</em><div class="row"><a class="btn small" href="#/arcade/${k}-fast">Fast</a><a class="btn ghost small" href="#/arcade/${k}-calm">Calm</a></div></div>`).join('')}
      <div class="arc-card"><span class="ico">🔨</span><strong>Endless Forge</strong><small>Random words. Play the right sūtra cards.</small><em>Best: ${best.forge || 0}</em><div class="row"><a class="btn small" href="#/arcade/forge">Play</a></div></div>
      <div class="arc-card"><span class="ico">🎭</span><strong>Open Stage</strong><small>No goal. Change endings, make nonsense, learn.</small><em>Just for fun</em><div class="row"><a class="btn small" href="#/arcade/stage">Play</a></div></div></div>`;
  }

  function rain(main, id, fast, save) {
    const D = DECKS[id]; let score = 0, combo = 0, lives = 3, items = [], last = 0, gap = 0, over = false, count = 0; rule = null; left = 0;
    main.innerHTML = `<div class="rain-top"><a class="back" href="#/arcade">← arcade</a><b class="sc">0</b><span class="cb"></span><span class="lv">${fast ? '❤❤❤' : 'calm'}</span></div><div class="banner"></div><div class="field"></div><div class="s-note" aria-live="polite"></div><div class="bins">${D.bins.map((b, k) => `<button class="bin" data-b="${k}"><kbd>${k + 1}</kbd>${b}</button>`).join('')}</div>`;
    const F = main.querySelector('.field'), nt = main.querySelector('.s-note'), ban = main.querySelector('.banner');
    const spawn = () => { const it = D.item(), e = document.createElement('div'); e.className = 'drop'; e.textContent = it.t; e.style.left = 12 + Math.random() * 66 + '%'; F.appendChild(e); items.push(Object.assign(it, { e, y: 0 })); mark(); };
    const mark = () => { items.forEach((x, i) => x.e.classList.toggle('aim', i === 0)); if (items[0] && items[0].banner) ban.innerHTML = `Is it in <b>${items[0].banner}</b>?`; };
    const hud = () => { main.querySelector('.sc').textContent = score; main.querySelector('.cb').textContent = combo > 2 ? `×${1 + Math.min(4, combo / 3 | 0)} combo ${combo}` : ''; if (fast) main.querySelector('.lv').textContent = '❤'.repeat(Math.max(0, lives)) + '♡'.repeat(3 - Math.max(0, lives)); };
    const miss = x => { combo = 0; FX.play('bad'); nt.innerHTML = `<b>${x.t}</b> → <b>${D.bins[x.b]}</b> ${x.w || ''}`; F.classList.remove('shake'); void F.offsetWidth; F.classList.add('shake'); if (fast && --lives <= 0) end(); };
    const drop = x => { items.splice(items.indexOf(x), 1); };
    const hit = k => {
      if (over || !items.length) return; const x = items[0]; drop(x); count++;
      if (k === x.b) { combo++; score += 10 * (1 + Math.min(4, combo / 3 | 0)); FX.play('good', combo); FX.at(x.e, 14); x.e.classList.add('zap'); setTimeout(() => x.e.remove(), 250); nt.innerHTML = x.w && id === 'sandhi' ? `${x.t} ${x.w}` : ''; }
      else { x.e.remove(); miss(x); }
      hud(); if (!over) { if (!items.length) spawn(); mark(); }
    };
    const end = () => { over = true; const rec = save(id, score, count); items.forEach(x => x.e.remove()); F.innerHTML = `<div class="over"><h2>${score}</h2><p>${rec ? 'New best!' : 'Good run.'}</p><button class="btn">Again</button></div>`; if (rec) { FX.play('win'); FX.at(F, 60); } F.querySelector('.btn').onclick = () => rain(main, id, fast, save); };
    main.querySelector('.bins').onclick = e => { const b = e.target.closest('.bin'); b && hit(+b.dataset.b); };
    const key = e => { if (!F.isConnected) return document.removeEventListener('keydown', key); if (/^[1-9]$/.test(e.key) && D.bins[+e.key - 1]) hit(+e.key - 1); };
    document.addEventListener('keydown', key);
    const loop = t => {
      if (!F.isConnected) { if (!over && score) save(id, score, count); return; }
      if (over) return;
      const dt = Math.min(60, t - (last || t)); last = t; const H = F.clientHeight - 52;
      items.slice().forEach(x => { x.y += dt * (fast ? 0.032 + Math.min(0.07, count * 0.0009) : 0.05); if (!fast) x.y = Math.min(x.y, H * 0.45); x.e.style.transform = `translate(-50%, ${x.y}px)`; if (fast && x.y >= H) { drop(x); x.e.remove(); miss(x); hud(); if (!over) mark(); } });
      gap += dt; if (!over && (!items.length || (fast && gap > Math.max(1500, 4200 - count * 45) && items.length < 4))) { gap = 0; spawn(); }
      requestAnimationFrame(loop);
    };
    hud(); requestAnimationFrame(loop);
    main.rainHit = () => items.length && hit(items[0].b);
  }

  function forge(main, save) {
    let score = 0, n = 0; main.innerHTML = '<div class="rain-top"><a class="back" href="#/arcade">← arcade</a><b class="sc">0</b><span class="lv"></span></div><div class="card act-card"></div>';
    const card = main.querySelector('.card');
    const next = () => {
      const verb = Math.random() < 0.4, w = verb ? one(P.VERBS) : one(P.NOUNS), i = Math.random() * w.forms.length | 0, f = w.forms[i];
      const spec = verb ? { k: 'forge', verb: w.id, i } : { k: 'forge', w: w.w, v: f.v, n: f.n };
      if (!verb && f.steps.slice(1).some(s => s[1].length && !s[1].some(x => K.GIST[x]))) return next(); // keep to cards with a plain-word gist
      spec.q = `Forge <b>${f.f}</b><br><small>${w.w} · ${f.label}</small>`;
      card.innerHTML = '<div></div>';
      ACTS.forge(card.firstChild, spec, ok => { n++; if (ok) { score += 20; FX.play('good', n); FX.at(card, 30); } main.querySelector('.sc').textContent = score; save('forge', score, 1); const b = document.createElement('button'); b.className = 'btn big'; b.textContent = 'Next word'; b.onclick = next; card.appendChild(b); b.focus({ preventScroll: true }); });
    };
    next();
  }

  function stage(main) {
    main.innerHTML = '<a class="back" href="#/arcade">← arcade</a><h1>Open Stage</h1><div class="card act-card"></div><p class="center"><button class="btn ghost shuf">New cast 🎲</button></p>';
    const cast = () => { const c = main.querySelector('.card'); c.innerHTML = '<div></div>'; const animals = sh(['elephant', 'mouse', 'lion', 'monkey', 'king', 'boy', 'horse', 'parrot', 'snake', 'fish']).slice(0, 2), prop = one(['tree', 'mountain', 'house', 'forest', 'stick', 'fruit', 'flower', 'moon']); ACTS.stage(c.firstChild, { free: 1, nouns: animals.concat(prop), verb: one(['eats', 'sees', 'gives', 'leads', 'falls']), start: [1, 2, 7], endings: [1, 2, 3, 4, 5, 6, 7] }, () => {}); };
    main.querySelector('.shuf').onclick = cast; cast();
  }
  root.ARCADE = { DECKS, menu, open(main, arg, best, save) { const [id, mode] = (arg || '').split('-'); if (id === 'forge') forge(main, save); else if (id === 'stage') stage(main); else if (DECKS[id]) rain(main, id, mode !== 'calm', save); else menu(main, best); } };
  if (typeof module !== 'undefined') module.exports = root.ARCADE;
})(typeof window !== 'undefined' ? window : globalThis);
