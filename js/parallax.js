(function () {
  var d = document,
    h = d.documentElement;
  if (
    matchMedia('(prefers-reduced-motion:reduce)').matches ||
    !('IntersectionObserver' in window) ||
    !window.CSS ||
    !CSS.supports('translate', '0 0')
  )
    return;
  var els = [].slice.call(
    d.querySelectorAll('.intro>*,.band h1,.outro>*,h2.sec,.card .in>*,.sign>b,.sign>span,.cdt'),
  );
  els.forEach(function (e) {
    e.classList.add('rl');
  });
  function begin() {
    if (begin.done) return;
    begin.done = 1;
    var n = 0,
      q = 0;
    var io = new IntersectionObserver(
      function (es) {
        var i = 0;
        es.forEach(function (x) {
          if (!x.isIntersecting) return;
          x.target.style.transitionDelay = i++ * 90 + 'ms';
          x.target.classList.add('up');
          io.unobserve(x.target);
        });
      },
      { rootMargin: '0px 0px -4% 0px' },
    );
    els.forEach(function (e) {
      io.observe(e);
    });
  }
  if (h.classList.contains('wl')) {
    d.addEventListener('welopen', begin);
    setTimeout(begin, 6000);
  } else begin();
  var top = d.querySelector('.top'),
    tick = 0;
  addEventListener(
    'scroll',
    function () {
      if (tick || !top) return;
      tick = 1;
      requestAnimationFrame(function () {
        tick = 0;
        if (scrollY < 600) top.style.translate = '0 ' + (scrollY * 0.18).toFixed(1) + 'px';
      });
    },
    { passive: true },
  );
})();
