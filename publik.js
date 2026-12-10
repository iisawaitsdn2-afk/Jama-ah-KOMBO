/* KOMBO JAMA'AH — public prayer schedule landing page */
(function () {
  'use strict';
  if (typeof SHOL === 'undefined' || typeof render !== 'function') {
    console.error('KOMBO public page: SHOL/render belum tersedia.');
    return;
  }

  var app = document.getElementById('app');
  var login = document.getElementById('login');
  if (!app || !login) return;

  var style = document.createElement('style');
  style.textContent = [
    '#pub{display:none;position:fixed;inset:0;z-index:90;overflow:auto;padding:24px 16px 40px;background:var(--bg);color:var(--tx);font-family:Poppins,system-ui,sans-serif}',
    '.pub-wrap{max-width:900px;margin:0 auto}',
    '.pub-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 22px}',
    '.pub-brand{display:flex;align-items:center;gap:11px;font-weight:800;letter-spacing:.08em}',
    '.pub-brand .pub-logo{width:40px;height:40px;border-radius:11px;object-fit:cover;display:block}',
    '.pub-brand small{display:block;color:var(--mu);font-size:11px;letter-spacing:.2em}',
    '.pub-intro{background:var(--g);color:#fff;border-radius:22px;padding:26px 24px;margin:0 0 20px;box-shadow:var(--sh)}',
    '.pub-intro h1{font-size:24px;margin:0 0 8px;line-height:1.25}',
    '.pub-intro p{margin:0 0 14px;line-height:1.7;font-size:14px;opacity:.95}',
    '.pub-intro ul{margin:0 0 16px;padding-left:20px;font-size:14px;line-height:1.8}',
    '.pub-intro a{color:#fff;font-weight:700}',
    '.pub-note{text-align:center;margin:22px auto 0;max-width:650px;font-size:12px;color:var(--mu);line-height:1.7}',
    '#pub-root{min-height:200px}',
    '#login .pub-back{display:block;text-align:center;margin:18px 0 4px;color:#9fd4c2;font-size:13px;text-decoration:none}',
    '@media(max-width:520px){#pub{padding:16px 12px 30px}.pub-head{align-items:flex-start}.pub-head .btn{padding:9px 12px;font-size:12px}}'
  ].join('');
  document.head.appendChild(style);

  var pub = document.createElement('section');
  pub.id = 'pub';
  pub.innerHTML =
    '<div class="pub-wrap">' +
      '<header class="pub-head">' +
        '<div class="pub-brand"><img class="pub-logo" src="ikon-512.png" alt="Logo KOMBO"><span>KOMBO<small>JAMA\'AH</small></span></div>' +
        '<button type="button" class="btn" id="pub-login">Masuk Pengurus</button>' +
      '</header>' +
      '<section class="pub-intro">' +
        '<h1>Kenali KOMBO JAMA\'AH</h1>' +
        '<p>Aplikasi web pondok pesantren untuk mengelola data jama\'ah per kelas, mencatat dan merekap pelanggaran, serta melihat jadwal sholat harian. Bisa dibuka dari HP maupun komputer.</p>' +
        '<ul><li>Data jama\'ah per kelas</li><li>Catatan dan rekap pelanggaran</li><li>Jadwal sholat sesuai lokasi</li></ul>' +
        '<a href="tentang.html">Baca selengkapnya tentang aplikasi →</a>' +
      '</section>' +
      '<div id="pub-root"><div id="sh-root"></div></div>' +
      '<p class="pub-note">Jadwal sholat dapat dilihat oleh umum. Data jama\'ah, rekap, dan pengaturan hanya tersedia bagi pengurus setelah login.</p>' +
    '</div>';
  document.body.appendChild(pub);

  function showPublic() {
    pub.style.display = 'block';
    app.style.display = 'none';
    login.style.display = 'none';
    document.documentElement.dataset.t = (typeof D !== 'undefined' && D.theme) || 'dark';
    SHOL.view();
  }

  function showLoginPage() {
    pub.style.display = 'none';
    app.style.display = 'none';
    if (typeof showLogin === 'function') showLogin();
    else login.style.display = 'flex';
  }

  document.getElementById('pub-login').addEventListener('click', showLoginPage);

  var loginInner = login.querySelector('.lg-inner');
  if (loginInner) {
    var back = document.createElement('a');
    back.className = 'pub-back';
    back.href = '#jadwal-sholat';
    back.textContent = '← Kembali ke jadwal sholat';
    back.addEventListener('click', function (event) {
      event.preventDefault();
      showPublic();
    });
    loginInner.appendChild(back);

    var about = document.createElement('a');
    about.className = 'pub-back';
    about.href = 'tentang.html';
    about.textContent = 'Tentang aplikasi';
    loginInner.appendChild(about);
  }

  var originalRender = render;
  window.render = function () {
    if (typeof S !== 'undefined' && S) {
      pub.style.display = 'none';
      app.style.display = '';
      return originalRender.apply(this, arguments);
    }
    showPublic();
  };

  var originalLogout = logout;
  window.logout = function () {
    var result = originalLogout.apply(this, arguments);
    if (typeof S === 'undefined' || !S) showPublic();
    return result;
  };

  // Halaman awal publik untuk pengunjung yang belum login.
  // Pengurus yang sesi loginnya masih tersimpan tetap langsung masuk aplikasi.
  if (typeof S !== 'undefined' && S) window.render();
  else showPublic();
})();
