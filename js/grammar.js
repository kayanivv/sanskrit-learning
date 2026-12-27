/* Grammar data and small engines used by lessons, drills and animations. */
(function (root) {
  /* ---------- माहेश्वर सूत्र and प्रत्याहार ---------- */
  const MS = [
    ['अ इ उ', 'ण्'], ['ऋ ऌ', 'क्'], ['ए ओ', 'ङ्'], ['ऐ औ', 'च्'], ['ह य व र', 'ट्'], ['ल', 'ण्'], ['ञ म ङ ण न', 'म्'],
    ['झ भ', 'ञ्'], ['घ ढ ध', 'ष्'], ['ज ब ग ड द', 'श्'], ['ख फ छ ठ थ च ट त', 'व्'], ['क प', 'य्'], ['श ष स', 'र्'], ['ह', 'ल्']
  ].map(([l, it]) => ({ letters: l.split(' '), it }));

  /* members from sutra s, letter i, up to the marker of sutra e */
  function pratyaharaAt(s, i, e) {
    const out = [];
    for (let k = s; k <= e; k++) MS[k].letters.slice(k === s ? i : 0).forEach(c => { if (!out.includes(c)) out.push(c); });
    return out;
  }
  function findPratyahara(start, it, nth) {
    for (let s = 0; s < MS.length; s++) {
      const i = MS[s].letters.indexOf(start);
      if (i < 0) continue;
      let seen = 0;
      for (let e = s; e < MS.length; e++) if (MS[e].it === it && ++seen === (nth || 1)) return pratyaharaAt(s, i, e);
    }
    return null;
  }

  /* ---------- sounds ---------- */
  const VARGA = [['क', 'ख', 'ग', 'घ', 'ङ'], ['च', 'छ', 'ज', 'झ', 'ञ'], ['ट', 'ठ', 'ड', 'ढ', 'ण'], ['त', 'थ', 'द', 'ध', 'न'], ['प', 'फ', 'ब', 'भ', 'म']];
  const STHANA = [
    { id: 'kantha', sa: 'कण्ठ', en: 'throat', s: ['अ', 'क', 'ख', 'ग', 'घ', 'ङ', 'ह', 'ः'] },
    { id: 'talu', sa: 'तालु', en: 'palate', s: ['इ', 'च', 'छ', 'ज', 'झ', 'ञ', 'य', 'श'] },
    { id: 'murdha', sa: 'मूर्धा', en: 'roof of the mouth', s: ['ऋ', 'ट', 'ठ', 'ड', 'ढ', 'ण', 'र', 'ष'] },
    { id: 'danta', sa: 'दन्त', en: 'teeth', s: ['ऌ', 'त', 'थ', 'द', 'ध', 'न', 'ल', 'स'] },
    { id: 'oshtha', sa: 'ओष्ठ', en: 'lips', s: ['उ', 'प', 'फ', 'ब', 'भ', 'म'] },
    { id: 'kanthatalu', sa: 'कण्ठ-तालु', en: 'throat and palate', s: ['ए', 'ऐ'] },
    { id: 'kanthoshtha', sa: 'कण्ठ-ओष्ठ', en: 'throat and lips', s: ['ओ', 'औ'] },
    { id: 'dantoshtha', sa: 'दन्त-ओष्ठ', en: 'teeth and lips', s: ['व'] },
    { id: 'nasika', sa: 'नासिका', en: 'nose', s: ['ं'] }
  ];

  /* ---------- अच् सन्धि engine ---------- */
  const MATRA = { 'आ': 'ा', 'इ': 'ि', 'ई': 'ी', 'उ': 'ु', 'ऊ': 'ू', 'ऋ': 'ृ', 'ॠ': 'ॄ', 'ऌ': 'ॢ', 'ए': 'े', 'ऐ': 'ै', 'ओ': 'ो', 'औ': 'ौ' };
  const FROM_MATRA = Object.fromEntries(Object.entries(MATRA).map(([k, v]) => [v, k]));
  const IND = ['अ', ...Object.keys(MATRA)];
  const isCons = c => c >= 'क' && c <= 'ह';
  const short = v => ({ 'आ': 'अ', 'ई': 'इ', 'ऊ': 'उ', 'ॠ': 'ऋ' }[v] || v);

  function splitEnd(w) {
    const c = w[w.length - 1];
    if (FROM_MATRA[c]) return { stem: w.slice(0, -1) + '्', v: FROM_MATRA[c] };
    if (isCons(c)) return { stem: w + '्', v: 'अ' };
    if (IND.includes(c)) return { stem: w.slice(0, -1), v: c };
    return null;
  }
  function attach(stem, sound) { // sound begins with a vowel or is consonant text
    if (!stem.endsWith('्')) return stem + sound;
    const c = sound[0];
    if (c === 'अ') return stem.slice(0, -1) + sound.slice(1);
    if (MATRA[c]) return stem.slice(0, -1) + MATRA[c] + sound.slice(1);
    return stem + sound;
  }
  /* pada: is word 1 a finished पद (matters for एङः पदान्तादति) */
  function sandhi(a, b, pada) {
    const A = splitEnd(a), v2 = b[0];
    if (!A || !IND.includes(v2)) return null;
    const v1 = A.v, rest = b.slice(1), s1 = short(v1), s2 = short(v2);
    const r = (sutra, num, result, sub, both) => ({ stem: A.stem, v1, v2, rest, sutra, num, result, sub, both });
    if ((v1 === 'ए' || v1 === 'ओ') && v2 === 'अ' && pada !== false)
      return r('एङः पदान्तादति', '6.1.109', attach(A.stem, v1) + 'ऽ' + rest, v1 + 'ऽ', true);
    if (s1 === s2 && ['अ', 'इ', 'उ', 'ऋ'].includes(s1)) {
      const long = { 'अ': 'आ', 'इ': 'ई', 'उ': 'ऊ', 'ऋ': 'ॠ' }[s1];
      return r('अकः सवर्णे दीर्घः', '6.1.101', attach(A.stem, long) + rest, long, true);
    }
    if (s1 === 'अ') {
      if ('एऐओऔ'.includes(v2)) {
        const x = 'एऐ'.includes(v2) ? 'ऐ' : 'औ';
        return r('वृद्धिरेचि', '6.1.88', attach(A.stem, x) + rest, x, true);
      }
      const g = { 'इ': 'ए', 'उ': 'ओ', 'ऋ': 'अर्', 'ऌ': 'अल्' }[s2];
      let result = attach(A.stem, g[0]);
      if (g.length > 1) { // र् then joins the next consonant
        const tail = g.slice(1) + rest;
        result += tail;
      } else result += rest;
      return r('आद्गुणः', '6.1.87', result, g, true);
    }
    const yan = { 'इ': 'य्', 'उ': 'व्', 'ऋ': 'र्', 'ऌ': 'ल्' }[s1];
    if (yan) return r('इको यणचि', '6.1.77', A.stem + attach(yan, v2) + rest, yan, false);
    const ay = { 'ए': 'अय्', 'ओ': 'अव्', 'ऐ': 'आय्', 'औ': 'आव्' }[v1];
    return r('एचोऽयवायावः', '6.1.78', attach(attach(A.stem, ay), v2) + rest, ay, false);
  }

  /* ---------- सुबन्त tables ---------- */
  const VIB = ['प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'सम्बोधन'];
  const VAC = ['एक', 'द्वि', 'बहु'];
  const T = s => s.split('|').map(r => r.trim().split(/\s+/));
  const STEMS = [
    { id: 'rama', sa: 'राम', type: 'अकारान्त पुंलिङ्ग', t: T('रामः रामौ रामाः|रामम् रामौ रामान्|रामेण रामाभ्याम् रामैः|रामाय रामाभ्याम् रामेभ्यः|रामात् रामाभ्याम् रामेभ्यः|रामस्य रामयोः रामाणाम्|रामे रामयोः रामेषु|राम रामौ रामाः') },
    { id: 'hari', sa: 'हरि', type: 'इकारान्त पुंलिङ्ग', t: T('हरिः हरी हरयः|हरिम् हरी हरीन्|हरिणा हरिभ्याम् हरिभिः|हरये हरिभ्याम् हरिभ्यः|हरेः हरिभ्याम् हरिभ्यः|हरेः हर्योः हरीणाम्|हरौ हर्योः हरिषु|हरे हरी हरयः') },
    { id: 'guru', sa: 'गुरु', type: 'उकारान्त पुंलिङ्ग', t: T('गुरुः गुरू गुरवः|गुरुम् गुरू गुरून्|गुरुणा गुरुभ्याम् गुरुभिः|गुरवे गुरुभ्याम् गुरुभ्यः|गुरोः गुरुभ्याम् गुरुभ्यः|गुरोः गुर्वोः गुरूणाम्|गुरौ गुर्वोः गुरुषु|गुरो गुरू गुरवः') },
    { id: 'pitr', sa: 'पितृ', type: 'ऋकारान्त पुंलिङ्ग', t: T('पिता पितरौ पितरः|पितरम् पितरौ पितॄन्|पित्रा पितृभ्याम् पितृभिः|पित्रे पितृभ्याम् पितृभ्यः|पितुः पितृभ्याम् पितृभ्यः|पितुः पित्रोः पितॄणाम्|पितरि पित्रोः पितृषु|पितः पितरौ पितरः') },
    { id: 'rama2', sa: 'रमा', type: 'आकारान्त स्त्रीलिङ्ग', t: T('रमा रमे रमाः|रमाम् रमे रमाः|रमया रमाभ्याम् रमाभिः|रमायै रमाभ्याम् रमाभ्यः|रमायाः रमाभ्याम् रमाभ्यः|रमायाः रमयोः रमाणाम्|रमायाम् रमयोः रमासु|रमे रमे रमाः') },
    { id: 'mati', sa: 'मति', type: 'इकारान्त स्त्रीलिङ्ग', t: T('मतिः मती मतयः|मतिम् मती मतीः|मत्या मतिभ्याम् मतिभिः|मत्यै मतिभ्याम् मतिभ्यः|मत्याः मतिभ्याम् मतिभ्यः|मत्याः मत्योः मतीनाम्|मत्याम् मत्योः मतिषु|मते मती मतयः') },
    { id: 'nadi', sa: 'नदी', type: 'ईकारान्त स्त्रीलिङ्ग', t: T('नदी नद्यौ नद्यः|नदीम् नद्यौ नदीः|नद्या नदीभ्याम् नदीभिः|नद्यै नदीभ्याम् नदीभ्यः|नद्याः नदीभ्याम् नदीभ्यः|नद्याः नद्योः नदीनाम्|नद्याम् नद्योः नदीषु|नदि नद्यौ नद्यः') },
    { id: 'phala', sa: 'फल', type: 'अकारान्त नपुंसकलिङ्ग', t: T('फलम् फले फलानि|फलम् फले फलानि|फलेन फलाभ्याम् फलैः|फलाय फलाभ्याम् फलेभ्यः|फलात् फलाभ्याम् फलेभ्यः|फलस्य फलयोः फलानाम्|फले फलयोः फलेषु|फल फले फलानि') },
    { id: 'manas', sa: 'मनस्', type: 'सकारान्त नपुंसकलिङ्ग', t: T('मनः मनसी मनांसि|मनः मनसी मनांसि|मनसा मनोभ्याम् मनोभिः|मनसे मनोभ्याम् मनोभ्यः|मनसः मनोभ्याम् मनोभ्यः|मनसः मनसोः मनसाम्|मनसि मनसोः मनस्सु|मनः मनसी मनांसि') },
    { id: 'rajan', sa: 'राजन्', type: 'नकारान्त पुंलिङ्ग', t: T('राजा राजानौ राजानः|राजानम् राजानौ राज्ञः|राज्ञा राजभ्याम् राजभिः|राज्ञे राजभ्याम् राजभ्यः|राज्ञः राजभ्याम् राजभ्यः|राज्ञः राज्ञोः राज्ञाम्|राज्ञि राज्ञोः राजसु|राजन् राजानौ राजानः') },
    { id: 'tad', sa: 'तद् (पुं)', type: 'सर्वनाम', t: T('सः तौ ते|तम् तौ तान्|तेन ताभ्याम् तैः|तस्मै ताभ्याम् तेभ्यः|तस्मात् ताभ्याम् तेभ्यः|तस्य तयोः तेषाम्|तस्मिन् तयोः तेषु') }
  ];

  /* ---------- तिङन्त generator ---------- */
  const PUR = ['प्रथम', 'मध्यम', 'उत्तम'];
  const DHATU = [
    { id: 'path', sa: 'पठ्', en: 'read', st: 'पठ', fut: 'पठिष्य', lan: 'अपठ' },
    { id: 'gam', sa: 'गम्', en: 'go', st: 'गच्छ', fut: 'गमिष्य', lan: 'अगच्छ' },
    { id: 'bhu', sa: 'भू', en: 'be', st: 'भव', fut: 'भविष्य', lan: 'अभव' },
    { id: 'likh', sa: 'लिख्', en: 'write', st: 'लिख', fut: 'लेखिष्य', lan: 'अलिख' },
    { id: 'vad', sa: 'वद्', en: 'speak', st: 'वद', fut: 'वदिष्य', lan: 'अवद' },
    { id: 'vand', sa: 'वन्द्', en: 'salute', st: 'वन्द', fut: 'वन्दिष्य', atm: true }
  ];
  const LAKARA = { lat: 'लट्', lot: 'लोट्', lan: 'लङ्', vlin: 'विधिलिङ्', lrt: 'लृट्' };
  function conjugate(d, lak) {
    if (d.forms) return d.forms[lak];
    const lat = s => [[s + 'ति', s + 'तः', s + 'न्ति'], [s + 'सि', s + 'थः', s + 'थ'], [s + 'ामि', s + 'ावः', s + 'ामः']];
    const atm = s => [[s + 'ते', s + 'ेते', s + 'न्ते'], [s + 'से', s + 'ेथे', s + 'ध्वे'], [s + 'े', s + 'ावहे', s + 'ामहे']];
    if (lak === 'lat') return d.atm ? atm(d.st) : lat(d.st);
    if (lak === 'lrt') return d.atm ? atm(d.fut) : lat(d.fut);
    if (d.atm) return null;
    const s = d.st;
    if (lak === 'lot') return [[s + 'तु', s + 'ताम्', s + 'न्तु'], [s, s + 'तम्', s + 'त'], [s + 'ानि', s + 'ाव', s + 'ाम']];
    if (lak === 'vlin') return [[s + 'ेत्', s + 'ेताम्', s + 'ेयुः'], [s + 'ेः', s + 'ेतम्', s + 'ेत'], [s + 'ेयम्', s + 'ेव', s + 'ेम']];
    const l = d.lan;
    return [[l + 'त्', l + 'ताम्', l + 'न्'], [l + 'ः', l + 'तम्', l + 'त'], [l + 'म्', l + 'ाव', l + 'ाम']];
  }

  /* ---------- कृदन्त ---------- */
  const KRT_COLS = ['क्त्वा', 'तुमुन्', 'क्त', 'क्तवतुँ', 'तव्य', 'अनीयर्', 'तृच्', 'ण्वुल्', 'ल्युट्'];
  const KRT = T('पठ् पठित्वा पठितुम् पठित पठितवत् पठितव्य पठनीय पठितृ पाठक पठन|गम् गत्वा गन्तुम् गत गतवत् गन्तव्य गमनीय गन्तृ गामक गमन|कृ कृत्वा कर्तुम् कृत कृतवत् कर्तव्य करणीय कर्तृ कारक करण|श्रु श्रुत्वा श्रोतुम् श्रुत श्रुतवत् श्रोतव्य श्रवणीय श्रोतृ श्रावक श्रवण|दा दत्त्वा दातुम् दत्त दत्तवत् दातव्य दानीय दातृ दायक दान|नी नीत्वा नेतुम् नीत नीतवत् नेतव्य नयनीय नेतृ नायक नयन|दृश् दृष्ट्वा द्रष्टुम् दृष्ट दृष्टवत् द्रष्टव्य दर्शनीय द्रष्टृ दर्शक दर्शन|लिख् लिखित्वा लेखितुम् लिखित लिखितवत् लेखितव्य लेखनीय लेखितृ लेखक लेखन');

  root.GR = { MS, pratyaharaAt, findPratyahara, VARGA, STHANA, sandhi, VIB, VAC, STEMS, PUR, DHATU, LAKARA, conjugate, KRT_COLS, KRT };
  if (typeof module !== 'undefined') module.exports = root.GR;
})(typeof window !== 'undefined' ? window : globalThis);
