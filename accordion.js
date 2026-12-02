/* Acordeão de fotos: porta em JavaScript puro do componente "Image accordion"
   (Bencho, licença MIT, bencho.dev/licence). Mantive a lógica e os comentários
   essenciais.

   A faixa tem largura fixa. Abrir uma foto é uma NEGOCIAÇÃO: cada pixel que a
   foto sob o ponteiro ganha, as outras pagaram. Por isso é flexbox com grow
   em vez de larguras calculadas à mão: o flex faz a conta de quem paga.

   A foto que cresce é a que está sob o cursor, então as bordas dela se afastam
   do ponteiro e nunca passam por cima dele. Por isso não oscila.

   Uma mola por foto e SEM atraso entre elas: são uma largura só sendo dividida,
   se uma esperasse a outra a faixa deixaria de somar por um instante. */
(function () {
  var box = document.getElementById('acc');
  if (!box) return;
  var cells = [].slice.call(box.querySelectorAll('.acc-cell'));
  var N = cells.length;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var clamp = function (v, lo, hi) { return Math.min(hi, Math.max(lo, v)); };
  var OPEN = 50, REACH = 35, BOUNCE = 10;
  /* quanto a aberta toma, como parte do que uma fechada tem */
  var lift = 0.4 + (clamp(OPEN, 0, 100) / 100) * 2.8;
  /* gaussiana na distância em fotos: suave, e some antes de chegar longe */
  var fall = function (d) {
    var s = 0.35 + (clamp(REACH, 0, 100) / 100) * 0.9;
    return Math.exp(-Math.pow(d / s, 2));
  };
  /* mola escolhida pela razão de amortecimento, ver o original */
  var K = 0.08 + (BOUNCE / 100) * 0.16;
  var D = 0.62 + (BOUNCE / 100) * 0.2;

  var cur = [], vel = [], tgt = [];
  for (var i = 0; i < N; i++) { cur.push(0); vel.push(0); tgt.push(0); }
  var raf = 0, prev = 0, at = null;

  function paint() {
    for (var i = 0; i < N; i++) cells[i].style.flexGrow = (1 + lift * (cur[i] / 100)).toFixed(4);
  }
  function tick(t) {
    var dt = prev ? clamp((t - prev) / 16.67, 0, 2.5) : 1;
    prev = t;
    var moving = false;
    for (var i = 0; i < N; i++) {
      vel[i] += (tgt[i] - cur[i]) * K * dt;
      vel[i] *= Math.pow(D, dt);
      cur[i] += vel[i] * dt;
      if (Math.abs(tgt[i] - cur[i]) < 0.02 && Math.abs(vel[i]) < 0.02) { cur[i] = tgt[i]; vel[i] = 0; }
      else moving = true;
    }
    paint();
    if (moving) raf = requestAnimationFrame(tick);
    else { raf = 0; prev = 0; }
  }
  function aim(idx) {
    at = idx;
    for (var i = 0; i < N; i++) tgt[i] = idx === null ? 0 : fall(Math.abs(i - idx)) * 100;
    if (still) { for (i = 0; i < N; i++) { cur[i] = tgt[i]; vel[i] = 0; } paint(); return; }
    if (!raf) { prev = 0; raf = requestAnimationFrame(tick); }
  }

  /* ---------- o barulho: um toque curto, mais agudo a cada foto ---------- */
  var ac = null;
  function arm() {
    if (ac) return;
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ac = null; }
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, arm, { once: true, passive: true }); });
  var scale = [0, 2, 4, 7, 9, 12, 14];
  function tock(i) {
    if (!ac || still) return;
    if (ac.state === 'suspended') ac.resume();
    var f = 392 * Math.pow(2, scale[i % scale.length] / 12);
    var o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime;
    o.type = 'sine';
    o.frequency.setValueAtTime(f, n);
    o.frequency.exponentialRampToValueAtTime(f * 0.7, n + 0.12);
    g.gain.setValueAtTime(0.0001, n);
    g.gain.exponentialRampToValueAtTime(0.05, n + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, n + 0.16);
    o.connect(g); g.connect(ac.destination);
    o.start(n); o.stop(n + 0.18);
  }

  function enter(i) {
    if (at === i) return;
    aim(i);
    tock(i);
  }
  cells.forEach(function (c, i) {
    c.addEventListener('pointerenter', function () { enter(i); });
    c.addEventListener('click', function () { enter(i); });
  });
  /* `out` com teste de contenção, não `leave`: igual ao original */
  box.addEventListener('pointerout', function (e) {
    var to = e.relatedTarget;
    if (!to || !box.contains(to)) aim(null);
  });
  box.addEventListener('pointercancel', function () { aim(null); });
  /* no toque, arrastar o dedo na faixa passa de foto em foto */
  box.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'touch') return;
    var el = document.elementFromPoint(e.clientX, e.clientY);
    var c = el && el.closest && el.closest('.acc-cell');
    var i = c ? cells.indexOf(c) : -1;
    if (i >= 0) enter(i);
  });
})();
