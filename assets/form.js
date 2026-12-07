/* form.js - the feedback form has no server. Submit builds a WhatsApp message
   from the three fields and opens it; the email button beside it carries the
   same text into a mail draft. Nothing is posted anywhere. */
(function () {
  var f = document.querySelector('form.fbform');
  if (!f) return;
  var v = function (n) { var el = f.elements[n]; return el ? String(el.value || '').trim() : ''; };
  var L = function (k, d) { return f.getAttribute('data-l-' + k) || d; };
  function text() {
    var name = v('name'), msg = v('thoughts'), link = v('link');
    var s = (f.getAttribute('data-subject') || 'Feedback') + '\n';
    if (name) s += L('name', 'Name') + ': ' + name + '\n';
    s += '\n' + L('msg', 'Message') + ':\n' + msg;
    if (link) s += '\n\n' + L('link', 'Link') + ': ' + link;
    return s;
  }
  function wa() {
    return 'https://wa.me/' + (f.getAttribute('data-wa') || '') +
           '?text=' + encodeURIComponent(text());
  }
  function mail() {
    return 'mailto:' + (f.getAttribute('data-mail') || '') +
           '?subject=' + encodeURIComponent(f.getAttribute('data-subject') || 'Feedback') +
           '&body=' + encodeURIComponent(text());
  }
  var email = f.querySelector('[data-email]');
  function sync() { if (email) email.href = mail(); }
  f.addEventListener('input', sync);
  f.addEventListener('change', sync);
  sync();
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var url = wa(), w = null;
    try { w = window.open(url, '_blank', 'noopener'); } catch (err) { w = null; }
    if (!w) window.location.href = url;
    var note = f.querySelector('.fbnote');
    if (note) note.hidden = false;
  });
})();
