/* Quick daily things: a word-form puzzle, a famous saying, chapter test-outs, and a voice. */
(function (root) {
  const G = root.GR, K = root.ACTK, sh = K.shuffle, one = a => a[Math.random() * a.length | 0];
  const dayNo = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };

  /* ---------- वर्ण tools ---------- */
  const SIGN = { 'ा': 'आ', 'ि': 'इ', 'ी': 'ई', 'ु': 'उ', 'ू': 'ऊ', 'ृ': 'ऋ', 'ॄ': 'ॠ', 'े': 'ए', 'ै': 'ऐ', 'ो': 'ओ', 'ौ': 'औ' };
  const isC = c => c >= 'क' && c <= 'ह', isV = c => c >= 'अ' && c <= 'औ' || c === 'ॠ';
  function varnas(w) {
    const o = []; w = w.normalize('NFC').replace(/[\s\u200c\u200d]/g, '');
    for (let i = 0; i < w.length; i++) { const c = w[i], n = w[i + 1]; if (isC(c)) { if (n === '्') { o.push(c + '्'); i++; } else if (SIGN[n]) { o.push(c + '्', SIGN[n]); i++; } else o.push(c + '्', 'अ'); } else if (isV(c) || 'ंःँ'.includes(c)) o.push(c); }
    return o;
  }
  const SHORT = { 'आ': 'अ', 'ई': 'इ', 'ऊ': 'उ', 'ॠ': 'ऋ' };
  const home = v => { const c = SHORT[v] || v[0]; const s = G.STHANA.find(x => x.s.includes(c)); return s && s.id; };
  /* hit: right sound; near: wrong sound, right place in the mouth; else: sound is elsewhere in the word */
  function judge(guess, target) {
    const r = guess.map((g, i) => g === target[i] ? 'hit' : ''), left = target.filter((t, i) => r[i] !== 'hit');
    guess.forEach((g, i) => { if (r[i]) return; const k = left.indexOf(g); if (k >= 0) { left.splice(k, 1); r[i] = 'else'; } });
    return r.map((x, i) => x || (home(guess[i]) && home(guess[i]) === home(target[i]) ? 'near' : 'no'));
  }

  /* ---------- targets: real forms from the tables ---------- */
  const NOUN = { rama: 'Rāma', hari: 'Hari', guru: 'teacher', pitr: 'father', rama2: 'Ramā', mati: 'mind', nadi: 'river', phala: 'fruit', rajan: 'king', gyana: 'knowledge', dhenu: 'cow', vadhu: 'bride', matr: 'mother', vari: 'water', madhu: 'honey', vac: 'speech', marut: 'wind', atman: 'self' };
  const CASE = ['doer', 'target', 'with', 'to / for', 'from', 'of', 'in'], NUM = ['one', 'two', 'many'];
  const WHO = ['he / she', 'you', 'I'], WHO3 = ['they', 'you', 'we'], TIME = { lat: 'now', lot: 'order', lan: 'past', vlin: 'should', lrt: 'future' };
  const T = [];
  const ok = f => f && !/[\/\s]/.test(f) && varnas(f).length >= 4 && varnas(f).length <= 9;
  G.STEMS.filter(s => NOUN[s.id]).forEach(s => s.t.slice(0, 7).forEach((r, v) => r.forEach((f, n) => ok(f) && T.push({ f, base: s.sa, en: NOUN[s.id], kind: 'noun', k: s.id, hint: `${CASE[v]} · ${NUM[n]}`, label: `${G.VIB[v]} ${G.VAC[n]}वचन` }))));
  G.DHATU.forEach(d => Object.keys(G.LAKARA).forEach(l => G.conjugate(d, l).forEach((r, p) => r.forEach((f, n) => ok(f) && T.push({ f, base: d.sa, en: d.en, kind: 'verb', k: d.id, hint: `${TIME[l]} · ${n === 2 ? WHO3[p] : n === 1 ? WHO[p] + ', two of them' : WHO[p]}`.replace('I, two of them', 'we two').replace('you, two of them', 'you two').replace('he / she, two of them', 'they two'), label: `${G.LAKARA[l]} ${G.PUR[p]}पुरुष ${G.VAC[n]}वचन` })))));
  const uses = t => T.filter(x => x.f === t.f && x.k === t.k);
  /* the same word all day, a different one every day */
  const daily = () => { let x = (dayNo() * 2654435761) >>> 0; x ^= x >>> 13; x = Math.imul(x, 1540483477) >>> 0; return T[x % T.length]; };

  const TRIES = 5;
  function puzzle(main, arg, save) {
    const day = arg !== 'more', t = day ? daily() : one(T), want = varnas(t.f), n = want.length, key = 'p' + dayNo(), rows = [], PK = 'sk.puzzle'; let over = false, hinted = false;
    const keepP = o => { if (day) try { o ? localStorage.setItem(PK, JSON.stringify(o)) : localStorage.removeItem(PK); } catch (e) { /* storage is off */ } };
    if (day) try { const o = JSON.parse(localStorage.getItem(PK)); if (o && o.key === key && o.f === t.f) { o.g.forEach(g => rows.push({ g, j: judge(g, want) })); hinted = !!o.hinted; } } catch (e) { /* nothing kept */ }
    main.innerHTML = `<a class="back" href="#/">← home</a><div class="pz"><h1>${day ? 'Today’s word' : 'Mystery word'}</h1><p class="pz-q">Which form of <b class="big">${t.base}</b> <small>(${t.en})</small> am I thinking of?</p><div class="pz-grid"></div>
      <div class="answer"><input data-sa autocomplete="off" spellcheck="false" aria-label="your guess" placeholder="${t.base} …"><button class="btn go">Try</button></div><p class="pz-msg" role="status">${n} sounds. Type any form you know: every guess gives clues.</p>
      <p class="center"><button class="btn ghost hint">Hint</button></p>
      <div class="pz-key"><span><i class="hit"></i>right</span><span><i class="near"></i>same place in the mouth</span><span><i class="else"></i>elsewhere in the word</span><span><i class="no"></i>no</span></div></div>`;
    const grid = main.querySelector('.pz-grid'), inp = main.querySelector('input'), go = main.querySelector('.go'), msg = main.querySelector('.pz-msg'), hb = main.querySelector('.hint');
    const draw = () => { grid.innerHTML = Array.from({ length: TRIES }, (_, r) => `<div class="gr" style="--n:${n}">${Array.from({ length: n }, (_, i) => rows[r] ? `<span class="vt ${rows[r].j[i]}" style="--d:${r === rows.length - 1 ? i * 130 : -999}ms">${rows[r].g[i]}</span>` : '<span class="vt"></span>').join('')}</div>`).join(''); };
    const end = won => {
      over = true; keepP(); main.querySelector('.answer').remove(); hb.hidden = true; if (root.SK) SK.reset();
      const gain = won ? [40, 35, 30, 20, 15][rows.length - 1] - (hinted ? 10 : 0) : 5; if (won) { FX.play('win'); FX.at(grid, 60); } else FX.play('bad');
      save(day ? key : null, gain);
      msg.innerHTML = `${won ? ['अद्भुतम्!', 'साधु!', 'सुष्ठु!', 'उत्तमम्!', 'दिष्ट्या!'][rows.length - 1] : 'It was'} <b class="form big">${t.f}</b> ${VOICE.btn(t.f)}<br>${[...new Set(uses(t).map(u => u.label))].join(' · or · ')}<br><small>${uses(t)[0].hint} · +${gain} points</small><br><a class="btn big" href="#/puzzle/more${rows.length}${Date.now() % 1e5}">Another word ▸</a> <a class="btn ghost big" href="#/">Home</a>`;
    };
    const go1 = () => {
      if (over) return; const g = varnas(inp.value); if (!g.length) return;
      if (g.length !== n) { msg.textContent = `That has ${g.length} sounds (${g.join(' ')}). I need ${n}.`; inp.select(); return; }
      rows.push({ g, j: judge(g, want) }); keepP({ key, f: t.f, g: rows.map(x => x.g), hinted }); draw(); inp.value = ''; FX.play('card');
      if (g.join() === want.join()) return end(true); if (rows.length >= TRIES) return end(false);
      msg.textContent = rows.length === TRIES - 1 ? 'Last try!' : 'Closer. Green is right; gold means your mouth is in the right place.';
    };
    go.onclick = go1; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); go1(); } };
    hb.onclick = () => { hinted = true; hb.disabled = true; hb.textContent = 'It means: ' + t.hint; };
    draw(); inp.focus({ preventScroll: true }); main.pz = { t, try: w => { inp.value = w; go1(); }, rows };
  }

  /* ---------- sayings ---------- */
  /* w: [form, meaning, how it is built]; q: [question, [right, wrong...], why, sūtra] */
  const p = (q, o, why, s) => ({ k: 'pick', q, o, why, s });
  root.SAYINGS = [
    { id: 'satyam', t: 'सत्यमेव जयते', m: 'Truth alone wins.', src: 'मुण्डकोपनिषद् 3.1.6; India’s motto', w: [['सत्यम्', 'truth', 'सत्य, प्रथमा'], ['एव', 'alone, only', 'indeclinable'], ['जयते', 'wins', 'जि, लट्, he/it']], q: [p('Who wins?', ['सत्यम्', 'एव', 'nobody yet'], 'सत्यम् is the doer. It is neuter, so प्रथमा ends in म्.'), p('Why did म् not turn into ं in सत्यमेव?', ['a vowel follows', 'it is a verb', 'it is optional'], 'मोऽनुस्वारः needs a consonant after the म्.', '8.3.23')] },
    { id: 'vasudha', t: 'वसुधैव कुटुम्बकम्', m: 'The whole earth is one family.', src: 'हितोपदेश', w: [['वसुधा', 'the earth', 'आ-stem feminine, प्रथमा'], ['एव', 'itself', 'indeclinable'], ['कुटुम्बकम्', 'a family', 'neuter, प्रथमा']], q: [p('Split वसुधैव', ['वसुधा + एव', 'वसुधे + एव', 'वसुध + इव'], 'आ + ए → ऐ.', '6.1.88'), p('Where is the word “is”?', ['left out, as Sanskrit often does', 'hidden in एव', 'in कुटुम्बकम्'], 'Two प्रथमा words side by side already mean “A is B”.')] },
    { id: 'vidya', t: 'विद्या ददाति विनयम्', m: 'Learning gives humility.', src: 'हितोपदेश', w: [['विद्या', 'learning', 'आ-stem feminine, प्रथमा'], ['ददाति', 'gives', 'दा, लट्, he/it'], ['विनयम्', 'humility', 'विनय, द्वितीया']], q: [p('What is given?', ['विनयम्', 'विद्या', 'ददाति'], 'द्वितीया marks the कर्म.', '1.4.49'), p('“We give” would be…', ['दद्मः', 'ददाति', 'ददासि'], 'मः = we.')] },
    { id: 'ahimsa', t: 'अहिंसा परमो धर्मः', m: 'Not harming is the highest duty.', src: 'महाभारत', w: [['अहिंसा', 'not harming', 'अ (not) + हिंसा, प्रथमा'], ['परमः', 'highest', 'परम, describes धर्मः'], ['धर्मः', 'duty', 'धर्म, प्रथमा']], q: [p('परमः agrees with…', ['धर्मः', 'अहिंसा', 'neither'], 'Same case, number and gender: परमः धर्मः.'), p('What does the अ in अहिंसा do?', ['says “not”', 'marks the past', 'marks a question'], 'अ in front of a noun negates it.')] },
    { id: 'udyama', t: 'उद्यमेन हि सिध्यन्ति कार्याणि', m: 'Work gets done by effort.', src: 'हितोपदेश', w: [['उद्यमेन', 'by effort', 'उद्यम, तृतीया'], ['हि', 'indeed', 'indeclinable'], ['सिध्यन्ति', 'succeed', 'सिध्, लट्, they'], ['कार्याणि', 'tasks', 'कार्य, neuter plural, प्रथमा']], q: [p('उद्यमेन answers…', ['by what?', 'to whom?', 'where?'], 'तृतीया: the instrument.', '2.3.18'), p('Why ण् in कार्याणि?', ['the र् bends the न्', 'the word is plural', 'it is a verb'], 'र् … आ … न् → ण्.', '8.4.2')] },
    { id: 'jnanena', t: 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते', m: 'Nothing here is as pure as knowledge.', src: 'भगवद्गीता 4.38', w: [['न', 'not', 'indeclinable'], ['हि', 'indeed', 'indeclinable'], ['ज्ञानेन', 'to knowledge (equal with)', 'ज्ञान, तृतीया'], ['सदृशम्', 'equal', 'describes पवित्रम्'], ['पवित्रम्', 'a pure thing', 'neuter, प्रथमा'], ['इह', 'here', 'indeclinable'], ['विद्यते', 'exists', 'विद्, लट्, it']], q: [p('Which case does सदृश (equal) take here?', ['तृतीया', 'पञ्चमी', 'द्वितीया'], 'Equal “with” knowledge: ज्ञानेन.'), p('सदृशम् → सदृशं because…', ['प follows', 'न came first', 'it is plural'], 'Word-final म् before a consonant.', '8.3.23')] },
    { id: 'yoga', t: 'योगः कर्मसु कौशलम्', m: 'Yoga is skill in action.', src: 'भगवद्गीता 2.50', w: [['योगः', 'yoga', 'योग, प्रथमा'], ['कर्मसु', 'in actions', 'कर्मन्, सप्तमी plural'], ['कौशलम्', 'skill', 'कुशल + अण्: being skilled']], q: [p('कर्मसु is…', ['सप्तमी plural', 'प्रथमा plural', 'षष्ठी'], 'सु = in, for many.'), p('कुशल → कौशल: what happened to the first vowel?', ['वृद्धि', 'गुण', 'लोप'], 'A तद्धित with the tag ण् lifts the first vowel.', '7.2.117')] },
    { id: 'karmani', t: 'कर्मण्येवाधिकारस्ते', m: 'Your right is to the work alone.', src: 'भगवद्गीता 2.47', w: [['कर्मणि', 'in the work', 'कर्मन्, सप्तमी'], ['एव', 'only', 'indeclinable'], ['अधिकारः', 'right, claim', 'प्रथमा'], ['ते', 'your', 'युष्मद्, षष्ठी, short form']], q: [p('कर्मणि + एव → कर्मण्येव. Which rule?', ['इको यणचि', 'आद्गुणः', 'अकः सवर्णे दीर्घः'], 'इ → य् before ए.', '6.1.77'), p('एव + अधिकारः gives…', ['एवाधिकारः', 'एवेधिकारः', 'एवोधिकारः'], 'अ + अ → आ.', '6.1.101')] },
    { id: 'tamas', t: 'तमसो मा ज्योतिर्गमय', m: 'Lead me from darkness to light.', src: 'बृहदारण्यकोपनिषद् 1.3.28', w: [['तमसः', 'from darkness', 'तमस्, पञ्चमी'], ['मा', 'me', 'अस्मद्, द्वितीया, short form'], ['ज्योतिः', 'to light', 'ज्योतिस्, द्वितीया'], ['गमय', 'make (me) go', 'गम् + णिच्, लोट्']], q: [p('तमसः is…', ['पञ्चमी: from', 'सप्तमी: in', 'प्रथमा: doer'], 'The point you leave behind.', '2.3.28'), p('मा here means…', ['me', 'do not', 'mother'], 'Short for माम्.')] },
    { id: 'lobha', t: 'लोभः पापस्य कारणम्', m: 'Greed is the cause of wrongdoing.', src: 'हितोपदेश', w: [['लोभः', 'greed', 'लोभ, प्रथमा'], ['पापस्य', 'of wrongdoing', 'पाप, षष्ठी'], ['कारणम्', 'cause', 'कारण, neuter, प्रथमा']], q: [p('पापस्य means…', ['of wrongdoing', 'from wrongdoing', 'by wrongdoing'], 'स्य = of.', '2.3.50'), p('Which word is neuter?', ['कारणम्', 'लोभः', 'neither'], 'प्रथमा in म्.')] },
    { id: 'sharira', t: 'शरीरमाद्यं खलु धर्मसाधनम्', m: 'The body is the first tool for doing what is right.', src: 'कालिदास, कुमारसम्भव 5.33', w: [['शरीरम्', 'the body', 'neuter, प्रथमा'], ['आद्यम्', 'first', 'describes साधनम्'], ['खलु', 'surely', 'indeclinable'], ['धर्मसाधनम्', 'tool for dharma', 'धर्म + साध् + ल्युट्']], q: [p('साधन is made with ल्युट्. It means here…', ['the means of doing', 'the doer', 'the one done'], 'ल्युट् can name the tool, like नयन.'), p('आद्यं but शरीरम्…: why?', ['ख is a consonant, आ is a vowel', 'gender', 'number'], 'म् turns only before a consonant.', '8.3.23')] },
    { id: 'janani', t: 'जननी जन्मभूमिश्च स्वर्गादपि गरीयसी', m: 'Mother and motherland are greater even than heaven.', src: 'a well-known saying', w: [['जननी', 'mother', 'ई-stem feminine, प्रथमा'], ['जन्मभूमिः', 'land of birth', 'इ-stem feminine, प्रथमा'], ['च', 'and', 'indeclinable'], ['स्वर्गात्', 'than heaven', 'स्वर्ग, पञ्चमी'], ['अपि', 'even', 'indeclinable'], ['गरीयसी', 'greater, weightier', 'गुरु + ईयसुन् + feminine ई']], q: [p('स्वर्गात् + अपि → स्वर्गादपि. Which rule?', ['झलां जशोऽन्ते', 'खरि च', 'आद्गुणः'], 'Word-final त् softens to द्.', '8.2.39'), p('“Greater <b>than</b> heaven” uses…', ['पञ्चमी', 'तृतीया', 'सप्तमी'], 'Comparison is measured from something.')] },
    { id: 'paropakara', t: 'परोपकाराय सतां विभूतयः', m: 'The wealth of good people is for helping others.', src: 'a well-known saying', w: [['परोपकाराय', 'for helping others', 'पर + उपकार, चतुर्थी'], ['सताम्', 'of good people', 'सत्, षष्ठी plural'], ['विभूतयः', 'riches', 'विभूति, प्रथमा plural']], q: [p('Split परोपकार', ['पर + उपकार', 'परो + पकार', 'परा + ओपकार'], 'अ + उ → ओ.', '6.1.87'), p('आय in परोपकाराय says…', ['for', 'from', 'of'], 'चतुर्थी: the purpose.')] },
    { id: 'chakra', t: 'चक्रवत् परिवर्तन्ते दुःखानि च सुखानि च', m: 'Sorrows and joys turn like a wheel.', src: 'हितोपदेश', w: [['चक्रवत्', 'like a wheel', 'चक्र + वति'], ['परिवर्तन्ते', 'turn around', 'परि + वृत्, लट्, they'], ['दुःखानि', 'sorrows', 'neuter plural, प्रथमा'], ['च … च', 'both … and', 'indeclinable'], ['सुखानि', 'joys', 'neuter plural, प्रथमा']], q: [p('वत् in चक्रवत् means…', ['like', 'having', 'made of'], 'The वति suffix: like that.'), p('परिवर्तन्ते has अन्ते, so who turns?', ['many things', 'one thing', 'I'], 'अन्ते = they, आत्मनेपद.')] },
    { id: 'jnanabhara', t: 'ज्ञानं भारः क्रियां विना', m: 'Knowledge without action is a burden.', src: 'हितोपदेश', w: [['ज्ञानम्', 'knowledge', 'neuter, प्रथमा'], ['भारः', 'a burden', 'भार, प्रथमा'], ['क्रियाम्', 'action', 'क्रिया, द्वितीया because of विना'], ['विना', 'without', 'indeclinable']], q: [p('Why द्वितीया in क्रियाम्?', ['विना asks for it', 'it is the कर्म', 'it is the doer'], 'विना can take द्वितीया, तृतीया or पञ्चमी (2.3.32).'), p('What is called a burden?', ['knowledge that is not used', 'action', 'learning'], 'Good reason to keep playing.')] },
    { id: 'dharmo', t: 'धर्मो रक्षति रक्षितः', m: 'Protected, dharma protects.', src: 'महाभारत; मनुस्मृति', w: [['धर्मः', 'dharma', 'प्रथमा'], ['रक्षति', 'protects', 'रक्ष्, लट्, it'], ['रक्षितः', 'when protected', 'रक्ष् + क्त']], q: [p('रक्षित is made with…', ['क्त', 'तुमुन्', 'ल्युट्'], 'क्त: protected.'), p('रक्षति and रक्षितः share the root…', ['रक्ष्', 'रच्', 'ऋक्ष्'], 'One root, two jobs in one line.')] }
  ];

  /* read: tap each word to open it */
  root.ACTS.read = (h, a, fin) => {
    const s = a.s0; h.innerHTML = `<div class="ask">Tap each word to open it.</div><div class="verse-big">${s.t} ${VOICE.btn(s.t)}</div><div class="rd">${s.w.map((w, i) => `<button data-i="${i}"><b>${w[0]}</b><span></span></button>`).join('')}</div><p class="rd-m" hidden><b>${s.m}</b><br><small>${s.src}</small></p><p class="center"><button class="btn big" hidden>I see it</button></p>`;
    const seen = new Set(), bs = [...h.querySelectorAll('.rd button')], go = h.querySelector('.btn.big');
    bs.forEach((b, i) => b.onclick = () => { b.lastElementChild.innerHTML = `${s.w[i][1]}<small>${s.w[i][2]}</small>`; b.classList.add('on'); FX.play('pop'); seen.add(i); if (seen.size === bs.length) { h.querySelector('.rd-m').hidden = go.hidden = false; } });
    go.onclick = () => fin(null);
    h.solve = () => { bs.forEach(b => b.click()); go.click(); };
  };
  const chunks = s => { const seen = {}; return s.t.split(' ').map(w => { seen[w] = (seen[w] || 0) + 1; return w; }); };
  const sayActs = s => {
    const w = chunks(s), other = root.SAYINGS.filter(x => x !== s).flatMap(chunks).filter(x => !w.includes(x)), uniq = new Set(w).size === w.length;
    return [{ k: 'read', s0: s }, ...s.q, uniq && w.length > 1 ? { k: 'build', en: s.m, right: w, extra: sh([...new Set(other)]).slice(0, 2), why: `<b>${s.t}</b>` } : p(`Which one says: “${s.m}”`, [s.t, ...sh(root.SAYINGS.filter(x => x !== s)).slice(0, 2).map(x => x.t)], s.m)];
  };

  /* ---------- voice: the browser's own Hindi voice, only when tapped ---------- */
  const synth = root.speechSynthesis; let voice = null;
  const find = () => { voice = synth ? synth.getVoices().find(v => /^sa/i.test(v.lang)) || synth.getVoices().find(v => /^hi/i.test(v.lang)) || null : null; if (root.document) { document.body.classList.toggle('has-voice', !!voice); document.body.classList.toggle('has-en', !!synth && synth.getVoices().some(v => /^en/i.test(v.lang))); } };
  if (synth) { find(); synth.addEventListener && synth.addEventListener('voiceschanged', find); }
  const VOICE = root.VOICE = {
    btn: (t, l) => `<button class="spk${l === 'en' ? ' en' : ''}" type="button" data-lang="${l || ''}" data-say="${t}" aria-label="hear it">🔊</button>`,
    say(t, l) { const vs = synth ? synth.getVoices() : [], v = l === 'en' ? vs.find(x => /en-(IN|GB)/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)) : l === 'mr' ? vs.find(x => /^mr/i.test(x.lang)) || voice : voice; if (!v) return false; const u = new SpeechSynthesisUtterance(t.replace(/[।॥…]/g, ' ')); u.voice = v; u.lang = v.lang; u.rate = l === 'en' ? 0.95 : 0.75; synth.cancel(); synth.speak(u); return true; }
  };
  if (root.document) document.addEventListener('click', e => { const b = e.target.closest('.spk'); if (b) { e.preventDefault(); e.stopPropagation(); VOICE.say(b.dataset.say, b.dataset.lang); } }, true);

  root.DAILY = { varnas, judge, T, daily, puzzle, sayActs, dayNo, home };
  if (typeof module !== 'undefined') module.exports = root.DAILY;
})(typeof window !== 'undefined' ? window : globalThis);
