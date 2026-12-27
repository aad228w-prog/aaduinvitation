(function () {
  var d = document;
  var TC = matchMedia('(hover:none),(pointer:coarse)').matches;
  var LPX = function () {
    return false;
  };
  var cv = d.createElement('canvas');
  cv.id = 'bfx';
  cv.style.display = 'none';
  d.body.appendChild(cv);
  var x = cv.getContext('2d'),
    P = [],
    lx = 0,
    ly = 0,
    n = 0,
    run = false,
    F = ['#f06292', '#e53965', '#ff8a3d', '#ffc21a', '#b27ae0', '#ff6f61'],
    C = ['#f6a21a', '#ffc53d', '#f06292', '#f58a2a'];
  var sw, sh;
  function size() {
    var r = Math.min(TC ? 1.25 : 2, devicePixelRatio || 1),
      hh = Math.max(innerHeight, screen.height || 0);
    if (sw === innerWidth && sh && hh <= sh) return;
    sw = innerWidth;
    sh = hh;
    cv.width = sw * r;
    cv.height = sh * r;
    cv.style.height = sh + 'px';
    x.setTransform(r, 0, 0, r, 0, 0);
  }
  size();
  addEventListener('resize', size);
  function add(px, py) {
    n++;
    var b = n % 4 === 0,
      f = !b;
    P.push({
      x: px,
      y: py,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.7) * 1.2,
      a: 1,
      b: b,
      f: f,
      r: b ? 11 + Math.random() * 5 : f ? 7 + Math.random() * 6 : 2 + Math.random() * 3,
      c: b
        ? ['#e91e63', '#7c4dff', '#0fa3d6', '#ff6d00', '#14a96b'][(n / 4) % 5]
        : F[Math.floor(Math.random() * F.length)],
      p: Math.random() * 6,
    });
    if (P.length > (TC ? 22 : 110)) P.shift();
    if (!run) {
      cv.style.display = '';
      run = true;
      requestAnimationFrame(draw);
    }
  }
  var dT = 0;
  function draw(t) {
    var f = dT && t - dT < 100 ? (t - dT) / 16.7 : 1;
    dT = t;
    x.clearRect(0, 0, sw, sh);
    var w = 0,
      i,
      p,
      si,
      j,
      k;
    for (i = 0; i < P.length; i++) {
      p = P[i];
      p.a -= (p.b ? 0.009 : p.f ? 0.012 : 0.022) * f;
      if (p.a <= 0) continue;
      p.x += p.vx * f;
      p.y += p.vy * f;
      p.g = Math.min(1, (p.g || 0) + 0.09 * f);
      x.save();
      x.globalAlpha = p.a * p.g;
      x.translate(p.x, p.y);
      var z = 0.4 + 0.6 * p.g * (2 - p.g);
      x.scale(z, z);
      x.fillStyle = p.c;
      x.beginPath();
      if (p.b) {
        p.vy -= 0.008 * f;
        var wd = 0.3 + 0.7 * Math.abs(Math.sin(t / 90 + p.p)),
          r = p.r;
        x.scale(wd, 1);
        for (si = -1; si <= 1; si += 2) {
          x.ellipse(si * r * 0.55, -r * 0.25, r * 0.65, r * 0.5, si * -0.5, 0, 7);
          x.closePath();
          x.ellipse(si * r * 0.4, r * 0.4, r * 0.4, r * 0.35, si * 0.5, 0, 7);
          x.closePath();
        }
        x.fill();
        x.fillStyle = 'rgba(255,241,196,.9)';
        x.beginPath();
        for (si = -1; si <= 1; si += 2) {
          x.ellipse(si * r * 0.6, -r * 0.28, r * 0.3, r * 0.21, si * -0.5, 0, 7);
          x.closePath();
          x.ellipse(si * r * 0.4, r * 0.42, r * 0.17, r * 0.14, 0, 0, 7);
          x.closePath();
        }
        x.fill();
        x.fillStyle = '#7a3f10';
        x.beginPath();
        x.ellipse(0, 0, r * 0.11, r * 0.6, 0, 0, 7);
      } else if (p.f) {
        x.rotate(t / 600 + p.p);
        for (j = 0; j < 6; j++) {
          x.rotate(Math.PI / 3);
          x.moveTo(0, 0);
          x.ellipse(p.r * 0.62, 0, p.r * 0.62, p.r * 0.36, 0, 0, 7);
        }
        x.fill();
        x.fillStyle = '#ffe27a';
        x.beginPath();
        x.arc(0, 0, p.r * 0.3, 0, 7);
      } else {
        for (k = 0; k < 8; k++) {
          var q = k & 1 ? p.r * 0.35 : p.r * 1.6,
            g = (k * Math.PI) / 4;
          x.lineTo(Math.cos(g) * q, Math.sin(g) * q);
        }
      }
      x.fill();
      x.restore();
      P[w++] = p;
    }
    P.length = w;

    if (P.length) requestAnimationFrame(draw);
    else {
      run = false;
      cv.style.display = 'none';
    }
  }
  function move(e) {
    var p = e.touches ? e.touches[0] : e,
      px = p.clientX,
      py = p.clientY,
      gap = TC ? 38 : 13,
      dx = px - lx,
      dy = py - ly,
      dd = Math.hypot(dx, dy);
    if (dd <= gap) return;
    if (dd > 220) {
      lx = px;
      ly = py;
      add(px, py);
      return;
    }
    var n = Math.floor(dd / gap),
      sx = lx,
      sy = ly;
    for (var i = 1; i <= n; i++) {
      lx = sx + (dx * i * gap) / dd;
      ly = sy + (dy * i * gap) / dd;
      add(lx, ly);
    }
  }
  if (!TC) addEventListener('pointermove', move, { passive: true });
  else if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    addEventListener('touchmove', move, { passive: true });
  var m = d.createElement('div');
  m.id = 'mask';
  d.body.appendChild(m);
  var mt,
    st = 0;
  var gx,
    gy,
    gq = false;
  function glow(e) {
    var p = e.touches ? e.touches[0] : e;
    gx = p.clientX;
    gy = p.clientY;
    if (gq) return;
    gq = true;
    requestAnimationFrame(function () {
      gq = false;
      m.style.transform = 'translate3d(' + gx + 'px,' + gy + 'px,0)';
      m.style.opacity = 1;
      clearTimeout(mt);
      mt = setTimeout(function () {
        m.style.opacity = 0;
      }, 700);
    });
  }
  if (!TC) addEventListener('pointermove', glow, { passive: true });
  addEventListener(
    'scroll',
    function () {
      if (TC || LPX()) return;
      var t = Date.now();
      if (t - st < (TC ? 170 : 90)) return;
      st = t;
      for (var i = 0; i < (TC ? 1 : 2); i++) {
        var e = Math.random() * innerWidth * 0.18;
        add(i ? innerWidth - e : e, innerHeight * (0.15 + Math.random() * 0.75));
      }
    },
    { passive: true },
  );
  addEventListener(
    'pointerdown',
    function (e) {
      if (e.pointerType === 'touch' || LPX()) return;
      for (var i = 0; i < 12; i++) add(e.clientX, e.clientY);
    },
    { passive: true },
  );
})();
