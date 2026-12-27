(function () {
  var d = document,
    box = d.querySelector('.pc');
  if (!box) return;
  var T = new Date('2027-02-18T08:00:00+05:30').getTime(),
    timer,
    seen = false;
  var U = [].map.call(box.children, function (o) {
    var l = o.querySelector('span');
    o.textContent = '';
    var n = d.createElement('div'),
      b = d.createElement('b');
    n.className = 'n';
    n.appendChild(b);
    o.append(n, l);
    return { n: b, v: null };
  });
  function tick() {
    clearTimeout(timer);
    var S = Math.max(0, (T - Date.now()) / 1000),
      w = Math.floor(S),
      v = [Math.floor(w / 86400), Math.floor(w / 3600) % 24, Math.floor(w / 60) % 60, w % 60];
    U.forEach(function (u, i) {
      var t = (v[i] < 10 ? '0' : '') + v[i];
      if (t === u.v) return;

      if (u.v !== null && u.n.animate)
        u.n.animate(
          [
            { transform: 'translateY(-90%)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' },
        );
      u.n.textContent = u.v = t;
    });
    if (S > 0 && seen && !d.hidden) timer = setTimeout(tick, (S % 1) * 1000 + 20);
  }
  /* keeps scroll-effect flowers off the clock */
  var ckR = null;
  function ckInv() {
    ckR = null;
  }
  addEventListener('resize', ckInv);
  addEventListener('load', ckInv);
  if (window.ResizeObserver) new ResizeObserver(ckInv).observe(d.body);
  new MutationObserver(ckInv).observe(d.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
  window.keepClock = function (c) {
    if (!seen) return;
    if (!ckR) {
      var r = box.getBoundingClientRect();
      ckR = { l: r.left, t: r.top + scrollY, w: r.width, h: r.height };
    }
    c.clearRect(ckR.l - 4, ckR.t - scrollY - 4, ckR.w + 8, ckR.h + 8);
  };
  d.addEventListener('visibilitychange', tick);
  if (window.IntersectionObserver)
    new IntersectionObserver(function (e) {
      seen = e[e.length - 1].isIntersecting;
      if (seen) box.classList.add('in');
      tick();
    }).observe(box);
  else {
    seen = true;
    box.classList.add('in');
  }
  tick();
})();
