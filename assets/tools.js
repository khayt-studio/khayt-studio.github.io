/* estimator and work filters: no server, no dependencies, progressive */
(function () {
  var est = document.querySelector('.est');
  if (est) {
    est.hidden = false;
    var boxes = est.querySelectorAll('input[name="p"]'),
        sheets = est.querySelector('#est-sheets'),
        out = est.querySelector('[data-total]'),
        send = est.querySelector('.est-send'),
        base = send ? send.getAttribute('href') : '',
        fmt = function (n) { return '$' + n.toLocaleString('en-US'); },
        calc = function () {
          var total = 0, picked = [];
          for (var i = 0; i < boxes.length; i++) {
            if (!boxes[i].checked) continue;
            var v = parseInt(boxes[i].value, 10) || 0;
            if (v === 35) {
              var k = Math.max(1, Math.min(5, parseInt(sheets && sheets.value, 10) || 1));
              total += v * k;
              picked.push(boxes[i].closest('label').textContent.replace(/\s*\$\d+\s*$/, '').trim());
            } else { total += v; picked.push(boxes[i].closest('label').textContent.replace(/\s*\$\d+\s*$/, '').trim()); }
          }
          out.textContent = fmt(total);
          if (send) {
            var body = picked.length ? picked.join(' · ') : '';
            if (sheets && sheets.value && est.querySelector('input[value="35"]').checked) {
              body += ' · ' + sheets.previousElementSibling.textContent.trim() + ': ' + sheets.value;
            }
            body += ' · ' + out.parentNode.textContent.replace(/\s+/g, ' ').trim();
            send.setAttribute('href', base + '&body=' + encodeURIComponent(body));
          }
        };
    est.addEventListener('change', calc);
    est.addEventListener('input', calc);
    calc();
  }

  var box = document.querySelector('.filters');
  if (box) {
    box.hidden = false;
    var chips = box.querySelectorAll('.chip'),
        cards = document.querySelectorAll('.workgrid .card'),
        status = document.querySelector('.filters-status');
    if (status) status.hidden = false;
    var apply = function (cat) {
      var shown = 0;
      for (var i = 0; i < cards.length; i++) {
        var ok = cat === 'all' || cards[i].getAttribute('data-cat') === cat;
        cards[i].hidden = !ok;
        if (ok) shown++;
      }
      if (status) status.textContent = shown + ' / ' + cards.length;
    };
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function () {
        for (var j = 0; j < chips.length; j++) chips[j].setAttribute('aria-pressed', 'false');
        this.setAttribute('aria-pressed', 'true');
        apply(this.getAttribute('data-f'));
      });
    }
  }

/* comparison table: say so when it scrolls sideways */
(function () {
  var wrap = document.querySelector('.cmpwrap'),
      hint = document.querySelector('.cmp-hint');
  if (!wrap || !hint) return;
  var check = function () {
    hint.hidden = wrap.scrollWidth <= wrap.clientWidth + 1;
  };
  check();
  window.addEventListener('resize', check, { passive: true });
})();
})();
