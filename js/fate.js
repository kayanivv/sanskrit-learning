/* "Follow the स्": walk a word through the विसर्ग map, one question at a time. */
(function (root) {
  const K = root.ACTK, F = root.VISARGA.FATES;
  const NEXT = { vowel: 'a vowel', soft: 'a soft consonant', hard: 'a hard consonant', pause: 'nothing: a pause' }, BEF = { 'अ': 'short अ', 'आ': 'long आ', other: 'another vowel' };
  root.ACTS.fate = (h, a, fin) => {
    const v = a.v, pron = v.o.pron, gates = [];
    gates.push({ q: v.b ? `What does <b>${v.b}</b> start with?` : 'What comes next?', o: Object.keys(NEXT), t: NEXT, r: v.next, no: 'Look at the first sound of the next word.' });
    if ((v.next === 'vowel' || v.next === 'soft') && v.end === 'स्' && !pron) gates.push({ q: `Which vowel stands before the final स् of <b>${v.a}</b>?`, o: Object.keys(BEF), t: BEF, r: v.before, no: 'Look just before the स्. No sign on the letter means short अ.' });
    const others = K.shuffle(Object.keys(F).filter(f => f !== v.fate && !(v.fate === 'either' && (f === 'stay' || f === 'sib')))).slice(0, 3);
    gates.push({ q: 'So what does it become?', o: K.shuffle([v.fate, ...others]), t: F, r: v.fate, no: 'Not in this company.' });
    let g = 0, miss = 0;
    h.innerHTML = `<div class="ask">${a.q || `Follow the ${v.end} of <b>${v.a}</b>`}</div><div class="fate"><div class="f-word"><b>${v.a.slice(0, -2)}<em>${v.end}</em></b>${v.b ? `<i>+</i><b>${v.b}</b>` : '<i>।</i>'}</div><ol class="f-trail"></ol></div><div class="f-q" aria-live="polite"></div><div class="opts"></div>`;
    const trail = h.querySelector('.f-trail'), qq = h.querySelector('.f-q'), box = h.querySelector('.opts'), word = h.querySelector('.f-word');
    const step = t => { const li = document.createElement('li'); li.innerHTML = t; trail.appendChild(li); };
    step(pron ? 'सः / एषः: a special word' : v.end === 'स्' ? 'स् → रुँ → र्' : 'a true र्');
    const deal = () => { const x = gates[g]; qq.innerHTML = x.q; box.innerHTML = x.o.map(o => `<button class="opt" data-o="${o}">${x.t[o]}</button>`).join(''); };
    box.onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled || g >= gates.length) return; const x = gates[g];
      if (b.dataset.o !== x.r) { miss++; b.disabled = true; b.classList.add('wrong'); root.FX && FX.play('bad'); qq.innerHTML = `${x.no}<br>${x.q}`; return; }
      root.FX && FX.play('card'); step((g === 0 && v.b ? 'next: ' : g === 1 && gates.length === 3 ? 'after ' : '') + x.t[x.r]); g++;
      if (g < gates.length) return deal();
      box.innerHTML = ''; qq.innerHTML = '';
      setTimeout(() => { if (!h.isConnected) return; word.innerHTML = `<b class="f-out">${v.out.join(' <i>or</i> ')}</b>`; root.FX && FX.at(word, 18); fin(miss <= 1, { why: `<b>${v.out.join(' / ')}</b>: ${v.en}. ${root.VISARGA.why(v)}`, s: v.n[v.n.length > 1 && v.n[0] === '8.2.66' ? 1 : 0] }); }, h.fast ? 0 : 450);
    };
    h.keys = k => { const b = box.querySelectorAll('.opt')[+k - 1]; b && b.click(); };
    h.solve = () => { h.fast = true; while (g < gates.length) box.querySelector(`[data-o="${gates[g].r}"]`).click(); };
    deal();
  };
})(typeof window !== 'undefined' ? window : globalThis);
