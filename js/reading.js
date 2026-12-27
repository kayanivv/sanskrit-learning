/* Sanskrit reading: short pieces with a meaning behind every word, then questions. */
(function (root) {
  const pick = (q, o, why) => ({ k: 'pick', q, o, why });
  /* ---------- reading ----------  lines: [text with {word=meaning}, translation]  */
  const ind = (s, end) => s.split(';').map(x => { const [w, g] = x.trim().split('='); return g ? `{${w}=${g}}` : w; }).join(' ') + end;
  const S = (s, t, e) => [ind(s, e || ' ।'), t];
  const R = [
    { id: 'sa-crow', lv: 1, t: 'तृषितः काकः', en: 'The thirsty crow', lines: [
      S('एकः=one; काकः=crow (doer); तृषितः=thirsty; अस्ति=is', 'There is a thirsty crow.'), S('सः=he; जलम्=water (target); अन्विष्यति=looks for', 'He looks for water.'), S('सः=he; एकं=one; घटं=pot (target); पश्यति=sees', 'He sees a pot.'), S('घटे=in the pot; स्वल्पं=very little; जलम्=water; अस्ति=is', 'There is very little water in the pot.'), S('काकः=crow; चिन्तयति=thinks', 'The crow thinks.'), S('सः=he; पाषाणान्=stones (targets); आनयति=brings', 'He brings stones.'), S('सः=he; पाषाणान्=stones; घटे=into the pot; क्षिपति=throws', 'He throws the stones into the pot.'), S('जलम्=water (doer); उपरि=upward; आगच्छति=comes', 'The water comes up.'), S('काकः=crow; जलं=water; पिबति=drinks', 'The crow drinks the water.'), S('सः=he; सुखेन=happily; गच्छति=goes', 'He goes off happily.')],
      q: [pick('कुत्र जलम् अस्ति? (Where is the water?)', ['घटे', 'वृक्षे', 'काके'], 'घटे: सप्तमी, in the pot.'), pick('काकः कान् आनयति? (What does the crow bring?)', ['पाषाणान्', 'घटान्', 'काकान्'], 'पाषाणान्: द्वितीया, many.'), pick('Why does the water rise?', ['the stones take up space', 'it rains', 'the pot is small'], 'सः पाषाणान् घटे क्षिपति।')] },
    { id: 'sa-lion', lv: 2, t: 'सिंहः मूषकः च', en: 'The lion and the mouse', lines: [
      S('वने=in the forest; एकः=one; सिंहः=lion; वसति=lives', 'In a forest lives a lion.'), S('एकः=one; मूषकः=mouse; तस्य=his; उपरि=on top of; धावति=runs', 'A mouse runs over him.'), S('सिंहः=lion; कुप्यति=gets angry', 'The lion gets angry.'), S('सः=he; मूषकं=mouse (target); गृह्णाति=grabs', 'He grabs the mouse.'), S('मूषकः=mouse; वदति=says; मां=me; मुञ्च=release! (लोट्)', 'The mouse says: let me go!'), S('अहं=I; तव=your; साहाय्यं=help; करिष्यामि=will do (लृट्)', 'I will help you.'), S('सिंहः=lion; हसति=laughs; मूषकं=mouse; च=and; मुञ्चति=releases', 'The lion laughs and lets the mouse go.'), S('एकदा=one day; सिंहः=lion; जाले=in a net; पतति=falls', 'One day the lion falls into a net.'), S('मूषकः=mouse; तस्य=his; शब्दं=sound (target); शृणोति=hears', 'The mouse hears him.'), S('सः=he; दन्तैः=with teeth (many); जालं=net; कृन्तति=cuts', 'He cuts the net with his teeth.'), S('सिंहः=lion; मुक्तः=freed (मुच् + क्त); भवति=becomes', 'The lion is free.')],
      q: [pick('मूषकः कैः जालं कृन्तति?', ['दन्तैः', 'पादैः', 'हस्तैः'], 'दन्तैः: तृतीया plural, the tool.'), pick('Why did the lion laugh?', ['a mouse offering help seemed absurd', 'he was happy to eat', 'the net was funny'], 'He could not imagine needing a mouse.'), pick('मुक्तः comes from…', ['मुच् + क्त', 'मुद् + क्त', 'भुज् + क्त'], 'च् → क् before त: चोः कुः.')] },
    { id: 'sa-rama', lv: 3, t: 'रामस्य कथा', en: 'Rāma’s story, in the past tense', lines: [
      S('दशरथः=Daśaratha; अयोध्यायाः=of Ayodhyā; राजा=king; आसीत्=was', 'Daśaratha was king of Ayodhyā.'), S('तस्य=his; चत्वारः=four; पुत्राः=sons; आसन्=were', 'He had four sons.'), S('रामः=Rāma; ज्येष्ठः=eldest; पुत्रः=son; आसीत्=was', 'Rāma was the eldest son.'), S('रामः=Rāma; पितुः=of (his) father; वचनेन=by the word; वनम्=to the forest; अगच्छत्=went', 'At his father’s word, Rāma went to the forest.'), S('सीता=Sītā; लक्ष्मणः=Lakṣmaṇa; च=and; तेन=with him; सह=along; अगच्छताम्=went (the two)', 'Sītā and Lakṣmaṇa went with him.'), S('रावणः=Rāvaṇa; सीताम्=Sītā (target); अहरत्=carried off', 'Rāvaṇa carried Sītā off.'), S('रामः=Rāma; वानराणां=of the monkeys; साहाय्येन=with the help; लङ्काम्=to Laṅkā; अगच्छत्=went', 'With the monkeys’ help, Rāma went to Laṅkā.'), S('सः=he; रावणम्=Rāvaṇa (target); अजयत्=defeated', 'He defeated Rāvaṇa.'), S('अनन्तरं=afterwards; रामः=Rāma; अयोध्यां=to Ayodhyā; प्रत्यागच्छत्=came back', 'Then Rāma returned to Ayodhyā.')],
      q: [pick('Why अगच्छताम् and not अगच्छत्?', ['two people went', 'it is the future', 'Sītā is feminine'], 'द्विवचन: Sītā and Lakṣmaṇa.'), pick('कः सीताम् अहरत्?', ['रावणः', 'रामः', 'लक्ष्मणः'], 'The doer has ः.'), pick('What do the verbs share?', ['अ in front: लङ्, the past', 'ति at the end', 'they are orders'], 'अगच्छत्, अहरत्, अजयत्.')] },
  ];

  const plain = r => r.lines.map(l => l[0].replace(/\{([^=}]+)=[^}]*\}/g, '$1'));
  const html = (r, i) => r.lines[i][0].replace(/\{([^=}]+)=([^}]*)\}/g, (_, w, g) => `<button type="button" class="gw" data-g="${g.replace(/"/g, '&quot;')}">${w}</button>`);
  /* passage: tap a word for its meaning, a line’s ⓘ for the translation */
  root.ACTS.passage = (h, a, fin) => {
    const r = a.r, sp = i => VOICE.btn(plain(r)[i]);
    h.innerHTML = `<div class="ask"><b class="big">${r.t}</b><br><small>${r.en}</small></div><div class="ps">${r.lines.map((l, i) => `<p>${html(r, i)} ${sp(i)}${l[1] ? `<button type="button" class="tr" data-i="${i}" aria-label="show translation">ⓘ</button><span class="tl" hidden>${l[1]}</span>` : ''}</p>`).join('')}</div><div class="gl" role="status">Tap any word for its meaning. Try the whole line first.</div><p class="center"><button class="btn big fw">I have read it</button></p>`;
    const gl = h.querySelector('.gl');
    h.querySelector('.ps').onclick = e => { const g = e.target.closest('.gw'), t = e.target.closest('.tr'); if (g) { h.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); g.classList.add('on'); gl.innerHTML = `<b>${g.textContent}</b> ${g.dataset.g}`; } if (t) { const s = t.nextElementSibling; s.hidden = !s.hidden; } };
    h.querySelector('.fw').onclick = () => { fin(null); };
    h.solve = () => { h.querySelector('.gw') && h.querySelector('.gw').click(); h.querySelector('.fw').click(); };
  };
  const readActs = r => [{ k: 'passage', r }, ...r.q.map(q => Object.assign({}, q, { q: `${q.q}<details class="lb"><summary>Look back</summary>${plain(r).map(x => `<p>${x}</p>`).join('')}</details>` }))];

  root.READS = R; root.readActs = readActs;

  /* ---------- pages ---------- */
  const st = () => { const S = QUEST.state; S.r = S.r || {}; return S; };
  const nextRead = () => { const D = st().r; return R.find(r => !D[r.id]) || R[DAILY.dayNo() % R.length]; };
  function read(main, id) {
    QUEST.load(); const r = R.find(x => x.id === id), D = st().r;
    if (!r) { main.innerHTML = `<a class="back" href="#/">← home</a><h1>Reading</h1><p>Short pieces, two to four minutes. Tap a word only when you are stuck.</p><div class="grid2">${R.map(x => `<a class="tile" href="#/read/${x.id}"><strong>${D[x.id] ? '✅ ' : ''}${x.t}</strong><small>${x.en} · ${['easy', 'medium', 'harder'][x.lv - 1]}</small></a>`).join('')}</div>`; return; }
    QUEST.run(main, { title: r.t, hue: 45, home: '#/read', acts: readActs(r), end: acc => { D[r.id] = Math.max(D[r.id] || 0, acc); QUEST.tick('read'); return ''; }, next: () => { const n = R.find(x => !D[x.id]); return n ? `<a class="btn big go-next" href="#/read/${n.id}">${n.t} ▸</a>` : '<a class="btn big go-next" href="#/read">More reading ▸</a>'; } });
  }
  root.READING = { read, nextRead, plain };
  if (typeof module !== 'undefined') module.exports = root.READING;
})(typeof window !== 'undefined' ? window : globalThis);
