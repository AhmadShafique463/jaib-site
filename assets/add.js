// jaib.pk/add (D17.62): the page "Add to JAIB" in the JAIB Gmail add-on opens when a browser shows it before the app.
// The email rides in the link's fragment (#v1.<payload>). Browsers never send a fragment to any server, and this page
// sends nothing anywhere: no fetch, no analytics, no outside scripts (its Content-Security-Policy forbids connections).
// On a phone it hands the fragment to the JAIB app (jaib://add#...); on a computer it draws a QR code of this page's
// address, here in the browser, for the phone to scan.
(function () {
  'use strict';
  var hash = location.hash || '';
  var ok = /^#v1\.[A-Za-z0-9_\-=]+$/.test(hash) && hash.length <= 8001;
  var phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  function show(id) { document.getElementById(id).hidden = false; }

  if (!ok) { show('none'); return; }
  if (phone) {
    document.getElementById('open').href = 'jaib://add' + hash;
    show('phone');
    return;
  }
  show('computer');
  var qr = null;
  try { qr = QR.encode(new TextEncoder().encode(location.href)); } catch (e) { qr = null; }
  if (!qr) { show('toolong'); document.getElementById('qr').hidden = true; return; }
  var canvas = document.getElementById('qr');
  var quiet = 4, n = qr.length + quiet * 2;
  var scale = Math.max(2, Math.floor(560 / n));
  canvas.width = canvas.height = n * scale;
  canvas.style.width = Math.min(n * scale, 560) + 'px';
  var g = canvas.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = '#000000';
  for (var y = 0; y < qr.length; y++) {
    for (var x = 0; x < qr.length; x++) {
      if (qr[y][x]) g.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
    }
  }
})();
