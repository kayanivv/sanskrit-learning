/* Sanskrit keyboard: on-screen Devanagari keys + typing in English letters. */
(function (root) {
  const VOWELS = { a: ['अ', ''], aa: ['आ', 'ा'], A: ['आ', 'ा'], i: ['इ', 'ि'], ii: ['ई', 'ी'], I: ['ई', 'ी'],
    u: ['उ', 'ु'], uu: ['ऊ', 'ू'], U: ['ऊ', 'ू'], R: ['ऋ', 'ृ'], RR: ['ॠ', 'ॄ'], lR: ['ऌ', 'ॢ'],
    e: ['ए', 'े'], ai: ['ऐ', 'ै'], o: ['ओ', 'ो'], au: ['औ', 'ौ'] };
  const CONS = { k: 'क', kh: 'ख', g: 'ग', gh: 'घ', G: 'ङ', c: 'च', ch: 'छ', chh: 'छ', chchh: 'च्छ', C: 'छ', j: 'ज', jh: 'झ', J: 'ञ',
    T: 'ट', Th: 'ठ', D: 'ड', Dh: 'ढ', N: 'ण', t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न',
    p: 'प', ph: 'फ', b: 'ब', bh: 'भ', m: 'म', y: 'य', r: 'र', l: 'ल', L: 'ळ', v: 'व', w: 'व',
    sh: 'श', z: 'श', S: 'ष', Sh: 'ष', s: 'स', h: 'ह', x: 'क्ष', jJ: 'ज्ञ' };
  const MARKS = { M: 'ं', H: 'ः', '~': 'ँ', "'": 'ऽ', '|': '।' };
  const V = '्';

  function translit(src) {
    let out = '', i = 0, open = false; // open = last thing was a bare consonant
    while (i < src.length) {
      let tok = null, kind = null;
      for (let len = 5; len >= 1 && !tok; len--) {
        const s = src.substr(i, len);
        if (s.length !== len) continue;
        if (Object.prototype.hasOwnProperty.call(VOWELS, s)) { tok = s; kind = 'v'; }
        else if (Object.prototype.hasOwnProperty.call(CONS, s)) { tok = s; kind = 'c'; }
        else if (len === 1 && Object.prototype.hasOwnProperty.call(MARKS, s)) { tok = s; kind = 'm'; }
      }
      if (!tok) { if (open) out += V; open = false; out += src[i]; i++; continue; }
      if (kind === 'c') { if (open) out += V; out += CONS[tok]; open = true; }
      else if (kind === 'v') { out += open ? VOWELS[tok][1] : VOWELS[tok][0]; open = false; }
      else { if (open && tok !== 'M' && tok !== 'H') out += V; out += MARKS[tok]; open = false; }
      i += tok.length;
    }
    if (open) out += V;
    return out;
  }

  const ROWS = [
    ['अ', 'आ', 'इ', 'ई', 'उ', 'ऊ', 'ऋ', 'ॠ', 'ऌ', 'ए', 'ऐ', 'ओ', 'औ'],
    ['ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'ॄ', 'े', 'ै', 'ो', 'ौ', 'ं', 'ः', 'ँ', '्', 'ऽ'],
    ['क', 'ख', 'ग', 'घ', 'ङ', '|', 'च', 'छ', 'ज', 'झ', 'ञ', '|', 'ट', 'ठ', 'ड', 'ढ', 'ण'],
    ['त', 'थ', 'द', 'ध', 'न', '|', 'प', 'फ', 'ब', 'भ', 'म', '|', 'क्ष', 'त्र', 'ज्ञ'],
    ['य', 'र', 'ल', 'व', 'श', 'ष', 'स', 'ह', 'ळ', '।']
  ];

  let target = null, run = null; // run = English letters being composed

  function isField(el) { return el && el.matches && el.matches('input[data-sa], textarea[data-sa]'); }

  function replace(el, start, end, text) {
    el.value = el.value.slice(0, start) + text + el.value.slice(end);
    el.setSelectionRange(start + text.length, start + text.length);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function press(key) {
    if (!target || !document.body.contains(target)) target = document.querySelector('input[data-sa]:not([disabled])');
    const el = target;
    if (!el || el.disabled) return;
    el.focus();
    run = null;
    let s = el.selectionStart, e = el.selectionEnd;
    if (key === '⌫') { if (s === e) s = Math.max(0, s - 1); replace(el, s, e, ''); }
    else if (key === '⏎') el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    else replace(el, s, e, key);
  }

  function mount() {
    const bar = document.createElement('div');
    bar.id = 'kbd';
    const english = localStorage.getItem('sk.english') !== '0';
    const open = localStorage.getItem('sk.kbd') !== '0';
    bar.innerHTML =
      '<div class="kbd-bar"><button type="button" data-act="toggle" aria-expanded="' + open + '">⌨ Sanskrit keyboard <span class="chev">▾</span></button>' +
      '<label><input type="checkbox" id="kbd-en"' + (english ? ' checked' : '') + '> Type with English letters <em>raamaH → रामः</em></label>' +
      '<button type="button" data-act="help">Letter guide</button></div>' +
      '<div class="kbd-help" hidden><b>Vowels</b> a aa i ii u uu R RR lR e ai o au &nbsp; <b>Signs</b> M ं · H ः · ~ ँ · \' ऽ<br>' +
      '<b>Consonants</b> k kh g gh G(ङ) · c ch j jh J(ञ) · T Th D Dh N · t th d dh n · p ph b bh m · y r l v · L(ळ) · sh(श) S(ष) s h · x(क्ष) jJ(ज्ञ)<br>' +
      'A consonant typed with no vowel gets a virama: <code>vaak</code> → वाक्</div>' +
      '<div class="kbd-rows">' + ROWS.map(r => '<div class="kbd-row">' + r.map(k => k === '|' ? '<i></i>' :
        '<button type="button" class="key" data-k="' + k + '">' + (/^[\u093e-\u094d\u0902\u0903\u0901]$/.test(k) ? '◌' + k : k) + '</button>').join('') + '</div>').join('') +
      '<div class="kbd-row"><button type="button" class="key wide" data-k=" ">space</button><button type="button" class="key mid" data-k="⌫">⌫</button><button type="button" class="key mid" data-k="⏎">⏎ check</button></div></div>';
    document.body.appendChild(bar);
    /* open only when there is something to type into (or when asked for) */
    let wanted = open, forced = false;
    const hasField = () => !!document.querySelector('#app input[data-sa]');
    const paint = () => {
      const o = forced || (wanted && hasField());
      bar.classList.toggle('closed', !o);
      bar.classList.toggle('gone', !hasField());
      bar.querySelector('[data-act=toggle]').setAttribute('aria-expanded', o);
      requestAnimationFrame(() => document.body.style.paddingBottom = bar.offsetHeight + 16 + 'px');
    };
    const setOpen = o => {
      forced = o && !hasField();
      if (hasField() || o) { wanted = o || !hasField(); localStorage.setItem('sk.kbd', wanted ? '1' : '0'); }
      paint();
    };
    new MutationObserver(() => { if (hasField()) forced = false; paint(); }).observe(document.getElementById('app'), { childList: true, subtree: true });
    window.addEventListener('hashchange', () => { forced = false; paint(); });
    paint();
    window.addEventListener('resize', () => document.body.style.paddingBottom = bar.offsetHeight + 16 + 'px');
    // keep focus in the text box while tapping keys
    bar.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
    bar.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.k !== undefined) press(b.dataset.k);
      else if (b.dataset.act === 'toggle') setOpen(bar.classList.contains('closed'));
      else { const h = bar.querySelector('.kbd-help'); h.hidden = !h.hidden; setOpen(true); }
    });
    bar.querySelector('#kbd-en').addEventListener('change', e => { run = null; localStorage.setItem('sk.english', e.target.checked ? '1' : '0'); });

    document.addEventListener('focusin', e => { if (isField(e.target)) { target = e.target; run = null; } });
    document.addEventListener('mousedown', e => { if (isField(e.target)) run = null; });
    document.addEventListener('keydown', e => { if (/^(Arrow|Home|End|Backspace|Delete|Enter|Tab)/.test(e.key)) run = null; }, true);
    document.addEventListener('beforeinput', e => {
      const el = e.target;
      if (!isField(el) || !bar.querySelector('#kbd-en').checked || e.inputType !== 'insertText' || !e.data) return;
      if (!/^[A-Za-z~'|]+$/.test(e.data)) { run = null; return; }
      e.preventDefault();
      const s = el.selectionStart, end = el.selectionEnd;
      if (!run || run.el !== el || s !== end || s !== run.start + run.len) run = { el, start: s, len: end - s, latin: '' };
      run.latin += e.data;
      const dev = translit(run.latin);
      const r = run;
      replace(el, r.start, r.start + r.len, dev);
      r.len = dev.length;
    });
  }

  root.SK = { translit, mount, reset: () => { run = null; } };
  if (typeof module !== 'undefined') module.exports = root.SK;
})(typeof window !== 'undefined' ? window : globalThis);
