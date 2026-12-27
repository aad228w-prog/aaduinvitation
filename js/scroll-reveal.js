(function () {
  var d = document,
    h = d.documentElement,
    els = [].slice.call(d.querySelectorAll('[data-en]'));
  els.forEach(function (e) {
    e.setAttribute('data-hi', e.innerHTML);
  });
  var lg = d.querySelector('.lang');
  function setL(l, quick) {
    var go = function () {
      var an = null,
        rel = 0,
        ch = d.querySelector('.page').children;
      for (var i = 0; i < ch.length; i++) {
        var r = ch[i].getBoundingClientRect();
        if (r.bottom > innerHeight * 0.35) {
          an = ch[i];
          rel = r.top;
          break;
        }
      }
      els.forEach(function (e) {
        e.innerHTML = e.getAttribute('data-' + l);
      });
      h.lang = l;
      d.title = {
        en: 'Arinjay Bahuguna – Mundan Invitation',
        pa: 'ਅਰਿੰਜਯ ਬਹੁਗੁਣਾ – ਮੁੰਡਨ ਸੱਦਾ',
        hi: 'चि. अरिंजय बहुगुणा – मुंडन आमंत्रण',
      }[l];
      if (an) {
        scrollBy(0, an.getBoundingClientRect().top - rel);
      }
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          d.body.classList.remove('sw');
        });
      });
    };
    lg.dataset.l = l;
    [].forEach.call(d.querySelectorAll('.lang button'), function (b) {
      b.setAttribute('aria-pressed', b.dataset.l === l);
    });
    if (quick) {
      go();
      return;
    }
    d.body.classList.add('sw');
    setTimeout(go, 250);
  }
  [].forEach.call(d.querySelectorAll('.lang button'), function (b) {
    b.onclick = function () {
      if (h.lang === b.dataset.l) return;
      setL(b.dataset.l);
      try {
        localStorage.setItem('lng', b.dataset.l);
      } catch (e) {}
    };
  });
  setL('en', 1);
  addEventListener('pageshow', function (e) {
    if (e.persisted) setL('en', 1);
  });

  if (!('IntersectionObserver' in window)) {
    h.classList.add('nojs');
  } else {
    var io = new IntersectionObserver(
      function (e) {
        e.forEach(function (x) {
          if (x.isIntersecting) {
            x.target.classList.add('on');
            io.unobserve(x.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    d.querySelectorAll('.rv').forEach(function (el) {
      io.observe(el);
    });
  }
  /* background parallax: the clouds drift a little slower than the page */
  var mid = d.querySelector('.bg .m'),
    tk = false,
    rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!rm) {
    h.classList.add('px');
    var TT = 1;
    function pxm() {
      TT = Math.max(1, (mid.offsetWidth * 3238) / 1290);
      mid.style.height = Math.max(innerHeight, screen.height || 0) + TT + 4 + 'px';
    }
    function pxu() {
      mid.style.transform =
        'translate3d(0,' +
        (-((scrollY * (matchMedia('(pointer:coarse)').matches ? 0.92 : 0.78)) % TT)).toFixed(2) +
        'px,0)';
    }
    pxm();
    pxu();
    var lw = innerWidth;
    addEventListener('resize', function () {
      if (innerWidth === lw) return;
      lw = innerWidth;
      pxm();
      pxu();
    });
    addEventListener(
      'scroll',
      function () {
        if (tk) return;
        tk = true;
        requestAnimationFrame(function () {
          pxu();
          tk = false;
        });
      },
      { passive: true },
    );
  }
  var c = d.getElementById('dust'),
    x = c.getContext('2d'),
    P = [],
    W,
    H;
  function rs() {
    var w = innerWidth,
      hh = Math.max(innerHeight, screen.height || 0);
    if (w === W && H && hh <= H) return;
    W = c.width = w;
    H = c.height = hh;
    c.style.height = hh + 'px';
  }
  rs();
  addEventListener('resize', rs);
  for (var i = 0; i < 55; i++)
    P.push({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.8 + 0.6,
      v: Math.random() * 0.25 + 0.08,
      p: Math.random() * 6,
    });
  var dk = 0,
    dT = matchMedia('(hover:none),(pointer:coarse)').matches,
    DM = dT ? 2 : 1;
  (function f(t) {
    if (1) {
      x.clearRect(0, 0, W, H);
      c.style.display = 'none';
      return;
    }
    if (d.hidden || (dk ^= 1)) {
      requestAnimationFrame(f);
      return;
    }
    x.clearRect(0, 0, W, H);
    P.forEach(function (p) {
      p.y -= (p.v / H) * 60 * DM;
      if (p.y < -0.02) p.y = 1.02;
      var px = p.x * W + Math.sin(t / 2200 + p.p) * 14;
      x.beginPath();
      x.arc(px, p.y * H, p.r, 0, 7);
      x.fillStyle = 'rgba(235,170,40,' + (0.35 + 0.3 * Math.sin(t / 900 + p.p)) + ')';
      x.fill();
    });
    requestAnimationFrame(f);
  })(0);
})();
