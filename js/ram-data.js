/* सङ्क्षेप-रामायणम्: word-by-word analysis, written for this app.
   Each word:  पद | kind | meaning | how it is made
   kind  n:stem:gender:case.number   v:root:लकार:person.number   a (does not change)
   how   kind~विग्रह for a compound, or free text */
(function (root) {
  if (typeof module !== 'undefined' && !root.RAM_SRC) { require('./ram-text.js'); require('./ram-verses2.js'); require('./ram-verses3.js'); }
  const V = `
#1 The question begins
तपःस्वाध्यायनिरतम्|n:तपःस्वाध्यायनिरत:m:2.1|devoted to austerity and study|t7~तपसि स्वाध्याये च निरतः
तपस्वी|n:तपस्विन्:m:1.1|the ascetic|तपस् + विनि
वाग्विदाम्|n:वाग्विद्:m:6.3|of those who know speech|up~वाचं वेत्ति इति
वरम्|n:वर:m:2.1|the best|
/
नारदम्|n:नारद:m:2.1|Nārada|
परिपप्रच्छ|v:परि + प्रच्छ्:लिट्:3.1|asked|
वाल्मीकिः|n:वाल्मीकि:m:1.1|Vālmīki|
मुनिपुङ्गवम्|n:मुनिपुङ्गव:m:2.1|foremost of sages|kd~मुनिः पुङ्गवः इव
= तपस्वी वाल्मीकिः तपःस्वाध्यायनिरतं वाग्विदां वरं मुनिपुङ्गवं नारदं परिपप्रच्छ ।
> The ascetic Vālmīki asked Nārada, who was devoted to austerity and study, the best of those who know speech, foremost of sages.
? Tap every word that describes नारदम् (same case).|तपःस्वाध्यायनिरतम् वरम् मुनिपुङ्गवम्
* The very first word of the रामायण is तपः, austerity. लिट् is the past tense of stories: what the teller did not see.
#2 Who is there, today?
कः|n:किम्:m:1.1|who|
नु|a|now, I wonder|
अस्मिन्|n:इदम्:m:7.1|in this|
साम्प्रतम्|a|at present|
लोके|n:लोक:m:7.1|in the world|
गुणवान्|n:गुणवत्:m:1.1|full of good qualities|गुण + मतुप्
कः|n:किम्:m:1.1|who|
च|a|and|
वीर्यवान्|n:वीर्यवत्:m:1.1|full of courage|वीर्य + मतुप्
/
धर्मज्ञः|n:धर्मज्ञ:m:1.1|one who knows dharma|up~धर्मं जानाति इति
च|a|and|
कृतज्ञः|n:कृतज्ञ:m:1.1|grateful, who remembers what was done for him|up~कृतं जानाति इति
च|a|and|
सत्यवाक्यः|n:सत्यवाक्य:m:1.1|whose words are true|bv~सत्यं वाक्यं यस्य सः
दृढव्रतः|n:दृढव्रत:m:1.1|firm in his vows|bv~दृढं व्रतं यस्य सः
= साम्प्रतम् अस्मिन् लोके कः नु गुणवान्, कः च वीर्यवान्, धर्मज्ञः च कृतज्ञः च सत्यवाक्यः दृढव्रतः (अस्ति) ?
> Who in this world today has good qualities? Who is brave, knows dharma, is grateful, truthful and firm in his vows?
? Tap the two words that together say “in this world”.|अस्मिन् लोके
* There is no verb. When “is” is meant, Sanskrit simply leaves it out.
#3 Good to everyone
चारित्रेण|n:चारित्र:n:3.1|with good conduct|
च|a|and|
कः|n:किम्:m:1.1|who|
युक्तः|n:युक्त:m:1.1|joined, endowed|युज् + क्त
सर्वभूतेषु|n:सर्वभूत:n:7.3|towards all beings|kd~सर्वाणि भूतानि
कः|n:किम्:m:1.1|who|
हितः|n:हित:m:1.1|kind, good|धा + क्त
/
विद्वान्|n:विद्वस्:m:1.1|learned|
कः|n:किम्:m:1.1|who|
कः|n:किम्:m:1.1|who|
समर्थः|n:समर्थ:m:1.1|capable|
च|a|and|
कः|n:किम्:m:1.1|who|
च|a|and|
एकप्रियदर्शनः|n:एकप्रियदर्शन:m:1.1|uniquely lovely to look at|kd~एकः प्रियदर्शनः
= कः च चारित्रेण युक्तः, कः सर्वभूतेषु हितः, कः विद्वान्, कः समर्थः च, कः च एकप्रियदर्शनः (अस्ति) ?
> Who has good conduct? Who is kind to all beings? Who is learned, who is capable, and who is lovelier to see than anyone?
? Tap every word that answers to कः (who is…?). Leave कः itself.|युक्तः हितः विद्वान् समर्थः एकप्रियदर्शनः
* चारित्रेण is तृतीया because one is joined (युक्त) <b>with</b> something.
#4 Whom do the gods fear?
आत्मवान्|n:आत्मवत्:m:1.1|self-possessed|आत्मन् + मतुप्
कः|n:किम्:m:1.1|who|
जितक्रोधः|n:जितक्रोध:m:1.1|who has conquered anger|bv~जितः क्रोधः येन सः
द्युतिमान्|n:द्युतिमत्:m:1.1|radiant|द्युति + मतुप्
कः|n:किम्:m:1.1|who|
अनसूयकः|n:अनसूयक:m:1.1|free of envy|nan~न असूयकः
/
कस्य|n:किम्:m:6.1|of whom|
बिभ्यति|v:भी:लट्:3.3|are afraid|
देवाः|n:देव:m:1.3|the gods|
च|a|even, and|
जातरोषस्य|n:जातरोष:m:6.1|whose anger is roused|bv~जातः रोषः यस्य सः
संयुगे|n:संयुग:n:7.1|in battle|
= कः आत्मवान् जितक्रोधः, कः द्युतिमान् अनसूयकः, संयुगे जातरोषस्य कस्य देवाः च बिभ्यति ?
> Who is self-possessed and has conquered anger? Who is radiant and free of envy? Whom do even the gods fear, when his anger is roused in battle?
? Who is afraid? Tap the doer of बिभ्यति.|देवाः
* With fear we expect पञ्चमी (कस्मात्). The poet uses षष्ठी, कस्य: “whose anger do they fear”.
#5 I want to hear
एतत्|n:एतद्:n:2.1|this|
इच्छामि|v:इष्:लट्:1.1|I want|
अहम्|n:अस्मद्:x:1.1|I|
श्रोतुम्|a|to hear|श्रु + तुमुन्
परम्|n:पर:n:1.1|great|
कौतूहलम्|n:कौतूहल:n:1.1|curiosity|
हि|a|for, because|
मे|n:अस्मद्:x:6.1|my|
/
महर्षे|n:महर्षि:m:8.1|O great sage|kd~महान् ऋषिः
त्वम्|n:युष्मद्:x:1.1|you|
समर्थः|n:समर्थ:m:1.1|able|
असि|v:अस्:लट्:2.1|are|
ज्ञातुम्|a|to know|ज्ञा + तुमुन्
एवंविधम्|n:एवंविध:m:2.1|of this kind|bv~एवं विधा यस्य सः
नरम्|n:नर:m:2.1|a man|
= अहम् एतत् श्रोतुम् इच्छामि, मे हि परं कौतूहलम् (अस्ति) । महर्षे, त्वम् एवंविधं नरं ज्ञातुं समर्थः असि ।
> This I want to hear, for my curiosity is great. Great sage, you are able to know of such a man.
? There are two verbs with तिङ् here. Tap both.|इच्छामि असि
* तुमुन् twice: श्रोतुम् goes with इच्छामि, ज्ञातुम् with समर्थः. Both roots are अनिट्, so no इ.
#6 Nārada is delighted
श्रुत्वा|a|having heard|श्रु + क्त्वा
च|a|and|
एतत्|n:एतद्:n:2.1|this|
त्रिलोकज्ञः|n:त्रिलोकज्ञ:m:1.1|who knows the three worlds|up~त्रिलोकं जानाति इति
वाल्मीकेः|n:वाल्मीकि:m:6.1|of Vālmīki|
नारदः|n:नारद:m:1.1|Nārada|
वचः|n:वचस्:n:2.1|speech, words|
/
श्रूयताम्|v:श्रु:लोट्, कर्मणि:3.1|let it be heard, listen!|
इति|a|“…”, thus|
च|a|and|
आमन्त्र्य|a|having addressed|आ + मन्त्र् + णिच् + ल्यप्
प्रहृष्टः|n:प्रहृष्ट:m:1.1|delighted|प्र + हृष् + क्त
वाक्यम्|n:वाक्य:n:2.1|a sentence, words|
अब्रवीत्|v:ब्रू:लङ्:3.1|spoke|
= त्रिलोकज्ञः नारदः वाल्मीकेः एतत् वचः श्रुत्वा, ‘श्रूयताम्’ इति च आमन्त्र्य, प्रहृष्टः (सन्) वाक्यम् अब्रवीत् ।
> Hearing these words of Vālmīki, Nārada, who knows the three worlds, said “Listen!” and, delighted, spoke.
? Three actions, one doer. Tap the two actions that came <b>before</b> अब्रवीत्.|श्रुत्वा आमन्त्र्य
* क्त्वा without a prefix, ल्यप् with one: श्रुत्वा but आ-मन्त्र्य.
#7 Rare qualities
बहवः|n:बहु:m:1.3|many|
दुर्लभाः|n:दुर्लभ:m:1.3|hard to find|दुस् + लभ् + खल्
च|a|and|
एव|a|indeed|
ये|n:यद्:m:1.3|which|
त्वया|n:युष्मद्:x:3.1|by you|
कीर्तिताः|n:कीर्तित:m:1.3|named|कॄत् + णिच् + क्त
गुणाः|n:गुण:m:1.3|qualities|
/
मुने|n:मुनि:m:8.1|O sage|
वक्ष्यामि|v:ब्रू (वच्):लृट्:1.1|I shall tell|
अहम्|n:अस्मद्:x:1.1|I|
बुद्ध्वा|a|having understood|बुध् + क्त्वा
तैः|n:तद्:m:3.3|with those|
युक्तः|n:युक्त:m:1.1|endowed|युज् + क्त
श्रूयताम्|v:श्रु:लोट्, कर्मणि:3.1|let him be heard of|
नरः|n:नर:m:1.1|the man|
= मुने, ये बहवः दुर्लभाः च एव गुणाः त्वया कीर्तिताः, तैः युक्तः नरः श्रूयताम् । अहं बुद्ध्वा वक्ष्यामि ।
> O sage, many and rare are the qualities you have named. I have thought, and I shall tell you. Hear of a man who has them.
? ये … गुणाः. Tap the other words that describe गुणाः.|बहवः दुर्लभाः कीर्तिताः
* ये … तैः: “which … with those”. यद् and तद् tie two sentences together.
#8 His name is Rāma
इक्ष्वाकुवंशप्रभवः|n:इक्ष्वाकुवंशप्रभव:m:1.1|born in the line of Ikṣvāku|bv~इक्ष्वाकुवंशः प्रभवः यस्य सः
रामः|n:राम:m:1.1|Rāma|
नाम|a|by name|
जनैः|n:जन:m:3.3|by the people|
श्रुतः|n:श्रुत:m:1.1|heard of, known|श्रु + क्त
/
नियतात्मा|n:नियतात्मन्:m:1.1|whose mind is restrained|bv~नियतः आत्मा यस्य सः
महावीर्यः|n:महावीर्य:m:1.1|of great courage|bv~महत् वीर्यं यस्य सः
द्युतिमान्|n:द्युतिमत्:m:1.1|radiant|द्युति + मतुप्
धृतिमान्|n:धृतिमत्:m:1.1|steadfast|धृति + मतुप्
वशी|n:वशिन्:m:1.1|in control of himself|वश + इनि
= इक्ष्वाकुवंशप्रभवः रामः नाम जनैः श्रुतः (अस्ति) । (सः) नियतात्मा महावीर्यः द्युतिमान् धृतिमान् वशी (च अस्ति) ।
> There is one born in the line of Ikṣvāku, known to the people by the name Rāma: self-restrained, very brave, radiant, steadfast, master of himself.
? Known by whom? Tap the doer of श्रुतः.|जनैः
* श्रुतः speaks for the one who is known. So the knowers take तृतीया: जनैः.
#9 Broad shoulders
बुद्धिमान्|n:बुद्धिमत्:m:1.1|intelligent|बुद्धि + मतुप्
नीतिमान्|n:नीतिमत्:m:1.1|skilled in right conduct|नीति + मतुप्
वाग्मी|n:वाग्मिन्:m:1.1|eloquent|वाच् + ग्मिनि
श्रीमान्|n:श्रीमत्:m:1.1|glorious|श्री + मतुप्
शत्रुनिबर्हणः|n:शत्रुनिबर्हण:m:1.1|destroyer of enemies|t6~शत्रूणां निबर्हणः
/
विपुलांसः|n:विपुलांस:m:1.1|broad-shouldered|bv~विपुलौ अंसौ यस्य सः
महाबाहुः|n:महाबाहु:m:1.1|strong-armed|bv~महान्तौ बाहू यस्य सः
कम्बुग्रीवः|n:कम्बुग्रीव:m:1.1|with a neck like a conch|bv~कम्बुः इव ग्रीवा यस्य सः
महाहनुः|n:महाहनु:m:1.1|with a strong jaw|bv~महती हनुः यस्य सः
= (सः) बुद्धिमान् नीतिमान् वाग्मी श्रीमान् शत्रुनिबर्हणः विपुलांसः महाबाहुः कम्बुग्रीवः महाहनुः (च अस्ति) ।
> He is intelligent, wise in conduct, eloquent, glorious, a destroyer of enemies; broad-shouldered, strong-armed, with a neck like a conch and a strong jaw.
? Four words describe parts of his body. Tap them.|विपुलांसः महाबाहुः कम्बुग्रीवः महाहनुः
* The second line is four बहुव्रीहिs in a row. None is the shoulder or the arm: each is Rāma.
#10 The great bow
महोरस्कः|n:महोरस्क:m:1.1|broad-chested|bv~महत् उरः यस्य सः
महेष्वासः|n:महेष्वास:m:1.1|who has a great bow|bv~महान् इष्वासः यस्य सः
गूढजत्रुः|n:गूढजत्रु:m:1.1|whose collar-bones are hidden (in muscle)|bv~गूढे जत्रुणी यस्य सः
अरिन्दमः|n:अरिन्दम:m:1.1|tamer of enemies|up~अरीन् दमयति इति
/
आजानुबाहुः|n:आजानुबाहु:m:1.1|whose arms reach his knees|bv~आजानु बाहू यस्य सः
सुशिराः|n:सुशिरस्:m:1.1|with a fine head|bv~शोभनं शिरः यस्य सः
सुललाटः|n:सुललाट:m:1.1|with a fine forehead|bv~शोभनं ललाटं यस्य सः
सुविक्रमः|n:सुविक्रम:m:1.1|of fine stride, valiant|bv~शोभनः विक्रमः यस्य सः
= (सः) महोरस्कः महेष्वासः गूढजत्रुः अरिन्दमः आजानुबाहुः सुशिराः सुललाटः सुविक्रमः (च अस्ति) ।
> Broad-chested, with a great bow, his collar-bones hidden in muscle, tamer of enemies; his arms reach his knees; his head, forehead and stride are fine.
? One word here is not a बहुव्रीहि but hides a verb, “he tames”. Tap it.|अरिन्दमः
* महोरस्कः: here is the समासान्त कप् after उरस् (5.4.151).
#11 Well made
समः|n:सम:m:1.1|well-proportioned|
समविभक्ताङ्गः|n:समविभक्ताङ्ग:m:1.1|whose limbs are evenly shaped|bv~समं विभक्तानि अङ्गानि यस्य सः
स्निग्धवर्णः|n:स्निग्धवर्ण:m:1.1|of glossy complexion|bv~स्निग्धः वर्णः यस्य सः
प्रतापवान्|n:प्रतापवत्:m:1.1|majestic|प्रताप + मतुप्
/
पीनवक्षाः|n:पीनवक्षस्:m:1.1|full-chested|bv~पीनं वक्षः यस्य सः
विशालाक्षः|n:विशालाक्ष:m:1.1|large-eyed|bv~विशाले अक्षिणी यस्य सः
लक्ष्मीवान्|n:लक्ष्मीवत्:m:1.1|full of splendour|लक्ष्मी + मतुप्
शुभलक्षणः|n:शुभलक्षण:m:1.1|with lucky marks|bv~शुभानि लक्षणानि यस्य सः
= (सः) समः समविभक्ताङ्गः स्निग्धवर्णः प्रतापवान् पीनवक्षाः विशालाक्षः लक्ष्मीवान् शुभलक्षणः (च अस्ति) ।
> Well-proportioned, with evenly shaped limbs and a glossy complexion, majestic; full-chested, large-eyed, splendid, with lucky marks.
? Two words are made with मतुप्, “having”. Tap them.|प्रतापवान् लक्ष्मीवान्
* पीनवक्षा विशालाक्षः: after आ, before the soft व, the ः vanishes.
#12 True to his word
धर्मज्ञः|n:धर्मज्ञ:m:1.1|one who knows dharma|up~धर्मं जानाति इति
सत्यसन्धः|n:सत्यसन्ध:m:1.1|true to his promise|bv~सत्या सन्धा यस्य सः
च|a|and|
प्रजानाम्|n:प्रजा:f:6.3|of the people|
च|a|and|
हिते|n:हित:n:7.1|in the good, the welfare|धा + क्त
रतः|n:रत:m:1.1|devoted, delighting|रम् + क्त
/
यशस्वी|n:यशस्विन्:m:1.1|famous|यशस् + विनि
ज्ञानसम्पन्नः|n:ज्ञानसम्पन्न:m:1.1|rich in knowledge|t3~ज्ञानेन सम्पन्नः
शुचिः|n:शुचि:m:1.1|pure|
वश्यः|n:वश्य:m:1.1|disciplined, obedient to elders|वश + यत्
समाधिमान्|n:समाधिमत्:m:1.1|concentrated|समाधि + मतुप्
/
प्रजापतिसमः|n:प्रजापतिसम:m:1.1|equal to Prajāpati|t3~प्रजापतिना समः
श्रीमान्|n:श्रीमत्:m:1.1|glorious|श्री + मतुप्
धाता|n:धातृ:m:1.1|a supporter|धा + तृच्
रिपुनिषूदनः|n:रिपुनिषूदन:m:1.1|slayer of foes|t6~रिपूणां निषूदनः
= (सः) धर्मज्ञः सत्यसन्धः च, प्रजानां च हिते रतः, यशस्वी ज्ञानसम्पन्नः शुचिः वश्यः समाधिमान् प्रजापतिसमः श्रीमान् धाता रिपुनिषूदनः (च अस्ति) ।
> He knows dharma, keeps his promises and delights in the good of the people; famous, rich in knowledge, pure, disciplined, concentrated; equal to Prajāpati, glorious, a supporter, a slayer of foes.
? Devoted to what? Tap the two words: “in the good of the people”.|प्रजानाम् हिते
* रत takes सप्तमी: one delights <b>in</b> something.
#13 The protector
रक्षिता|n:रक्षितृ:m:1.1|protector|रक्ष् + तृच्
जीवलोकस्य|n:जीवलोक:m:6.1|of the world of living beings|t6~जीवानां लोकः
धर्मस्य|n:धर्म:m:6.1|of dharma|
परिरक्षिता|n:परिरक्षितृ:m:1.1|guardian on every side|परि + रक्ष् + तृच्
/
रक्षिता|n:रक्षितृ:m:1.1|protector|रक्ष् + तृच्
स्वस्य|n:स्व:m:6.1|of his own|
धर्मस्य|n:धर्म:m:6.1|dharma, duty|
स्वजनस्य|n:स्वजन:m:6.1|of his own people|kd~स्वः जनः
च|a|and|
रक्षिता|n:रक्षितृ:m:1.1|protector|रक्ष् + तृच्
= (सः) जीवलोकस्य रक्षिता, धर्मस्य परिरक्षिता, स्वस्य धर्मस्य रक्षिता, स्वजनस्य च रक्षिता (अस्ति) ।
> Protector of the living world, guardian of dharma, keeper of his own duty, and protector of his own people.
? Tap everything he protects (whole phrases, all in षष्ठी).|जीवलोकस्य धर्मस्य स्वस्य धर्मस्य स्वजनस्य
* रक्षिता = रक्ष् + इट् + तृच्. The one protected takes षष्ठी: कर्तृकर्मणोः कृति (2.3.65). And they cannot compound: कर्तरि च (2.2.16).
#14 Master of the Vedas and the bow
वेदवेदाङ्गतत्त्वज्ञः|n:वेदवेदाङ्गतत्त्वज्ञ:m:1.1|who knows the truth of the Vedas and their limbs|up~वेदवेदाङ्गानां तत्त्वं जानाति इति
धनुर्वेदे|n:धनुर्वेद:m:7.1|in the science of the bow|t6~धनुषः वेदः
च|a|and|
निष्ठितः|n:निष्ठित:m:1.1|firmly grounded|नि + स्था + क्त
/
सर्वशास्त्रार्थतत्त्वज्ञः|n:सर्वशास्त्रार्थतत्त्वज्ञ:m:1.1|who knows the real meaning of all śāstras|up~सर्वशास्त्रार्थानां तत्त्वं जानाति इति
स्मृतिमान्|n:स्मृतिमत्:m:1.1|of good memory|स्मृति + मतुप्
प्रतिभानवान्|n:प्रतिभानवत्:m:1.1|quick-witted|प्रतिभान + मतुप्
= (सः) वेदवेदाङ्गतत्त्वज्ञः धनुर्वेदे च निष्ठितः सर्वशास्त्रार्थतत्त्वज्ञः स्मृतिमान् प्रतिभानवान् (च अस्ति) ।
> He knows the truth of the Vedas and their limbs, is grounded in the science of the bow, knows the real meaning of all śāstras, remembers well and thinks quickly.
? Tap the two words that end in a hidden “knows” (ज्ञ).|वेदवेदाङ्गतत्त्वज्ञः सर्वशास्त्रार्थतत्त्वज्ञः
* Grammar (व्याकरण) is one of the six वेदाङ्गs. You are studying one right now.
#15 As rivers seek the sea
सर्वलोकप्रियः|n:सर्वलोकप्रिय:m:1.1|dear to all the world|t6~सर्वलोकस्य प्रियः
साधुः|n:साधु:m:1.1|good, upright|
अदीनात्मा|n:अदीनात्मन्:m:1.1|whose spirit is never low|bv~अदीनः आत्मा यस्य सः
विचक्षणः|n:विचक्षण:m:1.1|discerning|
/
सर्वदा|a|always|सर्व + दा
अभिगतः|n:अभिगत:m:1.1|approached|अभि + गम् + क्त
सद्भिः|n:सत्:m:3.3|by good people|अस् + शतृ
समुद्रः|n:समुद्र:m:1.1|the ocean|
इव|a|like|
सिन्धुभिः|n:सिन्धु:m:3.3|by the rivers|
= (सः) सर्वलोकप्रियः साधुः अदीनात्मा विचक्षणः (च अस्ति) । सिन्धुभिः समुद्रः इव सद्भिः सर्वदा अभिगतः (अस्ति) ।
> Dear to all the world, upright, never downcast, discerning. Good people always come to him, as rivers come to the ocean.
? The picture: “like the ocean by the rivers”. Tap its three words.|समुद्रः इव सिन्धुभिः
* The two halves match case for case: (सः) सद्भिः अभिगतः, समुद्रः सिन्धुभिः.
#16 Kausalyā’s joy
आर्यः|n:आर्य:m:1.1|noble|
सर्वसमः|n:सर्वसम:m:1.1|the same to everyone|t7~सर्वेषु समः
च|a|and|
एव|a|indeed|
सदा|a|always|
एकप्रियदर्शनः|n:एकप्रियदर्शन:m:1.1|uniquely lovely to look at|kd~एकः प्रियदर्शनः
/
सः|n:तद्:m:1.1|he|
च|a|and|
सर्वगुणोपेतः|n:सर्वगुणोपेत:m:1.1|endowed with all good qualities|t3~सर्वगुणैः उपेतः
कौसल्यानन्दवर्धनः|n:कौसल्यानन्दवर्धन:m:1.1|who increases Kausalyā’s joy|t6~कौसल्यायाः आनन्दस्य वर्धनः
= सः च आर्यः सर्वसमः च एव सदा एकप्रियदर्शनः सर्वगुणोपेतः कौसल्यानन्दवर्धनः च (अस्ति) ।
> He is noble, the same to everyone, always uniquely lovely to see; he has every good quality and is the joy of Kausalyā.
? Which word tells us who his mother is? Tap it.|कौसल्यानन्दवर्धनः
* स च: सः drops its ending before a consonant. The question of verse 3, एकप्रियदर्शनः, is answered here word for word.
#17 Like the sea, like the snow mountain
समुद्रः|n:समुद्र:m:1.1|the ocean|
इव|a|like|
गाम्भीर्ये|n:गाम्भीर्य:n:7.1|in depth|गम्भीर + ष्यञ्
धैर्येण|n:धैर्य:n:3.1|in steadiness|धीर + ष्यञ्
हिमवान्|n:हिमवत्:m:1.1|the Himālaya|हिम + मतुप्
इव|a|like|
/
विष्णुना|n:विष्णु:m:3.1|to Viṣṇu|
सदृशः|n:सदृश:m:1.1|equal, similar|
वीर्ये|n:वीर्य:n:7.1|in courage|
सोमवत्|a|like the moon|सोम + वति
प्रियदर्शनः|n:प्रियदर्शन:m:1.1|lovely to look at|bv~प्रियं दर्शनं यस्य सः
= (सः) गाम्भीर्ये समुद्रः इव, धैर्येण हिमवान् इव, वीर्ये विष्णुना सदृशः, सोमवत् प्रियदर्शनः (च अस्ति) ।
> Deep like the ocean, steady like the Himālaya, equal to Viṣṇu in courage, lovely to look at like the moon.
? In what is he like them? Tap the three words that name a quality.|गाम्भीर्ये धैर्येण वीर्ये
* With सदृश and सम, the one compared takes तृतीया: विष्णुना सदृशः.
#18 Fire and earth
कालाग्निसदृशः|n:कालाग्निसदृश:m:1.1|like the fire at the end of time|t3~कालाग्निना सदृशः
क्रोधे|n:क्रोध:m:7.1|in anger|
क्षमया|n:क्षमा:f:3.1|in patience|
पृथिवीसमः|n:पृथिवीसम:m:1.1|equal to the earth|t3~पृथिव्या समः
/
धनदेन|n:धनद:m:3.1|to Kubera, giver of wealth|up~धनं ददाति इति
समः|n:सम:m:1.1|equal|
त्यागे|n:त्याग:m:7.1|in giving|त्यज् + घञ्
सत्ये|n:सत्य:n:7.1|in truth|
धर्मः|n:धर्म:m:1.1|Dharma|
इव|a|like|
अपरः|n:अपर:m:1.1|another, a second|
= (सः) क्रोधे कालाग्निसदृशः, क्षमया पृथिवीसमः, त्यागे धनदेन समः, सत्ये अपरः धर्मः इव (अस्ति) ।
> In anger like the fire at the end of time, in patience equal to the earth; in giving equal to Kubera, in truth like a second Dharma.
? In giving he is equal… to whom? Tap the word.|धनदेन
* पृथिवीसमः has पृथिव्या hidden inside; धनदेन समः says the same thing openly, as two words.
#19 The best of sons
तम्|n:तद्:m:2.1|him|
एवंगुणसम्पन्नम्|n:एवंगुणसम्पन्न:m:2.1|rich in such qualities|t3~एवंगुणैः सम्पन्नः
रामम्|n:राम:m:2.1|Rāma|
सत्यपराक्रमम्|n:सत्यपराक्रम:m:2.1|whose valour is true|bv~सत्यः पराक्रमः यस्य सः
/
ज्येष्ठम्|n:ज्येष्ठ:m:2.1|eldest|
श्रेष्ठगुणैः|n:श्रेष्ठगुण:m:3.3|with the best qualities|kd~श्रेष्ठाः गुणाः
युक्तम्|n:युक्त:m:2.1|endowed|युज् + क्त
प्रियम्|n:प्रिय:m:2.1|dear|
दशरथः|n:दशरथ:m:1.1|Daśaratha|
सुतम्|n:सुत:m:2.1|son|
= दशरथः एवंगुणसम्पन्नं सत्यपराक्रमं श्रेष्ठगुणैः युक्तं प्रियं ज्येष्ठं सुतं तं रामम् … (यौवराज्येन संयोक्तुम् ऐच्छत् ।)
> Daśaratha … that Rāma, his dear eldest son, rich in such qualities, true in valour, endowed with the best virtues … (the verb comes in the next verse)
? Nearly everything here is about रामम्. Tap the one doer.|दशरथः
* No verb yet! द्वितीया after द्वितीया piles up, and you wait: what did Daśaratha do with him?
#20 A crown is planned
प्रकृतीनाम्|n:प्रकृति:f:6.3|of the subjects, the people|
हितैः|n:हित:n:3.3|with what is good (for them)|धा + क्त
युक्तम्|n:युक्त:m:2.1|joined, busy|युज् + क्त
प्रकृतिप्रियकाम्यया|n:प्रकृतिप्रियकाम्या:f:3.1|from a wish to please the people|t6~प्रकृतीनां प्रियस्य काम्या
/
यौवराज्येन|n:यौवराज्य:n:3.1|with the rank of crown prince|युवराज + ष्यञ्
संयोक्तुम्|a|to join, to install|सम् + युज् + तुमुन्
ऐच्छत्|v:इष्:लङ्:3.1|wanted|
प्रीत्या|n:प्रीति:f:3.1|with love|
महीपतिः|n:महीपति:m:1.1|the king, lord of the earth|t6~मह्याः पतिः
= महीपतिः (दशरथः) प्रकृतीनां हितैः युक्तं (रामं) प्रकृतिप्रियकाम्यया प्रीत्या यौवराज्येन संयोक्तुम् ऐच्छत् ।
> The king, with love, and wishing to please the people, wanted to make Rāma, who worked for their good, crown prince.
? Here is the verb we were waiting for. Tap it, and the word that completes it (“wanted <b>to install</b>”).|ऐच्छत् संयोक्तुम्
* Verses 19 and 20 are one sentence. Doer दशरथः … महीपतिः, target रामम्, verb ऐच्छत्.
`;
  const SECTIONS = [[1, 7, 'The question', 'Vālmīki asks: is there a perfect man?'], [8, 20, 'Who is Rāma?', 'Nārada paints his portrait.'], [21, 28, 'Exile', 'Two old boons, and a promise kept.'], [29, 38, 'Bharata and the sandals', 'Citrakūṭa, and a brother who will not be king.'], [39, 55, 'The great forest', 'Daṇḍaka, Śūrpaṇakhā, and the loss of Sītā.'], [56, 69, 'The monkey king', 'Hanumān, Sugrīva and Vālin.'], [70, 76, 'Hanumān’s leap', 'Across the sea to Laṅkā.'], [77, 87, 'War and return', 'The bridge, Rāvaṇa, and home again.'], [88, 97, 'Rāma’s kingdom', 'A golden age, and the fruit of reading.']];
  const DATA = {};
  (V + (root.RAM_SRC || '')).trim().split(/^#/m).filter(Boolean).forEach(b => {
    const L = b.trim().split('\n'), [, n, t] = L[0].match(/^(\d+) (.*)$/), v = DATA[n] = { n: +n, title: t, lines: [[]] };
    L.slice(1).forEach(l => {
      const c = l[0], r = l.slice(2);
      if (l === '/') return v.lines.push([]);
      if (c === '=') return v.anvaya = r; if (c === '>') return v.en = r; if (c === '*') return v.note = r;
      if (c === '?') { const [q, w] = r.split('|'); return v.tap = { q, w: w.split(' ') }; }
      const [w, g, m, how] = l.split('|'), [k, stem, x, y] = g.split(':'), cn = (y || '').split('.').map(Number), cp = /^(\w+)~(.*)$/.exec(how || '');
      v.lines[v.lines.length - 1].push({ w, k, stem, x, a: cn[0], b: cn[1], m, how: cp ? '' : how, kind: cp && cp[1], vi: cp && cp[2] });
    });
    v.words = v.lines.flat();
  });
  root.RAM = { DATA, SECTIONS };
  if (typeof module !== 'undefined') module.exports = root.RAM;
})(typeof window !== 'undefined' ? window : globalThis);
