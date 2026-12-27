/* Android: open map links in Chrome */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="https://www.google.com/maps/"]');
  if (!a || !/Android/i.test(navigator.userAgent)) return;
  e.preventDefault();
  location.href =
    'intent://' +
    a.href.slice(8) +
    '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' +
    encodeURIComponent(a.href) +
    ';end';
});
