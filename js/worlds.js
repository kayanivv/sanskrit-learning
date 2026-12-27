/* Marathi (through Hindi) and English (for fluent speakers). Original lessons; Marathi words and genders checked in Wiktionary where it has them. */
(function (root) {
  const say = (t, show, btn) => ({ k: 'say', t, show, btn });
  const pick = (q, o, why) => ({ k: 'pick', q, o, why });
  const match = (q, pairs, why) => ({ k: 'match', q, pairs, why });
  const sort = (q, bins, items, why, n) => ({ k: 'sort', q, bins, items, why, n });
  const big = (...x) => `<div class="eq">${x.map(p => p === '+' || p === '→' || p === '≠' ? `<i>${p}</i>` : `<b>${p}</b>`).join('')}</div>`;
  /* Marathi */
  const mt = (q, a, why) => ({ k: 'type', q, a, why, ph: 'मराठीत …' });
  const mb = (en, right, extra, why) => ({ k: 'build', ask: 'Say it in Marathi', en, right: right.split(' '), extra: extra ? extra.split(' ') : [], why });
  /* English */
  const et = (q, a, why) => ({ k: 'type', q, a, why, plain: 1, ph: 'one word …' });
  const eb = (en, right, extra, why) => ({ k: 'build', ask: en, en: '', order: 1, right: right.split(' '), extra: extra ? extra.split(' ') : [], why });

  const MR = [
  { id: 'hello', name: 'You already know half', sa: 'ओळख', hue: 28, blurb: 'Hindi gets you in the door.', stops: [
    { id: 'first', name: 'Free words', acts: () => [
      say('Same script, same word order, and hundreds of words you already own. You need only the <b>differences</b>.', big('मी', 'मराठी', 'शिकतो') + '<p>I am learning Marathi (a woman says शिकते)</p>'),
      match('Hindi → Marathi', [['मैं', 'मी'], ['है', 'आहे'], ['और', 'आणि'], ['लेकिन', 'पण'], ['नहीं', 'नाही']], 'Five tiny words that appear in almost every sentence.'),
      pick('<b class="big">माझं नाव मीरा आहे.</b>', ['My name is Meera.', 'Your name is Meera.', 'This is Meera.'], 'माझं = मेरा, नाव = नाम.'),
      mb('My name is Ravi.', 'माझं नाव रवी आहे', 'मी आणि', 'माझं नाव … आहे: same order as Hindi.'),
      mt('“I” in Marathi', 'मी', 'मैं → मी.'),
      pick('Someone greets you: <b>नमस्कार!</b> You say…', ['नमस्कार!', 'नको!', 'पुरे!'], 'It works at any time of day.')] },
    { id: 'aahe', name: 'Is, am, are', acts: () => [
      say('है has one shape per person in Marathi too. <b>मी आहे, तू आहेस, तो / ती आहे, आम्ही आहोत, तुम्ही आहात, ते आहेत.</b>'),
      match('Who goes with what?', [['मी', 'आहे'], ['तू', 'आहेस'], ['आम्ही', 'आहोत'], ['तुम्ही', 'आहात'], ['ते सगळे', 'आहेत']], 'हूँ, है, हैं, हो: the same idea.'),
      pick('तुम्ही कुठे ___?', ['आहात', 'आहे', 'आहोत'], 'तुम्ही … आहात.'),
      mb('We are in the house.', 'आम्ही घरात आहोत', 'आहे तुम्ही', 'घरात = घर में.'),
      mt('तू माझा मित्र ___ (you are my friend)', 'आहेस', 'तू … आहेस.'),
      sort('One, or more than one?', ['one', 'more'], [['मी आहे', 0], ['तू आहेस', 0], ['ती आहे', 0], ['आम्ही आहोत', 1], ['ते सगळे आहेत', 1], ['आपण आहोत', 1]], 'आहोत and आहेत are plural.', 6)] },
    { id: 'false', name: 'False friends', acts: () => [
      say('Careful! Some words look like Hindi and mean something else. If a teacher promises you <b>शिक्षा</b> in Marathi, run: it means <b>punishment</b>.', big('शिक्षा', '≠', 'शिक्षण')),
      match('Marathi word → real meaning', [['शिक्षा', 'punishment'], ['राग', 'anger'], ['ताई', 'elder sister'], ['चेष्टा', 'teasing'], ['संसार', 'married life, household']], 'In Hindi: education, melody, aunt, effort, world.'),
      pick('<b class="big">तिला राग आला.</b>', ['She got angry.', 'She sang a raga.', 'She fell in love.'], 'राग येणे = गुस्सा आना.'),
      pick('<b class="big">मी अभ्यास करतो.</b> The boy is…', ['studying', 'exercising', 'resting'], 'अभ्यास is mostly study in Marathi: पढ़ाई.'),
      mt('“education” in Marathi', 'शिक्षण', 'Not शिक्षा!'),
      pick('Who is your <b>आई</b>?', ['your mother', 'your aunt', 'someone who came'], 'In Hindi आई is “came”. In Marathi she raised you.')] },
    { id: 'three', name: 'A third gender', acts: () => [
      say('Hindi has two genders. Marathi kept Sanskrit’s <b>three</b>. The extra one, neuter, uses <b>ते</b>.', big('तो', 'ती', 'ते') + '<p>तो मुलगा · ती मुलगी · ते मूल (child)</p>'),
      sort('तो, ती or ते?', ['तो', 'ती', 'ते'], [['रस्ता', 0], ['चहा', 0], ['आंबा', 0], ['बाजार', 0], ['शाळा', 1], ['नदी', 1], ['खुर्ची', 1], ['पोळी', 1], ['घर', 2], ['पुस्तक', 2], ['झाड', 2], ['पाणी', 2], ['दूध', 2]], 'घर, पुस्तक, पाणी and दूध are masculine or feminine in Hindi, but neuter here.', 10),
      match('“Good” changes its ending', [['मुलगा', 'चांगला'], ['मुलगी', 'चांगली'], ['घर', 'चांगलं']], 'ा, ी, and a nasal ं for neuter (चांगले in formal writing).'),
      pick('“A big tree”', ['मोठं झाड', 'मोठा झाड', 'मोठी झाड'], 'झाड is neuter.'),
      mt('“good book” (पुस्तक is neuter)', ['चांगलं पुस्तक', 'चांगले पुस्तक'], 'चांगलं in speech, चांगले in formal writing.')] }
  ] },
  { id: 'glue', name: 'Glue on the ending', sa: 'प्रत्यय', hue: 165, blurb: 'में, पर, को, से stick to the word.', stops: [
    { id: 'in', name: 'In and on', acts: () => [
      say('Hindi writes “घर में”. Marathi glues it on: <b>घरात</b>. Just like Sanskrit’s गृहे!', big('घर', '+', 'त', '→', 'घरात')),
      match('Glue it on', [['में', '-त'], ['पर', '-वर'], ['को', '-ला'], ['से (with, by)', '-ने'], ['के लिए', '-साठी']], 'Five endings, most of daily life.'),
      pick('“in the market” (बाजार)', ['बाजारात', 'बाजारला', 'बाजारवर'], 'बाजार → बाजारा + त.'),
      say('Before the glue, the word often changes shape. शाळा becomes शाळे-, झाड becomes झाडा-, मुलगा becomes मुला-.', big('शाळा', '→', 'शाळेत')),
      match('Match', [['शाळेत', 'in school'], ['झाडावर', 'on the tree'], ['मुलाला', 'to the boy'], ['आईसाठी', 'for mother']], 'Shape-shift, then glue.'),
      mt('“in the house”', 'घरात', 'घर + त → घरात.'), mt('“on the tree”', 'झाडावर', 'झाड → झाडा + वर.')] },
    { id: 'whose', name: 'Whose?', acts: () => [
      say('का / की / के becomes <b>चा / ची / चं</b>. It agrees with the thing owned, exactly as in Hindi.', big('रवीचा भाऊ', 'रवीची बहीण', 'रवीचं घर')),
      sort('चा, ची or चं?', ['रवीचा …', 'रवीची …', 'रवीचं …'], [['भाऊ', 0], ['चहा', 0], ['मित्र', 0], ['बहीण', 1], ['शाळा', 1], ['खुर्ची', 1], ['घर', 2], ['पुस्तक', 2], ['नाव', 2]], 'Look at the thing, not the owner.', 8),
      match('My, your, our', [['मेरा घर', 'माझं घर'], ['तेरा घर', 'तुझं घर'], ['आपका घर', 'तुमचं घर'], ['हमारा घर', 'आमचं घर']], 'Same endings on every owner.'),
      mb('This is my sister’s book.', 'हे माझ्या बहिणीचं पुस्तक आहे', 'माझं बहीण', 'बहीण → बहिणी + चं. And माझी → माझ्या before a glued word.'),
      mt('“Your name” (polite: तुमचं …)', ['तुमचं नाव', 'तुमचे नाव'], 'तुमचं नाव काय आहे? = What is your name?')] },
    { id: 'want', name: 'Want, don’t want', acts: () => [
      say('The most useful word in Maharashtra: <b>नको</b>. No thanks, don’t want it, please don’t. Its opposite is <b>हवं</b> or <b>पाहिजे</b>.', big('मला', 'चहा', 'हवा')),
      pick('A waiter offers more rice. You are full.', ['नको, पुरे.', 'हवं आहे.', 'कुठे आहे?'], 'पुरे = बस, enough.'),
      mb('I want water.', 'मला पाणी हवं आहे', 'मी नको', 'मला = मुझे. “To me water is wanted”, like मुझे पानी चाहिए.'),
      pick('“I don’t want tea.”', ['मला चहा नको.', 'मी चहा नाही.', 'मला चहा आहे.'], 'नको already contains the “not”.'),
      match('Pick the reply', [['चहा हवा का?', 'हो, हवा'], ['अजून भात?', 'नको, पुरे'], ['तू कुठे आहेस?', 'घरी आहे'], ['हे काय आहे?', 'पुस्तक आहे']], 'का at the end makes a yes-no question.'),
      mt('“to me” (मुझे)', 'मला', 'मी → मला.')] }
  ] },
  { id: 'move', name: 'Doing things', sa: 'क्रिया', hue: 300, blurb: 'Go, eat, come. Now, then, tomorrow.', stops: [
    { id: 'now', name: 'I go, she goes', acts: () => [
      say('In Hindi: जाता हूँ / जाती हूँ. Marathi squeezes it into one word: <b>मी जातो</b> (he says), <b>मी जाते</b> (she says).', big('जातो', 'जाते', 'जातात')),
      match('Who is going?', [['तो', 'जातो'], ['ती', 'जाते'], ['ते सगळे', 'जातात'], ['तुम्ही', 'जाता']], 'त marks the present, the vowel marks the person.'),
      pick('<b class="big">मुलं शाळेत जातात.</b>', ['The children go to school.', 'The boy goes to school.', 'The children are at home.'], 'मूल → मुलं, many.'),
      mb('She drinks tea.', 'ती चहा पिते', 'पितो तो', 'पितो for him, पिते for her.'),
      mt('तो भात ___ (he eats: खाणे)', 'खातो', 'खा + तो.'), mt('ते मराठी ___ (they speak: बोलणे)', 'बोलतात', 'बोल + तात.')] },
    { id: 'days', name: 'कल is broken', acts: () => [
      say('In Hindi कल is yesterday <b>and</b> tomorrow. Marathi fixed that bug.', big('काल', 'आज', 'उद्या') + '<p>yesterday · today · tomorrow</p>'),
      sort('When?', ['काल', 'उद्या'], [['मी आलो', 0], ['ती गेली', 0], ['तो आला', 0], ['मी येईन', 1], ['तो जाईल', 1], ['ती येईल', 1]], 'ल + gender = past. ईन / ईल = future.', 6),
      pick('<b class="big">मी उद्या येईन.</b>', ['I will come tomorrow.', 'I came yesterday.', 'I come every day.'], 'येईन = आऊँगा / आऊँगी. No gender in it!'),
      match('Hindi → Marathi', [['गया', 'गेला'], ['गई', 'गेली'], ['जाएगा', 'जाईल'], ['जाता है', 'जातो']], 'गेला, गेली: same endings as Hindi.'),
      pick('“I ate a mango.” (आंबा is masculine)', ['मी आंबा खाल्ला.', 'मी आंबा खातो.', 'मी आंबा खाईन.'], 'Like मैंने आम खाया, but मी needs no ने. The verb agrees with the mango.'),
      mt('“tomorrow”', 'उद्या', 'उद्या: tomorrow only.')] },
    { id: 'we', name: 'Two kinds of “we”', acts: () => [
      say('Marathi asks: does “we” include the person you are talking to? <b>आपण</b> = you and I. <b>आम्ही</b> = we, not you.', big('आपण', '≠', 'आम्ही')),
      pick('“Shall <b>we</b> go for tea?” You are inviting a friend.', ['आपण', 'आम्ही'], 'The friend is included.'),
      pick('“<b>We</b> got married last year,” a couple tells you.', ['आम्ही', 'आपण'], 'You were not part of that.'),
      sort('आपण or आम्ही?', ['आपण', 'आम्ही'], [['Let’s eat!', 0], ['We two should talk.', 0], ['Shall we start?', 0], ['We live in Pune. And you?', 1], ['We are leaving, bye!', 1], ['We will call you.', 1]], 'Is the listener in the group?', 6),
      pick('आपण can also be…', ['a very polite “you”', 'a rude “you”', '“they”'], 'Like आप in Hindi.')] }
  ] },
  { id: 'street', name: 'On the street', sa: 'बाहेर', hue: 205, blurb: 'Food, directions, a bargain.', stops: [
    { id: 'ask', name: 'Question words', acts: () => [
      match('Hindi → Marathi', [['क्या', 'काय'], ['कहाँ', 'कुठे'], ['कौन', 'कोण'], ['कब', 'कधी'], ['क्यों', 'का'], ['कितना', 'किती']], 'All start with क, as in Hindi and Sanskrit.'),
      pick('How do you ask a man “How are you?”', ['तू कसा आहेस?', 'तू कशी आहेस?', 'तू कोण आहेस?'], 'कसा for him, कशी for her.'),
      mb('Where is the school?', 'शाळा कुठे आहे', 'काय कधी', 'कुठे sits where the answer would.'),
      match('Which way?', [['उजवीकडे', 'to the right'], ['डावीकडे', 'to the left'], ['सरळ', 'straight'], ['जवळ', 'near'], ['लांब', 'far']], 'सरळ is Hindi “easy” and Marathi “straight”.'),
      mt('“where?”', 'कुठे', 'कहाँ → कुठे.')] },
    { id: 'food', name: 'Order like a local', acts: () => [
      say('To ask politely, use <b>द्या</b> (दीजिए).', big('एक', 'चहा', 'द्या')),
      match('On the menu', [['पोळी', 'flatbread'], ['भात', 'rice'], ['भाजी', 'vegetable dish'], ['तिखट', 'spicy'], ['गोड', 'sweet']], 'तिखट नको = not spicy, please.'),
      mb('Give me two teas, please.', 'मला दोन चहा द्या', 'नको मी', 'Numbers: एक, दोन, तीन, चार, पाच.'),
      match('Count', [['6', 'सहा'], ['7', 'सात'], ['8', 'आठ'], ['9', 'नऊ'], ['10', 'दहा']], 'Only सहा, नऊ and दहा need a second look.'),
      pick('<b class="big">जेवण खूप छान होतं!</b> The cook will…', ['smile', 'cry', 'bring the bill'], '“The food was very nice!”'),
      pick('Two च sounds! In चहा and चार it is the Hindi च. In चमचा and चांगला it is closer to…', ['ts', 'sh', 'k'], 'Tongue on the teeth: tsamtsā, tsānglā.')] },
    { id: 'deal', name: 'Strike a bargain', boss: 1, acts: () => [
      say('Vegetable market. You need potatoes, and you will not pay the first price.', '', 'Let me at it'),
      pick('Ask the price of this vegetable.', ['ही भाजी कशी दिली?', 'ही भाजी कुठे आहे?', 'ही भाजी कोण आहे?'], '“How did you give it?” is how you ask.'),
      pick('<b class="big">चाळीस रुपये किलो.</b> That is…', ['40 a kilo', '14 a kilo', '4 a kilo'], 'चाळीस = चालीस.'),
      mb('It is very expensive.', 'हे खूप महाग आहे', 'स्वस्त कमी', 'महाग = महँगा, स्वस्त = सस्ता.'),
      pick('Now say “Reduce it a little.”', ['थोडं कमी करा.', 'थोडं जास्त करा.', 'थोडं पाणी द्या.'], 'कमी = less.'),
      mt('“Thank you”', 'धन्यवाद', 'You got your potatoes.'),
      sort('Friendly or refusing?', ['yes, good', 'no'], [['ठीक आहे', 0], ['छान!', 0], ['हो', 0], ['हवं आहे', 0], ['नको', 1], ['नाही', 1], ['पुरे', 1]], 'You can now survive in Pune.', 7)] }
  ] }
  ];

  const EN = [
  { id: 'exact', name: 'The exact word', sa: 'Precision', hue: 205, blurb: 'You know the words. Now pick the right one.', stops: [
    { id: 'pairs', name: 'Almost twins', acts: () => [
      say('Fluent speakers rarely lack words. They reach for the one <b>next to</b> the right one.', big('imply', '≠', 'infer')),
      pick('From your silence, I ___ that you disagree.', ['infer', 'imply'], 'The speaker implies; the listener infers.'),
      pick('We need a ___ judge, with no stake in the result.', ['disinterested', 'uninterested'], 'Disinterested = impartial. Uninterested = bored.'),
      match('Match', [['historic', 'important in history'], ['historical', 'about the past'], ['economic', 'about the economy'], ['economical', 'not wasteful'], ['continual', 'stopping and starting again'], ['continuous', 'never stopping']], 'One syllable, a different idea.'),
      pick('The medicine had no ___ on him.', ['effect', 'affect'], 'Usually effect is the noun, affect the verb.'),
      et('The wine <b>compl_ments</b> the fish: they go well together. Type the full word.', 'complements', 'Complement completes. Compliment is praise.')] },
    { id: 'very', name: 'Retire “very”', acts: () => [
      say('“Very” is often a sign that a better word is waiting.', big('very tired', '→', 'exhausted')),
      match('Upgrade it', [['very angry', 'furious'], ['very hungry', 'ravenous'], ['very small', 'minuscule'], ['very clear', 'lucid'], ['very talkative', 'garrulous'], ['very careful', 'meticulous']], 'One word, more force.'),
      et('very <b>cold</b>: fr______', ['freezing', 'frigid'], 'Freezing, frigid.'), et('very <b>tired</b>: ex_______', 'exhausted', 'Exhausted.'),
      pick('He gave a ___ answer: two words, slightly rude.', ['curt', 'concise', 'succinct'], 'Concise and succinct are praise. Curt is not.'),
      pick('Which one means “lasting a very short time”?', ['ephemeral', 'perennial', 'eternal'], 'Greek ephemeros: lasting a day.')] },
    { id: 'shade', name: 'Praise or insult?', acts: () => [
      say('Two words can describe the same fact, yet one is a gift and the other a slap.', big('thrifty', 'stingy')),
      sort('Which is it?', ['praise', 'criticism'], [['thrifty', 0], ['stingy', 1], ['curious', 0], ['nosy', 1], ['assertive', 0], ['pushy', 1], ['childlike', 0], ['childish', 1], ['determined', 0], ['pig-headed', 1], ['confident', 0], ['cocky', 1]], 'Same behaviour, opposite verdicts.', 10),
      match('Find the unkind twin', [['slim', 'scrawny'], ['relaxed', 'lazy'], ['cautious', 'timid'], ['generous', 'extravagant'], ['unique', 'weird']], 'Writers steer you with these. Notice it.'),
      pick('“The minister’s <b>scheme</b>” sounds…', ['shady, to an American ear', 'neutral everywhere', 'admiring'], 'In British and Indian English a scheme is just a plan. In American English it suggests a plot.'),
      pick('Most neutral?', ['The company dismissed 40 people.', 'The company axed 40 people.', 'The company let 40 people go.'], '“Axed” is dramatic; “let go” is soft.')] }
  ] },
  { id: 'world', name: 'India → world', sa: 'Usage', hue: 28, blurb: 'Fine at home, puzzling abroad.', stops: [
    { id: 'desi', name: 'Lost in Heathrow', acts: () => [
      say('Indian English is a real variety, not a mistake. But some phrases stop working once you leave India.', big('prepone', '→', 'bring forward')),
      match('What will the world understand?', [['do the needful', 'please take care of it'], ['out of station', 'out of town'], ['passed out of college', 'graduated'], ['revert to me', 'reply to me'], ['good name', 'name']], 'Abroad, “passed out” means fainted.'),
      pick('Which works everywhere?', ['Let’s discuss the plan.', 'Let’s discuss about the plan.', 'Let’s do discussion on the plan.'], 'Discuss takes no “about”. Neither does “mention”.'),
      pick('“I have a doubt.” Outside India this sounds like…', ['I do not believe you', 'I have a question', 'I need help'], 'Say “I have a question”.'),
      et('He is my cousin <s>brother</s>. In standard English, just: my ______', 'cousin', 'Cousin covers all of them.'),
      sort('Global or Indian?', ['works everywhere', 'mostly Indian'], [['Could you reply by Friday?', 0], ['She graduated in 2020.', 0], ['Kindly do the needful.', 1], ['He is out of station.', 1], ['The meeting was preponed.', 1], ['The meeting was moved up.', 0]], 'Keep both, and choose.', 6)] },
    { id: 'time', name: 'Tenses that leak from Hindi', acts: () => [
      say('मैं दो साल <b>से</b> यहाँ रह रहा हूँ. Hindi uses the present. English wants <b>have been</b>.', big('have', 'been', 'living')),
      pick('Which is right?', ['I have been living here for two years.', 'I am living here since two years.', 'I live here from two years.'], 'For + a length. Since + a starting point.'),
      sort('since or for?', ['since', 'for'], [['Monday', 0], ['2019', 0], ['childhood', 0], ['this morning', 0], ['three days', 1], ['a long time', 1], ['ages', 1], ['ten minutes', 1]], 'Point: since. Length: for.', 8),
      pick('Which is right?', ['I saw him yesterday.', 'I have seen him yesterday.', 'I had saw him yesterday.'], 'A finished time (yesterday) needs the simple past.'),
      pick('Which is right?', ['I have two brothers.', 'I am having two brothers.', 'I am owning two brothers.'], 'Have, know, want, believe: usually no -ing for states.'),
      eb('Put it in order: मैं उसे बचपन से जानता हूँ', 'I have known her since childhood', 'am from', 'A state that began in the past and continues.')] },
    { id: 'the', name: 'a, an, the, nothing', acts: () => [
      say('Hindi has no articles, so this one never feels obvious. Ask: <b>does my listener know which one?</b> Yes: the. No: a.'),
      sort('a or an?', ['a', 'an'], [['university', 0], ['European city', 0], ['one-way street', 0], ['hour', 1], ['MBA', 1], ['honest man', 1], ['umbrella', 1], ['uniform', 0]], 'Sound decides, not spelling.', 8),
      pick('She is in ___ hospital. She broke her leg. (British)', ['no article', 'a', 'an'], 'As a patient: in hospital. American English says “in the hospital”.'),
      pick('___ honesty is rare.', ['no article', 'The', 'An'], 'Ideas in general take nothing. But: “the honesty of his answer”.'),
      pick('I saw ___ dog. ___ dog was wearing a hat.', ['a … The', 'the … A', 'a … A'], 'New first, then known.')] }
  ] },
  { id: 'tone', name: 'Tone', sa: 'Register', hue: 330, blurb: 'Same message, better reception.', stops: [
    { id: 'soft', name: 'Take the edge off', acts: () => [
      say('“You are wrong” and “I see it a little differently” carry the same message. Only one of them gets you invited back.'),
      sort('How does it land?', ['blunt', 'tactful'], [['Send me the file.', 0], ['Could you send me the file?', 1], ['That won’t work.', 0], ['I’m not sure that would work.', 1], ['You forgot the attachment.', 0], ['I don’t see an attachment. Could you resend it?', 1], ['Why is this late?', 0], ['When can we expect this?', 1]], 'Questions and “could” soften. So does leaving out “you”.', 8),
      pick('You need an answer today. Best line?', ['Could you let me know by 5 today?', 'Reply ASAP.', 'I am still waiting for your reply!!'], 'A clear time is firmer than an exclamation mark.'),
      pick('Which “sorry” actually apologises?', ['I’m sorry I missed the deadline.', 'I’m sorry you feel that way.', 'I’m sorry if anyone was offended.'], 'Name what you did. “If” and “you feel” dodge it.'),
      eb('Build a polite refusal.', 'I would love to help but cannot today', 'no am', 'A warm start, then a clear no.')] },
    { id: 'between', name: 'Between the lines', acts: () => [
      say('In British understatement, words often mean less than they say. Or far more.', big('“Interesting.”')),
      match('What they may really mean', [['“With all due respect…”', 'I disagree completely'], ['“That’s a brave idea.”', 'That’s a risky idea'], ['“I’ll bear it in mind.”', 'I’ll probably forget it'], ['“Not bad!”', 'Very good'], ['“I might join later.”', 'I’m not coming']], 'Tone and context decide. This is the joke version, but there is truth in it.'),
      pick('“Per my last email” usually signals…', ['irritation: you did not read it', 'gratitude', 'a new topic'], 'Kinder: “As a quick recap…”'),
      pick('“We should get lunch sometime!” is most likely…', ['a friendly goodbye', 'a fixed plan', 'a complaint'], 'A real plan has a day in it.'),
      et('A phrase that softens bad news by using a milder word (“passed away”) is a eu_______.', 'euphemism', 'Greek eu (good) + phēmē (speech).')] }
  ] },
  { id: 'flow', name: 'Sounding natural', sa: 'Idiom', hue: 145, blurb: 'Words that like each other.', stops: [
    { id: 'friends', name: 'Words that go together', acts: () => [
      say('Nothing is wrong with “strong rain”. It just never happens. Rain is <b>heavy</b>. These habits are called collocations.', big('heavy rain', 'strong tea')),
      sort('make, do or take?', ['make', 'do', 'take'], [['a decision', 0], ['an effort', 0], ['a mistake', 0], ['research', 1], ['someone a favour', 1], ['the laundry', 1], ['a risk', 2], ['notes', 2], ['a nap', 2]], 'No logic. Only habit.', 9),
      match('Best partner', [['a bitter', 'argument'], ['a narrow', 'escape'], ['a foregone', 'conclusion'], ['a vested', 'interest'], ['a rough', 'estimate']], 'Learn them in pairs.'),
      et('He is a h_____ smoker, and it was a h_____ price to pay. Same word:', 'heavy', 'Heavy rain, traffic, smoker, heart.'),
      pick('Most natural?', ['a steep learning curve', 'a tall learning curve', 'a strong learning curve'], 'Steep also goes with prices and hills.')] },
    { id: 'phrasal', name: 'Little words, big jobs', acts: () => [
      say('Phrasal verbs make speech sound relaxed. The small word changes everything.', big('put off', '≠', 'put up with')),
      match('Match', [['call off', 'cancel'], ['put off', 'postpone'], ['put up with', 'tolerate'], ['look into', 'investigate'], ['turn down', 'refuse'], ['come across', 'find by chance']], 'The one-word versions are more formal.'),
      pick('She brought ___ a good point in the meeting.', ['up', 'out', 'off'], 'Bring up = mention.'),
      pick('Two teams failed, but we pulled it ___.', ['off', 'over', 'through'], 'Pull off = succeed at something hard.'),
      et('Formal → casual: “tolerate” = put up ____', 'with', 'Put up with.'),
      pick('“The plan fell through” means it…', ['failed', 'worked', 'got bigger'], 'Fell through = did not happen.')] },
    { id: 'cut', name: 'Cut it', boss: 1, acts: () => [
      say('Good writers delete. Say the same thing with fewer words.', big('due to the fact that', '→', 'because')),
      match('Shrink it', [['at this point in time', 'now'], ['in order to', 'to'], ['a large number of', 'many'], ['in the event that', 'if'], ['has the ability to', 'can']], 'Every one of these is free space.'),
      pick('Which sentence is broken?', ['Walking home, the rain soaked me.', 'Walking home, I got soaked.', 'As I walked home, the rain soaked me.'], 'The rain was not walking home. That is a dangling modifier.'),
      pick('Tightest version?', ['We decided to wait.', 'We made a decision to wait.', 'A decision was made by us to wait.'], 'Use the verb hiding inside the noun.'),
      sort('its or it’s?', ['its', 'it’s'], [['The dog wagged ___ tail', 0], ['___ raining', 1], ['The firm lost ___ licence', 0], ['___ been a long day', 1], ['I think ___ broken', 1], ['A book and ___ cover', 0]], 'It’s = it is or it has. Nothing else.', 6),
      eb('Fix it: “The reason is because I was ill.”', 'The reason is that I was ill', 'because due', '“Reason” already says because.')] }
  ] },
  { id: 'roots', name: 'Under the hood', sa: 'Roots', hue: 265, blurb: 'One root unlocks ten words. Some you know from Sanskrit.', stops: [
    { id: 'latin', name: 'Root power', acts: () => [
      say('Learn the root and you can guess words you have never met.', big('bene', '+', 'fic', '→', 'beneficial') + '<p>bene = good</p>'),
      match('Root → meaning', [['bene', 'good'], ['mal', 'bad'], ['chron', 'time'], ['loqu', 'speak'], ['spect', 'look'], ['cred', 'believe']], 'Latin and Greek built the formal half of English.'),
      pick('A <b>malevolent</b> person wishes you…', ['harm', 'luck', 'sleep'], 'mal (bad) + vol (wish).'),
      pick('<b>Anachronism</b>: something in the wrong…', ['time', 'place', 'size'], 'A mobile phone in a film about Aśoka.'),
      et('From loqu/loc (speak): good at speaking = el_______', 'eloquent', 'e + loqu + ent.'),
      pick('<b>Incredulous</b> means you…', ['do not believe it', 'are not believable', 'are amazing'], 'Incredulous people face incredible stories.')] },
    { id: 'cousin', name: 'Cousins and guests', acts: () => [
      say('Sanskrit and English share an ancestor, thousands of years back. So some everyday words are <b>cousins</b>. Others are <b>guests</b>, borrowed later from India.', big('मातृ', 'mother')),
      match('Find the cousin', [['भ्रातृ', 'brother'], ['नामन्', 'name'], ['द्वार', 'door'], ['नव', 'new'], ['मूषक', 'mouse'], ['त्रि', 'three']], 'Inherited on both sides, not borrowed.'),
      sort('Cousin or guest?', ['cousin (shared ancestor)', 'guest (borrowed)'], [['mother', 0], ['two', 0], ['knee (जानु)', 0], ['widow (विधवा)', 0], ['is (अस्ति)', 0], ['avatar', 1], ['jungle', 1], ['shampoo', 1], ['loot', 1], ['pyjamas', 1]], 'Basic words are inherited. Things and ideas travel.', 9),
      pick('Sanskrit <b>प</b> often matches English <b>f</b>: पितृ → father. So पाद is…', ['foot', 'path', 'pad'], 'This regular shift is part of Grimm’s law. त् → th in त्रि → three is the same law.'),
      et('दन्त is a cousin of the Latin root in the word for a tooth doctor: d______', 'dentist', 'And of “tooth” itself.')] }
  ] }
  ];

  /* ---------- reading ----------  lines: [text with {word=meaning}, translation]  */
  const ind = (s, end) => s.split(';').map(x => { const [w, g] = x.trim().split('='); return g ? `{${w}=${g}}` : w; }).join(' ') + end;
  const S = (s, t, e) => [ind(s, e || ' ।'), t], MM = (s, t, e) => [ind(s, e || '.'), t], E = s => [s];
  const R = [
    { id: 'sa-crow', lang: 'sa', lv: 1, t: 'तृषितः काकः', en: 'The thirsty crow', lines: [
      S('एकः=one; काकः=crow (doer); तृषितः=thirsty; अस्ति=is', 'There is a thirsty crow.'), S('सः=he; जलम्=water (target); अन्विष्यति=looks for', 'He looks for water.'), S('सः=he; एकं=one; घटं=pot (target); पश्यति=sees', 'He sees a pot.'), S('घटे=in the pot; स्वल्पं=very little; जलम्=water; अस्ति=is', 'There is very little water in the pot.'), S('काकः=crow; चिन्तयति=thinks', 'The crow thinks.'), S('सः=he; पाषाणान्=stones (targets); आनयति=brings', 'He brings stones.'), S('सः=he; पाषाणान्=stones; घटे=into the pot; क्षिपति=throws', 'He throws the stones into the pot.'), S('जलम्=water (doer); उपरि=upward; आगच्छति=comes', 'The water comes up.'), S('काकः=crow; जलं=water; पिबति=drinks', 'The crow drinks the water.'), S('सः=he; सुखेन=happily; गच्छति=goes', 'He goes off happily.')],
      q: [pick('कुत्र जलम् अस्ति? (Where is the water?)', ['घटे', 'वृक्षे', 'काके'], 'घटे: सप्तमी, in the pot.'), pick('काकः कान् आनयति? (What does the crow bring?)', ['पाषाणान्', 'घटान्', 'काकान्'], 'पाषाणान्: द्वितीया, many.'), pick('Why does the water rise?', ['the stones take up space', 'it rains', 'the pot is small'], 'सः पाषाणान् घटे क्षिपति।')] },
    { id: 'sa-lion', lang: 'sa', lv: 2, t: 'सिंहः मूषकः च', en: 'The lion and the mouse', lines: [
      S('वने=in the forest; एकः=one; सिंहः=lion; वसति=lives', 'In a forest lives a lion.'), S('एकः=one; मूषकः=mouse; तस्य=his; उपरि=on top of; धावति=runs', 'A mouse runs over him.'), S('सिंहः=lion; कुप्यति=gets angry', 'The lion gets angry.'), S('सः=he; मूषकं=mouse (target); गृह्णाति=grabs', 'He grabs the mouse.'), S('मूषकः=mouse; वदति=says; मां=me; मुञ्च=release! (लोट्)', 'The mouse says: let me go!'), S('अहं=I; तव=your; साहाय्यं=help; करिष्यामि=will do (लृट्)', 'I will help you.'), S('सिंहः=lion; हसति=laughs; मूषकं=mouse; च=and; मुञ्चति=releases', 'The lion laughs and lets the mouse go.'), S('एकदा=one day; सिंहः=lion; जाले=in a net; पतति=falls', 'One day the lion falls into a net.'), S('मूषकः=mouse; तस्य=his; शब्दं=sound (target); शृणोति=hears', 'The mouse hears him.'), S('सः=he; दन्तैः=with teeth (many); जालं=net; कृन्तति=cuts', 'He cuts the net with his teeth.'), S('सिंहः=lion; मुक्तः=freed (मुच् + क्त); भवति=becomes', 'The lion is free.')],
      q: [pick('मूषकः कैः जालं कृन्तति?', ['दन्तैः', 'पादैः', 'हस्तैः'], 'दन्तैः: तृतीया plural, the tool.'), pick('Why did the lion laugh?', ['a mouse offering help seemed absurd', 'he was happy to eat', 'the net was funny'], 'He could not imagine needing a mouse.'), pick('मुक्तः comes from…', ['मुच् + क्त', 'मुद् + क्त', 'भुज् + क्त'], 'च् → क् before त: चोः कुः.')] },
    { id: 'sa-rama', lang: 'sa', lv: 3, t: 'रामस्य कथा', en: 'Rāma’s story, in the past tense', lines: [
      S('दशरथः=Daśaratha; अयोध्यायाः=of Ayodhyā; राजा=king; आसीत्=was', 'Daśaratha was king of Ayodhyā.'), S('तस्य=his; चत्वारः=four; पुत्राः=sons; आसन्=were', 'He had four sons.'), S('रामः=Rāma; ज्येष्ठः=eldest; पुत्रः=son; आसीत्=was', 'Rāma was the eldest son.'), S('रामः=Rāma; पितुः=of (his) father; वचनेन=by the word; वनम्=to the forest; अगच्छत्=went', 'At his father’s word, Rāma went to the forest.'), S('सीता=Sītā; लक्ष्मणः=Lakṣmaṇa; च=and; तेन=with him; सह=along; अगच्छताम्=went (the two)', 'Sītā and Lakṣmaṇa went with him.'), S('रावणः=Rāvaṇa; सीताम्=Sītā (target); अहरत्=carried off', 'Rāvaṇa carried Sītā off.'), S('रामः=Rāma; वानराणां=of the monkeys; साहाय्येन=with the help; लङ्काम्=to Laṅkā; अगच्छत्=went', 'With the monkeys’ help, Rāma went to Laṅkā.'), S('सः=he; रावणम्=Rāvaṇa (target); अजयत्=defeated', 'He defeated Rāvaṇa.'), S('अनन्तरं=afterwards; रामः=Rāma; अयोध्यां=to Ayodhyā; प्रत्यागच्छत्=came back', 'Then Rāma returned to Ayodhyā.')],
      q: [pick('Why अगच्छताम् and not अगच्छत्?', ['two people went', 'it is the future', 'Sītā is feminine'], 'द्विवचन: Sītā and Lakṣmaṇa.'), pick('कः सीताम् अहरत्?', ['रावणः', 'रामः', 'लक्ष्मणः'], 'The doer has ः.'), pick('What do the verbs share?', ['अ in front: लङ्, the past', 'ति at the end', 'they are orders'], 'अगच्छत्, अहरत्, अजयत्.')] },
    { id: 'mr-meera', lang: 'mr', lv: 1, t: 'मीराचं घर', en: 'Meera’s home', lines: [
      MM('माझं=my; नाव=name; मीरा=Meera; आहे=is', 'My name is Meera.'), MM('मी=I; पुण्यात=in Pune; राहते=live (she)', 'I live in Pune.'), MM('माझ्या=my; घरी=at home; आई=mother; बाबा=father; आणि=and; एक=one; भाऊ=brother; आहेत=are', 'At home there are my mother, father and a brother.'), MM('आमचं=our; घर=house; लहान=small; आहे,=is,; पण=but; सुंदर=beautiful; आहे=is', 'Our house is small but beautiful.'), MM('घरासमोर=in front of the house; एक=one; मोठं=big (neuter); झाड=tree; आहे=is', 'There is a big tree in front of the house.'), MM('त्या=that; झाडावर=on the tree; खूप=many; पक्षी=birds; बसतात=sit', 'Many birds sit on that tree.'), MM('रोज=every day; सकाळी=in the morning; मी=I; चहा=tea; पिते=drink (she)', 'Every morning I drink tea.'), MM('संध्याकाळी=in the evening; आम्ही=we; सगळे=all; एकत्र=together; जेवतो=eat a meal', 'In the evening we all eat together.')],
      q: [pick('मीरा कुठे राहते?', ['पुण्यात', 'मुंबईत', 'शाळेत'], 'पुणे → पुण्यात.'), pick('How do you know the speaker is a woman?', ['राहते, पिते', 'आहे', 'आमचं'], 'A man would say राहतो, पितो.'), pick('पक्षी कुठे बसतात?', ['झाडावर', 'घरात', 'खुर्चीवर'], 'झाड + वर.')] },
    { id: 'mr-market', lang: 'mr', lv: 1, t: 'बाजारात', en: 'At the market', lines: [
      MM('ही=this; भाजी=vegetable; कशी=how; दिली=given', '“How much is this vegetable?”', '?'), MM('चाळीस=forty; रुपये=rupees; किलो=a kilo', '“Forty rupees a kilo.”'), MM('खूप=very; महाग=expensive; आहे=is', '“That is very expensive.”'), MM('थोडं=a little; कमी=less; करा=make (polite)', '“Bring it down a little.”'), MM('बरं,=all right,; पस्तीस=thirty-five; द्या=give (polite)', '“All right, give me thirty-five.”'), MM('ठीक=fine; आहे=is', '“Fine.”'), MM('एक=one; किलो=kilo; द्या=give (polite)', '“Give me one kilo.”'), MM('आणखी=more; काही=something; हवं=wanted; आहे=is; का=(question)', '“Would you like anything else?”', '?'), MM('नको,=no thanks,; धन्यवाद=thank you', '“No thanks. Thank you.”')],
      q: [pick('Final price per kilo?', ['35', '40', '45'], 'पस्तीस.'), pick('Who says “थोडं कमी करा”?', ['the buyer', 'the seller', 'a passer-by'], 'Only a buyer wants it lower.'), pick('What does का do at the end?', ['makes a yes-no question', 'means why', 'means of'], 'At the front or middle it can mean “why”.')] },
    { id: 'mr-crow', lang: 'mr', lv: 2, t: 'तहानलेला कावळा', en: 'The thirsty crow again. Compare it with the Sanskrit one!', lines: [
      MM('एक=one; कावळा=crow; खूप=very; तहानलेला=thirsty; होता=was', 'A crow was very thirsty.'), MM('त्याला=to him; पाणी=water; हवं=wanted; होतं=was', 'He wanted water.'), MM('त्याला=to him; एक=one; मडकं=clay pot; दिसलं=appeared', 'He saw a pot.'), MM('मडक्यात=in the pot; पाणी=water; खूप=very; कमी=little; होतं=was', 'There was very little water in the pot.'), MM('कावळ्याने=crow (doer, like ने); विचार=thought; केला=did', 'The crow thought about it.'), MM('त्याने=he (doer); लहान=small; दगड=stones; उचलले=picked up', 'He picked up small stones.'), MM('त्याने=he (doer); ते=those; मडक्यात=into the pot; टाकले=dropped', 'He dropped them into the pot.'), MM('हळूहळू=slowly; पाणी=water; वर=up; आलं=came', 'Slowly the water came up.'), MM('कावळा=crow; पाणी=water; प्यायला=drank; आणि=and; उडून=having flown; गेला=went', 'The crow drank the water and flew away.')],
      q: [pick('मडक्यात काय होतं?', ['पाणी', 'दगड', 'दूध'], 'Very little, but water.'), pick('कावळा → कावळ्याने. What happened?', ['shape-shift, then ने', 'it became plural', 'it became feminine'], 'कावळा → कावळ्या + ने.'), pick('In which of the two crow stories is the pot घट?', ['the Sanskrit one', 'the Marathi one', 'both'], 'Sanskrit घट, Marathi मडकं.')] },
    { id: 'en-mail', lang: 'en', lv: 1, t: 'The polite email', en: 'Read the tone, not only the words', lines: [
      E('Hi Arjun,'), E('Thanks for sending the draft over so {promptly=quickly, without delay}. There is a lot to like here, and I can see how much work went into the first section.'), E('I did wonder whether the conclusion might be a touch {ambitious=aiming high; here, politely: more than you can prove} given the data we have. It may be worth another look before it goes to the client. I would also {hold off on=wait before doing} the third chart for now.'), E('No rush at all, though it would be {ideal=best; here, a soft way to say “needed”} to have the next version before I meet them on Thursday morning.'), E('Best,'), E('Helen')],
      q: [pick('What does Helen think of the conclusion?', ['It claims too much', 'It is excellent', 'It is too short'], '“A touch ambitious given the data” is a polite no.'), pick('What should happen to the third chart?', ['Leave it out for now', 'Make it bigger', 'Send it first'], 'Hold off on = do not do yet.'), pick('When is the new version really due?', ['by Wednesday', 'whenever he likes', 'next month'], '“No rush” is cancelled by “before Thursday morning”.')] },
    { id: 'en-story', lang: 'en', lv: 2, t: 'The last customer', en: 'A story that does not tell you everything', lines: [
      E('The bell over the door rang at two minutes to eight. Mrs. D’Souza did not look up from the till. She slid the “Closed” sign back into its drawer.'), E('“The usual?” she said.'), E('The old man nodded, and studied the shelves as though he had never seen them. She wrapped two buns, though he had asked for one, and {rang up=recorded the price of a sale} the price of one.'), E('“Your friend not coming today either?” she asked, and at once wished she had not.'), E('He {smoothed=pressed flat with the hand} the paper bag along its fold. “It’s a good bun,” he said at last. “She always said the second was for the walk home.”'), E('Outside, the streetlights {flickered=shone unsteadily} on. Mrs. D’Souza waited until he had turned the corner before she hung up the sign.')],
      q: [pick('Why does she put the “Closed” sign back in the drawer?', ['She keeps the shop open for him', 'She lost the key', 'It is still early afternoon'], 'She knew who it was without looking up.'), pick('What has most likely happened to the friend?', ['She has died', 'She moved shops', 'She dislikes buns'], '“She always said”: the past tense, and Mrs. D’Souza’s regret.'), pick('The second bun is…', ['a quiet kindness', 'a mistake at the till', 'yesterday’s bread'], 'She charges for one, and never mentions it.')] },
    { id: 'en-argue', lang: 'en', lv: 3, t: 'Is a shorter book a better book?', en: 'Follow an argument and find the gap', lines: [
      E('Readers finish short books more often than long ones. Some publishers {conclude=decide after reasoning} from this that readers prefer short books, and ask their authors to cut.'), E('The reasoning is {seductive=attractive, perhaps misleadingly}, but it confuses finishing with enjoying. People also finish a glass of water more often than a wedding feast; nobody {infers=works out from evidence} that they would rather have the water.'), E('A better question is what a page costs the reader and what it returns. A dull paragraph is too long at forty words. A fine one is not {padding=useless extra words} at four hundred.'), E('None of this is a licence to ramble. Most drafts, {including this one=the writer admits it happily}, improve when a tenth of them disappears. But the tenth should be chosen by asking which sentences do no work, and not by counting how many there are.')],
      q: [pick('What mistake does the writer accuse publishers of?', ['Treating “finished” as “preferred”', 'Printing too many books', 'Paying authors badly'], 'People may finish a short book simply because it is short.'), pick('What is the wedding feast doing here?', ['Showing the publishers’ logic is absurd', 'Praising long books', 'Changing the subject'], 'An analogy: same reasoning, silly result.'), pick('Would the writer support cutting text?', ['Yes, if it removes sentences that do no work', 'No, never', 'Yes, always to a fixed length'], 'The last paragraph keeps the good half of the idea.')] },
    { id: 'en-panini', lang: 'en', lv: 3, t: 'The grammarian’s machine', en: 'About your other hobby', lines: [
      E('More than two thousand years ago, Pāṇini described Sanskrit in roughly four thousand rules, many of them shorter than this sentence. The {brevity=shortness} was not vanity. The work was made to be memorised, and every syllable saved was one fewer to carry.'), E('What makes it {uncanny=strangely familiar, almost unsettling} to modern readers is how the rules behave. They refer to one another. They feed their results to later rules. Some are {invisible to=cannot be noticed by} others by design. A programmer who opens the book feels less like a student of an ancient language than like someone reading {unfamiliar=not known before} code.'), E('The comparison can be pushed too far. Pāṇini was not building a computer; he was describing how people spoke. Still, he saw that a finite list of rules could account for an endless number of sentences. It is hard to name an older idea that still feels so new.')],
      q: [pick('Why were the rules kept so short?', ['They had to be memorised', 'Paper was costly', 'Pāṇini was in a hurry'], 'Every syllable was something to carry.'), pick('“Some are invisible to others by design.” You know this as…', ['असिद्ध', 'अनुवृत्ति', 'गुण'], 'The one-way mirror!'), pick('The writer’s attitude to the computer comparison is…', ['useful, within limits', 'complete nonsense', 'exactly right'], '“Can be pushed too far… Still…”')] }
  ];

  const plain = r => r.lines.map(l => l[0].replace(/\{([^=}]+)=[^}]*\}/g, '$1'));
  const html = (r, i) => r.lines[i][0].replace(/\{([^=}]+)=([^}]*)\}/g, (_, w, g) => `<button type="button" class="gw" data-g="${g.replace(/"/g, '&quot;')}">${w}</button>`);
  /* passage: tap a word for its meaning, a line’s ⓘ for the translation */
  root.ACTS.passage = (h, a, fin) => {
    const r = a.r, sp = i => VOICE.btn(plain(r)[i].replace(/"/g, ''), r.lang), t0 = Date.now(), words = plain(r).join(' ').split(/\s+/).length;
    h.innerHTML = `<div class="ask"><b class="big">${r.t}</b><br><small>${r.en}</small></div><div class="ps ${r.lang}">${r.lines.map((l, i) => `<p>${html(r, i)} ${sp(i)}${l[1] ? `<button type="button" class="tr" data-i="${i}" aria-label="show translation">ⓘ</button><span class="tl" hidden>${l[1]}</span>` : ''}</p>`).join('')}</div><div class="gl" role="status">${r.lang === 'en' ? 'Tap an underlined word if you need it.' : 'Tap any word for its meaning. Try the whole line first.'}</div><p class="center"><button class="btn big fw">I have read it</button></p>`;
    const gl = h.querySelector('.gl');
    h.querySelector('.ps').onclick = e => { const g = e.target.closest('.gw'), t = e.target.closest('.tr'); if (g) { h.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); g.classList.add('on'); gl.innerHTML = `<b>${g.textContent}</b> ${g.dataset.g}`; } if (t) { const s = t.nextElementSibling; s.hidden = !s.hidden; } };
    h.querySelector('.fw').onclick = () => { r.wpm = Math.round(words / ((Date.now() - t0) / 6e4)); fin(null); };
    h.solve = () => { h.querySelector('.gw') && h.querySelector('.gw').click(); h.querySelector('.fw').click(); };
  };
  const readActs = r => [{ k: 'passage', r }, ...r.q.map(q => Object.assign({}, q, { q: `${q.q}<details class="lb"><summary>Look back</summary>${plain(r).map(x => `<p>${x}</p>`).join('')}</details>` }))];

  root.WORLDS = { mr: { id: 'mr', name: 'मराठी', en: 'Marathi', tag: 'For Hindi speakers. Learn only what is different.', ch: MR }, en: { id: 'en', name: 'English', en: 'English', tag: 'For people who already speak it. Sharper, warmer, more exact.', ch: EN } };
  root.READS = R; root.readActs = readActs;
  Object.values(root.WORLDS).forEach(w => w.ch.forEach(c => c.stops.forEach(s => Object.assign(s, { ch: c, key: `${w.id}.${c.id}.${s.id}`, w }))));

  /* ---------- pages ---------- */
  const DAY = 864e5, GAP = [0, 1, 3, 7, 21, 60], sh = a => root.ACTK.shuffle(a), LN = { sa: 'संस्कृतम्', mr: 'मराठी', en: 'English' };
  const st = () => { const S = QUEST.state; S.w = S.w || {}; S.r = S.r || {}; return S; };
  const flat = w => w.ch.flatMap(c => c.stops), isDone = s => !!st().w[s.key], due = s => isDone(s) && st().w[s.key].due <= Date.now();
  const next = w => flat(w).find(s => !isDone(s)), playable = s => s.acts().filter(a => a.k !== 'say');
  const mark = (s, stars, acc) => { const W = st().w, o = W[s.key], box = o && acc >= .6 ? Math.min(5, o.box + (o.due <= Date.now() ? 1 : 0)) : 1; W[s.key] = { box, stars: Math.max(stars, o ? o.stars : 0), due: Date.now() + GAP[box] * DAY }; };
  const bar = on => `<div class="langs" role="navigation" aria-label="language">${[['sa', '#/', 'संस्कृतम्'], ['mr', '#/world/mr', 'मराठी'], ['en', '#/world/en', 'English'], ['read', '#/read', '📖 Reading']].map(([k, h, n]) => `<a href="${h}" class="${k === on ? 'on' : ''}">${n}</a>`).join('')}</div>`;
  function world(main, id) {
    QUEST.load(); const w = root.WORLDS[id]; if (!w) return QUEST.home(main);
    const nx = next(w), f = flat(w).filter(due), n = flat(w).filter(isDone).length, rd = R.filter(r => r.lang === id), ur = rd.find(r => !st().r[r.id]);
    main.innerHTML = `<div class="quest">${bar(id)}<section class="hq"><div class="hq-bird">${FX.parrot(f.length ? 'think' : 'happy')}</div><div class="hq-main"><h1>${w.name}</h1><p class="hq-say">${n ? `${n} of ${flat(w).length} stops done.${f.length ? ` ${f.length} fading.` : ''}${nx ? ` Next: <b>${nx.name}</b>.` : ' You finished the trial. Tell me if you want more!'}` : w.tag}</p>
      <div class="row">${nx ? `<a class="btn big" href="#/step/${nx.key}">${n ? 'Continue' : 'Start'} ▸</a>` : ''}${n ? `<a class="btn ghost big" href="#/again/${id}">Refresh</a>` : ''}<a class="btn ghost big" href="#/read/${(ur || rd[0]).id}">📖 Read</a></div></div></section>
      ${w.ch.map(c => `<section class="chap" style="--h:${c.hue}"><header><h2>${c.name}</h2><span>${c.sa}</span><p>${c.blurb}</p></header><ol class="path">${c.stops.map((s, i) => { const o = st().w[s.key]; return `<li style="--x:${[0, 34, 0, -34][i % 4]}px"><a href="#/step/${s.key}" class="stop${o ? ' done' : ''}${due(s) ? ' fade' : ''}${s === nx ? ' cur' : ''}${s.boss ? ' boss' : ''}"><span class="pad">${o ? '✓' : s.boss ? '♛' : i + 1}</span><span class="nm">${s.name}<small>${o ? '★'.repeat(o.stars) + '☆'.repeat(3 - o.stars) : ''}</small></span></a></li>`; }).join('')}</ol></section>`).join('')}</div>`;
  }
  function step(main, key) {
    QUEST.load(); const w = root.WORLDS[(key || '').split('.')[0]], s = w && flat(w).find(x => x.key === key); if (!s) return QUEST.home(main);
    const acts = s.acts(), old = sh(flat(w).filter(x => isDone(x) && x !== s)).sort((a, b) => st().w[a.key].due - st().w[b.key].due).slice(0, 2).map(x => Object.assign(sh(playable(x))[0], { from: x.name })), cut = Math.min(3, acts.length);
    QUEST.run(main, { title: s.name, hue: s.ch.hue, home: '#/world/' + w.id, acts: [...acts.slice(0, cut), ...old, ...acts.slice(cut)], end: (acc, stars) => { mark(s, stars, acc); QUEST.tick('stop'); return ''; }, next: () => { const n = next(w); return n ? `<a class="btn big go-next" href="#/step/${n.key}">${n.name} ▸</a>` : `<a class="btn big go-next" href="#/world/${w.id}">Done ▸</a>`; } });
  }
  function again(main, id) {
    QUEST.load(); const w = root.WORLDS[id], ds = w ? flat(w).filter(isDone).sort((a, b) => st().w[a.key].due - st().w[b.key].due).slice(0, 4) : []; if (!ds.length) return world(main, id);
    QUEST.run(main, { title: 'Refreshed', hue: 145, home: '#/world/' + id, acts: sh(ds.flatMap(s => sh(playable(s)).slice(0, 2).map(a => Object.assign(a, { from: s.name })))), end: acc => { ds.forEach(s => mark(s, st().w[s.key].stars, acc)); QUEST.tick('stop'); return ''; }, next: () => `<a class="btn big go-next" href="#/world/${id}">Back ▸</a>` });
  }
  const nextRead = () => { const D = st().r; return R.find(r => r.lang === 'sa' && !D[r.id]) || R.find(r => !D[r.id]) || R[DAILY.dayNo() % R.length]; };
  function read(main, id) {
    QUEST.load(); const r = R.find(x => x.id === id), D = st().r;
    if (!r) { main.innerHTML = `${bar('read')}<h1>Reading</h1><p>Short pieces, two to four minutes. Tap a word only when you are stuck.</p>${['sa', 'mr', 'en'].map(l => `<h2>${LN[l]}</h2><div class="grid2">${R.filter(x => x.lang === l).map(x => `<a class="tile" href="#/read/${x.id}"><strong>${D[x.id] ? '✅ ' : ''}${x.t}</strong><small>${x.en} · ${['easy', 'medium', 'harder'][x.lv - 1]}</small></a>`).join('')}</div>`).join('')}`; return; }
    QUEST.run(main, { title: r.t, hue: { sa: 45, mr: 165, en: 205 }[r.lang], home: '#/read', acts: readActs(r), end: acc => { D[r.id] = Math.max(D[r.id] || 0, acc); QUEST.tick('read'); return r.lang === 'en' && r.wpm > 40 && r.wpm < 900 ? `<p class="note">About ${r.wpm} words a minute. Understanding matters more than speed.</p>` : ''; }, next: () => { const n = R.find(x => x.lang === r.lang && !D[x.id]); return n ? `<a class="btn big go-next" href="#/read/${n.id}">${n.t} ▸</a>` : '<a class="btn big go-next" href="#/read">More reading ▸</a>'; } });
  }
  root.WORLD = { world, step, again, read, bar, nextRead, plain };
  if (typeof module !== 'undefined') module.exports = root.WORLD;
})(typeof window !== 'undefined' ? window : globalThis);
