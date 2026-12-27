(function () {
  var d = document,
    h = d.documentElement;
  if ('IntersectionObserver' in window) {
    var o = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          e.target.classList.toggle('ofs', !e.isIntersecting);
        });
      },
      { rootMargin: '120px' },
    );
    [].forEach.call(d.querySelectorAll('#pg>*'), function (el) {
      o.observe(el);
    });
  }
})();
