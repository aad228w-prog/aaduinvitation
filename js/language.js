(function () {
  var l = document.querySelector('.lang');
  if (l)
    l.addEventListener('click', function (e) {
      if (!e.target.closest('button')) return;
      l.classList.remove('sq');
      void l.offsetWidth;
      l.classList.add('sq');
    });
})();
