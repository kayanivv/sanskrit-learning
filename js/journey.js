/* The journey: chapters and stops. One new idea per stop; every stop is something to do. */
(function (root) {
  const K = root.ACTK, sh = K.shuffle, some = (a, n) => sh(a).slice(0, n);
  const say = (t, show, btn) => ({ k: 'say', t, show, btn });
  const pick = (q, o, why, s) => ({ k: 'pick', q, o, why, s });
  const type = (q, a, why, s) => ({ k: 'type', q, a, why, s });
  const build = (en, right, extra, why, s) => ({ k: 'build', en, right: right.split(' '), extra: extra.split(' '), why, s });
  const match = (q, pairs, why, s) => ({ k: 'match', q, pairs, why, s });
  const sort = (q, bins, items, why, n, s) => ({ k: 'sort', q, bins, items, why, n, s });
  const tag = (parts, left, o) => Object.assign({ k: 'tag', parts, left }, o);
  const paint = (name, start, it, nth, why) => ({ k: 'paint', name, start, it, nth, why });
  const forge = (w, v, n, o) => Object.assign({ k: 'forge', w, v, n }, o);
  const vforge = (verb, i, o) => Object.assign({ k: 'forge', verb, i }, o);
  const hit = (a, b, pada) => ({ k: 'collide', a, b, pada });
  const stage = (nouns, verb, start, goal, endings, en, why, o) => Object.assign({ k: 'stage', nouns, verb, start, goal, endings, en, why }, o);
  /* borrow from the drill pools, for variety on every visit */
  const pool = (t, re, n) => some((root.POOLS[t] || []).filter(q => re.test(q.id)), n).map(q => q.t === 'mc' ? pick(q.q, q.o, q.why) : type(q.q, q.a, q.why));
  const clash = (n, ...nums) => some(root.HAL.filter(h => nums.includes(h.n)), n).map(h => ({ k: 'clash', h }));
  const join = (n, ...nums) => some(root.HAL.filter(h => nums.includes(h.n)), n).map(h => type(`${h.a} + ${h.b}${h.opt ? ' (with the optional change)' : ''}`, h.out, `${h.x} → ${h.to}.`, h.n));
  const vis = (n, f) => some(root.VIS.filter(f), n), fate = (n, f) => vis(n, f).map(v => ({ k: 'fate', v }));
  const vjoin = (n, f) => vis(n, f).map(v => type(`${v.a} ${v.b ? '+ ' + v.b : '(then a pause)'}<br><small>${v.en}</small>`, v.out, root.VISARGA.why(v), v.n[v.n.length > 1 && v.n[0] === '8.2.66' ? 1 : 0]));
  const is = (...f) => v => f.includes(v.fate) && !v.o.pron;
  const chain = (id, o) => Object.assign({ k: 'forge', chain: id }, o);
  const duel = n => some(root.DUELS, n).map(([f, a, b, r]) => ({ k: 'duel', f, a, b, r }));
  const sentence = lv => { const s = root.PLAY.sentence(lv); return { k: 'build', en: s.en, right: s.right, extra: s.extra, why: s.verb.passive ? 'The verb speaks for the target, so the target takes प्रथमा and the doer takes तृतीया.' : 'The doer takes प्रथमा; every other role shows its own ending.' }; };
  const big = (...x) => `<div class="eq">${x.map(p => p === '+' || p === '→' ? `<i>${p}</i>` : `<b>${p}</b>`).join('')}</div>`;
  const lex = root.QD.lex, masc = Object.keys(lex).filter(k => lex[k].l === 'P');
  const forms = (v, n) => some(masc, n).map(k => lex[k].f[v - 1]);

  const M = root.SAMASA, sam = (n, f) => some(M.SAM.filter(f), n), of = (...k) => x => k.includes(x.k);
  const weld = (n, f) => sam(n, f).map(x => type(`Make one word: <b>${x.v}</b><br><small>${x.en}</small>`, x.w, `${x.v} → <b>${x.w}</b>.`, x.n));
  const others = (list, ok, n) => some([...new Set(list)].filter(y => y !== ok), n);
  /* untie one compound: who leads, which family, which branch */
  const untie = (n, f) => sam(n, x => f(x) && !['dg', 'ku'].includes(x.k)).map(x => {
    const sub = Object.keys(M.KIND).filter(k => M.KIND[k][0] === 1 && k !== x.k && (/^t\d/.test(x.k) ? /^t\d/.test(k) : !/^t\d/.test(k))), nm = k => M.KIND[k][1];
    return { k: 'trail', word: x.w, sub: `${x.v}<br>${x.en}`, s: x.n, why: `<b>${x.w}</b>: ${x.v}. ${x.kind}.`, gates: [
      { q: 'Whose meaning leads?', o: [M.LEAD[x.fam], ...M.LEAD.filter((_, i) => i !== x.fam)], no: 'Read the meaning again. What is it, in the end?' },
      { q: 'So which family?', o: [M.FAMILY[x.fam], ...M.FAMILY.filter((_, i) => i !== x.fam)], no: 'First leads: अव्ययीभाव. Last: तत्पुरुष. All: द्वन्द्व. An outsider: बहुव्रीहि.' },
      ...(x.fam === 1 ? [{ q: /^t\d/.test(x.k) ? 'Which case ending is hiding inside?' : 'Which branch of तत्पुरुष?', o: [nm(x.k), ...some(sub, 2).map(nm)], no: 'Look at the विग्रह.' }] : [])] }; });
  const cause = (n, o) => some(M.CAUSE.filter(x => !o || x.o === o), n).map(x => ({ k: 'build', en: x.en, right: x.c.split(' '), extra: [x.x], why: `${x.why}. So the old doer takes ${x.o === 2 ? 'द्वितीया' : 'तृतीया'}.`, s: x.o === 2 ? '1.4.52' : '2.3.18' }));
  const two = n => some(M.TWO, n).map(x => pick(`<b class="big">${x.t}</b><br>${x.en}<br>Which one is the <b>extra</b> कर्म?`, [x.extra, x.main], `You could also have said ${x.other}.`, '1.4.51'));
  const it = (n, t) => some(M.IT.filter(x => !t || x.t === t), n).map(x => type(`<b>${x.r}</b> + तुम्: “to ${x.en}”`, x.f, `${x.r} is ${M.ITN[x.t]}: ${x.f.join(' or ')}.`, x.t === 'S' ? '7.2.35' : x.t === 'A' ? '7.2.10' : '7.2.44'));

  const J = [
  { id: 'stage', name: 'The Theatre', sa: 'रङ्गः', hue: 18, blurb: 'Endings decide who does what.', stops: [
    { id: 'doer', name: 'Who eats whom?', t: 'karaka', acts: () => [
      say('In English, <b>order</b> tells you who does what. In Sanskrit the <b>ending</b> tells you. Let me show you on stage.', big('गजः', 'मूषकं', 'खादति') + '<p>the elephant eats the mouse</p>', 'Show me'),
      stage(['elephant', 'mouse'], 'eats', [1, 2], [2, 1], [1, 2], 'The mouse eats the elephant.', '<b>ः</b> marks the doer. <b>म्</b> marks the target. The mouse got the ः, so the mouse eats.'),
      stage(['lion', 'fish'], 'sees', [2, 1], [1, 2], [1, 2], 'The lion sees the fish.', 'सिंहः has ः: the doer.'),
      pick('<b class="big">गजं सिंहः पश्यति</b><br>Who is looking?', ['the lion', 'the elephant'], 'सिंहः has the ः. Word order changes nothing.'),
      sort('Doer or target?', ['doer', 'target'], [...forms(1, 5).map(f => [f, 0]), ...forms(2, 5).map(f => [f, 1])], 'ः = doer, म् = target.', 7),
      build('The horse sees the monkey.', 'अश्वः वानरम् पश्यति', 'अश्वम् वानरः', 'Doer: अश्वः. Target: वानरम्.')] },
    { id: 'roles', name: 'Roles have names', t: 'karaka', acts: () => [
      say('Pāṇini starts from the <b>event</b>, not the sentence. The things taking part in it are its <b>कारक</b>s. The doer is <b>कर्तृ</b>. What the doer is after is <b>कर्म</b>.'),
      pick('<b>स्वतन्त्रः कर्ता</b>: the कर्तृ is the one who acts…', ['independently', 'last', 'with a tool'], 'स्वतन्त्र = self-directed.', '1.4.54'),
      pick('“The mango was eaten by Meera.” Who is the कर्तृ?', ['Meera', 'the mango'], 'Look at the event. Meera does the eating, however you say it.', '1.4.54'),
      pick('कर्म is what the doer most wants to…', ['reach', 'avoid', 'stand on'], 'कर्तुरीप्सिततमं कर्म.', '1.4.49'),
      match('Match each कर्म with what happens to it', [['a pot is made', 'निर्वर्त्य: created'], ['wood is burnt', 'विकार्य: changed'], ['the moon is seen', 'प्राप्य: only reached']], 'Three kinds of target.'),
      ...pool('karaka', /:d:\d/, 2)] },
    { id: 'with', name: 'With what?', t: 'karaka', acts: () => [
      say('A tool gets its own ending: <b>एन</b>. This role is <b>करण</b>, the best helper of the action.', big('हस्तेन') + '<p>with the hand</p>'),
      stage(['king', 'fish', 'stick'], 'eats', [1, 2, 2], [1, 2, 3], [1, 2, 3], 'The king eats the fish with the stick.', 'दण्डेन: एन says “with”.', { s: '1.4.42' }),
      stage(['fish', 'king', 'fruit'], 'sees', [1, 2, 1], [2, 1, 3], [1, 2, 3], 'The king sees the fish with the fruit.', 'Silly, but the grammar is perfect: फलेन.', { s: '1.4.42' }),
      pick('Which word means “with the elephant”?', ['गजेन', 'गजम्', 'गजः'], 'एन = with.'),
      type('“with the horse” (अश्व)', 'अश्वेन', 'अश्व + एन-ending → अश्वेन.'),
      build('The boy eats the fruit with the hand.', 'बालः फलम् हस्तेन खादति', 'बालेन हस्तः', 'करण takes तृतीया.', '2.3.18')] },
    { id: 'where', name: 'In and from', t: 'karaka', acts: () => [
      say('Two place endings. <b>ए</b> = in or on (<b>अधिकरण</b>). <b>आत्</b> = away from (<b>अपादान</b>).', big('वने', 'वृक्षात्') + '<p>in the forest · from the tree</p>'),
      stage(['monkey', 'tree'], 'falls', [1, 7], [1, 5], [1, 5, 7], 'The monkey falls from the tree.', 'वृक्षात्: the fixed point it leaves.', { s: '2.3.28' }),
      stage(['lion', 'horse', 'house'], 'sees', [2, 1, 5], [1, 2, 7], [1, 2, 5, 7], 'The lion sees the horse in the house.', 'गृहे: the place that holds the action.', { s: '1.4.45' }),
      sort('In, or from?', ['in / on', 'from'], [...forms(7, 5).map(f => [f, 0]), ...forms(5, 5).map(f => [f, 1])], 'ए = in, आत् = from.', 7),
      pick('“The mouse is afraid <b>of the snake</b>.” Fear counts as…', ['अपादान (from)', 'अधिकरण (in)', 'करण (with)'], 'What you fear, you pull away from: सर्पात्.'),
      type('“from the village” (ग्राम)', 'ग्रामात्', 'आत् = from.', '2.3.28')] },
    { id: 'give', name: 'To, for, and of', t: 'karaka', acts: () => [
      say('<b>आय</b> = to or for the receiver (<b>सम्प्रदान</b>). <b>स्य</b> = of. “Of” links two things, so it is not a role in the action.', big('बालाय', 'नृपस्य') + '<p>to the boy · of the king</p>'),
      stage(['king', 'flower', 'elephant'], 'gives', [1, 2, 2], [1, 2, 4], [1, 2, 4], 'The king gives the flower to the elephant.', 'गजाय: the one the gift is meant for.', { s: '1.4.32' }),
      stage(['fish', 'elephant', 'king'], 'gives', [1, 2, 4], [4, 1, 2], [1, 2, 4], 'The elephant gives the king to the fish.', 'You just gave away a king. मत्स्याय: to the fish.', { s: '2.3.13' }),
      pick('“The mother is angry <b>with the child</b>.” In Sanskrit the child is…', ['सम्प्रदान', 'कर्म', 'करण'], 'Anger is aimed at someone, like a gift nobody wants.', '1.4.37'),
      type('“of the lion” (सिंह)', 'सिंहस्य', 'स्य = of.', '2.3.50'),
      match('Match ending and meaning', [['ेन', 'with'], ['ाय', 'to / for'], ['ात्', 'from'], ['स्य', 'of'], ['े', 'in / on']], 'Seven endings now carry a whole sentence.')] },
    { id: 'grand', name: 'Grand show', boss: 1, t: 'subting', acts: () => [
      say('Everything at once. Take your bow, director.', '', 'Curtain up'),
      stage(['horse', 'lion', 'mountain', 'stick'], 'sees', [2, 2, 2, 2], [1, 2, 5, 3], [1, 2, 3, 5, 7], 'The horse sees the lion with the stick from the mountain.', 'Four words, four roles, any order.'),
      sentence(3), sentence(4), sentence(4),
      sort('Name the case', ['प्रथमा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी'], [1, 2, 3, 4, 5, 6, 7].flatMap(v => forms(v, 2).map(f => [f, v - 1])), 'First to seventh, in the traditional order.', 8)] }
  ] },

  { id: 'sound', name: 'The Mouth', sa: 'वर्णमाला', hue: 190, blurb: 'Sounds, and Pāṇini’s secret code for them.', stops: [
    { id: 'place', name: 'Five places', t: 'varnamala', acts: () => [
      say('The alphabet is a tour of your mouth, back to front: throat, palate, roof, teeth, lips. Say <b>क च ट त प</b> slowly and feel it move.', big('क', 'च', 'ट', 'त', 'प')),
      match('Where is each one made?', [['क', 'throat · कण्ठ'], ['च', 'palate · तालु'], ['ट', 'roof · मूर्धा'], ['त', 'teeth · दन्त'], ['प', 'lips · ओष्ठ']], 'Each row of the grid has one home.'),
      sort('Send each sound home', ['कण्ठ', 'तालु', 'मूर्धा', 'दन्त', 'ओष्ठ'], [['ग', 0], ['ह', 0], ['ज', 1], ['य', 1], ['श', 1], ['इ', 1], ['ड', 2], ['र', 2], ['ष', 2], ['ऋ', 2], ['द', 3], ['ल', 3], ['स', 3], ['ब', 4], ['म', 4], ['उ', 4]], 'Vowels, semivowels and sibilants have homes too.', 10),
      ...pool('varnamala', /:d:st/, 3)] },
    { id: 'breath', name: 'Hard, soft, breathy', t: 'varnamala', acts: () => [
      say('In each row: 1 and 2 are <b>hard</b> (कर्कश), 3, 4, 5 are <b>soft</b> (मृदु). And 2 and 4 carry extra <b>breath</b> (महाप्राण). Put a hand on your throat: soft ones buzz.'),
      sort('Hard or soft?', ['कर्कश · hard', 'मृदु · soft'], [['क', 0], ['ख', 0], ['च', 0], ['ठ', 0], ['त', 0], ['प', 0], ['स', 0], ['ग', 1], ['घ', 1], ['ज', 1], ['ड', 1], ['द', 1], ['ब', 1], ['य', 1], ['ह', 1]], 'Soft ones buzz in the throat.', 9),
      sort('Little breath or much breath?', ['अल्पप्राण', 'महाप्राण'], [['क', 0], ['ग', 0], ['ज', 0], ['ट', 0], ['द', 0], ['प', 0], ['ख', 1], ['घ', 1], ['छ', 1], ['ध', 1], ['फ', 1], ['भ', 1]], '2nd and 4th have the puff of air.', 8),
      ...pool('varnamala', /:d:cl/, 3)] },
    { id: 'code', name: 'The secret code', t: 'pratyahara', acts: () => [
      say('Pāṇini lists all sounds in 14 lines. Each line ends in a <b>marker</b>. Name a first sound plus a later marker, and you have named everything between. Markers never count.', big('इ', '+', 'क्', '→', 'इक्') + '<p>इ उ ऋ ऌ</p>'),
      paint('इक्', 'इ', 'क्', 1), paint('अच्', 'अ', 'च्', 1, 'All the vowels'), paint('यण्', 'य', 'ण्', 1, 'The four semivowels'),
      pick('Pāṇini writes <b class="big">अच्</b>. He means…', ['all vowels', 'only अ', 'अ and च'], 'From अ up to the marker च्.'),
      type('Name the set: <b>ए ओ ऐ औ</b>', 'एच्', 'First sound ए, then the marker च्.')] },
    { id: 'code2', name: 'Codebreaker', boss: 1, t: 'pratyahara', acts: () => [
      paint('एच्', 'ए', 'च्', 1), paint('जश्', 'ज', 'श्', 1, 'The third letters'), paint('झष्', 'झ', 'ष्', 1, 'The fourth letters'), paint('खर्', 'ख', 'र्', 1, 'The hard ones'), paint('अक्', 'अ', 'क्', 1),
      ...pool('pratyahara', /:d:n/, 3)] },
    { id: 'savarna', name: 'Sound twins', t: 'sandhi', acts: () => [
      say('Two sounds are <b>सवर्ण</b> (twins) if they share the same <b>place</b> and the same <b>inner effort</b>. इ and ई are twins. त् and ल् share the teeth, but the effort differs.'),
      sort('Twins or not?', ['twins', 'not twins'], [['अ · आ', 0], ['इ · ई', 0], ['उ · ऊ', 0], ['त् · थ्', 0], ['क् · ग्', 0], ['त् · ल्', 1], ['क् · ह्', 1], ['इ · उ', 1], ['च् · श्', 1], ['प् · त्', 1]], 'Same place and same effort.', 8, '1.1.9'),
      pick('The full sūtra: तुल्य-आस्य-प्रयत्नं सवर्णम्. आस्य is the…', ['place in the mouth', 'effort', 'length'], 'आस्य: mouth. प्रयत्न: effort.', '1.1.9'),
      match('Find the twin', [['इ', 'ई'], ['उ', 'ऊ'], ['त्', 'द्'], ['प्', 'भ्'], ['च्', 'ज्']], 'Same row, same twins.', '1.1.9'),
      pick('Why are त् and ल् <b>not</b> twins? Both are made at the teeth.', ['their inner effort differs', 'their place differs', 'ल् is louder'], 'त् closes the mouth fully; ल् only touches lightly.', '1.1.9')] }
  ] },

  { id: 'tag', name: 'The Tag Workshop', sa: 'इत्', hue: 350, blurb: 'Letters that are read, used, then thrown away.', stops: [
    { id: 'tag1', name: 'Burst the last letter', t: 'it', acts: () => [
      say('Suffixes arrive with <b>tags</b> stuck on, like a price tag on a shirt. You read the tag, then rip it off. A tag is called <b>इत्</b>.', big('तिप्', '→', 'ति')),
      tag([['ति'], ['प्', '1.3.3']], 'ति'), tag([['स्'], ['उँ', '1.3.2']], 'स्', { note: 'This is the ending that becomes ः' }), tag([['सि'], ['प्', '1.3.3']], 'सि'),
      tag([['औ'], ['ट्', '1.3.3']], 'औ'), tag([['सु'], ['प्', '1.3.3']], 'सु'),
      pick('Which rule removes the tags in the end?', ['तस्य लोपः', 'हलन्त्यम्', 'चुटू'], 'लोप = disappearance.', '1.3.9')] },
    { id: 'tag2', name: 'The shield', t: 'it', acts: () => [
      say('Careful! In case and verb endings, a final <b>स्</b>, <b>म्</b> or त-row letter has a shield. It is real, not a tag. <b>न विभक्तौ तुस्माः</b>.', big('भिस्', '→', 'भिस्')),
      tag([['भि'], ['स्']], 'भिस्', { shield: 'स्' }), tag([['भ्या'], ['म्']], 'भ्याम्', { shield: 'म्' }), tag([['त'], ['स्']], 'तस्', { shield: 'स्' }), tag([['मि'], ['प्', '1.3.3']], 'मि'),
      sort('Is the last letter a tag?', ['tag', 'shielded'], [['तिप्', 0], ['औट्', 0], ['सुप्', 0], ['मिप्', 0], ['भिस्', 1], ['भ्याम्', 1], ['अम्', 1], ['ओस्', 1], ['मस्', 1]], 'स् and म् are shielded in endings.', 7, '1.3.4')] },
    { id: 'tag3', name: 'Front tags', t: 'it', acts: () => [
      say('Tags can sit at the front too. On a suffix, watch for a first letter from the <b>च-row or ट-row</b>, or <b>ल् श्</b> and the <b>क-row</b>.', big('जस्', '→', 'अस्')),
      tag([['ज्', '1.3.7'], ['अ'], ['स्']], 'अस्', { shield: 'स्' }), tag([['ट्', '1.3.7'], ['आ']], 'आ'), tag([['श्', '1.3.8'], ['अ'], ['स्']], 'अस्', { shield: 'स्' }), tag([['ङ्', '1.3.8'], ['ए']], 'ए'),
      tag([['श्', '1.3.8'], ['अ'], ['प्', '1.3.3']], 'अ'), tag([['ल्', '1.3.8'], ['यु'], ['ट्', '1.3.3']], 'यु', { note: 'Later यु turns into अन' })] },
    { id: 'tag4', name: 'Bomb squad', boss: 1, t: 'it', acts: () => [
      say('Roots have front tags as well: <b>ञि, टु, डु</b>. And a suffix can start with a tag <b>ष्</b>.'),
      tag([['डु', '1.3.5'], ['कृ'], ['ञ्', '1.3.3']], 'कृ', { note: 'The root “do”' }), tag([['ष्', '1.3.6'], ['वु'], ['न्', '1.3.3']], 'वु'), tag([['ण्', '1.3.7'], ['वु'], ['ल्', '1.3.3']], 'वु'), tag([['क्', '1.3.8'], ['त']], 'त'), tag([['घ्', '1.3.8'], ['अ'], ['ञ्', '1.3.3']], 'अ'),
      say('Why keep the tag’s memory? It becomes a <b>nickname</b>. क्त had क्, so it is <b>कित्</b>. ण्वुल् had ण्, so it is <b>णित्</b>. Nicknames decide what happens to the vowels later.'),
      sort('What nickname does it earn?', ['कित्', 'णित् / ञित्'], [['क्त', 0], ['क्त्वा', 0], ['क्तिन्', 0], ['ण्वुल्', 1], ['घञ्', 1], ['अण्', 1], ['इञ्', 1], ['ण्यत्', 1]], 'Read the tag, not the leftover.', 6)] }
  ] },

  { id: 'noun', name: 'The Noun Forge', sa: 'सुबन्त', hue: 38, blurb: 'Play sūtras as cards. Hammer out real words.', stops: [
    { id: 'ramah', name: 'Why रामः ends in ः', t: 'subanta', acts: () => [
      say('You already know <b>रामः</b>. Now see how it is <b>made</b>. Each sūtra is a card. Play the right card and the metal changes.', big('राम', '+', 'सुँ', '→', '?'), 'To the forge'),
      forge('राम', 1, 1, { guide: 1 }), forge('राम', 1, 1, { q: 'Again, without the glow: <b>रामः</b>' }),
      pick('Where does the ः come from?', ['स् → रुँ → र् → ः', 'it was always there', 'from अ'], 'सुँ loses its tag, स् turns to र्, र् turns to ः.', '8.3.15'),
      type('Same path: गज + सुँ', 'गजः', 'Every अ-stem doer works like this.', '8.2.66')] },
    { id: 'rama2', name: 'Target and pair', t: 'subanta', acts: () => [
      forge('राम', 2, 1, { q: 'Forge the target: <b>रामम्</b>' }), forge('राम', 1, 2, { q: 'Sanskrit has a <b>pair</b> form. Forge “two Rāmas”: <b>रामौ</b>' }), forge('राम', 1, 3, { q: 'Now many: <b>रामाः</b>' }),
      sort('One, two or many?', ['एक · one', 'द्वि · two', 'बहु · many'], [['गजः', 0], ['सिंहः', 0], ['नृपम्', 0], ['गजौ', 1], ['सिंहौ', 1], ['अश्वौ', 1], ['गजाः', 2], ['सिंहाः', 2], ['अश्वान्', 2], ['गजान्', 2]], 'ः one, ौ two, ाः many.', 8),
      type('“two lions” (सिंह), as doers', 'सिंहौ', 'सिंह + औ → सिंहौ.', '6.1.88')] },
    { id: 'rama3', name: 'Shape-shifting endings', t: 'subanta', acts: () => [
      say('After an अ-stem, some endings change completely. One card does three swaps: <b>टा → इन</b>, <b>ङसिँ → आत्</b>, <b>ङस् → स्य</b>.'),
      forge('राम', 3, 1, { guide: 1, q: 'Forge “with Rāma”: <b>रामेण</b>' }), forge('राम', 6, 1, { q: 'Forge “of Rāma”: <b>रामस्य</b>' }), forge('राम', 4, 1, { q: 'Forge “for Rāma”: <b>रामाय</b>' }),
      pick('Why रामे<b>ण</b> but गजे<b>न</b>?', ['the र् in राम bends न् into ण्', 'राम is a name', 'गज is short'], 'After र् or ष्, न् becomes ण्.', '8.4.2'),
      type('“with the king” (नृप)', 'नृपेण', 'ऋ counts too: न् → ण्.', '8.4.2')] },
    { id: 'rama4', name: 'Many of them', t: 'subanta', acts: () => [
      forge('राम', 7, 1, { q: 'Forge “in Rāma”: <b>रामे</b>' }), forge('राम', 7, 3, { q: 'Forge “among the Rāmas”: <b>रामेषु</b>' }), forge('राम', 6, 3, { q: 'Forge “of the Rāmas”: <b>रामाणाम्</b>' }),
      match('Match', [['गजैः', 'with elephants'], ['गजानाम्', 'of elephants'], ['गजेषु', 'among elephants'], ['गजाः', 'elephants (doers)']], 'Plural endings.'),
      ...pool('subanta', /:d:rama\d/, 3)] },
    { id: 'fem', name: 'Girls and fruits', t: 'subanta', acts: () => [
      say('Feminine words in <b>आ</b> follow रमा. Neuter words in <b>अ</b> follow फल: doer and target look the same, and the rest is just like राम.', big('रमा', 'रमाम्', 'रमया') + big('फलम्', 'फले', 'फलानि')),
      forge('रमा', 3, 1, { q: 'Forge “with Ramā”: <b>रमया</b>' }),
      sort('Whose family?', ['राम', 'रमा', 'फल'], [['बालः', 0], ['गजेन', 0], ['नृपौ', 0], ['सीता', 1], ['बालायाः', 1], ['मालाम्', 1], ['वनम्', 2], ['पुष्पाणि', 2], ['जलानि', 2]], 'Look at the ending and the family shows.', 8),
      ...pool('subanta', /:d:rama2\d/, 2), ...pool('subanta', /:d:phala\d/, 2)] },
    { id: 'zoo', name: 'Meet the odd ones', boss: 1, t: 'subanta', acts: () => [
      match('Doer forms that hide their stem', [['राजा', 'राजन्'], ['पिता', 'पितृ'], ['सः', 'तद्'], ['अहम्', 'अस्मद्'], ['त्वम्', 'युष्मद्']], 'The dictionary stem and the word can look quite different.'),
      forge('हरि', 7, 1, { q: 'Forge “in Hari”: <b>हरौ</b>' }),
      ...pool('subanta', /:d:hari\d/, 1), ...pool('subanta', /:d:(asmad|yushmad)\d/, 2), ...pool('subanta', /:d:(tad|kim)\d/, 2)] }
  ] },

  { id: 'verb', name: 'The Verb Engine', sa: 'तिङन्त', hue: 265, blurb: 'Person, number, time: one ending says it all.', stops: [
    { id: 'person', name: 'I, you, she', t: 'tinganta', acts: () => [
      say('A Sanskrit verb already contains its “I” or “you”. <b>मि</b> = I, <b>सि</b> = you, <b>ति</b> = he, she or it. Pāṇini counts from the far end: ति is <b>प्रथम</b>, first.', big('पठामि', 'पठसि', 'पठति')),
      sort('Who is doing it?', ['I', 'you', 'he / she'], [['गच्छामि', 0], ['खादामि', 0], ['हसामि', 0], ['गच्छसि', 1], ['पिबसि', 1], ['पश्यसि', 1], ['गच्छति', 2], ['ददाति', 2], ['पतति', 2]], 'मि I · सि you · ति he, she, it.', 8),
      type('“You read” (पठ्), one of you', 'पठसि', 'सि = you.'), type('“I go” (गम् → गच्छ)', 'गच्छामि', 'The अ grows long before मि.', '7.3.101'),
      pick('<b class="big">त्वं किं खादसि</b> means…', ['What are you eating?', 'What am I eating?', 'What is he eating?'], 'त्वम् and सि agree.')] },
    { id: 'many', name: 'Two and many', t: 'tinganta', acts: () => [
      say('Verbs also count: one, two, many. The verb must match its doer.', big('गजः पतति') + big('गजौ पततः') + big('गजाः पतन्ति')),
      match('Match doer and verb', [['सिंहः', 'धावति'], ['सिंहौ', 'धावतः'], ['सिंहाः', 'धावन्ति'], ['अहम्', 'धावामि'], ['वयम्', 'धावामः']], 'Number and person agree.'),
      type('“They (many) laugh” (हस्)', 'हसन्ति', 'न्ति = many of them.'), ...pool('tinganta', /:d:path(lat)/, 2),
      build('The boys go to the village.', 'बालाः ग्रामम् गच्छन्ति', 'गच्छति बालः ग्रामः', 'बालाः is plural, so गच्छन्ति.')] },
    { id: 'engine', name: 'Inside the engine', t: 'tinganta', acts: () => [
      say('Now build a verb. A root plus <b>लट्</b>, swapped for a real ending, with <b>शप्</b> slipped in the middle.', big('पठ्', '+', 'शप्', '+', 'तिप्')),
      vforge('path', 0, { guide: 1 }), vforge('path', 6, { q: 'Forge “I read”: <b>पठामि</b>' }), vforge('path', 2, { q: 'Forge “they read”: <b>पठन्ति</b>' }),
      pick('What is the job of शप्?', ['it links the root and the ending', 'it shows the past', 'it means “many”'], 'It leaves an अ behind: पठ् + अ + ति.', '3.1.68')] },
    { id: 'guna', name: 'Vowels power up', t: 'tinganta', acts: () => [
      say('A root ending in इ, उ or ऋ gets stronger before शप्. This strengthening is <b>गुण</b>: इ→ए, उ→ओ, ऋ→अर्.', big('भू', '→', 'भो', '→', 'भव')),
      vforge('bhu', 0, { guide: 1, q: 'Forge “is”: <b>भवति</b>' }), vforge('ji', 0, { q: 'Forge “wins”: <b>जयति</b>' }), vforge('smr', 0, { q: 'Forge “remembers”: <b>स्मरति</b>' }),
      match('गुण pairs', [['इ', 'ए'], ['उ', 'ओ'], ['ऋ', 'अर्']], 'अदेङ् गुणः.', '1.1.2'), type('नी (lead) → “he leads”', 'नयति', 'नी → ने → नय् + अ + ति.', '7.3.84')] },
    { id: 'time', name: 'Time machine', t: 'tinganta', acts: () => [
      say('Swap the <b>लकार</b> and you travel in time. लङ् puts an <b>अ</b> in front: past. लृट् puts <b>स्य</b> or <b>ष्य</b> inside: future.', big('अपठत्', 'पठति', 'पठिष्यति')),
      sort('When?', ['past · लङ्', 'now · लट्', 'later · लृट्'], [['अगच्छत्', 0], ['अभवत्', 0], ['अपठन्', 0], ['अवदत्', 0], ['गच्छति', 1], ['भवन्ति', 1], ['वदसि', 1], ['गमिष्यति', 2], ['भविष्यति', 2], ['वदिष्यामि', 2]], 'अ- past, -ष्य- future.', 9),
      type('“He read” (लङ्, one)', 'अपठत्', 'अ + पठ + त्.'), type('“I will read” (लृट्)', 'पठिष्यामि', 'पठ् + इष्य + आमि.'), ...pool('tinganta', /:d:(gam|bhu)(lan|lrt)/, 2)] },
    { id: 'mood', name: 'Do it! You should!', t: 'tinganta', acts: () => [
      say('<b>लोट्</b> gives orders and wishes: पठतु, let him read. <b>विधिलिङ्</b> gives advice: पठेत्, he should read.', big('पठ!', 'पठतु', 'पठेत्')),
      sort('Order, or advice?', ['लोट् · do it', 'विधिलिङ् · should'], [['पठतु', 0], ['गच्छन्तु', 0], ['भवतु', 0], ['वदानि', 0], ['पठेत्', 1], ['गच्छेयुः', 1], ['भवेत्', 1], ['वदेयम्', 1]], 'तु / न्तु: order. एत् / एयुः: advice.', 7),
      type('“You (one), go!” (गम्)', 'गच्छ', 'The bare stem is a command to one person.'),
      match('All the everyday लकारs', [['लट्', 'present'], ['लङ्', 'past, before today'], ['लृट्', 'future'], ['लोट्', 'order, wish'], ['लिट्', 'past nobody here saw']], 'लिट् is the storyteller’s past. You will meet it in the verse.')] },
    { id: 'atm', name: 'The other team', boss: 1, t: 'tinganta', acts: () => [
      say('Some roots play for a second team, <b>आत्मनेपद</b>: ते, से, ए instead of ति, सि, मि. The root’s tag decides the team.', big('लभते', 'लभसे', 'लभे')),
      sort('Which team?', ['परस्मैपद', 'आत्मनेपद'], [['पठति', 0], ['गच्छसि', 0], ['खादन्ति', 0], ['जयामि', 0], ['लभते', 1], ['सेवसे', 1], ['वन्दे', 1], ['मोदन्ते', 1]], 'ति-type or ते-type.', 7),
      pick('शीङ् carries the tag ङ्. So it is…', ['आत्मनेपदी', 'परस्मैपदी'], 'अनुदात्तङित आत्मनेपदम्.', '1.3.12'),
      ...pool('tinganta', /:d:(vand|labh|sev)(lat)/, 2), ...pool('tinganta', /:d:(kr|as|da)(lat)/, 2)] }
  ] },

  { id: 'sandhi', name: 'Collision Course', sa: 'अच्-सन्धि', hue: 145, blurb: 'Vowels crash. New sounds are born.', stops: [
    { id: 'dirgha', name: 'Twins merge', t: 'sandhi', acts: () => [
      say('Say “देव आलयः” fast. The two अ sounds melt into one long आ. Twin vowels always do that.', big('देव', '+', 'आलयः', '→', 'देवालयः')),
      hit('कवि', 'इन्द्रः'), hit('रत्न', 'आकरः'), hit('गुरु', 'उपदेशः'),
      type('मुनि + ईशः', 'मुनीशः', 'इ + ई → ई.', '6.1.101'), type('विद्या + आलयः', 'विद्यालयः', 'आ + आ → आ.', '6.1.101'),
      pick('Which rule merges twins?', ['अकः सवर्णे दीर्घः', 'आद्गुणः', 'इको यणचि'], 'सवर्ण = twin, दीर्घ = long.', '6.1.101')] },
    { id: 'gunas', name: 'अ meets a stranger', t: 'sandhi', acts: () => [
      say('When अ or आ meets इ, उ or ऋ, they meet in the middle: <b>ए, ओ, अर्</b>. You know this set already: it is गुण.', big('गण', '+', 'ईशः', '→', 'गणेशः')),
      hit('सूर्य', 'उदयः'), hit('रमा', 'ईशः'), hit('महा', 'ऋषिः'),
      type('पर + उपकारः', 'परोपकारः', 'अ + उ → ओ.', '6.1.87'), type('न + इच्छति', 'नेच्छति', 'अ + इ → ए.', '6.1.87'),
      pick('Split <b class="big">महोत्सवः</b>', ['महा + उत्सवः', 'महो + त्सवः', 'मह + ओत्सवः'], 'आ + उ → ओ.', '6.1.87')] },
    { id: 'vrddhi', name: 'Bigger still', t: 'sandhi', acts: () => [
      say('What if अ meets something already strong, like ए or ओ? It gets the strongest grade: <b>ऐ, औ</b>. That is <b>वृद्धि</b>.', big('सदा', '+', 'एव', '→', 'सदैव')),
      hit('एक', 'एकम्'), hit('महा', 'औषधिः'), hit('तव', 'ओजः'),
      match('Three strengths', [['इ → ', 'ए → ऐ'], ['उ → ', 'ओ → औ'], ['ऋ → ', 'अर् → आर्']], 'Plain, गुण, वृद्धि: a ladder.', '1.1.1'),
      sort('अ + … gives गुण or वृद्धि?', ['गुण', 'वृद्धि'], [['अ + इ', 0], ['आ + उ', 0], ['अ + ऋ', 0], ['आ + ई', 0], ['अ + ए', 1], ['आ + ओ', 1], ['अ + ऐ', 1], ['आ + औ', 1]], 'Strong partner, strongest result.', 7, '6.1.88')] },
    { id: 'yan', name: 'Slide into a glide', t: 'sandhi', acts: () => [
      say('इ, उ, ऋ before a <b>different</b> vowel turn into their gliding cousins <b>य् व् र्</b>. Say “इति आदि” fast and you will hear the य्.', big('इति', '+', 'आदि', '→', 'इत्यादि')),
      hit('प्रति', 'एकम्'), hit('सु', 'आगतम्'), hit('पितृ', 'आज्ञा'),
      type('यदि + अपि', 'यद्यपि', 'इ → य्.', '6.1.77'),
      pick('<b class="big">इकः यण् अचि</b>: “In place of इक्, यण्, when ___ follows”', ['a vowel', 'a consonant', 'nothing'], 'अचि: when अच् follows. You can now read a real sūtra.', '6.1.77'),
      pick('Why does इ become य् and not व्?', ['both are made at the palate', 'they look alike', 'य् comes first'], 'Pick the closest sound: स्थानेऽन्तरतमः.', '1.1.50')] },
    { id: 'ayav', name: 'Strong vowels crack open', t: 'sandhi', acts: () => [
      say('ए, ओ, ऐ, औ before a vowel crack into two: <b>अय्, अव्, आय्, आव्</b>.', big('ने', '+', 'अनम्', '→', 'नयनम्')),
      hit('भो', 'अनम्', false), hit('नै', 'अकः', false), hit('पौ', 'अकः', false),
      match('Match, in order', [['ए', 'अय्'], ['ओ', 'अव्'], ['ऐ', 'आय्'], ['औ', 'आव्']], 'First to first, second to second: यथासंख्यम्.', '1.3.10'),
      pick('Where did you see this before?', ['भो + अ + ति → भवति', 'राम + सुँ → रामः'], 'The verb engine uses the same rule.', '6.1.78')] },
    { id: 'purva', name: 'The swallow', t: 'sandhi', acts: () => [
      say('One exception. When ए or ओ ends a <b>finished word</b> and अ comes next, the अ is swallowed. We leave a scar: <b>ऽ</b>.', big('को', '+', 'अपि', '→', 'कोऽपि')),
      hit('हरे', 'अव'), hit('वने', 'अत्र'), type('ते + अपि', 'तेऽपि', 'अ is swallowed.', '6.1.109'),
      sort('Crack open or swallow?', ['अय् / अव्', 'ऽ'], [['ने + अनम् (inside a word)', 0], ['भो + अनम् (inside a word)', 0], ['शे + अनम् (inside a word)', 0], ['को + अयम् (two words)', 1], ['ते + अत्र (two words)', 1], ['वने + अस्मिन् (two words)', 1]], 'पदान्त: it must be the end of a finished word.', 5, '6.1.109')] },
    { id: 'judge', name: 'When rules fight', t: 'utsarga', acts: () => [
      say('“Serve curd to all the students. Serve buttermilk to कौण्डिन्य.” What does कौण्डिन्य get? Buttermilk! The <b>special</b> rule (अपवाद) beats the <b>general</b> one (उत्सर्ग).'),
      pick('मुनि + ईशः. Both fit: इको यणचि (any vowel) and अकः सवर्णे दीर्घः (only a twin). Who wins?', ['अकः सवर्णे दीर्घः', 'इको यणचि'], 'The narrower rule wins: मुनीशः.', '6.1.101'),
      pick('अ + ए: आद्गुणः (अ + any vowel) or वृद्धिरेचि (अ + ए ओ ऐ औ)?', ['वृद्धिरेचि', 'आद्गुणः'], 'The narrower one again.', '6.1.88'),
      ...pool('utsarga', /:d:\d/, 2), hit('मत', 'ऐक्यम्')] },
    { id: 'crash', name: 'Demolition derby', boss: 1, t: 'sandhi', acts: () => [
      ...some(root.PLAY.PAIRS, 3).map(r => ({ k: 'collide', a: r.a, b: r.b })), ...pool('sandhi', /:d:j/, 3),
      pick('Split <b class="big">सूर्योदयः</b>', ['सूर्य + उदयः', 'सूर्यो + दयः', 'सूर्य + ओदयः'], 'अ + उ → ओ.', '6.1.87'), pick('Split <b class="big">स्वागतम्</b>', ['सु + आगतम्', 'स्व + आगतम्', 'स + आगतम्'], 'उ → व्.', '6.1.77')] }
  ] },

  { id: 'voice', name: 'The Mirror', sa: 'अभिहित', hue: 215, blurb: 'Same event, seen from the other side.', stops: [
    { id: 'karmani', name: 'Flip the sentence', t: 'subting', acts: () => [
      say('A verb ending can speak for the <b>doer</b> or for the <b>target</b>. With <b>य</b> + ते it speaks for the target.', big('खादति', '→', 'खाद्यते') + '<p>eats → is eaten</p>'),
      stage(['lion', 'fish'], 'eats', [1, 3], [3, 1], [1, 3], 'The fish is eaten by the lion.', 'The verb already points at the fish, so it relaxes into प्रथमा. The doer now needs तृतीया.', { passive: 1, s: '3.1.67' }),
      stage(['moon', 'king'], 'sees', [3, 1], [1, 3], [1, 3], 'The moon is seen by the king.', 'नृपेण चन्द्रः दृश्यते.', { passive: 1, s: '2.3.18' }),
      sort('Whom does the verb speak for?', ['the doer', 'the target'], [['पठति', 0], ['खादति', 0], ['पश्यति', 0], ['लिखति', 0], ['पठ्यते', 1], ['खाद्यते', 1], ['दृश्यते', 1], ['लिख्यते', 1]], 'य + ते speaks for the target.', 7),
      sentence(5), sentence(5)] },
    { id: 'golden', name: 'The golden rule', t: 'subting', acts: () => [
      say('Now the most beautiful idea in the course. <b>अनभिहिते</b>: say a role with a case ending <b>only if nothing else has said it already</b>. Never say a thing twice.'),
      pick('In बालः पठति the doer has plain प्रथमा. Why?', ['ति already said “doer”', 'doers always take प्रथमा', 'बाल is short'], 'Said once is enough.', '2.3.1'),
      pick('In बालेन पठ्यते, who tells us बाल is the doer?', ['the ending एन', 'the verb'], 'The verb is busy speaking for the target, so the noun must say it.', '2.3.18'),
      match('A role nobody has mentioned takes…', [['कर्तृ, करण', 'तृतीया'], ['कर्म', 'द्वितीया'], ['सम्प्रदान', 'चतुर्थी'], ['अपादान', 'पञ्चमी'], ['अधिकरण', 'सप्तमी']], 'The whole case system in five lines.'),
      ...pool('subting', /:d:m\d/, 2)] },
    { id: 'bhave', name: 'Pure action', boss: 1, t: 'subting', acts: () => [
      say('Sleeping has no target. So what can the verb speak for? The <b>action itself</b>: भाव. It stays singular forever.', big('बालेन हस्यते') + '<p>there is laughing, by the boy</p>'),
      ...pool('subting', /:d:b\d/, 2), pick('गजैः ___ (many elephants laughing, भावे)', ['हस्यते', 'हस्यन्ते', 'हसन्ति'], 'The action is one, however many laugh.'),
      ...pool('subting', /:d:k\d/, 2), sentence(5)] }
  ] },

  { id: 'krt', name: 'The Word Factory', sa: 'कृदन्त', hue: 95, blurb: 'Turn any verb into a noun.', stops: [
    { id: 'doers', name: 'People who do things', t: 'krdanta', acts: () => [
      say('Add a <b>कृत्</b> suffix to a root and you get a noun. <b>ण्वुल्</b> leaves <b>अक</b> and <b>तृच्</b> leaves <b>तृ</b>: both mean “one who does”.', big('गै', '+', 'ण्वुल्', '→', 'गायक')),
      match('Who is it?', [['पाठक', 'one who reads'], ['नायक', 'one who leads'], ['लेखक', 'one who writes'], ['दर्शक', 'one who sees'], ['गायक', 'one who sings']], 'Root + अक.', '3.1.133'),
      type('श्रु (hear) + ण्वुल्', 'श्रावक', 'उ → औ → आव् + अक.', '7.2.115'), type('कृ + तृच्', 'कर्तृ', 'The very word कर्तृ is made this way.', '3.1.133'),
      pick('कुम्भकार = कुम्भ + कृ + अण्. He is…', ['a pot-maker', 'a pot', 'a pot-breaker'], 'कुम्भं करोति इति कुम्भकारः.')] },
    { id: 'done', name: 'Done!', t: 'krdanta', acts: () => [
      say('<b>क्त</b> means done, and speaks for the target: पठितः ग्रन्थः, the book that was read. <b>क्तवतुँ</b> speaks for the doer: पठितवान् बालः, the boy who read.'),
      sort('Speaks for the doer or the target?', ['doer · क्तवतुँ', 'target · क्त'], [['पठितवान्', 0], ['गतवान्', 0], ['कृतवती', 0], ['दृष्टवान्', 0], ['पठितः', 1], ['कृतम्', 1], ['लिखिता', 1], ['दृष्टः', 1]], 'वान् / वती: the doer.', 7, '3.2.102'),
      type('गम् + क्त', 'गत', 'The म् drops: गत.'), type('दृश् + क्त', 'दृष्ट', 'दृश् + त → दृष्ट.'),
      build('The book was read by the boy.', 'बालेन ग्रन्थः पठितः', 'बालः ग्रन्थम् पठितवान्', 'क्त speaks for the target, so the doer takes तृतीया.', '2.3.69')] },
    { id: 'chain', name: 'Having done, to do', t: 'krdanta', acts: () => [
      say('Chain actions without “and”. <b>क्त्वा</b>: having done. <b>तुमुन्</b>: in order to do. If the root has a prefix, क्त्वा becomes <b>ल्यप्</b>.', big('पठित्वा', 'पठितुम्', 'आगम्य')),
      sort('Before, or in order to?', ['having done', 'in order to'], [['गत्वा', 0], ['कृत्वा', 0], ['दृष्ट्वा', 0], ['आगम्य', 0], ['गन्तुम्', 1], ['कर्तुम्', 1], ['द्रष्टुम्', 1], ['पातुम्', 1]], 'त्वा / य before, तुम् purpose.', 7),
      build('Having read, the boy goes.', 'बालः पठित्वा गच्छति', 'पठितुम् बालम्', 'The earlier action takes क्त्वा.', '3.4.21'), build('The boy goes to read.', 'बालः पठितुम् गच्छति', 'पठित्वा बालेन', 'Purpose takes तुमुन्.', '3.3.10'),
      ...pool('krdanta', /:d:(गम्|पठ्|कृ|दृश्)[01]$/, 2)] },
    { id: 'must', name: 'Must, should, can', t: 'krdanta', acts: () => [
      say('<b>तव्य</b> and <b>अनीयर्</b> mean “to be done”. Heroes are to be praised, homework is to be finished.', big('कर्तव्य', 'करणीय')),
      type('गम् + तव्य', 'गन्तव्य', 'म् → न् before त.', '3.1.96'), type('दृश् + अनीयर्', 'दर्शनीय', 'गुण: ऋ → अर्.', '3.1.96'),
      pick('“I must read this book”: ___ ग्रन्थः पठनीयः', ['मया or मम', 'अहम्', 'माम्'], 'With कृत्य words the doer may take तृतीया or षष्ठी.', '2.3.71'),
      match('Action nouns', [['पाठ (घञ्)', 'masculine'], ['कृति (क्तिन्)', 'feminine'], ['पठन (ल्युट्)', 'neuter']], 'The suffix fixes the gender.')] },
    { id: 'gate', name: 'The vowel gate', t: 'krdanta', acts: () => [
      say('Remember nicknames? At the gate stands a guard. <b>णित् / ञित्</b>: vowels go to full power (वृद्धि). <b>कित् / ङित्</b>: gate shut, no change. Everyone else: गुण.', big('नायक', 'नेतृ', 'नीत')),
      sort('What does the gate do to नी?', ['वृद्धि', 'गुण', 'shut'], [['नी + ण्वुल्', 0], ['नी + घञ्', 0], ['नी + तृच्', 1], ['नी + तव्य', 1], ['नी + तुमुन्', 1], ['नी + क्त', 2], ['नी + क्त्वा', 2], ['नी + क्तिन्', 2]], 'Read the tag: ण् / ञ् full power, क् shut.', 7, '1.1.5'),
      pick('Why कृत and not कर्त?', ['क्त is कित्: the gate is shut', 'ऋ never changes'], 'क्ङिति च.', '1.1.5'), type('कृ + क्तिन् (action noun)', 'कृति', 'Gate shut: ऋ stays.', '1.1.5'), type('कृ + ण्वुल्', 'कारक', 'Full power: ऋ → आर्. And there is our word कारक!', '7.2.115')] },
    { id: 'of', name: 'The reader of the book', boss: 1, t: 'subkrt', acts: () => [
      say('With a कृदन्त, an unspoken doer or target takes <b>षष्ठी</b>: ग्रन्थस्य पाठकः, reader <b>of</b> the book. But क्त, क्त्वा, तुमुन्, शतृ refuse it: ग्रन्थं पठितुम्.'),
      pick('___ कर्ता (maker of the pot)', ['घटस्य', 'घटम्', 'घटेन'], 'कर्तृकर्मणोः कृति.', '2.3.65'), pick('___ पठितवान् (he read the book)', ['ग्रन्थम्', 'ग्रन्थस्य'], 'क्तवतुँ refuses षष्ठी.', '2.3.69'),
      ...pool('subkrt', /:d:\d/, 3), ...pool('krdanta', /:d:vr/, 2)] }
  ] },

  { id: 'extra', name: 'Side Streets', sa: 'कारक-भिन्न', hue: 320, blurb: 'Little words that demand a case.', stops: [
    { id: 'saha', name: 'Bossy little words', t: 'bhinna', acts: () => [
      say('Some words choose the case of their partner, whatever the meaning. <b>सह</b> wants तृतीया. <b>नमः</b> wants चतुर्थी. <b>ऋते</b> wants पञ्चमी.', big('रामेण सह', 'शिवाय नमः')),
      match('Who demands what?', [['सह', 'तृतीया'], ['नमः, स्वस्ति', 'चतुर्थी'], ['परितः, अभितः', 'द्वितीया'], ['ऋते, अन्य', 'पञ्चमी']], 'Learn them as pairs.'),
      type('Salutation to गणेश: ___ नमः', 'गणेशाय', 'नमः → चतुर्थी.', '2.3.16'), type('“with the friend” (बाल): ___ सह', 'बालेन', 'सह → तृतीया.', '2.3.19'), ...pool('bhinna', /:d:\d/, 3)] },
    { id: 'timebox', name: 'For a month, in a month', t: 'bhinna', acts: () => [
      say('<b>मासम्</b> पठति: he studies the whole month, no break. <b>मासेन</b> पठितम्: done and learnt within a month. One ending says “success”.'),
      pick('“He finished the book in a month.”', ['मासेन', 'मासम्'], 'अपवर्गे तृतीया: finished with success.', '2.3.6'), pick('“The river is crooked for a whole क्रोश.”', ['क्रोशम्', 'क्रोशेन', 'क्रोशे'], 'Unbroken distance takes द्वितीया.', '2.3.5'),
      pick('<b>सूर्ये अस्तं गते</b> गावः आगच्छन्ति. The सप्तमी says…', ['when the sun had set', 'in the sun', 'to the sun'], 'One action dates another.', '2.3.37')] },
    { id: 'best', name: 'Best of all', boss: 1, t: 'bhinna', acts: () => [
      say('Picking one out of its <b>own</b> group: षष्ठी or सप्तमी. Comparing with a <b>different</b> group: पञ्चमी.', big('कवीनां श्रेष्ठः', 'गजात् गुरुतरः')),
      pick('कालिदास is the best <b>among poets</b>:', ['कवीनाम् or कविषु', 'कविभ्यः', 'कवीन्'], 'He is one of them.', '2.3.41'), pick('Gold is heavier <b>than iron</b>:', ['लोहात्', 'लोहस्य', 'लोहे'], 'Gold is not iron.', '2.3.42'),
      pick('In our verse: <b>वाग्विदां वरम्</b>', ['best among the masters of speech', 'better than speech', 'a gift of speech'], 'वाग्विदाम् is षष्ठी plural. One more word of the verse is yours.', '2.3.41'), ...pool('bhinna', /:d:\d/, 3)] }
  ] },

  { id: 'tad', name: 'Family Tree', sa: 'तद्धित', hue: 5, blurb: 'Nouns that grow out of nouns.', stops: [
    { id: 'child', name: 'Child of', t: 'taddhita', acts: () => [
      say('Arjuna is <b>पाण्डव</b>, child of पाण्डु. A <b>तद्धित</b> suffix makes a new noun from a noun, and the first vowel swells up: प<b>ा</b>ण्डव.', big('दशरथ', '+', 'इञ्', '→', 'दाशरथि')),
      match('Whose child?', [['दाशरथि', 'दशरथ'], ['राघव', 'रघु'], ['कौन्तेय', 'कुन्ती'], ['पाण्डव', 'पाण्डु'], ['वासुदेव', 'वसुदेव']], 'अण्, इञ् or ढक्.', '4.1.92'),
      type('यदु + अण् (stem)', 'यादव', 'First vowel swells; उ → ओ → अव्.', '6.4.146'), type('गङ्गा + ढक् (stem)', 'गाङ्गेय', 'Mothers take ढक् → एय.', '4.1.120'),
      pick('Why does the first vowel swell?', ['the suffix is णित्, ञित् or कित्', 'names are special'], 'Nicknames again.', '7.2.117')] },
    { id: 'have', name: 'The one who has', t: 'taddhita', acts: () => [
      say('<b>मतुप्</b>, <b>इनि</b>, <b>विनि</b>: “having”. बुद्धिमान् has sense, धनी has wealth, <b>तपस्वी</b> has तपस्, austerity.', big('तपस्', '+', 'विनि', '→', 'तपस्वी')),
      match('He has…', [['धनवान्', 'wealth'], ['बुद्धिमान्', 'sense'], ['यशस्वी', 'fame'], ['तपस्वी', 'austerity'], ['योगी', 'yoga']], 'मान्, वान्, ई, वी.', '5.2.94'),
      pick('Why धन<b>वान्</b> but बुद्धि<b>मान्</b>?', ['after अ, म becomes व', 'धन is neuter'], 'मादुपधायाश्च…', '8.2.9'), type('गुण + मतुप् (doer, one)', 'गुणवान्', 'गुण ends in अ, so व.', '8.2.9')] },
    { id: 'ness', name: 'Kindness, softness', t: 'taddhita', acts: () => [
      say('<b>त्व</b> is always neuter, <b>ता</b> always feminine. Both mean “-ness”.', big('मनुष्यत्वम्', 'मनुष्यता')),
      type('गुरु + त्व (doer, one)', 'गुरुत्वम्', 'गुरुत्वम्: heaviness. Also the modern word for gravity!', '5.1.119'), type('लघु + तल् (doer, one)', 'लघुता', 'Lightness.', '5.1.119'),
      sort('More, or most?', ['of two: more', 'of many: most'], [['लघुतर', 0], ['गुरुतर', 0], ['गरीयस्', 0], ['लघुतम', 1], ['गुरुतम', 1], ['गरिष्ठ', 1]], 'तर / ईयस् more, तम / इष्ठ most.', 6)] },
    { id: 'little', name: 'Where, when, how', boss: 1, t: 'taddhita', acts: () => [
      match('Question words', [['कुत्र', 'where'], ['कदा', 'when'], ['कथम्', 'how'], ['कुतः', 'from where']], 'त्र place, दा time, थम् manner, तः from.'),
      match('And their answers', [['तत्र', 'there'], ['तदा', 'then'], ['तथा', 'that way'], ['ततः', 'from there']], 'Same tails, new heads.'),
      sort('Sort by tail', ['place', 'time', 'manner'], [['यत्र', 0], ['सर्वत्र', 0], ['अत्र', 0], ['यदा', 1], ['सर्वदा', 1], ['एकदा', 1], ['यथा', 2], ['सर्वथा', 2], ['इत्थम्', 2]], 'त्र · दा · था.', 7), ...pool('taddhita', /:d:\d/, 4)] }
  ] },

  { id: 'hal', name: 'Consonant Clash', sa: 'हल्-सन्धि', hue: 280, blurb: 'Consonants pull, soften, harden and copy each other.', stops: [
    { id: 'pull', name: 'The magnet', t: 'hal', acts: () => [
      say('Say “तत् चित्रम्” fast. Your tongue is already heading for च, so त् goes there early. <b>Neighbours pull.</b>', big('तत्', '+', 'चित्रम्', '→', 'तच्चित्रम्')),
      ...clash(3, '8.4.40'),
      say('The ट-row pulls just as hard. And the pull works in <b>both</b> directions.', big('कृष्', '+', 'तः', '→', 'कृष्टः')),
      ...clash(3, '8.4.41'),
      sort('Which row do they end up in?', ['च-row', 'ट-row'], [['स् + च', 0], ['त् + ज', 0], ['च् + न', 0], ['न् + ज', 0], ['ष् + त', 1], ['स् + ट', 1], ['द् + ड', 1], ['ष् + थ', 1]], 'श्/च-row pulls to the palate, ष्/ट-row to the roof.', 6, '8.4.41'),
      pick('Why is it प्रश्नः and not प्रश्ञः?', ['after श्, the त-row stays put', 'न never changes', 'it is a mistake'], 'शात् (8.4.44) is a brake on the magnet.', '8.4.44')] },
    { id: 'soft', name: 'Soft landing', t: 'hal', acts: () => [
      say('A stop at the <b>end of a word</b> relaxes into the soft one of its row: क्→ग्, ट्→ड्, त्→द्, प्→ब्.', big('जगत्', '+', 'ईशः', '→', 'जगदीशः')),
      ...clash(3, '8.2.39'), ...join(2, '8.2.39'),
      match('Relax each one', [['क्', 'ग्'], ['च्', 'ज्'], ['ट्', 'ड्'], ['त्', 'द्'], ['प्', 'ब्']], 'First to third in the row: जश्.', '8.2.39'),
      say('Inside a word it happens too, if a soft stop follows. ध् + ध is hard to say, so it becomes द् + ध.', big('बुध्', '+', 'धिः', '→', 'बुद्धिः')),
      ...clash(2, '8.4.53')] },
    { id: 'hard', name: 'Hard stop', t: 'hal', acts: () => [
      say('Now the opposite. Before a <b>hard</b> sound, a stop turns hard: the 1st of its row.', big('सद्', '+', 'कारः', '→', 'सत्कारः')),
      ...clash(3, '8.4.55'), ...join(1, '8.4.55'),
      sort('What does the final द् do?', ['turns hard → त्', 'stays soft'], [['तद् + पुस्तकम्', 0], ['तद् + फलम्', 0], ['तद् + कार्यम्', 0], ['तद् + सर्वम्', 0], ['तद् + धनम्', 1], ['तद् + गृहम्', 1], ['तद् + अपि', 1], ['तद् + वनम्', 1]], 'Only खर् (hard sounds) harden it.', 7, '8.4.55'),
      pick('You stop talking after the word वाग्. What may you say?', ['वाक् or वाग्, both fine', 'only वाग्', 'only वाक्'], 'At a pause it is your choice: वाऽवसाने.', '8.4.56')] },
    { id: 'chok', name: 'च turns to क', t: 'hal', acts: () => [
      say('वच् (speak) gives व<b>क्</b>ति. The च-row jumps back to the क-row before most consonants, and at the end of a word.', big('वच्', '+', 'ति', '→', 'वक्ति')),
      ...clash(3, '8.2.30'),
      match('Partners', [['च्', 'क्'], ['ज्', 'ग्'], ['वाच्', 'वाक्'], ['युज्', 'युग्']], 'Same seat, new row.', '8.2.30'),
      chain('bhukta', { guide: 1, q: 'Build <b>भुक्त</b>: eaten' }),
      type('मुच् + त (stem)', 'मुक्त', 'च् → क्.', '8.2.30')] },
    { id: 'nose', name: 'Through the nose', t: 'hal', acts: () => [
      say('A nasal is coming. The stop before it may go nasal as well, <b>in its own row</b>.', big('जगत्', '+', 'नाथः', '→', 'जगन्नाथः')),
      ...clash(3, '8.4.45'),
      say('<b>ं</b> is a chameleon. It looks at the next sound and becomes the nasal of that row.', big('अं', '+', 'कः', '→', 'अङ्कः')),
      ...clash(3, '8.4.58'),
      match('What does ं become before…', [['ग', 'ङ्'], ['ज', 'ञ्'], ['ड', 'ण्'], ['द', 'न्'], ['भ', 'म्']], 'परसवर्ण: similar to what follows.', '8.4.58'),
      pick('Which is correct?', ['संगमः and सङ्गमः', 'only संगमः', 'only सङ्गमः'], 'At the end of a word (सम्) the change is optional.', '8.4.59'),
      ...clash(1, '8.3.24')] },
    { id: 'copy', name: 'Copycats', t: 'hal', acts: () => [
      say('Three famous copies. त-row before ल becomes <b>ल्</b>.', big('उद्', '+', 'लासः', '→', 'उल्लासः')),
      ...clash(2, '8.4.60'),
      say('ह after a stop may borrow that stop’s row, with full breath: the <b>4th</b> letter.', big('तद्', '+', 'हितम्', '→', 'तद्धितम्')),
      ...clash(2, '8.4.62'),
      say('And श after a stop may become <b>छ</b>.', big('सच्', '+', 'शास्त्रम्', '→', 'सच्छास्त्रम्')),
      ...clash(2, '8.4.63'),
      sort('Must, or may?', ['must', 'may'], [['तत् + लीनः → तल्लीनः', 0], ['वच् + ति → वक्ति', 0], ['तद् + परः → तत्परः', 0], ['वाग् + हरिः → वाग्घरिः', 1], ['तच् + शिवः → तच्छिवः', 1], ['जगत् + नाथः → जगन्नाथः', 1]], 'वा, अन्यतरस्याम् in a sūtra means “may”.', 6)] },
    { id: 'bend', name: 'Bending न and स', t: 'hal', acts: () => [
      say('Finally the reason for रामे<b>ण</b>! र् or ष् earlier in the word bends न् into ण्, even across vowels and the क- and प-rows.', big('नरे', '+', 'न', '→', 'नरेण')),
      ...clash(1, '8.4.1'), ...clash(2, '8.4.2'),
      sort('Does the न bend?', ['bends → ण', 'stays न'], [['वृक्षे + न', 0], ['कर् + अन', 0], ['पुष्पा + नि', 0], ['गुरु + ना', 0], ['रथे + न', 1], ['अर्च् + अना', 1], ['देवे + न', 1], ['दर्श् + अन', 1]], 'थ, च, श stand in the way. देव has no र् or ष्.', 7, '8.4.2'),
      say('स् bends too, after any vowel except अ आ, or after क्.', big('गुरु', '+', 'सु', '→', 'गुरुषु')),
      ...clash(2, '8.3.59'),
      type('नदी + सु', 'नदीषु', 'ई is इण्.', '8.3.59'), type('लता + सु', 'लतासु', 'आ is not in इण्, so nothing bends.', '8.3.59')] },
    { id: 'friend', name: 'Enemy, friend, ghost', t: 'hal', acts: () => [
      say('A rule can do three things. <b>आदेश</b> replaces, like an enemy taking your seat. <b>आगम</b> sits down beside you, like a friend. <b>लोप</b> makes you vanish.'),
      sort('What happened?', ['आदेश · replace', 'आगम · insert', 'लोप · vanish'], [['जगत् → जगद्', 0], ['इति + आदि → इत्यादि', 0], ['वच् + ति → वक्ति', 0], ['स्व + छन्दः → स्वच्छन्दः', 1], ['निद् → निन्द्', 1], ['हसन् + अपि → हसन्नपि', 1], ['हरय् + इह → हर इह', 2], ['देवाय् + गच्छन्ति → देवा गच्छन्ति', 2]], 'Replace, insert, vanish.', 7),
      match('Where does the friend sit?', [['टित्', 'before'], ['कित्', 'after'], ['मित्', 'after the last vowel']], 'The tag tells it where to sit.', '1.1.46'),
      type('परि + छेदः (तुक् comes in)', 'परिच्छेदः', 'त् sits after the short vowel, then turns into च्.', '6.1.73'),
      type('निदिँ is इदित्. After नुम् the root is…', 'निन्द्', 'न् after the last vowel.', '7.1.58')] },
    { id: 'twice', name: 'Twice or not at all', t: 'hal', acts: () => [
      say('A final न् after a <b>short</b> vowel, with a vowel coming, says itself twice.', big('हसन्', '+', 'अपि', '→', 'हसन्नपि')),
      type('गच्छन् + अस्ति', 'गच्छन्नस्ति', 'Short अ before न्: double.', '8.3.32'),
      sort('Double the न्?', ['double', 'leave it'], [['पठन् + इव', 0], ['तस्मिन् + एव', 0], ['लिखन् + आस्ते', 0], ['बालान् + अपि', 1], ['वृक्षान् + इव', 1], ['हसन् + गच्छति', 1]], 'Short vowel before it, vowel after it.', 6, '8.3.32'),
      say('And final य् or व् after अ / आ may simply vanish.', big('हरय्', '+', 'इह', '→', 'हर इह')),
      pick('द्वौ + अपि → द्वाव् + अपि → …', ['द्वावपि or द्वा अपि', 'only द्वा अपि', 'द्वौपि'], 'Dropping is optional: शाकल्य’s opinion.', '8.3.19'),
      pick('बालाय् + हसन्ति: a consonant follows. Then the य्…', ['always vanishes', 'may vanish', 'stays'], 'हलि सर्वेषाम्: everybody agrees here.', '8.3.22'),
      type('फलम् + खादति', ['फलं खादति', 'फलंखादति', 'फलङ्खादति'], 'Final म् before a consonant → ं.', '8.3.23')] },
    { id: 'storm', name: 'Clash storm', boss: 1, t: 'hal', acts: () => [
      say('No hints. Listen for what your mouth wants to do.', '', 'Bring it'),
      ...clash(4, '8.4.40', '8.4.41', '8.2.39', '8.4.53', '8.4.55'), ...clash(3, '8.4.45', '8.4.58', '8.4.60', '8.4.62', '8.4.63'), ...join(3, '8.2.39', '8.4.55', '8.2.30', '8.4.60', '8.4.2', '8.3.59'),
      ...pool('hal', /:d:r/, 2)] }
  ] },

  { id: 'asiddha', name: 'One-way Mirror', sa: 'असिद्ध', hue: 230, blurb: 'Some rules cannot see what others did.', stops: [
    { id: 'halves', name: 'The last three rooms', t: 'asiddha', acts: () => [
      say('Picture the अष्टाध्यायी as a palace of 32 rooms: 8 books, 4 rooms each. The last three rooms (<b>8.2, 8.3, 8.4</b>) sit behind a one-way mirror. They are called the <b>त्रिपादी</b>.'),
      sort('In front, or behind the mirror?', ['in front', 'त्रिपादी'], [['6.1.87', 0], ['7.3.84', 0], ['3.1.68', 0], ['8.1.4', 0], ['8.2.39', 1], ['8.2.66', 1], ['8.3.59', 1], ['8.4.40', 1], ['8.4.55', 1]], 'From 8.2.1 on, you are behind the mirror.', 8),
      pick('असिद्ध means a rule’s work is treated as…', ['never having happened', 'wrong', 'optional'], 'Not wrong, only invisible.', '8.2.1'),
      pick('8.4.40 changed a sound. Can 6.1.87 see the change?', ['No', 'Yes'], 'The front rooms cannot see into the त्रिपादी.', '8.2.1'),
      pick('6.1.73 added a त्. Can 8.2.39 see it?', ['Yes', 'No'], 'From behind the mirror you see everything in front.', '8.2.1')] },
    { id: 'first', name: 'Who goes first?', t: 'asiddha', acts: () => [
      say('Behind the mirror, each rule sees only <b>back</b>. If two rules fit, the earlier one does not even know it has a rival. So it goes first.'),
      ...duel(5),
      pick('So inside the त्रिपादी, rules run…', ['in the order of their numbers', 'last one first', 'in any order'], 'Lower number first.', '8.2.1')] },
    { id: 'shade', name: 'The tree’s shade', t: 'asiddha', acts: () => [
      say('One little त् is about to change three times: त् → द् → ज् → च्. Play the sūtras in the right order. If you grab a rule too early, the mirror will tell you.', big('वृक्ष', '+', 'छाया')),
      chain('chaya', { guide: 1, q: 'Forge <b>वृक्षच्छाया</b>: the shade of a tree' }),
      chain('chaya', { q: 'Again, with fewer hints: <b>वृक्षच्छाया</b>' }),
      chain('shiva', { q: 'Forge <b>तच्छिवः</b>' }),
      pick('Which came first in वृक्षच्छाया?', ['त् → द्', 'द् → ज्', 'ज् → च्'], '8.2.39, then 8.4.40, then 8.4.55.', '8.2.39')] },
    { id: 'gap', name: 'The gap that stays', t: 'asiddha', acts: () => [
      say('हरे + इह can become <b>हर इह</b>. Now अ is right next to इ. Why don’t they merge into हरेह?', big('हरे', '→', 'हरय्', '→', 'हर')),
      chain('hara', { guide: 1, q: 'Build <b>हर इह</b>' }),
      pick('Why does आद्गुणः (6.1.87) leave हर इह alone?', ['It still sees the य्', 'It is optional', 'इह is a name'], 'The drop is by 8.3.19, behind the mirror.', '8.2.1'),
      pick('ते + आगताः → त आगताः. Which rule is blind here?', ['6.1.101 (twins merge)', '8.3.19 (य् drops)', '6.1.78 (ए cracks)'], 'It would make तागताः, but it cannot see the drop.', '8.2.1'),
      sort('Will the two vowels merge?', ['merge', 'stay apart'], [['तव + इह', 0], ['विद्या + आलयः', 0], ['सूर्य + उदयः', 0], ['हर इह (from हरे)', 1], ['त आगताः (from ते)', 1], ['द्वा अपि (from द्वौ)', 1]], 'A gap made behind the mirror stays open.', 6)] },
    { id: 'kurv', name: 'Two mirrors', t: 'asiddha', acts: () => [
      say('कुर्वन्ति has a र्, so why is it not कुर्वण्ति? Build it and see.'),
      chain('kurvanti', { guide: 1, q: 'Build <b>कुर्वन्ति</b>: they do' }),
      pick('The final न् in कुर्वन्ति was made by 8.4.58. Why doesn’t 8.4.2 bend it?', ['8.4.58 comes later, so its न् is invisible', 'र् is too far away', 'verbs never bend'], '8.4.2 cannot see ahead.', '8.4.2'),
      say('One more mirror, inside 6.4. The rules from 6.4.23 to the end of that room cannot see <b>each other</b>. So शास् + हि lets two rules act as if each were alone.', big('शास्', '+', 'हि', '→', 'शाधि')),
      match('Who does what in शाधि?', [['शा हौ', 'शास् → शा'], ['हुझल्भ्यो हेर्धिः', 'हि → धि']], 'Both see the original शास् + हि.', '6.4.22'),
      pick('Without this mirror, after शास् → शा, the हि would…', ['stay हि, since no झल् is before it', 'vanish', 'become धि anyway'], '6.4.101 needs हु or a झल् sound before हि.', '6.4.101'),
      type('शास् + हि', 'शाधि', 'Both rules apply.', '6.4.22')] },
    { id: 'mirror', name: 'Master of mirrors', boss: 1, t: 'asiddha', acts: () => [
      say('Everything behind the mirror, no guide.', '', 'I can see it'),
      ...duel(3), chain('vanmaya', { q: 'Forge <b>वाङ्मयम्</b>' }), chain(some(['chaya', 'shiva'], 1)[0], {}), ...clash(2, '8.4.40', '8.4.55', '8.4.45'), ...pool('asiddha', /:d:[zm]/, 3)] }
  ] },

  { id: 'visarga', name: 'The Shape-shifter', sa: 'विसर्ग-सन्धि', hue: 330, blurb: 'One final स्, six different lives.', stops: [
    { id: 'mask', name: 'Behind the mask', t: 'visarga', acts: () => [
      say('रामः is wearing a mask. Under the ः there is a <b>र्</b>, and under that a <b>स्</b>.', big('रामस्', '→', 'रामर्', '→', 'रामः')),
      pick('A word-final स् first turns into…', ['रुँ', 'ः', 'ओ'], 'Always रुँ. Drop its tag and र् is left.', '8.2.66'),
      type('हरिभिस्, after the स् has become र्', 'हरिभिर्', 'स् → रुँ → र्.', '8.2.66'),
      pick('When does that र् put on the ः mask?', ['before a hard sound, or at a pause', 'always', 'before a vowel'], 'खर् (hard) or अवसान (pause).', '8.3.15'),
      say('Some words have a <b>true</b> र्. It was never a स्: पुन<b>र्</b>, प्रात<b>र्</b>, अन्त<b>र्</b>. At a pause you cannot tell the difference.'),
      sort('What is under the mask?', ['स्', 'a true र्'], [['रामः', 0], ['हरिः', 0], ['बालाः', 0], ['गुरुः', 0], ['पुनः', 1], ['प्रातः', 1], ['अन्तः', 1]], 'Learn पुनर्, प्रातर्, अन्तर् by heart.', 7),
      ...vjoin(1, v => !v.b && !v.o.pron)] },
    { id: 'o', name: 'The round ओ', t: 'visarga', acts: () => [
      say('Short अ before it, and short अ or a <b>soft</b> consonant after it: रुँ melts into <b>उ</b>. And अ + उ is ओ.', big('रामस्', '+', 'गच्छति', '→', 'रामो गच्छति')),
      chain('purusho', { guide: 1, q: 'Build <b>पुरुषो याति</b>: the man goes' }),
      ...vjoin(2, v => is('o')(v) && v.next === 'soft'),
      say('If short अ follows, ओ swallows it. ऽ marks the place.', big('शिवस्', '+', 'अहम्', '→', 'शिवोऽहम्')),
      chain('ramotra', { q: 'Forge <b>रामोऽत्र</b>' }),
      ...vjoin(1, v => is('o')(v) && v.next === 'vowel'),
      pick('8.2.66 is behind the one-way mirror. How can 6.1.113 see its रुँ?', ['6.1.113 names रुँ, so it must see it to have any work', 'It cannot; the form is an accident', '6.1.113 is in the त्रिपादी too'], 'A rule that could never act would be pointless, so this one is allowed to look.', '6.1.113')] },
    { id: 'ghost', name: 'The ghost', t: 'visarga', acts: () => [
      say('You have heard this one: <b>अर्जुन उवाच</b>. Where did the ः go? After अ, before any vowel except short अ, it vanishes.', big('अर्जुनस्', '+', 'उवाच', '→', 'अर्जुन उवाच')),
      chain('arjuna', { guide: 1, q: 'Build <b>अर्जुन उवाच</b>' }),
      say('After long <b>आ</b> it vanishes before every vowel and every soft consonant.', big('बालास्', '+', 'हसन्ति', '→', 'बाला हसन्ति')),
      ...vjoin(3, is('gone')),
      sort('ओ or a ghost?', ['ओ', 'vanishes'], [['रामस् + वदति', 0], ['बालस् + अस्ति', 0], ['नृपस् + जयति', 0], ['रामस् + उवाच', 1], ['बालस् + इच्छति', 1], ['बालास् + वदन्ति', 1], ['देवास् + अत्र', 1]], 'Short अ + (short अ or soft consonant) → ओ. Otherwise a ghost.', 7, '8.3.17'),
      pick('Why not अर्जुनोवाच?', ['6.1.87 cannot see that य् dropped', 'names never join', 'उवाच is a verb'], 'The drop (8.3.19) is behind the mirror.', '8.2.1')] },
    { id: 'show', name: 'र् shows its face', t: 'visarga', acts: () => [
      say('If the vowel before is <b>not</b> अ or आ, nothing hides the र्. Before a vowel or soft consonant it steps out.', big('कविस्', '+', 'वदति', '→', 'कविर्वदति')),
      ...fate(2, v => is('r')(v) && v.end === 'स्'), ...vjoin(2, v => is('r')(v) && v.end === 'स्'),
      pick('The first verse of the रामायण ends …वाल्मीकि<b>र्</b>मुनिपुङ्गवम्. Why र्?', ['इ before it, soft म after it', 'वाल्मीकिर् has a true र्', 'to fit the metre'], 'वाल्मीकिस् + मुनि…: the same as कविर्वदति.', '8.2.66'),
      say('A true र् steps out even after अ. So it is पुन<b>र</b>पि, never पुनोऽपि.', big('पुनर्', '+', 'अपि', '→', 'पुनरपि')),
      ...vjoin(2, v => is('r')(v) && v.end === 'र्')] },
    { id: 'twins', name: 'Two र् collide', t: 'visarga', acts: () => [
      say('र् cannot stand in front of another र्. It leaves, and the vowel before it <b>stretches</b> into the empty seat.', big('हरिस्', '+', 'रमते', '→', 'हरी रमते')),
      chain('hari', { guide: 1, q: 'Build <b>हरी रमते</b>' }),
      match('Stretch', [['निर् + रसः', 'नीरसः'], ['पुनर् + रमते', 'पुना रमते'], ['गुरुस् + रक्षति', 'गुरू रक्षति']], 'अ → आ, इ → ई, उ → ऊ.', '6.3.111'),
      ...vjoin(2, is('long')),
      pick('मनस् + रथः. Careful!', ['मनोरथः', 'मनारथः', 'मनर्रथः'], 'This र् came from स्, after short अ. हशि च (6.1.114) acts first; it cannot see रो रि.', '6.1.114'),
      type('रामस् + राजमणिः', 'रामो राजमणिः', 'The same trap: short अ, then a soft consonant.', '6.1.114')] },
    { id: 'hard', name: 'Full circle', t: 'visarga', acts: () => [
      say('Before a hard च, ट or त row sound, something funny happens: स् → र् → ः → <b>स्</b>. Then the neighbour pulls it, as you know from हल्-सन्धि.', big('रामस्', '+', 'च', '→', 'रामश्च')),
      { k: 'duel', f: 'वृक्षस् + चलति', a: '8.2.66', b: '8.4.40', r: 'वृक्षरुँ + चलति' },
      chain('vriksha', { q: 'Forge <b>वृक्षश्चलति</b>: the tree moves' }),
      match('What does ः become before…', [['च, छ', 'श्'], ['ट, ठ', 'ष्'], ['त, थ', 'स्']], 'Each row has its own hiss.', '8.3.34'),
      ...vjoin(3, is('sib'))] },
    { id: 'calm', name: 'Where ः stays', t: 'visarga', acts: () => [
      say('Before <b>क ख प फ</b> the ः keeps its mask on. (In careful recitation it may turn into a light puff, written ≍.)', big('बालस्', '+', 'पठति', '→', 'बालः पठति')),
      ...fate(1, v => v.n.includes('8.3.37')),
      say('Before <b>श ष स</b> you may choose: ः, or a copy of the next sound.', big('रामः शेते', '→', 'रामश्शेते')),
      ...vjoin(2, is('either')),
      sort('Before this sound, ः…', ['stays', 'must change', 'your choice'], [['क', 0], ['प', 0], ['फ', 0], ['क्ष', 0], ['च', 1], ['त', 1], ['ट', 1], ['श', 2], ['स', 2]], 'क्ष = क् + ष्: a hard sound with a hiss behind it keeps ः.', 9),
      pick('कस् + त्सरुः (“which sword-hilt?”)', ['कः त्सरुः', 'कस्त्सरुः', 'को त्सरुः'], 'त् has स् right behind it: शर्परे.', '8.3.35'),
      type('प्रातर् + खनति', 'प्रातः खनति', 'A true र्, hard ख: ः, and it stays.', '8.3.37')] },
    { id: 'sah', name: 'He who forgets', t: 'visarga', acts: () => [
      say('Two words drop their ending before <b>every</b> consonant, even a hard one: <b>सः</b> and <b>एषः</b>.', big('सः', '+', 'पठति', '→', 'स पठति')),
      chain('sa', { guide: 1, q: 'Build <b>स गच्छति</b>' }),
      ...vjoin(2, v => v.o.pron && v.b && v.next !== 'vowel'),
      say('Before a vowel they act like रामः again.', big('सस्', '+', 'अहम्', '→', 'सोऽहम्')),
      ...vjoin(2, v => v.o.pron && v.next === 'vowel'),
      pick('Which one is right?', ['रामः पठति, स पठति', 'राम पठति, स पठति', 'रामः पठति, सो पठति'], 'Only सः and एषः forget.', '6.1.132')] },
    { id: 'shift', name: 'Shape-shifter', boss: 1, t: 'visarga', acts: () => [
      say('All six lives, mixed. Look left, look right, decide.', '', 'Ready'),
      ...['o', 'gone', 'r', 'long', 'sib'].flatMap(f => fate(1, is(f))),
      ...vjoin(4, v => v.b && !v.o.pron), ...vjoin(1, v => v.o.pron),
      say('Now a real line from the महाभारत: <b>where there is dharma, there is victory</b>. Three words, three different lives.', big('यतस् धर्मस् ततस् जयस्', '→', '?')),
      build('Put the joined words in order', 'यतो धर्मस् ततो जयः', 'यतः धर्मो ततर्', 'यतस् + ध → यतो. धर्मस् + त → धर्मस् stays स्. ततस् + ज → ततो. जयस् at the pause → जयः. Written: यतो धर्मस्ततो जयः.')] }
  ] },

  { id: 'samasa', name: 'The Word-Welder', sa: 'समासः', hue: 268, blurb: 'Whole phrases, melted into one word.', stops: [
    { id: 'weld', name: 'Two become one', t: 'samasa', acts: () => [
      say('Sanskrit loves to weld words together. A <b>समास</b> is several words made into one. The sentence that opens it up again is the <b>विग्रह</b>.', big('दशरथस्य पुत्रः', '→', 'दशरथपुत्रः')),
      { k: 'tag', q: 'दशरथस्य पुत्रः. Inside a compound the old endings must go. Tap them, then burst them.', parts: [['दशरथ', 0], ['स्य', '2.4.71'], ['पुत्र', 0], ['ः', '2.4.71']], left: 'दशरथपुत्र', note: 'A stem again, so one new ending goes on at the end' },
      chain('putra', { guide: 1, q: 'Weld <b>दशरथपुत्रः</b>: Daśaratha’s son' }),
      pick('दशरथपुत्रेण means…', ['by Daśaratha’s son', 'by Daśaratha and his son', 'Daśaratha’s by a son'], 'One word, one ending, at the very end.', '2.4.71'),
      ...weld(3, x => x.k === 't6'),
      match('Match the pieces of दशरथपुत्रः', [['दशरथ', 'पूर्वपद'], ['पुत्र', 'उत्तरपद'], ['दशरथस्य पुत्रः', 'विग्रह'], ['दशरथपुत्रः', 'समस्तपद']], 'Four names you will meet all the time.')] },
    { id: 'belong', name: 'Do they belong?', t: 'samasa', acts: () => [
      say('Standing side by side is not enough. The meanings must <b>belong together</b>. This is <b>सामर्थ्य</b>.', big('समर्थः', 'पदविधिः')),
      pick('“See the crown <b>of Daśaratha. The son</b> of Sumantra is coming.”<br><b>… दशरथस्य । पुत्रः …</b><br>Can these two become दशरथपुत्रः?', ['No, they belong to different things', 'Yes, they stand side by side'], 'The crown is Daśaratha’s. The son is Sumantra’s.', '2.1.1'),
      say('A word that still leans on someone outside cannot be locked in. In <b>शूरस्य दशरथस्य पुत्रः</b> the word शूरस्य (brave) describes Daśaratha.', big('शूरस्य', 'दशरथस्य', 'पुत्रः')),
      pick('The brave Daśaratha’s son. Which is <b>wrong</b>?', ['शूरस्य दशरथपुत्रः', 'शूरदशरथपुत्रः', 'शूरदशरथस्य पुत्रः'], 'शूरस्य is left outside, looking for a दशरथस्य that is no longer there.', '2.1.1'),
      sort('One word, or two words?', ['may weld', 'stays apart'], [['देवस्य आलयः (the god’s house)', 0], ['सूर्यस्य उदयः (the sun’s rise)', 0], ['सीतायाः पतिः (Sītā’s husband)', 0], ['रामस्य । पुस्तकम् … (Rāma’s. The book …)', 1], ['अन्नं भुक्तवान् (ate food)', 1], ['… राज्ञः । पुत्रः श्यामस्य (the king’s. Śyāma’s son)', 1]], 'They need meanings that belong together, and a rule that allows it.', 6, '2.1.1'),
      pick('A compound needs finished words, meanings that belong together, and…', ['a sūtra that allows it', 'the same gender', 'at least one verb'], 'भुक्तवत् is on no list, so अन्नं भुक्तवान् stays two words.')] },
    { id: 'lead', name: 'Who leads?', t: 'samasa', acts: () => [
      say('One question sorts almost every compound: <b>whose meaning leads?</b> A king’s son is a <b>son</b>. Rāma-and-Kṛṣṇa are <b>both</b>. Yellow-clothes is… <b>Viṣṇu</b>, who is not even in the word!'),
      match('Who leads?', [['अव्ययीभाव', 'the first member'], ['तत्पुरुष', 'the last member'], ['द्वन्द्व', 'all of them'], ['बहुव्रीहि', 'someone outside']], 'Four families. That is the whole map.'),
      ...untie(1, x => x.fam === 3), ...untie(1, of('t6')),
      sort('Which family?', M.FAMILY, M.SAM.filter(of('av', 't6', 't5', 'dv', 'bv', 'kd')).map(x => [x.v, x.fam]), 'यस्य / येन सः → बहुव्रीहि. च … च → द्वन्द्व.', 9),
      ...untie(1, x => x.fam === 0), ...untie(1, x => x.fam === 2)] },
    { id: 'hidden', name: 'The hidden ending', t: 'samasa', acts: () => [
      say('In a <b>तत्पुरुष</b> the last member leads, and a case ending hides in the first. Your job: find it.', big('ग्रामं गतः', '→', 'ग्रामगतः')),
      ...untie(2, x => /^t[23457]$/.test(x.k)),
      sort('Which case is hiding?', ['द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'सप्तमी'], M.SAM.filter(x => /^t[23457]$/.test(x.k)).map(x => [`${x.w}<br><small>${x.en}</small>`, '23457'.indexOf(x.k[1])]), 'From a thief: पञ्चमी. In the sun: सप्तमी. With jaggery: तृतीया.', 9),
      pick('How do you know which word goes first?', ['The one the sūtra names in प्रथमा', 'The shorter one', 'The one said first in the विग्रह'], 'पञ्चमी भयेन: पञ्चमी is in प्रथमा, so चोर comes before भय.', '1.2.43'),
      ...weld(3, x => /^t[23457]$/.test(x.k)),
      match('“For the boy” copies its noun', [['सूपः', 'बालार्थः'], ['यवागूः', 'बालार्था'], ['पयः', 'बालार्थम्']], 'With अर्थ the compound is compulsory, and it takes the gender of what it describes.', '2.1.36')] },
    { id: 'stopsign', name: 'No entry', t: 'samasa', acts: () => [
      say('<b>षष्ठी</b> (2.2.8) is only one word long, and welds almost anything. So Pāṇini puts up “no entry” signs.', big('छात्राणां पञ्चमः', '→', '✗')),
      sort('Weld it, or no entry?', ['weld', 'no entry'], [['दशरथस्य पुत्रः', 0], ['देवस्य आलयः', 0], ['सूर्यस्य उदयः', 0], ['देवस्य पूजकः', 0], ['छात्राणां पञ्चमः (the fifth)', 1], ['काकस्य कार्ष्ण्यम् (blackness)', 1], ['राज्ञां पूजितः (honoured by)', 1], ['वज्रस्य भर्ता (bearer)', 1], ['मनुष्याणां क्षत्रियः शूरतमः (best among)', 1]], 'पूजक is on the याजक list, so it is let in again.', 9, '2.2.11'),
      match('Read the sign', [['न निर्धारणे', 'picking one from a group'], ['क्तेन च पूजायाम्', 'honoured by someone'], ['याजकादिभिश्च', 'allowed again'], ['नित्यं क्रीडाजीविकयोः', 'games and jobs: a must']], 'Rule, exception, exception to the exception.'),
      pick('छात्राणां पञ्चमः stays apart because पञ्चम is…', ['an ordinal', 'a कृत् word', 'plural'], 'पूरण = ordinal: “the one that completes five”.', '2.2.11'),
      pick('<b>देवपूजकः</b> is fine, though पूजक ends in अक. Why?', ['याजकादिभिश्च lets it back in', 'देव is short', 'it is a बहुव्रीहि'], 'A प्रतिप्रसव: the rule comes back to life.', '2.2.9'),
      ...untie(1, of('t6')), ...weld(1, of('t6'))] },
    { id: 'same', name: 'One thing, two words', t: 'samasa', acts: () => [
      say('A blue lotus: “blue” and “lotus” are the <b>same thing</b>. This तत्पुरुष is called <b>कर्मधारय</b>.', big('नीलम् उत्पलम्', '→', 'नीलोत्पलम्')),
      ...weld(2, x => x.k === 'kd' && x.n === '2.1.57'),
      say('Now pictures. If you <b>say</b> the shared quality, the picture comes first. If you leave it out, the picture comes last.', big('मेघश्यामः', 'पुरुषव्याघ्रः') + '<p>dark as a cloud · a tiger of a man</p>'),
      sort('Is the shared quality said?', ['said: picture first', 'not said: picture last'], [['मेघश्यामः', 0], ['चन्द्रमनोहरः', 0], ['कुसुमकोमलम्', 0], ['वज्रकठोरम्', 0], ['पुरुषव्याघ्रः', 1], ['मुखकमलम्', 1], ['पुरुषसिंहः', 1], ['करकिसलयम्', 1]], 'श्याम, मनोहर, कोमल, कठोर are the qualities.', 7, '2.1.55'),
      pick('“<b>शूरः</b> पुरुषः व्याघ्रः इव”. May it still become पुरुषव्याघ्रः?', ['No, the quality शूर is stated', 'Yes, always'], 'सामान्याप्रयोगे: only when the shared quality is not said.', '2.1.56'),
      say('If the first word is a <b>number</b> and the whole is a group, it is a <b>द्विगु</b>. A group is singular.', big('त्रयाणां लोकानां समाहारः', '→', 'त्रिलोकी')),
      ...weld(2, of('dg')),
      pick('पञ्चवटी, but त्रिभुवनम्. Why not त्रिभुवनी?', ['भुवन is on the पात्र list, so no ङीप्', 'त्रि is masculine', 'भुवन ends in म्'], 'पात्र, युग, भुवन and a few more stay neuter.', '2.4.17')] },
    { id: 'little', name: 'Little words that cling', t: 'samasa', acts: () => [
      say('“Not” welds too. First <b>न</b> loses its न्. If a vowel follows, a new <b>न्</b> steps in between.', big('न धर्मः', '→', 'अधर्मः') + big('न ईश्वरः', '→', 'अनीश्वरः')),
      chain('anishvara', { guide: 1, q: 'Build <b>अनीश्वर</b>: not a lord' }),
      ...weld(3, of('nan')),
      pick('अनिरीक्षितः = ?', ['न निरीक्षितः', 'न इरीक्षितः', 'अनि + रीक्षितः'], 'Careful: this न् belongs to निर्. The word starts with a consonant, so only अ was added.', '6.3.73'),
      match('Small word, big change', [['कुपुरुषः', 'a bad man'], ['कदन्नम्', 'bad food'], ['सुजनः', 'a good person'], ['प्राचार्यः', 'the senior teacher']], 'कु turns into कत् before a vowel: कत् + अन्नम् → कदन्नम्.', '2.2.18'),
      say('One more kind. A <b>कार</b> alone does not exist. The suffix needs a partner, the <b>उपपद</b>, and welds with it at once.', big('कुम्भं करोति इति', '→', 'कुम्भकारः')),
      ...weld(2, of('up')),
      match('Who is it?', [['कुम्भकारः', 'potter'], ['निशाकरः', 'the moon'], ['भाष्यकारः', 'commentator'], ['सोमयाजी', 'one who offers soma']], 'Each hides a whole sentence: … इति.', '2.2.19')] },
    { id: 'outside', name: 'Someone else', t: 'samasa', acts: () => [
      say('The cleverest one. <b>पीताम्बर</b>, “yellow-clothes”, is not about clothes. It is the one who <b>wears</b> them.', big('पीतम् अम्बरं यस्य सः', '→', 'पीताम्बरः')),
      match('Who is it?', [['पीताम्बरः', 'Viṣṇu'], ['लम्बोदरः', 'Gaṇeśa'], ['दशाननः', 'Rāvaṇa'], ['चन्द्रमौलिः', 'Śiva']], 'yellow clothes, big belly, ten faces, moon on the crown', '2.2.24'),
      ...untie(1, of('bv')),
      match('Which form of “who” fits?', [['तीर्णः अब्धिः ___ सः', 'येन'], ['लम्बम् उदरं ___ सः', 'यस्य'], ['वीराः पुरुषाः ___ सः', 'यस्मिन्'], ['प्राप्तम् उदकं ___ सः', 'यम्']], 'by whom, whose, in which, whom. Any case but प्रथमा.', '2.2.24'),
      sort('The thing itself, or someone who has it?', ['कर्मधारय: the thing', 'बहुव्रीहि: the owner'], [['नीलम् उत्पलम्', 0], ['पीतम् अम्बरम्', 0], ['कृष्णः सर्पः', 0], ['महान् बाहुः', 0], ['पीतम् अम्बरं यस्य सः', 1], ['महान्तौ बाहू यस्य सः', 1], ['लम्बम् उदरं यस्य सः', 1], ['दश आननानि यस्य सः', 1]], 'The same two words can do either job. The विग्रह decides.', 7),
      pick('A <b>girl</b> in yellow clothes is…', ['पीताम्बरा', 'पीताम्बरम्', 'पीताम्बरः'], 'अम्बर is neuter, but the compound copies the girl.'),
      ...weld(2, of('bv'))] },
    { id: 'and', name: 'And, and', t: 'samasa', acts: () => [
      say('<b>द्वन्द्व</b>: “and” disappears and everyone leads. Two people → dual. One set → neuter singular.', big('रामः च कृष्णः च', '→', 'रामकृष्णौ') + big('पाणी च पादौ च', '→', 'पाणिपादम्')),
      sort('Each one counts, or one set?', ['each one', 'one set'], [['रामकृष्णौ', 0], ['इन्द्रवायू', 0], ['श्रद्धामेधे', 0], ['हरिहरौ', 0], ['पाणिपादम्', 1], ['अहिनकुलम्', 1], ['संज्ञापरिभाषम्', 1]], 'Neuter singular = one set.', 6),
      say('But who stands first? Not the more important one. Look at the <b>shape</b> of the word.', '<p>1. ends in short इ / उ<br>2. starts with a vowel and ends in अ<br>3. has fewer vowels</p>'),
      ...some([['गुप्त, पटु', 'पटुगुप्तौ', 'गुप्तपटू', 'पटु ends in short उ.', '2.2.32'], ['हर, हरि', 'हरिहरौ', 'हरहरी', 'हरि ends in short इ.', '2.2.32'], ['कृष्ण, ईश', 'ईशकृष्णौ', 'कृष्णेशौ', 'ईश starts with a vowel and ends in अ.', '2.2.33'], ['खर, उष्ट्र', 'उष्ट्रखरौ', 'खरोष्ट्रौ', 'उष्ट्र starts with a vowel and ends in अ.', '2.2.33'], ['केशव, शिव', 'शिवकेशवौ', 'केशवशिवौ', 'शिव has two vowels, केशव three.', '2.2.34'], ['न्यग्रोध, प्लक्ष', 'प्लक्षन्यग्रोधौ', 'न्यग्रोधप्लक्षौ', 'प्लक्ष has two vowels, न्यग्रोध three.', '2.2.34']], 4).map(([q, a, b, w, s]) => pick(`<b>${q}</b>: which is right?`, [a, b], w, s)),
      pick('Snake and mongoose are born enemies: अहिः च नकुलः च →', ['अहिनकुलम्', 'अहिनकुलौ'], 'Eternal enemies always form one set.', '2.4.9'),
      ...weld(2, of('dv'))] },
    { id: 'frozen', name: 'Frozen', t: 'samasa', acts: () => [
      say('Put a small indeclinable in front, let it lead, and the whole word <b>freezes</b>. It hardly changes any more. This is <b>अव्ययीभाव</b>.', big('कुम्भस्य समीपम्', '→', 'उपकुम्भम्')),
      match('What does the little word say?', [['उप…', 'near'], ['निर्…', 'free of'], ['अनु…', 'after, or in order'], ['प्रति…', 'each'], ['यथा…', 'not going beyond']], 'उपकुम्भम्, निर्मक्षिकम्, अनुरथम्, प्रत्यर्थम्, यथाशक्ति.', '2.1.6'),
      ...weld(3, of('av')),
      pick('यथाशक्ति has no म् at the end, but उपकुम्भम् has. Why?', ['अम् comes only after a stem in अ', 'शक्ति is feminine', 'यथा blocks it'], 'नाव्ययीभावादतोऽम्त्वपञ्चम्याः: अतः, after अ.', '2.4.83'),
      pick('<b>सतृणम् अत्ति</b>. What does it do?', ['eats everything, even the grass', 'eats with a blade of grass', 'eats near the grass'], 'साकल्य: completely, leaving nothing out.', '2.1.6'),
      ...untie(1, of('av'))] },
    { id: 'tail', name: 'A little tail', t: 'samasa', acts: () => [
      say('Some last members change shape at the end of a compound. A small suffix is added, the <b>समासान्त</b>. The meaning stays the same.', big('परमः राजा', '→', 'परमराजः')),
      ...some([['कृष्णस्य सखा', 'कृष्णसखः', 'कृष्णसखा', 'सखि + टच् → सख.', '5.4.91'], ['महान् राजा', 'महाराजः', 'महाराजा', 'राजन् + टच् → राज.', '5.4.91'], ['उत्तमम् अहः', 'उत्तमाहः', 'उत्तमाहन्', 'अहन् + टच् → अह.', '5.4.91'], ['जलस्य पन्थाः', 'जलपथः', 'जलपन्थाः', 'पथिन् + अ → पथ.', '5.4.74'], ['विष्णोः पूः', 'विष्णुपुरम्', 'विष्णुपूः', 'पुर् + अ → पुर.', '5.4.74']], 4).map(([q, a, b, w, s]) => pick(`<b>${q}</b> →`, [a, b], w, s)),
      match('Which tail?', [['राजन्, अहन्, सखि', 'टच्'], ['पथिन्, पुर्, ऋच्', 'अ'], ['उरस् in a बहुव्रीहि', 'कप्']], 'The tag of टच् marks the feminine; what you see is only अ.'),
      pick('बहवः पुत्राः यस्य सः →', ['बहुपुत्रः or बहुपुत्रकः', 'only बहुपुत्रकः', 'only बहुपुत्रः'], 'शेषाद्विभाषा: by choice.', '5.4.154'),
      type('परमः राजा →', 'परमराजः', 'It now behaves like राम.', '5.4.91')] },
    { id: 'forge', name: 'The master welder', boss: 1, t: 'samasa', acts: () => [
      say('All four families at once. Then a surprise.', '', 'Light the fire'),
      ...untie(1, x => x.fam === 1), ...untie(1, x => x.fam === 3), ...untie(1, x => x.fam === 0),
      ...weld(3, () => true),
      say('Now look again at the first verse of the रामायण. It is full of compounds.', '<div class="verse-big">तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।<br>नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥</div>'),
      pick('<b>मुनिपुङ्गवः</b>: a “bull among sages”. The विग्रह is…', ['मुनिः पुङ्गवः इव', 'मुनिः च पुङ्गवः च', 'मुनिः पुङ्गवः यस्य सः'], 'The quality is not said, so the picture (bull) comes last.', '2.1.56'),
      pick('<b>वाग्विद्</b>, “one who knows speech”: वाचं वेत्ति इति. Which kind?', ['उपपद-तत्पुरुष', 'द्वन्द्व', 'अव्ययीभाव'], 'इति and a verb in the विग्रह: a कृत् word with its partner.', '2.2.19'),
      pick('<b>तपःस्वाध्याय</b>निरतः: devoted to austerity <b>and</b> study. The first part, तपःस्वाध्याय, is a…', ['द्वन्द्व', 'कर्मधारय', 'बहुव्रीहि'], 'तपः च स्वाध्यायः च. Then the whole joins निरत: a compound inside a compound.', '2.2.29')] }
  ] },

  { id: 'sanadi', name: 'The Root-Maker', sa: 'णिच् सन् इट्', hue: 200, blurb: 'Make them do it. Want to do it. And a tiny इ.', stops: [
    { id: 'make', name: 'Make it happen', t: 'sanadi', acts: () => [
      say('To see. To make someone see: to <b>show</b>. English needs a new verb. Sanskrit adds one suffix: <b>णिच्</b>.', big('पश्यति', '→', 'दर्शयति')),
      match('Who makes whom do it?', some(M.NIC, 5).map(x => [x.c, x.cen]), 'णिच्: the push behind the action.', '3.1.26'),
      ...some(M.NIC, 2).map(x => pick(`<b>${x.a}</b> = ${x.en}. Then <b>${x.c}</b> =`, [x.cen, ...others(M.NIC.map(y => y.cen), x.cen, 2)], `${x.r} + णिच्.`, '3.1.26')),
      say('The new thing, दर्शि, is a <b>root</b> again. So it can do all that a root can do.', big('दर्शि', '→', 'दर्शयति', 'दर्शयितुम्')),
      chain('darshayati', { guide: 1, q: 'Build <b>दर्शयति</b>: shows' }),
      pick('चोरयति has णिच् too. It means…', ['steals', 'makes someone steal'], 'The चुरादि roots take णिच् with no change of meaning: स्वार्थे णिच्.'),
      pick('Which endings can a णिजन्त root take?', ['both परस्मैपद and आत्मनेपद', 'only परस्मैपद', 'only आत्मनेपद'], 'दर्शयति and दर्शयते.', '1.3.74')] },
    { id: 'grow', name: 'Roots that grow', t: 'sanadi', acts: () => [
      say('णिच् carries the tag <b>ण्</b>, and that makes the root grow. How? Look at its vowel.', '<p>पठ् → पा<b>ठ</b>यति · कृ → <b>का</b>रयति · दृश् → <b>द</b>र्शयति · स्था → स्था<b>प</b>यति</p>'),
      sort('What happened to the root?', ['अ → आ', 'end vowel → वृद्धि', 'गुण', 'a प् steps in'], M.NIC.filter(x => ['up', 'end', 'gun'].includes(x.how) || x.n === '7.3.36').map(x => [`${x.r} → ${x.c}`, ['up', 'end', 'gun', 'pu'].indexOf(x.how)]), 'अ in the middle, a vowel at the end, a light इ उ ऋ, or a final आ.', 8),
      ...some(M.NIC.filter(x => x.how !== 'mit'), 4).map(x => type(`<b>${x.a}</b> (${x.en}) → “${x.cen}”`, x.c, `${M.HOW[x.how][0]}.`, x.n)),
      pick('गम् → गमयति, not गामयति. Why?', ['गम् is on the मित् list, so its vowel stays short', 'गम् ends in म्', 'it is a चुरादि root'], 'मितां ह्रस्वः.', '6.4.92')] },
    { id: 'pushed', name: 'Who does it now?', t: 'sanadi', acts: () => [
      say('Now there are two people. The one who <b>pushes</b> takes प्रथमा. What about the one who really does it?', big('बालः हसति', '→', 'जनकः बालं हासयति')),
      say('If the action is <b>going, knowing, eating, reciting</b>, or has <b>no object</b>, the old doer becomes the कर्म.'),
      ...cause(2, 2),
      say('For every other action he keeps his role as doer, but the verb no longer speaks for him. So: <b>तृतीया</b>.', big('पाचकः पचति', '→', 'नृपः पाचकेन पाचयति')),
      ...cause(1, 3),
      sort('The old doer: द्वितीया or तृतीया?', ['द्वितीया', 'तृतीया'], [['गमयति (sends)', 0], ['बोधयति (explains)', 0], ['भोजयति (feeds)', 0], ['हासयति (makes laugh)', 0], ['शाययति (puts to bed)', 0], ['पाचयति (has cooked)', 1], ['छेदयति (has cut)', 1], ['त्याजयति (makes give up)', 1]], 'Going, knowing, eating, sound, no object → द्वितीया.', 7, '1.4.52'),
      pick('Rāma makes Śyāma cook. Rāma, the one behind it, is called…', ['हेतु, and also कर्तृ', 'करण', 'सम्प्रदान'], 'तत्प्रयोजको हेतुश्च.', '1.4.55')] },
    { id: 'want', name: 'Want to', t: 'sanadi', acts: () => [
      say('You already know this one from Hindi: <b>जिज्ञासा</b>, <b>पिपासा</b>. They come from <b>सन्</b>: wanting to do something yourself.', big('पा', '+', 'सन्', '→', 'पिपास')),
      match('Which wish?', some(M.SAN, 5).map(x => [x.nn, x.nen]), 'पा, ज्ञा, भुज्, कृ, दृश्… each with सन्.', '3.1.7'),
      chain('pipasa', { guide: 1, q: 'Build <b>पिपास</b>: want to drink' }),
      ...some(M.SAN, 3).map(x => pick(`<b class="big">${x.f}</b>`, [`wants ${x.en}`, ...others(M.SAN.map(y => `wants ${y.en}`), `wants ${x.en}`, 2)], `${x.r}, doubled, + सन्.`, '6.1.9')),
      match('The wish and the wisher', [['जिज्ञासा', 'wish to know'], ['जिज्ञासुः', 'one who wishes to know'], ['मुमुक्षा', 'longing for freedom'], ['मुमुक्षुः', 'one who longs for freedom']], 'आ: the wish. उ: the person.', '3.2.168'),
      pick('“I want <b>him</b> to read.” Can सन् say it?', ['No: the wisher and the reader must be the same', 'Yes: पिपठिषामि'], 'समानकर्तृकात्: both actions have one doer.', '3.1.7'),
      type('“wants to drink” (पिपास + ति)', 'पिपासति', 'पिपास is a root, so it takes लट् like any other.', '3.1.32')] },
    { id: 'two', name: 'Two targets', t: 'sanadi', acts: () => [
      say('The cowherd milks milk <b>from the cow</b>. You could say गोः. But you may also leave the “from” unsaid. Then the cow becomes a कर्म too.', big('गां', 'पयः', 'दोग्धि')),
      ...two(3),
      say('This works only with some roots: milking, asking, begging, gathering, churning, telling, leading and a few more.'),
      sort('Can this action have two targets?', ['two targets', 'one at most'], [['दुह् (milk)', 0], ['प्रच्छ् (ask)', 0], ['याच् (beg)', 0], ['नी (lead)', 0], ['ब्रू (tell)', 0], ['खाद् (eat)', 1], ['दृश् (see)', 1], ['हस् (laugh)', 1], ['लिख् (write)', 1]], 'अकथितं च covers a fixed list.', 8, '1.4.51'),
      ...some(M.TWO, 2).map(x => { const w = x.t.split(' '); return { k: 'build', en: x.en, right: w, extra: [x.other], why: `Both ${x.main} and ${x.extra} are कर्म here. With the “from”, “to” or “in” spoken, it would be ${x.other}.`, s: '1.4.51' }; }),
      pick('गोः पयः दोग्धि and गां पयः दोग्धि. Which is right?', ['both', 'only गोः', 'only गाम्'], 'It depends on what the speaker chooses to say.', '1.4.51')] },
    { id: 'tiny', name: 'The tiny इ', t: 'sanadi', acts: () => [
      say('Why पठ<b>ि</b>तुम् but गन्तुम्? A little <b>इ</b>, called <b>इट्</b>, slips in before some suffixes. It means nothing. It only helps.', big('भू', '+', 'तुम्', '→', 'भवितुम्')),
      chain('bhavitum', { guide: 1, q: 'Build <b>भवितुम्</b>: to be' }),
      ...it(2, 'S'), ...it(2, 'A'),
      sort('Takes इ, or refuses?', ['सेट्: takes it', 'अनिट्: refuses'], M.IT.filter(x => x.t !== 'V').map(x => [x.f[0], x.t === 'S' ? 0 : 1]), 'सेट् = स + इट्, with इ. अनिट् = without.', 9),
      sort('Can this suffix get an इ?', ['yes', 'never'], [['तुमुन् (तुम्)', 0], ['तव्य', 0], ['तृच् (तृ)', 0], ['स्य (लृट्)', 0], ['ल्युट् (अन)', 1], ['ण्वुल् (अक)', 1], ['अनीयर् (अनीय)', 1], ['ल्यप् (य)', 1], ['शप् (अ)', 1]], 'It must start with a consonant other than य्, and be आर्धधातुक.', 8, '7.2.35'),
      ...it(1, 'V')] },
    { id: 'maker', name: 'Root-maker', boss: 1, t: 'sanadi', acts: () => [
      say('Push, wish, two targets, tiny इ. All of it.', '', 'Go'),
      sort('What does the suffix say?', ['makes someone do it', 'wants to do it', 'just does it'], [...some(M.NIC, 4).map(x => [x.c, 0]), ...some(M.SAN, 4).map(x => [x.f, 1]), ...some(M.NIC, 3).map(x => [x.a, 2])], '…अयति with a grown vowel: a push. A doubled start and स / ष: a wish.', 9),
      ...some(M.NIC, 2).map(x => type(`“${x.cen}” (${x.r})`, x.c, `${M.HOW[x.how][0]}.`, x.n)),
      ...cause(2), ...two(1), ...it(3),
      pick('From the गीता: Kṛṣṇa spoke after placing the chariot between the armies, रथोत्तमं <b>स्थापयित्वा</b>. That is स्था + …', ['णिच् + क्त्वा', 'सन् + क्त्वा', 'only क्त्वा'], 'स्था stand → स्थापि make stand → स्थापयित्वा having placed.', '7.3.36'),
      say('You can now make new roots out of old ones. Pāṇini would call that thrifty.', '', 'Take a bow')] }
  ] },

  { id: 'verse', name: 'The Verse', sa: 'श्लोकः', hue: 45, blurb: 'Read the opening of the रामायण yourself.', stops: [
    { id: 'pieces', name: 'Crack it open', t: 'subting', acts: () => [
      say('This is it: the first verse of the रामायण, which many people know by heart. You know every tool it needs.', '<div class="verse-big">तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।<br>नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥</div>', 'I am ready'),
      pick('Start with the क्रिया. Which word is the verb?', ['परिपप्रच्छ', 'तपस्वी', 'नारदम्'], 'परि + प्रच्छ् in लिट्, the storyteller’s past: “asked”.'),
      pick('Who is the कर्तृ of “asked”?', ['वाल्मीकिः', 'नारदम्', 'वरम्'], 'प्रथमा singular. (Here ः became र् before म.)', '1.4.54'),
      pick('Whom did he ask?', ['नारदम्', 'तपस्वी', 'वाल्मीकिः'], 'द्वितीया: the कर्म.', '1.4.49'),
      pick('<b>तपस्वी</b> describes…', ['वाल्मीकिः', 'नारदम्'], 'Both are प्रथमा singular. Descriptions copy the case.', '5.2.94')] },
    { id: 'whole', name: 'Read it', boss: 1, t: 'subting', acts: () => [
      sort('Vālmīki’s words or Nārada’s?', ['वाल्मीकिः', 'नारदम्'], [['तपस्वी', 0], ['तपःस्वाध्यायनिरतम्', 1], ['वरम्', 1], ['मुनिपुङ्गवम्', 1]], 'Match the case and the whole verse falls into place.', 4),
      match('Match the meaning', [['तपःस्वाध्यायनिरतम्', 'devoted to austerity and study'], ['वाग्विदां वरम्', 'best of the masters of speech'], ['मुनिपुङ्गवम्', 'foremost of sages'], ['परिपप्रच्छ', 'asked']], 'Three descriptions of नारद, one action.'),
      pick('निरत = नि + रम् + ?', ['क्त', 'ण्वुल्', 'तुमुन्'], 'रम् loses its म्, like गम् → गत.'),
      pick('The verse says:', ['The ascetic Vālmīki asked Nārada, devoted to austerity and study, best of the masters of speech, foremost of sages.', 'Nārada, the ascetic, asked Vālmīki, the foremost of sages.', 'Vālmīki was asked by Nārada about austerity and study.'], 'You just read the रामायण in the original.'),
      say('साधु! साधु! You read it from the endings, not from a translation. That is what Pāṇini’s grammar is for.', '<div class="verse-big">तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।<br>नारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥</div>', 'Take a bow')] }
  ] }
  ];

  /* [text, meaning, analysis, chapter that unlocks it, joined to the next word?] */
  const VERSE = [
    ['तपःस्वाध्यायनिरतं', 'devoted to austerity and study', 'द्वितीया singular, describes नारदम्. निरत = नि + रम् + क्त', 'krt'], ['तपस्वी', 'the ascetic', 'तपस् + विनि, प्रथमा singular, describes वाल्मीकिः', 'tad'], ['वाग्विदां', 'of the masters of speech', 'षष्ठी plural, the group one is picked from', 'extra'], ['वरम् ।', 'the best', 'द्वितीया singular, describes नारदम्', 'stage'],
    ['नारदं', 'Nārada', 'कर्म, द्वितीया singular', 'stage'], ['परिपप्रच्छ', 'asked', 'परि + प्रच्छ्, लिट्, प्रथम पुरुष singular', 'verb'], ['वाल्मीकिर्', 'Vālmīki', 'कर्तृ, प्रथमा singular. ः became र् before म', 'noun', 1], ['मुनिपुङ्गवम् ॥', 'foremost of sages', 'द्वितीया singular, describes नारदम्', 'stage']
  ];

  root.JOURNEY = J; root.VERSE = VERSE;
  if (typeof module !== 'undefined') module.exports = J;
})(typeof window !== 'undefined' ? window : globalThis);
