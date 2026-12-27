/* ======================================================================
   MOTION LAYER — additive script. Touches no existing markup content.
   Desktop: cursor ring/halo/trail + tilt + magnetic buttons.
   Mobile: tap sparkles, touch glare/tilt, scroll-linked depth.
   ====================================================================== */
(function () {
  var d = document,
    h = d.documentElement;
  if (!h.classList.contains('mo')) return;
  window.__mo = 1;
  try {
    var raf = requestAnimationFrame;
    var isTouch = matchMedia('(hover:none),(pointer:coarse)').matches;
    var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    function LP() {
      return h.classList.contains('lp');
    }
    if (isTouch || LP()) h.classList.add('mt');
    function $(s, r) {
      return (r || d).querySelector(s);
    }
    function $$(s, r) {
      return [].slice.call((r || d).querySelectorAll(s));
    }
    function cl(v, a, b) {
      return v < a ? a : v > b ? b : v;
    }
    function go(el, ms) {
      if (!el || el.classList.contains('go')) return;
      el.style.setProperty('--d', Math.round(ms || 0) + 'ms');
      el.classList.add('go');
    }
    function kids(el) {
      return [].slice.call(el.children);
    }
    function seq(list, ms, step) {
      list.forEach(function (k, i) {
        go(k, ms + i * step);
      });
    }

    /* finished animations hand the element back to its original styles */
    var MAIN = {
      mWipeUp: 1,
      mWipeUpL: 1,
      mOrn: 1,
      mCurtain: 1,
      mName: 1,
      mPhoto: 1,
      mSec: 1,
      mBox: 1,
      mCard1: 1,
      mCard2: 1,
      mCard3: 1,
      mPop: 1,
    };
    d.addEventListener(
      'animationend',
      function (e) {
        var t = e.target;
        if (
          e.pseudoElement ||
          !t.classList ||
          !MAIN[e.animationName] ||
          !t.classList.contains('go')
        )
          return;
        t.classList.add('mdone');
      },
      true,
    );

    /* ---------------- reveal choreography ---------------- */
    var t0 = performance.now();
    var pend = [];
    var io = new IntersectionObserver(
      function (es) {
        var init = performance.now() - t0 < 1500 && scrollY < 80;
        es.forEach(function (x) {
          if (!x.isIntersecting) return;
          var el = x.target;
          io.unobserve(el);
          var i = pend.indexOf(el);
          if (i < 0) return;
          pend.splice(i, 1);
          el._f(el, init ? 650 + el._l : 0);
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -4% 0px' },
    );
    function reg(sel, fn, lead) {
      $$(sel).forEach(function (el) {
        el._f = fn;
        el._l = lead;
        pend.push(el);
        io.observe(el);
      });
    }
    /* safety net: anything that reaches the screen is revealed, whatever the browser reports */
    function chk() {
      var vh = innerHeight;
      for (var i = pend.length - 1; i >= 0; i--) {
        var el = pend[i],
          r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh * 0.9) {
          pend.splice(i, 1);
          io.unobserve(el);
          el._f(el, 0);
        }
      }
    }
    var ckq = 0;
    addEventListener(
      'scroll',
      function () {
        if (ckq) return;
        ckq = 1;
        raf(function () {
          ckq = 0;
          chk();
        });
      },
      { passive: true },
    );
    addEventListener('load', chk);
    setTimeout(chk, 1600);
    setInterval(function () {
      if (pend.length) chk();
    }, 1200);
    reg(
      '.intro',
      function (el, b) {
        go(el, b);
        seq(kids(el), b, 150);
      },
      0,
    );
    reg(
      '.band',
      function (el, b) {
        go(el, b);
        go($('h1', el), b + 380);
        bloomAt(el, LP() ? 3 : 5, b + 300);
      },
      900,
    );
    function petals(el) {
      var n = LP() ? 9 : 14,
        i;
      for (i = 0; i < n; i++)
        (function (i) {
          setTimeout(function () {
            var rr = el.getBoundingClientRect();
            spark(rr.left + rr.width / 2, rr.top + rr.height * 0.45, {
              fl: 1,
              ang: (i / n) * 6.283 + Math.random() * 0.5,
              s: 1.6 + Math.random() * 1.6,
              r: 11 + Math.random() * 7,
              bl: 560,
              max: 2400 + Math.random() * 900,
              up: 0,
            });
          }, i * 45);
        })(i);
    }
    function bloomAt(el, n, ms) {
      for (var i = 0; i < n; i++)
        setTimeout(
          function () {
            var rr = el.getBoundingClientRect(),
              y = cl(rr.top + rr.height * 0.12, 50, innerHeight - 80);
            spark(rr.left + rr.width * (0.1 + Math.random() * 0.8), y, {
              fl: 1,
              r: (isTouch ? 10 : 9) + Math.random() * 6,
              s: 0.5,
              vy: 0.02,
              bl: 620,
              max: 2200 + Math.random() * 900,
            });
          },
          ms + i * 150,
        );
    }
    reg(
      '.photo',
      function (el, b) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--fm', Math.ceil(Math.max(r.width, r.height) * 3.4) + 'px');
        go(el, b);
        setTimeout(function () {
          petals(el);
        }, b + 450);
      },
      1400,
    );
    reg(
      '.outro',
      function (el, b) {
        go(el, b);
        seq(kids(el), b, 200);
      },
      2000,
    );
    reg(
      'h2.sec',
      function (el, b) {
        go(el, b);
      },
      2400,
    );
    reg(
      '.card',
      function (el, b) {
        go(el, b);
        $$('.in>*', el).forEach(function (k, i) {
          go(k, b + 520 + i * 95);
        });
        bloomAt(el, LP() ? 2 : 4, b + 350);
      },
      2700,
    );
    reg(
      '.sign',
      function (el, b) {
        go(el, b);
        seq(kids(el), b + 250, 170);
        bloomAt(el, LP() ? 3 : 5, b + 300);
      },
      3000,
    );
    reg(
      '.cdw',
      function (el, b) {
        go(el, b);
        go($('.cdt', el), b);
      },
      3200,
    );

    /* ---------------- scroll-linked depth + velocity + interaction smoothing ---------------- */
    var photo = $('.photo'),
      pimg = $('.photo img'),
      h1 = $('.band h1'),
      lang = $('.lang');
    var ph = { rx: 0, ry: 0, s: 1, vrx: 0, vry: 0, vs: 0, t: { rx: 0, ry: 0, s: 1 } },
      sh = null;
    var cards = $$('.card').map(function (el, i) {
      return {
        el: el,
        mx: 50,
        my: 50,
        rx: 0,
        ry: 0,
        px: 0,
        py: 0,
        ga: 0,
        ly: 0,
        max: [6, 7, 9][i] || 7,
        t: { rx: 0, ry: 0, px: 0, py: 0, ga: 0, ly: 0 },
      };
    });
    var sk = 0,
      lastY = scrollY,
      lastT = performance.now(),
      run = false,
      pen = { a: 0, v: 0 },
      matkis = [],
      cmpOn = null;
    var lyV = false,
      pT = 0,
      pH = 0,
      hT = 0,
      hH = 0;
    function dtop(el) {
      var t = 0;
      while (el) {
        t += el.offsetTop;
        el = el.offsetParent;
      }
      return t;
    }
    function layo() {
      lyV = true;
      if (photo) {
        pT = dtop(photo);
        pH = photo.offsetHeight;
      }
      if (h1) {
        hT = dtop(h1);
        hH = h1.offsetHeight;
      }
    }
    function lyInv() {
      lyV = false;
      kick();
    }
    var lw2 = innerWidth;
    addEventListener('resize', function () {
      if (innerWidth !== lw2) {
        lw2 = innerWidth;
        lyInv();
      }
    });
    if (window.ResizeObserver) new ResizeObserver(lyInv).observe(d.body);
    /* write a style property only when its value really changed (avoids pointless style recalcs) */
    function sp(el, k, v) {
      var c = el._sc || (el._sc = {});
      if (c[k] === v) return;
      c[k] = v;
      el.style.setProperty(k, v);
    }
    if (window.IntersectionObserver) {
      var cio = new IntersectionObserver(
        function (es) {
          es.forEach(function (x) {
            for (var i = 0; i < cards.length; i++)
              if (cards[i].el === x.target) {
                cards[i].vis = x.isIntersecting;
                if (x.isIntersecting) kick();
              }
          });
        },
        { rootMargin: '320px 0px' },
      );
      cards.forEach(function (c) {
        c.vis = true;
        cio.observe(c.el);
      });
    }
    function ease(c, t, k) {
      return c + (t - c) * k;
    }
    function frame(now) {
      var dt = Math.max(8, now - lastT);
      lastT = now;
      var y = scrollY,
        dy = y - lastY;
      lastY = y;
      var vh = innerHeight,
        A = isTouch ? 0.55 : 1;
      sk = ease(sk, isTouch ? 0 : cl((((dy / dt) * 1000) / 1100) * 1.4, -1.4, 1.4), 0.14);
      var moving = Math.abs(dy) > 0.2 || Math.abs(sk) > 0.015,
        anim = false;
      /* reads */
      if (!lyV) layo();
      var pr = photo ? { top: pT - y, height: pH } : null,
        hr = h1 ? { top: hT - y, height: hH } : null;
      /* writes */
      if (pr && pimg) {
        var pt =
          '0 ' + (-cl((pr.top + pr.height / 2 - vh / 2) / vh, -1, 1) * 14 * A).toFixed(1) + 'px';
        sp(pimg, 'translate', pt);
        if (sh) sh.style.translate = pt;
        var f = Math.min(3, dt / 16.7);
        ['rx', 'ry', 's'].forEach(function (k) {
          var v = 'v' + k;
          ph[v] = ph[v] * Math.pow(0.8, f) + (ph.t[k] - ph[k]) * 0.1 * f;
          ph[k] += ph[v] * f;
          if (Math.abs(ph[v]) > 0.0005 || Math.abs(ph.t[k] - ph[k]) > 0.002) anim = true;
        });
        sp(photo, '--rx', ph.rx.toFixed(2) + 'deg');
        sp(photo, '--ry', ph.ry.toFixed(2) + 'deg');
        sp(photo, 'scale', ph.s.toFixed(4));
        sp(photo, 'rotate', (sk * 0.7).toFixed(2) + 'deg');
      }
      if (hr)
        sp(
          h1,
          'translate',
          '0 ' + (cl((hr.top + hr.height / 2 - vh / 2) / vh, -1, 1) * -8 * A).toFixed(1) + 'px',
        );
      cards.forEach(function (c, i) {
        var t = c.t;
        ['rx', 'ry', 'px', 'py', 'ga', 'ly'].forEach(function (k) {
          c[k] = ease(c[k], t[k], 0.14);
          if (Math.abs(t[k] - c[k]) > 0.004) anim = true;
        });
        if (c.vis === false) return;
        var e = c.el;
        sp(e, '--rx', c.rx.toFixed(2) + 'deg');
        sp(e, '--ry', c.ry.toFixed(2) + 'deg');
        sp(e, '--px', c.px.toFixed(3));
        sp(e, '--py', c.py.toFixed(3));
        sp(e, '--ga', c.ga.toFixed(3));
        sp(e, '--ly', c.ly.toFixed(2) + 'px');
        sp(e, '--mx', c.mx + '%');
        sp(e, '--my', c.my + '%');
        /* scroll speed leans, skews and slightly compresses the cards, then they settle flat */
        sp(e, '--srx', (sk * 2.4).toFixed(2) + 'deg');
        sp(e, '--sk', (sk * 0.9).toFixed(2) + 'deg');
        sp(e, 'scale', (1 - Math.min(0.018, Math.abs(sk) * 0.012)).toFixed(4));
      });
      pen.v = pen.v * 0.92 - pen.a * 0.05 + (isTouch ? 0 : cl(dy * 0.02, -1.5, 1.5));
      pen.a = cl(pen.a + pen.v, -7, 7);
      if (Math.abs(pen.v) > 0.01 || Math.abs(pen.a) > 0.03) anim = true;
      matkis.forEach(function (m, i) {
        sp(m, 'rotate', (pen.a * (i ? -1 : 1)).toFixed(2) + 'deg');
      });
      if (lang) {
        var cm = y > 60;
        if (cm !== cmpOn) {
          cmpOn = cm;
          lang.classList.toggle('cmp', cm);
        }
      }
      if (moving || anim) raf(frame);
      else run = false;
    }
    function kick() {
      if (!run) {
        run = true;
        lastT = performance.now();
        lastY = scrollY;
        raf(frame);
      }
    }
    addEventListener('scroll', kick, { passive: true });
    kick();

    /* ---------------- card + portrait pointer interaction ---------------- */
    function norm(el, e) {
      var r = el.getBoundingClientRect();
      return {
        x: cl((e.clientX - r.left) / Math.max(1, r.width), 0, 1),
        y: cl((e.clientY - r.top) / Math.max(1, r.height), 0, 1),
      };
    }
    cards.forEach(function (c) {
      function mv(e) {
        var n = norm(c.el, e),
          t = c.t;
        t.ry = (n.x - 0.5) * 2 * c.max;
        t.rx = (0.5 - n.y) * 2 * c.max * 0.8;
        t.px = n.x - 0.5;
        t.py = n.y - 0.5;
        c.mx = (n.x * 100).toFixed(1);
        c.my = (n.y * 100).toFixed(1);
        t.ga = 1;
        t.ly = e.pointerType === 'touch' ? 0 : -4;
        kick();
      }
      function end() {
        var t = c.t;
        t.rx = t.ry = t.px = t.py = t.ga = t.ly = 0;
        kick();
      }
      c.el.addEventListener('pointerenter', function (e) {
        if (e.pointerType !== 'touch') mv(e);
      });
      c.el.addEventListener('pointerdown', mv, { passive: true });
      c.el.addEventListener('pointermove', mv, { passive: true });
      c.el.addEventListener('pointerup', end);
      c.el.addEventListener('pointercancel', end);
      c.el.addEventListener('pointerleave', end);
    });
    /* portrait: no hover reaction (it only floats, breathes and drifts with scroll) */

    /* ---------------- buttons: magnetic pull (desktop) + tap ripple (all) ---------------- */
    var mags = $$('.card a');
    if (fine) {
      var mq = 0,
        mxp = 0,
        myp = 0;
      addEventListener(
        'pointermove',
        function (e) {
          if (e.pointerType === 'touch') return;
          mxp = e.clientX;
          myp = e.clientY;
          if (mq) return;
          mq = 1;
          raf(function () {
            mq = 0;
            mags.forEach(function (a) {
              var r = a.getBoundingClientRect(),
                tx = a._tx || 0,
                ty = a._ty || 0;
              var cx = r.left + r.width / 2 - tx,
                cy = r.top + r.height / 2 - ty,
                dx = mxp - cx,
                dy = myp - cy;
              if (r.bottom > 0 && r.top < innerHeight && Math.sqrt(dx * dx + dy * dy) < 90) {
                a._tx = dx * 0.28;
                a._ty = dy * 0.38;
                if (!a._qx) {
                  a._qx = gsap.quickTo(a, 'x', { duration: 0.6, ease: 'power3.out' });
                  a._qy = gsap.quickTo(a, 'y', { duration: 0.6, ease: 'power3.out' });
                }
                a._qx(a._tx);
                a._qy(a._ty);
              } else if (a._tx || a._ty) {
                a._tx = a._ty = 0;
                a._qx(0);
                a._qy(0);
              }
            });
          });
        },
        { passive: true },
      );
    }
    d.addEventListener(
      'pointerdown',
      function (e) {
        var a = e.target.closest && e.target.closest('.card a');
        if (!a) return;
        var r = a.getBoundingClientRect(),
          s = d.createElement('span'),
          D = Math.max(r.width, r.height) * 2.4;
        s.className = 'rp';
        s.style.cssText =
          'left:' +
          (e.clientX - r.left) +
          'px;top:' +
          (e.clientY - r.top) +
          'px;width:' +
          D +
          'px;height:' +
          D +
          'px';
        a.appendChild(s);
        s.addEventListener('animationend', function () {
          s.remove();
        });
      },
      true,
    );

    /* ---------------- cursor / touch trigger effect: golden sparks ---------------- */
    var fx = d.createElement('canvas');
    fx.id = 'mfx';
    fx.setAttribute('aria-hidden', 'true');
    fx.style.display = 'none';
    d.body.appendChild(fx);
    var ctx = fx.getContext('2d'),
      dpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2),
      cw = 0,
      ch = 0;
    function rs() {
      var w = innerWidth,
        hh = Math.max(innerHeight, screen.height || 0);
      if (w === cw && hh <= ch) return;
      cw = w;
      ch = hh;
      fx.width = cw * dpr;
      fx.height = ch * dpr;
      fx.style.width = cw + 'px';
      fx.style.height = ch + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    rs();
    addEventListener('resize', rs);
    var parts = [],
      rings = [],
      fxRun = false,
      fxLast = 0,
      COL = ['246,162,26', '217,130,0', '255,190,60'],
      PAL = [
        ['255,196,48', '255,140,30'],
        ['255,132,48', '255,208,90'],
        ['240,98,146', '255,196,214'],
        ['214,51,132', '255,170,210'],
        ['176,124,222', '230,205,250'],
        ['255,112,100', '255,214,160'],
      ];
    function eob(t) {
      t -= 1;
      return 1 + 2.70158 * t * t * t + 1.70158 * t * t;
    }
    function spark(x, y, o) {
      var a = o.ang != null ? o.ang : Math.random() * 6.283,
        s = (o.s || 0.3) * (0.5 + Math.random() * 0.8);
      var P = {
        x: x,
        y: y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - (o.up || 0.12),
        r: o.r || 1.6,
        life: 0,
        max: o.max || 800,
        star: Math.random() < 0.5,
        c: COL[(Math.random() * 3) | 0],
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 0.006,
      };
      if (o.fl) {
        var nf = 0,
          q;
        for (q = 0; q < parts.length; q++) if (parts[q].fl) nf++;
        if (nf >= 26) return;
        P.fl = 1;
        P.pal = PAL[(Math.random() * PAL.length) | 0];
        P.kind = (Math.random() * 3) | 0;
        P.ph = Math.random() * 6.283;
        P.vr = (Math.random() - 0.5) * 0.004;
        P.rot = Math.random() * 6.283;
        P.bl = o.bl || 460;
        if (o.vy != null) P.vy = o.vy;
      }
      parts.push(P);
      if (parts.length > 170) parts.splice(0, parts.length - 170);
      fxKick();
    }
    function burst(x, y) {
      var n = false ? 9 : 15;
      for (var i = 0; i < n; i++)
        spark(x, y, {
          ang: (i / n) * 6.283 + Math.random() * 0.4,
          s: 1.3 + Math.random() * 1.9,
          r: 1.8 + Math.random() * 2.2,
          max: 750 + Math.random() * 500,
          up: 0,
        });
      for (var q = 0; q < (false ? 4 : 7); q++)
        spark(x, y, {
          fl: 1,
          ang: Math.random() * 6.283,
          s: 1.2 + Math.random() * 1.4,
          r: 10 + Math.random() * 6,
          bl: 520,
          max: 2000 + Math.random() * 800,
          up: 0,
        });
      rings.push({ x: x, y: y, life: 0, max: 720 });
      fxKick();
    }
    function fxKick() {
      if (!fxRun) {
        ctx.canvas.style.display = '';
        fxRun = true;
        fxLast = performance.now();
        raf(fxFrame);
      }
    }
    function fxFrame(t) {
      var dt = Math.min(40, t - fxLast);
      fxLast = t;
      ctx.clearRect(0, 0, cw, ch);
      var f = dt / 16.7,
        i,
        p,
        k,
        a;
      for (i = parts.length - 1; i >= 0; i--) {
        p = parts[i];
        p.life += dt;
        if (p.life >= p.max) {
          parts.splice(i, 1);
          continue;
        }
        k = p.life / p.max;
        if (p.fl) {
          /* a colourful flower that opens (bud to bloom), then drifts down swaying like a petal */
          p.vy = Math.min(0.55, p.vy + 0.007 * f);
          p.vx *= Math.pow(0.975, f);
          p.x += p.vx * f + Math.sin(p.life / 300 + p.ph) * 0.4 * f;
          p.y += p.vy * f;
          p.rot += p.vr * dt;
          a = Math.min(1, (1 - k) * 2.6) * 0.96;
          var o = eob(Math.min(1, p.life / p.bl)),
            R = p.r * Math.max(0.05, o) * (1 - 0.12 * k),
            n = p.kind === 0 ? 5 : p.kind === 1 ? 6 : 8,
            j,
            as = a.toFixed(3),
            ln = p.kind === 1 ? 0.62 : 0.5,
            wd = p.kind === 0 ? 0.38 : 0.28;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(' + p.pal[0] + ',' + as + ')';
          for (j = 0; j < n; j++) {
            ctx.rotate(6.2832 / n);
            ctx.beginPath();
            ctx.ellipse(0, -R * ln, R * wd, R * ln, 0, 0, 6.2832);
            ctx.fill();
          }
          ctx.rotate(3.1416 / n);
          ctx.fillStyle = 'rgba(' + p.pal[1] + ',' + as + ')';
          for (j = 0; j < n; j++) {
            ctx.rotate(6.2832 / n);
            ctx.beginPath();
            ctx.ellipse(0, -R * ln * 0.55, R * wd * 0.62, R * ln * 0.55, 0, 0, 6.2832);
            ctx.fill();
          }
          ctx.fillStyle = 'rgba(190,95,0,' + as + ')';
          ctx.beginPath();
          ctx.arc(0, 0, R * 0.14, 0, 6.2832);
          ctx.fill();
          ctx.restore();
          continue;
        }
        p.x += p.vx * f;
        p.y += p.vy * f;
        p.vx *= Math.pow(0.965, f);
        p.vy *= Math.pow(0.965, f);
        p.rot += p.vr * dt;
        a = Math.pow(1 - k, 1.4) * 0.95;
        ctx.fillStyle = 'rgba(' + p.c + ',' + a.toFixed(3) + ')';
        if (p.star) {
          var r = p.r * (1.9 - 0.9 * k),
            q = r * 0.26;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.quadraticCurveTo(q, -q, r, 0);
          ctx.quadraticCurveTo(q, q, 0, r);
          ctx.quadraticCurveTo(-q, q, -r, 0);
          ctx.quadraticCurveTo(-q, -q, 0, -r);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (1.2 - 0.6 * k), 0, 6.283);
          ctx.fill();
        }
      }
      for (i = rings.length - 1; i >= 0; i--) {
        p = rings[i];
        p.life += dt;
        if (p.life >= p.max) {
          rings.splice(i, 1);
          continue;
        }
        k = p.life / p.max;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6 + (1 - Math.pow(1 - k, 3)) * 46, 0, 6.283);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = 'rgba(217,130,0,' + (0.5 * (1 - k)).toFixed(3) + ')';
        ctx.stroke();
      }

      if (parts.length || rings.length) raf(fxFrame);
      else {
        fxRun = false;
        ctx.clearRect(0, 0, cw, ch);
        ctx.canvas.style.display = 'none';
      }
    }
    /* trail: a few tiny sparks along the path of the cursor / finger */
    var lx = null,
      ly = 0,
      acc = 0,
      facc = 0;
    function trail(x, y, gap, fgap) {
      return;
      if (lx === null) {
        lx = x;
        ly = y;
        return;
      }
      var dx = x - lx,
        dy = y - ly,
        dd = Math.sqrt(dx * dx + dy * dy);
      lx = x;
      ly = y;
      acc += dd;
      facc += dd;
      if (acc > gap) {
        acc = 0;
        spark(x, y, { s: 0.32, r: 1 + Math.random() * 1.3, max: 620 + Math.random() * 420 });
      }
      if (facc > fgap) {
        facc = 0;
        spark(x, y, {
          fl: 1,
          r: (isTouch ? 10 : 9) + Math.random() * 6,
          s: 0.3,
          vy: 0.03,
          max: 1900 + Math.random() * 900,
        });
      }
    }
    /* taps/clicks: burst of sparks + expanding ring */
    var tap = null;
    d.addEventListener(
      'pointerdown',
      function (e) {
        if (e.pointerType === 'touch') {
          tap = { x: e.clientX, y: e.clientY, t: performance.now() };
          return;
        }
        if (e.button > 0) return;
        burst(e.clientX, e.clientY);
      },
      { passive: true, capture: true },
    );
    d.addEventListener(
      'pointerup',
      function (e) {
        if (e.pointerType !== 'touch' || !tap) return;
        var dx = e.clientX - tap.x,
          dy = e.clientY - tap.y;
        if (dx * dx + dy * dy < 144 && performance.now() - tap.t < 450) burst(e.clientX, e.clientY);
        tap = null;
      },
      { passive: true, capture: true },
    );
    d.addEventListener(
      'pointercancel',
      function () {
        tap = null;
      },
      { passive: true, capture: true },
    );
    d.addEventListener(
      'touchstart',
      function (e) {
        var t = e.touches[0];
        if (t) {
          lx = t.clientX;
          ly = t.clientY;
          acc = 0;
        }
      },
      { passive: true },
    );
    d.addEventListener(
      'touchend',
      function () {
        lx = null;
      },
      { passive: true },
    );

    /* desktop only: soft halo + ring + dot that follow the cursor (native cursor stays) */
    if (fine) {
      function mk(c) {
        var e = d.createElement('div');
        e.className = c;
        e.setAttribute('aria-hidden', 'true');
        d.body.appendChild(e);
        return e;
      }
      var halo = mk('mhalo'),
        ring = mk('mcur'),
        dot = mk('mdot');
      var cx = -200,
        cy = -200,
        rx = -200,
        ry = -200,
        hx = -200,
        hy = -200,
        vis = false,
        cRun = false;
      function show(on) {
        [halo, ring, dot].forEach(function (e) {
          e.classList.toggle('on', on);
        });
        vis = on;
      }
      var cT = 0;
      function cFrame(t) {
        var f = cT && t - cT < 100 ? (t - cT) / 16.7 : 1;
        cT = t;
        var a = 1 - Math.pow(0.7, f),
          b = 1 - Math.pow(0.88, f);
        rx = ease(rx, cx, a);
        ry = ease(ry, cy, a);
        hx = ease(hx, cx, b);
        hy = ease(hy, cy, b);
        dot.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
        ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
        halo.style.transform = 'translate3d(' + hx.toFixed(1) + 'px,' + hy.toFixed(1) + 'px,0)';
        if (Math.abs(cx - rx) + Math.abs(cy - ry) + Math.abs(cx - hx) + Math.abs(cy - hy) > 0.3)
          raf(cFrame);
        else cRun = false;
      }
      addEventListener(
        'pointermove',
        function (e) {
          if (e.pointerType === 'touch') return;
          cx = e.clientX;
          cy = e.clientY;
          if (!vis) {
            rx = hx = cx;
            ry = hy = cy;
            show(true);
          }
          if (!cRun) {
            cRun = true;
            raf(cFrame);
          }
          trail(cx, cy, 16, 85);
        },
        { passive: true },
      );
      var wacc = 0;
      addEventListener(
        'wheel',
        function (e) {
          if (!vis) return;
          wacc += Math.abs(e.deltaY);
          if (wacc > 240) {
            wacc = 0;
            spark(cx, cy, {
              fl: 1,
              r: 9 + Math.random() * 6,
              s: 0.6,
              vy: e.deltaY > 0 ? -0.35 : 0.15,
              bl: 520,
              max: 2000 + Math.random() * 800,
            });
          }
        },
        { passive: true },
      );
      d.addEventListener('mouseleave', function () {
        show(false);
        lx = null;
      });
      d.addEventListener(
        'pointerover',
        function (e) {
          if (e.pointerType === 'touch') return;
          var t = e.target,
            a = t.closest && t.closest('a,button');
          ring.classList.toggle('hov', !!a);
          ring.classList.toggle('cardo', !a && !!(t.closest && t.closest('.card')));
        },
        { passive: true },
      );
      d.addEventListener(
        'pointerdown',
        function (e) {
          if (e.pointerType !== 'touch') ring.classList.add('dn');
        },
        { passive: true },
      );
      d.addEventListener(
        'pointerup',
        function () {
          ring.classList.remove('dn');
        },
        { passive: true },
      );
    }
    /* hanging pots: one continuous GSAP sine pendulum, mirrored, easing in smoothly after the drop */
    matkis.forEach(function (m, i) {
      var s = i ? -1 : 1,
        A = 4.6;
      gsap.set(m, { transformOrigin: '50% 0%', force3D: true });
      (window.__mt = window.__mt || []).push(
        gsap
          .timeline({ delay: i ? 0.15 : 0 })
          .fromTo(
            m,
            { y: -40, rotation: 6 * s, opacity: 0 },
            { y: 0, rotation: 0, opacity: 1, duration: 1.4, ease: 'power3.out' },
          )
          .to(m, { rotation: A * s, duration: 0.9, ease: 'power1.inOut' })
          .to(m, { rotation: -A * s, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
      );
    });
    if ($('.top'))
      new IntersectionObserver(function (es) {
        var on = es[es.length - 1].isIntersecting;
        (window.__mt || []).forEach(function (a) {
          on ? a.resume() : a.pause();
        });
      }).observe($('.top'));
    /* a warm lamp-light that drifts down the page as you read (GSAP) */
    var mg = d.createElement('div');
    mg.className = 'mglow';
    mg.setAttribute('aria-hidden', 'true');
    d.body.appendChild(mg);
    gsap.set(mg, { xPercent: -50, yPercent: -50, y: innerHeight * 0.3, opacity: 0 });
    gsap.to(mg, { opacity: 1, duration: 2.4, delay: 0.5, ease: 'power2.out' });
    gsap.set(mg, { xPercent: -42 });
    var gy = gsap.quickTo(mg, 'y', { duration: 1.6, ease: 'power3.out' });
    var SH = d.documentElement.scrollHeight;
    if (window.ResizeObserver)
      new ResizeObserver(function () {
        SH = d.documentElement.scrollHeight;
      }).observe(d.body);
    function glowY() {
      var H = Math.max(
        1,
        (window.ResizeObserver ? SH : d.documentElement.scrollHeight) - innerHeight,
      );
      gy(innerHeight * (0.22 + 0.56 * cl(scrollY / H, 0, 1)));
    }
    addEventListener('scroll', glowY, { passive: true });
    addEventListener('resize', glowY);
    glowY();
    /* switching language replays the line-by-line reveal on whatever is on screen */
    var langT = 0;
    new MutationObserver(function () {
      clearTimeout(langT);
      langT = setTimeout(function () {
        var vh = innerHeight,
          list = $$('.intro>*,.band h1,.outro>*,h2.sec,.card .in>*,.sign>b,.sign>span,.cdt').filter(
            function (e) {
              var r = e.getBoundingClientRect();
              return r.bottom > 0 && r.top < vh && e.classList.contains('go');
            },
          );
        list.forEach(function (e) {
          e.classList.remove('go', 'mdone');
        });
        void h.offsetWidth;
        list.forEach(function (e, i) {
          go(e, i * 70);
        });
      }, 170);
    }).observe(h, { attributes: true, attributeFilter: ['lang'] });
  } catch (err) {
    h.classList.remove('mo');
    $$('m-arch').forEach(function (e) {
      e.remove();
    });
    if (window.console) console.warn('motion layer disabled', err);
  }
})();
