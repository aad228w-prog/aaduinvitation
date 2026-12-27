(function () {
  var h = document.documentElement,
    w = document.getElementById('wel');
  try {
    if (!h.classList.contains('mo') || sessionStorage.getItem('wel')) return;
    sessionStorage.setItem('wel', '1');
  } catch (e) {
    return;
  }
  try {
    var l = 'en',
      t = {
        en: ['|| Shri Ganeshaya Namah ||', 'Arinjay Bahuguna', 'Mundan Invitation'],
        pa: ['ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ', 'ਅਰਿੰਜੈ ਬਹੁਗੁਣਾ', 'ਮੁੰਡਨ ਸੱਦਾ'],
      }[l];
    if (t)
      [].forEach.call(w.querySelectorAll('p'), function (p, i) {
        p.textContent = t[i];
      });
  } catch (e) {}
  w.querySelector('.ic').style.setProperty('--g', 'url("' + w.querySelector('.ic img').src + '")');
  h.classList.add('wl', 'hw');
  var busy = 0;
  function reveal() {
    if (busy) return;
    busy = 1;
    var r = w.querySelector('.wr').getBoundingClientRect(),
      q = 0.34,
      W = innerWidth,
      H = innerHeight,
      x = (r.left + r.width / 2) * q,
      y = (r.top + r.height / 2) * q,
      cv = document.createElement('canvas'),
      c = cv.getContext('2d'),
      t0 = 0,
      max;
    cv.width = Math.ceil(W * q);
    cv.height = Math.ceil(H * q);
    cv.className = 'rv-cv';
    max = Math.hypot(Math.max(x, cv.width - x), Math.max(y, cv.height - y));
    function draw(R) {
      var bg = c.createRadialGradient(
        cv.width * 0.5,
        cv.height * 0.38,
        0,
        cv.width * 0.5,
        cv.height * 0.38,
        Math.max(cv.width, cv.height) * 0.75,
      );
      bg.addColorStop(0, '#fffdf5');
      bg.addColorStop(0.55, '#fff3d8');
      bg.addColorStop(1, '#ffe8bb');
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = bg;
      c.fillRect(0, 0, cv.width, cv.height);
      if (R <= 0) return;
      var g = c.createRadialGradient(x, y, R * 0.82, x, y, R);
      g.addColorStop(0, '#000');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, R, 0, 7);
      c.fill();
    }
    draw(0);
    document.body.appendChild(cv);
    w.classList.add('cr');
    function step(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / 1000);
      draw((((1 - Math.cos(Math.PI * k)) / 2) * (max + 2)) / 0.82);
      if (k < 1) requestAnimationFrame(step);
      else {
        cv.remove();
        h.classList.remove('wl', 'hw');
        document.dispatchEvent(new Event('welopen'));
      }
    }
    setTimeout(function () {
      requestAnimationFrame(step);
    }, 220);
  }
  w.onclick = reveal;
  setTimeout(reveal, 2400);
})();
