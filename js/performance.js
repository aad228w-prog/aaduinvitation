/* perf tier: static hints + a short runtime frame probe. html.lp = "lean performance" (same design, lighter effects) */
(function () {
  var h = document.documentElement,
    n = navigator,
    c = n.connection || {},
    q = location.search;
  var low =
    (n.hardwareConcurrency || 8) <= 4 ||
    (n.deviceMemory || 8) <= 3 ||
    c.saveData ||
    /(^|-)2g$/.test(c.effectiveType || '');
  if (/perf=low/.test(q)) low = true;
  if (/perf=high/.test(q)) low = false;
  if (low) h.classList.add('lp');
  if (/perf=(low|high)/.test(q)) return;
  function probe() {
    if (h.classList.contains('lp') || document.hidden) return;
    var a = [],
      l = 0,
      i = 0;
    (function f(t) {
      if (l) a.push(t - l);
      l = t;
      if (++i < 44) requestAnimationFrame(f);
      else {
        a.sort(function (x, y) {
          return x - y;
        });
        if ((a[a.length >> 1] || 0) > 28) h.classList.add('lp');
      }
    })(performance.now());
  }
  addEventListener('load', function () {
    setTimeout(probe, 3800);
  });
  var once = 0;
  addEventListener(
    'scroll',
    function () {
      if (once++) return;
      setTimeout(probe, 120);
    },
    { passive: true },
  );
})();
