/* Words: 1,000 of them, met five at a time and brought back just before they fade. */
(function (root) {
  const DAY = 864e5, GAP = [0, 1, 3, 7, 21, 60], sh = root.ACTK.shuffle, esc = root.ACTK.esc;
  const LEVELS = ['', 'Words you may already know', 'Everyday life', 'Doing words and little words', 'Word families', 'Deeper words'];
  const BLURB = ['', 'Hindi still uses most of these. Watch the ones that changed meaning.', 'Body, food, home, animals, places, work.', 'Verbs, joining words, numbers, moods.', 'One root, many words. Here your grammar pays off.', 'Synonyms, epics, wisdom and compounds.'];
  const KIND = { m: 'masculine', f: 'feminine', n: 'neuter', a: 'describing word', i: 'never changes', v: 'verb' };
  const SETS = root.WORDSETS.map(s => ({ lv: s.lv, id: s.id, en: s.en, sa: s.sa, s: s.s, w: s.w.map(([w, g, m, x, n, two]) => ({ w, g, m, x, n, two, set: s.id, lv: s.lv })) }));
  const ALL = SETS.flatMap(s => s.w), BY = Object.fromEntries(ALL.map(w => [w.w, w]));

  /* two meanings that could both be right must never sit side by side */
  const SAME = 'big great vast large|joy happiness ease rejoices delights enjoys pleased contentment|man person human people hero husband|speaks says talks tells speech word language announces saying|sees looks sight glance seen visible|takes grasps carries steals stolen carrying taking|path way road street journey|battle war|fame glory honour renown respect pride|wind air breeze|house building mansion dwelling temple palace home household|skill skilled expert clever|teacher preceptor guide leader chief|pupil student disciple|desire wish wants wishes hope|beginning begins undertaking|forest wood grove wilderness|effort strives tries energy exertion|food meal grain|garment cloth|pain sorrow grief lament|thought reflection consideration mind intellect thinks ponders opinion meditation understanding insight|knowledge learning wisdom knows learned known wise|son offspring boy child|king lord master ruler|soul self|pot vessel jar bowl|protects guards looks|obtains gets reaches|exists becomes present is stands stays remains sits standing situated|walks moves goes movement moving going gait|firm steady immovable eternal|strength power force ability might strong valour bravery heroism courage firmness|gift giving given giver|ray light radiance splendour star shines|arrow weapon missile|fear terrifying frightened fears|strange wonderful varied|eats devours|town city village|defeats defeat overcomes overcome conquers victory|action deed work task doing makes does done duty|sage seer poet ascetic|sacred hymn verse|reason cause purpose motive meaning|rule law|time age moment|end last|water ocean sea|abandons leaves deserts renunciation|worships honours salutes reveres praises serves service worship|part share division|reads reading recited read reciting|good virtue merit|bad evil fault sin|lies sleeps|yellow gold|walks roams|book lesson|empty|existence state condition|desert|attack blow strikes beats kills|hard difficult|servant attendant attendants follower|crown ornament|death dying dead|birth born|mother|sound'.split('|');
  const GRP = {}; SAME.forEach((l, i) => l.split(' ').forEach(t => (GRP[t] = GRP[t] || []).push('#' + i)));
  const STOP = new Set('a an the of to or and is in one as by for with be who what which that any act not out up down on off from its'.split(' '));
  const toks = w => w.k || (w.k = [...new Set((w.m.toLowerCase().match(/[a-z]+/g) || []).flatMap(t => [t.replace(/(ing|ed|es|s)$/, ''), ...(GRP[t] || [])]).filter((t, i, a) => !STOP.has(t) || a.length === 1))]);
  const clash = (a, b) => a.w === b.w || a.n === b.n || a.m === b.m || toks(a).some(t => toks(b).includes(t));
  const kind = g => 'mfn'.includes(g) ? 'n' : g;
  const others = (w, k) => { const out = []; for (const x of [...sh(ALL.filter(x => kind(x.g) === kind(w.g) && x.lv === w.lv)), ...sh(ALL.filter(x => kind(x.g) === kind(w.g)))]) { if (!clash(x, w) && !out.some(y => clash(x, y))) out.push(x); if (out.length === k) break; } return out; };
  const full = w => `<b>${w.n}</b> ${w.m}${w.x ? ` <small>(${w.x})</small>` : ''}<br><small>${w.n !== w.w ? `stem ${w.w} · ` : ''}${KIND[w.g]}</small>`;

  /* ---------- questions ---------- */
  const mean = w => ({ k: 'pick', w: w.w, q: `<b class="big">${w.n}</b> means…`, o: [w.m, ...others(w, 3).map(x => x.m)], why: full(w) });
  const find = w => ({ k: 'pick', w: w.w, q: `Which one means <b>“${w.m}”</b>?`, o: [w.n, ...others(w, 3).map(x => x.n)], why: full(w) });
  const type = w => ({ k: 'type', w: w.w, q: `Write the word for <b>“${w.m}”</b><br><small>It starts with ${w.n[0]}. ${w.n !== w.w ? 'The stem alone is fine too.' : ''}</small>`, a: [...new Set([w.n, w.w])], why: full(w) });
  const gender = w => ({ k: 'pick', q: `<b class="big">${w.w}</b> (${w.m}) is…`, o: [KIND[w.g], ...['m', 'f', 'n'].filter(g => g !== w.g).map(g => KIND[g])], why: `${full(w)}<br>${w.g === 'f' && /[ाी]$/.test(w.w) ? 'A long आ or ई at the end is usually feminine.' : /[क-ह]$/.test(w.w) ? 'An अ at the end can be masculine or neuter: learn it with its ः or म्.' : 'This ending does not tell you, so learn the gender with the word.'}` });
  const match = ws => { const p = []; [...ws, ...sh(ALL.filter(x => x.lv === ws[0].lv))].forEach(w => { if (p.length < 5 && !p.some(y => clash(w, y))) p.push(w); }); return { k: 'match', q: 'Match each word to its meaning', pairs: p.map(w => [w.n, w.m]), why: '' }; };
  const line = (s, l) => { const o = sh(SETS.filter(x => x.lv === s.lv).flatMap(x => x.s)).filter(x => x[1] !== l[1]).slice(0, 2); return { k: 'pick', q: `Read it: <b class="big">${l[0]}</b>`, o: [l[1], ...o.map(x => x[1])], why: `<b>${l[0]}</b><br>${l[1]}` }; };

  root.ACTS.meet = (h, a, fin) => {
    const ws = a.ws.map(w => BY[w]);
    h.innerHTML = `<div class="ask">New words. Guess first, then tap to see.</div><div class="mw">${ws.map((w, i) => `<div><button type="button" data-i="${i}"><b>${w.n}</b><span>?</span></button>${VOICE.btn(w.n)}</div>`).join('')}</div><p class="center"><button class="btn big fw" hidden>Got them</button></p>`;
    const bs = [...h.querySelectorAll('.mw button[data-i]')], go = h.querySelector('.fw'), seen = new Set();
    bs.forEach((b, i) => b.onclick = () => { const w = ws[i]; b.lastElementChild.innerHTML = `${w.m}<small>${[w.x, w.n !== w.w ? 'stem ' + w.w : '', KIND[w.g]].filter(Boolean).join(' · ')}</small>`; b.classList.add('on'); root.FX && FX.play('pop'); seen.add(i); if (seen.size === bs.length) go.hidden = false; });
    go.onclick = () => fin(null); h.solve = () => { bs.forEach(b => b.click()); go.click(); };
  };

  /* every fourth word, so look-alikes and synonyms land in different rounds */
  const part = (s, n) => s.w.filter((_, i) => i % 4 === n);
  const roundActs = (s, n) => {
    const ws = part(s, n), q = sh(ws), noun = ws.filter(w => 'mfn'.includes(w.g) && !w.two), short = ws.filter(w => w.n.length <= 7), out = [{ k: 'meet', ws: ws.map(w => w.w) }, match(ws)];
    q.forEach((w, i) => out.push(i % 2 ? find(w) : mean(w)));
    if (noun.length) out.push(gender(sh(noun)[0]));
    const l = s.s.find(l => l[0].split(' ').some(t => ws.some(w => t.startsWith(w.w.replace(/[्ािीुूृ]$/, ''))))); if (l) out.push(line(s, l));
    if (short.length) out.push(type(sh(short)[0]));
    return out;
  };
  const askAny = (w, box) => box >= 3 && w.n.length <= 7 ? type(w) : box % 2 ? find(w) : mean(w);

  /* ---------- memory ---------- */
  const mem = () => { const S = QUEST.state; return S.w = S.w || {}; };
  const due = () => { const M = mem(), t = Date.now(); return ALL.filter(w => M[w.w] && M[w.w][1] <= t).sort((a, b) => M[a.w][1] - M[b.w][1]); };
  const put = (w, box) => { mem()[w] = [box, Date.now() + (box ? GAP[box] * DAY : 6e5)]; };
  const note = first => (a, ok) => { if (!a.w || !BY[a.w]) return; const o = mem()[a.w]; if (!ok) put(a.w, 0); else if (!o) put(a.w, first); else if (o[1] <= Date.now()) put(a.w, Math.min(5, o[0] + 1)); };
  const got = s => s.w.filter(w => mem()[w.w]).length;
  const nextPart = s => [0, 1, 2, 3].find(n => part(s, n).some(w => !mem()[w.w]));
  const nextSet = () => SETS.find(s => nextPart(s) !== undefined);
  const nextLink = () => { const s = nextSet(); return due().length >= 10 || !s ? '#/word/review' : `#/word/${s.id}.${nextPart(s)}`; };

  /* ---------- pages ---------- */
  const row = w => `<li><b>${w.n}</b> ${VOICE.btn(w.n)}<span>${w.m}${w.x ? ` <small>${w.x}</small>` : ''}</span><small>${KIND[w.g]}${mem()[w.w] ? ' · ' + (mem()[w.w][0] >= 4 ? '🌳' : mem()[w.w][0] >= 2 ? '🌿' : '🌱') : ''}</small></li>`;
  function page(main, id) {
    QUEST.load(); const s = SETS.find(x => x.id === id), d = due().length;
    if (s) {
      const n = nextPart(s), g = got(s);
      main.innerHTML = `<a class="back" href="#/words">← all words</a><h1>${s.en} <small>${s.sa} · ${g} of 20 met</small></h1><div class="row">${n !== undefined ? `<a class="btn big" href="#/word/${s.id}.${n}">Learn the next 5 ▸</a>` : `<a class="btn big" href="#/word/${s.id}.test">Practise all 20 ▸</a>`}${g < 20 ? `<a class="btn ghost big" href="#/word/${s.id}.test">I know these. Test me</a>` : ''}</div><ul class="wl">${s.w.map(row).join('')}</ul><h2>In a sentence</h2><p class="note">Words are kept apart here, without सन्धि.</p>${s.s.map(l => `<p><b>${l[0]}</b> ${VOICE.btn(l[0])}<br>${l[1]}</p>`).join('')}`;
      return;
    }
    const M = Object.keys(mem()).filter(w => BY[w]).length, nx = nextSet();
    main.innerHTML = `<h1>Words <small>${M} of ${ALL.length} met</small></h1><p>Five new words at a time, about two minutes. Words you miss come back sooner.</p><div class="row">${nx ? `<a class="btn big" href="#/word/${nx.id}.${nextPart(nx)}">${M ? 'Next' : 'First'} 5 words ▸</a>` : ''}${d ? `<a class="btn ghost big" href="#/word/review">Review ${Math.min(d, 12)}${d > 12 ? ' of ' + d : ''}</a>` : ''}</div>
      <p><input class="wf" type="search" placeholder="Find a word: elephant, gaja or गज" aria-label="find a word" autocomplete="off"></p><ul class="wl" hidden></ul>
      <div class="wsets">${LEVELS.slice(1).map((l, i) => `<h2>${i + 1}. ${l}</h2><p class="note">${BLURB[i + 1]}</p><div class="grid2">${SETS.filter(x => x.lv === i + 1).map(x => `<a class="tile" href="#/words/${x.id}"><strong>${got(x) === 20 ? '✅ ' : ''}${x.en}</strong><small>${x.sa} · ${got(x)} of 20</small><i class="wb"><u style="width:${got(x) * 5}%"></u></i></a>`).join('')}</div>`).join('')}</div>`;
    const f = main.querySelector('.wf'), ul = main.querySelector('.wl'), box = main.querySelector('.wsets');
    f.oninput = () => { const q = f.value.trim().toLowerCase(); ul.hidden = !q; box.hidden = !!q; if (q) { const r = search(q); ul.innerHTML = r.length ? r.slice(0, 40).map(row).join('') : '<li>Nothing found.</li>'; } };
  }
  const search = q => { const sa = SK.translit(q).replace(/्$/, ''); const score = w => w.w === q || w.n === q || w.m.toLowerCase().split(/, /).includes(q) ? 0 : w.n.startsWith(sa) || w.w.startsWith(sa) ? 1 : w.m.toLowerCase().includes(q) ? 2 : 9; return ALL.map(w => [score(w), w]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
  function round(main, arg) {
    QUEST.load(); const [id, n] = (arg || '').split('.'), s = SETS.find(x => x.id === id), back = { hue: 165, home: '#/words' };
    const next = () => `<a class="btn big go-next" href="${nextLink()}">${nextLink().endsWith('review') ? 'Review' : 'Next 5 words'} ▸</a>`;
    const count = () => `<p>${Object.keys(mem()).length} of ${ALL.length} words met. <a href="#/words">See all words</a></p>`;
    if (id === 'review') {
      const ws = due().slice(0, 12); if (!ws.length) return page(main);
      return QUEST.run(main, Object.assign(back, { title: 'Word review', acts: sh(ws).map(w => askAny(w, mem()[w.w][0])), res: note(1), end: () => { QUEST.tick('word'); return count(); }, next }));
    }
    if (!s || !(n === 'test' || /^[0-3]$/.test(n))) return page(main);
    if (n === 'test') return QUEST.run(main, Object.assign(back, { title: s.en + ': all 20', acts: sh(s.w).map((w, i) => i % 2 ? find(w) : mean(w)), res: note(3), end: () => { QUEST.tick('word'); return '<p>Words you knew will rest for a week. The ones you missed come back in Review.</p>' + count(); }, next }));
    const old = due().filter(w => w.set !== s.id).slice(0, 2).map(w => Object.assign(askAny(w, 0), { from: 'an earlier set' })), acts = roundActs(s, +n);
    QUEST.run(main, Object.assign(back, { title: s.en, acts: [...acts.slice(0, 4), ...old, ...acts.slice(4)], res: note(1), end: () => { part(s, +n).forEach(w => { if (!mem()[w.w]) put(w.w, 1); }); QUEST.tick('word'); return count(); }, next }));
  }
  root.WORDS = { SETS, ALL, page, round, roundActs, mean, find, clash, search, part, nextLink, known: () => Object.keys(mem()).length };
  if (typeof module !== 'undefined') module.exports = root.WORDS;
})(typeof window !== 'undefined' ? window : globalThis);
