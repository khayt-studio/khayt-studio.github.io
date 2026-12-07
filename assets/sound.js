/* sound.js — a short soft click on the primary buttons and the language
   switch. Off by default; the choice is remembered; nothing is ever
   played without a click from the visitor. Built with the Web Audio API,
   so there is no audio file to download. */
(function () {
  var KEY = 'khayt.snd', on = false, ac = null;
  try { on = localStorage.getItem(KEY) === '1'; } catch (e) {}

  function ctx() {
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    if (!ac) { try { ac = new C(); } catch (e) { return null; } }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }

  function click() {
    if (!on) return;
    var a = ctx(); if (!a) return;
    var t = a.currentTime, dur = 0.045, n = Math.floor(a.sampleRate * dur);
    var buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) { var k = 1 - i / n; d[i] = (Math.random() * 2 - 1) * k * k; }
    var src = a.createBufferSource(); src.buffer = buf;
    var hp = a.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 420;
    var lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; lp.Q.value = 0.7;
    var g = a.createGain(); g.gain.value = 0.05;
    src.connect(hp); hp.connect(lp); lp.connect(g); g.connect(a.destination);
    src.start(t); src.stop(t + dur);
  }

  function paint() {
    var b = document.querySelector('.snd');
    if (!b) return;
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) b.classList.add('on'); else b.classList.remove('on');
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.snd, .btn, a.lang') : null;
    if (!t) return;
    if (t.classList.contains('snd')) {
      on = !on;
      try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (err) {}
      paint();
      click();
      return;
    }
    click();
  }, true);

  paint();
})();
