/* Lessons, part A. Card: {h, b (html), w (widget name), q (quick check)}.
   mc(question, [correct, ...wrong], why)   typ(question, answer or [answers], why) */
window.TOPICS = window.TOPICS || [];
window.mc = (q, o, why) => ({ t: 'mc', q, o, why });
window.typ = (q, a, why) => ({ t: 'in', q, a: [].concat(a), why });

TOPICS.push(
{ id: 'ashtadhyayi', n: '★', sa: 'अष्टाध्यायी', en: 'The book and its sūtras', cards: [
  { h: 'What you are really learning', b: `<p><b>पाणिनि</b> wrote the <b>अष्टाध्यायी</b>: about 4000 very short rules (<b>सूत्र</b>) that build correct Sanskrit. The name says it: <b>अष्ट</b> (eight) <b>अध्याय</b> (chapters), each with four <b>पाद</b>.</p><p>So <code>6.1.77</code> means chapter 6, quarter 1, rule 77.</p>`,
    q: mc('In sūtra number 1.4.54, what does the 4 stand for?', ['the पाद (quarter)', 'the अध्याय (chapter)', 'the rule number'], 'Numbers read chapter . quarter . rule.') },
  { h: 'Where to find what', b: `<ul class="ladder"><li><b>अध्याय 1–2</b> names and reading conventions</li><li><b>अध्याय 3</b> धातु + तिङ् and कृत्</li><li><b>अध्याय 4–5</b> प्रातिपदिक + सुँप् and तद्धित</li><li><b>अध्याय 6–8</b> changes to sounds, सन्धि</li></ul>`,
    q: mc('A सन्धि rule will most likely be in…', ['अध्याय 6–8', 'अध्याय 1–2', 'अध्याय 3'], 'Sound changes live in chapters 6 to 8.') },
  { h: 'The people after पाणिनि', b: `<p><b>वार्तिक</b> (additions, वररुचि / कात्यायन) → <b>महाभाष्य</b> (great commentary, पतञ्जलि) → <b>काशिका</b> (plain explanation with examples, जयादित्य and वामन).</p><p>Later <b>प्रक्रिया</b> books rearrange the sūtras by word-building: <b>प्रक्रियाकौमुदी</b> (रामचन्द्र), <b>सिद्धान्तकौमुदी</b> (भट्टोजि दीक्षित) and its short form <b>लघुसिद्धान्तकौमुदी</b> (वरदराज).</p>`,
    q: mc('Who wrote the महाभाष्य?', ['पतञ्जलि', 'वामन', 'वरदराज', 'भट्टोजि दीक्षित'], 'पतञ्जलि. काशिका is by जयादित्य and वामन.') },
  { h: 'Six jobs a sūtra can do', b: `<dl><dt>संज्ञा</dt><dd>gives a name</dd><dt>परिभाषा</dt><dd>says how to read other rules</dd><dt>विधि</dt><dd>orders a change</dd><dt>नियम</dt><dd>narrows another rule</dd><dt>अतिदेश</dt><dd>extends a rule to new cases</dd><dt>अधिकार</dt><dd>a heading that governs the rules under it</dd></dl>`,
    q: mc('A sūtra that only defines the word गुण is a…', ['संज्ञा-सूत्र', 'विधि-सूत्र', 'अधिकार-सूत्र'], 'It gives a name, so it is संज्ञा.') },
  { h: 'Reading a विधि rule', b: `<p>Ask three questions: <b>what</b> changes (स्थानी, written in <b>षष्ठी</b>), <b>into what</b> (आदेश or आगम, in <b>प्रथमा</b>), and <b>when</b> (निमित्त, often <b>सप्तमी</b> = “when this follows”).</p><p class="ex"><b>इकः यण् अचि</b><br>इक् (षष्ठी) → यण् (प्रथमा) when अच् follows (सप्तमी)</p><p>A change is one of three: <b>आदेश</b> (replace), <b>आगम</b> (insert), <b>लोप</b> (delete).</p>`,
    q: mc('In इको यणचि, which word is the स्थानी (the thing replaced)?', ['इकः', 'यण्', 'अचि'], 'The षष्ठी word, इकः, is what gets replaced.') },
  { h: 'अनुवृत्ति: borrowed words', b: `<p>To stay short, a sūtra often leaves words out and <b>carries them down</b> from an earlier sūtra. That is <b>अनुवृत्ति</b>.</p><p class="ex">हलन्त्यम् → (उपदेशे) हल् अन्त्यम् (इत्)</p><p>If a rule looks incomplete, look upward.</p>`,
    q: mc('एचोऽयवायावः does not say “when”. Where does अचि come from?', ['अनुवृत्ति from इको यणचि', 'It applies always', 'From the धातुपाठ'], 'अचि is carried down from the sūtra just before it.') }
] },

{ id: 'varnamala', n: '1', sa: 'वर्णमाला', en: 'The sounds and how they are made', cards: [
  { h: 'The families', b: `<p><b>स्वर</b> (vowels): अ आ इ ई उ ऊ ऋ ॠ ऌ ए ऐ ओ औ</p><p><b>अयोगवाह</b>: अनुस्वार (ं) and विसर्ग (ः)</p><p><b>व्यञ्जन</b>: 25 <b>वर्गीय</b> (क to म) + 8 <b>अवर्गीय</b> (य र ल व श ष स ह)</p><p>By manner: <b>स्पर्श</b> क–म, <b>अन्तस्थ</b> य र ल व, <b>ऊष्म</b> श ष स ह.</p>`,
    q: mc('य र ल व are called…', ['अन्तस्थ', 'ऊष्म', 'स्पर्श', 'अयोगवाह'], 'अन्तस्थ, the “in-between” sounds.') },
  { h: 'The 5×5 grid', b: `<p>Each row is a <b>वर्ग</b>, named by its first letter + उँ: <b>कुँ चुँ टुँ तुँ पुँ</b>. Press the buttons to see the classes light up.</p>`, w: 'grid',
    q: mc('What does टुँ stand for?', ['ट ठ ड ढ ण', 'only ट', 'त थ द ध न'], 'The उँ-form names the whole row.') },
  { h: 'Where each sound is made', b: `<p>Tap a place to see its sounds. The traditional lines begin like <b>अकुहविसर्जनीयानां कण्ठः</b>: अ, क-row, ह and विसर्ग are throat sounds.</p>`, w: 'mouth',
    q: mc('Where is ष made?', ['मूर्धा', 'तालु', 'दन्त'], 'ऋ, ट-row, र and ष are मूर्धन्य.') },
  { h: 'Joined consonants', b: `<p><b>संयुक्ताक्षर</b>: consonants with no vowel between them.</p><p class="ex">क् + ष = क्ष &nbsp; त् + र = त्र &nbsp; ज् + ञ = ज्ञ &nbsp; श् + र् + ई = श्री</p>`,
    q: typ('Type the conjunct ज् + ञ् + अ', 'ज्ञ', 'ज्ञ is ज् + ञ्.') },
  { h: 'Vowels come in 18 shades', b: `<p>Three switches multiply: <b>length</b> (ह्रस्व, दीर्घ, प्लुत) × <b>pitch</b> (उदात्त, अनुदात्त, स्वरित) × <b>nasal or not</b>.</p><ul><li>अ इ उ ऋ: 3×3×2 = <b>18</b></li><li>ऌ has no दीर्घ: <b>12</b></li><li>ए ऐ ओ औ have no ह्रस्व: <b>12</b></li></ul><p>So “अ” in a rule usually means all 18.</p>`,
    q: mc('How many variants does ए have?', ['12', '18', '9', '6'], 'No ह्रस्व form, so 2 × 3 × 2.') }
] },

{ id: 'pratyahara', n: '1b', sa: 'प्रत्याहार', en: 'Pāṇini’s shorthand for sound sets', cards: [
  { h: 'Fourteen lines, fourteen markers', b: `<p>The <b>माहेश्वर सूत्र</b> list the sounds in a clever order. The last consonant of each line (red) is only a <b>marker</b> (इत्). It is not part of the sound list.</p>`, w: 'pratyahara',
    q: mc('In अ इ उ ण्, what is ण्?', ['a marker (इत्)', 'a sound in the set', 'a vowel'], 'The line-end consonant only marks a boundary.') },
  { h: 'The recipe', b: `<p>Pick a <b>starting sound</b> and a <b>later marker</b>. The set = everything from the sound up to the marker, <b>skipping all markers</b>.</p><p class="ex">इक् = इ उ ऋ ऌ<br>यण् = य व र ल<br>अच् = all the vowels<br>हल् = all the consonants</p><p>Note: ण् appears twice. इण् and यण् use the second one (लण्).</p>`,
    q: typ('Type the प्रत्याहार that means “all vowels”.', ['अच्'], 'From अ up to च्.') },
  { h: 'A vowel means all its forms', b: `<p>इक् stands for इ उ ऋ ऌ <b>and every variant of each</b> (इ ई, उ ऊ, …). Likewise यण् includes nasal यँ वँ लँ.</p>`,
    q: mc('Does ई belong to इक् in a rule?', ['Yes, as a variant of इ', 'No, it is not listed'], 'A vowel in the list stands for its सवर्ण variants.') },
  { h: 'Useful sets to know', b: `<dl><dt>अक्</dt><dd>अ इ उ ऋ ऌ</dd><dt>एच्</dt><dd>ए ओ ऐ औ</dd><dt>एङ्</dt><dd>ए ओ</dd><dt>खर्</dt><dd>hard (कर्कश) consonants</dd><dt>हश्</dt><dd>soft (मृदु) consonants</dd><dt>झष्</dt><dd>4th letters: झ भ घ ढ ध</dd><dt>जश्</dt><dd>3rd letters: ज ब ग ड द</dd></dl>`,
    q: mc('Which set is the third letters of the वर्गs?', ['जश्', 'झष्', 'खर्', 'एच्'], 'जश् = ज ब ग ड द.') }
] },

{ id: 'karaka', n: '2', sa: 'कारक', en: 'Who does what in an action', cards: [
  { h: 'Start from the action', b: `<p>Every sentence turns around a <b>क्रिया</b> (action). The things that take part in it are <b>कारक</b>.</p><p class="warn">A कारक is a <b>real thing in the event</b>, not a word and not “subject/object” of a sentence. Look at what happens, not how it is said.</p>`,
    q: mc('“The mango was eaten by Meera.” Who is the कर्तृ?', ['Meera', 'the mango'], 'Meera does the eating, whatever the English sentence order.') },
  { h: 'कर्तृ and कर्म', b: `<p><b>कर्तृ</b>, the doer: <b>स्वतन्त्रः कर्ता</b> (1.4.54).</p><p><b>कर्म</b>, what the doer most wants to reach: <b>कर्तुरीप्सिततमं कर्म</b> (1.4.49). It is created (निर्वर्त्य), changed (विकार्य) or reached (प्राप्य).</p><p>Actions needing a कर्म are <b>सकर्मक</b> (eat, see). Others are <b>अकर्मक</b> (sleep, laugh).</p>`,
    q: mc('A potter makes a pot. The pot is which kind of कर्म?', ['निर्वर्त्य (created)', 'विकार्य (changed)', 'प्राप्य (reached)'], 'It did not exist before the action.') },
  { h: 'करण and अधिकरण', b: `<p><b>करण</b>, the most effective tool: <b>साधकतमं करणम्</b> (1.4.42).</p><p><b>अधिकरण</b>, the support of the doer or of the object: <b>आधारोऽधिकरणम्</b> (1.4.45). Place, <b>time</b>, and even a topic of interest (<b>विषयाधिकरण</b>).</p>`,
    q: mc('“He has devotion to the guru.” The guru here is…', ['अधिकरण (विषय)', 'करण', 'सम्प्रदान'], 'The thing a mental state is about is विषयाधिकरण.') },
  { h: 'सम्प्रदान', b: `<p>Appears only with certain actions:</p><ul><li>giving: the receiver (<b>कर्मणा यमभिप्रैति स सम्प्रदानम्</b> 1.4.32)</li><li>longing: what is longed for (<b>स्पृहेरीप्सितः</b> 1.4.36)</li><li>anger, malice, envy: the person it is aimed at (<b>क्रुधद्रुहेर्ष्यासूयार्थानां यं प्रति कोपः</b> 1.4.37)</li></ul>`,
    q: mc('“The mother is angry with the child.” The child is…', ['सम्प्रदान', 'कर्म', 'अपादान'], 'With anger verbs, the target is सम्प्रदान.') },
  { h: 'अपादान', b: `<p>The fixed point of a separation, and also:</p><ul><li>the leaf falls <b>from the tree</b></li><li>fear or protection: what is feared (<b>from the snake</b>)</li><li>birth: the source (<b>from the seed</b>)</li></ul><p>Six in all: कर्तृ, कर्म, करण, सम्प्रदान, अपादान, अधिकरण. A कर्तृ and अधिकरण are there in every action.</p>`,
    q: mc('“Curd is made from milk.” Milk is…', ['अपादान', 'करण', 'अधिकरण'], 'The source material of what is born is अपादान.') }
] },

{ id: 'prakriti', n: '3', sa: 'प्रकृति-प्रत्यय', en: 'Every word = base + suffix', cards: [
  { h: 'The machine', b: `<p><b>वाक्य</b> (sentence) is made of <b>पद</b> (finished words), and word order is free. A पद is built from a <b>प्रकृति</b> (base) and <b>प्रत्यय</b> (suffix), sometimes with an <b>उपसर्ग</b> in front.</p><p>Tap the circles.</p>`, w: 'graph',
    q: mc('What turns a base into a usable पद?', ['सुँप् or तिङ्', 'only कृत्', 'an उपसर्ग'], 'सुप्तिङन्तं पदम् (1.4.14).') },
  { h: 'Two kinds of प्रकृति', b: `<p><b>प्रातिपदिक</b>, a name for a thing: तरु, जल. <b>अर्थवदधातुरप्रत्ययः प्रातिपदिकम्</b> (1.2.45): has meaning, is not a धातु, not a प्रत्यय.</p><p><b>धातु</b>, a name for an action: पठ्, पा. <b>भूवादयो धातवः</b> (1.3.1): the list that begins with भू, the <b>धातुपाठ</b>.</p><p class="warn">A bare प्रकृति is never used in a sentence.</p>`,
    q: mc('Which is a धातु?', ['पठ्', 'तरु', 'जल'], 'पठ् names an action.') },
  { h: 'About the प्रातिपदिक', b: `<p><b>रूढ</b>: meaning comes from usage (वृक्ष). <b>निष्पन्न</b>: derived, meaning comes from its parts (नर्तक = नृत् + ष्वुन्).</p><p><b>लिङ्ग</b> is grammatical. <b>नियतलिङ्ग</b> words own their gender (दाराः “wife” is masculine!). <b>विशेष्यनिघ्न</b> words (adjectives) copy the gender of what they describe: सुन्दरः बालः, सुन्दरी बाला, सुन्दरं पुष्पम्.</p>`,
    q: mc('An adjective’s gender is decided by…', ['the word it describes', 'its own dictionary gender', 'the verb'], 'It is विशेष्यनिघ्न.') },
  { h: 'About the धातु', b: `<p><b>औपदेशिक</b>: listed in the धातुपाठ (about 2000). <b>आतिदेशिक</b>: built with a <b>सनादि</b> suffix: पठ् + णिच् → पाठि (make read), पा + सन् → पिपास (want to drink).</p><p>Also <b>सकर्मक</b> (पठ्, पा) or <b>अकर्मक</b> (भू, शीङ्). Listed meanings are not the only ones; उपसर्ग changes them.</p>`,
    q: mc('पिपास is which kind of धातु?', ['आतिदेशिक', 'औपदेशिक'], 'It is derived with सन्.') },
  { h: 'Which suffix goes where', b: `<dl><dt>सुँप् (21)</dt><dd>प्रातिपदिक → सुबन्त पद</dd><dt>तिङ् (18)</dt><dd>धातु → तिङन्त पद</dd><dt>कृत्</dt><dd>धातु → new प्रातिपदिक (गै → गायक)</dd><dt>तद्धित</dt><dd>प्रातिपदिक → new प्रातिपदिक (दन्त → दन्तिन्)</dd><dt>स्त्री</dt><dd>प्रातिपदिक → feminine (सिंह → सिंही)</dd><dt>सनादि</dt><dd>धातु or प्रातिपदिक → new धातु (यशस् → यशस्य)</dd></dl>`,
    q: mc('गै + ण्वुल् = गायक. ण्वुल् is a…', ['कृत्', 'तद्धित', 'तिङ्', 'सनादि'], 'Added to a धातु, gives a प्रातिपदिक.') }
] },

{ id: 'it', n: '4', sa: 'इत्', en: 'Tags that are read, used, then removed', cards: [
  { h: 'Why tags?', b: `<p>Pāṇini writes suffixes and roots with extra letters that act as <b>instructions</b>. The full taught form is the <b>उपदेश</b>. A tag letter is <b>इत्</b>, and <b>तस्य लोपः</b> (1.3.9) removes it.</p><p class="ex">उपदेश − इत् = what is actually used</p>`, w: 'it',
    q: mc('What happens to an इत् letter?', ['It is removed (लोप)', 'It becomes a vowel', 'It doubles'], 'तस्य लोपः. Its effect on the rules stays.') },
  { h: 'Tags anywhere or at the end', b: `<p><b>उपदेशेऽजनुनासिक इत्</b> (1.3.2): a nasal vowel (अँ इँ उँ) is इत्: सुँ → स्</p><p><b>हलन्त्यम्</b> (1.3.3): a final consonant is इत्: तिप् → ति</p><p><b>न विभक्तौ तुस्माः</b> (1.3.4): except in सुँप्/तिङ्, final त-row, स् and म् stay: भ्याम्, भिस्, तस्</p>`,
    q: mc('In भिस्, is the final स् an इत्?', ['No, न विभक्तौ तुस्माः', 'Yes, हलन्त्यम्'], 'It is a विभक्ति suffix ending in स्.') },
  { h: 'Tags at the start', b: `<p><b>आदिर्ञिटुडवः</b> (1.3.5): ञि, टु, डु at the start of a धातु: डुकृञ् → कृ</p><p><b>षः प्रत्ययस्य</b> (1.3.6): initial ष् of a suffix: ष्वुन् → वु</p><p><b>चुटू</b> (1.3.7): initial च-row or ट-row of a suffix: जस् → अस्</p><p><b>लशक्वतद्धिते</b> (1.3.8): initial ल्, श्, क-row, except in तद्धित: क्त → त, शप् → अ</p>`,
    q: typ('What remains of शप् after removing its इत्s?', 'अ', 'श् by लशक्वतद्धिते, प् by हलन्त्यम्.') },
  { h: 'Why the tag still matters', b: `<p>A removed tag leaves a label. A suffix with क् tag is called <b>कित्</b>, with ञ् tag <b>ञित्</b>, with ण् tag <b>णित्</b>. Those labels decide vowel changes later (कृदन्त and तद्धित).</p><p>For roots, the tags also tell whether it takes आत्मनेपद or परस्मैपद.</p>`,
    q: mc('क्त is called…', ['कित्', 'णित्', 'ञित्'], 'Its removed tag is क्.') }
] }
);
