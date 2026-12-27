/* Sound (synthesised, no files), particles, and शुक the parrot. */
(function () {
  let ctx = null, muted = localStorage.getItem('sk.mute') === '1';
  const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  function tone(freq, at, len, type, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type || 'triangle'; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || 0.14, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len + 0.02);
  }
  const note = n => 294 * Math.pow(2, n / 12);
  const S = {
    tap: () => tone(note(12), 0, 0.07, 'sine', 0.06),
    good: c => { const n = SCALE[Math.min(c || 0, SCALE.length - 1)]; tone(note(n), 0, 0.22); tone(note(n + 7), 0.07, 0.3); },
    bad: () => { tone(note(-7), 0, 0.2, 'sine', 0.12); tone(note(-9), 0.1, 0.28, 'sine', 0.1); },
    pop: () => { tone(note(19), 0, 0.09, 'square', 0.04); tone(note(26), 0.04, 0.08, 'square', 0.03); },
    card: () => { tone(note(4), 0, 0.12, 'sawtooth', 0.04); tone(note(9), 0.06, 0.2); },
    win: () => [0, 4, 7, 12, 16].forEach((n, i) => tone(note(n), i * 0.1, 0.5))
  };
  function play(name, arg) {
    if (muted) return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); S[name](arg); } catch (e) { /* no audio here */ }
  }

  /* particles */
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let cv, c2, bits = [], raf = 0;
  const COLORS = ['#f5a623', '#e4572e', '#2ec4b6', '#f7e3af', '#7bc950'];
  function burst(x, y, n, glyphs) {
    if (still.matches) return;
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'fx'; document.body.appendChild(cv); c2 = cv.getContext('2d'); }
    cv.width = innerWidth; cv.height = innerHeight;
    for (let i = 0; i < (n || 18); i++) {
      const a = Math.random() * 6.283, v = 2 + Math.random() * 7;
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 3, life: 1, s: 4 + Math.random() * 6, r: Math.random() * 6, c: COLORS[i % COLORS.length], g: glyphs && glyphs[i % glyphs.length] });
    }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    c2.clearRect(0, 0, cv.width, cv.height);
    bits = bits.filter(b => b.life > 0);
    bits.forEach(b => {
      b.x += b.vx; b.y += b.vy; b.vy += 0.24; b.vx *= 0.985; b.life -= 0.018; b.r += 0.12;
      c2.save(); c2.globalAlpha = Math.max(0, b.life); c2.translate(b.x, b.y); c2.rotate(b.r); c2.fillStyle = b.c;
      if (b.g) { c2.font = '22px sans-serif'; c2.fillText(b.g, 0, 0); } else c2.fillRect(-b.s / 2, -b.s / 3, b.s, b.s / 1.5);
      c2.restore();
    });
    raf = bits.length ? requestAnimationFrame(step) : 0;
    if (!raf) c2.clearRect(0, 0, cv.width, cv.height);
  }
  const at = (el, n, glyphs) => { if (!el) return; const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n, glyphs); };

  const parrot = mood => `<svg class="shuka ${mood || ''}" viewBox="0 0 120 130" aria-hidden="true">
    <path class="s-tail" d="M44 92C34 108 30 118 26 128C40 124 52 114 58 100Z"/>
    <g class="s-body"><path d="M60 16C36 16 28 38 32 62C35 84 46 104 64 104C86 104 94 82 92 58C90 34 82 16 60 16Z" class="s-green"/>
    <path d="M66 58C56 66 54 84 64 100C82 98 90 82 90 64C84 56 74 54 66 58Z" class="s-belly"/>
    <path d="M34 50C24 62 28 86 46 94C52 80 50 60 34 50Z" class="s-wing"/>
    <path d="M56 16C52 6 58 2 62 6C64 0 72 2 70 10C76 8 78 16 70 18Z" class="s-crest"/>
    <circle cx="70" cy="38" r="10" class="s-white"/><circle cx="73" cy="38" r="5" class="s-eye"/><circle cx="75" cy="36" r="1.7" class="s-white"/>
    <path d="M84 36C98 36 102 48 94 60C92 54 88 50 80 50C78 44 80 38 84 36Z" class="s-beak"/>
    <path d="M36 66C46 74 76 76 90 66L91 60C76 69 48 67 34 59Z" class="s-ring"/></g>
    <path d="M56 103V112M50 112H62M72 103V112M66 112H78" class="s-foot"/></svg>`;

  window.FX = { play, burst, at, parrot, get muted() { return muted; }, toggle() { muted = !muted; localStorage.setItem('sk.mute', muted ? '1' : '0'); if (!muted) play('good', 2); return muted; } };
})();
