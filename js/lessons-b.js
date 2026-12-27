/* Lessons, part B. */
TOPICS.push(
{ id: 'subanta', n: '5', sa: 'सुबन्त-पद', en: 'Nouns and their 21 endings', cards: [
  { h: 'The 21 endings', b: `<p>One sūtra lists them all (<b>4.1.2</b>): <b>सुँ औ जस् · अम् औट् शस् · टा भ्याम् भिस् · ङे भ्याम् भ्यस् · ङसिँ भ्याम् भ्यस् · ङस् ओस् आम् · ङि ओस् सुप्</b>.</p><p>From the first (सुँ) to the last letter (प्) they are named <b>सुँप्</b>, just like a प्रत्याहार. Seven rows = <b>विभक्ति</b>, three columns = <b>वचन</b> (एक, द्वि, बहु).</p>`,
    q: typ('Which सुँप् ending is तृतीया एकवचन?', 'टा', 'टा, then भ्याम्, भिस्.') },
  { h: 'See them on real words', b: `<p><b>सम्बोधन</b> (calling someone) uses the प्रथमा endings, so it is not an eighth विभक्ति. Only its singular usually looks different.</p><p>Pick a stem. Hide the forms and say them before revealing.</p>`, w: 'decl',
    q: mc('रामाभ्याम् can be…', ['तृतीया, चतुर्थी or पञ्चमी dual', 'only तृतीया dual', 'षष्ठी dual'], 'All three rows share भ्याम्.') },
  { h: 'Sort the stem first', b: `<p>The pattern depends on the <b>final sound</b> and the <b>gender</b>.</p><ul><li><b>अजन्त</b> (vowel end): राम, रमा, हरि, नदी, गुरु, पितृ, गो</li><li><b>हलन्त</b> (consonant end): वाच्, राज्, मरुत्, राजन्, दिश्, मनस्</li><li><b>सर्वनाम</b>: सर्व, तद्, यद्, एतद्, किम्, इदम्, अदस्, युष्मद्, अस्मद्, भवत्. They decline their own way. Some (सर्व “all”, पूर्व “earlier”) are not pronouns in English.</li></ul>`,
    q: mc('राजन् is…', ['हलन्त', 'अजन्त', 'सर्वनाम'], 'It ends in the consonant न्.') },
  { h: 'What to learn first', b: `<p>The class cites a count of a text with 40,000 words: <b>अकारान्त</b> words are far the most common, then इकारान्त and आकारान्त. Singular beats plural, and dual is rare. प्रथमा is the most frequent विभक्ति.</p><p>So: master <b>राम</b> and <b>फल</b> first.</p>`,
    q: typ('षष्ठी plural of राम', 'रामाणाम्', 'The न् turns into ण् after र्.') }
] },

{ id: 'tinganta', n: '6', sa: 'तिङन्त-पद', en: 'Verbs: गण, लकार and endings', cards: [
  { h: 'धातु + तिङ्', b: `<p><b>तिप् तस् झि · सिप् थस् थ · मिप् वस् मस् · त आताम् झ · थास् आथाम् ध्वम् · इट् वहि महिङ्</b> (<b>3.4.78</b>). Named <b>तिङ्</b> from ति…ङ्.</p><p>First nine = <b>परस्मैपद</b>, last nine = <b>आत्मनेपद</b>. Three <b>पुरुष</b> (प्रथम = he/she/it, मध्यम = you, उत्तम = I) × three <b>वचन</b>. No gender in verbs.</p>`, w: 'conj',
    q: mc('मध्यम पुरुष means…', ['you (second person)', 'he/she (third person)', 'I (first person)'], 'प्रथम is third person in this grammar.') },
  { h: 'Ten गण', b: `<p>Each root belongs to one of ten groups, and each group has its <b>विकरण</b> that sits between root and ending:</p><table class="mini"><tr><th>गण</th><th>विकरण</th><th>example</th></tr><tr><td>1 भ्वादि</td><td>शप्</td><td>भवति</td></tr><tr><td>2 अदादि</td><td>लुक् (dropped)</td><td>अत्ति</td></tr><tr><td>3 जुहोत्यादि</td><td>श्लु</td><td>जुहोति</td></tr><tr><td>4 दिवादि</td><td>श्यन्</td><td>दीव्यति</td></tr><tr><td>5 स्वादि</td><td>श्नु</td><td>सुनोति</td></tr><tr><td>6 तुदादि</td><td>श</td><td>तुदति</td></tr><tr><td>7 रुधादि</td><td>श्नम्</td><td>रुणद्धि</td></tr><tr><td>8 तनादि</td><td>उ</td><td>तनोति</td></tr><tr><td>9 क्र्यादि</td><td>श्ना</td><td>क्रीणाति</td></tr><tr><td>10 चुरादि</td><td>णिच्</td><td>चोरयति</td></tr></table>`,
    q: mc('तुदादि takes which विकरण?', ['श', 'श्यन्', 'श्नम्', 'शप्'], 'तुद् + श + ति = तुदति.') },
  { h: 'आत्मनेपद or परस्मैपद?', b: `<ul><li><b>अनुदात्तङित आत्मनेपदम्</b> (1.3.12): अनुदात्त-vowel tag or ङ् tag → <b>आत्मनेपदी</b> (एधँ, शीङ्)</li><li><b>स्वरितञितः कर्त्रभिप्राये क्रियाफले</b> (1.3.72): स्वरित or ञ् tag → <b>उभयपदी</b> (पच्, नी). Use आत्मनेपद when the result is for the doer</li><li><b>शेषात् कर्तरि परस्मैपदम्</b> (1.3.78): all the rest → <b>परस्मैपदी</b> (गम्, दृश्)</li></ul>`,
    q: mc('शीङ् has a ङ् tag, so it is…', ['आत्मनेपदी', 'परस्मैपदी', 'उभयपदी'], 'अनुदात्तङित आत्मनेपदम्.') },
  { h: 'Ten लकार = time and mood', b: `<dl><dt>लट्</dt><dd>present</dd><dt>लिट्</dt><dd>past nobody here saw</dd><dt>लुट्</dt><dd>future, not today</dd><dt>लृट्</dt><dd>future in general</dd><dt>लेट्</dt><dd>Vedic only</dd><dt>लोट्</dt><dd>order, request, wish</dd><dt>लङ्</dt><dd>past, before today</dd><dt>लिङ्</dt><dd>विधिलिङ् (should, may) and आशीर्लिङ् (blessing)</dd><dt>लुङ्</dt><dd>past in general</dd><dt>लृङ्</dt><dd>“if X had… then Y”</dd></dl><p>First six (लट्…लोट्) are <b>टित्</b>, last four <b>ङित्</b>.</p>`,
    q: mc('“May you live long” uses…', ['आशीर्लिङ्', 'लृट्', 'लङ्', 'लिट्'], 'A blessing is आशीर्लिङ् (लोट् can also do it).') },
  { h: 'सार्वधातुक vs आर्धधातुक', b: `<p><b>लट् लोट् लङ् विधिलिङ्</b> are <b>सार्वधातुक</b>: the गण’s विकरण appears, so forms differ by गण.</p><p>The other six are <b>आर्धधातुक</b>: no गण विकरण, all roots behave alike.</p>`,
    q: mc('In which लकार does the गण matter?', ['लङ्', 'लृट्', 'लिट्', 'लुङ्'], 'लङ् is सार्वधातुक.') },
  { h: 'What a तिङ् ending tells you', b: `<p>Person, number, and <b>one</b> of three things:</p><ul><li><b>कर्तृ</b> → कर्तरि: पठति</li><li><b>कर्म</b> → कर्मणि: पठ्यते (यक् + आत्मनेपद, even for परस्मैपदी roots)</li><li><b>भाव</b> (just the action, अकर्मक) → भावे: स्थीयते, always प्रथम singular</li></ul>`,
    q: typ('कर्मणि, लट्, प्रथम singular of पठ्', 'पठ्यते', 'पठ् + यक् + ते.') }
] },

{ id: 'subting', n: '7', sa: 'सुबर्थ · तिङ् अभिहित', en: 'Which विभक्ति, when the verb speaks', cards: [
  { h: 'Two jobs of a case ending', b: `<p>A सुँप् ending shows either a <b>कारक</b> meaning or a <b>कारक-भिन्न</b> (other) meaning. This lesson is the first kind.</p><p><b>अभिहित</b> = already expressed. <b>अनभिहित</b> = not yet expressed.</p>`,
    q: mc('अनभिहित means…', ['not yet expressed', 'not real', 'not a noun'], 'अभिहित = stated.') },
  { h: 'The golden rule', b: `<p><b>अनभिहिते</b> (2.3.1): give a role its special case ending <b>only if nothing else has expressed it</b>. Four things can express a role: <b>तिङ्, कृत्, तद्धित, समास</b>.</p><p>A role already expressed just gets <b>प्रथमा</b>.</p>`,
    q: mc('In बालः पठति, why is बालः प्रथमा?', ['तिङ् already expresses the कर्तृ', 'the doer always takes प्रथमा', 'because it is singular'], 'पठति says “the doer”, so nothing extra is needed.') },
  { h: 'Watch it switch', b: `<p>Change the voice and see which word gets प्रथमा.</p>`, w: 'voice',
    q: mc('In कर्मणि, the कर्तृ takes…', ['तृतीया', 'प्रथमा', 'द्वितीया', 'षष्ठी'], 'The verb expresses the कर्म, so the doer needs तृतीया.') },
  { h: 'The default chart', b: `<p>For an <b>unexpressed</b> role:</p><dl><dt>कर्तृ</dt><dd>तृतीया (2.3.18)</dd><dt>कर्म</dt><dd>द्वितीया (2.3.2)</dd><dt>करण</dt><dd>तृतीया (2.3.18)</dd><dt>सम्प्रदान</dt><dd>चतुर्थी (2.3.13)</dd><dt>अपादान</dt><dd>पञ्चमी (2.3.28)</dd><dt>अधिकरण</dt><dd>सप्तमी (2.3.36)</dd></dl><p>Special: with verbs of motion the कर्म may take चतुर्थी too: ग्रामं / ग्रामाय गच्छति (2.3.12).</p>`,
    q: mc('अपादान takes…', ['पञ्चमी', 'षष्ठी', 'चतुर्थी'], 'अपादाने पञ्चमी.') }
] },

{ id: 'krdanta', n: '8', sa: 'कृदन्त', en: 'Making nouns out of verbs', cards: [
  { h: 'धातु + कृत्', b: `<p>The result is a <b>प्रातिपदिक</b> that still carries the action, so it is also called a <b>कृदन्त क्रियापद</b>. A कृत् expresses <b>one</b> thing at a time: a कारक or <b>भाव</b> (the action), and a time: present, past, future or general.</p>`, w: 'krt',
    q: mc('What is भाव?', ['the action itself', 'the doer', 'the tool'], 'भाव = क्रिया.') },
  { h: 'The doer family (कर्तृ)', b: `<dl><dt>तृच्</dt><dd>कर्तृ, गन्तृ</dd><dt>ण्वुल् → अक</dt><dd>पाचक, गायक (7.1.1 युवोरनाकौ)</dd><dt>अच्</dt><dd>पचादि roots: चल</dd><dt>ल्यु → अन</dt><dd>नन्द्यादि: रमण, वर्धन</dd><dt>णिनि → इन्</dt><dd>ग्रह्यादि: ग्राहिन्</dd><dt>ष्वुन्</dt><dd>नर्तक, रजक, खनक</dd><dt>उ (after सन्)</dt><dd>पिपासु, जिज्ञासु</dd></dl>`,
    q: typ('One who reads aloud: पठ् + ण्वुल्', 'पाठक', 'ण्वुल् → अक with वृद्धि.') },
  { h: 'Doer with an उपपद', b: `<p>Some need a helper word in front:</p><dl><dt>अण्</dt><dd>कुम्भ + कृ → कुम्भकार</dd><dt>णिनि</dt><dd>habit: धर्मचारिन्</dd><dt>क</dt><dd>गो + दा → गोद</dd><dt>ट</dt><dd>वन + चर् → वनचर</dd><dt>ड</dt><dd>जल + जन् → जलज</dd><dt>खच्</dt><dd>प्रिय + वद् → प्रियंवद</dd><dt>क्विप्</dt><dd>शास्त्र + विद् → शास्त्रविद्</dd></dl>`,
    q: mc('जलज (“born in water”) uses…', ['ड', 'अण्', 'क्विप्'], 'जल + जन् + ड.') },
  { h: 'कृत्य: must, should, can', b: `<p><b>तव्य, तव्यत्, अनीयर्, यत्, ण्यत्, क्यप्</b> express the <b>कर्म</b> or <b>भाव</b>, with need, fitness or ability: कर्तव्य, गमनीय, देय, कार्य, दृश्य.</p><p>As कर्म they copy the gender of the object; as भाव they are neuter.</p>`,
    q: mc('“This must be done” is…', ['एतत् कर्तव्यम्', 'एतत् कुर्वत्', 'एतत् कारकम्'], 'तव्य is a कृत्य suffix.') },
  { h: 'Action nouns (भाव)', b: `<dl><dt>घञ्</dt><dd>masculine: पाठ, त्याग</dd><dt>अप्</dt><dd>masculine: स्तव, कर</dd><dt>अङ्</dt><dd>feminine: जरा, भिदा, प्रदा</dd><dt>क्तिन्</dt><dd>feminine: कृति, मति</dd><dt>युच्</dt><dd>feminine, after णिच् roots: चेतना, प्रार्थना</dd><dt>अ</dt><dd>feminine, after सन् etc: जिज्ञासा</dd></dl>`,
    q: mc('प्रार्थना and चेतना are…', ['feminine', 'masculine', 'neuter'], 'युच् gives feminine भाव words.') },
  { h: 'क्त्वा, ल्यप्, तुमुन्', b: `<p>These give <b>indeclinable</b> words.</p><p><b>क्त्वा</b>: an earlier action by the same doer: स्नात्वा खादति. With a prefix it becomes <b>ल्यप्</b>: आ + गम् → आगम्य.</p><p><b>तुमुन्</b>: (1) purpose: पठितुं गच्छति; (2) with wishing: भोक्तुम् इच्छति; (3) with शक्, ज्ञा, आरभ्, अर्ह्…: द्रष्टुं शक्नोति; also with काल, समय, वेला: स्नातुं कालः.</p>`,
    q: typ('With a prefix: आ + गम् + क्त्वा → ?', ['आगम्य', 'आगत्य'], 'क्त्वा becomes ल्यप् after a prefix (आगत्य is also correct).') },
  { h: 'क्त wears many hats', b: `<p>Usually <b>past</b>, expressing <b>कर्म</b> or <b>भाव</b>: श्रुतः नादः.</p><ul><li>with motion, अकर्मक, श्लिष्, शीङ्… it may mean the <b>doer</b> (3.4.72): गतः बालः</li><li>with stillness, motion, eating: the <b>place</b> (3.4.76): आसितम्</li><li>with wishing, knowing, worship: <b>present</b> time (3.2.188): मतः, पूजितः</li></ul><p><b>क्तवतुँ</b> is always past, always the doer: पठितवान्.</p>`,
    q: mc('In राज्ञां पूजितः, पूजितः refers to…', ['the present time', 'only the past', 'the future'], 'Worship-meaning roots take क्त in the present.') },
  { h: 'ल्युट्, शतृ, शानच्', b: `<p><b>ल्युट् → अन</b>: action (पठनम्, always neuter), <b>tool</b> (नयनम् the eye that leads), <b>place</b> (शयनः, the thing slept on).</p><p><b>शतृ</b> (परस्मै) पठत् · <b>शानच्</b> (आत्मने) वन्दमान = “-ing”. Add स्य for future: गमिष्यत्. With यक्, शानच् is passive: गम्यमान.</p>`,
    q: mc('गम्यमानः ग्रामः means…', ['the village being gone to', 'the village that is going', 'the village that went'], 'यक् + शानच् expresses the कर्म.') },
  { h: 'गुण, वृद्धि, or nothing', b: `<ol><li>Default: a final इक्, or a short इक् before the last letter, takes <b>गुण</b> (7.3.84, 7.3.86): नी → नेतृ, श्रु → श्रोतृ</li><li><b>ञित्/णित्</b> suffix: final vowel, or an अ before the last letter, takes <b>वृद्धि</b> (7.2.115, 7.2.116): नी → नायक, पठ् → पाठ</li><li><b>कित्/गित्/ङित्</b>: <b>neither</b> (क्ङिति च 1.1.5): नीत, कृति, श्रुत्वा</li></ol>`, w: 'derive',
    q: mc('Why is it नीत and not नेत?', ['क्त is कित्, so गुण is blocked', 'नी has no गुण', 'क्त is णित्'], 'क्ङिति च.') },
  { h: 'कृद्वृत्ति: unpacking the word', b: `<p>Say what the word means with a verb, matching the number:</p><p class="ex">गच्छति इति गन्ता<br>गायति इति गायकः<br>कुम्भं करोति इति कुम्भकारः<br>जले जायते इति जलजम्</p>`,
    q: typ('वृत्ति: ___ इति पाचकः (one verb)', 'पचति', 'पचति इति पाचकः.') },
  { h: 'वृत्ति for कर्म and भाव words', b: `<p>If the word expresses the <b>कर्म</b>, use the <b>कर्मणि</b> verb, in the number of the word it goes with:</p><p class="ex">गम्यते इति गन्तव्यः ग्रामः<br>वन्द्येते इति वन्दनीयौ रामलक्ष्मणौ<br>दृश्यन्ते इति दृश्याः देशाः</p><p>If it expresses <b>भाव</b>, the verb is always singular: चल्यते इति चलनीयम्.</p>`,
    q: mc('___ इति दृश्याः देशाः', ['दृश्यन्ते', 'पश्यन्ति', 'दृश्यते'], 'कर्मणि, plural like देशाः.') }
] },

{ id: 'subkrt', n: '9', sa: 'सुबर्थ · कृत् अभिहित', en: 'Cases around a कृदन्त', cards: [
  { h: 'The कृदन्त agrees with what it expresses', b: `<p>It takes that word’s gender, number and case. बालः <b>पठितवान्</b> / बाला <b>पठितवती</b> (expresses the doer). ग्रन्थः <b>पठितः</b> / कथा <b>पठिता</b> (expresses the object).</p>`,
    q: typ('कथा (feminine) has been read: कथा ___ (पठ् + क्त)', 'पठिता', 'It agrees with कथा.') },
  { h: 'The षष्ठी rule', b: `<p><b>कर्तृकर्मणोः कृति</b> (2.3.65): an unexpressed कर्तृ or कर्म of a कृदन्त takes <b>षष्ठी</b>: ग्रन्थस्य पाठकः, बालस्य शयनम्.</p><p>If both are unexpressed, the कर्म takes षष्ठी and the कर्तृ तृतीया (or optionally षष्ठी) (2.3.66): बालेन ग्रन्थस्य पठनम्.</p>`,
    q: typ('सूर्य (object) + दर्शनम्: ___ दर्शनम्', 'सूर्यस्य', 'षष्ठी by कर्तृकर्मणोः कृति.') },
  { h: 'When षष्ठी is blocked', b: `<p><b>न लोकाव्ययनिष्ठाखलर्थतृनाम्</b> (2.3.69): no षष्ठी with <b>शतृ, शानच्, उ, क्त, क्तवतुँ, क्त्वा, ल्यप्, तुमुन्, तृन्</b>. Use the normal तृतीया and द्वितीया.</p><p class="ex">बालः ग्रन्थं पठितवान्<br>बालेन ग्रन्थः पठितः<br>ग्रन्थं पठितुम्</p>`,
    q: mc('बालः ___ पठितवान्', ['ग्रन्थं', 'ग्रन्थस्य', 'ग्रन्थेन'], 'क्तवतुँ blocks षष्ठी.') },
  { h: 'With कृत्य the doer has a choice', b: `<p><b>कृत्यानां कर्तरि वा</b> (2.3.71): <b>मया</b> or <b>मम</b> कर्तव्यम्.</p><p>Every other role stays as usual: करण तृतीया, अपादान पञ्चमी, अधिकरण सप्तमी, whatever the कृत् is.</p>`,
    q: mc('“I must read” (the object is the book): ___ ग्रन्थः पठनीयः', ['मया or मम', 'अहं', 'माम्'], 'Both तृतीया and षष्ठी are allowed.') }
] },

{ id: 'bhinna', n: '10', sa: 'कारक-भिन्न सुबर्थ', en: 'Cases that are not about roles', cards: [
  { h: 'प्रथमा: the default', b: `<p><b>प्रातिपदिकार्थलिङ्गपरिमाणवचनमात्रे प्रथमा</b> (2.3.46): just the thing, its gender, measure and number. Use it when nothing else applies: द्रोणः व्रीहिः, द्वे फले.</p><p><b>सम्बोधने च</b> (2.3.47): calling: हे राम.</p><p>A <b>युक्त</b> word is one tied to a partner word. The partner decides its case.</p>`,
    q: mc('“O girl!” (बाला) is…', ['हे बाले', 'हे बाला', 'हे बालायाः'], 'सम्बोधन singular of आ-stems ends in ए.') },
  { h: 'द्वितीया', b: `<ul><li>unbroken time or distance (2.3.5): <b>मासम्</b> अधीते; <b>क्रोशं</b> कुटिला नदी</li><li><b>अन्तरा, अन्तरेण</b> (2.3.4): between, without</li><li><b>अभितः, परितः, समया, निकषा, हा, प्रति</b>: ग्रामम् अभितः</li><li>with a <b>कर्मप्रवचनीय</b> like अनु, उप, अभि (2.3.8): वृक्षम् अभि</li></ul>`,
    q: typ('गृह + परितः: ___ परितः वृक्षाः', 'गृहम्', 'परितः calls for द्वितीया.') },
  { h: 'तृतीया', b: `<ul><li><b>अपवर्गे तृतीया</b> (2.3.6): time or distance <b>with success</b>: मासेन अधीतः (learnt it in a month)</li><li><b>सहयुक्तेऽप्रधाने</b> (2.3.19): with सह, साकम्, सार्धम्: पित्रा सह</li><li><b>प्रकृत्यादि</b>: प्रकृत्या साधुः, सुखेन</li><li>a body part showing a defect (2.3.20): अक्ष्णा काणः; a sign (2.3.21): जटाभिः तापसः; a reason (2.3.23): अध्ययनेन वसति</li></ul>`,
    q: mc('मासं पठति vs मासेन पठितम्. The second says…', ['it was finished successfully', 'it is still going on', 'it happened last month'], 'अपवर्ग = completion with result.') },
  { h: 'चतुर्थी', b: `<ul><li><b>नमःस्वस्तिस्वाहास्वधालंवषड्योगाच्च</b> (2.3.16): गुरवे नमः, प्रजाभ्यः स्वस्ति, अलं = a match for</li><li><b>तादर्थ्य</b> (purpose): मुक्तये, कुण्डलाय हिरण्यम्</li><li><b>हित</b>: बालकाय हितं क्षीरम्</li></ul>`,
    q: typ('Salutation to Śiva: ___ नमः', 'शिवाय', 'नमः takes चतुर्थी.') },
  { h: 'पञ्चमी', b: `<ul><li>a quality as cause, not in feminine, optional (2.3.25): जाड्यात् / जाड्येन बद्धः</li><li><b>अन्यारादितरर्ते…</b> (2.3.29): अन्य, इतर, आरात्, ऋते, direction words: ज्ञानात् ऋते</li><li>a hidden “-ing having” (ल्यप्लोप): प्रासादात् प्रेक्षते = प्रासादम् आरुह्य प्रेक्षते</li></ul>`,
    q: mc('___ ऋते न सुखम् (धन)', ['धनात्', 'धनस्य', 'धनेन'], 'ऋते takes पञ्चमी.') },
  { h: 'सप्तमी, and picking one of a group', b: `<p><b>यस्य च भावेन भावलक्षणम्</b> (2.3.37): one action dates another: <b>सूर्ये अस्तं गते</b> गावः आगच्छन्ति.</p><p>Aim of an act when it is part of the object: <b>चर्मणि</b> द्वीपिनं हन्ति.</p><p><b>निर्धारण</b> (2.3.41): singling out from its own group: षष्ठी or सप्तमी: कवीनां / कविषु कालिदासः श्रेष्ठः. From a <b>different</b> group (2.3.42): पञ्चमी: गजेभ्यः हरिणाः शीघ्रतराः.</p>`,
    q: mc('“Gold is heavier than iron”: ___ सुवर्णं गुरुतरम्', ['लोहात्', 'लोहानाम्', 'लोहे'], 'Different group, so पञ्चमी विभक्ते.') },
  { h: 'षष्ठी: everything left over', b: `<p><b>षष्ठी शेषे</b> (2.3.50): any relation not covered elsewhere: ownership, kinship, parts.</p><p class="ex">रामस्य पुत्रः · मम पुस्तकम् · हरिणस्य शृङ्गम्</p>`,
    q: typ('“my book”: ___ पुस्तकम्', ['मम', 'मे'], 'षष्ठी of अस्मद्.') }
] },

{ id: 'sandhi', n: '11', sa: 'अच्-सन्धि', en: 'Vowels meeting vowels', cards: [
  { h: 'Play with it first', b: `<p>When a vowel ends one part and another begins the next, something has to give. Run the machine.</p>`, w: 'sandhi',
    q: mc('सन्धि here is between…', ['two vowels', 'two consonants', 'a vowel and a विसर्ग'], 'अच् = vowels.') },
  { h: 'इको यणचि (6.1.77)', b: `<p>इ उ ऋ ऌ → <b>य् व् र् ल्</b> before a vowel.</p><p class="ex">सु + आगतम् → स्वागतम्</p><p>Which of the four? <b>स्थानेऽन्तरतमः</b> (1.1.50): take the one closest in mouth place: इ (palate) → य् (palate).</p>`,
    q: typ('प्रति + एकम्', 'प्रत्येकम्', 'इ → य्.') },
  { h: 'एचोऽयवायावः (6.1.78)', b: `<p>ए ओ ऐ औ → <b>अय् अव् आय् आव्</b>, matched in order: <b>यथासंख्यमनुदेशः समानाम्</b> (1.3.10).</p><p class="ex">ने + अनम् → नयनम् · भो + अनम् → भवनम् · नै + अकः → नायकः</p>`,
    q: typ('पौ + अकः', 'पावकः', 'औ → आव्.') },
  { h: 'Three names to know', b: `<p><b>अदेङ् गुणः</b> (1.1.2): गुण = अ ए ओ<br><b>वृद्धिरादैच्</b> (1.1.1): वृद्धि = आ ऐ औ</p><p><b>तपरस्तत्कालस्य</b> (1.1.70): a vowel written with त् means only that length: <b>अत्</b> = short अ, <b>आत्</b> = long आ.</p><p><b>एकः पूर्वपरयोः</b> (6.1.84): an अधिकार: from here (6.1.85–111) <b>one</b> sound replaces both.</p>`,
    q: mc('गुण is…', ['अ ए ओ', 'आ ऐ औ', 'इ उ ऋ'], 'अदेङ् गुणः.') },
  { h: 'आद्गुणः (6.1.87)', b: `<p>अ/आ + इ उ ऋ → <b>ए ओ अर्</b>.</p><p class="ex">गण + ईशः → गणेशः · सूर्य + उदयः → सूर्योदयः · महा + ऋषिः → महर्षिः</p><p>The र् in अर् comes from <b>उरण् रपरः</b> (1.1.51): an अ-type substitute for ऋ always brings र्.</p>`,
    q: typ('वसन्त + ऋतुः', ['वसन्तर्तुः'], 'अ + ऋ → अर्.') },
  { h: 'वृद्धिरेचि (6.1.88)', b: `<p>अ/आ + ए ऐ → <b>ऐ</b>; + ओ औ → <b>औ</b>. An exception to आद्गुणः.</p><p class="ex">एक + एकम् → एकैकम् · महा + औषधिः → महौषधिः</p>`,
    q: typ('तदा + एव', 'तदैव', 'आ + ए → ऐ.') },
  { h: 'Effort: प्रयत्न', b: `<p>Same mouth place, different effort, different sound.</p><p><b>आभ्यन्तर</b> (inside): स्पृष्ट (क–म), ईषत्स्पृष्ट (य र ल व), विवृत (vowels), ईषद्विवृत (श ष स ह), संवृत (short अ in use).</p><p><b>बाह्य</b> (outside), eleven: विवार, श्वास, अघोष (hard); संवार, नाद, घोष (soft); अल्पप्राण, महाप्राण; उदात्त, अनुदात्त, स्वरित.</p>`,
    q: mc('The आभ्यन्तर-प्रयत्न of क to म is…', ['स्पृष्ट', 'विवृत', 'ईषत्स्पृष्ट'], 'Full contact.') },
  { h: 'सवर्ण (1.1.9)', b: `<p><b>तुल्यास्यप्रयत्नं सवर्णम्</b>: same mouth place <b>and</b> same inner effort.</p><p class="ex">अ, आ ✓ (कण्ठ, विवृत)<br>त्, ध् ✓ (दन्त, स्पृष्ट)<br>त्, ल् ✗ (effort differs)</p>`,
    q: mc('Are क् and ह् सवर्ण?', ['No: same place, different effort', 'Yes: both throat'], 'क is स्पृष्ट, ह is ईषद्विवृत.') },
  { h: 'अकः सवर्णे दीर्घः (6.1.101)', b: `<p>अ इ उ ऋ + a similar vowel → <b>one long vowel</b>.</p><p class="ex">विद्या + आलयः → विद्यालयः · कवि + इन्द्रः → कवीन्द्रः · भानु + उदयः → भानूदयः</p>`,
    q: typ('गिरि + ईशः', 'गिरीशः', 'इ + ई → ई.') },
  { h: 'एङः पदान्तादति (6.1.109)', b: `<p>ए/ओ at the <b>end of a finished word</b> + short अ → the ए/ओ stays and the अ disappears, marked <b>ऽ</b>.</p><p class="ex">हरे + अव → हरेऽव · को + अपि → कोऽपि</p><p>Inside a word it does not apply: ने + अनम् → नयनम्.</p>`,
    q: typ('ते + अत्र', ['तेऽत्र', 'तेत्र'], 'अ merges into ए.') }
] },

{ id: 'utsarga', n: '12', sa: 'उत्सर्ग-अपवाद', en: 'When two rules want the same spot', cards: [
  { h: 'One rule at a time', b: `<p>Only one विधि rule applies at a step. When two fit, the <b>specific</b> one (अपवाद) beats the <b>general</b> one (उत्सर्ग).</p><p><b>तक्र-कौण्डिन्य-न्याय</b>: “Serve curd to all the students.” “Serve buttermilk to कौण्डिन्य.” कौण्डिन्य gets buttermilk.</p>`,
    q: mc('The अपवाद is the rule with the…', ['smaller, more specific field', 'larger field', 'earlier number'], 'The subset wins over the whole set.') },
  { h: 'In सन्धि', b: `<table class="mini"><tr><th>general</th><th>exception</th><th>result</th></tr><tr><td>इको यणचि</td><td>अकः सवर्णे दीर्घः</td><td>यदि + इमे → यदीमे</td></tr><tr><td>एचोऽयवायावः</td><td>एङः पदान्तादति</td><td>वने + अत्र → वनेऽत्र</td></tr><tr><td>आद्गुणः</td><td>वृद्धिरेचि</td><td>तव + एव → तवैव</td></tr></table>`,
    q: mc('इति + इह: which applies?', ['अकः सवर्णे दीर्घः', 'इको यणचि'], 'Similar vowel follows, so the exception wins.') }
] },

{ id: 'taddhita', n: '13', sa: 'तद्धितान्त', en: 'Nouns made from nouns', cards: [
  { h: 'प्रातिपदिक + तद्धित', b: `<p>A new प्रातिपदिक with an added meaning (अध्याय 4–5). Main meanings: <b>अपत्य</b> (child of), <b>मत्वर्थ</b> (having), <b>भाव</b> (-ness), <b>कर्म</b> (work of), <b>अतिशय</b> (more, most), also समूह, पूरण, विकार.</p>`,
    q: mc('तद्धित suffixes are added to…', ['a प्रातिपदिक', 'a धातु', 'a finished verb'], 'कृत् go on धातु; तद्धित on प्रातिपदिक.') },
  { h: 'Child of', b: `<dl><dt>अण्</dt><dd>वैवस्वत, द्रौपदी, पाण्डव</dd><dt>इञ् (अ-stems)</dt><dd>दाशरथि, वारुणि, गार्गि</dd><dt>ढक् (feminine stems, ढ → एय)</dt><dd>कौन्तेय, वैनतेय, गाङ्गेय</dd></dl><p>वृत्ति: दशरथस्य अपत्यं पुमान् दाशरथिः.</p>`,
    q: typ('Son of गङ्गा (with ढक्)', 'गाङ्गेयः', 'आदि वृद्धि + एय.') },
  { h: 'Having', b: `<dl><dt>मतुप्</dt><dd>गोमान्, हनुमान्</dd><dt>म → व</dt><dd>after अ or म् (end or just before): गुणवान्, लक्ष्मीवान्, भास्वान्</dd><dt>इनि</dt><dd>योगी, प्राणी</dd><dt>ठन् (ठ → इक)</dt><dd>धनिक, दण्डिक</dd><dt>विनि</dt><dd>यशस्वी, मायावी, मेधावी</dd></dl>`,
    q: typ('“one who has knowledge” from ज्ञान (प्रथमा singular)', 'ज्ञानवान्', 'ज्ञान ends in अ, so म → व.') },
  { h: '-ness, work of, comparison', b: `<p><b>भाव</b>: त्व (always neuter) मनुष्यत्वम् · तल् (always feminine) मनुष्यता · ष्यञ् (neuter) मानुष्यम्, धैर्यम्.</p><p><b>कर्म</b>: कौशल्यम्, आधिपत्यम्, शैशवम्, शौचम्, मौनम्.</p><p><b>अतिशय</b>: two: तरप् / ईयसुन् (गुरुतर, गरीयस्); many: तमप् / इष्ठन् (गुरुतम, गरिष्ठ).</p>`,
    q: mc('“Heaviest of all” can be…', ['गरिष्ठ', 'गरीयस्', 'गुरुतर'], 'इष्ठन् and तमप् are superlative.') },
  { h: 'Indeclinables', b: `<dl><dt>तसिल्</dt><dd>from: यतः, ततः, इतः, कुतः</dd><dt>त्रल्</dt><dd>in: यत्र, तत्र, अत्र, कुत्र</dd><dt>थाल् / थमुँ</dt><dd>how: यथा, तथा, सर्वथा / कथम्, इत्थम्</dd><dt>दा</dt><dd>when: यदा, कदा, सर्वदा</dd><dt>धा</dt><dd>ways: एकधा, द्विधा, शतधा</dd></dl>`,
    q: typ('किम् + थमुँ: “how?”', 'कथम्', 'कथम् and इत्थम् use थमुँ.') },
  { h: 'मयट् and friends', b: `<p><b>मयट्</b>: made of (काष्ठमय), full of (जलमय), entirely (आनन्दमय).</p><p><b>वतुप्</b>: how much (यावत्, तावत्, कियत्) · <b>वति</b>: like (सज्जनवत्) · <b>इतच्</b>: arisen (पुष्पित, पण्डित)</p><p><b>च्वि</b>: becoming what it was not: कृष्णीभवति, शुचीकृतम् · <b>साति</b>: wholly: भस्मसात् · <b>तल्</b> for groups: जनता, बन्धुता</p>`,
    q: mc('शुक्लीकरोति means…', ['makes white what was not', 'is white', 'whiter'], 'च्वि = अभूततद्भाव.') },
  { h: 'Ordinals', b: `<p>प्रथम is on its own. <b>तीय</b>: द्वितीय, तृतीय. From चतुर् on, <b>डट्</b>, with inserts: थुक् (चतुर्थ, षष्ठ), मट् (पञ्चम, सप्तम, अष्टम, नवम, दशम). 11–19: एकादश, द्वादश. From 20, तमट् is optional (विंश / विंशतितम); it is required for 60, 70, 80, 90 and 100+ (षष्टितम, शततम).</p>`,
    q: typ('“sixth” (stem)', 'षष्ठ', 'षष् + थुक् + डट्.') },
  { h: 'Sound changes', b: `<ul><li><b>ञित्, णित्, कित्</b> suffix: the <b>first</b> vowel takes वृद्धि (7.2.117–118): रघु → राघव</li><li>final अ/इ drops before a vowel or य (<b>यस्येति च</b> 6.4.148): दशरथ → दाशरथ् + इ</li><li>final उ takes गुण (<b>ओर्गुणः</b> 6.4.146): रघु + अ → राघो + अ → राघव</li></ul>`, w: 'derive',
    q: typ('यदु + अण् (stem)', 'यादव', 'वृद्धि at the start, उ → ओ → अव्.') }
] }
);
