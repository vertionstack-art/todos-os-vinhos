(function () {
  var WA = '5511996606244';
  document.documentElement.classList.add('js');

  // links do WhatsApp com mensagem já escrita
  document.querySelectorAll('.js-wa').forEach(function (a) {
    var msg = a.getAttribute('data-msg') || 'Olá!';
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  });

  // aberto agora (horário de Brasília). Terça fechado; demais dias 18h às 22h.
  var dias = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  function agoraBR() {
    try {
      var p = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      var o = {};
      p.forEach(function (x) { o[x.type] = x.value; });
      var map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return { d: map[o.weekday], h: (parseInt(o.hour, 10) % 24) + parseInt(o.minute, 10) / 60 };
    } catch (e) {
      var n = new Date();
      return { d: n.getDay(), h: n.getHours() + n.getMinutes() / 60 };
    }
  }
  function proximo(d) { // próximo dia aberto depois de d
    var n = (d + 1) % 7;
    if (n === 2) n = 3;
    return n;
  }
  function atualizar() {
    var t = agoraBR();
    var st = document.getElementById('status');
    var tx = document.getElementById('status-text');
    var now = document.getElementById('hor-now');
    var msg, cls;
    if (t.d !== 2 && t.h >= 18 && t.h < 22) {
      msg = 'Aberto agora, até as 22h'; cls = 'open';
    } else if (t.d !== 2 && t.h < 18) {
      msg = 'Fechado agora. Abrimos hoje às 18h'; cls = 'closed';
    } else {
      var nx = proximo(t.d);
      var quando = nx === (t.d + 1) % 7 ? 'amanhã' : 'na ' + dias[nx];
      msg = 'Fechado agora. Abrimos ' + quando + ' às 18h'; cls = 'closed';
    }
    if (tx) tx.textContent = msg;
    if (st) st.className = 'status ' + cls;
    if (now) now.textContent = msg + '.';
    document.querySelectorAll('#days li').forEach(function (li) {
      li.classList.toggle('today', parseInt(li.getAttribute('data-d'), 10) === t.d);
    });
  }
  atualizar();
  setInterval(atualizar, 60000);

  // topo sólido e barra fixa do WhatsApp
  var top = document.getElementById('top');
  var sticky = document.getElementById('sticky');
  var hero = document.querySelector('.hero');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0;
      top.classList.toggle('solid', y > 40);
      sticky.classList.toggle('show', y > hero.offsetHeight * 0.55);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // revelar ao rolar
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }
})();
