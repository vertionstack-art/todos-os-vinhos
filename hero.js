/* Hero: slider de vinhos (Tinto, Rosé, Branco).
   Tudo é desenhado em SVG e posicionado num quadro de projeto 1440 x 900,
   escalado por uma unidade --u. Garrafa, uvas, folhas e taça são código,
   então não pesam e não dependem de imagem. */
(function () {
  var stage = document.getElementById('stage');
  if (!stage) return;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var uid = 0;

  /* ---------- imagens reais (img/hero) ---------- */
  var IMG = 'img/hero/';

  /* ---------- os três estilos ---------- */
  var SL = [
    { id: 'tinto', word: 'Tinto', bg: '#2a0b14',
      bottle: 'garrafa-tinto', label: [.0182, .562, .9818, .8733], ink: '#2a0b14',
      img: { cluster: 'cacho-tinto', grapes3: 'uvas3-tinto', leaf: 'folha-tinto', cork: 'rolha', glass: 'taca-rose' },
      fruit: [['cluster', 383, 170, 88, -8, 0], ['leaf', 960, 232, 118, 18, 1], ['grapes3', 295, 478, 125, -10, 0], ['cork', 1252, 440, 58, 25, 0], ['cluster', 968, 570, 84, 22, 1]],
      corner: [['cluster', -10, 520, 190, 0, 0], ['leaf', 1282, 40, 200, 20, 0]] },
    { id: 'rose', word: 'Rosé', bg: '#5a222d',
      bottle: 'garrafa-rose', label: [.0234, .6707, .9714, .916], ink: '#5a222d',
      img: { cluster: 'cacho-rose', grapes3: 'uvas3-rose', leaf: 'folha-rose', cork: 'rolha', glass: 'taca-rose' },
      fruit: [['leaf', 383, 170, 116, -20, 0], ['cluster', 962, 216, 84, 14, 0], ['glass', 300, 430, 72, -8, 0], ['grapes3', 1245, 460, 130, 16, 0], ['cork', 975, 590, 54, -20, 1]],
      corner: [['cluster', -10, 520, 190, 0, 0], ['glass', 1290, 30, 100, 12, 0]] },
    { id: 'branco', word: 'Branco', bg: '#3a3720',
      bottle: 'garrafa-branco', label: [.0325, .6647, .9625, .924], ink: '#3a3720',
      img: { cluster: 'cacho-branco', grapes3: 'uvas3-branco', leaf: 'folha-branco', cork: 'rolha', glass: 'taca-branco' },
      fruit: [['cluster', 383, 165, 86, 8, 0], ['leaf', 960, 232, 116, -14, 1], ['cork', 318, 460, 56, 18, 0], ['glass', 1242, 420, 74, 14, 0], ['grapes3', 962, 580, 128, -14, 0]],
      corner: [['leaf', -5, 575, 250, -20, 0], ['cluster', 1290, 30, 160, 12, 0]] }
  ];
  var FACT = { word: .40, shadow: .30, bottle: .15, fruit: .55, corner: .75 };
  var LAYERS = ['word', 'shadow', 'bottle', 'fruit', 'corner'];
  var SHADOWS = [[345, 650, 170, 24], [720, 736, 240, 28], [1318, 638, 160, 22], [1045, 760, 150, 22]];

  function piece(d, sl, bob) {
    var o = document.createElement('div');
    o.className = 'piece';
    o.style.cssText = 'left:calc(' + d[1] + '*var(--u));top:calc(' + d[2] + '*var(--u));width:calc(' + d[3] + '*var(--u));' + (d[5] ? 'transform:scaleX(-1);' : '');
    var i = document.createElement('i');
    i.style.setProperty('--r', d[4] + 'deg');
    if (bob && !still) {
      i.style.animation = 'bob ' + (3.2 + Math.random() * 1.8).toFixed(2) + 's ease-in-out -' + (Math.random() * 4).toFixed(2) + 's infinite alternate';
    } else {
      i.style.transform = 'rotate(' + d[4] + 'deg)';
    }
    var im = document.createElement('img');
    im.src = IMG + sl.img[d[0]] + '.webp';
    im.alt = '';
    im.decoding = 'async';
    i.appendChild(im);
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
    b.style.cssText = 'left:calc(634*var(--u));bottom:calc(165*var(--u));width:calc(172*var(--u))';
    var bi = document.createElement('img');
    bi.src = IMG + s.bottle + '.webp';
    bi.alt = '';
    b.appendChild(bi);
    var lb = document.createElement('div');
    lb.className = 'lab';
    lb.style.cssText = 'left:' + (s.label[0] * 100) + '%;top:' + (s.label[1] * 100) + '%;width:' + ((s.label[2] - s.label[0]) * 100) + '%;height:' + ((s.label[3] - s.label[1]) * 100) + '%;color:' + s.ink;
    lb.innerHTML = '<small>Todos os</small><b>Vinhos</b>';
    b.appendChild(lb);
    L.bottle.appendChild(b);
    s.fruit.forEach(function (d) { L.fruit.appendChild(piece(d, s, true)); });
    s.corner.forEach(function (d) { L.corner.appendChild(piece(d, s, false)); });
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
    var rs = mobile ? 128 : 150, H2 = Math.max(220, H - rs);
    /* o conteúdo útil do quadro vai de y=98 a y=760; escalo por essa altura, não pelos 900 inteiros */
    u = Math.min(W / (mobile ? 640 : 1440), H2 / (mobile ? 700 : 690));
    fw = 1440 * u;
    stage.style.setProperty('--u', u + 'px');
    /* centraliza o conteúdo (centro em y=430) na área livre abaixo do topo */
    stage.style.setProperty('--fy', (rs / 2 + 20 * u) + 'px');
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
