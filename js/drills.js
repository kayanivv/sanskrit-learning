/* Drill pools (generated from data) and the sūtra deck. Every item has a stable id. */
(function () {
  const G = window.GR, pools = {};
  const add = (topic, key, q) => { (pools[topic] = pools[topic] || []).push(Object.assign(q, { id: topic + ':d:' + key, topic })); };
  const near = (list, correct, n) => [correct, ...list.filter(x => x !== correct).sort(() => Math.random() - 0.5).slice(0, n)];

  /* sounds */
  const places = G.STHANA.map(s => s.sa);
  G.STHANA.slice(0, 8).forEach(p => p.s.slice(0, 4).forEach(ch => add('varnamala', 'st' + ch,
    mc(`Where is <b class="big">${ch}</b> made?`, near(places, p.sa, 3), `${ch} is ${p.sa} (${p.en}).`))));
  G.VARGA.forEach(row => row.forEach((c, i) => {
    if (i > 3) return;
    const hard = i < 2, big = i === 1 || i === 3;
    add('varnamala', 'cl' + c, mc(`<b class="big">${c}्</b> is…`,
      [`${hard ? 'कर्कश' : 'मृदु'}, ${big ? 'महाप्राण' : 'अल्पप्राण'}`, `${hard ? 'मृदु' : 'कर्कश'}, ${big ? 'महाप्राण' : 'अल्पप्राण'}`, `${hard ? 'कर्कश' : 'मृदु'}, ${big ? 'अल्पप्राण' : 'महाप्राण'}`, `${hard ? 'मृदु' : 'कर्कश'}, ${big ? 'अल्पप्राण' : 'महाप्राण'}`],
      '1st and 2nd are कर्कश; 2nd and 4th are महाप्राण.'));
  }));

  /* प्रत्याहार */
  const sets = [['अक्', 'अ', 'क्'], ['इक्', 'इ', 'क्'], ['उक्', 'उ', 'क्'], ['एङ्', 'ए', 'ङ्'], ['अच्', 'अ', 'च्'], ['इच्', 'इ', 'च्'], ['एच्', 'ए', 'च्'], ['ऐच्', 'ऐ', 'च्'], ['अण्', 'अ', 'ण्'], ['यण्', 'य', 'ण्', 1], ['ञम्', 'ञ', 'म्'], ['यञ्', 'य', 'ञ्'], ['झष्', 'झ', 'ष्'], ['भष्', 'भ', 'ष्'], ['जश्', 'ज', 'श्'], ['बश्', 'ब', 'श्'], ['खय्', 'ख', 'य्'], ['चर्', 'च', 'र्'], ['शर्', 'श', 'र्'], ['शल्', 'श', 'ल्']];
  const built = sets.map(([name, s, it]) => ({ name, m: G.findPratyahara(s, it, 1).join(' ') }));
  built.forEach(x => {
    add('pratyahara', 'm' + x.name, mc(`Which sounds are in <b class="big">${x.name}</b>?`, near(built.map(y => y.m), x.m, 3), `${x.name} = ${x.m}`));
    add('pratyahara', 'n' + x.name, typ(`Name the प्रत्याहार for: <b>${x.m}</b>`, x.name, `First sound + the marker after the last: ${x.name}`));
  });

  /* कारक in sentences */
  const K = ['कर्तृ', 'कर्म', 'करण', 'सम्प्रदान', 'अपादान', 'अधिकरण'];
  [['A farmer cuts grass with a sickle.', 'sickle', 'करण'], ['A farmer cuts grass with a sickle.', 'grass', 'कर्म'], ['Lata gives a pen to her friend.', 'friend', 'सम्प्रदान'], ['Lata gives a pen to her friend.', 'Lata', 'कर्तृ'],
   ['Water drips from the roof.', 'roof', 'अपादान'], ['The cat sleeps on the mat.', 'mat', 'अधिकरण'], ['The child is frightened of the dog.', 'dog', 'अपादान'], ['Ravi walks to the market at dawn.', 'dawn', 'अधिकरण'],
   ['Ravi walks to the market at dawn.', 'market', 'कर्म'], ['Uma longs for mangoes.', 'mangoes', 'सम्प्रदान'], ['A spider is born from an egg.', 'egg', 'अपादान'], ['We see the moon with our eyes.', 'eyes', 'करण'],
   ['We see the moon with our eyes.', 'moon', 'कर्म'], ['The cook boils rice in a pot.', 'pot', 'अधिकरण']].forEach(([s, w, k], i) =>
    add('karaka', i, mc(`${s}<br>What is <b>${w}</b>?`, near(K, k, 3), `${w} is ${k}.`)));

  /* प्रकृति-प्रत्यय */
  [['पठ् + तिप्', 'तिङ्'], ['राम + सुँ', 'सुँप्'], ['कृ + तव्य', 'कृत्'], ['पाण्डु + अण्', 'तद्धित'], ['अज + टाप्', 'स्त्री'], ['ज्ञा + सन्', 'सनादि'], ['श्रु + क्त', 'कृत्'], ['गुरु + त्व', 'तद्धित'], ['देव + ङीप्', 'स्त्री'], ['पठ् + णिच्', 'सनादि'], ['वन्द् + ते', 'तिङ्'], ['नदी + भिस्', 'सुँप्']].forEach(([w, k], i) =>
    add('prakriti', i, mc(`<b>${w}</b>: what class is the suffix?`, near(['सुँप्', 'तिङ्', 'कृत्', 'तद्धित', 'स्त्री', 'सनादि'], k, 3), `It is a ${k} प्रत्यय.`)));

  /* इत् */
  [['सुँ', 'स्', 'उँ'], ['जस्', 'अस्', 'ज्'], ['शस्', 'अस्', 'श्'], ['टा', 'आ', 'ट्'], ['ङे', 'ए', 'ङ्'], ['ङस्', 'अस्', 'ङ्'], ['ङि', 'इ', 'ङ्'], ['तिप्', 'ति', 'प्'], ['सिप्', 'सि', 'प्'], ['क्त', 'त', 'क्'], ['ल्युट्', 'यु', 'ल् and ट्'], ['घञ्', 'अ', 'घ् and ञ्'], ['ण्वुल्', 'वु', 'ण् and ल्'], ['शप्', 'अ', 'श् and प्'], ['ष्वुन्', 'वु', 'ष् and न्'], ['ण्यत्', 'य', 'ण् and त्'], ['डुकृञ्', 'कृ', 'डु and ञ्'], ['अम्', 'अम्', 'nothing']].forEach(([u, r, it]) =>
    add('it', u, typ(`What remains of <b class="big">${u}</b> after लोप of the इत्?`, r, `इत्: ${it}. Remains: ${r}.`)));
  [['जस् (the ज्)', 'चुटू'], ['क्त (the क्)', 'लशक्वतद्धिते'], ['तिप् (the प्)', 'हलन्त्यम्'], ['सुँ (the उँ)', 'उपदेशेऽजनुनासिक इत्'], ['डुकृञ् (the डु)', 'आदिर्ञिटुडवः'], ['ष्वुन् (the ष्)', 'षः प्रत्ययस्य']].forEach(([w, s], i) =>
    add('it', 's' + i, mc(`Which sūtra makes it इत् in <b>${w}</b>?`, near(['चुटू', 'लशक्वतद्धिते', 'हलन्त्यम्', 'उपदेशेऽजनुनासिक इत्', 'आदिर्ञिटुडवः', 'षः प्रत्ययस्य'], s, 3), s)));

  /* सुबन्त: the class's basic words come first */
  const core = ['hari', 'guru', 'pitr', 'rama2', 'mati', 'nadi', 'manas', 'rajan', 'tad'];
  G.STEMS.forEach(st => st.t.forEach((row, v) => row.forEach((form, n) => {
    if (v === 7 && n) return;
    add('subanta', st.id + v + n, Object.assign(typ(`<b class="big">${st.sa}</b> · ${G.VIB[v]} ${G.VAC[n]}वचन`, form.split('/').concat(v === 7 ? form.split('/').map(x => 'हे ' + x) : []), `${st.sa}, ${G.VIB[v]} ${G.VAC[n]}: ${form}`), { common: st.id === 'rama' || st.id === 'phala' ? 0.8 : core.includes(st.id) ? 0.4 : 0 }));
  })));

  /* तिङन्त */
  G.DHATU.forEach(d => Object.keys(G.LAKARA).forEach(l => {
    const t = G.conjugate(d, l);
    if (t) t.forEach((row, p) => row.forEach((form, n) =>
      add('tinganta', d.id + l + p + n, typ(`<b class="big">${d.sa}</b> (${d.en}) · ${G.LAKARA[l]} · ${G.PUR[p]} पुरुष ${G.VAC[n]}वचन`, form.split('/'), `${form}`))));
  }));

  /* तिङ् voice */
  [['बालः पाठं पठति', 'बालेन पाठः पठ्यते'], ['सीता गीतं गायति', 'सीतया गीतं गीयते'], ['गुरुः शिष्यं पश्यति', 'गुरुणा शिष्यः दृश्यते'], ['रमा पत्रं लिखति', 'रमया पत्रं लिख्यते'], ['कविः काव्यं रचयति', 'कविना काव्यं रच्यते'], ['अहं देवं वन्दे', 'मया देवः वन्द्यते']].forEach(([k, m], i) => {
    add('subting', 'm' + i, typ(`Change to कर्मणि: <b>${k}</b>`, m, m));
    add('subting', 'k' + i, typ(`Change to कर्तरि: <b>${m}</b>`, k, k));
  });
  [['शिशुः हसति', 'शिशुना हस्यते'], ['बालः तिष्ठति', 'बालेन स्थीयते']].forEach(([k, b], i) => add('subting', 'b' + i, typ(`Put in भावे: <b>${k}</b>`, b, b)));

  /* कृदन्त */
  G.KRT.forEach(r => G.KRT_COLS.forEach((c, i) => add('krdanta', r[0] + i, typ(`<b class="big">${r[0]}</b> + ${c}`, r[i + 1].split('/'), `${r[0]} + ${c} = ${r[i + 1]}`))));

  /* कृद्वृत्ति for कर्म and भाव */
  [['गन्तव्यः ग्रामः', '___ इति गन्तव्यः', 'गम्यते'], ['दृश्याः देशाः', '___ इति दृश्याः', 'दृश्यन्ते'], ['वन्दनीयौ रामलक्ष्मणौ', '___ इति वन्दनीयौ', 'वन्द्येते'], ['चलनीयम् (भाव)', '___ इति चलनीयम्', 'चल्यते'], ['रम्यम् (भाव)', '___ इति रम्यम्', 'रम्यते']].forEach(([w, gap, a], i) =>
    add('krdanta', 'vr' + i, typ(`कृद्वृत्ति for <b>${w}</b>: ${gap}`, a, gap.replace('___', a))));

  /* कृत् cases */
  [['छात्रः पाठ__ पठितवान् (पाठ)', 'पाठं'], ['__ गमनम् (बाल, the goer)', 'बालस्य'], ['__ पत्रं लिखितम् (रमा)', 'रमया'], ['__ कर्ता (घट)', 'घटस्य'], ['जलं __ गच्छति (पा + तुमुन्)', 'पातुं'], ['__ कर्तव्यम् (अस्मद्, either form)', ['मया', 'मम']], ['ओदनं __ बालः (खाद् + शतृ, प्रथमा)', 'खादन्'], ['__ स्तुतिः (देव, object)', 'देवस्य']].forEach(([q, a], i) =>
    add('subkrt', i, typ(q, a, [].concat(a).join(' or '))));

  /* कारक-भिन्न */
  [['ग्राम__ अभितः (ग्राम)', 'ग्रामम्'], ['गणेश__ नमः', 'गणेशाय'], ['पुत्र__ सह आगतः (पुत्र)', 'पुत्रेण'], ['धर्म__ ऋते न सुखम्', 'धर्मात्'], ['प्रजा__ स्वस्ति (प्रजा, plural)', 'प्रजाभ्यः'], ['मोक्ष__ यतते (मोक्ष, purpose)', 'मोक्षाय'], ['मास__ अधीते (मास, without a break)', 'मासम्'], ['__ सूर्ये… : सूर्य__ उदिते खगाः कूजन्ति', ['सूर्ये']], ['कवि__ कालिदासः श्रेष्ठः (plural, षष्ठी)', 'कवीनाम्'], ['गुरु__ अन्यः कः (गुरु)', 'गुरोः'], ['हे __ ! (हरि)', 'हरे'], ['नेत्र__ काणः (singular तृतीया of नेत्र)', 'नेत्रेण']].forEach(([q, a], i) =>
    add('bhinna', i, typ(q.replace('__ सूर्ये… : ', ''), a, [].concat(a)[0])));

  /* सन्धि */
  [['इति', 'अपि'], ['मधु', 'अरिः'], ['पितृ', 'आज्ञा'], ['यदि', 'अपि'], ['अनु', 'एषणम्'], ['शे', 'अनम्', false], ['पो', 'इत्रम्', false], ['गै', 'अकः', false], ['भौ', 'उकः', false], ['देव', 'इन्द्रः'], ['पर', 'उपकारः'], ['राजा', 'ऋषिः'], ['गङ्गा', 'उदकम्'], ['सदा', 'एव'], ['मत', 'ऐक्यम्'], ['जल', 'ओघः'], ['हिम', 'आलयः'], ['मुनि', 'इन्द्रः'], ['साधु', 'उक्तम्'], ['रत्न', 'आकरः'], ['वने', 'अपि'], ['विष्णो', 'अत्र'], ['नदी', 'ईशः'], ['सु', 'अल्पम्']].forEach(([a, b, pada], i) => {
    const r = G.sandhi(a, b, pada);
    add('sandhi', 'j' + i, typ(`Join: <b class="big">${a} + ${b}</b>`, r.result.includes('ऽ') ? [r.result, r.result.replace('ऽ', '')] : r.result, `${r.sutra} (${r.num}): ${r.result}`));
    add('sandhi', 's' + i, mc(`Which sūtra gives <b>${a} + ${b} → ${r.result}</b>?`, near(['इको यणचि', 'एचोऽयवायावः', 'आद्गुणः', 'वृद्धिरेचि', 'अकः सवर्णे दीर्घः', 'एङः पदान्तादति'], r.sutra, 3), `${r.sutra} ${r.num}`));
  });

  /* उत्सर्ग */
  [['मुनि + ईशः', 'अकः सवर्णे दीर्घः', 'इको यणचि'], ['ते + अपि', 'एङः पदान्तादति', 'एचोऽयवायावः'], ['महा + ओषधिः', 'वृद्धिरेचि', 'आद्गुणः'], ['भानु + उदयः', 'अकः सवर्णे दीर्घः', 'इको यणचि']].forEach(([w, win, lose], i) =>
    add('utsarga', i, mc(`<b>${w}</b>: two rules could fit. Which wins?`, [win, lose], `${win} is the अपवाद of ${lose}.`)));

  /* तद्धित */
  [['पाण्डु + अण् (son)', 'पाण्डवः'], ['वसुदेव + अण् (son)', 'वासुदेवः'], ['सुमित्रा + इञ् (son)', 'सौमित्रिः'], ['राधा + ढक् (son)', 'राधेयः'], ['बुद्धि + मतुप् (प्रथमा)', 'बुद्धिमान्'], ['धन + मतुप् (प्रथमा)', 'धनवान्'], ['तपस् + विनि (प्रथमा)', 'तपस्वी'], ['बल + इनि (प्रथमा)', 'बली'], ['गुरु + त्व (प्रथमा)', 'गुरुत्वम्'], ['सुन्दर + तल् (प्रथमा)', 'सुन्दरता'], ['लघु + तमप् (stem)', 'लघुतम'], ['सर्व + दा', 'सर्वदा'], ['तद् + त्रल्', 'तत्र'], ['मृद् + मयट् (stem)', 'मृण्मय'], ['पञ्चन् → “fifth” (stem)', 'पञ्चम'], ['त्रि → “third” (stem)', 'तृतीय']].forEach(([q, a], i) =>
    add('taddhita', i, typ(q, a, a)));

  /* sūtra deck: [sūtra, number, meaning, topic] */
  const S = [
    ['स्वतन्त्रः कर्ता', '1.4.54', 'the independent one is the doer', 'karaka'], ['कर्तुरीप्सिततमं कर्म', '1.4.49', 'what the doer most wants to reach is the object', 'karaka'], ['साधकतमं करणम्', '1.4.42', 'the most effective means is the instrument', 'karaka'],
    ['आधारोऽधिकरणम्', '1.4.45', 'the support is the location', 'karaka'], ['कर्मणा यमभिप्रैति स सम्प्रदानम्', '1.4.32', 'the one intended to receive the object', 'karaka'],
    ['अर्थवदधातुरप्रत्ययः प्रातिपदिकम्', '1.2.45', 'meaningful, not a root or suffix: a nominal stem', 'prakriti'], ['भूवादयो धातवः', '1.3.1', 'the items listed from भू are roots', 'prakriti'], ['सुप्तिङन्तं पदम्', '1.4.14', 'what ends in सुँप् or तिङ् is a word', 'prakriti'],
    ['उपदेशेऽजनुनासिक इत्', '1.3.2', 'a nasal vowel in the taught form is a tag', 'it'], ['हलन्त्यम्', '1.3.3', 'a final consonant is a tag', 'it'], ['न विभक्तौ तुस्माः', '1.3.4', 'final त-row, स्, म् of case and verb endings are not tags', 'it'], ['आदिर्ञिटुडवः', '1.3.5', 'initial ञि टु डु of a root are tags', 'it'], ['षः प्रत्ययस्य', '1.3.6', 'initial ष् of a suffix is a tag', 'it'], ['चुटू', '1.3.7', 'initial palatal or retroflex of a suffix is a tag', 'it'], ['लशक्वतद्धिते', '1.3.8', 'initial ल् श् or क-row of a non-तद्धित suffix is a tag', 'it'], ['तस्य लोपः', '1.3.9', 'the tag is deleted', 'it'],
    ['अनभिहिते', '2.3.1', 'case endings for a role only if not already expressed', 'subting'], ['कर्मणि द्वितीया', '2.3.2', 'unexpressed object takes the 2nd case', 'subting'], ['कर्तृकरणयोस्तृतीया', '2.3.18', 'unexpressed doer and instrument take the 3rd case', 'subting'], ['चतुर्थी सम्प्रदाने', '2.3.13', 'recipient takes the 4th case', 'subting'], ['अपादाने पञ्चमी', '2.3.28', 'point of separation takes the 5th case', 'subting'], ['सप्तम्यधिकरणे च', '2.3.36', 'location takes the 7th case', 'subting'],
    ['कर्तृकर्मणोः कृति', '2.3.65', 'doer and object of a कृत् word take the 6th case', 'subkrt'], ['कृत्यानां कर्तरि वा', '2.3.71', 'with कृत्य words the doer may take the 6th case', 'subkrt'],
    ['षष्ठी शेषे', '2.3.50', 'all other relations take the 6th case', 'bhinna'], ['सहयुक्तेऽप्रधाने', '2.3.19', 'the companion with सह takes the 3rd case', 'bhinna'], ['अपवर्गे तृतीया', '2.3.6', '3rd case for time or distance with success', 'bhinna'], ['कालाध्वनोरत्यन्तसंयोगे', '2.3.5', '2nd case for unbroken time or distance', 'bhinna'], ['यस्य च भावेन भावलक्षणम्', '2.3.37', '7th case when one action marks the time of another', 'bhinna'], ['यतश्च निर्धारणम्', '2.3.41', '6th or 7th case for the group one is picked from', 'bhinna'],
    ['क्ङिति च', '1.1.5', 'no guṇa or vṛddhi before कित् गित् ङित्', 'krdanta'], ['सार्वधातुकार्धधातुकयोः', '7.3.84', 'guṇa of a final इक् before these suffixes', 'krdanta'], ['युवोरनाकौ', '7.1.1', 'यु becomes अन and वु becomes अक', 'krdanta'],
    ['वृद्धिरादैच्', '1.1.1', 'आ ऐ औ are called वृद्धि', 'sandhi'], ['अदेङ् गुणः', '1.1.2', 'अ ए ओ are called गुण', 'sandhi'], ['तुल्यास्यप्रयत्नं सवर्णम्', '1.1.9', 'same place and inner effort make sounds similar', 'sandhi'], ['स्थानेऽन्तरतमः', '1.1.50', 'choose the closest substitute', 'sandhi'], ['उरण् रपरः', '1.1.51', 'an अ-type substitute for ऋ brings र्', 'sandhi'], ['तपरस्तत्कालस्य', '1.1.70', 'a vowel with त् means only that length', 'sandhi'], ['यथासंख्यमनुदेशः समानाम्', '1.3.10', 'equal lists match in order', 'sandhi'],
    ['इको यणचि', '6.1.77', 'इक् becomes यण् before a vowel', 'sandhi'], ['एचोऽयवायावः', '6.1.78', 'एच् becomes अय् अव् आय् आव् before a vowel', 'sandhi'], ['एकः पूर्वपरयोः', '6.1.84', 'heading: one substitute for both sounds', 'sandhi'], ['आद्गुणः', '6.1.87', 'अ + vowel gives गुण', 'sandhi'], ['वृद्धिरेचि', '6.1.88', 'अ + एच् gives वृद्धि', 'sandhi'], ['अकः सवर्णे दीर्घः', '6.1.101', 'similar vowels give one long vowel', 'sandhi'], ['एङः पदान्तादति', '6.1.109', 'word-final ए/ओ absorbs a following अ', 'sandhi'],
    ['यस्येति च', '6.4.148', 'final अ/इ drops before ई or a तद्धित', 'taddhita'], ['ओर्गुणः', '6.4.146', 'final उ takes गुण before a तद्धित', 'taddhita'], ['तद्धितेष्वचामादेः', '7.2.117', 'वृद्धि of the first vowel before ञित् णित् तद्धित', 'taddhita']
  ];
  S.push(['स्तोः श्चुना श्चुः', '8.4.40', 'स् and the त-row move to the palate beside श् or the च-row', 'hal'], ['ष्टुना ष्टुः', '8.4.41', 'स् and the त-row move to the roof beside ष् or the ट-row', 'hal'], ['झलां जशोऽन्ते', '8.2.39', 'a word-final stop becomes the 3rd of its row', 'hal'], ['झलां जश् झशि', '8.4.53', 'a stop becomes the 3rd of its row before a 3rd or 4th letter', 'hal'], ['खरि च', '8.4.55', 'a stop becomes the 1st of its row before a hard sound', 'hal'], ['वाऽवसाने', '8.4.56', 'at a pause, hardening is optional', 'hal'], ['चोः कुः', '8.2.30', 'the च-row becomes the क-row before झल् or at word end', 'hal'], ['यरोऽनुनासिकेऽनुनासिको वा', '8.4.45', 'a word-final consonant may turn nasal before a nasal', 'hal'], ['नश्चापदान्तस्य झलि', '8.3.24', 'न् or म् inside a word becomes अनुस्वार before झल्', 'hal'], ['अनुस्वारस्य ययि परसवर्णः', '8.4.58', 'अनुस्वार becomes the nasal of the next consonant’s row', 'hal'], ['तोर्लि', '8.4.60', 'the त-row becomes ल् before ल्', 'hal'], ['झयो होऽन्यतरस्याम्', '8.4.62', 'ह् after a stop may become the 4th of that row', 'hal'], ['शश्छोऽटि', '8.4.63', 'श् after a stop may become छ्', 'hal'], ['रषाभ्यां नो णः समानपदे', '8.4.1', 'न् right after र् or ष् becomes ण्', 'hal'], ['छे च', '6.1.73', 'a short vowel gets तुक् before छ्', 'hal'], ['इदितो नुम् धातोः', '7.1.58', 'a root with the tag इ gets नुम्', 'hal'], ['ङमो ह्रस्वादचि ङमुण्नित्यम्', '8.3.32', 'final ङ् ण् न् after a short vowel doubles before a vowel', 'hal'], ['लोपः शाकल्यस्य', '8.3.19', 'final य् or व् after अ / आ may drop', 'hal'],
    ['पूर्वत्रासिद्धम्', '8.2.1', 'the त्रिपादी, and each later rule in it, is invisible to what comes before', 'asiddha'], ['असिद्धवदत्राभात्', '6.4.22', 'the rules from here to the end of the quarter are invisible to each other', 'asiddha'], ['षत्वतुकोरसिद्धः', '6.1.86', 'a vowel merger is invisible to the ष्-rule and तुक्', 'asiddha'], ['शा हौ', '6.4.35', 'शास् becomes शा before हि', 'asiddha'], ['हुझल्भ्यो हेर्धिः', '6.4.101', 'हि becomes धि after हु or a झल् sound', 'asiddha']);
  S.push(['ससजुषो रुः', '8.2.66', 'a word-final स् becomes रुँ', 'visarga'], ['खरवसानयोर्विसर्जनीयः', '8.3.15', 'a word-final र् becomes ः before a hard sound or a pause', 'visarga'], ['अतो रोरप्लुतादप्लुते', '6.1.113', 'रुँ between two short अs becomes उ', 'visarga'], ['हशि च', '6.1.114', 'रुँ between a short अ and a soft consonant becomes उ', 'visarga'], ['भोभगोअघोअपूर्वस्य योऽशि', '8.3.17', 'रुँ after अ or आ becomes य् before a vowel or soft consonant', 'visarga'], ['हलि सर्वेषाम्', '8.3.22', 'final य् after अ or आ always drops before a consonant', 'visarga'], ['रो रि', '8.3.14', 'र् drops before र्', 'visarga'], ['ढ्रलोपे पूर्वस्य दीर्घोऽणः', '6.3.111', 'अ, इ or उ grows long when the ढ् or र् after it has dropped', 'visarga'], ['विसर्जनीयस्य सः', '8.3.34', 'ः becomes स् before a hard sound', 'visarga'], ['शर्परे विसर्जनीयः', '8.3.35', 'ः stays before a hard sound that is followed by श ष स', 'visarga'], ['वा शरि', '8.3.36', 'ः may stay before श ष स', 'visarga'], ['कुप्वोः ≍क≍पौ च', '8.3.37', 'before क ख प फ, ः stays or becomes ≍', 'visarga'], ['एतत्तदोः सुलोपोऽकोरनञ्समासे हलि', '6.1.132', 'सः and एषः lose सुँ before a consonant', 'visarga']);
  VIS.forEach(v => { const id = v.a + v.b, F = VISARGA.FATES;
    add('visarga', 'j' + id, typ(`Join: <b>${v.a} ${v.b ? '+ ' + v.b : '(then a pause)'}</b><br><small>${v.en}</small>`, v.out, VISARGA.why(v)));
    if (v.b) add('visarga', 'f' + id, mc(`<b>${v.a} + ${v.b}</b><br>What happens to the final ${v.end}?`, near(Object.keys(F).filter(f => !(v.fate === 'either' && 'stay sib'.includes(f))).map(f => F[f]), F[v.fate], 3), `${v.out.join(' / ')}. ${VISARGA.why(v)}`)); });
  { const { SAM, FAMILY, LEAD, KIND, NIC, CAUSE, SAN, TWO, IT, ITN } = SAMASA, kinds = Object.values(KIND).map(k => k[1]);
    SAM.forEach(x => {
      add('samasa', 'j' + x.w, typ(`Make one word: <b>${x.v}</b><br><small>${x.en} · ${x.kind}</small>`, x.w, `${x.v} → ${x.w}.`));
      add('samasa', 'k' + x.w, mc(`<b>${x.w}</b> = ${x.v}<br>Which kind?`, near(kinds, x.kind, 3), `${x.en}. ${x.kind}.`));
      if (!['dg', 'ku'].includes(x.k)) add('samasa', 'l' + x.w, mc(`<b>${x.w}</b> = ${x.v}<br>Whose meaning leads?`, [LEAD[x.fam], ...LEAD.filter((_, i) => i !== x.fam)], `${FAMILY[x.fam]}: ${x.en}.`));
    });
    NIC.forEach(x => { add('sanadi', 'n' + x.r, typ(`<b>${x.a}</b> (${x.en}) → “${x.cen}”`, x.c, `${x.r} + णिच् → ${x.c}: ${SAMASA.HOW[x.how][0]}.`)); add('sanadi', 'm' + x.r, mc(`<b>${x.c}</b> means…`, near(NIC.flatMap(y => [y.en, y.cen]), x.cen, 3), `${x.a} ${x.en}; ${x.c} ${x.cen}.`)); });
    CAUSE.forEach((x, i) => add('sanadi', 'c' + i, typ(`<b>${x.a}</b><br>Say it with someone behind it: “${x.en}”<br><small>${x.c.split(' ')[0]} … ${x.c.split(' ').pop()}</small>`, x.c, `${x.why}, so the old doer takes ${x.o === 2 ? 'द्वितीया' : 'तृतीया'}. ${x.c}`)));
    SAN.forEach(x => { add('sanadi', 's' + x.r, mc(`<b>${x.f}</b> means “wants…”`, near(SAN.map(y => y.en), x.en, 3), `${x.r} + सन् → ${x.f}.`)); add('sanadi', 'w' + x.r, mc(`Which word is “${x.nen}”?`, near(SAN.map(y => y.nn), x.nn, 3), `${x.nn}, from ${x.f}.`)); });
    TWO.forEach((x, i) => add('sanadi', 't' + i, mc(`<b>${x.t}</b><br>${x.en}<br>Which word is the extra (अकथित) कर्म?`, [x.extra, x.main], `It could have been ${x.other}. Left unsaid, it becomes a कर्म.`)));
    IT.forEach(x => { add('sanadi', 'i' + x.r, typ(`<b>${x.r}</b> + तुमुन्: “to ${x.en}”`, x.f, `${x.f.join(' / ')}: ${x.r} is ${ITN[x.t]}.`)); add('sanadi', 'e' + x.r, mc(`<b>${x.r}</b> → ${x.f.join(' / ')}. This root is…`, [ITN[x.t], ...Object.values(ITN).filter(y => y !== ITN[x.t])], `सेट् takes इ, अनिट् refuses it, वेट् may choose.`)); });
    S.push(['समर्थः पदविधिः', '2.1.1', 'word-joining rules need meanings that belong together', 'samasa'], ['सुपो धातुप्रातिपदिकयोः', '2.4.71', 'case endings inside a compound or root drop', 'samasa'], ['प्रथमानिर्दिष्टं समास उपसर्जनम्', '1.2.43', 'in a compound rule, the member named in प्रथमा is the उपसर्जन', 'samasa'], ['उपसर्जनं पूर्वम्', '2.2.30', 'the उपसर्जन stands first', 'samasa'],
      ['द्वितीया श्रितातीतपतितगतात्यस्तप्राप्तापन्नैः', '2.1.24', 'a 2nd-case word compounds with श्रित, गत and others', 'samasa'], ['कर्तृकरणे कृता बहुलम्', '2.1.32', 'a doer or tool in the 3rd case compounds with a कृत् word', 'samasa'], ['चतुर्थी तदर्थार्थबलिहितसुखरक्षितैः', '2.1.36', 'a 4th-case word compounds with its product, अर्थ, बलि, हित, सुख, रक्षित', 'samasa'], ['पञ्चमी भयेन', '2.1.37', 'a 5th-case word compounds with fear', 'samasa'], ['षष्ठी', '2.2.8', 'a 6th-case word compounds with its partner', 'samasa'], ['सप्तमी शौण्डैः', '2.1.40', 'a 7th-case word compounds with शौण्ड and its group', 'samasa'], ['न निर्धारणे', '2.2.10', 'no 6th-case compound when picking one out of a group', 'samasa'],
      ['तत्पुरुषः समानाधिकरणः कर्मधारयः', '1.2.42', 'a तत्पुरुष whose members share one reference is a कर्मधारय', 'samasa'], ['विशेषणं विशेष्येण बहुलम्', '2.1.57', 'a qualifier compounds with what it qualifies', 'samasa'], ['उपमानानि सामान्यवचनैः', '2.1.55', 'the picture compounds with the stated shared quality', 'samasa'], ['संख्यापूर्वो द्विगुः', '2.1.52', 'with a number first it is called द्विगु', 'samasa'], ['नञ्', '2.2.6', 'न compounds with a noun', 'samasa'], ['तस्मान्नुडचि', '6.3.74', 'after the न of negation has lost its न्, a vowel gets नुट् in front', 'samasa'], ['कुगतिप्रादयः', '2.2.18', 'कु, गति words and प्र etc. always compound', 'samasa'], ['उपपदमतिङ्', '2.2.19', 'an उपपद always compounds, but not with a तिङन्त', 'samasa'],
      ['अनेकमन्यपदार्थे', '2.2.24', 'several words compound to describe another thing', 'samasa'], ['चार्थे द्वन्द्वः', '2.2.29', 'words in the sense of “and” compound', 'samasa'], ['द्वन्द्वे घि', '2.2.32', 'in a द्वन्द्व, a word in short इ or उ goes first', 'samasa'], ['अल्पाच्तरम्', '2.2.34', 'in a द्वन्द्व, the word with fewer vowels goes first', 'samasa'], ['अव्ययीभावश्च', '2.4.18', 'an अव्ययीभाव is neuter', 'samasa'], ['राजाहस्सखिभ्यष्टच्', '5.4.91', 'राजन्, अहन्, सखि ending a तत्पुरुष get टच्', 'samasa'],
      ['हेतुमति च', '3.1.26', 'णिच् when someone causes the action', 'sanadi'], ['सनाद्यन्ता धातवः', '3.1.32', 'what ends in सन् and its group is a root', 'sanadi'], ['धातोः कर्मणः समानकर्तृकादिच्छायां वा', '3.1.7', 'सन् when one wishes to do the action oneself', 'sanadi'], ['तत्प्रयोजको हेतुश्च', '1.4.55', 'the one who prompts the doer is a doer too, and a हेतु', 'sanadi'], ['गतिबुद्धिप्रत्यवसानार्थशब्दकर्माकर्मकाणामणि कर्ता स णौ', '1.4.52', 'with going, knowing, eating and such, the old doer becomes the object', 'sanadi'], ['अकथितं च', '1.4.51', 'a participant not otherwise named is an object too', 'sanadi'], ['अत उपधायाः', '7.2.116', 'an अ second from the end grows before a ञ्- or ण्-tag', 'sanadi'], ['सन्यङोः', '6.1.9', 'the root doubles before सन् and यङ्', 'sanadi'], ['आर्धधातुकस्येड् वलादेः', '7.2.35', 'an आर्धधातुक suffix in वल् gets इट्', 'sanadi'], ['एकाच उपदेशेऽनुदात्तात्', '7.2.10', 'listed one-vowel roots without the accent get no इट्', 'sanadi']); }
  const nm = n => (S.find(x => x[1] === n) || [])[0], nm2 = n => nm(n) || 'अट्कुप्वाङ्नुम्व्यवायेऽपि';
  HAL.forEach(h => {
    add('hal', 'j' + h.a + h.b, typ(`Join: <b>${h.a} + ${h.b}</b>${h.opt ? ' (make the optional change)' : ''}`, h.out, `${h.x} → ${h.to}${nm(h.n) ? ', ' + nm(h.n) : ''} (${h.n}).`));
    if (nm(h.n)) add('hal', 'r' + h.a + h.b, mc(`<b>${h.a} + ${h.b} → ${h.out}</b><br>Which sūtra changed ${h.x} into ${h.to}?`, near([...new Set(HAL.map(y => y.n))].filter(y => !(['8.2.39', '8.4.53'].includes(y) && ['8.2.39', '8.4.53'].includes(h.n))).map(nm).filter(Boolean), nm(h.n), 2), `${nm(h.n)} (${h.n})`));
  });
  DUELS.forEach(([f, a, b, r]) => add('asiddha', 'w' + f, mc(`<b>${f}</b><br>${nm2(a)} (${a}) and ${nm2(b)} (${b}) both fit. Which acts first?`, [a, b], `${b} comes later, so it is असिद्ध to ${a}. Result: ${r}`)));
  ['6.1.77', '7.3.84', '8.1.4', '6.1.101', '3.1.68', '8.2.66', '8.3.15', '8.4.55', '8.2.39', '8.3.59'].forEach(n => add('asiddha', 'z' + n, mc(`Where does <b>${n}</b> live?`, tripadi(n) ? ['त्रिपादी', 'सपादसप्ताध्यायी'] : ['सपादसप्ताध्यायी', 'त्रिपादी'], '8.2 to 8.4 is the त्रिपादी; everything before is the सपादसप्ताध्यायी.')));
  S.forEach(([s, n, m, t], i) => {
    add(t, 'mean' + n, mc(`What does <b class="big">${s}</b> say?`, near(S.map(x => x[2]), m, 3), `${s} (${n}): ${m}`));
    add(t, 'name' + n, mc(`Which sūtra says: <em>${m}</em>?`, near(S.map(x => x[0]), s, 3), `${s} (${n})`));
  });
  window.SUTRAS = S;
  window.POOLS = pools;
})();
