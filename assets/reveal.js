/* reveal.js — scroll reveals, the top bar state and nothing else.
   Runs only when the root element carries .js, which the inline head
   script sets when IntersectionObserver exists and the visitor has not
   asked for reduced motion. Every element is left with no reveal class
   and no inline style once it has settled, so the finished page is the
   plain page. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js')) return;
  window.__rv = true;

  /* top bar: cream and blur once the page has moved 40px */
  var bar = document.querySelector('header.site') || document.querySelector('.topbar');
  if (bar) {
    var upd = function () {
      if ((window.pageYOffset || window.scrollY || 0) > 40) bar.classList.add('scrolled');
      else bar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', upd, { passive: true });
    upd();
  }

  var items = [].slice.call(document.querySelectorAll('.rv'));
  if (!items.length) return;

  function settle(el) {
    el.classList.remove('rv', 'in');
    el.style.transitionDelay = '';
  }
  function reveal(el) {
    if (el.classList.contains('in')) return;
    var d = parseInt(el.getAttribute('data-rv') || '0', 10) || 0;
    el.style.transitionDelay = d + 'ms';
    el.classList.add('in');
    setTimeout(function () { settle(el); }, d + 780);
  }

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (!entries[i].isIntersecting) continue;
      io.unobserve(entries[i].target);
      reveal(entries[i].target);
    }
  }, { threshold: 0.01, rootMargin: '0px 0px -6% 0px' });

  for (var i = 0; i < items.length; i++) io.observe(items[i]);

  /* anything already on screen when the page finishes loading is shown
     even if the observer never reported it */
  function sweep() {
    var h = window.innerHeight || 800;
    for (var j = 0; j < items.length; j++) {
      var r = items[j].getBoundingClientRect();
      if (r.top < h * 0.96 && r.bottom > 0) reveal(items[j]);
    }
  }
  if (document.readyState === 'complete') setTimeout(sweep, 30);
  else window.addEventListener('load', function () { setTimeout(sweep, 30); });
})();
