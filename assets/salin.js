/* Tombol "Salin kode" untuk setiap blok <pre><code>. Tanpa JavaScript, halaman tetap normal. */
(function () {
  function salin(teks) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(teks);
    return Promise.reject(new Error('clipboard tidak tersedia'));
  }
  document.querySelectorAll('.article pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code) return;
    var kotak = document.createElement('div');
    kotak.className = 'kode';
    pre.parentNode.insertBefore(kotak, pre);
    var tombol = document.createElement('button');
    tombol.type = 'button';
    tombol.className = 'salin';
    tombol.textContent = 'Salin kode';
    tombol.setAttribute('aria-live', 'polite');
    kotak.appendChild(tombol);
    kotak.appendChild(pre);
    var waktu;
    tombol.addEventListener('click', function () {
      salin(code.textContent).then(function () {
        tombol.textContent = 'Tersalin ✓';
      }, function () {
        var r = document.createRange();
        r.selectNodeContents(code);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
        tombol.textContent = 'Tekan Ctrl+C';
      });
      clearTimeout(waktu);
      waktu = setTimeout(function () { tombol.textContent = 'Salin kode'; }, 2500);
    });
  });
})();
