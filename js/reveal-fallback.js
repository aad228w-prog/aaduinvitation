(function () {
  var h = document.documentElement;
  try {
    if (
      !matchMedia('(prefers-reduced-motion:reduce)').matches &&
      'IntersectionObserver' in window &&
      window.CSS &&
      CSS.supports &&
      CSS.supports('translate', '0 0') &&
      CSS.supports('clip-path', 'inset(0)')
    ) {
      h.classList.add('mo');
      setTimeout(function () {
        if (!window.__mo) h.classList.remove('mo');
      }, 5000);
    }
  } catch (e) {}
})();
