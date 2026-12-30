/* सङ्क्षेप-रामायणम् alive: the metre of every verse, a small singing voice, learning by heart, and the map of the journey. */
(function (root) {
  const TEXT = root.RAM_TEXT, DATA = root.RAM.DATA, N = TEXT.length;

  /* ---------- metre: aksharas, light (लघु) and heavy (गुरु) ---------- */
  const RX = /(?:[क-ह]्)*[क-ह](?!्)[ा-ौ]?[ंः]?|[अ-औ][ंः]?|[क-ह]्(?=\s|$)|ऽ|\s+/g;
  function aks(line) {
    const o = [];
    (line.match(RX) || []).forEach(t => { const l = o[o.length - 1]; if (/^\s+$/.test(t)) l.t += ' '; else if (/^([क-ह]्|ऽ)$/.test(t)) l.t += t; else o.push({ t }); });
    o.forEach((a, i) => { const x = a.t.trim(), nx = o[i + 1]; a.g = /[ाीूॄेैोौंःआईऊएऐओऔॠ]|्$/.test(x) || !!(nx && /^[क-ह]्[क-ह]/.test(nx.t)) || !nx; });
    return o;
  }
  /* a line is two quarters: 8 + 8, or 11 + 11 in the last verse */
  const quarters = line => { const a = aks(line), k = a.length / 2; return [a.slice(0, k), a.slice(k)]; };
  const padas = n => TEXT[n - 1].flatMap(quarters);

  /* ---------- the voice: a buzz shaped by vowel resonances, like a throat and a mouth ---------- */
  const F = { a: [640, 1190, 2400], A: [740, 1150, 2500], i: [300, 2200, 2950], u: [330, 850, 2300], r: [420, 1300, 1800], e: [430, 2000, 2650], o: [470, 880, 2450] };
  const VOW = { 'ा': 'A', 'आ': 'A', 'ि': 'i', 'ी': 'i', 'इ': 'i', 'ई': 'i', 'ु': 'u', 'ू': 'u', 'उ': 'u', 'ऊ': 'u', 'ृ': 'r', 'ऋ': 'r', 'े': 'e', 'ए': 'e', 'ो': 'o', 'ओ': 'o', 'ै': 'ai', 'ऐ': 'ai', 'ौ': 'au', 'औ': 'au' };
  const vow = t => { for (const c of t) if (VOW[c]) return VOW[c]; return 'a'; };
  const TUNE = [[0, 0, 2, 2, 3, 3, 2, 2], [2, 2, 3, 2, 2, 0, 0, 0], [0, 0, 2, 2, 3, 3, 2, 2], [2, 2, 0, 0, -2, -2, 0, 0]];
  function schedule(ctx, out, n, beat, t0) {
    const osc = ctx.createOscillator(), amp = ctx.createGain(), P = padas(n), marks = [], SA = 146.8; let t = t0 + 0.6;
    osc.type = 'sawtooth'; amp.gain.setValueAtTime(0, t0);
    const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5; vg.gain.value = 1.3; vib.connect(vg).connect(osc.frequency);
    const fs = [1, 0.55, 0.22].map((g, i) => { const f = ctx.createBiquadFilter(), a = ctx.createGain(); f.type = 'bandpass'; f.Q.value = [6, 11, 14][i]; a.gain.value = g; osc.connect(f).connect(a).connect(amp); return f; });
    amp.connect(out);
    const nb = ctx.createBuffer(1, ctx.sampleRate / 4, ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const hiss = (at, d, hz, g) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = nb; f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = 1.2; a.gain.setValueAtTime(0, at); a.gain.linearRampToValueAtTime(g, at + 0.02); a.gain.linearRampToValueAtTime(0, at + d); s.connect(f).connect(a).connect(out); s.start(at, 0, d); };
    P.forEach((p, k) => {
      p.forEach((a, i) => {
        const d = beat * (a.g ? 2 : 1), v = vow(a.t), tune = TUNE[k % 4], note = tune[Math.min(7, Math.floor(i * 8 / p.length))], hz = SA * Math.pow(2, note / 12), c = a.t[0];
        const f0 = F[v === 'ai' || v === 'au' ? 'A' : v], f1 = v === 'ai' ? F.i : v === 'au' ? F.u : f0;
        osc.frequency.setTargetAtTime(hz, t, 0.025);
        fs.forEach((f, j) => { f.frequency.setTargetAtTime(f0[j], t, 0.02); if (f1 !== f0) f.frequency.setTargetAtTime(f1[j], t + d * 0.5, 0.06); });
        const dip = 'यरलवमनणङञ'.includes(c) ? 0.12 : /[क-ह]/.test(c) ? 0.01 : 0.3;
        amp.gain.setTargetAtTime(dip, t - 0.035, 0.012); amp.gain.setTargetAtTime(0.5, t + 0.03, 0.02);
        if ('शषस'.includes(c)) hiss(t - 0.06, 0.1, c === 'स' ? 6500 : 3800, 0.16); else if ('हखघछझठढथधफभ'.includes(c)) hiss(t - 0.01, 0.06, 1500, 0.1); else if ('कचटतप'.includes(c)) hiss(t - 0.01, 0.025, 2500, 0.12);
        if (/ः/.test(a.t)) { amp.gain.setTargetAtTime(0.05, t + d * 0.72, 0.03); hiss(t + d * 0.72, d * 0.25, 1300, 0.09); }
        else if (/ं|[मन]्\s*$/.test(a.t)) fs[0].frequency.setTargetAtTime(260, t + d * 0.7, 0.03), amp.gain.setTargetAtTime(0.25, t + d * 0.7, 0.03);
        marks.push({ t, d, k, i }); t += d;
      });
      amp.gain.setTargetAtTime(0, t - 0.03, 0.03); t += beat * (k % 2 ? 2.4 : 1.1);
    });
    osc.start(t0); vib.start(t0); osc.stop(t); vib.stop(t);
    [[73.4, 0.05], [110.1, 0.035], [146.8, 0.03]].forEach(([hz, g]) => { const o = ctx.createOscillator(), a = ctx.createGain(), l = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = hz; l.type = 'lowpass'; l.frequency.value = 700; a.gain.setValueAtTime(0, t0); a.gain.linearRampToValueAtTime(g, t0 + 0.5); a.gain.setValueAtTime(g, t - 0.4); a.gain.linearRampToValueAtTime(0, t); o.connect(l).connect(a).connect(out); o.start(t0); o.stop(t); });
    return { marks, end: t };
  }
  let live = null;
  const stop = () => { if (live) { const l = live; live = null; cancelAnimationFrame(l.raf); l.ctx.close(); l.off && l.off(); } };
  function sing(n, beat, on, end, off) {
    stop(); const C = root.AudioContext || root.webkitAudioContext; if (!C) return false;
    const ctx = new C(), out = ctx.createGain(); out.gain.value = 2.6; out.connect(ctx.createDynamicsCompressor()).connect(ctx.destination); ctx.resume();
    const s = schedule(ctx, out, n, beat, ctx.currentTime + 0.05), me = live = { ctx, off }; let at = -1;
    const tick = () => { if (live !== me) return; const now = ctx.currentTime; while (at + 1 < s.marks.length && s.marks[at + 1].t <= now) on(s.marks[++at]); if (now >= s.end) { stop(); return end && end(); } me.raf = requestAnimationFrame(tick); }; tick(); return true;
  }
  if (root.addEventListener) root.addEventListener('hashchange', stop);

  const akHtml = n => padas(n).map((p, k) => `<p class="pada">${p.map((a, i) => `<span class="ak ${a.g ? 'gu' : 'la'}" data-k="${k}" data-i="${i}">${a.t.trim()}</span>${/ $/.test(a.t) ? '<i class="sp"></i>' : ''}`).join('')}${k % 2 ? ` <span class="dn">${k === padas(n).length - 1 ? '॥' : '।'}</span>` : ''}</p>`).join('');
  const top = (n, t) => `<a class="back" href="#/ram/${n}">← verse ${n}</a><h1>${t}</h1>`;
  const store = () => { const S = root.QUEST.state; return S.heart = S.heart || {}; };

  /* ---------- chant with me ---------- */
  let tempo = 0.27, flow = false;
  function chant(main, n) {
    main.innerHTML = `${top(n, 'Chant with me')}<div class="card chant"><div class="akv">${akHtml(n)}</div></div>
      <p class="center"><button type="button" class="btn big" id="sing">▶ Sing it</button></p>
      <p class="center tempo">${[['Slow', 0.38], ['Normal', 0.27], ['Fast', 0.2]].map(([l, b]) => `<button type="button" class="chip" data-b="${b}" aria-pressed="${b === tempo}">${l}</button>`).join(' ')} <label><input type="checkbox" id="flow"${flow ? ' checked' : ''}> then the next verse</label></p>
      <p class="note"><b>Thick line: गुरु</b>, heavy, two beats: a long vowel, an ending like अं or अः, or two consonants coming next. <b>Dot: लघु</b>, light, one beat. ${padas(n)[0].length === 8 ? 'This is अनुष्टुप्: 8 syllables in each quarter, the metre of the whole story.' : 'This verse has 11 syllables in each quarter. The poet changes the metre to say “the end”.'}</p>
      <p class="note">The voice is made by your browser, so it hums the vowels more than it speaks. It teaches rhythm. For pronunciation, follow your teacher.</p>
      <p class="center"><a class="btn ghost" href="#/ram/${n}/heart">Learn it by heart ▸</a></p>`;
    const b = main.querySelector('#sing'), clear = () => main.querySelectorAll('.ak.on,.ak.past').forEach(x => x.classList.remove('on', 'past'));
    const play = () => { clear(); b.textContent = '■ Stop'; const ok = sing(n, tempo, m => { main.querySelectorAll('.ak.on').forEach(x => { x.classList.remove('on'); x.classList.add('past'); }); const x = main.querySelector(`.ak[data-k="${m.k}"][data-i="${m.i}"]`); x && x.classList.add('on'); }, () => { if (flow && n < N && b.isConnected) { auto = true; location.hash = `#/ram/${n + 1}/chant`; } }, () => { b.textContent = '▶ Sing it again'; clear(); }); if (!ok) b.textContent = 'No sound in this browser'; };
    b.onclick = () => live ? stop() : play();
    main.querySelector('.tempo').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; tempo = +c.dataset.b; main.querySelectorAll('.tempo .chip').forEach(x => x.setAttribute('aria-pressed', x === c)); if (live) play(); };
    main.querySelector('#flow').onchange = e => { flow = e.target.checked; };
    if (auto) { auto = false; setTimeout(() => b.isConnected && play(), 60); }
  }
  let auto = false;

  /* ---------- by heart: the verse melts away ---------- */
  const STEP = ['Read it aloud twice.', 'Some syllables have gone. Say the whole verse.', 'Half of it now. Trust your ear.', 'Only the start of each quarter is left.', 'All gone. Say it, then rebuild it.'];
  function heart(main, n) {
    const P = padas(n); let lv = 0;
    const gone = (k, i) => lv === 1 ? (i + k) % 3 === 2 : lv === 2 ? (i + k) % 2 === 1 : lv === 3 ? i > 0 : lv > 3;
    const draw = () => {
      main.innerHTML = `${top(n, 'By heart')}<div class="petals" aria-label="step ${lv + 1} of 5">${STEP.map((_, i) => `<i class="${i <= lv ? 'on' : ''}"></i>`).join('')}</div><p class="center">${STEP[lv]}</p><div class="card chant"><div class="akv hearted">${akHtml(n)}</div></div><p class="center"><small>Stuck? Tap a faded spot to peek.</small></p><p class="center"><button type="button" class="btn big" id="nx">${lv < 4 ? 'I said it all ▸' : 'Now rebuild it ▸'}</button></p>`;
      main.querySelectorAll('.ak').forEach(x => { if (gone(+x.dataset.k, +x.dataset.i)) { x.classList.add('hid'); x.onclick = () => { x.classList.remove('hid'); setTimeout(() => x.classList.add('hid'), 1300); }; } });
      main.querySelector('#nx').onclick = () => { if (lv < 4) { lv++; draw(); root.FX && FX.play('pop'); } else build(); };
    };
    const build = () => {
      const bits = P.flatMap(p => { const h = Math.ceil(p.length / 2); return [p.slice(0, h), p.slice(h)].map(x => x.map(a => a.t).join('').trim()); }); let at = 0, bad = 0;
      main.innerHTML = `${top(n, 'By heart')}<p class="center">Tap the pieces in the order you chant them.</p><div class="card"><div class="vbig" id="out" aria-live="polite"></div><div class="vtiles">${ACTK.shuffle(bits).map(b => `<button type="button">${b}</button>`).join('')}</div></div>`;
      const out = main.querySelector('#out');
      main.querySelector('.vtiles').onclick = e => {
        const b = e.target.closest('button'); if (!b || b.disabled) return;
        if (b.textContent !== bits[at]) { bad++; root.FX && FX.play('bad'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
        b.disabled = true; at++; root.FX && FX.play('good', at); out.insertAdjacentHTML('beforeend', `<span>${bits[at - 1]}</span>${at % 4 === 0 ? '<br>' : ' '}`);
        if (at === bits.length) { const good = bad <= 2; if (good) { store()[n] = 1; root.QUEST.save(); if (root.FX) { FX.play('win'); FX.burst(innerWidth / 2, innerHeight / 3, 90); } }
          main.querySelector('.card').insertAdjacentHTML('afterend', `<div class="center"><h2>${good ? '🪷 This verse is yours.' : 'Almost there.'}</h2><p>${good ? `${Object.keys(store()).length} of ${N} verses by heart. Say it once more before you sleep.` : `${bad} slips. Two or fewer wins the lotus.`}</p><p>${good ? `<a class="btn big" href="#/ram">See the map ▸</a>` : '<button type="button" class="btn big" id="re">Once more ▸</button>'}</p></div>`);
          const r = main.querySelector('#re'); if (r) r.onclick = () => { lv = 2; draw(); }; }
      };
      main.rebuild = () => bits.forEach(x => [...main.querySelectorAll('.vtiles button')].find(b => !b.disabled && b.textContent === x).click());
    };
    draw();
  }

  /* ---------- the map ---------- */
  const PLACES = [[1, 7, 'वाल्मीकेः आश्रमः', 'Vālmīki’s hermitage', 72, 84], [8, 26, 'अयोध्या', 'Ayodhyā', 226, 84], [27, 28, 'गङ्गा', 'the Gaṅgā', 196, 158], [29, 37, 'चित्रकूटः', 'Citrakūṭa', 92, 222], [38, 55, 'दण्डकारण्यम्', 'the Daṇḍaka forest', 214, 292], [56, 64, 'पम्पा', 'lake Pampā', 88, 356], [65, 69, 'किष्किन्धा', 'Kiṣkindhā', 212, 420], [70, 78, 'समुद्रः', 'the ocean', 118, 506], [79, 83, 'लङ्का', 'Laṅkā', 206, 590], [84, 97, 'रामराज्यम्', 'home, Rāma’s kingdom', 318, 84]];
  const ROAD = 'M72 84 C120 50 180 60 226 84 C240 110 215 135 196 158 C170 190 120 180 92 222 C80 270 180 250 214 292 C240 330 120 310 88 356 C70 400 170 380 212 420 C230 460 130 460 118 506 C110 550 160 580 206 590 C330 590 350 420 345 300 C342 200 338 130 318 84';
  const tree = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sway" style="--d:${i * -0.7}s"><path d="M-3 0h6v-16h-6z" fill="#6b4423"/><circle cy="-26" r="15" fill="#2f8f4e"/><circle cx="-10" cy="-18" r="10" fill="#267a42"/><circle cx="10" cy="-18" r="10" fill="#38a35c"/></g></g>`;
  const city = (x, y, c, d) => `<g transform="translate(${x} ${y})" fill="${c}"><path d="M-34 0v-20h12v-10l8-9 8 9v-14l6-13 6 13v14l8-9 8 9v10h12v20z"/><path d="M-5 0v-10a5 5 0 0 1 10 0v10z" fill="${d}"/><path d="M0-57v-9l11 4z" fill="#ff8a3d" class="flag"/></g>`;
  const ART = [
    `<path d="M44 66l26-24 26 24z" fill="#c9954a"/><path d="M52 66h36v14H52z" fill="#8a5a2b"/><path d="M66 80V70h9v10z" fill="#3b2412"/><path d="M106 72q-5-8 1-14 6 7 1 14z" fill="#ff8a3d" class="flick"/>`,
    city(226, 72, '#f2c14e', '#7a4a12'), `<path d="M172 146q14 10 40 0l-5 9h-29z" fill="#8a5a2b" class="bob"/>`,
    `<path d="M44 214l28-46 18 24 16-20 28 42z" fill="#6d7f5a"/><path d="M66 178l6-10 7 9z" fill="#e8efe0"/><path d="M100 212l14-14 14 14z" fill="#c9954a"/><path d="M104 212h20v9h-20z" fill="#8a5a2b"/>`,
    [[176, 280, .9], [252, 284, 1], [200, 268, .75], [232, 266, .85], [268, 300, .8], [160, 302, .8]].map((a, i) => tree(...a, i)).join(''),
    `<ellipse cx="82" cy="342" rx="46" ry="13" fill="#3f9fc4"/>${[[58, 342], [84, 337], [106, 344]].map(([x, y]) => `<path d="M${x - 8} ${y}q8-13 16 0-8 6-16 0zM${x} ${y - 9}q5 6 0 11-5-5 0-11z" fill="#ff8fb4" class="bob"/>`).join('')}`,
    `<path d="M168 408q6-44 44-46 40 2 46 46z" fill="#7b6a5c"/><path d="M198 408q0-24 15-24t15 24z" fill="#1c130d"/><circle cx="208" cy="398" r="1.8" fill="#ffd36b"/><circle cx="216" cy="398" r="1.8" fill="#ffd36b"/>`,
    `<g class="fly"><path d="M-16 4q10-9 22-7l9-5-3 7 8 3-12 2q-12 6-24 0z" fill="#ff8a3d"/><circle cx="15" cy="-5" r="5" fill="#c9702a"/><path d="M-15 3q-12-2-10-14" fill="none" stroke="#c9702a" stroke-width="2.5"/><path d="M4 2l3 11" stroke="#f5b32e" stroke-width="3"/><circle cx="8" cy="14" r="5" fill="#f5b32e"/></g>`,
    `<ellipse cx="206" cy="584" rx="66" ry="15" fill="#b99b5b"/>${city(206, 580, '#ffd76a', '#7d2418')}`,
    `<g transform="translate(318 66)"><path d="M-15 0l-4-20 10 9 9-15 9 15 10-9-4 20z" fill="#ffd34d" stroke="#b9770b"/><circle cy="-28" r="3" fill="#ff5e5b"/></g>`];
  function map(D, H) {
    let next = 0; for (let i = 1; i <= N && !next; i++) if (!D[i]) next = i;
    const st = PLACES.map(([a, b]) => { let c = 0; for (let i = a; i <= b; i++) if (D[i]) c++; return c / (b - a + 1); }), here = next ? PLACES.findIndex(p => next <= p[1]) : 9;
    const first = p => { for (let i = p[0]; i <= p[1]; i++) if (!D[i]) return i; return p[0]; };
    return `<div class="ramap" data-next="${next}"><svg viewBox="0 0 360 640" role="group" aria-label="Map of Rāma’s journey"><defs><linearGradient id="rs" x2="0" y2="1"><stop stop-color="#f7a75a"/><stop offset=".14" stop-color="#9cbf6b"/><stop offset=".5" stop-color="#4f8f58"/><stop offset=".74" stop-color="#3a7350"/></linearGradient><linearGradient id="rw" x2="0" y2="1"><stop stop-color="#2f8fb5"/><stop offset="1" stop-color="#123f66"/></linearGradient></defs>
      <rect width="360" height="640" rx="22" fill="url(#rs)"/><circle cx="150" cy="30" r="14" fill="#fff1b8" class="sun"/>
      <path d="M0 140q60-14 120 4t120 0 120 4v18q-60 8-120-2t-120 2-120-6z" fill="#3f9fc4"/><path d="M0 152q40-8 80 0t80 0 80 0 120 2" class="wv" fill="none" stroke="#bfe6f2" stroke-width="2"/>
      <path d="M0 468q50-14 100 0t100-4 160-2v178q0 0-22 0H22q-22 0-22-22z" fill="url(#rw)"/>${[492, 530, 566, 612].map((y, i) => `<path d="M-40 ${y}q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" class="wv" style="--d:${i * -1.3}s" fill="none" stroke="#8fd0e6" stroke-width="1.6" opacity=".55"/>`).join('')}
      <path d="${ROAD}" class="road"/><path d="${ROAD}" class="road lit" pathLength="1"/>
      ${PLACES.map((p, i) => { const lit = st[i] > 0 || i === here; return `<a href="#/ram/${first(p)}" class="place${lit ? ' lit' : ''}${st[i] === 1 ? ' full' : ''}" aria-label="${p[3]}, verses ${p[0]} to ${p[1]}, ${Math.round(st[i] * 100)}% read"><g class="art">${ART[i]}</g><circle cx="${p[4]}" cy="${p[5]}" r="7" class="pin"/><text x="${i === 9 ? 350 : p[4]}" y="${p[5] + 22}" text-anchor="${i === 9 ? 'end' : 'middle'}">${p[2]}</text><text x="${i === 9 ? 350 : p[4]}" y="${p[5] + 34}" text-anchor="${i === 9 ? 'end' : 'middle'}" class="sm">${st[i] === 1 ? '✓ ' : ''}${p[0]}–${p[1]}</text></a>`; }).join('')}
      <g class="hero"><circle r="13" class="halo"/><circle r="9" fill="#fffaf0"/><path d="M-3-7q10 7 0 14M-3-7v14M-6 0h11m-3-2 3 2-3 2" fill="none" stroke="#c2410c" stroke-width="1.7"/></g></svg>
      <p class="center"><small>Every verse you learn lights the road.${Object.keys(H).length ? ` 🪷 ${Object.keys(H).length} by heart.` : ''}</small></p></div>`;
  }
  /* walk the bow along the road to the next verse */
  function walk(main) {
    const m = main.querySelector('.ramap'); if (!m) return; const road = m.querySelector('.road'), lit = m.querySelector('.lit.road'), hero = m.querySelector('.hero'), L = road.getTotalLength(), n = +m.dataset.next;
    let from = 0; const at = PLACES.map(p => { let best = from, bd = 1e9; for (let s = from; s <= L; s += 2) { const q = road.getPointAtLength(s), d = Math.hypot(q.x - p[4], q.y - p[5]); if (d < bd) { bd = d; best = s; } if (bd < 3 && d > bd + 6) break; } return from = best; });
    let to = L; if (n) { const i = PLACES.findIndex(p => n <= p[1]), p = PLACES[i], back = i ? at[i - 1] : 0; to = i ? back + (at[i] - back) * Math.min(1, (n - p[0] + 1) / (p[1] - p[0] + 1)) : 0; }
    const put = s => { const q = road.getPointAtLength(s); hero.setAttribute('transform', `translate(${q.x} ${q.y})`); lit.style.strokeDasharray = `${s / L} 2`; };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return put(to);
    const T = performance.now(), ms = 500 + to / L * 2600, f = t => { if (!hero.isConnected) return; const x = Math.min(1, Math.max(0, (t - T) / ms)); put(to * (1 - Math.pow(1 - x, 3))); if (x < 1) requestAnimationFrame(f); }; put(0); requestAnimationFrame(f);
  }
  root.RAMLIVE = { aks, padas, quarters, schedule, chant, heart, map, walk, stop, PLACES };
  if (typeof module !== 'undefined') module.exports = root.RAMLIVE;
})(typeof window !== 'undefined' ? window : globalThis);
