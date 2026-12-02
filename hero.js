/* Hero: slider de vinhos (Tinto, Rosé, Branco).
   Tudo é desenhado em SVG e posicionado num quadro de projeto 1440 x 900,
   escalado por uma unidade --u. Garrafa, uvas, folhas e taça são código,
   então não pesam e não dependem de imagem. */
(function () {
  var stage = document.getElementById('stage');
  if (!stage) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;

  /* ---------- peças em SVG ---------- */
  function grapeDef(id, c) {
    return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient>';
  }
  function grapes(pts, c) {
    var id = 'g' + (uid++), s = '<defs>' + grapeDef(id, c) + '</defs>';
    pts.forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="url(#' + id + ')"/>' +
           '<ellipse cx="' + (p[0] - 5) + '" cy="' + (p[1] - 6) + '" rx="4.5" ry="3" fill="#fff" opacity=".32"/>';
    });
    return s;
  }
  var P = {
    cluster: { r: 1.3, f: function (c) {
      return '<svg viewBox="0 0 100 130"><path d="M50 2 Q54 16 50 32" stroke="#4a3a22" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        grapes([[36, 32], [64, 32], [22, 52], [50, 52], [78, 52], [34, 72], [66, 72], [50, 92], [50, 112]].reverse(), c.grape) + '</svg>';
    } },
    grapes3: { r: .9, f: function (c) {
      return '<svg viewBox="0 0 100 90"><path d="M50 4 Q52 14 50 30" stroke="#4a3a22" stroke-width="4" fill="none" stroke-linecap="round"/>' +
        grapes([[32, 52], [68, 52], [50, 70]], c.grape) + '</svg>';
    } },
    leaf: { r: 1.1, f: function (c) {
      var id = 'l' + (uid++);
      return '<svg viewBox="0 0 100 110"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.leaf[0] + '"/><stop offset="1" stop-color="' + c.leaf[1] + '"/></linearGradient></defs>' +
        '<path d="M50 4C86 30 92 74 50 108C8 74 14 30 50 4Z" fill="url(#' + id + ')"/>' +
        '<path d="M50 12V104M50 40L28 28M50 40L72 28M50 62L24 50M50 62L76 50M50 82L30 72M50 82L70 72" stroke="rgba(0,0,0,.28)" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
    } },
    cork: { r: 1.83, f: function () {
      var id = 'c' + (uid++);
      return '<svg viewBox="0 0 60 110"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9b6d41"/><stop offset=".45" stop-color="#e0bb86"/><stop offset="1" stop-color="#a47547"/></linearGradient></defs>' +
        '<rect x="6" y="4" width="48" height="102" rx="9" fill="url(#' + id + ')"/>' +
        '<g stroke="#7a5230" stroke-width="1.6" stroke-linecap="round" opacity=".55"><path d="M16 22h8M34 36h10M18 54h7M36 70h9M20 88h8"/></g></svg>';
    } },
    glass: { r: 2, f: function (c) {
      return '<svg viewBox="0 0 80 160"><path d="M10 6H70C70 54 56 84 40 84C24 84 10 54 10 6Z" fill="rgba(255,255,255,.07)" stroke="#f4d9cf" stroke-width="2"/>' +
        '<path d="M12.500 32H67.500C66 64 54 80 40 80C26 80 14 64 12.500 32Z" fill="' + c.liquid + '"/>' +
        '<path d="M40 84V142" stroke="#f4d9cf" stroke-width="2.4"/><path d="M22 148Q40 140 58 148" stroke="#f4d9cf" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M18 12C18 40 24 62 32 72" stroke="#fff" stroke-width="2" opacity=".35" fill="none" stroke-linecap="round"/></svg>';
    } }
  };

  function bottle(g) {
    var id = 'b' + (uid++);
    return '<svg viewBox="0 0 120 400"><defs>' +
      '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + g[0] + '"/><stop offset=".3" stop-color="' + g[1] + '"/><stop offset=".42" stop-color="' + g[2] + '"/><stop offset=".75" stop-color="' + g[1] + '"/><stop offset="1" stop-color="' + g[0] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f4a55"/><stop offset=".4" stop-color="#f8dccf"/><stop offset="1" stop-color="#b4666f"/></linearGradient></defs>' +
      '<path d="M46 0H74V128C74 158 104 168 104 205V380Q104 398 86 398H34Q16 398 16 380V205C16 168 46 158 46 128Z" fill="url(#' + id + ')"/>' +
      '<rect x="44" y="0" width="32" height="58" rx="3" fill="url(#' + id + 'm)"/><rect x="43" y="52" width="34" height="6" rx="2" fill="url(#' + id + 'm)"/>' +
      '<rect x="20" y="236" width="80" height="94" rx="2" fill="#f1e4d3"/>' +
      '<path d="M52 250h16c0 8-3 13-8 13s-8-5-8-13zM60 263v10M55 273h10" fill="none" stroke="#7a3a45" stroke-width="1.4" stroke-linecap="round"/>' +
      '<text x="60" y="291" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="8.500" letter-spacing="1.800" fill="#2a0b14">TODOS OS</text>' +
      '<text x="60" y="309" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="15" font-weight="600" fill="#2a0b14">VINHOS</text>' +
      '<path d="M26 322H94" stroke="#b4666f" stroke-width="1"/>' +
      '<rect x="27" y="190" width="6" height="190" rx="3" fill="#fff" opacity=".2"/></svg>';
  }

  /* ---------- os três estilos ---------- */
  var SL = [
    { id: 'tinto', word: 'Tinto', name: 'Tinto', bg: '#2a0b14',
      c: { grape: ['#9a4778', '#2c0b22'], leaf: ['#6f9a4f', '#2c5230'], liquid: '#6e1328' },
      glass: ['#0b0f09', '#1f2a1b', '#46583d'],
      fruit: [['cluster', 383, 178, 112, -8, 0], ['leaf', 960, 232, 118, 18, 1], ['grapes3', 295, 478, 125, -10, 0], ['cork', 1252, 455, 60, 25, 0], ['cluster', 968, 590, 108, 22, 1]],
      corner: [['cluster', -15, 590, 255, 0, 0], ['leaf', 1282, 40, 200, 20, 0]] },
    { id: 'rose', word: 'Rosé', name: 'Rosé', bg: '#5a222d',
      c: { grape: ['#f6c2c9', '#b9566c'], leaf: ['#9cbb72', '#4d7a45'], liquid: '#e9a0a6' },
      glass: ['#b97a7c', '#e8b4b0', '#fbe4de'],
      fruit: [['leaf', 383, 170, 116, -20, 0], ['cluster', 962, 226, 108, 14, 0], ['glass', 300, 452, 74, -8, 0], ['grapes3', 1245, 460, 130, 16, 0], ['cork', 975, 600, 56, -20, 1]],
      corner: [['cluster', -10, 580, 255, 0, 0], ['glass', 1290, 30, 120, 12, 0]] },
    { id: 'branco', word: 'Branco', name: 'Branco', bg: '#3a3720',
      c: { grape: ['#eaf2a6', '#8fa63a'], leaf: ['#b4d065', '#5f8a30'], liquid: '#ecdd8e' },
      glass: ['#6c7d45', '#a9bb74', '#e2eab0'],
      fruit: [['cluster', 383, 175, 110, 8, 0], ['leaf', 960, 232, 116, -14, 1], ['cork', 318, 470, 58, 18, 0], ['glass', 1242, 440, 76, 14, 0], ['grapes3', 962, 580, 128, -14, 0]],
      corner: [['leaf', -5, 575, 250, -20, 0], ['cluster', 1285, 30, 195, 12, 0]] }
  ];
  var FACT = { word: .40, shadow: .30, bottle: .15, fruit: .55, corner: .75 };
  var LAYERS = ['word', 'shadow', 'bottle', 'fruit', 'corner'];
  var SHADOWS = [[345, 650, 170, 24], [720, 736, 240, 28], [1318, 638, 160, 22], [1045, 760, 150, 22]];

  function piece(d, c, bob) {
    var p = P[d[0]], w = d[3];
    var o = document.createElement('div');
    o.className = 'piece';
    o.style.cssText = 'left:calc(' + d[1] + '*var(--u));top:calc(' + d[2] + '*var(--u));width:calc(' + w + '*var(--u));' + (d[5] ? 'transform:scaleX(-1);' : '');
    var i = document.createElement('i');
    i.style.setProperty('--r', d[4] + 'deg');
    if (bob && !still) {
      i.style.animation = 'bob ' + (3.2 + Math.random() * 1.8).toFixed(2) + 's ease-in-out -' + (Math.random() * 4).toFixed(2) + 's infinite alternate';
    } else {
      i.style.transform = 'rotate(' + d[4] + 'deg)';
    }
    i.innerHTML = p.f(c);
    o.appendChild(i);
    return o;
  }

  var slides = SL.map(function (s) {
    var sec = document.createElement('section');
    sec.className = 'slide';
    sec.style.background = s.bg;
    sec.setAttribute('aria-hidden', 'true');
    var fr = document.createElement('div');
    fr.className = 'frame';
    var L = {};
    LAYERS.forEach(function (n) {
      var l = document.createElement('div');
      l.className = 'layer ' + n;
      L[n] = l;
      fr.appendChild(l);
    });
    var w = document.createElement('div');
    w.className = 'word';
    w.textContent = s.word;
    L.word.appendChild(w);
    SHADOWS.forEach(function (a) {
      var e = document.createElement('div');
      e.className = 'shd';
      e.style.cssText = 'left:calc(' + (a[0] - a[2] / 2) + '*var(--u));top:calc(' + (a[1] - a[3] / 2) + '*var(--u));width:calc(' + a[2] + '*var(--u));height:calc(' + a[3] + '*var(--u))';
      L.shadow.appendChild(e);
    });
    var b = document.createElement('div');
    b.className = 'bottle';
    b.style.cssText = 'left:calc(625*var(--u));top:calc(98*var(--u));width:calc(190*var(--u))';
    b.innerHTML = bottle(s.glass);
    L.bottle.appendChild(b);
    s.fruit.forEach(function (d) { L.fruit.appendChild(piece(d, s.c, true)); });
    s.corner.forEach(function (d) { L.corner.appendChild(piece(d, s.c, false)); });
    sec.appendChild(fr);
    stage.insertBefore(sec, stage.querySelector('.stage-glow'));
    return { sec: sec, fr: fr, L: L, word: w, s: s };
  });

  /* ---------- escala e palavra ---------- */
  var u = 1, mobile = false, fw = 1440, ctx = document.createElement('canvas').getContext('2d');
  function ink(txt) {
    ctx.font = '500 100px "Cormorant Garamond"';
    var m = ctx.measureText(txt);
    return (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || m.width);
  }
  function layout() {
    var W = stage.clientWidth, H = stage.clientHeight;
    mobile = innerWidth <= 820 || innerHeight > innerWidth;
    /* reserva no topo para o cabeçalho e as abas, para nada ficar por cima da garrafa */
    var rs = mobile ? 140 : 104, H2 = Math.max(200, H - rs);
    u = mobile ? Math.min(W / 640, H2 / 620) : Math.min(W / 1440, H2 / 900);
    fw = 1440 * u;
    stage.style.setProperty('--u', u + 'px');
    stage.style.setProperty('--fy', (rs / 2 + (mobile ? 8 : 0)) + 'px');
    stage.classList.toggle('mob', mobile);
    var visible = Math.min(1440, W / u);
    slides.forEach(function (sl) {
      var i100 = ink(sl.s.word), F = 445, lim = mobile ? visible * .84 : 1330;
      if (i100 * F / 100 > lim) F = Math.min(445, lim / i100 * 100);
      sl.word.style.fontSize = 'calc(' + F + '*var(--u))';
      sl.word.style.top = 'calc(' + ((mobile ? 300 : 403.5) - .5035 * F) + '*var(--u))';
    });
    moveUL();
  }

  /* ---------- troca com cortina ---------- */
  var cur = 0, busy = false, last = Date.now(), visible = true;
  var T = [[0, 0], [.031, .006], [.134, .012], [.206, .023], [.278, .047], [.34, .07], [.412, .105], [.485, .158], [.546, .246], [.583, .55], [.62, .825], [.69, .9], [.79, .94], [.85, .956], [.93, .975], [1, 1]];
  function cover(t) {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    for (var i = 1; i < T.length; i++) {
      if (t <= T[i][0]) {
        var a = T[i - 1], b = T[i], k = (t - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * (3 * k * k - 2 * k * k * k);
      }
    }
    return 1;
  }
  function setX(sl, f, dir, k) { // k: 0..1 quanto já chegou
    LAYERS.forEach(function (n) { sl.L[n].style.transform = 'translateX(' + (dir * (1 - k) * FACT[n] * fw * f).toFixed(1) + 'px)'; });
  }
  function clear(sl) {
    sl.sec.style.clipPath = '';
    LAYERS.forEach(function (n) { sl.L[n].style.transform = ''; });
  }
  function show(i) {
    slides.forEach(function (sl, j) {
      sl.sec.classList.toggle('on', j === i);
      sl.sec.style.zIndex = j === i ? 2 : 1;
      sl.sec.setAttribute('aria-hidden', j === i ? 'false' : 'true');
      clear(sl);
    });
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i ? 'true' : 'false'); t.tabIndex = j === i ? 0 : -1; });
    moveUL();
  }
  function go(to, dir) {
    if (busy || to === cur) return;
    to = (to + slides.length) % slides.length;
    dir = dir || 1;
    if (still) { cur = to; show(cur); return; }
    busy = true;
    var A = slides[cur], B = slides[to];
    B.sec.classList.add('on'); B.sec.style.zIndex = 1; A.sec.style.zIndex = 2;
    setX(B, 1, dir, 0);
    cur = to;
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === cur ? 'true' : 'false'); });
    moveUL();
    var t0 = performance.now();
    (function step(now) {
      var t = (now - t0) / 970, c = cover(Math.min(t, 1));
      A.sec.style.clipPath = dir > 0 ? 'inset(0 ' + (c * 100) + '% 0 0)' : 'inset(0 0 0 ' + (c * 100) + '%)';
      LAYERS.forEach(function (n) { A.L[n].style.transform = 'translateX(' + (-dir * c * .14 * fw).toFixed(1) + 'px)'; });
      var q = Math.min(1, Math.max(0, (t - .5) / .42)), k = 1 - (1 - q) * (1 - q);
      setX(B, 1, dir, k);
      if (t < 1) { requestAnimationFrame(step); return; }
      show(cur); busy = false;
    })(t0);
  }
  function next() { go(cur + 1, 1); }
  function prev() { go(cur - 1, -1); }
  function poke() { last = Date.now(); }

  /* ---------- abas e setas ---------- */
  var tabsBox = stage.querySelector('.tabs');
  var ul = tabsBox.querySelector('.ul');
  var tabs = [].slice.call(tabsBox.querySelectorAll('button'));
  function moveUL() {
    var t = tabs[cur];
    if (!t) return;
    ul.style.width = t.offsetWidth + 'px';
    ul.style.transform = 'translateX(' + t.offsetLeft + 'px)';
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { poke(); go(i, i > cur ? 1 : -1); });
  });
  stage.querySelector('.arr.prev').addEventListener('click', function () { poke(); prev(); });
  stage.querySelector('.arr.next').addEventListener('click', function () { poke(); next(); });
  document.addEventListener('keydown', function (e) {
    if (!visible) return;
    if (e.key === 'ArrowRight') { poke(); next(); }
    if (e.key === 'ArrowLeft') { poke(); prev(); }
  });
  var sx = 0, sy = 0, down = false;
  stage.addEventListener('pointerdown', function (e) { down = true; sx = e.clientX; sy = e.clientY; });
  window.addEventListener('pointerup', function (e) {
    if (!down) return;
    down = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { poke(); dx < 0 ? next() : prev(); }
  });

  /* ---------- autoplay (devagar, para dar tempo de ler) ---------- */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: .25 }).observe(stage);
  }
  setInterval(function () {
    if (document.hidden || !visible || busy) return;
    if (Date.now() - last < 8000) return;
    next();
  }, 4800);

  /* ---------- começo ---------- */
  function start() {
    layout();
    show(0);
    if (!still) {
      var A = slides[0];
      LAYERS.forEach(function (n) {
        A.L[n].animate([{ transform: 'translateX(' + FACT[n] * fw + 'px)' }, { transform: 'translateX(0)' }], { duration: 900, easing: 'cubic-bezier(.22,.8,.3,1)' });
      });
    }
  }
  if ('ResizeObserver' in window) new ResizeObserver(layout).observe(stage);
  window.addEventListener('resize', layout);
  var fl = document.fonts && document.fonts.load ? document.fonts.load('500 100px "Cormorant Garamond"') : Promise.resolve();
  var go1 = false;
  function once() { if (go1) return; go1 = true; start(); }
  fl.then(function () { return document.fonts.ready; }).then(once, once);
  setTimeout(once, 2500);
})();
