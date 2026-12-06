/* MilaPerritos · Misión 1 (mesa · mamá · misa, cursiva Palmer) y Misión 2 (hat · bag · bed · hot, inglés) */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const stage = document.getElementById('stage');
  const L = {
    bg: document.getElementById('bg'),
    scene: document.getElementById('scene'),
    fx: document.getElementById('fx'),
    chrome: document.getElementById('chrome'),
  };
  const panel = document.getElementById('panel');
  const C = Cursiva;

  const C_INK = '#3b2a1a';
  const C_ORANGE = '#f28c38';
  const C_GOLD = '#e6b422';
  const C_GREEN = '#3f9f6b';
  const C_BLUE = '#3d8bd8';
  const C_PURPLE = '#9c6ade';
  const C_PINK = '#e86a7a';

  // ------------------------------------------------------------------ Estado (solo en memoria)
  // Cada misión: sus palabras, el perrito que aprende los trucos y el perrito nuevo que llega a la manada.
  const LESSONS = [
    {
      id: 'l1', name: 'Misión 1', title: 'Misión 1 · Español', sub: 'Español · letra cursiva',
      words: ['mesa', 'mamá', 'misa'], warmup: true, lang: 'es', star: 'main', starName: 'tu perrito',
      friend: 'canela', friendName: 'Canela', friendSay: '¡Llegó Canela, una nueva amiga para tu manada!',
      distract: { 'mesa': 'misa', 'mamá': 'mesa', 'misa': 'mamá' },
      tricks: [
        { id: 'patita', name: 'Dar la patita', verb: 'dar la patita' },
        { id: 'rodar', name: 'Rodar', verb: 'rodar' },
        { id: 'pelota', name: 'Atrapar la pelota', verb: 'atrapar la pelota' },
      ],
    },
    {
      id: 'l2', name: 'Misión 2', title: 'Misión 2 · Inglés', sub: 'Inglés · letra de imprenta',
      words: ['hat', 'bag', 'bed', 'hot'], warmup: false, lang: 'en', star: 'canela', starName: 'Canela',
      friend: 'coco', friendName: 'Coco', friendSay: '¡Llegó Coco, un perrito nuevo para tu manada!',
      distract: { 'hat': 'hot', 'hot': 'hat', 'bag': 'bed', 'bed': 'bag' },
      tricks: [
        { id: 'sentarse', name: 'Sentarse', verb: 'sentarse' },
        { id: 'patita2', name: 'Dar la patita', verb: 'dar la patita' },
        { id: 'acostarse', name: 'Acostarse', verb: 'acostarse' },
        { id: 'saltar', name: 'Saltar', verb: 'saltar' },
      ],
    },
    {
      id: 'l3', name: 'Misión 3', title: 'Misión 3 · Español', sub: 'Español · letra cursiva',
      words: ['sol', 'lata', 'lima', 'moto', 'toma'], warmup: false, lang: 'es',
      // aprende trucos el último perrito que llegó (Coco); si aún no llegó, Canela
      get star() { return S && S.friends && S.friends.includes('coco') ? 'coco' : 'canela'; },
      friend: 'bingo', friendName: 'Bingo', friendSay: '¡Llegó Bingo, un cachorrito nuevo para tu manada! ¡Guau, guau!',
      distract: { 'sol': 'moto', 'lata': 'lima', 'lima': 'lata', 'moto': 'toma', 'toma': 'moto' },
      intro: 'Misión 3. Hoy aprendemos sol, lata, lima, moto y toma. ¡Y al final llega una sorpresa a tu manada!',
      pics: {
        'sol': '¡El sol! El que sale en el día y nos da luz.',
        'lata': '¡Una lata! Ahí vienen los refrescos y los jugos.',
        'lima': '¡Una lima! Una fruta verde y ácida, prima del limón.',
        'moto': '¡Una moto! Tiene dos ruedas y hace brum, brum.',
        'toma': '¡Toma! Es lo que dices cuando le das algo a alguien. ¡Toma, un jugo!',
      },
      tricks: [
        { id: 'girar', name: 'Dar vueltas', verb: 'dar vueltas' },
        { id: 'pelota', name: 'Atrapar la pelota', verb: 'atrapar la pelota' },
        { id: 'rodar', name: 'Rodar', verb: 'rodar' },
        { id: 'bailar', name: 'Bailar', verb: 'bailar' },
        { id: 'patita', name: 'Dar la patita', verb: 'dar la patita' },
      ],
    },
    {
      id: 'l4', name: 'Misión 4', title: 'Misión 4 · Inglés', sub: 'Inglés · letra de imprenta',
      words: ['red', 'arm', 'leg', 'hand'], warmup: false, lang: 'en',
      // aprende trucos el último perrito que llegó
      get star() { return S && S.friends && S.friends.includes('bingo') ? 'bingo' : S && S.friends && S.friends.includes('coco') ? 'coco' : 'canela'; },
      friend: 'luna', friendName: 'Luna', friendSay: '¡Llegó Luna, una perrita nueva para tu manada! ¡Guau!',
      distract: { 'red': 'leg', 'leg': 'red', 'arm': 'hand', 'hand': 'arm' },
      intro: 'Misión 4. Hoy aprendemos red, arm, leg y hand en inglés. ¡Y al final llega una sorpresa a tu manada!',
      pics: {
        'red': 'Red quiere decir rojo. ¡Como esta manzana!',
        'arm': 'Arm quiere decir brazo. ¡Mira qué fuerte!',
        'leg': 'Leg quiere decir pierna. ¡Con las piernas corremos y saltamos!',
        'hand': 'Hand quiere decir mano. ¡Choca esos cinco!',
      },
      tricks: [
        { id: 'saltar', name: 'Saltar', verb: 'saltar' },
        { id: 'bailar', name: 'Bailar', verb: 'bailar' },
        { id: 'sentarse', name: 'Sentarse', verb: 'sentarse' },
        { id: 'girar', name: 'Dar vueltas', verb: 'dar vueltas' },
      ],
    },
    {
      id: 'l5', name: 'Misión 5', title: 'Misión 5 · Navidad', sub: 'Inglés · letra cursiva', cursive: true, badge: 'Navidad',
      words: ['gift', 'gold', 'star', 'song', 'milk'], warmup: false, lang: 'en',
      star: 'sherf',
      friend: 'sherf', friendName: 'Sherf', friendSay: '¡Llegó Sherf, tu perro golden! Hoy te acompaña en la misión de Navidad.',
      distract: { 'gift': 'milk', 'milk': 'gift', 'gold': 'song', 'song': 'gold', 'star': 'song' },
      intro: 'Misión 5, la misión de Navidad. Hoy aprendemos gift, gold, star, song y milk. ¡Con cada palabra vamos a decorar el arbolito!',
      pics: {
        'gift': 'Gift quiere decir regalo. ¡Como los regalos de Navidad!',
        'gold': 'Gold quiere decir oro, dorado. ¡Brilla mucho!',
        'star': 'Star quiere decir estrella. ¡Como la estrella del arbolito!',
        'song': 'Song quiere decir canción. ¡Vamos a cantar!',
        'milk': 'Milk quiere decir leche. ¡La leche con galletas para Santa!',
      },
      tricks: [
        { id: 'patita', name: 'Dar la patita', verb: 'dar la patita' },
        { id: 'saltar', name: 'Saltar', verb: 'saltar' },
        { id: 'rodar', name: 'Rodar', verb: 'rodar' },
        { id: 'bailar', name: 'Bailar', verb: 'bailar' },
        { id: 'girar', name: 'Dar vueltas', verb: 'dar vueltas' },
      ],
    },
  ];
  const LATEST = 'l5';
  const EN_WORDS = new Set(LESSONS.filter((l) => l.lang === 'en').flatMap((l) => l.words));
  const PRINT_WORDS = new Set(LESSONS.filter((l) => l.lang === 'en' && !l.cursive).flatMap((l) => l.words));
  function lessonOf(word) { return LESSONS.find((l) => l.words.includes(word)) || LESSONS[0]; }
  function lessonDone(l) { return l.words.every((w) => S.progress[w] && S.progress[w].done); }
  let LES = LESSONS[0], WORDS = LES.words, TRICKS = LES.tricks;
  function setLesson(id) {
    LES = LESSONS.find((l) => l.id === id) || LESSONS[0];
    WORDS = LES.words; TRICKS = LES.tricks; S.lesson = LES.id;
  }
  function blankWord() { return { find: null, build: null, read: null, write: null, trick: null, done: false }; }
  function freshState() {
    const p = {};
    LESSONS.forEach((l) => l.words.forEach((w) => (p[w] = blankWord())));
    // Misión 1 ya la completó Milana (mesa, mamá, misa) y Canela ya está en su manada.
    LESSONS[0].words.forEach((w, i) => { p[w].done = true; p[w].trick = LESSONS[0].tricks[i].id; p[w].prev = true; });
    return { warmup: true, progress: p, friends: ['canela'], sound: true, voice: true, lesson: LATEST, latestSeen: LATEST };
  }
  const STORE = 'milaperritos_v2';
  function loadState() {
    const base = freshState();
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return base;
      const d = JSON.parse(raw);
      const st = Object.assign(base, d);
      st.progress = Object.assign(freshState().progress, d.progress || {});
      if (!Array.isArray(st.friends)) st.friends = [];
      if (!st.friends.includes('canela')) st.friends.unshift('canela');
      return st;
    } catch (e) { return base; }
  }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }
  let S = loadState();
  if (S.latestSeen !== LATEST) { S.latestSeen = LATEST; S.lesson = LATEST; }
  setLesson(S.lesson || LATEST);

  // ------------------------------------------------------------------ Utilidades SVG
  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'cls') n.setAttribute('class', attrs[k]);
      else n.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(n);
    return n;
  }
  function clear(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  function restartClass(node, cls) {
    node.classList.remove(cls);
    void node.getBoundingClientRect();
    node.classList.add(cls);
  }
  function toStage(evt) {
    const pt = stage.createSVGPoint();
    pt.x = evt.clientX; pt.y = evt.clientY;
    return pt.matrixTransform(stage.getScreenCTM().inverse());
  }
  function tween(dur, fn, done) {
    const t0 = performance.now();
    function f(t) {
      const k = Math.min(1, (t - t0) / dur);
      fn(k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
      if (k < 1) raf.push(requestAnimationFrame(f)); else if (done) done();
    }
    raf.push(requestAnimationFrame(f));
  }

  // Temporizadores ligados a la pantalla actual
  let timers = [];
  let raf = [];
  function later(ms, fn) { const id = setTimeout(fn, ms); timers.push(id); return id; }
  function clearTimers() {
    timers.forEach(clearTimeout); timers = [];
    raf.forEach(cancelAnimationFrame); raf = [];
  }

  // ------------------------------------------------------------------ Sonido
  let actx = null;
  function ac() {
    if (!actx) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (A) actx = new A();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  const SFX = {
    yip(delay, pitch) {
      if (!S.sound) return; const c = ac(); if (!c) return;
      const t = c.currentTime + (delay || 0);
      const v = (0.85 + Math.random() * 0.3) * (pitch || 1);
      const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = 1350 * v; f.Q.value = 1.3;
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(680 * v, t);
      o.frequency.exponentialRampToValueAtTime(1550 * v, t + 0.035);
      o.frequency.exponentialRampToValueAtTime(540 * v, t + 0.15);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.32, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
      o.connect(f); f.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.2);
    },
    yips(n) { for (let i = 0; i < n; i++) SFX.yip(i * 0.19); },
    // ladridos de cachorrito: varios ladriditos agudos seguidos, con un gemidito al final
    puppies(n, delay) {
      const d0 = delay || 0; n = n || 5;
      let t = d0;
      for (let i = 0; i < n; i++) { SFX.yip(t, 1.25 + Math.random() * 0.35); t += i % 2 ? 0.26 : 0.14; }
      SFX.whine(t + 0.1);
    },
    whine(delay) {
      if (!S.sound) return; const c = ac(); if (!c) return;
      const t = c.currentTime + (delay || 0);
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(950, t);
      o.frequency.linearRampToValueAtTime(1420, t + 0.25);
      o.frequency.linearRampToValueAtTime(1150, t + 0.55);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.65);
    },
    tone(freq, dur, type, vol, delay) {
      if (!S.sound) return; const c = ac(); if (!c) return;
      const t = c.currentTime + (delay || 0);
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.02);
    },
    pop() { SFX.tone(520, 0.09, 'triangle', 0.14); SFX.tone(780, 0.07, 'triangle', 0.08, 0.03); },
    click() { SFX.tone(1200, 0.05, 'square', 0.05); SFX.tone(1800, 0.04, 'triangle', 0.06, 0.02); },
    sniff() {
      if (!S.sound) return; const c = ac(); if (!c) return;
      for (let i = 0; i < 2; i++) {
        const t = c.currentTime + i * 0.2;
        const len = Math.floor(c.sampleRate * 0.12);
        const buf = c.createBuffer(1, len, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * (1 - j / len);
        const src = c.createBufferSource(); src.buffer = buf;
        const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.8;
        const g = c.createGain(); g.gain.value = 0.18;
        src.connect(f); f.connect(g); g.connect(c.destination); src.start(t);
      }
    },
    sparkle() { [880, 1108, 1318, 1760].forEach((f, i) => SFX.tone(f, 0.22, 'sine', 0.07, i * 0.07)); },
    fanfare() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => SFX.tone(f, 0.26, 'triangle', 0.09, i * 0.13)); },
    balloon() {
      if (!S.sound) return; const c = ac(); if (!c) return;
      const t = c.currentTime;
      const len = Math.floor(c.sampleRate * 0.08);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 2);
      const src = c.createBufferSource(); src.buffer = buf;
      const g = c.createGain(); g.gain.value = 0.35;
      src.connect(g); g.connect(c.destination); src.start(t);
    },
  };

  // ------------------------------------------------------------------ Voz (prototipo: síntesis del navegador)
  let esVoice = null, enVoice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    const norm = (x) => (x.lang || '').replace('_', '-');
    esVoice = null; enVoice = null;
    const pref = ['es-VE', 'es-US', 'es-419', 'es-MX', 'es-CO', 'es-ES'];
    for (const p of pref) { const v = vs.find((x) => norm(x) === p); if (v) { esVoice = v; break; } }
    if (!esVoice) esVoice = vs.find((x) => norm(x).toLowerCase().startsWith('es')) || null;
    // Inglés: preferimos voces de EE. UU. de buena calidad
    const en = vs.filter((x) => norm(x).toLowerCase().startsWith('en'));
    const score = (v) => (norm(v) === 'en-US' ? 10 : 0) + (/google|natural|neural|samantha|aria|jenny|zira/i.test(v.name) ? 5 : 0) + (v.localService ? 0 : 1);
    enVoice = en.sort((a, b) => score(b) - score(a))[0] || null;
  }
  function splitLang(text) {
    // separa las palabras en inglés para que se digan con voz en inglés
    const parts = [];
    const re = /[A-Za-zÁÉÍÓÚáéíóúñÑüÜ]+/g;
    let last = 0, m, buf = '';
    while ((m = re.exec(text))) {
      if (EN_WORDS.has(m[0].toLowerCase())) {
        buf += text.slice(last, m.index);
        if (buf.trim()) parts.push({ t: buf, lang: 'es' });
        buf = '';
        parts.push({ t: m[0].toLowerCase(), lang: 'en' });
        last = m.index + m[0].length;
      }
    }
    buf += text.slice(last);
    if (buf.replace(/[\s¿?¡!.,:;]/g, '')) parts.push({ t: buf, lang: 'es' });
    return parts;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  // Voz grabada (natural): cada frase tiene su audio en audio/<hash>.mp3
  function clipId(t) { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return h.toString(16); }
  let CLIPS = null; const clipURL = {};
  const player = new Audio(); player.preload = 'auto';
  let aq = [], aCur = null, aGuard = null;
  fetch('audio/manifest.json').then((r) => r.json()).then((m) => { CLIPS = new Set(m); }).catch(() => { CLIPS = new Set(); });
  function preloadClips() {
    if (!CLIPS || preloadClips.done) return; preloadClips.done = true;
    const ids = Array.from(CLIPS); let k = 0;
    const next = () => { const id = ids[k++]; if (!id) return; fetch('audio/' + id + '.mp3').then((r) => r.blob()).then((b) => { clipURL[id] = URL.createObjectURL(b); }).catch(() => {}).finally(next); };
    for (let i = 0; i < 4; i++) next();
  }
  function aNext() {
    if (aGuard) { clearTimeout(aGuard); aGuard = null; }
    const it = aq.shift(); aCur = it || null;
    if (!it) return;
    const fin = () => { if (aCur !== it) return; aCur = null; if (it.onend) it.onend(); aNext(); };
    player.onended = fin; player.onerror = () => later(600, fin);
    player.src = clipURL[it.id] || ('audio/' + it.id + '.mp3');
    const pr = player.play(); if (pr && pr.catch) pr.catch(() => later(900, fin));
    aGuard = setTimeout(fin, 15000);
  }
  function audioStop() { aq = []; aCur = null; if (aGuard) { clearTimeout(aGuard); aGuard = null; } try { player.pause(); } catch (e) {} }
  function say(text, opts) {
    opts = opts || {};
    text = starText(text);
    (window.__said = window.__said || new Set()).add(text);
    if (!S.voice) { if (opts.onend) later(900, opts.onend); return; }
    const id = clipId(text);
    if (CLIPS && CLIPS.has(id)) {
      try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
      if (!opts.queue) audioStop();
      aq.push({ id, onend: opts.onend });
      if (!aCur) aNext();
      return;
    }
    (window.__missing = window.__missing || new Set()).add(text);
    // sin audio grabado: solo usamos la voz del equipo si tiene voz en español (si no, mejor silencio que voz robótica en inglés)
    if (!esVoice || !('speechSynthesis' in window)) { if (opts.onend) later(900, opts.onend); return; }
    try {
      if (!opts.queue) { speechSynthesis.cancel(); audioStop(); }
      const parts = splitLang(text);
      parts.forEach((pt, i) => {
        const u = new SpeechSynthesisUtterance(pt.t);
        if (pt.lang === 'en') {
          u.lang = enVoice ? enVoice.lang : 'en-US';
          if (enVoice) u.voice = enVoice;
          u.rate = 0.72; u.pitch = 1.05;
        } else {
          u.lang = esVoice.lang; u.voice = esVoice;
          u.rate = opts.rate || 0.88; u.pitch = 1.08;
        }
        if (opts.onend && i === parts.length - 1) u.onend = opts.onend;
        speechSynthesis.speak(u);
      });
    } catch (e) { if (opts.onend) later(900, opts.onend); }
  }
  function hush() { audioStop(); try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {} }

  // ------------------------------------------------------------------ Entrada táctil
  let lockUntil = 0;
  function isPalm(e) { return e.pointerType === 'touch' && (e.width > 90 || e.height > 90); }
  function onTap(node, fn) {
    node.classList.add('tap');
    let downId = null, sx = 0, sy = 0;
    node.addEventListener('pointerdown', (e) => {
      if (isPalm(e) || downId !== null) return;
      downId = e.pointerId; sx = e.clientX; sy = e.clientY;
      const pr = node.querySelector('.press'); if (pr) pr.classList.add('down');
      ac();
    });
    const up = (e) => {
      if (e.pointerId !== downId) return;
      downId = null; const pr = node.querySelector('.press'); if (pr) pr.classList.remove('down');
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 40) return;
      if (performance.now() < lockUntil) return;
      fn(e);
    };
    node.addEventListener('pointerup', up);
    const rel = () => { downId = null; const pr = node.querySelector('.press'); if (pr) pr.classList.remove('down'); };
    node.addEventListener('pointercancel', rel);
    node.addEventListener('pointerleave', (e) => { if (e.pointerId === downId && e.pointerType === 'mouse') rel(); });
  }

  function button(parent, o) {
    const g = el('g', { transform: `translate(${o.x},${o.y})` }, parent);
    const inner = el('g', { cls: 'press' }, g);
    const w = o.w || 360, h = o.h || 100;
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill: o.fill || C_ORANGE, stroke: o.stroke || 'none', 'stroke-width': o.stroke ? 3 : 0 }, inner);
    el('rect', { x: -w / 2 + 6, y: h / 2 - 12, width: w - 12, height: 8, rx: 4, fill: 'rgba(0,0,0,.08)' }, inner);
    let tx = 0;
    if (o.icon) {
      const ic = el('g', { transform: `translate(${o.label ? -w / 2 + h / 2 + 4 : 0},0)` }, inner);
      ICONS[o.icon](ic, o.iconColor || o.color || '#fff');
      if (o.label) tx = h / 2 - 8;
    }
    if (o.label) el('text', { x: tx, y: (o.fs || 40) * 0.36, 'text-anchor': 'middle', 'font-size': o.fs || 40, 'font-weight': 900, fill: o.color || '#fff', text: o.label }, inner);
    if (o.onTap) onTap(g, o.onTap);
    return g;
  }

  // ------------------------------------------------------------------ Íconos
  function pawShape(g, color, s) {
    s = s || 1;
    el('ellipse', { cx: 0, cy: 8 * s, rx: 15 * s, ry: 12.5 * s, fill: color }, g);
    [[-15, -6], [-6, -15], [6, -15], [15, -6]].forEach(([x, y]) => el('circle', { cx: x * s, cy: y * s, r: 6 * s, fill: color }, g));
  }
  const ICONS = {
    speaker(g, c) {
      el('path', { d: 'M-18 -10 h10 l14 -12 v44 l-14 -12 h-10z', fill: c }, g);
      el('path', { d: 'M12 -12 q10 12 0 24 M20 -20 q18 20 0 40', fill: 'none', stroke: c, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
    },
    help(g, c) {
      pawShape(g, c, 0.9);
    },
    house(g, c) {
      el('path', { d: 'M-22 2 L0 -20 L22 2 M-15 -4 V20 H15 V-4', fill: 'none', stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    },
    play(g, c) { el('path', { d: 'M-10 -16 L16 0 L-10 16z', fill: c }, g); },
    eraser(g, c) {
      el('path', { d: 'M-14 12 L6 -14 L20 -2 L2 22z', fill: 'none', stroke: c, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
    },
    check(g, c) { el('path', { d: 'M-16 0 L-4 12 L18 -12', fill: 'none', stroke: c, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g); },
  };

  // ------------------------------------------------------------------ Escenarios
  function bgPark(opt) {
    clear(L.bg);
    opt = opt || {};
    el('rect', { width: 1600, height: 900, fill: opt.sky || '#dff1fb' }, L.bg);
    if (!opt.noSun) el('circle', { cx: 1460, cy: 110, r: 56, fill: opt.sun || '#ffd66b' }, L.bg);
    cloud(260, 130, 1); cloud(980, 90, 0.8);
    el('path', { d: `M0 ${opt.ground || 640} Q 400 ${(opt.ground || 640) - 40} 800 ${opt.ground || 640} T 1600 ${(opt.ground || 640) - 10} V900 H0z`, fill: opt.grass || '#bfe3b4' }, L.bg);
    el('path', { d: `M0 ${(opt.ground || 640) + 90} Q 500 ${(opt.ground || 640) + 50} 1000 ${(opt.ground || 640) + 95} T 1600 ${(opt.ground || 640) + 80} V900 H0z`, fill: opt.grass2 || '#a9d79b' }, L.bg);
  }
  function cloud(x, y, s) {
    const g = el('g', { transform: `translate(${x},${y}) scale(${s})`, opacity: 0.9 }, L.bg);
    [[0, 0, 46], [44, -16, 38], [86, 0, 42], [42, 14, 40]].forEach(([cx, cy, r]) => el('circle', { cx, cy, r, fill: '#fff' }, g));
  }
  function bgPlain(color) {
    clear(L.bg);
    el('rect', { width: 1600, height: 900, fill: color }, L.bg);
  }

  // ------------------------------------------------------------------ Perrito
  const COATS = {
    main: { body: '#e8b07a', dark: '#d69a62', ear: '#8b5a2b', light: '#f7dec0', tail: '#c98a4e' },
    canela: { body: '#c9743a', dark: '#b5652f', ear: '#6e3b1a', light: '#f3c9a0', tail: '#a85a28' },
    coco: { body: '#f2ece2', dark: '#ddd2c0', ear: '#4a3a30', light: '#ffffff', tail: '#d8ccb8' },
    bingo: { body: '#a7afb8', dark: '#929ba5', ear: '#4b525a', light: '#eef1f4', tail: '#868f99' },
    sherf: { body: '#dc9d45', dark: '#c4863a', ear: '#b06f28', light: '#f6dba8', tail: '#c98a3c' },
    luna: { body: '#4a4550', dark: '#3a3540', ear: '#24212a', light: '#f4efe8', tail: '#3a3540' },
  };
  const COLLAR = { main: '#e25555', canela: C_PURPLE, coco: C_BLUE, bingo: C_GREEN, luna: '#ff7eb6', sherf: '#e63946' };
  const PUP_NAME = { main: 'tu perrito', canela: 'Canela', coco: 'Coco', bingo: 'Bingo', luna: 'Luna', sherf: 'Sherf' };
  function puppy(parent, x, y, s, coatName) {
    coatName = coatName || LES.star || 'main';
    const coat = COATS[coatName];
    const root = el('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
    el('ellipse', { cx: 0, cy: 6, rx: 100, ry: 16, fill: 'rgba(0,0,0,.12)' }, root);
    const lift = el('g', { transform: 'translate(0,-110)' }, root);
    const anim = el('g', {}, lift);
    const body = el('g', { transform: 'translate(0,110)' }, anim);
    // cola
    const tailP = el('g', { transform: 'translate(62,-62)' }, body);
    const tail = el('g', { cls: 'wag' }, tailP);
    el('path', { d: 'M0 0 C 22 -8 38 -38 32 -74', fill: 'none', stroke: coat.tail, 'stroke-width': 20, 'stroke-linecap': 'round' }, tail);
    // patas traseras
    el('ellipse', { cx: -58, cy: -20, rx: 34, ry: 22, fill: coat.dark }, body);
    el('ellipse', { cx: 58, cy: -20, rx: 34, ry: 22, fill: coat.dark }, body);
    // cuerpo
    el('ellipse', { cx: 0, cy: -72, rx: 74, ry: 72, fill: coat.body }, body);
    el('ellipse', { cx: 0, cy: -56, rx: 42, ry: 46, fill: coat.light }, body);
    // patas delanteras
    const legL = el('g', { transform: 'translate(-28,-72)' }, body);
    el('rect', { x: -17, y: 0, width: 34, height: 72, rx: 17, fill: coat.body }, legL);
    el('ellipse', { cx: 0, cy: 68, rx: 21, ry: 11, fill: coat.light }, legL);
    const legRP = el('g', { transform: 'translate(28,-72)' }, body);
    const legR = el('g', {}, legRP);
    el('rect', { x: -17, y: 0, width: 34, height: 72, rx: 17, fill: coat.body }, legR);
    el('ellipse', { cx: 0, cy: 68, rx: 21, ry: 11, fill: coat.light }, legR);
    // collar
    el('path', { d: 'M-52 -134 Q 0 -108 52 -134', fill: 'none', stroke: COLLAR[coatName] || '#e25555', 'stroke-width': 13, 'stroke-linecap': 'round' }, body);
    el('circle', { cx: 0, cy: -116, r: 10, fill: C_GOLD }, body);
    // cabeza
    const headP = el('g', { transform: 'translate(0,-160)' }, body);
    const head = el('g', {}, headP);
    const earLP = el('g', { transform: 'translate(-50,-34)' }, head);
    const earL = el('g', {}, earLP);
    el('ellipse', { cx: -10, cy: 34, rx: 23, ry: 46, fill: coat.ear, transform: 'rotate(16 -10 34)' }, earL);
    const earRP = el('g', { transform: 'translate(50,-34)' }, head);
    const earR = el('g', {}, earRP);
    el('ellipse', { cx: 10, cy: 34, rx: 23, ry: 46, fill: coat.ear, transform: 'rotate(-16 10 34)' }, earR);
    el('circle', { cx: 0, cy: 0, r: 72, fill: coat.body }, head);
    el('ellipse', { cx: 0, cy: 30, rx: 44, ry: 31, fill: coat.light }, head);
    el('circle', { cx: -46, cy: 22, r: 10, fill: '#f5a3a3', opacity: 0.55 }, head);
    el('circle', { cx: 46, cy: 22, r: 10, fill: '#f5a3a3', opacity: 0.55 }, head);
    const eyesO = el('g', { cls: 'eyes-open' }, head);
    [-26, 26].forEach((ex) => {
      el('circle', { cx: ex, cy: -6, r: 11, fill: '#2b1d12' }, eyesO);
      el('circle', { cx: ex + 3.5, cy: -10, r: 4, fill: '#fff' }, eyesO);
    });
    const eyesC = el('g', { cls: 'eyes-closed', opacity: 0 }, head);
    el('path', { d: 'M-38 -4 Q -26 -16 -14 -4 M14 -4 Q 26 -16 38 -4', fill: 'none', stroke: '#2b1d12', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, eyesC);
    el('ellipse', { cx: 0, cy: 16, rx: 12, ry: 9, fill: '#2b1d12' }, head);
    el('path', { d: 'M-17 30 Q -8 41 0 30 Q 8 41 17 30', fill: 'none', stroke: '#2b1d12', 'stroke-width': 3.6, 'stroke-linecap': 'round' }, head);
    const tongue = el('path', { cls: 'tongue', d: 'M-10 35 Q 0 66 10 35Z', fill: C_PINK, opacity: 0 }, head);
    const ball = el('circle', { cx: 0, cy: 44, r: 18, fill: C_BLUE, opacity: 0 }, head);
    if (isXmas()) addXmasHat(head);

    const P = {
      root, anim, tail, head, legR, earL, earR, x, y, s,
      setPos(nx, ny, ns) { P.x = nx; P.y = ny; if (ns) P.s = ns; root.setAttribute('transform', `translate(${P.x},${P.y}) scale(${P.s})`); },
      moveTo(nx, ny, dur, done) {
        const ox = P.x, oy = P.y;
        tween(dur || 700, (k) => P.setPos(ox + (nx - ox) * k, oy + (ny - oy) * k), done);
      },
      eyes(closed) { eyesO.setAttribute('opacity', closed ? 0 : 1); eyesC.setAttribute('opacity', closed ? 1 : 0); },
      tongue(on) { tongue.setAttribute('opacity', on ? 1 : 0); },
      ball(on) { ball.setAttribute('opacity', on ? 1 : 0); },
      wag(mode) { tail.setAttribute('class', mode === 'fast' ? 'wag-fast' : mode === 'none' ? '' : 'wag'); },
      play(cls) { anim.setAttribute('class', ''); void anim.getBoundingClientRect(); anim.setAttribute('class', cls); },
      headDo(cls) { head.setAttribute('class', ''); void head.getBoundingClientRect(); head.setAttribute('class', cls); },
      ears() { restartClass(earL, 'ears-up'); restartClass(earR, 'ears-up-r'); },
      sleep(on) {
        P.eyes(on); P.wag(on ? 'none' : 'slow'); P.tongue(false);
        head.setAttribute('class', on ? 'h-sleep' : '');
        anim.setAttribute('class', on ? 'a-breathe' : '');
      },
      happy() { P.eyes(false); P.tongue(true); P.wag('fast'); P.play('a-jump'); P.ears(); SFX.yips(2); later(1100, () => SFX.yip()); },
      hop() { P.play('a-hop'); SFX.yip(); },
      confused() { P.headDo('h-tilt'); SFX.sniff(); },
      trick(id) {
        P.wag('fast'); P.tongue(true);
        if (id === 'patita' || id === 'patita2') { restartClass(legR, 'leg-up'); SFX.yip(0.4); SFX.yip(1.2); }
        else if (id === 'rodar') { P.play('a-roll'); SFX.yip(1.2); }
        else if (id === 'pelota') {
          P.tongue(false);
          const svgRoot = parent;
          const b = el('circle', { cx: 0, cy: 0, r: 18 * P.s, fill: C_BLUE }, svgRoot);
          const sx = P.x + 420 * P.s, sy = P.y - 380 * P.s, ex = P.x, ey = P.y - 290 * P.s;
          tween(900, (k) => {
            const xx = sx + (ex - sx) * k;
            const yy = sy + (ey - sy) * k - Math.sin(k * Math.PI) * 180 * P.s;
            b.setAttribute('cx', xx); b.setAttribute('cy', yy);
          }, () => { b.remove(); P.ball(true); SFX.yip(); later(1600, () => P.ball(false)); });
          later(420, () => P.play('a-hop'));
        } else if (id === 'bailar') { P.play('a-dance'); SFX.yips(2); }
        else if (id === 'sentarse') { P.play('a-sit'); SFX.yip(0.2); later(1700, () => SFX.yip()); }
        else if (id === 'acostarse') { P.play('a-lie'); P.wag('slow'); later(700, () => P.eyes(true)); later(2300, () => { P.eyes(false); SFX.yip(); }); }
        else if (id === 'saltar') { P.play('a-jump'); SFX.yips(3); }
        else if (id === 'girar') { P.play('a-spin2'); SFX.yips(2); }
      },
    };
    return P;
  }

  // ------------------------------------------------------------------ Dibujo de palabras en cursiva
  function isPrint(word) { return PRINT_WORDS.has(word); }
  function modFor(word, o) { return (o && o.print != null ? o.print : isPrint(word)) ? Imprenta : C; }
  function wordAsc(word, M) {
    if (M === C) return /[ldfk]/.test(word) ? 224 : /t/.test(word) ? 168 : 106;
    return /[bdhl]/.test(word) ? 120 : /t/.test(word) ? 104 : 62;
  }
  function cursiveWord(parent, word, o) {
    o = o || {};
    const M = modFor(word, o);
    const b = M.build(word, { tail: o.tail !== false });
    let s = (o.scale || 1) * (M === C ? 1 : 0.88);
    // letras altas (l, t): se achica la palabra para que quepa en su tarjeta
    const asc = wordAsc(word, M);
    if (o.maxAsc && asc * s > o.maxAsc) s = o.maxAsc / asc;
    // letras que bajan (g, f): se achica y se sube un poco para que no se salga
    const desc = M === C && /[gf]/.test(word) && o.maxAsc ? 1 : 0;
    if (desc) s *= asc > 150 ? 0.84 : 0.92;
    const sk = Math.tan((M.SLANT * Math.PI) / 180);
    // centro visual: la inclinación desplaza la parte alta hacia la derecha
    const cx = o.cx != null ? o.cx - (b.width * s) / 2 + 50 * s * sk : o.x;
    const by = o.baseline + (M === C ? (desc ? -34 * s : 0) : -6 * s);
    const g = el('g', { transform: `translate(${cx},${by}) scale(${s}) skewX(${M.SLANT})` }, parent);
    const path = el('path', {
      d: b.d, fill: 'none', stroke: o.color || C_INK, 'stroke-width': o.sw || 9,
      'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    }, g);
    const liftEls = [];
    if (o.lifts !== false) {
      b.lifts.forEach((lf) => {
        if (lf.type === 'dot') liftEls.push(el('circle', { cx: lf.x, cy: lf.y, r: (o.sw || 9) * 0.85, fill: o.color || C_INK }, g));
        else liftEls.push(el('line', { x1: lf.x1, y1: lf.y1, x2: lf.x2, y2: lf.y2, stroke: o.color || C_INK, 'stroke-width': o.sw || 9, 'stroke-linecap': 'round' }, g));
      });
    }
    return { g, path, b, liftEls, scale: s };
  }
  // ------------------------------------------------------------------ Dibujos de las palabras
  const PIC_SPELL = { s: 'ese', o: 'o', l: 'ele', a: 'a', t: 'te', i: 'i', m: 'eme', e: 'e' };
  function hasPic(word) { const l = lessonOf(word); return !!(l.pics && l.pics[word]); }
  function spell(word) { if (EN_WORDS.has(word)) return Array.from(word).map((c) => LETTER_NAME[c] || c).join('... ') + '... ¡' + word + '!'; return Array.from(word).map((c) => PIC_SPELL[c] || c).join('... ') + '... ¡' + word + '!'; }
  function wordPic(parent, word, x, y, sc) {
    const g = el('g', { transform: `translate(${x},${y}) scale(${sc || 1})` }, parent);
    const f = el('g', { cls: 'floaty' }, g);
    if (word === 'sol') {
      const rays = el('g', { cls: 'rays' }, f);
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 * Math.PI) / 180;
        el('path', { d: 'M -14 -100 L 0 -142 L 14 -100 Z', fill: '#ffb703', transform: `rotate(${i * 30})`, 'stroke-linejoin': 'round', stroke: '#ffb703', 'stroke-width': 8 }, rays);
      }
      el('circle', { r: 86, fill: '#ffd23f', stroke: '#f4a300', 'stroke-width': 7 }, f);
      el('path', { d: 'M-36 -16 Q -26 -30 -16 -16 M16 -16 Q 26 -30 36 -16', fill: 'none', stroke: '#8a4b00', 'stroke-width': 7, 'stroke-linecap': 'round' }, f);
      el('path', { d: 'M-30 18 Q 0 48 30 18', fill: 'none', stroke: '#8a4b00', 'stroke-width': 7, 'stroke-linecap': 'round' }, f);
      el('circle', { cx: -52, cy: 10, r: 12, fill: '#ff8a5b', opacity: 0.5 }, f);
      el('circle', { cx: 52, cy: 10, r: 12, fill: '#ff8a5b', opacity: 0.5 }, f);
    } else if (word === 'mesa') {
      el('ellipse', { cx: 0, cy: 120, rx: 150, ry: 16, fill: 'rgba(0,0,0,.12)' }, f);
      [-110, -60, 60, 110].forEach((lx) => el('rect', { x: lx - 11, y: -10, width: 22, height: 130, rx: 8, fill: '#a0612f', stroke: '#6e3f1c', 'stroke-width': 5 }, f));
      el('rect', { x: -150, y: -40, width: 300, height: 40, rx: 12, fill: '#c8844a', stroke: '#6e3f1c', 'stroke-width': 6 }, f);
      el('path', { d: 'M -140 -40 L -110 -70 L 110 -70 L 140 -40 Z', fill: '#e0a066', stroke: '#6e3f1c', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -30 -70 Q -30 -110 0 -110 Q 30 -110 30 -70 Z', fill: '#ff6b6b', stroke: '#b23a3a', 'stroke-width': 5 }, f);
      el('path', { d: 'M 50 -70 L 50 -120 M 60 -70 L 60 -110', stroke: '#3f9f6b', 'stroke-width': 7, 'stroke-linecap': 'round' }, f);
    } else if (word === 'mamá') {
      el('path', { d: 'M -100 140 Q -100 30 0 30 Q 100 30 100 140 Z', fill: '#e86a7a', stroke: '#a83a4a', 'stroke-width': 6 }, f);
      el('path', { d: 'M -95 -20 Q -110 -130 0 -135 Q 110 -130 95 -20 Q 100 40 60 50 L -60 50 Q -100 40 -95 -20 Z', fill: '#5a3a22' }, f);
      el('circle', { cx: 0, cy: -40, r: 68, fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 5 }, f);
      el('path', { d: 'M -68 -50 Q -40 -120 30 -100 Q 60 -90 68 -50 Q 20 -80 -68 -50 Z', fill: '#5a3a22' }, f);
      el('circle', { cx: -24, cy: -40, r: 7, fill: '#3a2a20' }, f); el('circle', { cx: 24, cy: -40, r: 7, fill: '#3a2a20' }, f);
      el('path', { d: 'M -22 -8 Q 0 14 22 -8', fill: 'none', stroke: '#b23a3a', 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
      el('circle', { cx: -42, cy: -18, r: 10, fill: '#ff8a8a', opacity: 0.5 }, f); el('circle', { cx: 42, cy: -18, r: 10, fill: '#ff8a8a', opacity: 0.5 }, f);
      el('path', { d: 'M 0 80 C -20 60 -40 80 0 110 C 40 80 20 60 0 80 Z', fill: '#fff', opacity: 0.9 }, f);
    } else if (word === 'misa') {
      el('rect', { x: -110, y: -20, width: 220, height: 150, fill: '#fbe9c8', stroke: '#9a7a4a', 'stroke-width': 6 }, f);
      el('path', { d: 'M -125 -15 L 0 -85 L 125 -15 Z', fill: '#d2553a', stroke: '#8a3020', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('rect', { x: -32, y: -150, width: 64, height: 80, fill: '#fbe9c8', stroke: '#9a7a4a', 'stroke-width': 6 }, f);
      el('path', { d: 'M -40 -150 L 0 -175 L 40 -150 Z', fill: '#d2553a', stroke: '#8a3020', 'stroke-width': 5 }, f);
      el('path', { d: 'M 0 -215 L 0 -172 M -14 -200 L 14 -200', stroke: '#c9a227', 'stroke-width': 7, 'stroke-linecap': 'round' }, f);
      el('circle', { cx: 0, cy: -112, r: 14, fill: '#ffd23f', stroke: '#c9a227', 'stroke-width': 4 }, f);
      el('path', { d: 'M -28 130 L -28 60 Q 0 30 28 60 L 28 130 Z', fill: '#8a5a32', stroke: '#5a3a1c', 'stroke-width': 5 }, f);
      [-75, 75].forEach((wx) => el('path', { d: `M ${wx - 18} 50 L ${wx - 18} 20 Q ${wx} 0 ${wx + 18} 20 L ${wx + 18} 50 Z`, fill: '#8fd3ff', stroke: '#9a7a4a', 'stroke-width': 4 }, f));
    } else if (word === 'hat') {
      el('ellipse', { cx: 0, cy: 50, rx: 160, ry: 40, fill: '#3d6bd8', stroke: '#22408a', 'stroke-width': 6 }, f);
      el('path', { d: 'M -85 48 L -75 -70 Q 0 -110 75 -70 L 85 48 Q 0 70 -85 48 Z', fill: '#4f7fe6', stroke: '#22408a', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -82 10 Q 0 32 82 10 L 84 34 Q 0 56 -84 34 Z', fill: '#ffd23f', stroke: '#c9a227', 'stroke-width': 4 }, f);
      el('circle', { cx: 50, cy: 22, r: 14, fill: '#e63946' }, f);
    } else if (word === 'bag') {
      el('path', { d: 'M -60 -40 Q -60 -120 0 -120 Q 60 -120 60 -40', fill: 'none', stroke: '#8a3a1c', 'stroke-width': 16, 'stroke-linecap': 'round' }, f);
      el('path', { d: 'M -120 -40 L 120 -40 L 135 120 Q 0 140 -135 120 Z', fill: '#f28c38', stroke: '#a8521c', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -120 -40 L 120 -40 L 115 20 Q 0 40 -115 20 Z', fill: '#e0702a', stroke: '#a8521c', 'stroke-width': 5 }, f);
      el('rect', { x: -18, y: 14, width: 36, height: 30, rx: 6, fill: '#ffd23f', stroke: '#c9a227', 'stroke-width': 4 }, f);
    } else if (word === 'bed') {
      el('rect', { x: -160, y: -90, width: 26, height: 210, rx: 10, fill: '#a0612f', stroke: '#6e3f1c', 'stroke-width': 5 }, f);
      el('rect', { x: 134, y: -10, width: 26, height: 130, rx: 10, fill: '#a0612f', stroke: '#6e3f1c', 'stroke-width': 5 }, f);
      el('rect', { x: -140, y: 20, width: 280, height: 60, rx: 14, fill: '#c8844a', stroke: '#6e3f1c', 'stroke-width': 5 }, f);
      el('rect', { x: -138, y: -20, width: 276, height: 50, rx: 18, fill: '#fff', stroke: '#c9c0b0', 'stroke-width': 4 }, f);
      el('path', { d: 'M -60 -20 L 138 -20 L 138 40 L -60 40 Z', fill: '#9c6ade', stroke: '#5e3a9a', 'stroke-width': 5 }, f);
      el('ellipse', { cx: -100, cy: -36, rx: 36, ry: 22, fill: '#fff', stroke: '#c9c0b0', 'stroke-width': 4 }, f);
      el('text', { x: 40, y: -60, 'font-size': 44, 'font-weight': 900, fill: '#5e3a9a', text: 'z z' }, f);
    } else if (word === 'hot') {
      const st = el('g', { cls: 'rays' }, f);
      [-40, 0, 40].forEach((sx) => el('path', { d: `M ${sx} -50 Q ${sx - 20} -80 ${sx} -110 Q ${sx + 20} -140 ${sx} -170`, fill: 'none', stroke: '#c7ccd2', 'stroke-width': 10, 'stroke-linecap': 'round' }, f));
      el('path', { d: 'M 90 -10 Q 150 -10 150 40 Q 150 90 85 85', fill: 'none', stroke: '#c0392b', 'stroke-width': 16 }, f);
      el('path', { d: 'M -100 -35 L 100 -35 L 85 110 Q 0 130 -85 110 Z', fill: '#e63946', stroke: '#9a2530', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('ellipse', { cx: 0, cy: -35, rx: 100, ry: 16, fill: '#6b3a1c', stroke: '#9a2530', 'stroke-width': 6 }, f);
      el('path', { d: 'M -20 60 Q -30 30 -5 10 Q -5 35 10 30 Q 25 50 15 70 Q 0 85 -20 60 Z', fill: '#ffd23f', stroke: '#f4a300', 'stroke-width': 4 }, f);
    } else if (word === 'red') {
      el('path', { d: 'M -150 90 Q -170 40 -120 30 Q -90 -10 -40 20 Q 0 -20 40 20 Q 90 -20 120 30 Q 170 40 150 90 Q 120 140 0 130 Q -120 140 -150 90 Z', fill: '#ff8a8a', opacity: 0.45 }, f);
      el('path', { d: 'M 0 -70 C -40 -110 -120 -90 -115 -10 C -110 70 -60 120 -20 110 Q 0 100 20 110 C 60 120 110 70 115 -10 C 120 -90 40 -110 0 -70 Z', fill: '#e63946', stroke: '#9a1f2a', 'stroke-width': 7 }, f);
      el('path', { d: 'M 0 -70 Q 4 -110 18 -130', fill: 'none', stroke: '#6e3f1c', 'stroke-width': 9, 'stroke-linecap': 'round' }, f);
      el('path', { d: 'M 14 -112 Q 60 -140 80 -100 Q 40 -86 14 -112 Z', fill: '#3f9f6b', stroke: '#2a6e48', 'stroke-width': 5 }, f);
      el('ellipse', { cx: -60, cy: -30, rx: 16, ry: 30, fill: '#fff', opacity: 0.45, transform: 'rotate(20 -60 -30)' }, f);
    } else if (word === 'arm') {
      // brazo flexionado (músculo)
      el('path', { d: 'M -150 110 L -150 40 Q -150 10 -110 10 L -10 10 Q 30 10 40 -20 L 70 -110 Q 80 -140 110 -130 Q 140 -120 130 -90 L 105 10 Q 90 90 10 100 L -110 110 Z', fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -90 10 Q -50 -60 10 10', fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M 82 -128 Q 76 -160 98 -170 Q 128 -176 140 -150 Q 146 -128 128 -112', fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('rect', { x: -170, y: 30, width: 34, height: 90, rx: 10, fill: '#3d8bd8', stroke: '#22408a', 'stroke-width': 5 }, f);
      el('path', { d: 'M -60 -40 L -50 -70 M -30 -50 L -20 -76 M -84 -30 L -86 -58', stroke: '#ffd23f', 'stroke-width': 7, 'stroke-linecap': 'round' }, f);
    } else if (word === 'leg') {
      el('path', { d: 'M -40 -160 L 40 -160 L 38 -20 Q 40 20 34 60 L 30 80 L -30 80 L -34 40 Q -44 -20 -40 -160 Z', fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('rect', { x: -48, y: -175, width: 96, height: 70, rx: 14, fill: '#3d8bd8', stroke: '#22408a', 'stroke-width': 6 }, f);
      el('path', { d: 'M -14 -20 Q 0 -10 14 -20', fill: 'none', stroke: '#c98b5e', 'stroke-width': 5, 'stroke-linecap': 'round' }, f);
      el('path', { d: 'M -40 70 L 36 70 L 40 100 L 120 108 Q 150 112 150 134 L 150 146 L -44 146 Z', fill: '#e63946', stroke: '#9a1f2a', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -44 130 L 150 130', stroke: '#fff', 'stroke-width': 8 }, f);
      el('path', { d: 'M 10 84 L 30 94 M 0 96 L 24 106', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round' }, f);
    } else if (word === 'hand') {
      el('path', { d: 'M -70 140 L -70 60 Q -100 20 -120 -20 Q -132 -46 -112 -54 Q -94 -60 -80 -36 L -60 -6 L -64 -110 Q -64 -132 -44 -132 Q -26 -132 -26 -110 L -22 -30 L -20 -150 Q -20 -172 0 -172 Q 20 -172 20 -150 L 20 -30 L 26 -130 Q 28 -150 46 -150 Q 64 -150 64 -128 L 60 -24 L 70 -96 Q 74 -116 90 -114 Q 106 -112 104 -92 L 96 20 Q 90 80 60 100 L 60 140 Z', fill: '#f6c9a0', stroke: '#c98b5e', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('rect', { x: -80, y: 120, width: 150, height: 34, rx: 10, fill: '#9c6ade', stroke: '#5e3a9a', 'stroke-width': 5 }, f);
      el('path', { d: 'M -30 40 Q 0 60 40 40', fill: 'none', stroke: '#c98b5e', 'stroke-width': 5, 'stroke-linecap': 'round' }, f);
    } else if (word === 'gift') {
      el('rect', { x: -120, y: -40, width: 240, height: 170, rx: 14, fill: '#e63946', stroke: '#9a1f2a', 'stroke-width': 7 }, f);
      el('rect', { x: -135, y: -90, width: 270, height: 60, rx: 12, fill: '#f0525e', stroke: '#9a1f2a', 'stroke-width': 7 }, f);
      el('rect', { x: -20, y: -90, width: 40, height: 220, fill: '#ffd23f', stroke: '#c9971c', 'stroke-width': 4 }, f);
      el('path', { d: 'M 0 -90 C -60 -170 -110 -100 0 -90 C 110 -100 60 -170 0 -90 Z', fill: '#ffd23f', stroke: '#c9971c', 'stroke-width': 6 }, f);
      el('circle', { cx: 0, cy: -92, r: 14, fill: '#ffc107', stroke: '#c9971c', 'stroke-width': 4 }, f);
    } else if (word === 'gold') {
      const sh = el('g', { cls: 'rays' }, f);
      for (let i = 0; i < 8; i++) el('rect', { x: -5, y: -175, width: 10, height: 34, rx: 5, fill: '#ffe680', transform: `rotate(${i * 45})` }, sh);
      el('path', { d: 'M -120 60 L -80 -20 L 80 -20 L 120 60 Z', fill: '#ffc93c', stroke: '#b8860b', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -80 -20 L 80 -20 L 60 -40 L -60 -40 Z', fill: '#ffe07a', stroke: '#b8860b', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      [[-70, 100], [0, 110], [70, 100], [-35, 80], [35, 80]].forEach(([cx, cy]) => { el('ellipse', { cx, cy, rx: 34, ry: 14, fill: '#ffd23f', stroke: '#b8860b', 'stroke-width': 5 }, f); });
      el('path', { d: 'M -60 30 L -40 0', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.7 }, f);
    } else if (word === 'star') {
      const sh = el('g', { cls: 'rays' }, f);
      for (let i = 0; i < 10; i++) el('rect', { x: -5, y: -185, width: 10, height: 30, rx: 5, fill: '#ffe680', transform: `rotate(${i * 36 + 18})` }, sh);
      const s = star(f, 0, 0, 150, '#ffd23f'); s.setAttribute('stroke', '#e0a800'); s.setAttribute('stroke-width', 8);
      el('circle', { cx: -26, cy: -6, r: 9, fill: '#5a3a1c' }, f); el('circle', { cx: 26, cy: -6, r: 9, fill: '#5a3a1c' }, f);
      el('path', { d: 'M -20 20 Q 0 38 20 20', fill: 'none', stroke: '#5a3a1c', 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
    } else if (word === 'song') {
      el('path', { d: 'M -60 80 L -60 -100 L 90 -130 L 90 50', fill: 'none', stroke: '#6a3fc0', 'stroke-width': 16, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -60 -100 L 90 -130 L 90 -90 L -60 -60 Z', fill: '#6a3fc0' }, f);
      el('ellipse', { cx: -90, cy: 85, rx: 40, ry: 30, fill: '#9c6ade', stroke: '#6a3fc0', 'stroke-width': 6, transform: 'rotate(-20 -90 85)' }, f);
      el('ellipse', { cx: 60, cy: 55, rx: 40, ry: 30, fill: '#9c6ade', stroke: '#6a3fc0', 'stroke-width': 6, transform: 'rotate(-20 60 55)' }, f);
      [[-150, -40], [140, -40], [150, 100]].forEach(([x, y]) => el('path', { d: `M ${x} ${y - 20} Q ${x + 20} ${y} ${x} ${y + 20}`, fill: 'none', stroke: '#ffb703', 'stroke-width': 7, 'stroke-linecap': 'round' }, f));
    } else if (word === 'milk') {
      el('path', { d: 'M -80 -140 L 80 -140 L 66 120 Q 0 134 -66 120 Z', fill: '#eef6fb', stroke: '#9fb4c8', 'stroke-width': 7, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -76 -100 L 76 -100 L 66 120 Q 0 134 -66 120 Z', fill: '#ffffff' }, f);
      el('path', { d: 'M -76 -100 Q -40 -84 0 -100 Q 40 -116 76 -100', fill: 'none', stroke: '#dfe9f1', 'stroke-width': 6 }, f);
      el('path', { d: 'M -50 -60 L -54 90', stroke: '#e3eef6', 'stroke-width': 12, 'stroke-linecap': 'round' }, f);
      el('circle', { cx: 120, cy: 100, r: 44, fill: '#d9a066', stroke: '#9a6a36', 'stroke-width': 5 }, f);
      [[-14, -10], [10, 6], [-4, 22], [18, -18]].forEach(([dx, dy]) => el('circle', { cx: 120 + dx, cy: 100 + dy, r: 6, fill: '#5a3a1c' }, f));
    } else if (word === 'lata') {
      el('path', { d: 'M -20 -150 L -10 -150 L 6 -118', fill: 'none', stroke: '#ff6fa5', 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
      el('ellipse', { cx: 0, cy: 100, rx: 62, ry: 14, fill: '#9aa6b1' }, f);
      el('rect', { x: -62, y: -100, width: 124, height: 200, rx: 14, fill: '#e63946' }, f);
      el('path', { d: 'M -62 -10 C -30 -40 30 20 62 -10 L 62 40 C 30 70 -30 10 -62 40 Z', fill: '#fff' }, f);
      el('circle', { cx: 0, cy: 16, r: 22, fill: '#ff9f1c' }, f);
      el('path', { d: 'M 0 -6 q 8 -12 18 -10', fill: 'none', stroke: '#3f9f6b', 'stroke-width': 5, 'stroke-linecap': 'round' }, f);
      el('rect', { x: -44, y: -86, width: 14, height: 160, rx: 7, fill: 'rgba(255,255,255,.25)' }, f);
      el('ellipse', { cx: 0, cy: -100, rx: 62, ry: 16, fill: '#d5dce2', stroke: '#aab4bd', 'stroke-width': 4 }, f);
      el('ellipse', { cx: 10, cy: -102, rx: 18, ry: 6, fill: '#aab4bd' }, f);
    } else if (word === 'lima') {
      el('path', { d: 'M -20 -60 C -10 -110 40 -120 60 -100 C 40 -70 10 -60 -20 -60 Z', fill: '#3f9f3f' }, f);
      el('ellipse', { cx: -30, cy: 10, rx: 82, ry: 68, fill: '#7cc142', stroke: '#4f9a2a', 'stroke-width': 6 }, f);
      el('ellipse', { cx: -58, cy: -16, rx: 22, ry: 12, fill: 'rgba(255,255,255,.4)', transform: 'rotate(-30 -58 -16)' }, f);
      el('circle', { cx: 70, cy: 50, r: 56, fill: '#d9f2a5', stroke: '#4f9a2a', 'stroke-width': 9 }, f);
      for (let i = 0; i < 8; i++) el('line', { x1: 70, y1: 50, x2: 70 + Math.cos(i * Math.PI / 4) * 44, y2: 50 + Math.sin(i * Math.PI / 4) * 44, stroke: '#f6fbe6', 'stroke-width': 5, 'stroke-linecap': 'round' }, f);
      el('circle', { cx: 70, cy: 50, r: 7, fill: '#f6fbe6' }, f);
    } else if (word === 'moto') {
      [-88, 88].forEach((wx) => {
        const w = el('g', { transform: `translate(${wx},56)` }, f);
        el('circle', { r: 46, fill: '#2b2b2b' }, w);
        const sp = el('g', { cls: 'wheel' }, w);
        el('circle', { r: 26, fill: '#c9ced3' }, sp);
        el('rect', { x: -4, y: -26, width: 8, height: 52, fill: '#7d868f' }, sp);
        el('rect', { x: -26, y: -4, width: 52, height: 8, fill: '#7d868f' }, sp);
      });
      el('path', { d: 'M 88 56 L 52 -46 L 74 -76', fill: 'none', stroke: '#555', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -110 10 C -100 -20 -60 -26 -30 -22 L 40 -22 C 62 -22 74 0 76 20 L -40 30 C -70 30 -100 26 -110 10 Z', fill: '#e63946' }, f);
      el('path', { d: 'M -40 30 L -88 56 M 20 26 L -10 56 L -88 56', fill: 'none', stroke: '#555', 'stroke-width': 9, 'stroke-linecap': 'round' }, f);
      el('rect', { x: -78, y: -44, width: 76, height: 22, rx: 11, fill: '#3b2a1a' }, f);
      el('rect', { x: -10, y: -40, width: 50, height: 22, rx: 10, fill: '#ff6b6b' }, f);
      el('circle', { cx: 80, cy: -28, r: 15, fill: '#ffd23f', stroke: '#aa8a00', 'stroke-width': 4 }, f);
      el('rect', { x: 62, y: -86, width: 30, height: 12, rx: 6, fill: '#3b2a1a' }, f);
      el('path', { d: 'M -140 -10 q -14 6 -26 0 M -146 18 q -14 6 -26 0', fill: 'none', stroke: '#b9a27e', 'stroke-width': 6, 'stroke-linecap': 'round' }, f);
    } else if (word === 'toma') {
      el('path', { d: 'M 18 -150 L 30 -150 L 30 -40', fill: 'none', stroke: '#3d8bd8', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -60 -110 L 60 -110 L 48 100 L -48 100 Z', fill: 'rgba(205,232,250,.75)', stroke: '#8fb8d6', 'stroke-width': 6, 'stroke-linejoin': 'round' }, f);
      el('path', { d: 'M -56 -60 L 56 -60 L 48 96 L -48 96 Z', fill: '#ff9f1c' }, f);
      el('ellipse', { cx: 0, cy: -60, rx: 56, ry: 8, fill: '#ffb84d' }, f);
      // mano que ofrece el vaso
      const SK = '#f1c19b', SKD = '#d99a6c';
      el('path', { d: 'M -200 60 C -170 40 -120 40 -90 50 L -60 50 L -60 110 L -110 110 C -150 110 -180 100 -200 90 Z', fill: SK, stroke: SKD, 'stroke-width': 4 }, f);
      [0, 1, 2, 3].forEach((i) => el('rect', { x: -66, y: 4 + i * 26, width: 92, height: 26, rx: 13, fill: SK, stroke: SKD, 'stroke-width': 4 }, f));
      el('rect', { x: -70, y: -40, width: 26, height: 64, rx: 13, fill: SK, stroke: SKD, 'stroke-width': 4 }, f);
    }
    return g;
  }
  function revealPic(parent, word, x, y, sc) {
    const g = wordPic(parent, word, x, y + 60, (sc || 1) * 0.3);
    tween(650, (k) => {
      const e = 1 - Math.pow(1 - k, 3);
      g.setAttribute('transform', `translate(${x},${y + 60 * (1 - e)}) scale(${(sc || 1) * (0.3 + 0.7 * e + Math.sin(k * Math.PI) * 0.12)})`);
    });
    return g;
  }
  function drawOn(pathEl, dur, done) {
    const len = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = len;
    pathEl.style.strokeDashoffset = len;
    tween(dur, (k) => (pathEl.style.strokeDashoffset = len * (1 - k)), done);
  }

  // ------------------------------------------------------------------ Elementos comunes de pantalla
  let inactivity = null;
  function armIdle(ms, fn) {
    if (inactivity) clearTimeout(inactivity);
    inactivity = setTimeout(() => { inactivity = null; fn(); }, ms);
    timers.push(inactivity);
  }
  function stopIdle() { if (inactivity) { clearTimeout(inactivity); inactivity = null; } }

  function starText(t) {
    if (LES.star === 'main') return t;
    const n = PUP_NAME[LES.star];
    return t.replace(/Tu perrito/g, n).replace(/tu perrito/g, n);
  }
  function instruction(text) {
    text = starText(text);
    const g = el('g', { cls: 'fade-in' }, L.scene);
    const w = Math.min(1180, text.length * 22 + 120);
    el('rect', { x: 800 - w / 2, y: 34, width: w, height: 84, rx: 42, fill: 'rgba(255,255,255,.88)' }, g);
    el('text', { x: 800, y: 89, 'text-anchor': 'middle', 'font-size': 38, 'font-weight': 800, fill: C_INK, text }, g);
    return g;
  }

  function stationDots(current) {
    const g = el('g', { transform: 'translate(1330,76)' }, L.scene);
    const names = ['Encuentra', 'Arma', 'Lee', 'Escribe'];
    names.forEach((n, i) => {
      const x = i * 72;
      const done = i < current, now = i === current;
      const pg = el('g', { transform: `translate(${x},0)` }, g);
      el('circle', { cx: 0, cy: 0, r: 28, fill: now ? '#fff' : done ? '#fff6d6' : 'rgba(255,255,255,.55)', stroke: now ? C_ORANGE : 'none', 'stroke-width': 4 }, pg);
      const pw = el('g', { transform: 'scale(.95)' }, pg);
      pawShape(pw, done ? C_GOLD : now ? C_ORANGE : '#b9b3a6', 0.95);
    });
    return g;
  }

  // Botones fijos inferiores: Repetir · Ayúdame · Parque  (y candado de papá)
  function bottomBar(o) {
    const g = el('g', {}, L.scene);
    if (o.repeat) button(g, { x: 120, y: 820, w: 150, h: 110, fill: C_BLUE, icon: 'speaker', onTap: o.repeat });
    if (o.help) button(g, { x: 290, y: 820, w: 150, h: 110, fill: '#fff', stroke: '#e3d6bf', icon: 'help', iconColor: C_ORANGE, onTap: o.help });
    if (o.park !== false) button(g, { x: o.repeat ? 440 : 120, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.85)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('map') });
    return g;
  }

  function parentLock() {
    clear(L.chrome);
    const g = el('g', { transform: 'translate(1546,856)' }, L.chrome);
    el('circle', { r: 34, fill: 'rgba(255,255,255,.55)' }, g);
    const ring = el('circle', { r: 30, fill: 'none', stroke: C_ORANGE, 'stroke-width': 5, 'stroke-dasharray': 188.5, 'stroke-dashoffset': 188.5, transform: 'rotate(-90)' }, g);
    el('rect', { x: -11, y: -4, width: 22, height: 17, rx: 3, fill: '#8a7d6b' }, g);
    el('path', { d: 'M-7 -4 v-5 a7 7 0 0 1 14 0 v5', fill: 'none', stroke: '#8a7d6b', 'stroke-width': 3.5 }, g);
    let holdT = null, start = 0, frame = null;
    const cancel = () => { if (holdT) clearTimeout(holdT); holdT = null; cancelAnimationFrame(frame); ring.setAttribute('stroke-dashoffset', 188.5); };
    g.style.cursor = 'pointer';
    g.addEventListener('pointerdown', (e) => {
      e.stopPropagation(); start = performance.now();
      const f = () => { const k = Math.min(1, (performance.now() - start) / 2500); ring.setAttribute('stroke-dashoffset', 188.5 * (1 - k)); if (k < 1) frame = requestAnimationFrame(f); };
      frame = requestAnimationFrame(f);
      holdT = setTimeout(() => { cancel(); openGate(); }, 2500);
    });
    g.addEventListener('pointerup', cancel);
    g.addEventListener('pointerleave', cancel);
    g.addEventListener('pointercancel', cancel);
  }

  function fxHearts(x, y, n) {
    for (let i = 0; i < (n || 5); i++) {
      const hg = el('g', { transform: `translate(${x + (Math.random() * 160 - 80)},${y + Math.random() * 30})` }, L.fx);
      const h = el('path', { cls: 'heart', d: 'M0 -6 C -6 -18 -26 -14 -24 2 C -22 14 -6 22 0 30 C 6 22 22 14 24 2 C 26 -14 6 -18 0 -6Z', fill: [C_PINK, C_ORANGE, C_PURPLE, C_GOLD][i % 4] }, hg);
      h.style.animationDelay = i * 0.12 + 's';
      setTimeout(() => hg.remove(), 2400);
    }
  }
  function fxConfetti(x, y, n) {
    const cols = [C_PINK, C_ORANGE, C_PURPLE, C_GOLD, C_GREEN, C_BLUE];
    for (let i = 0; i < (n || 26); i++) {
      const r = el('rect', { cls: 'confetti', x: x - 6, y: y - 6, width: 12, height: 18, rx: 3, fill: cols[i % cols.length] }, L.fx);
      const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 220;
      r.style.setProperty('--dx', Math.cos(a) * d + 'px');
      r.style.setProperty('--dy', Math.sin(a) * d + 160 + 'px');
      r.style.transformBox = 'fill-box'; r.style.transformOrigin = 'center';
      setTimeout(() => r.remove(), 1800);
    }
  }
  function fxStars(x, y) {
    SFX.sparkle();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = el('circle', { cx: x, cy: y, r: 9, fill: C_GOLD }, L.fx);
      tween(600, (k) => { st.setAttribute('cx', x + Math.cos(a) * 120 * k); st.setAttribute('cy', y + Math.sin(a) * 120 * k); st.setAttribute('opacity', 1 - k); }, () => st.remove());
    }
  }

  // ------------------------------------------------------------------ Navegación
  let current = null;
  function go(name, arg) {
    clearTimers(); stopIdle(); hush();
    clear(L.scene); clear(L.fx);
    lockUntil = performance.now() + 600;
    current = name;
    save();
    SCREENS[name](arg);
    parentLock();
  }

  // ================================================================== PANTALLAS
  const SCREENS = {};

  // ---------------------------------------------------------------- Inicio
  SCREENS.home = function () {
    bgPark();
    el('text', { x: 800, y: 150, 'text-anchor': 'middle', 'font-size': 92, 'font-weight': 900, fill: C_INK, text: 'MilaPerritos', 'letter-spacing': '-1' }, L.scene);
    el('text', { x: 800, y: 210, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 700, fill: '#6b5440', text: LES.title + ' · ' + (LES.lang === 'en' && !LES.cursive ? 'letra de imprenta' : 'letra cursiva') }, L.scene);
    el('ellipse', { cx: 800, cy: 640, rx: 230, ry: 50, fill: '#8b5fd0' }, L.scene);
    el('ellipse', { cx: 800, cy: 628, rx: 200, ry: 36, fill: '#b48cf0' }, L.scene);
    const pup = puppy(L.scene, 800, 640, 1.05);
    pup.sleep(true);
    const z = el('g', { transform: 'translate(900,360)' }, L.scene);
    const zt = el('text', { cls: 'zz', x: 0, y: 0, 'font-size': 48, 'font-weight': 900, fill: '#6f86a6', text: 'z z z' }, z);
    let started = false;
    const btn = button(L.scene, {
      x: 800, y: 800, w: 680, h: 120, label: '¡Vamos a jugar, Milana!', fs: 48,
      onTap: () => {
        if (started) return; started = true;
        ac(); zt.remove(); preloadClips();
        pup.sleep(false); pup.ears(); pup.happy();
        say('¡Hola, Milana! ¡Vamos a jugar!');
        later(2000, () => go('map'));
      },
    });
    btn.querySelector('.press').classList.add('pulse');
  };

  // ---------------------------------------------------------------- Mapa del parque
  const NODE_POS = [{ x: 250, y: 690 }, { x: 610, y: 520 }, { x: 980, y: 640 }, { x: 1290, y: 440 }, { x: 1450, y: 250 }];
  const NODE_POS6 = [{ x: 320, y: 690 }, { x: 570, y: 500 }, { x: 830, y: 660 }, { x: 1070, y: 480 }, { x: 1290, y: 640 }, { x: 1460, y: 300 }];
  const NODE_POSX = [{ x: 220, y: 700 }, { x: 450, y: 520 }, { x: 690, y: 690 }, { x: 920, y: 510 }, { x: 1095, y: 690 }, { x: 1200, y: 360 }];
  function nodesFor(l) {
    const keys = l.warmup ? ['warmup', ...l.words, 'party'] : [...l.words, 'party'];
    const pos = l.id === 'l5' ? NODE_POSX : keys.length > 5 ? NODE_POS6 : NODE_POS;
    return keys.map((k, i) => ({ key: k, x: pos[i].x, y: pos[i].y }));
  }
  function mapPath(nodes) {
    if (nodes.length <= 5) return 'M 140 760 C 300 760 380 560 610 520 S 820 700 980 640 S 1180 430 1290 440 S 1420 300 1450 250';
    const P = [{ x: 90, y: 790 }, ...nodes];
    let d = `M ${P[0].x} ${P[0].y}`;
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
    }
    return d;
  }
  function nodeDone(k) { return k === 'warmup' ? S.warmup : k === 'party' ? (isXmas() ? !!S.xmasDone : S.friends.includes(LES.friend)) : S.progress[k].done; }
  function nextNode() {
    if (LES.warmup && !S.warmup) return 'warmup';
    for (const w of WORDS) if (!S.progress[w].done) return w;
    return 'party';
  }
  SCREENS.map = function () {
    if (isXmas()) bgPark({ ground: 330, sky: '#cfe3f5', grass: '#eef4f8', grass2: '#e0eaf2', noSun: true }); else bgPark({ ground: 330, noSun: false });
    if (isXmas()) snow(L.scene, 36);
    // camino
    const d = mapPath(nodesFor(LES));
    el('path', { d, fill: 'none', stroke: '#efe0b4', 'stroke-width': 70, 'stroke-linecap': 'round' }, L.scene);
    el('path', { d, fill: 'none', stroke: '#f7ecca', 'stroke-width': 46, 'stroke-linecap': 'round', 'stroke-dasharray': '2 38' }, L.scene);
    const nxt = nextNode();
    const allDone = WORDS.every((w) => S.progress[w].done);
    const NODES = nodesFor(LES);
    // selector de misiones
    LESSONS.forEach((l, i) => {
      const on = l.id === LES.id, fin = lessonDone(l) && (l.id === 'l5' ? !!S.xmasDone : S.friends.includes(l.friend));
      const bx = 96 + i * 172, by = 200;
      const b = el('g', { transform: `translate(${bx},${by})` }, L.scene);
      const bi = el('g', { cls: 'press' }, b);
      el('rect', { x: -82, y: -40, width: 164, height: 80, rx: 40, fill: on ? C_ORANGE : 'rgba(255,255,255,.9)', stroke: on ? 'none' : '#e1d6c0', 'stroke-width': 3 }, bi);
      el('text', { x: fin ? -12 : 0, y: -4, 'text-anchor': 'middle', 'font-size': 25, 'font-weight': 900, fill: on ? '#fff' : C_INK, text: l.name }, bi);
      el('text', { x: fin ? -12 : 0, y: 24, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: on ? '#fff' : '#7a6a55', text: l.badge || (l.lang === 'en' ? 'Inglés' : 'Español') }, bi);
      if (fin) star(bi, 62, 0, 15, C_GOLD);
      onTap(b, () => { if (!on) { setLesson(l.id); go('map'); } });
    });
    {
      const sp = el('g', { transform: 'translate(1000,200)' }, L.scene);
      const si = el('g', { cls: S.specials && Object.keys(S.specials).length > 1 ? '' : 'pulse' }, sp);
      el('rect', { x: -130, y: -44, width: 260, height: 88, rx: 44, fill: '#fff4c9', stroke: C_GOLD, 'stroke-width': 6 }, si);
      canShape(si, -88, 34, 0.36, { color: C_GOLD });
      el('text', { x: 22, y: -6, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 900, fill: '#7a5a20', text: 'Juegos de' }, si);
      el('text', { x: 22, y: 24, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 900, fill: C_INK, text: 'palabras' }, si);
      onTap(sp, () => go('juegos'));
    }
    NODES.forEach((n, i) => {
      if (n.key === 'party' && !allDone) {
        const g = el('g', { transform: `translate(${n.x},${n.y})`, opacity: 0.5 }, L.scene);
        el('circle', { r: 56, fill: 'rgba(255,255,255,.6)', stroke: '#d9cdb2', 'stroke-width': 3, 'stroke-dasharray': '8 8' }, g);
        star(g, 0, 0, 26, '#cfc4ad');
        return;
      }
      const g = el('g', { transform: `translate(${n.x},${n.y})` }, L.scene);
      const inner = el('g', { cls: n.key === nxt ? 'pulse' : '' }, g);
      const done = nodeDone(n.key);
      el('circle', { r: 82, fill: '#fff', stroke: done ? C_GOLD : n.key === nxt ? C_ORANGE : '#e1d6c0', 'stroke-width': 7 }, inner);
      if (n.key === 'party') {
        star(inner, 0, -4, 40, C_GOLD);
        el('text', { y: 120, 'text-anchor': 'middle', 'font-size': 30, 'font-weight': 900, fill: C_INK, text: '¡Fiesta!' }, g);
      } else if (n.key === 'warmup') {
        cursiveWord(inner, 'm', { cx: 0, baseline: 30, scale: 0.55, sw: 12, color: done ? C_GOLD : C_INK, tail: false });
      } else {
        const pw = el('g', { transform: 'scale(2.3)' }, inner);
        pawShape(pw, done ? C_GOLD : n.key === nxt ? C_ORANGE : '#c9bfae');
        if (done) el('text', { y: 120, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#7a5a20', text: TRICKS[WORDS.indexOf(n.key)].name }, g);
      }
      onTap(g, () => {
        if (n.key === 'warmup') go('warmup');
        else if (n.key === 'party') go(isXmas() ? 'xmasParty' : 'party');
        else go('mission', { word: n.key, station: 0 });
      });
    });
    const at = NODES.find((n) => n.key === nxt) || NODES[0];
    const pup = puppy(L.scene, at.x + (at.x > 1350 || (isXmas() && at.key === 'party') ? -150 : 150), at.y + 70, 0.55);
    pup.hop();
    let xmasBusy = false;
    if (isXmas()) {
      const doneW = WORDS.filter((w) => S.progress[w].done);
      S.tree = S.tree || [];
      const fresh = doneW.filter((w) => !S.tree.includes(w));
      const T = xmasTree(L.scene, 1465, 790, 0.92, new Set(doneW.filter((w) => S.tree.includes(w))));
      const needArrive = !S.friends.includes('sherf');
      if (needArrive || fresh.length) xmasBusy = true;
      const decorate = (i) => {
        if (i >= fresh.length) { if (fresh.length && WORDS.every((w) => S.progress[w].done) && !S.xmasDone) later(300, () => say(XMAS.ready)); else if (needArrive) later(300, () => say(lessonIntro(LES))); return; }
        const w = fresh[i], gD = T.D[w];
        S.tree.push(w); save();
        if (w === 'star') { /* quita la silueta */ T.g.querySelectorAll('path[stroke-dasharray]').forEach((n) => n.remove()); }
        tween(700, (k) => gD.setAttribute('opacity', k));
        fxStars(1440, w === 'star' ? 410 : 650); SFX.sparkle(); pup.happy();
        if (w === 'song') jingle(0.3);
        say(XMAS_SAY[w], { onend: () => later(500, () => decorate(i + 1)) });
      };
      if (needArrive) { S.friends.push('sherf'); save(); pup.root && pup.root.setAttribute('opacity', 0); const pr = pup.root || null; later(700, () => sherfArrive(() => { if (pr) tween(400, (k) => pr.setAttribute('opacity', k)); decorate(0); })); }
      else if (fresh.length) later(900, () => decorate(0));
    }
    bottomBar({ park: false });
    button(L.scene, { x: 120, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.9)', icon: 'house', iconColor: C_ORANGE, onTap: () => go('casita') });
    const nW = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco'][WORDS.length];
    instruction(nxt === 'party' ? '¡Lo lograste! Toca la estrella para la fiesta' : 'Toca la huellita que brilla');
    if (xmasBusy) {} else if (!(S.specials && Object.keys(S.specials).length > 1)) later(500, () => say(LT.special)); else later(500, () => say(nxt === 'party' ? `¡Terminaste las ${nW} palabras! Toca la estrella para la fiesta.` : (nxt === WORDS[0] && S.progress[nxt].find == null) ? lessonIntro(LES) : nxt === 'warmup' ? 'Primero vamos a calentar con la letra m. Toca la huellita que brilla.' : 'Toca la huellita que brilla para la siguiente palabra.'));
  };
  function star(g, x, y, r, color) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
      d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1) + ' ';
    }
    return el('path', { d: d + 'Z', fill: color, 'stroke-linejoin': 'round' }, g);
  }

  // ---------------------------------------------------------------- Componente: repasar con el perrito
  // La palabra aparece tres veces, pequeña y abajo: repasa de izquierda a derecha
  function traceBoard(word, o) {
    o = o || {};
    const bg = el('g', {}, L.scene);
    el('rect', { x: 110, y: 290, width: 1380, height: 460, rx: 40, fill: '#f4e3bf' }, bg);
    el('rect', { x: 110, y: 290, width: 1380, height: 460, rx: 40, fill: 'none', stroke: '#e5cf9f', 'stroke-width': 4 }, bg);
    const n = o.copies || 3, SW = 1380 / n;
    for (let k = 1; k < n; k++) el('line', { x1: 110 + SW * k, y1: 330, x2: 110 + SW * k, y2: 715, stroke: '#e5cf9f', 'stroke-width': 4, 'stroke-dasharray': '10 14' }, bg);
    let active = 0;
    const halves = [];
    for (let i = 0; i < n; i++) halves.push(traceOne(word, Object.assign({}, o, {
      cx: 110 + SW * (i + 0.5), x1: 110 + SW * i + 30, x2: 110 + SW * (i + 1) - 30, inactive: i > 0,
      onDone: () => {
        if (i < n - 1) {
          active = i + 1; halves[i + 1].activate();
          const lastNext = i + 1 === n - 1 && n > 2;
          if (o.onHalf) o.onHalf(i, lastNext); else say(lastNext ? '¡Muy bien! Ahora la última.' : '¡Muy bien! Ahora la otra.');
        } else if (o.onDone) o.onDone();
      },
    })));
    const act = () => halves[active];
    return {
      demo(cb) { act().demo(cb); },
      reset() { act().reset(); },
      progress() { return halves.reduce((a, h) => a + h.progress(), 0) / halves.length; },
      pulsePaw() { act().pulsePaw(); },
      isDone() { return halves[halves.length - 1].isDone(); },
    };
  }
  function traceOne(word, o) {
    const area = el('g', {}, L.scene);
    const X1 = o.x1, X2 = o.x2, CX = o.cx;
    const PR = isPrint(word);
    const bTmp = modFor(word).build(word);
    const cAsc = PR ? 0 : wordAsc(word, C);
    const baseline = PR ? 670 : cAsc > 150 ? 690 : 660;
    const s = Math.min(1.1, Math.min(440, X2 - X1 - 40) / bTmp.width, PR ? 9 : 195 / cAsc);
    el('line', { x1: X1, y1: baseline, x2: X2, y2: baseline, stroke: '#d8c49a', 'stroke-width': 3 }, area);
    if (PR) {
      const se = s * 0.88, by = baseline - 6 * se;
      el('line', { x1: X1, y1: by - 60 * se, x2: X2, y2: by - 60 * se, stroke: '#e3d2ad', 'stroke-width': 3, 'stroke-dasharray': '14 12' }, area);
      el('line', { x1: X1, y1: by - 120 * se, x2: X2, y2: by - 120 * se, stroke: '#e3d2ad', 'stroke-width': 3 }, area);
    } else
    el('line', { x1: X1, y1: baseline - 100 * s, x2: X2, y2: baseline - 100 * s, stroke: '#e3d2ad', 'stroke-width': 3, 'stroke-dasharray': '14 12' }, area);
    // carretera (un poco más ancha porque la letra es más pequeña)
    const RW = Math.max(38, 64 / s), FW = Math.max(24, 40 / s);
    const road = cursiveWord(area, word, { cx: CX, baseline, scale: s, sw: RW, color: '#fff4da', lifts: false });
    const guide = cursiveWord(area, word, { cx: CX, baseline, scale: s, sw: 3.2 / Math.min(1, s), color: '#b49a68', lifts: false });
    guide.path.setAttribute('stroke-dasharray', '6 7');
    const fill = cursiveWord(area, word, { cx: CX, baseline, scale: s, sw: FW, color: '#9fd3a3', lifts: false });
    const LEN = fill.path.getTotalLength();
    fill.path.style.strokeDasharray = LEN;
    fill.path.style.strokeDashoffset = LEN;
    const inkG = el('g', { transform: road.g.getAttribute('transform') }, area);
    // punto de inicio
    const p0 = fill.path.getPointAtLength(0);
    const startDot = el('circle', { cx: p0.x, cy: p0.y, r: 14, fill: C_GREEN }, road.g);
    // en imprenta cada letra tiene su punto de inicio
    const letterStarts = [];
    if (PR) (road.b.d.match(/M\s*[-\d.]+\s+[-\d.]+/g) || []).slice(1).forEach((m) => {
      const [x, y] = m.replace('M', '').trim().split(/\s+/).map(Number);
      letterStarts.push(el('circle', { cx: x, cy: y, r: 10, fill: C_GREEN, opacity: 0.55 }, road.g));
    });
    // muestras del camino
    const N = Math.ceil(LEN / 3);
    const pts = [];
    for (let i = 0; i <= N; i++) { const p = fill.path.getPointAtLength((i / N) * LEN); pts.push({ x: p.x, y: p.y }); }
    const ctm = fill.path.getCTM();
    function toStageXY(p) { const sp = stage.createSVGPoint(); sp.x = p.x; sp.y = p.y; return sp.matrixTransform(ctm); }
    // huellita guía
    const pawG = el('g', {}, area);
    const pawInner = el('g', {}, pawG);
    pawShape(pawInner, '#8b5a2b', 1.15);
    let cur = 0, done = false, demoRunning = false, inkPath = null, inkD = '', waitT = 0;
    function placePaw() {
      const p = toStageXY(pts[Math.min(N, cur + 10)]);
      pawG.setAttribute('transform', `translate(${p.x},${p.y - 34})`);
    }
    function setFill(i) { fill.path.style.strokeDashoffset = LEN * (1 - i / N); }
    placePaw();
    const TOL = Math.max(30, 62 / s);
    let activeId = null;
    function local(e) {
      const sp = stage.createSVGPoint(); sp.x = e.clientX; sp.y = e.clientY;
      return sp.matrixTransform(fill.path.getScreenCTM().inverse());
    }
    const hit = el('rect', { x: X1 - 30, y: 290, width: X2 - X1 + 60, height: 460, fill: 'transparent' }, area);
    hit.style.touchAction = 'none';
    if (o.inactive) { area.setAttribute('opacity', 0.45); pawG.setAttribute('opacity', 0); hit.style.pointerEvents = 'none'; }
    hit.addEventListener('pointerdown', (e) => {
      if (isPalm(e) || activeId !== null || done || demoRunning) return;
      activeId = e.pointerId; try { hit.setPointerCapture(e.pointerId); } catch (x) {}
      const p = local(e);
      inkPath = el('path', { d: '', fill: 'none', stroke: '#6a4a2a', 'stroke-width': Math.max(7, 14 / s), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, inkG);
      inkD = `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`; inkPath.setAttribute('d', inkD);
      if (o.onActivity) o.onActivity();
      advance(p);
    });
    hit.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activeId) return;
      const p = local(e);
      inkD += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`; inkPath.setAttribute('d', inkD);
      if (o.onActivity) o.onActivity();
      advance(p);
    });
    const end = (e) => { if (e.pointerId === activeId) activeId = null; };
    hit.addEventListener('pointerup', end); hit.addEventListener('pointercancel', end);
    function advance(p) {
      let best = -1, bd = 1e9;
      const hi = Math.min(N, cur + 45);
      for (let i = Math.max(0, cur - 4); i <= hi; i++) {
        const dd = Math.hypot(pts[i].x - p.x, pts[i].y - p.y);
        if (dd < bd) { bd = dd; best = i; }
      }
      if (bd < TOL && best > cur) {
        cur = best; setFill(cur); placePaw();
        if (cur >= N - 3) finish();
      } else if (bd > TOL * 2 && performance.now() - waitT > 1500) {
        waitT = performance.now();
        restartClass(pawInner, 'a-wait');
      }
    }
    function finish() {
      if (done) return; done = true;
      cur = N; setFill(N); pawG.setAttribute('opacity', 0);
      SFX.sparkle();
      const lifts = road.b.lifts;
      if (!lifts.length) { if (o.onDone) o.onDone(); return; }
      // Levantar el lápiz: puntito o tilde
      if (o.onLift) o.onLift();
      let idx = 0;
      const nextLift = () => {
        if (idx >= lifts.length) { if (o.onDone) o.onDone(); return; }
        const lf = lifts[idx];
        const lp = lf.type === 'dot' ? { x: lf.x, y: lf.y } : { x: (lf.x1 + lf.x2) / 2, y: (lf.y1 + lf.y2) / 2 };
        const sp = toStageXY(lp);
        const bf = el('g', { transform: `translate(${sp.x},${sp.y})` }, area);
        const bi = el('g', { cls: 'pulse' }, bf);
        butterfly(bi);
        el('circle', { r: 70, fill: 'transparent' }, bf);
        onTap(bf, () => {
          bf.remove();
          if (lf.type === 'dot') el('circle', { cx: lf.x, cy: lf.y, r: 9, fill: '#6a4a2a' }, inkG);
          else el('line', { x1: lf.x1, y1: lf.y1, x2: lf.x2, y2: lf.y2, stroke: '#6a4a2a', 'stroke-width': 8, 'stroke-linecap': 'round' }, inkG);
          SFX.pop(); idx++; later(350, nextLift);
        });
      };
      nextLift();
    }
    return {
      demo(cb) {
        if (demoRunning || done) return; demoRunning = true;
        clear(inkG); cur = 0; setFill(0);
        const dur = 5200;
        tween(dur, (k) => { const i = Math.round(k * N); setFill(i); const p = toStageXY(pts[Math.min(N, i)]); pawG.setAttribute('transform', `translate(${p.x},${p.y - 34})`); }, () => {
          later(500, () => { setFill(0); cur = 0; placePaw(); demoRunning = false; if (cb) cb(); });
        });
      },
      reset() { if (done || demoRunning) return; clear(inkG); cur = 0; setFill(0); placePaw(); },
      activate() { area.setAttribute('opacity', 1); pawG.setAttribute('opacity', 1); hit.style.pointerEvents = ''; restartClass(pawInner, 'a-wait'); },
      progress() { return cur / N; },
      pulsePaw() { restartClass(pawInner, 'a-wait'); },
      isDone() { return done; },
    };
  }
  function butterfly(g) {
    el('ellipse', { cx: -20, cy: -10, rx: 22, ry: 28, fill: C_PURPLE, transform: 'rotate(-25 -20 -10)' }, g);
    el('ellipse', { cx: 20, cy: -10, rx: 22, ry: 28, fill: C_PURPLE, transform: 'rotate(25 20 -10)' }, g);
    el('ellipse', { cx: -14, cy: 18, rx: 14, ry: 16, fill: '#c7a6f3' }, g);
    el('ellipse', { cx: 14, cy: 18, rx: 14, ry: 16, fill: '#c7a6f3' }, g);
    el('rect', { x: -4, y: -26, width: 8, height: 52, rx: 4, fill: C_INK }, g);
  }

  // ---------------------------------------------------------------- Calentamiento: la m
  const WARM = ['m', 'me', 'ma', 'mi'];
  SCREENS.warmup = function (step) {
    step = step || 0;
    bgPlain('#fdf2dc');
    const item = WARM[step];
    instruction(step === 0 ? 'La m: sigue a tu perrito' : 'Une la m: ' + ['', 'me', 'ma', 'mi'][step]);
    // progreso
    const pg = el('g', { transform: 'translate(1380,76)' }, L.scene);
    WARM.forEach((w, i) => el('circle', { cx: i * 50, cy: 0, r: 14, fill: i < step ? C_GOLD : i === step ? C_ORANGE : '#e3d6bf' }, pg));
    const pup = puppy(L.scene, 1420, 860, 0.5);
    let hintLvl = 0;
    const tb = traceBoard(item, {
      onActivity: () => armIdle(10000, idleHint),
      onLift: () => say('Ahora el puntito. Toca la mariposa.'),
      onDone: () => {
        stopIdle();
        pup.happy(); fxStars(800, 430);
        say(step === WARM.length - 1 ? '¡Ya conoces la m! ¡Muy bien!' : '¡Muy bien!');
        later(2200, () => {
          if (step < WARM.length - 1) go('warmup', step + 1);
          else { S.warmup = true; go('map'); }
        });
      },
    });
    function idleHint() {
      hintLvl++;
      if (hintLvl === 1) { say('Pon tu dedo en el punto verde y sigue a tu perrito.'); tb.pulsePaw(); armIdle(10000, idleHint); }
      else { say('Mira cómo se hace.'); tb.demo(() => armIdle(12000, idleHint)); }
    }
    const intro = step === 0 ? 'Vamos a escribir la letra m en cursiva. Empieza en el punto verde, sube, y sigue a tu perrito.' : 'Ahora unimos la m: ' + item + '.';
    later(400, () => say(intro));
    armIdle(12000, idleHint);
    tbButtons(tb, intro, () => { tb.demo(); });
  };
  function tbButtons(tb, repeatText, demoFn) {
    const g = el('g', {}, L.scene);
    button(g, { x: 120, y: 820, w: 150, h: 110, fill: C_BLUE, icon: 'speaker', onTap: () => say(repeatText) });
    button(g, { x: 270, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.9)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('map') });
    button(g, { x: 640, y: 820, w: 420, h: 110, fill: C_GREEN, icon: 'play', label: 'Ver cómo se hace', fs: 32, onTap: demoFn });
    button(g, { x: 990, y: 820, w: 220, h: 110, fill: '#fff', stroke: '#e3d6bf', icon: 'eraser', iconColor: '#8a7d6b', label: 'Borrar', color: C_INK, fs: 34, onTap: () => tb.reset() });
  }

  // ---------------------------------------------------------------- Misión de una palabra
  function others(word) { return WORDS.filter((w) => w !== word); }
  SCREENS.mission = function (arg) {
    const word = arg.word, st = arg.station;
    const fns = [stFind, stBuild, stRead, stWrite];
    fns[st](word);
  };
  function nextStation(word, st) {
    if (st < 3) go('mission', { word, station: st + 1 });
    else go('victory', word);
  }

  // 3A · Encuentra
  function stFind(word) {
    bgPark({ ground: 700 });
    stationDots(0);
    instruction('Escucha y toca la palabra');
    const distract = lessonOf(word).distract[word];
    const pair = Math.random() < 0.5 ? [word, distract] : [distract, word];
    const pup = puppy(L.scene, 1400, 830, 0.6);
    let wrong = 0, hint = 0, finished = false;
    const prompt = `Tu perrito busca la palabra ${word}. ¿Dónde está?`;
    const cards = pair.map((w, i) => {
      const cx = i === 0 ? 500 : 1060, cy = 430;
      const g = el('g', { transform: `translate(${cx},${cy})` }, L.scene);
      const shakeG = el('g', {}, g);
      const glowR = el('rect', { x: -250, y: -150, width: 500, height: 300, rx: 40, fill: 'none', stroke: C_GOLD, 'stroke-width': 14, opacity: 0 }, shakeG);
      const bg = el('rect', { x: -230, y: -130, width: 460, height: 260, rx: 34, fill: '#fff', stroke: '#e3d6bf', 'stroke-width': 4 }, shakeG);
      cursiveWord(shakeG, w, { cx: 0, baseline: 60, scale: 0.95, sw: 10, maxAsc: 170 });
      const card = { w, g, shakeG, bg, glowR };
      onTap(g, () => choose(card));
      return card;
    });
    function choose(card) {
      if (finished) return;
      armIdle(10000, idleHint);
      if (card.w === word) {
        finished = true; stopIdle();
        card.bg.setAttribute('stroke', C_GREEN); card.bg.setAttribute('stroke-width', 12);
        card.glowR.setAttribute('opacity', 0);
        fxStars(parseFloat(card.g.getAttribute('transform').match(/translate\(([\d.]+)/)[1]), 430);
        pup.happy();
        S.progress[word].find = Math.max(hint, wrong > 0 ? 1 : 0);
        say(`¡Sí! Aquí dice ${word}.`);
        later(2300, () => nextStation(word, 0));
      } else {
        wrong++;
        restartClass(card.shakeG, 'shake');
        pup.confused();
        if (wrong >= 2) showHint(2);
        else say('Mmm. Escucha otra vez: ' + word);
      }
    }
    function showHint(level) {
      hint = Math.max(hint, level);
      const t = cards.find((c) => c.w === word);
      if (level >= 2) { t.glowR.setAttribute('opacity', 1); t.glowR.setAttribute('class', 'glow'); say('Mira la que brilla. Ahí dice ' + word + '.'); }
      if (level >= 3) { const o = cards.find((c) => c.w !== word); o.g.setAttribute('opacity', 0.25); }
    }
    function idleHint() {
      if (finished) return;
      hint++;
      if (hint === 1) say(prompt); else showHint(hint);
      if (hint < 3) armIdle(10000, idleHint);
    }
    bottomBar({ repeat: () => say(prompt), help: () => { hint++; if (hint === 1) say(prompt); else showHint(Math.min(3, hint)); } });
    later(400, () => say(prompt));
    armIdle(12000, idleHint);
  }

  // 3B · Arma (arrastrar y soltar)
  function stBuild(word) {
    bgPlain('#fff6e5');
    stationDots(1);
    instruction('Arma la palabra con las letras');
    const letters = Array.from(word);
    const n = letters.length;
    // modelo
    const modelG = el('g', {}, L.scene);
    el('rect', { x: 500, y: 150, width: 600, height: 150, rx: 30, fill: '#fff', stroke: '#efdfbf', 'stroke-width': 3 }, modelG);
    cursiveWord(modelG, word, { cx: 800, baseline: 268, scale: 0.78, sw: 8, color: '#b9a98a', maxAsc: 104 });
    // casillas
    const SW = 180, GAP = 28;
    const totalW = n * SW + (n - 1) * GAP;
    const slots = letters.map((ch, i) => {
      const cx = 800 - totalW / 2 + SW / 2 + i * (SW + GAP), cy = 440;
      const g = el('g', { transform: `translate(${cx},${cy})` }, L.scene);
      const glow = el('g', {}, g);
      const r = el('rect', { x: -SW / 2, y: -SW / 2, width: SW, height: SW, rx: 30, fill: '#fffaf0', stroke: '#e4cf9a', 'stroke-width': 5, 'stroke-dasharray': '16 12' }, glow);
      const pw = el('g', { transform: 'scale(2)', opacity: 0.35 }, glow);
      pawShape(pw, '#d9c59a');
      el('text', { y: SW / 2 + 40, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#c2ad80', text: String(i + 1) }, g);
      return { ch, cx, cy, g, r, glow, filled: null };
    });
    // fichas
    let order = letters.map((c, i) => i);
    for (let k = 0; k < 20; k++) {
      order.sort(() => Math.random() - 0.5);
      if (order.some((v, i) => v !== i)) break;
    }
    const TW = 160;
    const trayW = n * TW + (n - 1) * 40 + 80;
    const trayR = el('rect', { x: 800 - trayW / 2, y: 590, width: trayW, height: 180, rx: 90, fill: '#f1dfc0' }, L.scene);
    const tiles = order.map((li, j) => {
      const ch = letters[li];
      const hx = 800 - (n * TW + (n - 1) * 40) / 2 + TW / 2 + j * (TW + 40), hy = 680;
      const g = el('g', { transform: `translate(${hx},${hy})` }, L.scene);
      const inner = el('g', {}, g);
      const box = el('rect', { x: -TW / 2, y: -TW / 2, width: TW, height: TW, rx: 28, fill: '#fff', stroke: C_ORANGE, 'stroke-width': 4 }, inner);
      el('rect', { x: -TW / 2 + 8, y: TW / 2 - 14, width: TW - 16, height: 8, rx: 4, fill: 'rgba(0,0,0,.06)' }, inner);
      cursiveWord(inner, ch, { cx: 0, baseline: /[ltdfk]/.test(ch) && !isPrint(word) ? 56 : 40, scale: ch === 'm' ? 0.8 : 0.95, sw: 11, tail: false, print: isPrint(word), maxAsc: 124 });
      const t = { ch, g, inner, box, hx, hy, x: hx, y: hy, placed: false };
      g.style.touchAction = 'none';
      return t;
    });
    const pup = puppy(L.scene, 1440, 880, 0.48);
    let selected = null, drag = null, wrongRow = 0, hint = 0, finished = false;
    const prompt = `Vamos a armar ${word}. Pon cada letra en su huellita, empezando por la izquierda.`;

    function setPos(t, x, y, sc) { t.x = x; t.y = y; t.g.setAttribute('transform', `translate(${x},${y}) scale(${sc || 1})`); }
    function nearestSlot(x, y) {
      let best = null, bd = 1e9;
      slots.forEach((s) => { const d = Math.hypot(s.cx - x, s.cy - y); if (d < bd) { bd = d; best = s; } });
      return { slot: best, d: bd };
    }
    function highlight(s) { slots.forEach((x) => x.r.setAttribute('stroke', x === s && !x.filled ? C_ORANGE : '#e4cf9a')); }
    function goHome(t) {
      const ox = t.x, oy = t.y;
      tween(380, (k) => setPos(t, ox + (t.hx - ox) * k, oy + (t.hy - oy) * k), () => setPos(t, t.hx, t.hy));
    }
    function tryPlace(t, s) {
      armIdle(10000, idleHint);
      if (s.filled) { goHome(t); highlight(null); return; }
      if (s.ch === t.ch) {
        s.filled = t; t.placed = true;
        const ox = t.x, oy = t.y;
        tween(220, (k) => setPos(t, ox + (s.cx - ox) * k, oy + (s.cy - oy) * k), () => setPos(t, s.cx, s.cy));
        s.r.setAttribute('stroke', C_GOLD); s.r.setAttribute('stroke-dasharray', 'none'); s.r.setAttribute('fill', '#fff6d0');
        s.glow.setAttribute('class', '');
        t.box.setAttribute('stroke', C_GOLD);
        t.g.classList.remove('tap');
        SFX.click(); SFX.yip(0.05);
        wrongRow = 0;
        if (slots.every((x) => x.filled)) complete();
      } else {
        wrongRow++;
        SFX.sniff(); pup.confused();
        // rebote suave a la cesta
        const ox = t.x, oy = t.y;
        tween(200, (k) => setPos(t, ox, oy - 40 * Math.sin(k * Math.PI)), () => goHome(t));
        if (wrongRow >= 2) showHint(2);
      }
      highlight(null);
    }
    function deselect() { if (selected) { selected.box.setAttribute('stroke-width', 4); setPos(selected, selected.hx, selected.hy, 1); selected = null; } }
    tiles.forEach((t) => {
      t.g.addEventListener('pointerdown', (e) => {
        if (finished || t.placed || drag || isPalm(e)) return;
        e.stopPropagation(); ac();
        const p = toStage(e);
        drag = { t, id: e.pointerId, sx: p.x, sy: p.y, moved: false };
        try { t.g.setPointerCapture(e.pointerId); } catch (x) {}
        L.scene.appendChild(t.g);
        armIdle(10000, idleHint);
      });
      t.g.addEventListener('pointermove', (e) => {
        if (!drag || drag.t !== t || e.pointerId !== drag.id) return;
        const p = toStage(e);
        if (!drag.moved && Math.hypot(p.x - drag.sx, p.y - drag.sy) > 14) { drag.moved = true; if (selected && selected !== t) deselect(); SFX.pop(); }
        if (drag.moved) {
          setPos(t, p.x, p.y - 40, 1.1);
          const ns = nearestSlot(p.x, p.y - 40);
          highlight(ns.d < 150 ? ns.slot : null);
        }
      });
      const up = (e) => {
        if (!drag || drag.t !== t || e.pointerId !== drag.id) return;
        const wasMoved = drag.moved; drag = null;
        if (wasMoved) {
          const ns = nearestSlot(t.x, t.y);
          if (ns.d < 120) tryPlace(t, ns.slot); else { goHome(t); highlight(null); setPos(t, t.x, t.y, 1); }
          selected = null;
        } else {
          // tocar y colocar
          if (selected === t) { deselect(); return; }
          deselect();
          selected = t; SFX.pop();
          t.box.setAttribute('stroke-width', 9);
          setPos(t, t.hx, t.hy - 30, 1.1);
        }
      };
      t.g.addEventListener('pointerup', up);
      t.g.addEventListener('pointercancel', (e) => { if (drag && drag.t === t) { drag = null; goHome(t); } });
    });
    slots.forEach((s) => {
      onTap(s.g, () => { if (selected && !s.filled) { const t = selected; selected = null; t.box.setAttribute('stroke-width', 4); tryPlace(t, s); } });
    });

    function firstEmpty() { return slots.find((s) => !s.filled); }
    function showHint(level) {
      hint = Math.max(hint, level);
      const s = firstEmpty(); if (!s) return;
      if (level === 1) say(prompt);
      if (level >= 2) { s.glow.setAttribute('class', 'glow'); s.r.setAttribute('stroke', C_ORANGE); if (level === 2) say('Esta huellita va primero.'); }
      if (level >= 3) {
        const t = tiles.find((x) => !x.placed && x.ch === s.ch);
        if (t) { restartClass(t.inner, 'bounce1'); if (level === 3) say('Esta letra va ahí.'); }
      }
      if (level >= 4) {
        const t = tiles.find((x) => !x.placed && x.ch === s.ch);
        if (t) {
          say('Mira, así.');
          const ghost = el('g', { transform: `translate(${t.hx},${t.hy})`, opacity: 0.7 }, L.fx);
          pawShape(ghost, '#8b5a2b', 1.6);
          tween(1100, (k) => ghost.setAttribute('transform', `translate(${t.hx + (s.cx - t.hx) * k},${t.hy + (s.cy - t.hy) * k})`), () => later(400, () => ghost.remove()));
        }
      }
    }
    function idleHint() {
      if (finished) return;
      hint++; showHint(Math.min(4, hint));
      if (hint < 4) armIdle(10000, idleHint);
    }
    function complete() {
      finished = true; stopIdle();
      S.progress[word].build = hint;
      later(450, () => {
        tiles.forEach((t) => t.g.setAttribute('opacity', 0));
        slots.forEach((s) => s.g.setAttribute('opacity', 0.25));
        const PIC = hasPic(word);
        if (PIC) { slots.forEach((x) => x.g.setAttribute('opacity', 0)); trayR.setAttribute('opacity', 0); modelG.setAttribute('opacity', 0); }
        const big = cursiveWord(L.scene, word, { cx: PIC ? 560 : 800, baseline: PIC ? 580 : 520, scale: PIC ? 1.25 : 1.45, sw: 12, color: C_INK, maxAsc: 300 });
        big.liftEls.forEach((x) => x.setAttribute('opacity', 0));
        say(isPrint(word) ? '¡Armaste la palabra!' : '¡Las letras se dieron la mano!');
        drawOn(big.path, 1700, () => {
          big.liftEls.forEach((x) => x.setAttribute('opacity', 1));
          pup.happy(); fxStars(PIC ? 560 : 800, 430);
          if (!PIC) {
            later(900, () => say(word));
            later(2600, () => nextStation(word, 1));
            return;
          }
          // deletrea, aparece el dibujo y los perritos ladran contentos
          let shown = false, left = false;
          const show = () => {
            if (shown) return; shown = true;
            revealPic(L.scene, word, 1170, 450, 1.5);
            SFX.sparkle(); SFX.puppies(5, 0.1); fxConfetti(1180, 380, 22);
            say(lessonOf(word).pics[word], { queue: true, onend: () => later(1400, leave) });
            later(8000, leave); // por si la voz no avisa que terminó
          };
          const leave = () => { if (left) return; left = true; nextStation(word, 1); };
          later(700, () => say(spell(word), { rate: 0.8, onend: show }));
          later(4000, show);
        });
      });
    }
    bottomBar({ repeat: () => say(prompt), help: () => { hint++; showHint(Math.min(4, hint)); } });
    later(400, () => say(prompt));
    armIdle(12000, idleHint);
  }

  // 3C · Léela con papá
  function stRead(word) {
    bgPlain('#f3efe6');
    stationDots(2);
    el('rect', { x: 230, y: 150, width: 1140, height: 540, rx: 44, fill: '#fff' }, L.scene);
    const w = cursiveWord(L.scene, word, { cx: 800, baseline: /[ltdfk]/.test(word) && !isPrint(word) ? 560 : 500, scale: 1.75, sw: 12, color: '#1f160e', maxAsc: 360 });
    const prompt = 'Ahora léela con papá.';
    let firstPart = null, done = false;
    // franja de papá
    const strip = el('g', {}, L.scene);
    el('rect', { x: 0, y: 742, width: 1600, height: 158, fill: '#e9e3d6' }, strip);
    el('text', { x: 330, y: 832, 'text-anchor': 'end', 'font-size': 30, 'font-weight': 800, fill: '#6b5f50', text: 'Papá:' }, strip);
    const opts = [
      { k: 'sola', label: 'La leyó sola', c: C_GREEN },
      { k: 'ayuda', label: 'Con ayuda', c: C_BLUE },
      { k: 'luego', label: 'Otro día', c: '#8f978f' },
    ];
    opts.forEach((o, i) => {
      const x = 500 + i * 300;
      const g = el('g', { transform: `translate(${x},820)` }, strip);
      const inner = el('g', { cls: 'press' }, g);
      el('rect', { x: -135, y: -46, width: 270, height: 92, rx: 46, fill: '#fff', stroke: o.c, 'stroke-width': 4 }, inner);
      const pw = el('g', { transform: 'translate(-92,0) scale(1.05)' }, inner);
      pawShape(pw, o.c);
      el('text', { x: 18, y: 10, 'text-anchor': 'middle', 'font-size': 27, 'font-weight': 800, fill: C_INK, text: o.label }, inner);
      onTap(g, () => result(o.k));
    });
    // pista de papá: primera parte
    const fp = el('g', { transform: 'translate(1380,820)' }, strip);
    const fpi = el('g', { cls: 'press' }, fp);
    el('rect', { x: -110, y: -40, width: 220, height: 80, rx: 40, fill: 'rgba(255,255,255,.7)' }, fpi);
    el('text', { x: 0, y: 9, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: '#6b5f50', text: 'Primera parte' }, fpi);
    onTap(fp, () => {
      if (firstPart) return;
      const r = w.b.ranges;
      const x0 = r[0].x0, x1 = r[1].x1;
      firstPart = el('path', { d: `M ${x0 + 10} 26 Q ${(x0 + x1) / 2} 44 ${x1 - 6} 26`, fill: 'none', stroke: C_ORANGE, 'stroke-width': 7, 'stroke-linecap': 'round' }, w.g);
    });
    function result(k) {
      if (done) return; done = true;
      S.progress[word].read = k;
      const pup = puppy(L.scene, 1700, 720, 0.75);
      pup.moveTo(1300, 720, 700, () => { pup.happy(); fxHearts(1300, 450, 4); });
      later(900, () => say(word + '. ¡Muy bien!'));
      later(3000, () => nextStation(word, 2));
    }
    button(L.scene, { x: 120, y: 820, w: 150, h: 110, fill: C_BLUE, icon: 'speaker', onTap: () => say(prompt) });
    later(400, () => say(prompt));
  }

  // 3D · Escribe en la arena
  function stWrite(word) {
    bgPlain('#fbf0d8');
    stationDots(3);
    instruction('Escribe ' + 'la palabra: sigue a tu perrito');
    const pup = puppy(L.scene, 1440, 880, 0.48);
    let hint = 0, demoUsed = false;
    const prompt = `Escribe ${word}${isPrint(word) ? '' : ' en cursiva'}. Empieza en el punto verde y sigue a tu perrito sin levantar el dedo.`;
    const tb = traceBoard(word, {
      onActivity: () => armIdle(10000, idleHint),
      onLift: () => {
        const ty = modFor(word).build(word).lifts.map((l) => l.type);
        const parts = [];
        if (ty.includes('dot')) parts.push('el puntito de la i');
        if (ty.includes('accent')) parts.push('la rayita de la a');
        if (ty.includes('cross')) parts.push('la rayita de la t');
        say('Ahora ' + parts.join(' y ') + '. Toca ' + (ty.length > 1 ? 'las mariposas.' : 'la mariposa.'));
      },
      onDone: () => {
        stopIdle();
        S.progress[word].write = demoUsed ? 'demo' : hint ? 'pista' : 'sola';
        pup.happy(); fxStars(800, 430);
        say(`¡Escribiste ${word}!`);
        later(2400, () => nextStation(word, 3));
      },
    });
    function idleHint() {
      hint++;
      if (hint === 1) { say('Pon tu dedo en el punto verde y sigue a tu perrito.'); tb.pulsePaw(); armIdle(10000, idleHint); }
      else { demoUsed = true; say('Mira cómo se hace.'); tb.demo(() => armIdle(14000, idleHint)); }
    }
    tbButtons(tb, prompt, () => { demoUsed = true; tb.demo(); });
    later(400, () => say(prompt));
    armIdle(12000, idleHint);
  }

  // ---------------------------------------------------------------- Victoria de palabra
  SCREENS.victory = function (word) {
    bgPark({ sky: '#fff1dc', grass: '#cfe8bf', grass2: '#bddfa9', ground: 690, noSun: true });
    const idx = WORDS.indexOf(word);
    const trick = TRICKS[idx];
    const pup = puppy(L.scene, 1010, 770, 0.95);
    pup.ears(); SFX.whine();
    const capT = instruction(`¡Completaste ${word}! Toca la caja`);
    // caja
    const box = el('g', { transform: 'translate(560,770)' }, L.scene);
    const boxB = el('g', { cls: 'bob' }, box);
    el('rect', { x: -110, y: -170, width: 220, height: 170, rx: 10, fill: C_ORANGE }, boxB);
    el('rect', { x: -20, y: -170, width: 40, height: 170, fill: '#ffd66b' }, boxB);
    const lid = el('g', {}, boxB);
    el('rect', { x: -128, y: -212, width: 256, height: 50, rx: 10, fill: '#f6a55e' }, lid);
    el('rect', { x: -20, y: -212, width: 40, height: 50, fill: '#ffd66b' }, lid);
    el('path', { d: 'M0 -212 q-40 -50 -64 -12 z M0 -212 q40 -50 64 -12 z', fill: C_PINK }, lid);
    let opened = false;
    const prompt = `¡Completaste la palabra ${word}! Tu perrito aprendió algo nuevo. Toca la caja.`;
    later(300, () => say(prompt));
    armIdle(7000, function nudge() { if (opened) return; pup.hop(); SFX.whine(0.3); armIdle(7000, nudge); });
    onTap(box, () => {
      if (opened) return; opened = true; stopIdle();
      boxB.setAttribute('class', '');
      lid.setAttribute('class', 'lid-open');
      fxHearts(560, 560, 6); SFX.fanfare();
      pup.happy();
      if (hasPic(word)) { later(500, () => { revealPic(L.scene, word, 260, 400, 0.75); SFX.puppies(4, 0.2); }); }
      capT.remove();
      instruction('¡Tu perrito está feliz!');
      say('¡Guau! ¡Tu perrito está feliz!');
      later(2000, () => {
        pup.trick(trick.id);
        later(trick.id === 'rodar' ? 1500 : 2000, () => say(`¡Aprendió a ${trick.verb}!`));
      });
      later(4200, () => {
        S.progress[word].trick = trick.id; S.progress[word].done = true; save();
        const c = el('g', { transform: 'translate(1330,360)' }, L.scene);
        const ci = el('g', { cls: 'pop-in' }, c);
        el('rect', { x: -170, y: -150, width: 340, height: 300, rx: 26, fill: '#fff', stroke: C_GOLD, 'stroke-width': 6 }, ci);
        el('text', { y: -96, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 900, fill: '#9a6b12', text: `Truco ${idx + 1}` }, ci);
        el('text', { y: -52, 'text-anchor': 'middle', 'font-size': 32, 'font-weight': 900, fill: C_INK, text: trick.name }, ci);
        el('line', { x1: -130, x2: 130, y1: -20, y2: -20, stroke: '#f0e3c4', 'stroke-width': 3 }, ci);
        cursiveWord(ci, word, { cx: 0, baseline: 95, scale: 0.62, sw: 9, maxAsc: 105 });
        SFX.sparkle();
        later(1400, () => {
          const last = WORDS.every((w) => S.progress[w].done);
          const b = button(L.scene, { x: 1330, y: 600, w: 300, h: 104, label: last ? '¡A la fiesta!' : 'Seguir', fs: 40, onTap: () => go(last ? 'party' : 'map') });
          b.querySelector('.press').classList.add('pulse');
        });
      });
    });
  };

  // ---------------------------------------------------------------- Gran fiesta canina
  SCREENS.party = function () {
    if (isXmas()) return SCREENS.xmasParty();
    bgPark({ sky: '#e9e1fb', ground: 700, sun: '#ffd66b' });
    const pup = puppy(L.scene, 760, 820, 0.8);
    const FR = LES.friend;
    const newFriend = !S.friends.includes(FR);
    // el resto de la manada también celebra
    const pack = ['main', ...S.friends].filter((c) => c !== LES.star && c !== FR);
    const packPups = pack.map((c, i) => puppy(L.scene, 1130 + i * 230, 850, 0.55, c));
    const friend = puppy(L.scene, -150, 830, 0.68, FR);
    instruction('¡Fiesta! Revienta los globos');
    SFX.fanfare(); pup.happy();
    const cols = [C_ORANGE, C_BLUE, C_PINK, C_PURPLE, C_GREEN];
    let popped = 0;
    const nb = WORDS.length, bsp = nb > 4 ? 290 : nb > 3 ? 360 : 440, bsc = nb > 4 ? 0.68 : nb > 3 ? 0.8 : 1;
    WORDS.forEach((w, i) => {
      const x = 800 - ((nb - 1) * bsp) / 2 + i * bsp, y = 330;
      const g = el('g', { transform: `translate(${x},${y}) scale(${bsc})` }, L.scene);
      const bb = el('g', { cls: 'bob' }, g);
      bb.style.animationDelay = i * 0.3 + 's';
      el('path', { d: 'M0 150 C 20 200 -20 240 0 300', fill: 'none', stroke: '#8a7d6b', 'stroke-width': 3 }, bb);
      el('ellipse', { cx: 0, cy: 0, rx: 175, ry: 150, fill: cols[i] }, bb);
      el('path', { d: 'M-12 148 L12 148 L0 166z', fill: cols[i] }, bb);
      el('ellipse', { cx: -70, cy: -70, rx: 30, ry: 18, fill: 'rgba(255,255,255,.35)', transform: 'rotate(-30 -70 -70)' }, bb);
      cursiveWord(bb, w, { cx: 0, baseline: 50, scale: 0.75, sw: 11, color: '#fff', maxAsc: 150 });
      let gone = false;
      onTap(g, () => {
        if (gone) return; gone = true;
        bb.setAttribute('class', 'balloon-pop');
        bb.style.transformOrigin = '0 0';
        SFX.balloon(); fxConfetti(x, y, 30);
        say(w); SFX.yip(0.5);
        popped++;
        later(320, () => g.remove());
        if (popped === WORDS.length) later(1300, finale);
      });
    });
    later(600, () => say('¡Fiesta, Milana! Revienta los globos con tus palabras.'));
    later(1800, () => {
      friend.moveTo(330, 830, 1400, () => {
        friend.happy();
        if (newFriend) { S.friends.push(FR); save(); say(LES.friendSay, { queue: true }); }
        SFX.puppies(6, 0.2);
      });
    });
    function finale() {
      pup.trick('bailar'); friend.trick('bailar'); packPups.forEach((pp) => pp.trick('bailar'));
      later(1900, () => {
        const ov = el('g', {}, L.fx);
        el('rect', { width: 1600, height: 900, fill: 'rgba(60,40,20,.35)' }, ov);
        const card = el('g', { transform: 'translate(800,430)' }, ov);
        const ci = el('g', { cls: 'pop-in' }, card);
        el('rect', { x: -520, y: -330, width: 1040, height: 640, rx: 40, fill: '#fffdf6', stroke: C_GOLD, 'stroke-width': 10 }, ci);
        el('text', { y: -250, 'text-anchor': 'middle', 'font-size': 52, 'font-weight': 900, fill: C_INK, text: '¡Milana leyó y escribió!' }, ci);
        const fsp = nb > 4 ? 200 : nb > 3 ? 240 : 320;
        WORDS.forEach((w, i) => cursiveWord(ci, w, { cx: -((nb - 1) * fsp) / 2 + i * fsp, baseline: -100, scale: nb > 4 ? 0.5 : 0.7, sw: 10, maxAsc: 120 }));
        el('rect', { x: -470, y: -50, width: 940, height: 280, rx: 30, fill: '#dff1fb' }, ci);
        el('rect', { x: -470, y: 150, width: 940, height: 80, rx: 0, fill: '#bfe3b4' }, ci);
        const team = ['main', ...S.friends.filter((c) => c !== 'main')];
        const tsp = team.length > 2 ? 210 : 240;
        team.forEach((c, i) => { const pp = puppy(ci, -((team.length - 1) * tsp) / 2 + i * tsp, 212, team.length > 2 ? 0.5 : 0.58, c); if (c === LES.star) pp.happy(); });
        el('text', { x: 0, y: 280, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, fill: '#6b5440', text: 'Milana y su manada' }, ci);
        fxConfetti(800, 200, 40);
        say('¡Qué orgullo! Milana leyó y escribió ' + WORDS.slice(0, -1).join(', ') + ' y ' + WORDS[WORDS.length - 1] + '.');
        later(2200, () => {
          const b = button(L.fx, { x: 800, y: 830, w: 320, h: 100, label: 'Terminar', fs: 40, onTap: () => go('close') });
          b.querySelector('.press').classList.add('pulse');
        });
      });
    }
  };

  // ---------------------------------------------------------------- Cierre tranquilo
  SCREENS.close = function () {
    bgPark({ sky: '#f9d3a5', sun: '#f6a55e', grass: '#a9cf9b', grass2: '#97c288', ground: 650 });
    el('ellipse', { cx: 760, cy: 700, rx: 230, ry: 50, fill: '#8b5fd0' }, L.scene);
    el('ellipse', { cx: 760, cy: 688, rx: 200, ry: 36, fill: '#b48cf0' }, L.scene);
    const pup = puppy(L.scene, 760, 700, 0.95);
    pup.sleep(true);
    el('text', { cls: 'zz', x: 860, y: 430, 'font-size': 48, 'font-weight': 900, fill: '#8a6a4a', text: 'z z z' }, L.scene);
    instruction('Tu perrito se va a descansar');
    later(400, () => say('¡Qué buena aventura, Milana! Tu perrito se va a descansar. Mañana te espera.'));
    button(L.scene, { x: 1250, y: 800, w: 340, h: 100, fill: '#fff', label: 'Ver mi casita', color: '#7a4a10', fs: 36, onTap: () => go('casita') });
    button(L.scene, { x: 120, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.85)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('map') });
  };

  // ---------------------------------------------------------------- Mi casita (álbum de trucos)
  // ================================================================== MISIÓN 5 · NAVIDAD (arbolito, Sherf y fiesta con su nombre)
  const XMAS_SAY = {
    gift: '¡Mira el arbolito! Gift puso regalos debajo.',
    gold: '¡Gold llenó el arbolito de esferas doradas!',
    star: '¡Star puso la estrella en la punta del arbolito!',
    song: '¡Song prendió las lucecitas y sonó la música de Navidad!',
    milk: '¡Milk dejó leche con galletas para Santa!',
  };
  const XMAS = {
    ready: '¡El arbolito está listo! Toca la estrella para la fiesta de Navidad.',
    arrive: '¡Llegó Sherf, tu perro golden! Hoy te acompaña en la misión de Navidad.',
    gifts: '¡Fiesta de Navidad! Abre los regalos. En cada uno hay una palabra.',
    sky: '¡Mira el cielo! Toca las estrellas, una por una.',
    name: '¡Milana! ¡Las estrellas escribieron tu nombre!',
    final: '¡Feliz Navidad, Milana! ¡Eres una estrella, como la estrella del arbolito! Sherf y toda tu manada están felices.',
    proud: '¡Qué orgullo! Milana leyó y escribió gift, gold, star, song y milk.',
  };
  function isXmas() { return LES && LES.id === 'l5'; }
  function jingle(delay) {
    // Jingle Bells (dominio público)
    const E = 659, G = 784, C = 523, D = 587, F = 698;
    const n = [[E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4]];
    let t = delay || 0;
    n.forEach(([f, d]) => { SFX.tone(f, d * 0.2, 'triangle', 0.09, t); SFX.tone(f * 2, d * 0.12, 'sine', 0.03, t); t += d * 0.22; });
    return t;
  }
  function snow(parent, n) {
    const g = el('g', { 'pointer-events': 'none' }, parent);
    for (let i = 0; i < (n || 40); i++) {
      const c = el('circle', { cls: 'snow', cx: (i * 397) % 1600, cy: -30, r: 4 + (i % 4) * 2, fill: '#fff', opacity: 0.85 }, g);
      c.style.animationDuration = 7 + (i % 6) * 1.6 + 's';
      c.style.animationDelay = -((i * 1.37) % 10) + 's';
    }
    return g;
  }
  // arbolito: devuelve los grupos de cada adorno para animarlos
  function xmasTree(parent, x, y, sc, have) {
    const g = el('g', { transform: `translate(${x},${y}) scale(${sc})` }, parent);
    el('ellipse', { cx: 0, cy: 6, rx: 150, ry: 18, fill: 'rgba(0,0,0,.12)' }, g);
    el('rect', { x: -22, y: -50, width: 44, height: 56, rx: 6, fill: '#8a5a32', stroke: '#5a3a1c', 'stroke-width': 5 }, g);
    [[-150, -40, 150, -40, 0, -190], [-125, -140, 125, -140, 0, -280], [-95, -230, 95, -230, 0, -360]].forEach(([a, b, c, d, e, f]) =>
      el('path', { d: `M ${a} ${b} Q ${(a + e) / 2 - 10} ${(b + f) / 2} ${e} ${f} Q ${(c + e) / 2 + 10} ${(d + f) / 2} ${c} ${d} Q 0 ${b + 22} ${a} ${b} Z`, fill: '#2f9e5b', stroke: '#1f6e3e', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g));
    const D = {};
    // song: lucecitas
    D.song = el('g', { opacity: have.has('song') ? 1 : 0 }, g);
    const lc = ['#ff5e7e', '#ffd23f', '#5ec8ff', '#9cf06a', '#ff9f43'];
    [[-110, -70, 110, -70], [-90, -165, 90, -165], [-62, -255, 62, -255]].forEach(([a, b, c], k) => {
      el('path', { d: `M ${a} ${b} Q 0 ${b + 30} ${c} ${b}`, fill: 'none', stroke: '#3b3b3b', 'stroke-width': 3 }, D.song);
      for (let i = 0; i <= 5; i++) { const t = i / 5, px = a + (c - a) * t, py = b + 30 * 2 * t * (1 - t) * 1; const bl = el('circle', { cx: px, cy: py + 4, r: 9, fill: lc[(i + k) % 5], cls: 'twinkle' }, D.song); bl.style.animationDelay = ((i + k) % 3) * 0.4 + 's'; }
    });
    [[150, -300], [-160, -250], [175, -180]].forEach(([nx, ny]) => el('text', { x: nx, y: ny, 'font-size': 54, 'font-weight': 900, fill: '#9c6ade', cls: 'floaty', text: '♪' }, D.song));
    // gold: esferas doradas
    D.gold = el('g', { opacity: have.has('gold') ? 1 : 0 }, g);
    [[-80, -55], [40, -60], [100, -95], [-40, -120], [-70, -175], [60, -150], [10, -215], [-30, -290], [40, -270]].forEach(([bx, by]) => {
      el('line', { x1: bx, y1: by - 18, x2: bx, y2: by - 26, stroke: '#a07a20', 'stroke-width': 4 }, D.gold);
      el('circle', { cx: bx, cy: by, r: 17, fill: '#ffc93c', stroke: '#c9971c', 'stroke-width': 4 }, D.gold);
      el('circle', { cx: bx - 5, cy: by - 6, r: 5, fill: '#fff', opacity: 0.7 }, D.gold);
    });
    // star: estrella en la punta (o su silueta punteada)
    if (!have.has('star')) { const ph = star(g, 0, -378, 46, 'rgba(255,255,255,.5)'); ph.setAttribute('stroke', '#c9b27a'); ph.setAttribute('stroke-width', 4); ph.setAttribute('stroke-dasharray', '8 8'); }
    D.star = el('g', { opacity: have.has('star') ? 1 : 0 }, g);
    const sr = el('g', { cls: 'rays', transform: 'translate(0,-378)' }, D.star);
    for (let i = 0; i < 8; i++) el('rect', { x: -4, y: -86, width: 8, height: 26, rx: 4, fill: '#ffe680', transform: `rotate(${i * 45})` }, sr);
    const sp = star(D.star, 0, -378, 50, '#ffd23f'); sp.setAttribute('stroke', '#e0a800'); sp.setAttribute('stroke-width', 5);
    // gift: regalos debajo
    D.gift = el('g', { opacity: have.has('gift') ? 1 : 0 }, g);
    [[-120, '#e63946', '#ffd23f', 70], [0, '#3d8bd8', '#fff', 56], [105, '#9c6ade', '#ffd23f', 64]].forEach(([gx, c1, c2, s]) => {
      el('rect', { x: gx - s / 2, y: -s + 4, width: s, height: s, rx: 6, fill: c1, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 3 }, D.gift);
      el('rect', { x: gx - 6, y: -s + 4, width: 12, height: s, fill: c2 }, D.gift);
      el('path', { d: `M ${gx} ${-s + 4} C ${gx - 26} ${-s - 22} ${gx - 30} ${-s + 4} ${gx} ${-s + 4} C ${gx + 30} ${-s + 4} ${gx + 26} ${-s - 22} ${gx} ${-s + 4} Z`, fill: c2, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 2 }, D.gift);
    });
    // milk: leche con galletas para Santa
    D.milk = el('g', { opacity: have.has('milk') ? 1 : 0 }, g);
    el('ellipse', { cx: -215, cy: -4, rx: 70, ry: 14, fill: '#fff', stroke: '#c9c0b0', 'stroke-width': 3 }, D.milk);
    el('path', { d: 'M -250 -80 L -220 -80 L -224 -8 L -246 -8 Z', fill: '#fdfdfd', stroke: '#9fb4c8', 'stroke-width': 4 }, D.milk);
    el('path', { d: 'M -249 -64 L -221 -64 L -224 -8 L -246 -8 Z', fill: '#ffffff' }, D.milk);
    [[-190, -14], [-172, -24]].forEach(([cx, cy]) => { el('circle', { cx, cy, r: 18, fill: '#d9a066', stroke: '#9a6a36', 'stroke-width': 3 }, D.milk); [[-6, -4], [5, 3], [-2, 7]].forEach(([dx, dy]) => el('circle', { cx: cx + dx, cy: cy + dy, r: 3, fill: '#5a3a1c' }, D.milk)); });
    return { g, D };
  }
  function addXmasHat(head) {
    const h = el('g', { transform: 'translate(6,-52) rotate(12)' }, head);
    el('path', { d: 'M -62 8 Q 0 -150 70 -60 Q 40 -40 58 6 Z', fill: '#e63946', stroke: '#a51f2c', 'stroke-width': 4, 'stroke-linejoin': 'round' }, h);
    el('rect', { x: -70, y: -6, width: 136, height: 26, rx: 13, fill: '#fff', stroke: '#e3e3e3', 'stroke-width': 3 }, h);
    el('circle', { cx: 74, cy: -62, r: 17, fill: '#fff', stroke: '#e3e3e3', 'stroke-width': 3 }, h);
  }
  // llegada de Sherf al mapa de Navidad
  function sherfArrive(done) {
    const pup = puppy(L.fx, -200, 820, 0.7, 'sherf');
    SFX.puppies(5, 0.1);
    pup.moveTo(560, 800, 1600, () => {
      pup.happy(); fxHearts(560, 560, 6); SFX.fanfare();
      say(XMAS.arrive, { onend: () => later(400, () => { pup.moveTo(1800, 820, 1400, () => { done && done(); }); }) });
    });
  }
  SCREENS.xmasParty = function () {
    bgPark({ sky: '#1d2b55', ground: 700, grass: '#e9f1f7', grass2: '#d6e4ee', noSun: true });
    snow(L.scene, 50);
    const T = xmasTree(L.scene, 1330, 700, 1.15, new Set(['gift', 'gold', 'star', 'song', 'milk']));
    const team = ['main', ...S.friends.filter((c) => c !== 'main' && c !== 'sherf')];
    const sherf = puppy(L.scene, 300, 830, 0.8, 'sherf');
    const pack = team.map((c, i) => puppy(L.scene, 520 + i * 125, 850, 0.42, c));
    let pill = instruction('¡Fiesta de Navidad! Abre los regalos');
    const cardsG = el('g', {}, L.scene);
    SFX.fanfare(); sherf.happy();
    const cols = [['#e63946', '#ffd23f'], ['#3d8bd8', '#fff'], ['#3f9f6b', '#ffd23f'], ['#9c6ade', '#fff'], ['#f28c38', '#fff']];
    let opened = 0;
    WORDS.forEach((w, i) => {
      const x = 170 + i * 205, y = 450;
      const g = el('g', { transform: `translate(${x},${y})` }, L.scene);
      const bx = el('g', { cls: 'bob' }, g); bx.style.animationDelay = i * 0.25 + 's';
      const [c1, c2] = cols[i];
      el('rect', { x: -80, y: -60, width: 160, height: 130, rx: 12, fill: c1, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 4 }, bx);
      el('rect', { x: -12, y: -60, width: 24, height: 130, fill: c2 }, bx);
      const lid = el('g', {}, bx);
      el('rect', { x: -90, y: -90, width: 180, height: 38, rx: 10, fill: c1, stroke: 'rgba(0,0,0,.25)', 'stroke-width': 4 }, lid);
      el('rect', { x: -12, y: -90, width: 24, height: 38, fill: c2 }, lid);
      el('path', { d: 'M 0 -90 C -40 -140 -50 -92 0 -90 C 50 -92 40 -140 0 -90 Z', fill: c2, stroke: 'rgba(0,0,0,.2)', 'stroke-width': 3 }, lid);
      let gone = false;
      onTap(g, () => {
        if (gone) return; gone = true;
        tween(500, (k) => lid.setAttribute('transform', `translate(${60 * k},${-120 * k}) rotate(${40 * k})`), () => lid.remove());
        SFX.sparkle(); fxConfetti(x, y - 60, 26);
        const card = el('g', { transform: `translate(${x},${y - 160})` }, cardsG);
        const ci = el('g', { cls: 'pop-in' }, card);
        el('rect', { x: -95, y: -55, width: 190, height: 100, rx: 20, fill: '#fffdf6', stroke: C_GOLD, 'stroke-width': 5 }, ci);
        cursiveWord(ci, w, { cx: 0, baseline: 20, scale: 0.55, sw: 9, print: isPrint(w), maxAsc: 70 });
        say(w); SFX.yip(0.4); pack[i % pack.length] && pack[i % pack.length].hop();
        opened++;
        if (opened === WORDS.length) later(1600, skyStars);
      });
    });
    later(600, () => say(XMAS.gifts));
    function skyStars() {
      pill.remove(); pill = instruction('Toca las estrellas del cielo');
      tween(500, (k) => cardsG.setAttribute('opacity', 1 - k), () => cardsG.remove());
      say(XMAS.sky);
      const name = 'MILANA'.split('');
      let lit = 0;
      name.forEach((ch, i) => {
        const x = 300 + i * 150, y = 250 + (i % 2) * 40;
        const g = el('g', { transform: `translate(${x},${y})` }, L.fx);
        const inner = el('g', { cls: 'pulse' }, g);
        const s0 = star(inner, 0, 0, 44, '#fff5c4'); s0.setAttribute('stroke', '#ffd23f'); s0.setAttribute('stroke-width', 4);
        el('circle', { r: 70, fill: 'transparent' }, g);
        let on = false;
        onTap(g, () => {
          if (on) return; on = true; inner.setAttribute('class', '');
          SFX.tone(523 * Math.pow(2, i / 6), 0.3, 'triangle', 0.1);
          s0.remove();
          const s1 = star(inner, 0, -4, 70, '#ffd23f'); s1.setAttribute('opacity', 0.35);
          const t = el('text', { cls: 'pop-in', x: 0, y: 26, 'text-anchor': 'middle', 'font-size': 84, 'font-weight': 900, fill: '#ffd23f', stroke: '#b8860b', 'stroke-width': 3, text: ch }, inner);
          t.style.transformBox = 'fill-box'; t.style.transformOrigin = 'center';
          fxStars(x, y);
          lit++;
          if (lit === name.length) later(800, finale);
        });
      });
    }
    function finale() {
      S.xmasDone = true; save();
      pill.remove(); pill = instruction('¡Feliz Navidad, Milana!');
      say(XMAS.name, { onend: () => later(300, () => say(XMAS.final)) });
      jingle(0.2); later(3400, () => jingle(0));
      sherf.trick('bailar'); pack.forEach((pp, i) => later(i * 150, () => pp.trick('bailar')));
      for (let k = 0; k < 8; k++) later(k * 700, () => { const fx = 250 + Math.random() * 1100, fy = 250 + Math.random() * 200; fxConfetti(fx, fy, 30); fxStars(fx, fy); });
      later(9000, () => {
        say(XMAS.proud);
        const b = button(L.fx, { x: 800, y: 830, w: 320, h: 100, label: 'Terminar', fs: 40, onTap: () => go('close') });
        b.querySelector('.press').classList.add('pulse');
      });
    }
  };
  // ================================================================== JUEGO ESPECIAL: LA FIESTA DE LA LATA
  const LT = {
    intro: '¡Hoy es un día especial, Milana! Vamos a jugar con la palabra lata.',
    open: 'Esta es una lata. Toca la tapita para abrirla.',
    opened: '¡Pssst! En las latas vienen los refrescos y los jugos. ¡Qué rico!',
    next: 'Toca la flecha para seguir.',
    find: '¿Cuál es la lata? Tócala.',
    findOk: '¡Sí! ¡Esa es la lata!',
    findAgain: '¡Otra vez! ¿Dónde está la lata?',
    findDone: '¡Muy bien! Ya sabes qué es una lata.',
    no: { botella: 'Esa es una botella. Busca la lata.', vaso: 'Ese es un vaso. Busca la lata.', caja: 'Esa es una cajita de jugo. Busca la lata.' },
    drums: 'La palabra lata tiene dos pedacitos: la... ta. Toca los tambores de lata: primero la, después ta.',
    drumOrder: 'Primero la, después ta.',
    drumOk: '¡La... ta! ¡Lata!',
    drumAgain: '¡Otra vez! la... ta.',
    letters: 'Ahora vamos a armar lata con letras. Toca la lata que tiene la ele.',
    want: { l: 'Toca la lata que tiene la ele.', a: 'Ahora busca la a.', t: 'Ahora busca la te.', a2: 'Y otra vez la a.' },
    wrong: 'Mmm, esa no. Mira la que brilla.',
    built: '¡Armaste lata!',
    write1: 'Escribe lata en cursiva. Cada vez que la escribas, ganas latas para la torre.',
    write2: 'Una vez más para ganar más latas.',
    hint1: 'Pon tu dedo en el punto verde y sigue la huellita.',
    won1: '¡Escribiste lata! Ganaste tres latas.',
    won2: '¡Ya tienes seis latas! Vamos a armar la torre.',
    tower: '¡Hora del premio! Toca una lata para lanzar la pelota y tumbar la torre.',
    pum: '¡Pum! Quedan latas. ¡Lanza otra vez!',
    allDown: '¡Tumbaste todas las latas!',
    finale: '¡Eres una campeona, Milana! Mañana en el cole ya sabes: lata se escribe ele, a, te, a.',
    special: '¡Hay juegos nuevos! Ahora puedes jugar con todas tus palabras. Toca la lata dorada.',
  };
  const LT_NAME = { l: 'ele', a: 'a', t: 'te', m: 'eme', s: 'ese', o: 'o' };
  function lataPup() { return S.friends.includes('sherf') ? 'sherf' : S.friends.includes('luna') ? 'luna' : S.friends.includes('bingo') ? 'bingo' : S.friends.includes('coco') ? 'coco' : 'canela'; }
  SFX.fizz = function () {
    if (!S.sound) return; const c = ac(); if (!c) return;
    const t = c.currentTime, len = Math.floor(c.sampleRate * 0.9);
    const buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / len, 1.6) * (j < 600 ? j / 600 : 1);
    const src = c.createBufferSource(); src.buffer = buf;
    const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 3200;
    const g = c.createGain(); g.gain.value = 0.32;
    src.connect(f); f.connect(g); g.connect(c.destination); src.start(t);
    SFX.tone(1400, 0.05, 'square', 0.05);
  };
  SFX.clank = function (delay) {
    [1250, 2730, 3900].forEach((fq, i) => SFX.tone(fq * (0.9 + Math.random() * 0.2), 0.32 - i * 0.07, 'sine', 0.09 - i * 0.02, delay || 0));
    SFX.tone(420, 0.12, 'triangle', 0.08, delay || 0);
  };
  SFX.drum = function (hi) {
    if (!S.sound) return; const c = ac(); if (!c) return;
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(hi ? 300 : 210, t); o.frequency.exponentialRampToValueAtTime(hi ? 140 : 90, t + 0.25);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.4);
    SFX.clank(0.0);
  };
  // lata dibujada (y = base de la lata)
  function canShape(parent, x, y, sc, o) {
    o = o || {};
    const g = el('g', { transform: `translate(${x},${y}) scale(${sc})` }, parent);
    const inner = el('g', {}, g);
    const col = o.color || '#e63946';
    el('ellipse', { cx: 0, cy: -10, rx: 60, ry: 12, fill: '#9aa6b1' }, inner);
    el('rect', { x: -60, y: -180, width: 120, height: 170, rx: 12, fill: col }, inner);
    el('rect', { x: -46, y: -168, width: 13, height: 146, rx: 6, fill: 'rgba(255,255,255,.28)' }, inner);
    el('ellipse', { cx: 0, cy: -180, rx: 60, ry: 14, fill: '#d5dce2', stroke: '#aab4bd', 'stroke-width': 4 }, inner);
    el('ellipse', { cx: 10, cy: -182, rx: 16, ry: 5, fill: '#aab4bd' }, inner);
    const lab = el('g', { transform: 'translate(0,-95)' }, inner);
    if (o.letter || o.label) {
      el('circle', { r: 50, fill: '#fff' }, lab);
      if (o.letter) cursiveWord(lab, o.letter, { cx: 0, baseline: o.print ? 26 : /[ltdfk]/.test(o.letter) ? 30 : 20, scale: 0.62, sw: 10, tail: false, print: !!o.print, maxAsc: 78 });
      if (o.label) cursiveWord(lab, o.label, { cx: 0, baseline: /[ltdfk]/.test(o.label) ? 30 : 20, scale: 0.5, sw: 9, maxAsc: 74 });
    } else {
      el('path', { d: 'M -60 -10 C -30 -40 30 20 60 -10 L 60 26 C 30 56 -30 -4 -60 26 Z', fill: '#fff' }, lab);
      el('circle', { cx: 0, cy: 10, r: 16, fill: '#ff9f1c' }, lab);
    }
    return { g, inner, x, y, sc };
  }
  function objPic(parent, kind, x, y, sc, col) {
    if (kind === 'lata') return canShape(parent, x, y, sc).g;
    const g = el('g', { transform: `translate(${x},${y}) scale(${sc})` }, parent);
    if (kind === 'botella') {
      el('path', { d: 'M -18 -250 h36 v50 c0 30 42 40 42 90 v96 q0 14 -14 14 h-92 q-14 0 -14 -14 v-96 c0 -50 42 -60 42 -90 z', fill: '#5fbf7a', stroke: '#3c8f55', 'stroke-width': 5 }, g);
      el('rect', { x: -22, y: -268, width: 44, height: 22, rx: 6, fill: '#e25555' }, g);
      el('rect', { x: -42, y: -100, width: 84, height: 54, rx: 8, fill: '#fff6d0' }, g);
      el('rect', { x: -30, y: -160, width: 10, height: 130, rx: 5, fill: 'rgba(255,255,255,.35)' }, g);
    } else if (kind === 'vaso') {
      el('path', { d: 'M -64 -200 L 64 -200 L 50 0 L -50 0 Z', fill: 'rgba(205,232,250,.8)', stroke: '#8fb8d6', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
      el('path', { d: 'M -58 -130 L 58 -130 L 50 -4 L -50 -4 Z', fill: col || '#8fd0f5' }, g);
      el('ellipse', { cx: 0, cy: -130, rx: 58, ry: 8, fill: col ? '#c9733a' : '#b5e2fb' }, g);
      if (col) for (let i = 0; i < 6; i++) el('circle', { cx: -30 + (i * 23) % 60, cy: -20 - i * 18, r: 5, fill: 'rgba(255,255,255,.6)' }, g);
    } else if (kind === 'caja') {
      el('path', { d: 'M 20 -250 L 34 -250 L 34 -190', fill: 'none', stroke: '#ff6fa5', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
      el('rect', { x: -60, y: -200, width: 120, height: 200, rx: 8, fill: '#ffb03b', stroke: '#e08a12', 'stroke-width': 5 }, g);
      el('path', { d: 'M -60 -200 L -40 -224 L 60 -224 L 60 -200 Z', fill: '#ffc871', stroke: '#e08a12', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
      el('circle', { cx: 0, cy: -100, r: 34, fill: '#fff' }, g);
      el('circle', { cx: 0, cy: -100, r: 22, fill: '#ff8a1c' }, g);
    }
    return g;
  }
  function lataDots(step) {
    const g = el('g', { transform: 'translate(1270,76)' }, L.scene);
    for (let i = 0; i < 6; i++) {
      const c = el('g', { transform: `translate(${i * 46},26) scale(.26)` }, g);
      const k = canShape(c, 0, 0, 1, { color: i < step ? C_GOLD : i === step ? C_ORANGE : '#cfc4ad' });
      if (i > step) k.g.setAttribute('opacity', 0.55);
    }
  }
  function nextArrow(fn) {
    const b = button(L.scene, { x: 1400, y: 800, w: 200, h: 120, fill: C_GREEN, icon: 'play', onTap: fn });
    b.querySelector('.press').classList.add('pulse');
    return b;
  }
  function lataBar(repeatText) {
    const g = el('g', {}, L.scene);
    button(g, { x: 120, y: 820, w: 150, h: 110, fill: C_BLUE, icon: 'speaker', onTap: () => say(repeatText()) });
    button(g, { x: 290, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.85)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('juegos') });
  }
  function lataTitle() {}
  // ================================================================== JUEGOS DE PALABRAS (como la fiesta de la lata, para todas)
  const WG = {
    mesa: { the: 'la mesa', show: 'Esta es una mesa.', desc: '¡Una mesa! Ahí comemos y hacemos las tareas.', syl: ['me', 'sa'] },
    'mamá': { the: 'mamá', show: 'Esta es mamá.', desc: '¡Mamá! La que nos cuida y nos quiere mucho.', syl: ['ma', 'má'] },
    misa: { the: 'la misa', show: 'Esta es la iglesia, donde vamos a misa.', desc: '¡La misa! Ahí vamos con la familia a rezar y a cantar.', syl: ['mi', 'sa'] },
    hat: { the: 'hat', show: 'Este es hat.', desc: 'Hat quiere decir sombrero. ¡Se pone en la cabeza!', syl: ['hat'] },
    bag: { the: 'bag', show: 'Este es bag.', desc: 'Bag quiere decir bolso. Ahí guardamos nuestras cosas.', syl: ['bag'] },
    bed: { the: 'bed', show: 'Esta es bed.', desc: 'Bed quiere decir cama. ¡Ahí dormimos!', syl: ['bed'] },
    hot: { the: 'hot', show: 'Esto es hot.', desc: 'Hot quiere decir caliente. ¡Cuidado, que quema!', syl: ['hot'] },
    red: { the: 'red', show: 'Mira este color: es red.', syl: ['red'] },
    arm: { the: 'arm', show: 'Este es arm.', syl: ['arm'] },
    leg: { the: 'leg', show: 'Esta es leg.', syl: ['leg'] },
    hand: { the: 'hand', show: 'Esta es hand.', syl: ['hand'] },
    gift: { the: 'gift', show: 'Este es gift.', syl: ['gift'] },
    gold: { the: 'gold', show: 'Mira cómo brilla: es gold.', syl: ['gold'] },
    star: { the: 'star', show: 'Esta es star.', syl: ['star'] },
    song: { the: 'song', show: 'Escucha: esto es song.', syl: ['song'] },
    milk: { the: 'milk', show: 'Esta es milk.', syl: ['milk'] },
    sol: { the: 'el sol', show: 'Este es el sol.', syl: ['sol'] },
    lata: { the: 'la lata', show: 'Esta es una lata.', syl: ['la', 'ta'] },
    lima: { the: 'la lima', show: 'Esta es una lima.', syl: ['li', 'ma'] },
    moto: { the: 'la moto', show: 'Esta es una moto.', syl: ['mo', 'to'] },
    toma: { the: 'toma', show: 'Mira: le están dando un jugo.', syl: ['to', 'ma'] },
  };
  const PIC_IS = {
    mesa: 'Esa es una mesa.', 'mamá': 'Esa es mamá.', misa: 'Esa es la iglesia.', sol: 'Ese es el sol.', lata: 'Esa es una lata.',
    lima: 'Esa es una lima.', moto: 'Esa es una moto.', toma: 'Ese es un vaso de jugo.', botella: 'Esa es una botella.', vaso: 'Ese es un vaso.', caja: 'Esa es una cajita de jugo.',
    hat: 'Ese es hat, el sombrero.', bag: 'Ese es bag, el bolso.', bed: 'Esa es bed, la cama.', hot: 'Ese es hot, caliente.',
    gift: 'Ese es gift, el regalo.', gold: 'Ese es gold, el oro.', star: 'Esa es star, la estrella.', song: 'Esa es song, la canción.', milk: 'Esa es milk, la leche.',
    red: 'Ese es red, rojo.', arm: 'Ese es arm, el brazo.', leg: 'Esa es leg, la pierna.', hand: 'Esa es hand, la mano.',
  };
  const LETTER_NAME = { f: 'efe', k: 'ka', r: 'erre', n: 'ene', l: 'ele', a: 'a', t: 'te', m: 'eme', s: 'ese', o: 'o', e: 'e', i: 'i', h: 'hache', b: 'be', d: 'de', g: 'ge', 'á': 'a con tilde' };
  const ES_PICS = ['mesa', 'mamá', 'misa', 'sol', 'lata', 'lima', 'moto', 'toma', 'botella', 'vaso', 'caja'];
  const EN_PICS = ['hat', 'bag', 'bed', 'hot', 'red', 'arm', 'leg', 'hand', 'gift', 'gold', 'star', 'song', 'milk'];
  function wgDesc(w) { return WG[w].desc || (lessonOf(w).pics || {})[w]; }
  function wgFinds(w) {
    if (w === 'lata') return [['botella', 'lata', 'caja', 'vaso'], ['vaso', 'caja', 'botella', 'lata'], ['lata', 'vaso', 'caja', 'botella']];
    const pool = (EN_WORDS.has(w) ? EN_PICS : ES_PICS).filter((k) => k !== w);
    const out = [];
    for (let r = 0; r < 3; r++) {
      const d = [0, 1, 2].map((j) => pool[(r * 3 + j * (EN_WORDS.has(w) ? 1 : 2) + w.length) % pool.length]);
      const uniq = Array.from(new Set(d)); while (uniq.length < 3) uniq.push(pool.find((k) => !uniq.includes(k)));
      uniq.splice((r * 2 + 1) % 4, 0, w);
      out.push(uniq);
    }
    return out;
  }
  function wgLetters(w) {
    const t = Array.from(w);
    if (w === 'lata') return ['a', 'm', 't', 'l', 's', 'a'];
    const pool = (isPrint(w) ? ['h', 'b', 'd', 't', 'o', 'e', 'a', 'g', 'r', 'n', 'm', 'l', 'i', 's', 'k', 'f'] : EN_WORDS.has(w) ? ['d', 't', 'o', 'e', 'a', 'g', 'r', 'n', 'm', 'l', 'i', 's', 'k', 'f'] : ['m', 's', 'l', 't', 'o', 'e', 'i', 'a']).filter((c) => !t.includes(c) && !(c === 'a' && t.includes('á')));
    const all = t.concat(pool.slice(0, 6 - t.length));
    // mezcla fija (siempre igual para cada palabra)
    let h = 7; Array.from(w).forEach((c) => (h = (h * 31 + c.charCodeAt(0)) % 997));
    for (let i = all.length - 1; i > 0; i--) { h = (h * 17 + 11) % 997; const j = h % (i + 1); [all[i], all[j]] = [all[j], all[i]]; }
    return all;
  }
  function liftText(word) {
    const ty = modFor(word).build(word).lifts.map((l) => l.type);
    if (!ty.length) return null;
    const parts = [];
    if (ty.includes('dot')) parts.push('el puntito de la i');
    if (ty.includes('accent')) parts.push('la rayita de la a');
    if (ty.includes('cross')) parts.push('la rayita de la t');
    return 'Ahora ' + parts.join(' y ') + '. Toca ' + (ty.length > 1 ? 'las mariposas.' : 'la mariposa.');
  }
  // todas las frases de un juego (para la voz grabada)
  function GT(w) {
    const W = WG[w], t = Array.from(w), nm = (c) => LETTER_NAME[c] || c, sy = W.syl;
    const want = t.map((c, k) => k === 0 ? `Toca la lata que tiene la ${nm(c)}.` : t.slice(0, k).includes(c) ? `Y otra vez la ${nm(c)}.` : `Ahora busca la ${nm(c)}.`);
    const T = {
      intro: w === 'lata' ? LT.intro + ' ' + LT.open : `¡Vamos a jugar con la palabra ${w}! ${W.show} Toca el dibujo.`,
      desc: wgDesc(w), next: LT.next,
      find: `Toca el dibujo de ${W.the}.`, findAgain: `¡Otra vez! Toca el dibujo de ${W.the}.`,
      findOk: `¡Sí! ¡Encontraste ${W.the}!`, findDone: `¡Sí! ¡Encontraste ${W.the}! ¡Muy bien! Ya sabes qué es ${w}.`,
      busca: `Busca ${W.the}.`,
      letters: `Ahora vamos a armar ${w} con letras. ${want[0]}`, want,
      wrongs: want.map((x, k) => `Mmm, esa no. Busca la ${nm(t[k])}.`), wrong: LT.wrong,
      names: t.map(nm), spell: spell(w), built: `¡Armaste ${w}!`,
      write: `Escribe ${w}${isPrint(w) ? '' : ' en cursiva'}. Cada vez que la escribas, ganas latas para la torre.`,
      hint1: LT.hint1, won: '¡Ganaste dos latas! Ahora la otra.', wonLast: '¡Ganaste dos latas! Ahora la última.', won2: LT.won2,
      tower: LT.tower, pum: LT.pum, allDown: LT.allDown,
      finale: `¡Eres una campeona, Milana! Ya sabes: ${w} se escribe ${t.map(nm).join(', ')}.`,
    };
    if (liftText(w)) T.lift = liftText(w);
    if (sy.length > 1) Object.assign(T, {
      sylls: sy,
      drums: `La palabra ${w} tiene dos pedacitos: ${sy[0]}... ${sy[1]}. Toca los tambores de lata: primero ${sy[0]}, después ${sy[1]}.`,
      drumOrder: `Primero ${sy[0]}, después ${sy[1]}.`,
      drumOk: `¡${sy[0][0].toUpperCase() + sy[0].slice(1)}... ${sy[1]}! ¡${w[0].toUpperCase() + w.slice(1)}!`,
      drumAgain: `¡Otra vez! ${sy[0]}... ${sy[1]}.`,
    });
    return T;
  }
  function anyPic(parent, k, x, cy, sc) {
    if (['botella', 'vaso', 'caja', 'lata'].includes(k)) return objPic(parent, k, x, cy + 115 * sc, sc);
    return wordPic(parent, k, x, cy, sc);
  }
  function wordLabel(parent, w, x, baseline, sc) {
    return cursiveWord(parent, w, { cx: x, baseline, scale: sc, sw: 10, print: isPrint(w), maxAsc: 130 * sc });
  }
  SCREENS.lata = function (arg) { go('juego', Object.assign({ word: 'lata' }, arg || {})); };
  SCREENS.juego = function (arg) {
    arg = arg || {};
    S.specials = S.specials || {};
    const w = arg.word || 'lata';
    let step = arg.step || 0;
    if (step === 2 && WG[w].syl.length < 2) step = 3;
    GSTEPS[step](w, arg, GT(w));
  };
  const gGo = (w, step, extra) => go('juego', Object.assign({ word: w, step }, extra || {}));
  const GSTEPS = [
    // 0 · ¿Qué es?
    function (w, arg, T) {
      if (w === 'lata') return LATA_STEP0();
      bgPark({ noSun: true }); lataDots(0);
      const pup = puppy(L.scene, 330, 820, 0.6, lataPup());
      const pg = el('g', { transform: 'translate(800,420)' }, L.scene);
      const pin = el('g', {}, pg);
      anyPic(pin, w, 0, 0, 1.45);
      const ring = el('circle', { r: 250, fill: 'rgba(255,255,255,.01)', stroke: C_ORANGE, 'stroke-width': 8, 'stroke-dasharray': '18 14', cls: 'pulse' }, pg);
      let seen = false, text = T.intro;
      onTap(pg, () => {
        if (seen) return; seen = true; ring.remove();
        restartClass(pin, 'bounce1'); fxStars(800, 300); pup.happy(); SFX.puppies(3, 0.3);
        later(700, () => { const lb = el('g', { cls: 'fade-in' }, L.scene); wordLabel(lb, w, 800, 800, 0.9); });
        text = T.desc;
        say(T.desc, { onend: () => later(400, () => { nextArrow(() => gGo(w, 1)); say(T.next); }) });
        later(9000, () => { if (!L.scene.querySelector('.pulse')) nextArrow(() => gGo(w, 1)); });
      });
      instruction('Toca el dibujo');
      lataBar(() => text);
      later(400, () => say(T.intro));
    },
    // 1 · Encuentra el dibujo
    function (w, arg, T) {
      const round = arg.round || 0;
      bgPark({ noSun: true }); lataDots(1);
      const pup = puppy(L.scene, 1440, 880, 0.45, lataPup());
      const ord = wgFinds(w)[round % 3];
      let done = false, miss = 0;
      const cards = ord.map((k, i) => {
        const x = 260 + i * 360;
        const g = el('g', { transform: `translate(${x},0)` }, L.scene);
        const inner = el('g', {}, g);
        const bg = el('rect', { x: -150, y: 250, width: 300, height: 480, rx: 34, fill: 'rgba(255,255,255,.85)', stroke: '#e1d6c0', 'stroke-width': 4 }, inner);
        anyPic(inner, k, 0, 490, ['botella', 'vaso', 'caja', 'lata'].includes(k) ? 1.15 : 0.82);
        onTap(g, () => {
          if (done) return;
          if (k === w) {
            done = true; bg.setAttribute('stroke', C_GOLD); bg.setAttribute('stroke-width', 10);
            restartClass(inner, 'bounce1'); fxStars(x, 480); pup.happy(); SFX.puppies(3, 0.2);
            const last = round >= 2;
            const nx = () => last ? gGo(w, 2) : gGo(w, 1, { round: round + 1 });
            say(last ? T.findDone : T.findOk, { onend: () => later(500, nx) });
            later(last ? 9000 : 5000, () => { if (current === 'juego') nx(); });
          } else {
            miss++; restartClass(inner, 'shake'); pup.confused();
            say(w === 'lata' && LT.no[k] ? LT.no[k] : PIC_IS[k]); if (!(w === 'lata' && LT.no[k])) say(T.busca, { queue: true });
            if (miss >= 2) cards.forEach((c) => { if (c.k === w) c.bg.setAttribute('class', 'glow'); });
          }
        });
        return { k, bg };
      });
      instruction('Toca el dibujo de ' + w);
      lataBar(() => T.find);
      later(400, () => say(round ? T.findAgain : T.find));
    },
    // 2 · Tambores (palabras de dos sílabas)
    function (w, arg, T) {
      const round = arg.round || 0;
      bgPark({ noSun: true }); lataDots(2);
      const pup = puppy(L.scene, 410, 870, 0.5, lataPup());
      const word = el('g', {}, L.scene);
      const [s0, s1] = T.sylls;
      let seq = [], done = false;
      [s0, s1].forEach((sy, i) => {
        const x = 620 + i * 420;
        const c = canShape(L.scene, x, 700, 2.1, { label: sy, color: i ? C_BLUE : C_PURPLE });
        el('rect', { x: -66, y: -200, width: 132, height: 210, fill: 'transparent' }, c.g);
        onTap(c.g, () => {
          if (done) return;
          SFX.drum(i === 1); restartClass(c.inner, 'a-hop'); pup.hop();
          say(sy);
          seq.push(i);
          if (seq.length === 1 && i !== 0) { seq = []; later(500, () => say(T.drumOrder)); return; }
          if (seq.length === 2) {
            if (seq[1] === 1) {
              done = true;
              later(600, () => {
                wordLabel(word, w, 830, 250, 0.9);
                word.style.transformOrigin = '830px 200px'; word.setAttribute('class', 'pop-in');
                fxConfetti(830, 220, 30); pup.happy();
                const last = round >= 1;
                const nx = () => last ? gGo(w, 3) : gGo(w, 2, { round: 1 });
                say(T.drumOk, { onend: () => later(700, nx) });
                later(7000, () => { if (current === 'juego') nx(); });
              });
            } else { seq = []; later(500, () => say(T.drumOrder)); }
          }
        });
      });
      instruction(`Toca: primero  ${s0}  ·  después  ${s1}`);
      lataBar(() => T.drums);
      later(400, () => say(round ? T.drumAgain : T.drums));
    },
    // 3 · Arma la palabra con letras
    function (w, arg, T) {
      bgPark({ noSun: true }); lataDots(3);
      const pup = puppy(L.scene, 1460, 880, 0.42, lataPup());
      const target = Array.from(w), n = target.length, PR = isPrint(w);
      const slots = target.map((ch, i) => {
        const x = 800 - ((n - 1) / 2) * 170 + i * 170;
        const r = el('rect', { x: x - 75, y: 170, width: 150, height: 150, rx: 26, fill: 'rgba(255,255,255,.7)', stroke: '#d9cdb2', 'stroke-width': 4, 'stroke-dasharray': '12 10' }, L.scene);
        return { x, r };
      });
      const letters = wgLetters(w);
      let k = 0, miss = 0, done = false;
      const want = () => T.want[k];
      const cols = ['#e63946', '#3d8bd8', '#9c6ade', '#3f9f6b', '#f28c38', '#e86a7a'];
      const cans = letters.map((ch, i) => {
        const x = 800 - ((letters.length - 1) / 2) * 228 + i * 228;
        const c = canShape(L.scene, x, 720, 1.25, { letter: ch, print: PR, color: cols[i % 6] });
        el('rect', { x: -66, y: -200, width: 132, height: 210, fill: 'transparent' }, c.g);
        const o = { ch, c, x, used: false };
        onTap(c.g, () => {
          if (done || o.used) return;
          if (ch === target[k]) {
            o.used = true; cans.forEach((q) => q.c.inner.setAttribute('class', ''));
            SFX.clank(); say(T.names[k]);
            const sl = slots[k]; k++; miss = 0;
            const sx = x, sy = 720, ex = sl.x, ey = 312;
            tween(500, (t) => { const e = 1 - Math.pow(1 - t, 3); c.g.setAttribute('transform', `translate(${sx + (ex - sx) * e},${sy + (ey - sy) * e - Math.sin(t * Math.PI) * 120}) scale(${1.25 - 0.55 * e})`); });
            sl.r.setAttribute('stroke', C_GOLD); sl.r.setAttribute('stroke-dasharray', '');
            if (k === n) {
              done = true;
              later(900, () => {
                pup.happy(); fxConfetti(800, 260, 36); SFX.puppies(5, 0.2);
                cursiveWord(L.scene, w, { cx: 800, baseline: 520, scale: 1.1, sw: 12, print: PR, maxAsc: 150 });
                say(T.spell, { onend: () => say(T.built, { onend: () => later(600, () => gGo(w, 4)) }) });
                later(11000, () => { if (current === 'juego') gGo(w, 4); });
              });
              cans.forEach((q) => { if (!q.used) tween(400, (t) => q.c.g.setAttribute('opacity', 1 - t)); });
            } else later(700, () => say(want()));
          } else {
            miss++; restartClass(c.inner, 'shake'); pup.confused();
            say(miss >= 2 ? T.wrong : T.wrongs[k]);
            if (miss >= 2) cans.forEach((q) => { if (!q.used && q.ch === target[k]) q.c.inner.setAttribute('class', 'glow'); });
          }
        });
        return o;
      });
      instruction('Arma ' + w + ': ' + target.join(' · '));
      lataBar(want);
      later(400, () => say(T.letters));
    },
    // 4 · Escribe la palabra tres veces (cada vez gana dos latas)
    function (w, arg, T) {
      bgPlain('#f3efe6'); lataDots(4);
      instruction(`Repasa ${w} tres veces`);
      const shelf = el('g', {}, L.scene);
      for (let i = 0; i < 6; i++) canShape(shelf, 700 + i * 80, 860, 0.42, { color: '#d8cfbd' });
      let hint = 0, fin = false;
      const idleHint = () => {
        hint++;
        if (hint === 1) { say(T.hint1); tb.pulsePaw(); armIdle(10000, idleHint); }
        else { say('Mira cómo se hace.'); tb.demo(() => armIdle(14000, idleHint)); }
      };
      function dropCans(round) {
        SFX.fanfare(); fxConfetti(110 + 460 * (round + 0.5), 500, 40);
        for (let i = 0; i < 2; i++) {
          const idx = round * 2 + i, tx = 700 + idx * 80;
          const g = el('g', {}, L.fx);
          const c = canShape(g, tx, 300, 0.42, { color: C_GOLD });
          setTimeout(() => tween(600, (t) => c.g.setAttribute('transform', `translate(${tx},${300 + 560 * t * t}) scale(.42)`), () => SFX.clank()), 300 + i * 350);
        }
      }
      const tb = traceBoard(w, {
        onActivity: () => armIdle(10000, idleHint),
        onLift: () => { if (T.lift) say(T.lift); },
        onHalf: (i, last) => { dropCans(i); later(1600, () => say(last ? T.wonLast : T.won)); armIdle(14000, idleHint); },
        onDone: () => {
          if (fin) return; fin = true; stopIdle();
          dropCans(2);
          later(1600, () => say(T.won2, { onend: () => later(700, () => gGo(w, 5)) }));
          later(9000, () => { if (current === 'juego') gGo(w, 5); });
        },
      });
      const g = el('g', {}, L.scene);
      button(g, { x: 120, y: 820, w: 150, h: 110, fill: C_BLUE, icon: 'speaker', onTap: () => say(T.write) });
      button(g, { x: 290, y: 820, w: 150, h: 110, fill: '#fff', stroke: '#e3d6bf', icon: 'help', iconColor: C_ORANGE, onTap: () => { hint = 1; idleHint(); } });
      button(g, { x: 440, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.85)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('juegos') });
      armIdle(12000, idleHint);
      later(400, () => say(T.write));
    },
    // 5 · Premio: tumba latas
    function (w, arg, T) {
      bgPark({ ground: 700, noSun: true }); lataTitle(); lataDots(5);
      el('rect', { x: 820, y: 700, width: 560, height: 30, rx: 10, fill: '#b7895a' }, L.scene);
      el('rect', { x: 850, y: 730, width: 22, height: 120, fill: '#9a6f45' }, L.scene);
      el('rect', { x: 1328, y: 730, width: 22, height: 120, fill: '#9a6f45' }, L.scene);
      const coat = lataPup();
      const pup = puppy(L.scene, 330, 820, 0.7, coat);
      const cols = ['#e63946', '#3d8bd8', '#9c6ade', '#3f9f6b', '#f28c38', '#e86a7a'];
      const W = 124, H = 168, sc = 0.85, cx0 = 1100;
      const cans = [];
      [[0, 3], [1, 2], [2, 1]].forEach(([r, n]) => {
        for (let i = 0; i < n; i++) {
          const x = cx0 - ((n - 1) * W) / 2 + i * W, y = 700 - r * H;
          const c = canShape(L.scene, x, y, sc, { color: cols[cans.length] });
          cans.push({ r, i, x, y, c, down: false });
        }
      });
      const at = (r, i) => cans.find((q) => q.r === r && q.i === i);
      let throwing = false, throws = 0, over = false;
      function knock(q, dir, delay) {
        if (q.down) return; q.down = true;
        setTimeout(() => {
          SFX.clank();
          const tx = Math.min(1320, Math.max(900, q.x + dir * (40 + Math.random() * 200))), rot = dir * (80 + Math.random() * 30) * (Math.random() < 0.5 ? 1 : -1), y0 = q.y, yE = 862 + Math.random() * 20;
          tween(900, (t) => q.c.g.setAttribute('transform', `translate(${q.x + (tx - q.x) * t},${y0 + (yE - y0) * t * t - Math.sin(t * Math.PI) * 80}) rotate(${rot * t}) scale(${sc})`));
        }, delay);
        // las de arriba se caen
        [at(q.r + 1, q.i - 1), at(q.r + 1, q.i)].forEach((u) => { if (u) knock(u, dir, delay + 160); });
      }
      function throwAt(q) {
        if (throwing || over) return; throwing = true; throws++;
        pup.play('a-hop');
        const ball = el('circle', { r: 26, fill: C_BLUE, stroke: '#2a6db0', 'stroke-width': 4 }, L.fx);
        const sx = 420, sy = 640, ex = q.x, ey = q.y - 100;
        tween(560, (t) => { ball.setAttribute('cx', sx + (ex - sx) * t); ball.setAttribute('cy', sy + (ey - sy) * t - Math.sin(t * Math.PI) * 220); }, () => {
          knock(q, 1, 0);
          // también empuja a la vecina de su fila
          const nb = at(q.r, q.i + 1); if (nb && Math.random() < 0.6) knock(nb, 1, 120);
          tween(500, (t) => { ball.setAttribute('cx', ex + 200 * t); ball.setAttribute('cy', ey + 300 * t * t); }, () => ball.remove());
          later(1300, () => {
            throwing = false;
            if (cans.every((c) => c.down)) celebrate();
            else say(T.pum);
          });
        });
      }
      cans.forEach((q) => { el('rect', { x: -66, y: -200, width: 132, height: 210, fill: 'transparent' }, q.c.g); onTap(q.c.g, () => { if (!q.down) throwAt(q); }); });
      function celebrate() {
        over = true;
        S.specials = S.specials || {}; S.specials[w] = (S.specials[w] || 0) + 1; save();
        SFX.fanfare(); fxConfetti(800, 300, 50); pup.happy(); SFX.puppies(8, 0.3);
        const team = ['main', ...S.friends.filter((c) => c !== 'main' && c !== coat)];
        team.forEach((c, i) => { const p = puppy(L.scene, -150, 860, 0.42, c); p.moveTo(560 + i * 150, 860, 1200 + i * 200, () => p.happy()); });
        say(T.allDown, { onend: () => later(300, () => say(T.finale)) });
        later(1500, () => {
          const card = el('g', { cls: 'pop-in' }, L.scene); card.style.transformOrigin = '1100px 380px';
          el('rect', { x: 840, y: 200, width: 520, height: 330, rx: 36, fill: '#fff', stroke: C_GOLD, 'stroke-width': 8 }, card);
          star(card, 1100, 250, 34, C_GOLD);
          cursiveWord(card, w, { cx: 1100, baseline: 430, scale: 0.9, sw: 12, print: isPrint(w), maxAsc: 120 });
          el('text', { x: 1100, y: 505, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 900, fill: '#7a5a20', text: Array.from(w).join(' · ') }, card);
        });
        later(4500, () => {
          button(L.scene, { x: 960, y: 640, w: 300, h: 100, label: 'Otra vez', fs: 38, fill: C_GREEN, onTap: () => gGo(w, 0) });
          const b = button(L.scene, { x: 1300, y: 640, w: 300, h: 100, label: 'Más palabras', fs: 34, onTap: () => go('juegos') });
          b.querySelector('.press').classList.add('pulse');
        });
      }
      instruction('Toca una lata para lanzar la pelota');
      lataBar(() => T.tower);
      later(400, () => say(T.tower));
    },
  ];
  function LATA_STEP0() {
      bgPark({ noSun: true }); lataTitle(); lataDots(0);
      const pup = puppy(L.scene, 330, 790, 0.62, lataPup());
      const can = canShape(L.scene, 800, 720, 2.3);
      const tapG = el('g', { transform: 'translate(800,300)' }, L.scene);
      const ring = el('circle', { r: 80, fill: 'rgba(255,255,255,.01)', stroke: C_ORANGE, 'stroke-width': 8, 'stroke-dasharray': '16 12', cls: 'pulse' }, tapG);
      let opened = false, text = LT.intro + ' ' + LT.open;
      const hitAll = el('rect', { x: 640, y: 260, width: 320, height: 470, fill: 'transparent' }, L.scene);
      const doOpen = () => {
        if (opened) return; opened = true; tapG.remove(); hitAll.remove();
        SFX.fizz(); pup.happy();
        // burbujas
        for (let i = 0; i < 26; i++) {
          const bx = 780 + Math.random() * 60, b = el('circle', { cx: bx, cy: 300, r: 6 + Math.random() * 12, fill: i % 3 ? '#fff' : '#ffd6a0', opacity: 0.9 }, L.fx);
          const dx = (Math.random() - 0.5) * 360, up = 160 + Math.random() * 200, dl = Math.random() * 500;
          setTimeout(() => tween(1100, (k) => { b.setAttribute('cx', bx + dx * k); b.setAttribute('cy', 300 - up * k); b.setAttribute('opacity', 0.9 * (1 - k)); }, () => b.remove()), dl);
        }
        later(900, () => {
          const l = el('g', { cls: 'pop-in' }, L.scene); l.style.transformOrigin = '360px 420px';
          objPic(l, 'vaso', 360, 520, 0.9, '#8a4a1c');
          el('text', { x: 360, y: 590, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 900, fill: C_INK, text: 'refresco' }, l);
          const r = el('g', { cls: 'pop-in' }, L.scene); r.style.transformOrigin = '1240px 420px';
          objPic(r, 'caja', 1240, 520, 0.9);
          el('text', { x: 1240, y: 590, 'text-anchor': 'middle', 'font-size': 40, 'font-weight': 900, fill: C_INK, text: 'jugo' }, r);
          pup.setPos(540, 870, 0.5);
        });
        text = LT.opened;
        say(LT.opened, { onend: () => later(400, () => { nextArrow(() => gGo('lata', 1)); say(LT.next); }) });
        later(9000, () => { if (!L.scene.querySelector('.pulse')) nextArrow(() => gGo('lata', 1)); });
      };
      onTap(tapG, doOpen); onTap(hitAll, doOpen);
      instruction('Toca la tapita para abrir la lata');
      lataBar(() => text);
      later(400, () => say(LT.intro + ' ' + LT.open));
    
  }
  // Menú de juegos de palabras
  SCREENS.juegos = function () {
    bgPark({ noSun: true });
    S.specials = S.specials || {};
    instruction('Escoge una palabra para jugar');
    LESSONS.forEach((l, r) => {
      const N5 = LESSONS.length > 4, y = N5 ? 200 + r * 141 : 222 + r * 172;
      el('text', { x: 90, y: y - 4, 'font-size': 30, 'font-weight': 900, fill: C_INK, text: l.name }, L.scene);
      el('text', { x: 90, y: y + 30, 'font-size': 24, 'font-weight': 800, fill: '#7a6a55', text: l.badge || (l.lang === 'en' ? 'Inglés' : 'Español') }, L.scene);
      l.words.forEach((w, i) => {
        const x = N5 ? 440 + i * 168 : 460 + i * 196;
        const g = el('g', { transform: `translate(${x},${y}) scale(${N5 ? 0.7 : 0.86})` }, L.scene);
        const inner = el('g', { cls: 'press' }, g);
        const played = S.specials[w];
        el('rect', { x: -100, y: -95, width: 200, height: 190, rx: 26, fill: '#fff', stroke: played ? C_GOLD : '#e1d6c0', 'stroke-width': played ? 7 : 4 }, inner);
        anyPic(inner, w, 0, -22, ['lata'].includes(w) ? 0.42 : 0.34);
        cursiveWord(inner, w, { cx: 0, baseline: 72, scale: 0.42, sw: 9, print: isPrint(w), maxAsc: 52 });
        if (played) star(inner, 76, -70, 20, C_GOLD);
        onTap(g, () => gGo(w, 0));
      });
    });
    button(L.scene, { x: 1480, y: 820, w: 110, h: 110, fill: 'rgba(255,255,255,.9)', icon: 'house', iconColor: '#7a6a55', onTap: () => go('map') });
    later(400, () => say('Escoge una palabra para jugar.'));
  };
  SCREENS.casita = function () {
    bgPlain('#fdebd3');
    el('rect', { x: 0, y: 640, width: 1600, height: 260, fill: '#e8c79a' }, L.bg);
    el('rect', { x: 0, y: 630, width: 1600, height: 14, fill: '#d6ae78' }, L.bg);
    instruction('Mi casita: toca un truco');
    // la manada
    const team = ['main', ...S.friends.filter((c) => c !== 'main')];
    const pups = {};
    const px = LESSONS.length > 4 ? [1335, 1175, 1480, 1250, 1540, 1405] : LESSONS.length > 3 ? [1110, 1290, 1530, 955, 1410] : [1180, 1370, 1510, 990, 1290];
    team.forEach((c, i) => { pups[c] = puppy(L.scene, px[i] || 1300, 800 + (i ? 15 : 0), i ? (LESSONS.length > 4 ? 0.46 : 0.52) : (LESSONS.length > 4 ? 0.64 : 0.72), c); });
    const compact = LESSONS.length > 2;
    LESSONS.forEach((l, r) => {
      const y = LESSONS.length > 4 ? 170 + r * 140 : LESSONS.length > 3 ? 192 + r * 172 : compact ? 200 + r * 195 : 260 + r * 250, cw = compact ? 176 : 200, gap = compact ? 18 : 26, x0 = 130;
      el('text', { x: x0 - 10, y: y - (LESSONS.length > 4 ? 58 : LESSONS.length > 3 ? 70 : compact ? 82 : 105), 'font-size': compact ? 21 : 24, 'font-weight': 900, fill: '#8a6236', text: `${l.title} · trucos de ${PUP_NAME[l.star] === 'tu perrito' ? 'tu perrito' : PUP_NAME[l.star]}` }, L.scene);
      const ch = LESSONS.length > 4 ? 96 : LESSONS.length > 3 ? 116 : compact ? 140 : 176;
      el('rect', { x: x0 - 10, y: y + ch / 2 + 4, width: l.words.length * (cw + gap), height: 14, rx: 6, fill: '#b7895a' }, L.scene);
      l.tricks.forEach((t, i) => {
        const w = l.words[i];
        const x = x0 + cw / 2 + i * (cw + gap);
        const got = S.progress[w].trick === t.id;
        const g = el('g', { transform: `translate(${x},${y})` }, L.scene);
        if (got) {
          el('rect', { x: -cw / 2, y: -ch / 2, width: cw, height: ch, rx: 20, fill: '#fff', stroke: C_GOLD, 'stroke-width': 5 }, g);
          el('text', { y: compact ? -38 : -50, 'text-anchor': 'middle', 'font-size': compact ? 19 : 23, 'font-weight': 900, fill: C_INK, text: t.name }, g);
          cursiveWord(g, w, { cx: 0, baseline: compact ? 42 : 45, scale: compact ? 0.34 : 0.42, sw: 9, print: isPrint(w) });
          onTap(g, () => { const pp = pups[l.star] || pups.main; pp.trick(t.id); say(`${PUP_NAME[l.star] === 'tu perrito' ? '' : PUP_NAME[l.star] + '. '}${t.name}. Palabra: ${w}.`); });
        } else {
          el('rect', { x: -cw / 2, y: -ch / 2, width: cw, height: ch, rx: 20, fill: 'rgba(255,255,255,.45)', stroke: '#d8c2a0', 'stroke-width': 4, 'stroke-dasharray': '12 10' }, g);
          const pw = el('g', { transform: compact ? 'scale(1.4)' : 'scale(1.8)', opacity: 0.35 }, g);
          pawShape(pw, '#b9a27e');
        }
      });
    });
    later(400, () => say('Esta es tu casita con tu manada. Toca un truco para verlo otra vez.'));
    button(L.scene, { x: 120, y: 820, w: 110, h: 110, fill: '#fff', icon: 'house', iconColor: C_ORANGE, onTap: () => go('map') });
  };

  // ================================================================== Área de papá
  function openGate() {
    hush();
    const n = 2 + Math.floor(Math.random() * 7);
    const choices = [n, (n + 3) % 9 + 1, (n + 5) % 9 + 1].sort(() => Math.random() - 0.5);
    panel.innerHTML = `<div class="pcard gate"><h2>Área de papá</h2><p class="sub">Toca el número <b style="font-size:22px">${n}</b> para entrar.</p>
      <div class="nums">${choices.map((c) => `<button class="pbtn" data-n="${c}">${c}</button>`).join('')}</div>
      <div class="prow" style="justify-content:center;margin-top:14px"><button class="pbtn" data-x="1">Volver al juego</button></div></div>`;
    panel.hidden = false;
    panel.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { if (+b.dataset.n === n) openPanel(); else closePanel(); }));
    panel.querySelector('[data-x]').addEventListener('click', closePanel);
  }
  function chip(v, kind) {
    if (v === null || v === undefined) return '<span class="c-none">—</span>';
    if (kind === 'lvl') return v === 0 ? '<span class="chip c-ok">Sola</span>' : `<span class="chip c-help">Con pista (nivel ${v})</span>`;
    if (kind === 'read') return { sola: '<span class="chip c-ok">La leyó sola</span>', ayuda: '<span class="chip c-help">Con ayuda</span>', luego: '<span class="chip c-later">Otro día</span>' }[v];
    if (kind === 'write') return { sola: '<span class="chip c-ok">Repasó sola</span>', pista: '<span class="chip c-help">Con pista</span>', demo: '<span class="chip c-help">Vio la demostración</span>' }[v];
    return v;
  }
  function openPanel() {
    const rows = LESSONS.map((l) => `<tr><td colspan="6" style="font-weight:800;padding-top:10px">${l.title} — ${l.lang === 'en' && !l.cursive ? 'imprenta' : 'cursiva Palmer'} · trucos de ${PUP_NAME[l.star]}${S.friends.includes(l.friend) ? ' · llegó ' + l.friendName : ''}</td></tr>` + l.words.map((w) => {
      const p = S.progress[w];
      const t = l.tricks.find((x) => x.id === p.trick);
      const pv = p.prev ? '<span class="chip c-ok">Hecho</span>' : null;
      return `<tr><td class="w">${w}</td><td>${pv || chip(p.find, 'lvl')}</td><td>${pv || chip(p.build, 'lvl')}</td><td>${pv || chip(p.read, 'read')}</td><td>${pv || chip(p.write, 'write')}</td><td>${t ? t.name : '<span class="c-none">—</span>'}</td></tr>`;
    }).join('')).join('');
    panel.innerHTML = `<div class="pcard"><h2>Área de papá</h2>
      <p class="sub">Manada: ${['main', ...S.friends].map((c) => c === 'main' ? 'su perrito' : PUP_NAME[c]).join(' · ')}. Calentamiento de la m: <b>${S.warmup ? 'hecho' : 'pendiente'}</b>.</p>
      <table><thead><tr><th>Palabra</th><th>Encontrar</th><th>Armar</th><th>Leer</th><th>Escribir</th><th>Truco</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="prow" style="margin-bottom:14px">
        <label class="ptog"><input type="checkbox" id="tSound" ${S.sound ? 'checked' : ''}> Sonidos y ladridos</label>
        <label class="ptog"><input type="checkbox" id="tVoice" ${S.voice ? 'checked' : ''}> Voz</label>
      </div>
      <div class="prow">
        <button class="pbtn pri" id="pClose">Volver al juego</button>
        <button class="pbtn" id="pMap">Ir al parque</button>
        <button class="pbtn" id="pReset">Repetir ${LES.name} (la manada se queda)</button>
      </div>
      <p class="pnote">El progreso se guarda en esta pizarra (aunque se cierre la página). La voz usa la del navegador; en la versión final irá grabada en español venezolano. Los ladridos son sonidos de prueba.</p></div>`;
    panel.hidden = false;
    panel.querySelector('#tSound').addEventListener('change', (e) => { S.sound = e.target.checked; save(); });
    panel.querySelector('#tVoice').addEventListener('change', (e) => { S.voice = e.target.checked; if (!S.voice) hush(); save(); });
    panel.querySelector('#pClose').addEventListener('click', closePanel);
    panel.querySelector('#pMap').addEventListener('click', () => { closePanel(); go('map'); });
    panel.querySelector('#pReset').addEventListener('click', () => {
      // Solo reinicia la misión activa. Nunca quita perritos de la manada.
      LES.words.forEach((w) => { S.progress[w] = blankWord(); });
      if (LES.warmup) S.warmup = false;
      save(); closePanel(); go('map');
    });
  }
  function closePanel() { panel.hidden = true; panel.innerHTML = ''; }

  // Evita menú contextual / zoom accidental en la pizarra
  stage.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('gesturestart', (e) => e.preventDefault());

  // Atajo de QA: #pantalla

  function lessonIntro(l) { return (l.intro || (l.lang === 'en' ? `${l.title.replace(' · ', '. ')}. Hoy vamos a aprender palabras en inglés con Canela.` : `${l.title.replace(' · ', '. ')}.`)) + ' Toca la huellita que brilla.'; }
  // Catálogo de todas las frases (para grabar la voz)
  function allPhrases() {
    const out = new Set();
    const sub = (t, star) => star === 'main' ? t : t.replace(/Tu perrito/g, PUP_NAME[star]).replace(/tu perrito/g, PUP_NAME[star]);
    const stars = ['main', 'canela', 'coco', 'bingo', 'sherf'];
    const add = (t, ss) => (ss || stars).forEach((st) => out.add(sub(t, st)));
    add('¡Hola, Milana! ¡Vamos a jugar!');
    add('Toca la huellita que brilla para la siguiente palabra.');
    add('Primero vamos a calentar con la letra m. Toca la huellita que brilla.');
    ['Ahora el puntito. Toca la mariposa.', '¡Ya conoces la m! ¡Muy bien!', '¡Muy bien!', 'Pon tu dedo en el punto verde y sigue a tu perrito.', 'Mira cómo se hace.',
      'Vamos a escribir la letra m en cursiva. Empieza en el punto verde, sube, y sigue a tu perrito.', 'Esta huellita va primero.', 'Esta letra va ahí.', 'Mira, así.',
      '¡Armaste la palabra!', '¡Las letras se dieron la mano!', 'Ahora léela con papá.', '¡Guau! ¡Tu perrito está feliz!',
      '¡Fiesta, Milana! Revienta los globos con tus palabras.', '¡Qué buena aventura, Milana! Tu perrito se va a descansar. Mañana te espera.',
      'Esta es tu casita con tu manada. Toca un truco para verlo otra vez.'].forEach((t) => add(t));
    WARM.slice(1).forEach((it) => add('Ahora unimos la m: ' + it + '.'));
    LESSONS.forEach((l) => {
      const ss = l.id === 'l1' ? ['main'] : l.id === 'l2' ? ['canela'] : l.id === 'l3' ? ['canela', 'coco'] : l.id === 'l5' ? ['sherf'] : ['canela', 'coco', 'bingo'];
      const W = l.words;
      add(`¡Terminaste las ${['', 'una', 'dos', 'tres', 'cuatro', 'cinco'][W.length]} palabras! Toca la estrella para la fiesta.`, ss);
      add(lessonIntro(l), ss);
      add(l.friendSay, ss);
      add('¡Qué orgullo! Milana leyó y escribió ' + W.slice(0, -1).join(', ') + ' y ' + W[W.length - 1] + '.', ss);
      l.tricks.forEach((t, i) => { add(`¡Aprendió a ${t.verb}!`, ss); out.add(`${PUP_NAME[ss[0]] === 'tu perrito' ? '' : PUP_NAME[ss[0]] + '. '}${t.name}. Palabra: ${W[i]}.`); ss.slice(1).forEach((q) => out.add(`${PUP_NAME[q]}. ${t.name}. Palabra: ${W[i]}.`)); });
      W.forEach((word) => {
        add(`Tu perrito busca la palabra ${word}. ¿Dónde está?`, stars);
        add(`¡Sí! Aquí dice ${word}.`); add('Mmm. Escucha otra vez: ' + word); add('Mira la que brilla. Ahí dice ' + word + '.');
        add(`Vamos a armar ${word}. Pon cada letra en su huellita, empezando por la izquierda.`);
        add(word); add(word + '. ¡Muy bien!'); add(`¡Escribiste ${word}!`);
        add(`Escribe ${word}${isPrint(word) ? '' : ' en cursiva'}. Empieza en el punto verde y sigue a tu perrito sin levantar el dedo.`, stars);
        add(`¡Completaste la palabra ${word}! Tu perrito aprendió algo nuevo. Toca la caja.`, stars);
        if (l.pics && l.pics[word]) { add(spell(word)); add(l.pics[word]); }
        const ty = modFor(word).build(word).lifts.map((x) => x.type);
        if (ty.length) {
          const parts = [];
          if (ty.includes('dot')) parts.push('el puntito de la i');
          if (ty.includes('accent')) parts.push('la rayita de la a');
          if (ty.includes('cross')) parts.push('la rayita de la t');
          add('Ahora ' + parts.join(' y ') + '. Toca ' + (ty.length > 1 ? 'las mariposas.' : 'la mariposa.'));
        }
      });
    });
    const walk = (o) => { if (typeof o === 'string') out.add(o); else Object.values(o).forEach(walk); };
    walk(LT); Object.values(LT_NAME).forEach((t) => out.add(t));
    Object.keys(WG).forEach((w) => walk(GT(w))); walk(PIC_IS); walk(XMAS_SAY); walk(XMAS); ['Escoge una palabra para jugar.', 'Mira cómo se hace.'].forEach((t) => out.add(t));
    ['la', 'ta', LT.findOk + ' ' + LT.findDone, LT.intro + ' ' + LT.open, 'Mmm, esa no. Busca la ele.', 'Mmm, esa no. Ahora busca la a.', 'Mmm, esa no. Ahora busca la te.', 'Mmm, esa no. Y otra vez la a.', spell('lata'), '¡Ganaste dos latas! Ahora la otra.', '¡Ganaste dos latas! Ahora la última.', '¡Muy bien! Ahora la otra.', '¡Muy bien! Ahora la última.'].forEach((t) => out.add(t));
    return Array.from(out).map((t) => ({ t, id: clipId(t) }));
  }
  window.__mila = { allPhrases, go, S: () => S, setState: (fn) => fn(S), setLesson, save, splitLang };
  go('home');
})();
