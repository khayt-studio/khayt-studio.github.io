/* lang.js — the language switch remembers the visitor's choice.
   The toggle is a plain link, so it works with no script at all.
   With script, the stored choice is applied once per page: a visitor
   who chose English and lands on an Arabic page is sent to its English
   counterpart, and the other way round. sessionStorage stops any loop. */
(function () {
  var KEY = 'khayt-lang';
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
    var guard = 'khayt-lang-' + mine + ':' + location.pathname;
    if (sessionStorage.getItem(guard)) return;
    sessionStorage.setItem(guard, '1');
    location.replace(a.getAttribute('href'));
  } catch (e) {}
})();
