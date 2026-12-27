(function () {
  var d = document;
  /* decode every image early so none appears blank while scrolling */
  [].forEach.call(d.images, function (i) {
    if (i.decode) i.decode().catch(function () {});
  });
  (
    window.requestIdleCallback ||
    function (f) {
      setTimeout(f, 400);
    }
  )(
    function () {
      ['.band', '.card', '.bg .m', '.bg .t', '.bg .b'].forEach(function (q) {
        var e = d.querySelector(q);
        if (!e) return;
        var m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(e).backgroundImage);
        if (m) {
          var im = new Image();
          im.src = m[1];
          if (im.decode) im.decode().catch(function () {});
        }
      });
    },
    { timeout: 2500 },
  );
  /* pause looping CSS animations in sections that are off screen */
  if (!window.IntersectionObserver || !d.getAnimations) return;
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        e.target.getAnimations({ subtree: true }).forEach(function (a) {
          if (!a.effect || a.effect.getTiming().iterations !== Infinity) return;
          if (e.isIntersecting) {
            if (a._off) {
              a._off = false;
              a.play();
            }
          } else if (a.playState === 'running') {
            a._off = true;
            a.pause();
          }
        });
      });
    },
    { rootMargin: '200px 0px' },
  );
  [].forEach.call(d.querySelectorAll('.page>*'), function (el) {
    io.observe(el);
  });
})();
