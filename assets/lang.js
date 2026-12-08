/* lang.js — the language switch remembers the visitor's choice.
   The toggle is a plain link, so it works with no script at all.
   With script: the choice is stored on click, and when the visitor
   arrives from outside the site (a bookmark, a search result, a link
   someone sent) they are taken to the edition they last chose.
   In-site navigation is never second-guessed: any click on a link
   inside the site marks the next page load, so following a nav link
   always lands where that link points, whatever was chosen before. */
(function () {
  var KEY = 'khayt-lang';
  var NAV = 'khayt-nav';

  document.addEventListener('click', function (ev) {
    var t = ev.target;
    while (t && t !== document && !(t.tagName === 'A' && t.getAttribute('href'))) t = t.parentNode;
    if (!t || t === document) return;
    var h = t.getAttribute('href');
    if (!h || h.charAt(0) === '#' || h.indexOf('mailto:') === 0 || h.indexOf('tel:') === 0) return;
    try {
      if (new URL(h, location.href).origin !== location.origin) return;
      sessionStorage.setItem(NAV, '1');
    } catch (e) {}
  }, true);

  var a = document.querySelector('a.lang[data-lang]');
  if (!a) return;
  var mine = (document.documentElement.lang || 'ar').slice(0, 2);
  var target = a.getAttribute('data-lang');

  a.addEventListener('click', function () {
    try { localStorage.setItem(KEY, target); } catch (e) {}
  });

  try {
    var want = localStorage.getItem(KEY);
    if (!want || want === mine) return;
    if (sessionStorage.getItem(NAV)) { sessionStorage.removeItem(NAV); return; }
    var ref = document.referrer || '';
    if (ref && ref.indexOf(location.origin) === 0) return;
    var guard = 'khayt-lang-' + mine + ':' + location.pathname;
    if (sessionStorage.getItem(guard)) return;
    sessionStorage.setItem(guard, '1');
    location.replace(a.getAttribute('href'));
  } catch (e) {}
})();
