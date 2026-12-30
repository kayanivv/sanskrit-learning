/* समास, and णिच् / सन् / द्विकर्मक / इट्: examples (SAM, SAN), step-by-step chains, and the lesson cards. */
(function (root) {
  /* kinds: which of the four families, name, and the branch inside तत्पुरुष */
  const KIND = {
    av: [0, 'अव्ययीभाव'], t2: [1, 'द्वितीया-तत्पुरुष'], t3: [1, 'तृतीया-तत्पुरुष'], t4: [1, 'चतुर्थी-तत्पुरुष'], t5: [1, 'पञ्चमी-तत्पुरुष'], t6: [1, 'षष्ठी-तत्पुरुष'], t7: [1, 'सप्तमी-तत्पुरुष'],
    kd: [1, 'कर्मधारय'], dg: [1, 'द्विगु'], nan: [1, 'नञ्-तत्पुरुष'], up: [1, 'उपपद-तत्पुरुष'], ku: [1, 'कु / प्रादि-तत्पुरुष'], dv: [2, 'द्वन्द्व'], bv: [3, 'बहुव्रीहि']
  };
  const FAMILY = ['अव्ययीभाव', 'तत्पुरुष', 'द्वन्द्व', 'बहुव्रीहि'], LEAD = ['the first member', 'the last member', 'all members equally', 'someone outside the word'];
  const RULE = { av: '2.1.6', t2: '2.1.24', t3: '2.1.31', t4: '2.1.36', t5: '2.1.37', t6: '2.2.8', t7: '2.1.40', kd: '2.1.57', dg: '2.1.52', nan: '2.2.6', up: '2.2.19', ku: '2.2.18', dv: '2.2.29', bv: '2.2.24' };
  /* kind | compound | विग्रह | meaning | stems (the test joins them again) | sūtra, if not the usual one */
  const SAM = `
t2|कृष्णश्रितः|कृष्णं श्रितः|one who has turned to Kṛṣṇa|कृष्ण+श्रित
t2|ग्रामगतः|ग्रामं गतः|gone to the village|ग्राम+गत
t2|दुःखातीतः|दुःखम् अतीतः|beyond sorrow|दुःख+अतीत
t2|सुखापन्नः|सुखम् आपन्नः|one who has reached happiness|सुख+आपन्न
t2|मुहूर्तसुखम्|मुहूर्तं सुखम्|happiness lasting a moment|मुहूर्त+सुख|2.1.29
t3|मासपूर्वः|मासेन पूर्वः|earlier by a month|मास+पूर्व
t3|मातृसदृशः|मात्रा सदृशः|like his mother|मातृ+सदृश
t3|गुडमिश्रः|गुडेन मिश्रः|mixed with jaggery|गुड+मिश्र
t3|अहिहतः|अहिना हतः|killed by a snake|अहि+हत|2.1.32
t3|नखनिर्भिन्नः|नखैः निर्भिन्नः|torn by nails|नख+निर्भिन्न|2.1.32
t3|कालिदासरचितम्|कालिदासेन रचितम्|composed by Kālidāsa|कालिदास+रचित|2.1.32
t4|यूपदारु|यूपाय दारु|wood for a sacrificial post|यूप+दारु
t4|कुण्डलहिरण्यम्|कुण्डलाय हिरण्यम्|gold for an earring|कुण्डल+हिरण्य
t4|भूतबलिः|भूतेभ्यः बलिः|an offering for the beings|भूत+बलि
t4|गोहितम्|गोभ्यः हितम्|good for cows|गो+हित
t5|चोरभयम्|चोरात् भयम्|fear of a thief|चोर+भय
t5|वृकभीतः|वृकात् भीतः|afraid of the wolf|वृक+भीत
t5|स्वर्गपतितः|स्वर्गात् पतितः|fallen from heaven|स्वर्ग+पतित|2.1.38
t5|संसारमुक्तः|संसारात् मुक्तः|freed from worldly life|संसार+मुक्त|2.1.38
t6|दशरथपुत्रः|दशरथस्य पुत्रः|Daśaratha’s son|दशरथ+पुत्र
t6|देवालयः|देवस्य आलयः|temple, the god’s house|देव+आलय
t6|सीतापतिः|सीतायाः पतिः|Sītā’s husband|सीता+पति
t6|विद्यालयः|विद्यायाः आलयः|school, the house of learning|विद्या+आलय
t6|सूर्योदयः|सूर्यस्य उदयः|sunrise|सूर्य+उदय
t7|अक्षशौण्डः|अक्षेषु शौण्डः|hooked on dice|अक्ष+शौण्ड
t7|शास्त्रनिपुणः|शास्त्रेषु निपुणः|skilled in the śāstras|शास्त्र+निपुण
t7|आतपशुष्कम्|आतपे शुष्कम्|dried in the sun|आतप+शुष्क|2.1.41
t7|स्थालीपक्वम्|स्थाल्यां पक्वम्|cooked in a pot|स्थाली+पक्व|2.1.41
kd|नीलोत्पलम्|नीलम् उत्पलम्|a blue lotus|नील+उत्पल
kd|कृष्णसर्पः|कृष्णः सर्पः|a black snake|कृष्ण+सर्प
kd|उन्नतवृक्षः|उन्नतः वृक्षः|a tall tree|उन्नत+वृक्ष
kd|नवान्नम्|नवम् अन्नम्|new grain|नव+अन्न|2.1.49
kd|मेघश्यामः|मेघः इव श्यामः|dark as a cloud|मेघ+श्याम|2.1.55
kd|पुरुषव्याघ्रः|पुरुषः व्याघ्रः इव|a tiger of a man|पुरुष+व्याघ्र|2.1.56
kd|मुखकमलम्|मुखं कमलम् इव|a lotus-like face|मुख+कमल|2.1.56
kd|विद्याधनम्|विद्या एव धनम्|the wealth that is learning|विद्या+धन
dg|त्रिलोकी|त्रयाणां लोकानां समाहारः|the three worlds together|त्रि+लोक
dg|पञ्चवटी|पञ्चानां वटानां समाहारः|a group of five banyans|पञ्च+वट
dg|अष्टाध्यायी|अष्टानाम् अध्यायानां समाहारः|a set of eight chapters|अष्ट+अध्याय
dg|त्रिभुवनम्|त्रयाणां भुवनानां समाहारः|the three worlds, as a set|त्रि+भुवन
nan|अविघ्नः|न विघ्नः|no obstacle|अ+विघ्न
nan|अपटुः|न पटुः|not clever|अ+पटु
nan|अनश्वः|न अश्वः|not a horse|अन्+अश्व
nan|अनृतम्|न ऋतम्|untruth|अन्+ऋत
nan|अनीश्वरः|न ईश्वरः|not a lord|अन्+ईश्वर
nan|अनुपलब्धिः|न उपलब्धिः|not finding|अन्+उपलब्धि
up|कुम्भकारः|कुम्भं करोति इति|potter, one who makes pots|कुम्भ+कार
up|भाष्यकारः|भाष्यं करोति इति|author of a commentary|भाष्य+कार
up|निशाकरः|निशां करोति इति|the moon, night-maker|निशा+कर
up|उष्णभोजी|उष्णं भुङ्क्ते इति|one who eats food hot|उष्ण+भोज
ku|कुपुरुषः|कुत्सितः पुरुषः|a bad man|कु+पुरुष
ku|सुजनः|शोभनः जनः|a good person|सु+जन
ku|प्राचार्यः|प्रगतः आचार्यः|the senior teacher|प्र+आचार्य
dv|रामकृष्णौ|रामः च कृष्णः च|Rāma and Kṛṣṇa|राम+कृष्ण
dv|हरिहरौ|हरिः च हरः च|Hari and Hara|हरि+हर
dv|इन्द्रवायू|इन्द्रः च वायुः च|Indra and Vāyu|इन्द्र+वायु
dv|पटुगुप्तौ|गुप्तः च पटुः च|Gupta and Paṭu|पटु+गुप्त
dv|श्रद्धामेधे|श्रद्धा च मेधा च|faith and insight|श्रद्धा+मेध
dv|पाणिपादम्|पाणी च पादौ च|hands and feet, as one set|पाणि+पाद
dv|अहिनकुलम्|अहिः च नकुलः च|snake and mongoose, old enemies|अहि+नकुल
bv|पीताम्बरः|पीतम् अम्बरं यस्य सः|he whose clothes are yellow: Viṣṇu|पीत+अम्बर
bv|चक्रपाणिः|चक्रं पाणौ यस्य सः|he with a discus in his hand|चक्र+पाणि
bv|दशाननः|दश आननानि यस्य सः|he who has ten faces: Rāvaṇa|दश+आनन
bv|लम्बोदरः|लम्बम् उदरं यस्य सः|he whose belly is big: Gaṇeśa|लम्ब+उदर
bv|तीर्णाब्धिः|तीर्णः अब्धिः येन सः|he by whom the sea was crossed: Hanumān|तीर्ण+अब्धि
bv|प्राप्तोदकः|प्राप्तम् उदकं यं सः|a village that water has reached|प्राप्त+उदक
bv|वीरपुरुषः|वीराः पुरुषाः यस्मिन् सः|a land that has brave men|वीर+पुरुष
bv|पद्मनाभः|पद्मं नाभौ यस्य सः|he with a lotus in his navel: Viṣṇu|पद्म+नाभ
av|उपकुम्भम्|कुम्भस्य समीपम्|near the pot|उप+कुम्भ
av|अनुरथम्|रथस्य पश्चात्|behind the chariot|अनु+रथ
av|यथाशक्ति|शक्तिम् अनतिक्रम्य|as far as one is able|यथा+शक्ति
av|निर्मक्षिकम्|मक्षिकाणाम् अभावः|free of flies|निर्+मक्षिक
av|प्रत्यर्थम्|अर्थम् अर्थं प्रति|for each meaning|प्रति+अर्थ
av|अनुज्येष्ठम्|ज्येष्ठस्य आनुपूर्व्येण|in order of age|अनु+ज्येष्ठ
av|अनुरूपम्|रूपस्य योग्यम्|as suits the form|अनु+रूप`.trim().split('\n').map(l => { const [k, w, v, en, p, n] = l.split('|'); return { k, w, v, en, p: p.split('+'), n: n || RULE[k], fam: KIND[k][0], kind: KIND[k][1] }; });

  /* णिच्: root, plain लट्, णिजन्त लट्, English pair, what happens to the root */
  const HOW = { up: ['अ in the middle → आ', '7.2.116'], end: ['final vowel → वृद्धि', '7.2.115'], gun: ['light इ उ ऋ → गुण', '7.3.86'], pu: ['आ + a helper प् or य्', '7.3.36'], mit: ['nothing grows', '6.4.92'] };
  const NIC = [['पठ्', 'पठति', 'पाठयति', 'reads', 'teaches, makes read', 'up'], ['पत्', 'पतति', 'पातयति', 'falls', 'fells, makes fall', 'up'], ['हस्', 'हसति', 'हासयति', 'laughs', 'makes laugh', 'up'], ['पच्', 'पचति', 'पाचयति', 'cooks', 'has it cooked', 'up'],
    ['कृ', 'करोति', 'कारयति', 'does', 'gets it done', 'end'], ['भू', 'भवति', 'भावयति', 'becomes', 'brings into being', 'end'], ['श्रु', 'शृणोति', 'श्रावयति', 'hears', 'recites, makes hear', 'end'], ['शी', 'शेते', 'शाययति', 'lies down', 'puts to bed', 'end'],
    ['दृश्', 'पश्यति', 'दर्शयति', 'sees', 'shows', 'gun'], ['बुध्', 'बोधति', 'बोधयति', 'understands', 'explains', 'gun'], ['लिख्', 'लिखति', 'लेखयति', 'writes', 'dictates, has it written', 'gun'], ['भुज्', 'भुङ्क्ते', 'भोजयति', 'eats', 'feeds', 'gun'],
    ['स्था', 'तिष्ठति', 'स्थापयति', 'stands', 'sets up', 'pu'], ['दा', 'ददाति', 'दापयति', 'gives', 'makes give', 'pu'], ['पा', 'पिबति', 'पाययति', 'drinks', 'gives to drink', 'pu', '7.3.37'], ['गम्', 'गच्छति', 'गमयति', 'goes', 'sends', 'mit']
  ].map(([r, a, c, en, cen, how, n]) => ({ r, a, c, en, cen, how, n: n || HOW[how][1] }));

  /* a sentence, and the same event with someone behind it. o = case of the old doer */
  const CAUSE = [
    { a: 'हनूमान् लङ्कां गच्छति', c: 'सुग्रीवः हनूमन्तं लङ्कां गमयति', x: 'हनूमता', o: 2, en: 'Sugrīva sends Hanumān to Laṅkā.', why: 'गति: going' },
    { a: 'शिष्यः धर्मं बोधति', c: 'गुरुः शिष्यं धर्मं बोधयति', x: 'शिष्येण', o: 2, en: 'The teacher explains dharma to the student.', why: 'बुद्धि: knowing' },
    { a: 'शिशुः ओदनं भुङ्क्ते', c: 'माता शिशुम् ओदनं भोजयति', x: 'शिशुना', o: 2, en: 'The mother feeds the child rice.', why: 'प्रत्यवसान: eating' },
    { a: 'बालः वेदम् अधीते', c: 'गुरुः बालं वेदम् अध्यापयति', x: 'बालेन', o: 2, en: 'The teacher teaches the boy the Veda.', why: 'शब्दकर्म: the object is sound' },
    { a: 'बालः हसति', c: 'जनकः बालं हासयति', x: 'बालेन', o: 2, en: 'The father makes the boy laugh.', why: 'अकर्मक: no object' },
    { a: 'पाचकः ओदनं पचति', c: 'नृपः पाचकेन ओदनं पाचयति', x: 'पाचकम्', o: 3, en: 'The king has the cook cook rice.', why: 'cooking is not on the list' },
    { a: 'सेवकः वृक्षं छिनत्ति', c: 'नृपः सेवकेन वृक्षं छेदयति', x: 'सेवकम्', o: 3, en: 'The king has the servant cut the tree.', why: 'cutting is not on the list' }];

  /* सन्: root, सन्नन्त लट्, what is wanted, a noun or person made from it */
  const SAN = [['पा', 'पिपासति', 'to drink', 'पिपासा', 'thirst'], ['ज्ञा', 'जिज्ञासते', 'to know', 'जिज्ञासा', 'curiosity'], ['भुज्', 'बुभुक्षते', 'to eat', 'बुभुक्षा', 'hunger'], ['कृ', 'चिकीर्षति', 'to do', 'चिकीर्षा', 'the wish to do'], ['गम्', 'जिगमिषति', 'to go', 'जिगमिषा', 'the wish to go'], ['पठ्', 'पिपठिषति', 'to read', 'पिपठिषा', 'the wish to read'], ['दृश्', 'दिदृक्षते', 'to see', 'दिदृक्षा', 'the wish to see'], ['श्रु', 'शुश्रूषते', 'to hear', 'शुश्रूषा', 'eagerness to listen; service'], ['मुच्', 'मुमुक्षते', 'to be free', 'मुमुक्षा', 'the longing for freedom'], ['जि', 'जिगीषति', 'to win', 'जिगीषा', 'the will to win']].map(([r, f, en, nn, nen]) => ({ r, f, en, nn, nen }));

  /* two targets: sentence, the main कर्म, the extra (अकथित) कर्म, meaning */
  const TWO = [['गोपालकः गां पयः दोग्धि', 'पयः', 'गाम्', 'The cowherd milks milk from the cow.', 'गोः'], ['पथिकः बालं मार्गं पृच्छति', 'मार्गम्', 'बालम्', 'The traveller asks the boy the way.', 'बालात्'], ['वामनः बलिं भूमिं याचते', 'भूमिम्', 'बलिम्', 'Vāmana asks Bali for land.', 'बलेः'], ['बालः वृक्षं फलानि चिनोति', 'फलानि', 'वृक्षम्', 'The boy gathers fruits from the tree.', 'वृक्षात्'], ['कृषकः ग्रामम् अजां नयति', 'अजाम्', 'ग्रामम्', 'The farmer leads the goat to the village.', 'ग्रामे'], ['देवाः समुद्रं सुधां मथ्नन्ति', 'सुधाम्', 'समुद्रम्', 'The gods churn nectar out of the ocean.', 'समुद्रात्'], ['नृपः चोरं शतं दण्डयति', 'शतम्', 'चोरम्', 'The king fines the thief a hundred.', 'चोरात्'], ['गुरुः शिष्यं धर्मं ब्रूते', 'धर्मम्', 'शिष्यम्', 'The teacher tells the student about dharma.', 'शिष्याय']].map(([t, main, extra, en, other]) => ({ t, main, extra, en, other }));

  /* इट्: root, class, तुमुन् form(s), meaning */
  const IT = `भू S भवितुम् be|पठ् S पठितुम् read|वद् S वदितुम् speak|वन्द् S वन्दितुम् greet|लिख् S लेखितुम् write|खाद् S खादितुम् eat|हस् S हसितुम् laugh|पत् S पतितुम् fall|जीव् S जीवितुम् live|सेव् S सेवितुम् serve|याच् S याचितुम् ask|शी S शयितुम् lie down|कृ A कर्तुम् do|गम् A गन्तुम् go|भज् A भक्तुम् worship|पा A पातुम् drink|नी A नेतुम् lead|श्रु A श्रोतुम् hear|जि A जेतुम् win|पच् A पक्तुम् cook|दा A दातुम् give|दृश् A द्रष्टुम् see|त्यज् A त्यक्तुम् leave|स्था A स्थातुम् stand|ज्ञा A ज्ञातुम् know|स्वप् A स्वप्तुम् sleep|गुप् V गोप्तुम्/गोपितुम् protect|मृज् V मार्ष्टुम्/मार्जितुम् wipe|त्रप् V त्रप्तुम्/त्रपितुम् be ashamed`.split('|').map(l => { const [r, t, f, ...en] = l.split(' '); return { r, t, f: f.split('/'), en: en.join(' ') }; });
  const ITN = { S: 'सेट्', A: 'अनिट्', V: 'वेट्' };

  root.SAMASA = { SAM, KIND, FAMILY, LEAD, NIC, HOW, CAUSE, SAN, TWO, IT, ITN };
  Object.assign(root.CHAINS, {
    putra: { f: 'दशरथपुत्रः', label: 'Daśaratha’s son', steps: [['दशरथस्य पुत्रः', []], ['[दशरथ + ङस् + पुत्र + सुँ]', ['2.2.8'], { '2.4.71': 'Not yet. First a rule must allow the two words to join.' }], ['[दशरथ + पुत्र]', ['2.4.71'], { '4.1.2': 'The old endings are still inside. Clear them out first.' }], ['दशरथपुत्र + सुँ', ['4.1.2']], ['दशरथपुत्र + स्', ['1.3.2', '1.3.9']], ['दशरथपुत्ररुँ', ['8.2.66']], ['दशरथपुत्रर्', ['1.3.2', '1.3.9']], ['दशरथपुत्रः', ['8.3.15']]] },
    anishvara: { f: 'अनीश्वर', label: 'not a lord', steps: [['न + ईश्वर', []], ['अ + ईश्वर', ['6.3.73'], { '6.1.87': 'That is ordinary sandhi. Inside a compound, न loses its न् first.' }], ['अन् + ईश्वर', ['6.3.74'], { '6.1.87': 'The extra न् is there to stop exactly that.' }], ['अनीश्वर', []]] },
    darshayati: { f: 'दर्शयति', label: 'shows', steps: [['दृश् + णिच्', []], ['दृश् + इ', ['1.3.7', '1.3.3', '1.3.9']], ['दर्श् + इ', ['7.3.86', '1.1.51'], { '7.3.84': 'That is for a vowel at the very end. Here ऋ has श् behind it.' }], ['दर्शि', ['3.1.32']], ['दर्शि + तिप्', ['3.4.78']], ['दर्शि + शप् + तिप्', ['3.1.68']], ['दर्शि + अ + ति', ['1.3.8', '1.3.3', '1.3.9']], ['दर्शे + अ + ति', ['7.3.84'], { '6.1.77': 'Guṇa comes first, because शप् is a सार्वधातुक suffix.' }], ['दर्शय + ति', ['6.1.78']], ['दर्शयति', []]] },
    pipasa: { f: 'पिपास', label: 'want to drink', steps: [['पा + सन्', []], ['पा + स', ['1.3.3', '1.3.9'], { '7.2.35': 'पा is अनिट्: it refuses the इ.' }], ['पा + पा + स', ['6.1.9']], ['प + पा + स', ['7.4.59']], ['पि + पा + स', ['7.4.79']], ['पिपा + स', ['3.1.32']], ['पिपास', []]] },
    bhavitum: { f: 'भवितुम्', label: 'to be', steps: [['भू + तुम्', []], ['भू + इ + तुम्', ['7.2.35'], { '6.1.77': 'Is there a vowel after भू? Not yet.' }], ['भो + इ + तुम्', ['7.3.84'], { '6.1.77': 'Before this suffix, गुण comes first.' }], ['भवि + तुम्', ['6.1.78']], ['भवितुम्', []]] }
  });

  const ex = (k, n) => `<p class="ex">${SAM.filter(x => x.k === k).slice(0, n || 3).map(x => `${x.v} → ${x.w}`).join('<br>')}</p>`;
  TOPICS.push({ id: 'samasa', n: '17', sa: 'समास', en: 'Many words become one', cards: [
    { h: 'Two words, one word', b: `<p>In a <b>समास</b> two or more finished words join and become one. The joined word is the <b>समस्तपद</b>. The sentence that explains it is the <b>विग्रह</b>.</p><p class="ex">दशरथस्य पुत्रः → दशरथपुत्रः</p><p>The first word is the <b>पूर्वपद</b>, the last is the <b>उत्तरपद</b>.</p><p>How it is made: a rule allows the join; <b>सुपो धातुप्रातिपदिकयोः</b> (2.4.71) removes the endings inside; the stems meet, with sandhi; and one new ending goes on at the end.</p>`, q: typ('Join: गजानां राजा, using the stems गज and राज, प्रथमा singular', 'गजराजः', 'गज + राज, then one new ending.') },
    { h: 'When may they join?', b: `<p>Three things are needed: finished words (सुबन्त), a rule that allows it, and <b>सामर्थ्य</b>: the meanings must belong together. <b>समर्थः पदविधिः</b> (2.1.1).</p><p class="ex">पश्य किरीटं दशरथस्य । पुत्रः सुमन्त्रस्य आगच्छति ।</p><p>दशरथस्य and पुत्रः stand side by side here, but the crown is Daśaratha’s and the son is Sumantra’s. No compound.</p><p class="note">A word that still leans on an outsider cannot join either. In शूरस्य दशरथस्य पुत्रः, you cannot make दशरथपुत्रः and leave शूरस्य hanging. Take it along: शूरदशरथपुत्रः.</p>`, q: mc('“The brave king’s horse”: शूरस्य नृपस्य अश्वः. Which is wrong?', ['शूरस्य नृपाश्वः', 'शूरनृपाश्वः', 'शूरनृपस्य अश्वः'], 'शूरस्य needs नृपस्य, but नृप is locked inside.') },
    { h: 'Four families', b: `<p>Ask: whose meaning leads the sentence?</p><table class="mini"><tr><th>family</th><th>who leads</th><th>example</th></tr><tr><td>अव्ययीभाव</td><td>the first member</td><td>उपकुम्भम्: near the pot</td></tr><tr><td>तत्पुरुष</td><td>the last member</td><td>दशरथपुत्रः: the son</td></tr><tr><td>द्वन्द्व</td><td>all of them</td><td>रामकृष्णौ: both</td></tr><tr><td>बहुव्रीहि</td><td>someone outside</td><td>पीताम्बरः: Viṣṇu</td></tr></table><p>तत्पुरुष has branches: कर्मधारय (with द्विगु), नञ्, उपपद, and कु-गति-प्रादि.</p><p class="note">“Who leads” is the usual guide. The final word is always the sūtra that made the compound.</p>`, q: mc('चक्रपाणिः is neither the discus nor the hand. So it is a…', ['बहुव्रीहि', 'तत्पुरुष', 'द्वन्द्व'], 'The meaning points outside, to Viṣṇu.') },
    { h: 'Who goes first?', b: `<p>Look at the sūtra. The member it names in <b>प्रथमा</b> is called <b>उपसर्जन</b> (प्रथमानिर्दिष्टं समास उपसर्जनम्, 1.2.43), and that one stands first (उपसर्जनं पूर्वम्, 2.2.30).</p><p class="ex">षष्ठी (2.2.8): the षष्ठी word goes first<br>पञ्चमी भयेन (2.1.37): the पञ्चमी word first, then भय</p>`, q: mc('द्वितीया श्रित… (2.1.24). In ग्रामं गतः, which word goes first?', ['ग्राम, the द्वितीया word', 'गत, the listed word'], 'द्वितीया stands in प्रथमा in the sūtra.') },
    { h: 'तत्पुरुष by case', b: `<p>One case ending hides inside, द्वितीया to सप्तमी. Except for षष्ठी, each rule lists its partners.</p><table class="mini"><tr><th>case</th><th>joins with</th><th>example</th></tr><tr><td>द्वितीया 2.1.24</td><td>श्रित अतीत पतित गत अत्यस्त प्राप्त आपन्न</td><td>ग्रामगतः</td></tr><tr><td>तृतीया 2.1.31</td><td>पूर्व सदृश सम ऊन कलह निपुण मिश्र श्लक्ष्ण</td><td>गुडमिश्रः</td></tr><tr><td>तृतीया 2.1.32</td><td>कृत् words, for a doer or tool</td><td>अहिहतः</td></tr><tr><td>चतुर्थी 2.1.36</td><td>the thing made from it, अर्थ बलि हित सुख रक्षित</td><td>यूपदारु</td></tr><tr><td>पञ्चमी 2.1.37–38</td><td>भय; अपेत अपोढ मुक्त पतित अपत्रस्त</td><td>चोरभयम्</td></tr><tr><td>षष्ठी 2.2.8</td><td>almost anything</td><td>देवालयः</td></tr><tr><td>सप्तमी 2.1.40–41</td><td>शौण्ड and its group; सिद्ध शुष्क पक्व बन्ध</td><td>आतपशुष्कम्</td></tr></table><p class="note">With अर्थ the compound is compulsory and copies the gender of its noun: बालार्थः सूपः, बालार्था यवागूः, बालार्थं पयः.</p>`, q: mc('अन्नं भुक्तवान्. Can 2.1.24 make one word of it?', ['no, भुक्तवत् is not on its list', 'yes, अन्नभुक्तवान्'], 'The rule names its partners. Others stay apart.') },
    { h: 'षष्ठी: where it stops', b: `<p>The षष्ठी rule is wide, so Pāṇini adds “no entry” signs.</p><p><b>न निर्धारणे 2.2.10</b><br>picking one from a group: मनुष्याणां क्षत्रियः शूरतमः</p><p><b>पूरणगुण… 2.2.11</b><br>with ordinals, qualities, words for “full”, शतृ / शानच्, indeclinables, तव्य: छात्राणां पञ्चमः, काकस्य कार्ष्ण्यम्</p><p><b>क्तेन च पूजायाम् 2.2.12</b><br>honoured by: राज्ञां पूजितः</p><p><b>कर्मणि च 2.2.14</b><br>when a कृत् word’s object has the षष्ठी and its doer is named too: गवां दोहः अगोपालकेन</p><p><b>तृजकाभ्यां कर्तरि, कर्तरि च 2.2.15–16</b><br>with तृच् and अक: वज्रस्य भर्ता</p><p>And two “allowed again” signs: <b>याजकादिभिश्च</b> (2.2.9): देवपूजकः. <b>नित्यं क्रीडाजीविकयोः</b> (2.2.17): games and jobs, दन्तलेखकः.</p>`, q: mc('Which one stays two words?', ['छात्राणां पञ्चमः', 'देवस्य आलयः', 'सीतायाः पतिः'], 'पञ्चम is an ordinal: 2.2.11 says no.') },
    { h: 'कर्मधारय: one thing, two words', b: `<p>If both members are the same thing in the same case, the तत्पुरुष is a <b>कर्मधारय</b> (1.2.42).</p>${ex('kd', 3)}<p><b>Comparing.</b> The quality is said: the picture comes first, <b>मेघः इव श्यामः → मेघश्यामः</b> (2.1.55). The quality is not said: the picture comes last, <b>पुरुषः व्याघ्रः इव → पुरुषव्याघ्रः</b> (2.1.56).</p><p>A middle word may drop: शाक(प्रिय)पार्थिवः, the king who loves greens.</p>`, q: mc('चन्द्रः इव मनोहरः →', ['चन्द्रमनोहरः', 'मनोहरचन्द्रः'], 'The shared quality मनोहर is stated, so the picture leads (2.1.55).') },
    { h: 'द्विगु: counting', b: `<p>If a number comes first and the whole is a <b>group</b>, it is a द्विगु (2.1.52), always singular (2.4.1).</p>${ex('dg', 4)}<p>A last member in अ takes ङीप् and becomes feminine (4.1.21): त्रिलोकी. Others, and पात्र, युग, भुवन, are neuter: त्रिभुवनम्, चतुर्युगम्.</p>`, q: typ('दशानां पूलानां समाहारः', 'दशपूली', 'पूल ends in अ: feminine, singular.') },
    { h: 'न, कु, प्र and उपपद', b: `<p><b>नञ्</b> (2.2.6): न loses its न् (6.3.73). Before a vowel a new न् steps in after the अ (6.3.74).</p>${ex('nan', 5)}<p><b>कुगतिप्रादयः</b> (2.2.18), compulsory: कुपुरुषः, सुजनः, प्राचार्यः, शुक्लीकृत्य. कु becomes कत् before a vowel: कदन्नम्.</p><p><b>उपपदमतिङ्</b> (2.2.19): a word that a कृत् suffix asked for joins it.</p>${ex('up', 3)}<p class="note">कार alone is never used. It exists only with its partner.</p>`, q: typ('न उचितः →', 'अनुचितः', 'अ + न् + उचितः.') },
    { h: 'बहुव्रीहि: someone else', b: `<p><b>अनेकमन्यपदार्थे</b> (2.2.24): the members together describe an outsider. Read the विग्रह with a form of यद्, in any case but प्रथमा.</p>${ex('bv', 8)}<p>The compound copies the gender of that outsider: पीताम्बरः (he), पीताम्बरा (she).</p><p>Mostly the members share one case. If not, it is <b>व्यधिकरण</b>: चक्रं पाणौ यस्य.</p>`, q: mc('पीतम् अम्बरम् (just “yellow cloth”) would be a…', ['कर्मधारय', 'बहुव्रीहि'], 'Without यस्य सः it is only the cloth.') },
    { h: 'द्वन्द्व: and, and', b: `<p><b>चार्थे द्वन्द्वः</b> (2.2.29). Two senses of च can compound: <b>इतरेतरयोग</b>, each one counts (रामकृष्णौ, dual), and <b>समाहार</b>, one set (पाणिपादम्, neuter singular).</p><p>Who goes first?</p><dl><dt>द्वन्द्वे घि 2.2.32</dt><dd>a word in short इ or उ (not सखि): पटुगुप्तौ</dd><dt>अजाद्यदन्तम् 2.2.33</dt><dd>starts with a vowel and ends in अ: इन्द्रवायू</dd><dt>अल्पाच्तरम् 2.2.34</dt><dd>fewer vowels: प्लक्षन्यग्रोधौ</dd></dl><p class="note">Added by the वार्तिकs: seasons and stars of equal length go in calendar order (शिशिरवसन्तौ), and the more honoured goes first (श्रद्धामेधे).</p>`, q: typ('ईशः च कृष्णः च', 'ईशकृष्णौ', 'ईश starts with a vowel and ends in अ.') },
    { h: 'अव्ययीभाव: frozen', b: `<p>An indeclinable stands first and leads. The whole word freezes: neuter (2.4.18), and an अ-stem shows <b>अम्</b> (2.4.83; not in पञ्चमी, and by choice in तृतीया and सप्तमी).</p><table class="mini"><tr><th>sense</th><th>example</th></tr><tr><td>near</td><td>उपकुम्भम्</td></tr><tr><td>without</td><td>निर्मक्षिकम्</td></tr><tr><td>after</td><td>अनुरथम्</td></tr><tr><td>not beyond</td><td>यथाशक्ति</td></tr><tr><td>each</td><td>प्रत्यर्थम्</td></tr><tr><td>in order</td><td>अनुज्येष्ठम्</td></tr><tr><td>all of it</td><td>सतृणम् अत्ति: eats it, grass and all</td></tr></table>`, q: typ('मतिम् अनतिक्रम्य (यथा)', 'यथामति', 'मति ends in इ, so no अम्.') },
    { h: 'A little tail: समासान्त', b: `<p>Some compounds get an extra suffix at the very end. The meaning does not change, only the shape.</p><dl><dt>राजाहस्सखिभ्यष्टच् 5.4.91</dt><dd>राजन्, अहन्, सखि in a तत्पुरुष: परमराजः, उत्तमाहः, कृष्णसखः</dd><dt>ऋक्पूरब्धूःपथामानक्षे 5.4.74</dt><dd>ऋच्, पुर्, अप्, धुर्, पथिन्: अर्धर्चः, विष्णुपुरम्, राजधुरा, जलपथः</dd><dt>उरःप्रभृतिभ्यः कप् 5.4.151</dt><dd>उरस् and its group in a बहुव्रीहि: व्यूढोरस्कः</dd><dt>शेषाद्विभाषा 5.4.154</dt><dd>other बहुव्रीहिs, by choice: बहुपुत्रः / बहुपुत्रकः</dd></dl>`, q: typ('कृष्णस्य सखा →', 'कृष्णसखः', 'सखि + टच् → सख.') }
  ] }, { id: 'sanadi', n: '18', sa: 'णिच् सन् इट्', en: 'New roots from old, two targets, and a small इ', cards: [
    { h: 'णिच्: make it happen', b: `<p>Seeing is one action; making someone see is another: showing. <b>हेतुमति च</b> (3.1.26) adds <b>णिच्</b> for that.</p><p class="ex">दृश् + णिच् → दर्शि → दर्शयति</p><p>दर्शि is a root again (<b>सनाद्यन्ता धातवः</b>, 3.1.32), so it takes every लकार and every कृत्. णिजन्त roots can take both परस्मैपद and आत्मनेपद.</p><p>The चुरादि roots also take णिच्, but there it adds no meaning (<b>स्वार्थे</b>): चोरयति is simply “steals”.</p>`, q: mc('कथयति means…', ['tells', 'makes someone tell'], 'कथ is चुरादि: णिच् in its own meaning.') },
    { h: 'What णिच् does to the root', b: `<p>णिच् has the tag ण्, so vowels grow.</p><table class="mini">${Object.entries(HOW).map(([k, [t]]) => `<tr><td>${t}</td><td>${NIC.filter(x => x.how === k).slice(0, 3).map(x => `${x.r} → ${x.c}`).join('<br>')}</td></tr>`).join('')}</table><p class="note">गम् is one of the मित् roots, whose vowel is made short again (6.4.92). That is why it is गमयति.</p>`, q: typ('पत् (falls): “makes fall”, लट्', 'पातयति', 'The अ in the middle grows to आ.') },
    { h: 'What happens to the old doer?', b: `<p>Now there are two people: the one who acts, and the one behind it. The one behind is also a कर्तृ and is called <b>हेतु</b> (1.4.55). He takes प्रथमा.</p><p>The old doer becomes <b>कर्म</b> if the action is going, knowing, eating, one with sound as its object, or one with no object (1.4.52).</p><p class="ex">${CAUSE.filter(x => x.o === 2).slice(0, 3).map(x => `${x.a} → ${x.c}`).join('<br>')}</p><p>Otherwise he stays a कर्तृ, unexpressed, so तृतीया:</p><p class="ex">${CAUSE[5].a} → ${CAUSE[5].c}</p><p class="note">For eating, the वार्तिक on 1.4.52 leaves out अद् and खाद्: माता शिशुना ओदनं खादयति. भुज् is normal: शिशुं भोजयति.</p>`, q: mc('नृपः ___ वृक्षं छेदयति. (सेवक)', ['सेवकेन', 'सेवकम्'], 'Cutting is not on the list of 1.4.52.') },
    { h: 'सन्: want to', b: `<p><b>धातोः कर्मणः समानकर्तृकादिच्छायां वा</b> (3.1.7): when the one who wishes is also the one who will act, सन् can say “wants to”.</p><p class="ex">${SAN.slice(0, 5).map(x => `${x.r} → ${x.f}: wants ${x.en}`).join('<br>')}</p><p>The root doubles (6.1.9), and an अ in the copy turns into इ (7.4.79).</p><p>These are roots too. Add अ + टाप् for the wish, उ for the wisher: पिपासा thirst, पिपासुः thirsty; जिज्ञासा, जिज्ञासुः. You know many of them from Hindi.</p>`, q: mc('मुमुक्षुः is one who…', ['longs to be free', 'is already free', 'sets others free'], 'मुच् + सन् + उ.') },
    { h: 'Two targets', b: `<p>With a few roots a second participant could have been “from”, “to” or “in”, but the speaker does not say so. <b>अकथितं च</b> (1.4.51): then it is a कर्म too.</p><p class="ex">${TWO.slice(0, 5).map(x => x.t).join('<br>')}</p><p>Only certain roots, and roots with their meaning: दुह् याच् पच् दण्ड् रुध् प्रच्छ् चि ब्रू शास् जि मथ् मुष्, and नी हृ कृष् वह्.</p><p class="note">You may still say it the other way: गोः पयः दोग्धि.</p>`, q: mc('बालः वृक्षं फलानि चिनोति. Which one is the अकथित कर्म?', ['वृक्षम्', 'फलानि'], 'He wants the fruits. The tree could have been वृक्षात्.') },
    { h: 'इट्: a small इ', b: `<p><b>आर्धधातुकस्येड् वलादेः</b> (7.2.35): an आर्धधातुक suffix that starts with a वल् sound (any consonant except य्) gets an इ in front.</p><p class="ex">भू + तुम् → भवितुम्</p><p>Some roots refuse it.</p><dl><dt>सेट्</dt><dd>take it: पठितुम्, वन्दितुम्</dd><dt>अनिट्</dt><dd>refuse it (7.2.10): कर्तुम्, गन्तुम्, पातुम्</dd><dt>वेट्</dt><dd>either way (7.2.44): गोप्तुम् / गोपितुम्</dd></dl><p class="note">There are many exceptions. गम् is अनिट्, yet जिगमिषति and गमिष्यति have इ (7.2.58).</p>`, q: typ('पठ् + तव्य (stem)', 'पठितव्य', 'पठ् is सेट् and तव्य starts with त्.') },
    { h: 'When इट् has no chance', b: `<p>Even a सेट् root gets no इ if the suffix…</p><dl><dt>starts with a vowel</dt><dd>पठ् + अन → पठनम्</dd><dt>starts with य्</dt><dd>वि + हस् + य → विहस्य</dd><dt>is सार्वधातुक</dt><dd>तिङ् or शित्: पठ् + अ + ति → पठति</dd></dl>`, q: mc('Which suffix can give हस् its इ?', ['तुमुन्', 'ल्युट् (अन)', 'शतृ'], 'तुम् starts with त् and is आर्धधातुक.') }
  ] });
  if (typeof module !== 'undefined') module.exports = root.SAMASA;
})(typeof window !== 'undefined' ? window : globalThis);
