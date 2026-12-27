/* विसर्ग-सन्धि: a small rule engine (VISARGA.join), examples (VIS), chains, and the lesson cards. */
(function (root) {
  const G = root.GR, inP = (a, b) => G.findPratyahara(a, b, 1), KHAR = inP('ख', 'र्'), HASH = inP('ह', 'श्'), SHAR = ['श', 'ष', 'स'];
  const FATES = { o: 'उ, so अ + उ = ओ', gone: 'it vanishes', r: 'it stays र्', long: 'it vanishes, vowel grows long', sib: 'श् / ष् / स्', stay: 'विसर्ग (ः)', either: 'विसर्ग (ः), or a copy of श ष स' };
  const LONG = { 'ि': 'ी', 'ु': 'ू', 'इ': 'ई', 'उ': 'ऊ' }, SIGN = { 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ऋ': 'ृ', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ' };
  /* a = first word with its final स् or र्; b = next word ('' at a pause); o.join = one written word; o.pron = सस् / एषस् */
  const join = (a, b, o) => {
    o = o || {}; const s = a.slice(0, -2), end = a.slice(-2), last = s.slice(-1), gap = o.join ? '' : ' ';
    const before = /[क-ह]/.test(last) || last === 'अ' ? 'अ' : last === 'ा' || last === 'आ' ? 'आ' : 'other', c = b[0] || '';
    const next = !b ? 'pause' : KHAR.includes(c) ? 'hard' : HASH.includes(c) ? 'soft' : 'vowel', ru = end === 'स्' ? ['8.2.66'] : [];
    const R = (fate, out, n) => ({ fate, out: [].concat(out), n: [...ru, ...n], before, next, end });
    if (o.pron && b && next !== 'vowel') return { fate: 'gone', out: [s + gap + b], n: ['6.1.132'], before, next, end };
    if (next === 'pause') return R('stay', s + 'ः', ['8.3.15']);
    if (next === 'hard') {
      if (b[1] === '्' && SHAR.includes(b[2])) return R('stay', s + 'ः' + gap + b, ['8.3.15', '8.3.35']);
      if (SHAR.includes(c)) return R('either', [s + 'ः' + gap + b, s + c + '्' + b], ['8.3.15', '8.3.36']);
      if ('कखपफ'.includes(c)) return R('stay', s + 'ः' + gap + b, ['8.3.15', '8.3.37']);
      const pal = 'चछ'.includes(c), ret = 'टठ'.includes(c);
      return R('sib', s + (pal ? 'श्' : ret ? 'ष्' : 'स्') + b, ['8.3.15', '8.3.34', ...(pal ? ['8.4.40'] : ret ? ['8.4.41'] : [])]);
    }
    if (end === 'स्') {
      if (before === 'अ' && c === 'अ') return R('o', s + 'ोऽ' + b.slice(1), ['6.1.113', '6.1.87', '6.1.109']);
      if (before === 'अ' && next === 'soft') return R('o', s + 'ो' + gap + b, ['6.1.114', '6.1.87']);
      if (before !== 'other') return R('gone', s + ' ' + b, ['8.3.17', next === 'vowel' ? '8.3.19' : '8.3.22']);
    }
    if (c === 'र') return R('long', (before === 'अ' ? s + 'ा' : LONG[last] ? s.slice(0, -1) + LONG[last] : s) + gap + b, ['8.3.14', '6.3.111']);
    return R('r', next === 'vowel' ? s + (c === 'अ' ? 'र' : 'र' + SIGN[c]) + b.slice(1) : s + 'र्' + b, []);
  };

  /* [first, next, result(s) typed by hand, meaning, options]. The test compares every one with the engine. */
  const V = [
    ['रामस्', 'अत्र', 'रामोऽत्र', 'Rāma is here'], ['बालस्', 'अपि', 'बालोऽपि', 'the boy too'], ['शिवस्', 'अहम्', 'शिवोऽहम्', 'I am Śiva'], ['मन्त्रस्', 'अस्ति', 'मन्त्रोऽस्ति', 'there is a mantra'], ['अर्जुनस्', 'अवदत्', 'अर्जुनोऽवदत्', 'Arjuna said'],
    ['रामस्', 'गच्छति', 'रामो गच्छति', 'Rāma goes'], ['बालस्', 'हसति', 'बालो हसति', 'the boy laughs'], ['नृपस्', 'रक्षति', 'नृपो रक्षति', 'the king protects'], ['गजस्', 'धावति', 'गजो धावति', 'the elephant runs'], ['वृक्षस्', 'महान्', 'वृक्षो महान्', 'the tree is big'], ['देवस्', 'ददाति', 'देवो ददाति', 'the god gives'], ['मनस्', 'रथः', 'मनोरथः', 'a wish, “chariot of the mind”', { join: 1 }],
    ['अर्जुनस्', 'उवाच', 'अर्जुन उवाच', 'Arjuna said'], ['रामस्', 'इच्छति', 'राम इच्छति', 'Rāma wants'], ['बालस्', 'आगच्छति', 'बाल आगच्छति', 'the boy comes'], ['सूर्यस्', 'उदेति', 'सूर्य उदेति', 'the sun rises'],
    ['गजास्', 'अत्र', 'गजा अत्र', 'elephants are here'], ['देवास्', 'आगच्छन्ति', 'देवा आगच्छन्ति', 'the gods come'], ['बालास्', 'हसन्ति', 'बाला हसन्ति', 'the boys laugh'], ['छात्रास्', 'लिखन्ति', 'छात्रा लिखन्ति', 'students write'], ['अश्वास्', 'धावन्ति', 'अश्वा धावन्ति', 'horses run'],
    ['हरिस्', 'अत्र', 'हरिरत्र', 'Hari is here'], ['कविस्', 'वदति', 'कविर्वदति', 'the poet speaks'], ['गुरुस्', 'आगच्छति', 'गुरुरागच्छति', 'the teacher comes'], ['भानुस्', 'उदेति', 'भानुरुदेति', 'the sun rises'], ['मुनिस्', 'गच्छति', 'मुनिर्गच्छति', 'the sage goes'], ['हरिस्', 'जयति', 'हरिर्जयति', 'Hari wins'],
    ['पुनर्', 'अपि', 'पुनरपि', 'once again'], ['प्रातर्', 'गच्छति', 'प्रातर्गच्छति', 'goes in the morning'], ['पुनर्', 'आगच्छति', 'पुनरागच्छति', 'comes again'], ['पुनर्', 'वदति', 'पुनर्वदति', 'says again'],
    ['हरिस्', 'रमते', 'हरी रमते', 'Hari enjoys'], ['पुनर्', 'रमते', 'पुना रमते', 'enjoys again'], ['गुरुस्', 'रक्षति', 'गुरू रक्षति', 'the teacher protects'], ['कविस्', 'राजते', 'कवी राजते', 'the poet shines'], ['निर्', 'रोगः', 'नीरोगः', 'free of illness', { join: 1 }], ['निर्', 'रसः', 'नीरसः', 'without juice, dull', { join: 1 }],
    ['रामस्', 'चलति', 'रामश्चलति', 'Rāma walks'], ['रामस्', 'च', 'रामश्च', 'and Rāma'], ['हरिस्', 'चरति', 'हरिश्चरति', 'Hari roams'], ['पुनर्', 'च', 'पुनश्च', 'and again'], ['बालस्', 'तरति', 'बालस्तरति', 'the boy swims across'], ['गजस्', 'तिष्ठति', 'गजस्तिष्ठति', 'the elephant stands'], ['रामस्', 'टीकते', 'रामष्टीकते', 'Rāma goes'],
    ['रामस्', 'करोति', 'रामः करोति', 'Rāma does'], ['बालस्', 'पठति', 'बालः पठति', 'the boy reads'], ['छात्रस्', 'खादति', 'छात्रः खादति', 'the student eats'], ['वृक्षस्', 'फलति', 'वृक्षः फलति', 'the tree bears fruit'], ['नृपस्', 'क्षमते', 'नृपः क्षमते', 'the king forgives'], ['बालस्', 'क्षिपति', 'बालः क्षिपति', 'the boy throws'],
    ['रामस्', 'शेते', ['रामः शेते', 'रामश्शेते'], 'Rāma sleeps'], ['वृक्षस्', 'सरति', ['वृक्षः सरति', 'वृक्षस्सरति'], 'the tree moves'], ['बालस्', 'सीदति', ['बालः सीदति', 'बालस्सीदति'], 'the boy sits'],
    ['रामस्', '', 'रामः', 'Rāma. (full stop)'], ['पुनर्', '', 'पुनः', 'again. (full stop)'], ['हरिस्', '', 'हरिः', 'Hari. (full stop)'],
    ['सस्', 'गच्छति', 'स गच्छति', 'he goes', { pron: 1 }], ['एषस्', 'ददाति', 'एष ददाति', 'this one gives', { pron: 1 }], ['सस्', 'पठति', 'स पठति', 'he reads', { pron: 1 }], ['एषस्', 'विष्णुः', 'एष विष्णुः', 'this is Viṣṇu', { pron: 1 }], ['सस्', 'शम्भुः', 'स शम्भुः', 'he is Śambhu', { pron: 1 }],
    ['सस्', 'अत्र', 'सोऽत्र', 'he is here', { pron: 1 }], ['एषस्', 'अत्र', 'एषोऽत्र', 'this one is here', { pron: 1 }], ['सस्', 'उवाच', 'स उवाच', 'he said', { pron: 1 }], ['सस्', '', 'सः', 'he. (full stop)', { pron: 1 }]
  ];
  root.VIS = V.map(([a, b, out, en, o]) => { const e = join(a, b, o); return Object.assign({ a, b, out: [].concat(out), en, o: o || {} }, { e, fate: e.fate, n: e.n, before: e.before, next: e.next, end: e.end }); });
  root.VISARGA = { join, FATES };

  /* why, in words */
  root.VISARGA.why = v => {
    const x = v.end === 'र्' ? 'A true र् (it was never स्). ' : '', nx = v.next === 'pause' ? 'a pause' : v.b[0];
    if (v.o.pron && v.b && v.next !== 'vowel') return 'सः and एषः drop their सुँ before any consonant.';
    return x + ({ o: v.next === 'vowel' ? 'Short अ on both sides: रुँ → उ, अ + उ = ओ, and ओ swallows the next अ.' : `Short अ before it, soft ${nx} after it: रुँ → उ, and अ + उ = ओ.`,
      gone: v.next === 'vowel' ? 'After अ / आ, before a vowel: रुँ → य्, and the य् may drop. The gap stays open.' : 'After आ, before a soft consonant: रुँ → य्, and the य् always drops.',
      r: v.end === 'र्' ? `Before ${nx} it simply stays र्.` : `The vowel before it is not अ or आ, and ${nx} is not hard. So र् shows itself.`,
      long: 'र् cannot stand before another र्. It drops, and a short अ, इ or उ in front grows long.', sib: `Hard ${nx} follows: र् → ः → स्${'चछ'.includes(nx) ? ' → श्' : 'टठ'.includes(nx) ? ' → ष्' : ''}.`,
      either: `Before ${nx} you may keep ः or say ${nx}्.`, stay: v.next === 'pause' ? 'At a pause, र् → ः.' : v.n.includes('8.3.35') ? 'A hard sound with श ष स right behind it: ः stays ः.' : `Before ${nx}, ः stays ः (or a soft puff, written ≍).` })[v.fate];
  };

  const later = (w, l) => `It fits here! But ${l} comes later in the त्रिपादी, so ${w} cannot see it and goes first.`;
  Object.assign(root.CHAINS, {
    ramotra: { f: 'रामोऽत्र', label: 'Rāma is here', steps: [['रामस् + अत्र', []], ['रामरुँ + अत्र', ['8.2.66']], ['रामउ + अत्र', ['6.1.113'], { '8.3.17': 'That is the general rule. Between two short अs, 6.1.113 has its own special answer.' }], ['रामो + अत्र', ['6.1.87']], ['रामो + ऽत्र', ['6.1.109'], { '6.1.78': 'ओ → अव् is the general rule. At the end of a word before short अ, 6.1.109 wins.' }], ['रामोऽत्र', []]] },
    purusho: { f: 'पुरुषो याति', label: 'the man goes', steps: [['पुरुषस् + याति', []], ['पुरुषरुँ + याति', ['8.2.66']], ['पुरुषउ + याति', ['6.1.114'], { '8.3.17': 'That is the general rule. After short अ and before a soft consonant, 6.1.114 has its own special answer.' }], ['पुरुषो + याति', ['6.1.87']], ['पुरुषो याति', []]] },
    arjuna: { f: 'अर्जुन उवाच', label: 'Arjuna said', steps: [['अर्जुनस् + उवाच', []], ['अर्जुनरुँ + उवाच', ['8.2.66']], ['अर्जुनय् + उवाच', ['8.3.17'], { '6.1.113': 'That needs a short अ after it. Here comes उ.' }], ['अर्जुन + उवाच', ['8.3.19'], { '6.1.87': 'अ is not next to उ yet. The य् is in the way.' }], ['अर्जुन उवाच', []]] },
    hari: { f: 'हरी रमते', label: 'Hari enjoys', steps: [['हरिस् + रमते', []], ['हरिरुँ + रमते', ['8.2.66']], ['हरिर् + रमते', ['1.3.2', '1.3.9'], { '6.1.114': 'That needs a short अ before it. Here it is इ.' }], ['हरि + रमते', ['8.3.14'], { '8.3.15': 'र is soft. ः needs a hard sound or a pause.' }], ['हरी + रमते', ['6.3.111']], ['हरी रमते', []]] },
    vriksha: { f: 'वृक्षश्चलति', label: 'the tree moves', steps: [['वृक्षस् + चलति', []], ['वृक्षरुँ + चलति', ['8.2.66'], { '8.4.40': later('8.2.66', '8.4.40') }], ['वृक्षर् + चलति', ['1.3.2', '1.3.9']], ['वृक्षः + चलति', ['8.3.15']], ['वृक्षस् + चलति', ['8.3.34']], ['वृक्षश् + चलति', ['8.4.40']], ['वृक्षश्चलति', []]] },
    sa: { f: 'स गच्छति', label: 'he goes', steps: [['स + सुँ + गच्छति', []], ['स + गच्छति', ['6.1.132'], { '8.2.66': 'It will never get the chance. 6.1.132 sits before the त्रिपादी, so it acts first.' }], ['स गच्छति', []]] }
  });
  root.DUELS.push(['वृक्षस् + चलति', '8.2.66', '8.4.40', 'वृक्षरुँ + चलति']);

  const ex = (f, n) => `<p class="ex">${root.VIS.filter(f).slice(0, n || 4).map(v => `${v.a} + ${v.b} → ${v.out.join(' / ')}`).join('<br>')}</p>`;
  /* the whole topic on one small map (my own layout) */
  root.VISARGA.map = `<div class="vmap-wrap"><table class="vmap"><tr><th>next sound ↓</th><th>after अ</th><th>after आ</th><th>after इ उ ए…</th></tr>
    <tr><th>short अ</th><td class="f-o">ओऽ</td><td class="f-gone">∅</td><td class="f-r">र्</td></tr><tr><th>other vowel</th><td class="f-gone">∅</td><td class="f-gone">∅</td><td class="f-r">र्</td></tr><tr><th>soft consonant</th><td class="f-o">ओ</td><td class="f-gone">∅</td><td class="f-r">र्</td></tr>
    <tr><th>र</th><td class="f-o">ओ</td><td class="f-gone">∅</td><td class="f-long">∅ + long</td></tr><tr><th>च छ · ट ठ · त थ</th><td colspan="3" class="f-sib">श् · ष् · स्</td></tr><tr><th>क ख प फ, pause</th><td colspan="3" class="f-stay">ः</td></tr><tr><th>श ष स</th><td colspan="3" class="f-either">ः or a copy</td></tr></table></div>`;
  TOPICS.push({ id: 'visarga', n: '16', sa: 'विसर्ग-सन्धि', en: 'The many lives of a final स्', cards: [
    { h: 'It starts as स्', b: `<p>रामः is really राम<b>स्</b>. A word-final स् (and the ष् of सजुष्) becomes रुँ by <b>ससजुषो रुः</b> (8.2.66). Drop the tag उँ and you have <b>र्</b>.</p><p class="ex">रामस् → रामरुँ → रामर्</p><p>What happens to that र् depends on its neighbours. ः is only one of the possible endings.</p><p>A few words have a <b>true</b> र् from birth: पुनर्, प्रातर्, अन्तर्, निर्, दुर्. They skip the रुँ step, so the rules made for रुँ do not touch them.</p>`, q: typ('अग्निस् after 8.2.66, without the tag', 'अग्निर्', 'स् → रुँ → र्.') },
    { h: 'The whole map', b: `<p>Look left (which vowel?) and right (which sound comes next?).</p>${root.VISARGA.map}<p class="note">This is for a final स्. A true र् after अ does not turn into ओ or vanish: पुनर् + अपि → पुनरपि. Before र it drops and the vowel grows: पुना रमते.</p>`, q: mc('Final स् after आ, and a soft consonant follows. The स्…', ['vanishes', 'becomes ओ', 'stays र्'], 'बालास् + हसन्ति → बाला हसन्ति.') },
    { h: 'ओ: the overlap with अ', b: `<p><b>अतो रोरप्लुतादप्लुते</b> (6.1.113): रुँ between two short अs → उ.<br><b>हशि च</b> (6.1.114): also between short अ and a soft consonant.</p><p>Then अ + उ → ओ (आद्गुणः), and ओ swallows a following अ (एङः पदान्तादति).</p>${ex(v => v.fate === 'o' && !v.o.pron, 7)}<p class="note">Wait: 8.2.66 is in the त्रिपादी. How can 6.1.113 see its रुँ? Because 6.1.113 names रुँ. If it could not see it, the sūtra would have no work at all. So here Pāṇini lets it look.</p>`, q: typ('कृष्णस् + अनिरुद्धः', 'कृष्णोऽनिरुद्धः', 'अ + रुँ + अ → ओऽ.') },
    { h: 'It vanishes', b: `<p><b>भोभगोअघोअपूर्वस्य योऽशि</b> (8.3.17): after अ or आ, before a vowel or soft consonant, रुँ → य्.</p><p>Then the य् drops: by choice before a vowel (लोपः शाकल्यस्य, 8.3.19), always before a consonant (हलि सर्वेषाम्, 8.3.22).</p>${ex(v => v.fate === 'gone' && !v.o.pron, 7)}<p>For short अ, the ओ rules win where they fit. What is left for this rule is अ before any vowel <b>except</b> short अ.</p><p>The two vowels never merge: not अर्जुनोवाच.</p>`, q: typ('मन्त्रस् + इति', ['मन्त्र इति', 'मन्त्रयिति'], 'अ before, इ after: य्, then nothing.') },
    { h: 'र् shows itself', b: `<p>After any other vowel (इ उ ए ओ…), none of those rules fit. Before a vowel or soft consonant, र् just stays.</p>${ex(v => v.fate === 'r' && v.end === 'स्', 5)}<p>A true र् does this even after अ:</p>${ex(v => v.fate === 'r' && v.end === 'र्', 4)}`, q: typ('अग्निस् + इन्द्रः', 'अग्निरिन्द्रः', 'इ comes before it, so 8.3.17 has nothing to say.') },
    { h: 'र् meets र्', b: `<p><b>रो रि</b> (8.3.14): र् before र् drops. <b>ढ्रलोपे पूर्वस्य दीर्घोऽणः</b> (6.3.111): and the अ, इ or उ in front grows long, as if to fill the gap.</p>${ex(v => v.fate === 'long', 6)}<p>But रामस् + राजमणिः → रामो राजमणिः. After short अ, हशि च turns रुँ into उ first; it cannot see रो रि, which sits in the त्रिपादी. That is why it is मनोरथः.</p>`, q: typ('इन्दुस् + रमते', 'इन्दू रमते', 'र् drops, उ → ऊ.') },
    { h: 'Hard sounds: ः', b: `<p><b>खरवसानयोर्विसर्जनीयः</b> (8.3.15): before a hard sound, or at a pause, र् → ः.</p><p><b>विसर्जनीयस्य सः</b> (8.3.34): before a hard sound, ः → स्. Then the neighbour pulls it: श् before च छ, ष् before ट ठ.</p>${ex(v => v.fate === 'sib', 7)}<p>So स् really goes all the way round: स् → र् → ः → स्.</p>`, q: typ('मनस् + चञ्चलम्', 'मनश्चञ्चलम्', 'ः → स् → श् before च.') },
    { h: 'Hard sounds where ः stays', b: `<p><b>कुप्वोः ≍क≍पौ च</b> (8.3.37): before क ख प फ, ः stays, or becomes a light puff written ≍ (जिह्वामूलीय before क ख, उपध्मानीय before प फ).</p><p><b>शर्परे विसर्जनीयः</b> (8.3.35): before a hard sound that has श ष स right behind it (क्ष, त्स, प्स), ः stays.</p>${ex(v => v.fate === 'stay' && v.b, 6)}<p><b>वा शरि</b> (8.3.36): before श ष स you may choose.</p>${ex(v => v.fate === 'either', 3)}`, q: mc('अक्षयस् + क्षोभणः →', ['अक्षयः क्षोभणः', 'अक्षयस्क्षोभणः', 'अक्षयो क्षोभणः'], 'क् has ष् right behind it: ः stays.') },
    { h: 'स and एष', b: `<p><b>एतत्तदोः सुलोपोऽकोरनञ्समासे हलि</b> (6.1.132): सः and एषः lose सुँ before <b>any</b> consonant, hard or soft.</p>${ex(v => v.o.pron && v.fate === 'gone', 5)}<p>Before a vowel or a pause they behave like रामः: सोऽत्र, स उवाच, सः.</p><p>Not in a नञ्-compound (असः पठति), nor with the extra क (एषको गच्छति).</p>`, q: typ('एषस् + अत्र', 'एषोऽत्र', 'अ is no consonant, so the सुँ stays and becomes ओऽ.') }
  ] });
  if (typeof module !== 'undefined') module.exports = root.VISARGA;
})(typeof window !== 'undefined' ? window : globalThis);
