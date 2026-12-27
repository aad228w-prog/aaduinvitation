(function () {
  var q =
    '.intro>*,.outro>*,.band,.band h1,.photo,h2.sec,.card,.card .in>*,.cdt,.cd>div,.sign>b,.sign>span';
  [].forEach.call(document.querySelectorAll(q), function (e) {
    if (e.getBoundingClientRect().top < innerHeight) e.classList.add('go', 'mdone');
  });
})();
