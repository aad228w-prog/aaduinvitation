(function () {
  var d = document,
    h = d.documentElement;
  /* welcome icon reuses the header image, so it adds no weight */
  var g = d.querySelector('.gan img'),
    wi = d.querySelector('#wel img');
  if (g && wi) wi.src = g.src;
  if (!h.classList.contains('mo') || !window.__mo || !('IntersectionObserver' in window)) return;
  var up = false,
    ly = scrollY;
  addEventListener(
    'scroll',
    function () {
      if (scrollY !== ly) {
        up = scrollY < ly;
        ly = scrollY;
      }
    },
    { passive: true },
  );
  var groups = [].slice.call(
    d.querySelectorAll('.intro,.band,.photo,.outro,h2.sec,.card,.sign,.cdt'),
  );
  function parts(el) {
    if (el.matches('.intro,.outro,.sign'))
      return [[el, 0]].concat(
        [].map.call(el.children, function (k, i) {
          return [k, i * 120];
        }),
      );
    if (el.matches('.band'))
      return [
        [el, 0],
        [el.querySelector('h1'), 300],
      ];
    if (el.matches('.card'))
      return [[el, 0]].concat(
        [].map.call(el.querySelectorAll('.in>*'), function (k, i) {
          return [k, 260 + i * 80];
        }),
      );
    return [[el, 0]];
  }
  function play(el, wait) {
    parts(el).forEach(function (p) {
      var e = p[0];
      if (e.classList.contains('go')) return;
      e.classList.toggle('fu', up);
      e.style.setProperty('--d', p[1] + (wait || 0) + 'ms');
      e.classList.add('go');
    });
  }
  function reset(el) {
    parts(el).forEach(function (p) {
      p[0].classList.remove('go', 'mdone', 'fu');
    });
  }
  /* behind the welcome screen: rewind the first view so it plays as the curtain opens */
  var first = [];
  if (h.classList.contains('wl')) {
    first = groups.filter(function (e) {
      return e.getBoundingClientRect().top < innerHeight;
    });
    first.forEach(reset);
  }
  function start() {
    /* measured by position, not IntersectionObserver: the reveal masks would make an element look "off screen" to it.
     Reset only once fully off screen (no visible jump); replay on the way back in, either direction. */
    var q = 0;
    function check() {
      q = 0;
      var vh = innerHeight;
      groups.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -40 || r.top > vh + 40) {
          if (el.classList.contains('go')) reset(el);
        } else if (r.top < vh * 0.96 && r.bottom > 0) play(el);
      });
    }
    function ask() {
      if (!q) {
        q = 1;
        requestAnimationFrame(check);
      }
    }
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    ask();
  }
  if (first.length) {
    var done = false,
      open = function () {
        if (done) return;
        done = true;
        first.forEach(function (e, i) {
          up = false;
          play(e, 550 + i * 180);
        });
        start();
      };
    d.addEventListener('welopen', open);
    setTimeout(open, 6000);
  } else start();
})();
