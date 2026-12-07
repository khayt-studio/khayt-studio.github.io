/* form.js — the feedback form has no server. It builds a mailto: message
   from the three fields and hands it to the visitor's mail app. Without
   script the form still posts to the address in its action. */
(function () {
  var f = document.querySelector('form.fbform');
  if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (n) { var el = f.elements[n]; return el ? String(el.value || '').trim() : ''; };
    var name = v('name'), msg = v('thoughts'), link = v('link');
    var mail = f.getAttribute('data-mail') || '';
    var subject = f.getAttribute('data-subject') || 'Feedback';
    var body = (f.getAttribute('data-l-name') || 'Name') + ': ' + name +
               '\n\n' + (f.getAttribute('data-l-msg') || 'Message') + ':\n' + msg +
               (link ? '\n\n' + (f.getAttribute('data-l-link') || 'Link') + ': ' + link : '');
    window.location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent(subject) +
                           '&body=' + encodeURIComponent(body);
    var note = f.querySelector('.fbnote');
    if (note) note.hidden = false;
  });
})();
