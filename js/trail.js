/* "Untie the knot": a short trail of questions about one word. Also plain-word meanings for the new sūtras. */
(function (root) {
  const K = root.ACTK;
  Object.assign(K.GIST, {
    '2.1.1': 'Only words whose meanings belong together may join.', '1.2.43': 'The member named in प्रथमा in the rule is the उपसर्जन.', '2.2.30': 'The उपसर्जन stands first.', '2.4.71': 'Inside a compound or a root, case endings drop.',
    '2.1.24': 'A द्वितीया word joins श्रित, गत, प्राप्त and a few more.', '2.1.29': 'A time word joins what fills it from end to end.', '2.1.31': 'A तृतीया word joins पूर्व, सदृश, मिश्र and a few more.', '2.1.32': 'A doer or tool in तृतीया joins a कृत् word.', '2.1.36': 'A चतुर्थी word joins its material, अर्थ, बलि, हित, सुख, रक्षित.', '2.1.37': 'A पञ्चमी word joins भय.', '2.1.38': 'A पञ्चमी word joins मुक्त, पतित and a few more.', '2.1.40': 'A सप्तमी word joins शौण्ड and its group.', '2.1.41': 'It also joins सिद्ध, शुष्क, पक्व, बन्ध.', '2.2.8': 'A षष्ठी word may join its partner.',
    '2.2.9': 'याजक and its group are allowed after all.', '2.2.10': 'No षष्ठी compound when picking one from a group.', '2.2.11': 'No षष्ठी compound with ordinals, qualities, तव्य and more.', '2.2.12': 'None with क्त in the sense of honour.', '2.2.14': 'None when the object has षष्ठी and the doer is named too.', '2.2.15': 'None with an अक word, when the षष्ठी word is the doer.', '2.2.16': 'None when the तृच् or अक word itself names the doer.', '2.2.17': 'For games and jobs the compound is a must.',
    '1.2.42': 'A तत्पुरुष whose members are one and the same thing is a कर्मधारय.', '2.1.49': 'एक, सर्व, नव, पुराण and such join a word for the same thing.', '2.1.55': 'Quality stated: the picture comes first.', '2.1.56': 'Quality not stated: the picture comes last.', '2.1.57': 'A describing word joins what it describes.', '2.1.72': 'A list of ready-made odd compounds.', '2.1.51': 'Number words join to show a group.', '2.1.52': 'With a number first, call it द्विगु.', '2.4.1': 'A द्विगु group is singular.', '2.4.17': 'A group compound is neuter.', '4.1.21': 'A द्विगु in अ takes the feminine ङीप्.',
    '2.2.6': 'न joins a word: “not that”.', '6.3.73': 'In a compound, न loses its न्.', '6.3.74': 'Before a vowel, slip a new न् in after that अ.', '2.2.18': 'कु, गति words and प्र, सु… must join.', '6.3.101': 'कु → कत् before a vowel.', '2.2.19': 'A word a कृत् suffix asked for joins it.', '2.2.24': 'Several words together describe someone else.', '2.2.29': 'Words linked by “and” join.', '2.2.32': 'A word in short इ or उ goes first.', '2.2.33': 'A word that starts with a vowel and ends in अ goes first.', '2.2.34': 'The word with fewer vowels goes first.', '2.4.9': 'Eternal enemies form one set.',
    '2.1.6': 'An indeclinable for “near”, “without”, “after”… joins and leads.', '2.4.18': 'An अव्ययीभाव is neuter.', '2.4.83': 'After अ, an अव्ययीभाव shows अम्.', '5.4.74': 'ऋच्, पुर्, अप्, धुर्, पथिन् at the end get an extra अ.', '5.4.91': 'राजन्, अहन्, सखि at the end of a तत्पुरुष get an extra अ.', '5.4.151': 'उरस् and its group get क in a बहुव्रीहि.', '5.4.154': 'Other बहुव्रीहिs may take क.',
    '3.1.26': 'Someone makes it happen: add णिच्.', '3.1.32': 'A root plus सन्, णिच्… is a root again.', '3.1.7': 'Wanting to do it yourself: add सन्.', '7.2.115': 'Before a ञ् or ण् tag, a final vowel takes वृद्धि.', '7.2.116': 'Before a ञ् or ण् tag, an अ second from the end → आ.', '7.3.86': 'A light vowel second from the end takes गुण.', '7.3.36': 'Before णि, a root in आ gets a प्.', '7.3.37': 'Before णि, पा and a few others get a य् instead.', '6.4.92': 'मित् roots keep their vowel short before णि.', '1.4.55': 'The one who sets the doer to work is a doer too, called हेतु.', '1.4.52': 'Going, knowing, eating, sound, or no object: the old doer becomes the कर्म.', '1.3.74': 'णिजन्त roots can take both sets of endings.', '1.4.51': 'A participant left unnamed counts as a कर्म.',
    '6.1.9': 'Before सन्, the root doubles.', '7.4.59': 'The vowel of the copy grows short.', '7.4.79': 'Before सन्, अ in the copy → इ.', '3.2.168': 'After सन्, उ names the one who wishes.', '7.2.35': 'Before a suffix in वल्, slip in an इ.', '7.2.10': 'Listed one-vowel roots refuse the इ.', '7.2.44': 'Some roots may take the इ or leave it.', '7.2.58': 'गम् gets its इ back before a स् suffix in परस्मैपद.'
  });
  root.ACTS.trail = (h, a, fin) => {
    let g = 0, miss = 0;
    h.innerHTML = `<div class="ask">${a.q || 'Untie the knot'}</div><div class="fate"><div class="f-word"><b>${a.word}</b></div>${a.sub ? `<p class="note">${a.sub}</p>` : ''}<ol class="f-trail"></ol></div><div class="f-q" aria-live="polite"></div><div class="opts"></div>`;
    const trail = h.querySelector('.f-trail'), qq = h.querySelector('.f-q'), box = h.querySelector('.opts'), word = h.querySelector('.f-word');
    const deal = () => { const x = a.gates[g]; qq.innerHTML = x.q; box.innerHTML = K.shuffle(x.o).map(o => `<button class="opt" data-r="${o === x.o[0] ? 1 : 0}">${o}</button>`).join(''); };
    box.onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled || g >= a.gates.length) return; const x = a.gates[g];
      if (b.dataset.r !== '1') { miss++; b.disabled = true; b.classList.add('wrong'); root.FX && FX.play('bad'); qq.innerHTML = `${x.no}<br>${x.q}`; return; }
      root.FX && FX.play('card'); const li = document.createElement('li'); li.innerHTML = x.o[0]; trail.appendChild(li); g++;
      if (g < a.gates.length) return deal();
      box.innerHTML = ''; qq.innerHTML = '';
      setTimeout(() => { if (!h.isConnected) return; word.innerHTML = `<b class="f-out">${a.out || a.word}</b>`; root.FX && FX.at(word, 18); fin(miss <= 1, { why: a.why, s: a.s }); }, h.fast ? 0 : 450);
    };
    h.keys = k => { const b = box.querySelectorAll('.opt')[+k - 1]; b && b.click(); };
    h.solve = () => { h.fast = true; while (g < a.gates.length) box.querySelector('[data-r="1"]').click(); };
    deal();
  };
})(typeof window !== 'undefined' ? window : globalThis);
