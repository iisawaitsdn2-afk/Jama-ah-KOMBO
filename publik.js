/* KOMBO JAMA'AH — halaman depan publik: pengenalan, amalan, dan jadwal sholat */
(function () {
  'use strict';
  if (typeof SHOL === 'undefined' || typeof render !== 'function') {
    console.error('KOMBO public page: SHOL/render belum tersedia.');
    return;
  }

  var app = document.getElementById('app');
  var login = document.getElementById('login');
  if (!app || !login) return;

  /* ---------- ikon ---------- */
  var IC = {
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>',
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"></path>',
    cal: '<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M3 9h18M8 2v4M16 2v4"></path>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>',
    doc: '<rect x="5" y="3" width="14" height="18" rx="2"></rect><path d="M9 8h6M9 12h6M9 16h4"></path>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"></path>',
    clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
    check: '<circle cx="12" cy="12" r="9"></circle><path d="M8 12.5l2.7 2.7L16 9.5"></path>'
  };
  function svg(name, size, extra) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + IC[name] + '</svg>';
  }

  /* ---------- data amalan ---------- */
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var AMALAN = [
    { c: 'harian', ic: 'moon', t: 'Sholat Tahajjud', d: 'Sholat malam, waktu utamanya sepertiga malam terakhir.', tag: 'MALAM' },
    { c: 'harian', ic: 'sun', t: 'Sholat Dhuha', d: 'Dikerjakan di pagi hari setelah matahari naik, minimal 2 rakaat.', tag: 'PAGI' },
    { c: 'dzikir', ic: 'book', t: 'Dzikir pagi dan petang', d: 'Dibaca setelah Subuh dan setelah Ashar.', tag: 'DZIKIR' },
    { c: 'harian', ic: 'star', t: 'Sholat Witir', d: 'Penutup sholat malam, dikerjakan setelah Isya.', tag: 'MALAM' },
    { c: 'mingguan', ic: 'cal', t: 'Puasa Senin dan Kamis', d: 'Puasa sunnah yang dikerjakan setiap pekan.', tag: 'MINGGUAN' }
  ];
  var JUMAT = [
    ['Mandi dan berpakaian rapi', 'Bersiap sebelum berangkat sholat Jumat.'],
    ['Membaca Surah Al-Kahfi', 'Dibaca pada hari Jumat.'],
    ['Memperbanyak sholawat', 'Bersholawat kepada Nabi Muhammad.'],
    ['Bersegera ke masjid', 'Berangkat lebih awal sebelum khutbah dimulai.']
  ];
  var HARIAN = [
    ['Sholat Dhuha', 'Dikerjakan di pagi hari setelah matahari naik.'],
    ['Dzikir pagi dan petang', 'Dibaca setelah Subuh dan setelah Ashar.'],
    ['Sholat Tahajjud', 'Sholat malam di sepertiga malam terakhir.'],
    ['Sholat Witir', 'Penutup sholat malam, dikerjakan setelah Isya.']
  ];

  function amalanHariIni(day) {
    if (day === 5) return { judul: 'Amalan sunnah hari Jumat', items: JUMAT };
    if (day === 1 || day === 4) {
      return { judul: 'Amalan hari ' + HARI[day], items: [['Puasa sunnah ' + HARI[day], 'Puasa sunnah yang dikerjakan setiap Senin dan Kamis.']].concat(HARIAN.slice(0, 3)) };
    }
    return { judul: 'Amalan hari ' + HARI[day], items: HARIAN };
  }

  /* ---------- gaya ---------- */
  var style = document.createElement('style');
  style.textContent = [
    '#pub{display:none;position:fixed;inset:0;z-index:90;overflow:auto;font-family:Poppins,system-ui,sans-serif;color:#E7F0EC;line-height:1.6;',
    '--bg:#0a2620;--card:#124236;--tx:#E7F0EC;--mu:#9cc9b5;--bd:#2a7a5f;--pr:#5fd6a0;--soft:#1a4d3d;--sh:0 4px 18px rgba(0,0,0,.3);background:#0a2a22}',
    '#pub *{box-sizing:border-box}',
    '.pub-page{min-height:100%;background:radial-gradient(1100px 700px at 50% 10%,rgba(7,30,24,.95),rgba(7,30,24,0) 72%),radial-gradient(800px 640px at -8% 35%,rgba(22,110,82,.7),rgba(22,110,82,0) 70%),radial-gradient(800px 640px at 108% 45%,rgba(22,110,82,.65),rgba(22,110,82,0) 70%),radial-gradient(1000px 520px at 50% 100%,rgba(42,168,106,.6),rgba(42,168,106,0) 70%),linear-gradient(180deg,#0e3b2e 0%,#0a2a22 45%,#0b3427 100%)}',
    '.pub-in{max-width:1136px;margin:0 auto}',
    '.pub-sec{padding:clamp(40px,7vw,84px) clamp(20px,5vw,72px)}',
    '.pub-nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;padding:20px clamp(20px,5vw,72px)}',
    '.pub-brand{display:flex;align-items:center;gap:12px;font-weight:800;letter-spacing:.08em;line-height:1.1;font-size:16px}',
    '.pub-brand img{width:42px;height:42px;border-radius:12px;object-fit:cover;display:block}',
    '.pub-brand small{display:block;font-size:11px;font-weight:500;letter-spacing:.28em;color:#9cc9b5}',
    '.pub-links{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px}',
    '.pub-links button.t{border:0;background:none;color:#d4eadf;font:500 14px Poppins,system-ui,sans-serif;padding:12px;cursor:pointer;border-radius:10px}',
    '.pub-links button.t:hover{color:#fff;background:rgba(255,255,255,.06)}',
    '.pub-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 26px;border:0;border-radius:14px;background:linear-gradient(135deg,#5fd6a0,#2aa86a);color:#0a2620;font:700 15px Poppins,system-ui,sans-serif;cursor:pointer;text-decoration:none}',
    '.pub-btn:hover{filter:brightness(1.06)}',
    '.pub-btn.sm{min-height:44px;padding:0 20px;font-size:14px;border-radius:12px}',
    '.pub-btn.ghost{background:none;border:1px solid #35906f;color:#E7F0EC;font-weight:600}',
    '.pub-btn.dark{background:linear-gradient(135deg,#0a2d22,#15805a);color:#E7F0EC}',
    '.pub-eyebrow{font-size:13px;font-weight:600;letter-spacing:.16em;color:#E9DFC4}',
    '.pub-h2{margin:8px 0 0;font-size:clamp(26px,3.6vw,36px);line-height:1.2;font-weight:700}',
    '.pub-lead{margin:10px 0 0;color:#d4eadf;max-width:560px}',
    '.pub-card{background:linear-gradient(160deg,#1a5c48,#124236 60%,#0d2f27);border:1px solid #2a7a5f;border-radius:20px;padding:24px}',
    '.pub-ico{width:46px;height:46px;border-radius:13px;background:linear-gradient(135deg,#1c6a52,#113d32);display:flex;align-items:center;justify-content:center;color:#5fd6a0;flex:none}',
    /* hero */
    '.pub-hero{display:flex;flex-wrap:wrap;align-items:center;gap:48px 56px}',
    '.pub-hero-l{flex:1 1 440px;min-width:0;display:flex;flex-direction:column;gap:22px;align-items:flex-start}',
    '.pub-hero-r{flex:1 1 340px;min-width:0}',
    '.pub-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid rgba(233,223,196,.35);color:#E9DFC4;font-size:13px;font-weight:500}',
    '.pub-pill i{width:6px;height:6px;border-radius:50%;background:#E9DFC4}',
    '.pub-h1{margin:0;font-size:clamp(32px,5.6vw,56px);line-height:1.12;font-weight:800;letter-spacing:-.01em}',
    '.pub-h1 span{background:linear-gradient(90deg,#5fd6a0,#2aa86a);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}',
    '.pub-hero-l p{margin:0;font-size:17px;color:#d4eadf;max-width:540px}',
    '.pub-hero-l .sm-note{font-size:13px;color:#9cc9b5;max-width:480px}',
    '.pub-row{display:flex;flex-wrap:wrap;gap:12px;padding-top:6px}',
    '.pub-steps{display:flex;flex-direction:column;gap:6px;margin-top:14px}',
    '.pub-step{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid #1f5a47}',
    '.pub-step:last-child{border-bottom:0}',
    '.pub-step b{flex:none;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#5fd6a0,#2aa86a);color:#0a2620;display:flex;align-items:center;justify-content:center;font-size:14px}',
    '.pub-step div{font-size:14px;color:#d4eadf}',
    '.pub-step div strong{display:block;font-size:15px;color:#fff}',
    /* fitur */
    '.pub-band{background:linear-gradient(180deg,#114535,#0b2f26);border-top:1px solid #1a4d3d;border-bottom:1px solid #1a4d3d}',
    '.pub-grid{display:flex;flex-wrap:wrap;gap:16px;margin-top:32px}',
    '.pub-grid>.pub-card{flex:1 1 240px;min-width:0}',
    '.pub-card h3{margin:16px 0 6px;font-size:17px;font-weight:700}',
    '.pub-card p{margin:0;font-size:14px;color:#d4eadf}',
    /* alur kerja */
    '.pub-diag{overflow-x:auto;margin-top:32px;border:1px solid #2a7a5f;border-radius:24px;padding:12px;background-color:#0a2620;background-image:linear-gradient(rgba(156,201,181,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(156,201,181,.08) 1px,transparent 1px);background-size:32px 32px}',
    '.pub-host{position:relative;width:1100px;height:560px;margin:0 auto}',
    '.pub-n{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;padding:8px;border:2px solid;border-radius:14px;font-size:12.5px;line-height:18px;color:#d4eadf}',
    '.pub-n b{font-size:16px;line-height:24px;color:#E7F0EC}',
    '.pub-n.g{background:rgba(231,240,236,.07);border-color:#9cc9b5}',
    '.pub-n.a{background:rgba(240,180,41,.14);border-color:#e0a82e}',
    '.pub-n.gr{background:rgba(34,197,94,.16);border-color:#34d399}',
    '.pub-n.b{background:rgba(56,189,248,.14);border-color:#67c4e0}',
    '.pub-n.p{background:rgba(139,92,246,.2);border-color:#a78bfa}',
    '.pub-n.d{background:rgba(231,240,236,.05);border:2px dashed #9cc9b5}',
    '.pub-l{position:absolute;font-size:13px;line-height:16px;color:#d4eadf}',
    '.pub-ar{position:absolute;overflow:visible;fill:none;stroke:#9cc9b5;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.pub-hint{display:none;margin:10px 0 0;font-size:12px;color:#9cc9b5}',
    '@media(max-width:1180px){.pub-hint{display:block}}',
    /* akses */
    '.pub-role-a{background:linear-gradient(145deg,rgba(31,154,100,.45),rgba(12,43,36,.4));border-color:#35906f}',
    '.pub-role-tag{font-size:13px;font-weight:600;letter-spacing:.12em;color:#5fd6a0}',
    '.pub-role h3{margin:8px 0 10px;font-size:20px}',
    '.pub-role p{font-size:15px}',
    '.pub-chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:24px}',
    '.pub-chips span{padding:6px 14px;border-radius:999px;border:1px solid #1f5a47;background:#0c2a23;font-size:13px;font-weight:600}',
    '.pub-chips span.l{border:0;background:none;color:#9cc9b5;font-weight:400;padding-left:0}',
    /* amalan */
    '.pub-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px;padding-bottom:16px;border-bottom:1px solid #1f5a47}',
    '.pub-tab{min-height:40px;padding:0 16px;border-radius:999px;border:1px solid #2a7a5f;background:none;color:#d4eadf;font:600 13px Poppins,system-ui,sans-serif;cursor:pointer}',
    '.pub-tab[aria-pressed=true]{border-color:transparent;background:linear-gradient(135deg,#5fd6a0,#2aa86a);color:#0a2620;font-weight:700}',
    '.pub-am{display:flex;flex-wrap:wrap;gap:28px 32px;margin-top:24px}',
    '.pub-today{flex:1 1 440px;min-width:0;border:1px solid #35906f;border-radius:22px;padding:28px;background:linear-gradient(145deg,rgba(31,154,100,.45),rgba(12,43,36,.4))}',
    '.pub-badge{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font-size:12px;color:#9cc9b5}',
    '.pub-badge b{padding:3px 10px;border-radius:999px;background:rgba(233,223,196,.16);color:#E9DFC4;letter-spacing:.06em}',
    '.pub-today h3{margin:14px 0 0;font-size:clamp(22px,2.8vw,28px);line-height:1.3}',
    '.pub-checks{margin-top:16px}',
    '.pub-check{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(156,201,181,.25)}',
    '.pub-check:last-child{border-bottom:0;padding-bottom:0}',
    '.pub-check svg{flex:none;margin-top:2px;color:#5fd6a0}',
    '.pub-check strong{display:block;font-size:15px}',
    '.pub-check span{font-size:13px;color:#d4eadf}',
    '.pub-list{flex:1 1 400px;min-width:0}',
    '.pub-list-h{font-size:13px;font-weight:700;letter-spacing:.12em;color:#5fd6a0;padding-bottom:12px;border-bottom:1px solid #1f5a47}',
    '.pub-item{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid #1f5a47}',
    '.pub-item .pub-ico{width:48px;height:48px;border-radius:14px}',
    '.pub-item div.x{min-width:0;flex:1}',
    '.pub-item strong{display:block;font-size:15px}',
    '.pub-item span.d{font-size:13px;color:#d4eadf}',
    '.pub-item em{flex:none;font-style:normal;font-size:11px;font-weight:700;letter-spacing:.06em;color:#E9DFC4}',
    /* sholat */
    '.pub-sholat{margin-top:24px;border:1px solid #2a7a5f;border-radius:24px;padding:clamp(14px,3vw,28px);background:linear-gradient(120deg,#1a6a52,#124236 55%,#0e3128)}',
    '#pub-root{min-height:200px}',
    /* ajakan masuk */
    '.pub-cta{background:linear-gradient(120deg,#E9DFC4 0%,#cfe6d6 100%);color:#142C35}',
    '.pub-cta .pub-in{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px 40px}',
    '.pub-cta h2{margin:0;font-size:clamp(26px,3.8vw,38px);line-height:1.2;font-weight:800}',
    '.pub-cta p{margin:10px 0 0;font-size:16px;color:#1f3d44;max-width:520px}',
    '.pub-cta a.t{color:#142C35;font-size:15px;font-weight:600;padding:12px 0}',
    /* footer */
    '.pub-foot{padding:28px clamp(20px,5vw,72px) 36px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;font-size:13px;color:#d4eadf}',
    '.pub-foot a{color:#d4eadf;padding:6px 0;margin-left:20px}',
    '#login .pub-back{display:block;text-align:center;margin:18px 0 4px;color:#9fd4c2;font-size:13px;text-decoration:none}',
    /* pilihan masuk: Putra / Putri */
    '#pilih{display:none;position:fixed;inset:0;z-index:110;overflow:auto;color:#fff;font-family:Fredoka,Poppins,system-ui,sans-serif;background:radial-gradient(120% 85% at 50% 0%,#9b5cf2 0%,#7a30e3 38%,#5a24b8 76%,#43188f 100%)}',
    '#pilih .pl-wrap{position:relative;max-width:1040px;margin:0 auto;min-height:100%;display:flex;flex-direction:column;align-items:center;padding:20px clamp(16px,4vw,44px) 32px}',
    '#pilih .pl-top{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px}',
    '#pilih .pl-ypp{width:clamp(56px,11vw,100px);height:auto;border-radius:50%;box-shadow:0 6px 20px rgba(30,8,80,.35)}',
    '#pilih .pl-kp{width:clamp(120px,24vw,210px);height:auto;border-radius:22px}',
    '#pilih .pl-h1{margin:6px 0 0;text-align:center;font-family:"Playfair Display",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(34px,7.4vw,76px);line-height:1.05;color:#f4f2f8}',
    '#pilih .pl-h2{margin:0;text-align:center;font-weight:700;font-size:clamp(42px,9vw,92px);line-height:1;letter-spacing:.01em;color:#fff;text-shadow:0 4px 0 rgba(60,20,140,.45)}',
    '#pilih .pl-grid{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,4.5vw,56px);margin-top:clamp(16px,3vw,28px)}',
    '#pilih .pl-opt{appearance:none;background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:clamp(12px,2.4vw,22px);-webkit-tap-highlight-color:transparent;transition:transform .18s ease}',
    '#pilih .pl-pill{width:100%;border-radius:clamp(20px,3.6vw,34px);background:#ececec;color:#7b68ee;font-weight:700;font-size:clamp(28px,7vw,76px);line-height:1;padding:clamp(8px,1.6vw,16px) 0;letter-spacing:.03em;text-shadow:0 3px 0 #5646d4;box-shadow:0 8px 0 rgba(48,16,120,.35);transition:background .18s,box-shadow .18s}',
    '#pilih .pl-card{width:min(100%,400px);height:auto;display:block;filter:drop-shadow(0 14px 22px rgba(25,6,70,.4))}',
    '#pilih .pl-opt:hover,#pilih .pl-opt:focus-visible{transform:translateY(-6px)}',
    '#pilih .pl-opt:hover .pl-pill,#pilih .pl-opt:focus-visible .pl-pill{background:#fff;box-shadow:0 8px 0 rgba(48,16,120,.5)}',
    '#pilih .pl-opt:active{transform:translateY(-1px) scale(.98)}',
    '#pilih .pl-opt:focus-visible{outline:3px solid #fff;outline-offset:8px;border-radius:30px}',
    '#pilih .pl-back{margin-top:auto;padding:22px 0 0;color:#e3d6ff;font-size:15px;text-decoration:none;background:none;border:0;cursor:pointer;font-family:inherit}',
    '#pilih .pl-back:hover{color:#fff}',
    '#login .pub-jk{margin:14px 0 14px;text-align:center;font-size:13px;color:#9fd4c2}',
    '#login .pub-jk b{display:inline-block;padding:4px 14px;border-radius:999px;background:rgba(159,212,194,.16);color:#fff;font-size:14px;letter-spacing:.04em}',
    '#login .pub-jk button{margin-left:8px;background:none;border:0;color:#9fd4c2;font:inherit;text-decoration:underline;cursor:pointer}',
    '@media(max-width:640px){.pub-links button.t{display:none}.pub-today{padding:22px}.pub-item em{display:none}}',
    '@media(prefers-reduced-motion:no-preference){#pub{scroll-behavior:smooth}}',
    '@keyframes plFloat{0%,100%{transform:translateY(0) rotate(-1.2deg)}50%{transform:translateY(-14px) rotate(1.2deg)}}',
    '@keyframes plFloatSm{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}',
    '@media(prefers-reduced-motion:no-preference){',
      '#pilih .pl-card{animation:plFloat 3.6s ease-in-out infinite;will-change:transform}',
      '#pilih .pl-opt[data-jk=putri] .pl-card{animation-duration:4.2s;animation-delay:-1.4s}',
      '#pilih .pl-opt:hover .pl-card,#pilih .pl-opt:focus-visible .pl-card{animation-duration:2s}',
      '#pilih .pl-ypp{animation:plFloatSm 4.5s ease-in-out infinite}',
      '#pilih .pl-kp{animation:plFloatSm 5s ease-in-out infinite;animation-delay:-2s}',
    '}',
    '@media(prefers-reduced-motion:reduce){#pilih .pl-opt{transition:none}}'
  ].join('');

  var fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Playfair+Display:ital,wght@1,500&display=swap';
  document.head.appendChild(fontLink);
  document.head.appendChild(style);

  /* ---------- isi halaman ---------- */
  function fiturCard(ic, judul, teks) {
    return '<div class="pub-card"><div class="pub-ico">' + svg(ic, 24) + '</div><h3>' + judul + '</h3><p>' + teks + '</p></div>';
  }

  /* ---------- diagram alur kerja ---------- */
  function nodeBox(x, y, w, h, kind, judul, baris) {
    return '<div class="pub-n ' + kind + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px"><span><b>' + judul + '</b><br>' + baris.join('<br>') + '</span></div>';
  }
  function label(x, y, w, teks, center) {
    return '<div class="pub-l" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px' + (center ? ';text-align:center' : '') + '">' + teks + '</div>';
  }
  // panah lurus: tail di (x, y), n = panjang sampai ujung kepala panah
  function arrowH(x, y, n, toLeft, dashed, nama) {
    var d = toLeft ? 'M ' + n + ' 4 L 4 4' : 'M 0 4 L ' + (n - 4) + ' 4';
    return '<svg class="pub-ar" role="img" aria-label="' + nama + '" width="' + n + '" height="8" viewBox="0 0 ' + n + ' 8" style="left:' + x + 'px;top:' + (y - 4) + 'px;width:' + n + 'px;height:8px' + (dashed ? ';stroke-dasharray:6 6' : '') + '"><path d="' + d + '" marker-end="url(#pub-ah)"></path></svg>';
  }
  function arrowV(x, y, n, dashed, nama) {
    return '<svg class="pub-ar" role="img" aria-label="' + nama + '" width="8" height="' + n + '" viewBox="0 0 8 ' + n + '" style="left:' + (x - 4) + 'px;top:' + y + 'px;width:8px;height:' + n + 'px' + (dashed ? ';stroke-dasharray:6 6' : '') + '"><path d="M 4 0 L 4 ' + (n - 4) + '" marker-end="url(#pub-ah)"></path></svg>';
  }

  function alurSection() {
    var h = '<section class="pub-sec" id="pub-alur" style="padding-top:0"><div class="pub-in">' +
      '<div class="pub-eyebrow">ALUR KERJA</div>' +
      '<h2 class="pub-h2">Bagaimana KOMBO JAMA\'AH bekerja</h2>' +
      '<p class="pub-lead">Dari pengunjung membuka link, sampai data pengurus tersimpan rapi di Google Sheets. Halaman publik dan aplikasi pengurus berjalan dalam satu PWA.</p>' +
      '<div class="pub-diag"><div class="pub-host">' +
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="pub-ah" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible"><path d="M0 0 L4 2 L0 4 Z" fill="#9cc9b5" stroke="none"></path></marker></defs></svg>' +
      arrowH(180, 88, 87, false, false, 'Dari Pengunjung ke GitHub Pages, lewat HTTPS') +
      arrowH(468, 88, 87, false, false, 'Dari GitHub Pages ke Halaman publik, berupa file statis') +
      arrowH(788, 88, 87, false, false, 'Dari Halaman publik ke Aladhan API, untuk waktu sholat') +
      arrowV(672, 136, 87, false, 'Dari Halaman publik ke Aplikasi pengurus, saat tombol Masuk Pengurus ditekan') +
      arrowH(469, 288, 87, true, false, 'Dari Aplikasi pengurus ke LocalStorage, untuk menyimpan data dan sesi') +
      arrowH(788, 288, 87, false, false, 'Dari Aplikasi pengurus ke Google Apps Script, untuk login serta kirim dan ambil data') +
      arrowV(982, 352, 87, false, 'Dari Google Apps Script ke Google Sheets, membaca dan menulis spreadsheet') +
      arrowV(672, 352, 87, true, 'Dari Aplikasi pengurus ke Service worker, sebagai cadangan saat offline') +
      nodeBox(12, 48, 168, 80, 'g', 'Pengunjung', ['ponsel / browser']) +
      nodeBox(268, 40, 200, 96, 'a', 'GitHub Pages', ['hosting statis', 'branch main']) +
      nodeBox(556, 40, 232, 96, 'gr', 'Halaman publik', ['publik.js · tanpa login', 'jadwal sholat untuk umum']) +
      nodeBox(876, 40, 212, 96, 'b', 'Aladhan API', ['waktu sholat', 'kota / lokasi perangkat']) +
      nodeBox(268, 240, 200, 96, 'a', 'LocalStorage', ['data · sesi · pengaturan']) +
      nodeBox(556, 224, 232, 128, 'gr', 'Aplikasi pengurus', ['index.html · PWA satu halaman', 'data jama\'ah · pelanggaran', 'rekap · pengguna · backup']) +
      nodeBox(876, 224, 212, 128, 'p', 'Google Apps Script', ['Web App API · /exec', 'login · role · pull/push']) +
      nodeBox(556, 440, 232, 96, 'd', 'Service worker', ['sw.js · cache saat offline']) +
      nodeBox(876, 440, 212, 96, 'a', 'Google Sheets', ['tab kelas · USERS · DATA']) +
      label(196, 60, 56, 'HTTPS', true) + label(488, 60, 48, 'statis', true) + label(804, 60, 56, 'jadwal', true) +
      label(684, 172, 120, 'Masuk Pengurus') + label(486, 260, 52, 'simpan', true) + label(798, 260, 68, 'pull/push', true) +
      label(994, 388, 96, 'Spreadsheet') + label(684, 388, 100, 'cache offline') +
      '</div></div>' +
      '<p class="pub-hint">Geser ke samping untuk melihat seluruh alur.</p>' +
      '<div class="pub-grid">' +
        '<div class="pub-card"><h3 style="margin-top:0">Halaman publik</h3><p>Pengunjung langsung melihat jadwal sholat dan amalan tanpa login, lalu bisa menekan Masuk Pengurus.</p></div>' +
        '<div class="pub-card"><h3 style="margin-top:0">Login pengurus</h3><p>Admin mengelola semua kelas, pengurus dibatasi ke kelasnya.</p></div>' +
        '<div class="pub-card"><h3 style="margin-top:0">Data perangkat</h3><p>Data, sesi, dan pengaturan disimpan dulu di perangkat, jadi tetap bisa dibuka saat internet putus.</p></div>' +
        '<div class="pub-card"><h3 style="margin-top:0">Sinkronisasi</h3><p>Perubahan dikirim ke Google Sheets 3 detik kemudian dan diambil ulang setiap 1 menit lewat Apps Script.</p></div>' +
      '</div>' +
      '<p style="margin:20px 0 0"><button type="button" class="pub-btn ghost sm" data-href="peta-arsitektur.html">Lihat peta arsitektur lengkap</button></p>' +
      '</div></section>';
    return h;
  }

  var pub = document.createElement('section');
  pub.id = 'pub';
  pub.innerHTML =
    '<div class="pub-page">' +

    '<header class="pub-nav">' +
      '<div class="pub-brand"><img src="ikon-512.png" alt="Logo KOMBO JAMA\'AH"><span>KOMBO<small>JAMA\'AH</small></span></div>' +
      '<nav class="pub-links" aria-label="Menu halaman depan">' +
        '<button type="button" class="t" data-go="fitur">Fitur</button>' +
        '<button type="button" class="t" data-go="akses">Akses</button>' +
        '<button type="button" class="t" data-go="amalan">Amalan</button>' +
        '<button type="button" class="t" data-go="sholat">Jadwal Sholat</button>' +
        '<button type="button" class="t" data-go="alur">Alur Kerja</button>' +
        '<button type="button" class="pub-btn sm pub-go-login">Masuk Pengurus</button>' +
      '</nav>' +
    '</header>' +

    '<section class="pub-sec" style="padding-top:clamp(28px,5vw,64px)"><div class="pub-in pub-hero">' +
      '<div class="pub-hero-l">' +
        '<div class="pub-pill"><i></i>Aplikasi web untuk pengurus pondok pesantren</div>' +
        '<h1 class="pub-h1">Data jama\'ah dan catatan pelanggaran, <span>rapi dalam satu tempat.</span></h1>' +
        '<p>KOMBO JAMA\'AH membantu pengurus mencatat anggota per kelas, merekap pelanggaran dari mingguan sampai tahunan, dan melihat jadwal sholat. Bisa dibuka dari HP maupun komputer.</p>' +
        '<div class="pub-row">' +
          '<button type="button" class="pub-btn pub-go-login">Masuk Pengurus</button>' +
          '<button type="button" class="pub-btn ghost" data-go="sholat">Lihat Jadwal Sholat</button>' +
        '</div>' +
        '<p class="sm-note">Jadwal sholat dan amalan terbuka untuk umum. Data jama\'ah, rekap, dan pengaturan hanya tersedia bagi pengurus setelah login.</p>' +
      '</div>' +
      '<div class="pub-hero-r"><div class="pub-card" style="padding:26px">' +
        '<div style="font-weight:700;font-size:16px">Mulai dari sini</div>' +
        '<div class="pub-steps">' +
          '<div class="pub-step"><b>1</b><div><strong>Lihat jadwal sholat</strong>Tanpa login, sesuai kota atau lokasi perangkat.</div></div>' +
          '<div class="pub-step"><b>2</b><div><strong>Masuk sebagai pengurus</strong>Pakai username dan password dari admin.</div></div>' +
          '<div class="pub-step"><b>3</b><div><strong>Catat dan rekap</strong>Isi pelanggaran per minggu, lihat rekap otomatis.</div></div>' +
        '</div>' +
      '</div></div>' +
    '</div></section>' +

    '<section class="pub-sec pub-band" id="pub-fitur"><div class="pub-in">' +
      '<div class="pub-eyebrow">FITUR UTAMA</div>' +
      '<h2 class="pub-h2">Yang bisa dikerjakan pengurus</h2>' +
      '<p class="pub-lead">Semua kebutuhan harian pencatatan ada di satu aplikasi, tanpa kertas dan tanpa rekap manual.</p>' +
      '<div class="pub-grid">' +
        fiturCard('users', 'Data jama\'ah per kelas', 'Tambah, ubah, hapus, dan cari anggota di tiap kelas dengan cepat.') +
        fiturCard('doc', 'Catatan pelanggaran', 'Tabel 12 bulan, 4 minggu per bulan. Cukup ketik kode dipisah koma, jumlahnya terhitung sendiri.') +
        fiturCard('chart', 'Rekap otomatis', 'Rekap mingguan, bulanan, dan tahunan per kelas atau angkatan, plus ekspor CSV.') +
        fiturCard('clock', 'Jadwal sholat', 'Hitung mundur ke sholat berikutnya, sholat sunnah, dan puasa sunnah sesuai kota.') +
      '</div>' +
    '</div></section>' +

    alurSection() +

    '<section class="pub-sec" id="pub-akses"><div class="pub-in">' +
      '<div class="pub-eyebrow">AKSES</div>' +
      '<h2 class="pub-h2">Satu aplikasi, hak akses sesuai tugas</h2>' +
      '<div class="pub-grid">' +
        '<div class="pub-card pub-role pub-role-a" style="padding:28px"><div class="pub-role-tag">ADMIN</div><h3>Melihat dan mengatur semuanya</h3><p>Membuka semua kelas, menambah pengguna dan menentukan kelasnya, mengatur kode pelanggaran, serta backup dan sinkron ke Google Sheets.</p></div>' +
        '<div class="pub-card pub-role" style="padding:28px"><div class="pub-role-tag">PENGURUS KELAS</div><h3>Fokus pada kelas sendiri</h3><p>Hanya melihat dan mengisi kelas yang menjadi tanggung jawabnya, jadi data kelas lain tetap rapi dan aman.</p></div>' +
      '</div>' +
      '<div class="pub-chips"><span class="l">Kelas:</span><span>VII</span><span>VIII</span><span>IX</span><span>X</span><span>XI</span><span>XII</span></div>' +
    '</div></section>' +

    '<section class="pub-sec" id="pub-amalan" style="padding-top:0"><div class="pub-in">' +
      '<div class="pub-eyebrow">AMALAN</div>' +
      '<h2 class="pub-h2">Amalan harian jama\'ah</h2>' +
      '<p class="pub-lead">Pengingat amalan sunnah yang bisa dikerjakan setiap hari, terbuka untuk umum seperti jadwal sholat.</p>' +
      '<div class="pub-tabs" role="group" aria-label="Kategori amalan">' +
        '<button type="button" class="pub-tab" data-f="semua" aria-pressed="true">Semua</button>' +
        '<button type="button" class="pub-tab" data-f="harian" aria-pressed="false">Harian</button>' +
        '<button type="button" class="pub-tab" data-f="mingguan" aria-pressed="false">Mingguan</button>' +
        '<button type="button" class="pub-tab" data-f="dzikir" aria-pressed="false">Doa &amp; Dzikir</button>' +
      '</div>' +
      '<div class="pub-am">' +
        '<div class="pub-today" id="pub-today"></div>' +
        '<div class="pub-list"><div class="pub-list-h">AMALAN HARIAN</div><div id="pub-amlist"></div></div>' +
      '</div>' +
    '</div></section>' +

    '<section class="pub-sec" id="pub-sholat" style="padding-top:0"><div class="pub-in">' +
      '<div class="pub-eyebrow">JADWAL SHOLAT</div>' +
      '<h2 class="pub-h2">Jadwal sholat terbuka untuk siapa saja</h2>' +
      '<p class="pub-lead">Tidak perlu login. Pilih kota atau pakai lokasi perangkat. Sumber waktu: Aladhan dengan metode Kemenag RI.</p>' +
      '<div class="pub-sholat"><div id="pub-root"><div id="sh-root"></div></div></div>' +
    '</div></section>' +

    '<section class="pub-sec pub-cta" id="pub-masuk"><div class="pub-in">' +
      '<div><h2>Pengurus? Masuk dan mulai mencatat.</h2>' +
      '<p>Gunakan username dan password dari admin. Aplikasi juga bisa dipasang di layar utama HP seperti aplikasi biasa.</p></div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px">' +
        '<button type="button" class="pub-btn dark pub-go-login" style="min-height:52px;padding:0 30px;font-size:16px">Masuk Pengurus</button>' +
        '<a class="t" href="tentang.html">Baca tentang aplikasi</a>' +
      '</div>' +
    '</div></section>' +

    '<footer class="pub-foot"><div>&copy; KOMBO JAMA\'AH</div><div><a href="tentang.html">Tentang</a><a href="peta-arsitektur.html">Peta arsitektur</a></div></footer>' +

    '</div>';
  document.body.appendChild(pub);

  /* ---------- amalan: hari ini + daftar berfilter ---------- */
  function renderToday() {
    var now = new Date();
    var data = amalanHariIni(now.getDay());
    var html = '<div class="pub-badge"><b>AMALAN HARI INI</b><span>Hari ' + HARI[now.getDay()] + '</span></div>' +
      '<h3>' + data.judul + '</h3><div class="pub-checks">';
    data.items.forEach(function (it) {
      html += '<div class="pub-check">' + svg('check', 22) + '<div><strong>' + it[0] + '</strong><span>' + it[1] + '</span></div></div>';
    });
    document.getElementById('pub-today').innerHTML = html + '</div>';
  }

  function renderList(filter) {
    var html = '';
    AMALAN.forEach(function (a) {
      if (filter !== 'semua' && a.c !== filter) return;
      html += '<div class="pub-item"><div class="pub-ico">' + svg(a.ic, 24) + '</div>' +
        '<div class="x"><strong>' + a.t + '</strong><span class="d">' + a.d + '</span></div><em>' + a.tag + '</em></div>';
    });
    document.getElementById('pub-amlist').innerHTML = html || '<p class="pub-lead">Belum ada amalan di kategori ini.</p>';
  }

  renderToday();
  renderList('semua');

  pub.querySelectorAll('.pub-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      pub.querySelectorAll('.pub-tab').forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
      renderList(tab.getAttribute('data-f'));
    });
  });

  /* ---------- navigasi ---------- */
  pub.addEventListener('click', function (event) {
    var el = event.target.closest('[data-go],[data-href]');
    if (!el) return;
    if (el.hasAttribute('data-href')) {
      location.href = el.getAttribute('data-href');
      return;
    }
    var target = document.getElementById('pub-' + el.getAttribute('data-go'));
    if (target) target.scrollIntoView({ block: 'start' });
  });

  /* ---------- pilihan masuk: Putra / Putri ---------- */
  var JK_KEY = 'kombo_jk';
  var JK_LABEL = { putra: 'Putra', putri: 'Putri' };

  var pilih = document.createElement('div');
  pilih.id = 'pilih';
  pilih.setAttribute('role', 'region');
  pilih.setAttribute('aria-label', 'Pilih masuk sebagai santri putra atau putri');
  pilih.innerHTML =
    '<div class="pl-wrap">' +
      '<div class="pl-top">' +
        '<img class="pl-ypp" src="aset/logo-ypp.png" alt="Logo Yayasan Pondok Pesantren Walisongo Sragen" width="100" height="100">' +
        '<img class="pl-kp" src="aset/logo-king-perpus.png" alt="King Perpus, Literasi ISWA 2027-2028" width="210" height="131">' +
      '</div>' +
      '<h1 class="pl-h1">Masuk Sebagai</h1>' +
      '<p class="pl-h2">Santri</p>' +
      '<div class="pl-grid">' +
        '<button type="button" class="pl-opt" data-jk="putra" aria-label="Masuk sebagai santri putra">' +
          '<span class="pl-pill">PUTRA</span>' +
          '<img class="pl-card" src="aset/santri-putra.png" alt="" width="400" height="465">' +
        '</button>' +
        '<button type="button" class="pl-opt" data-jk="putri" aria-label="Masuk sebagai santri putri">' +
          '<span class="pl-pill">PUTRI</span>' +
          '<img class="pl-card" src="aset/santri-putri.png" alt="" width="400" height="465">' +
        '</button>' +
      '</div>' +
      '<button type="button" class="pl-back">← Kembali ke halaman depan</button>' +
    '</div>';
  document.body.appendChild(pilih);

  function showPilih() {
    pub.style.display = 'none';
    app.style.display = 'none';
    login.style.display = 'none';
    pilih.style.display = 'block';
    pilih.scrollTop = 0;
    var first = pilih.querySelector('.pl-opt');
    if (first) first.focus({ preventScroll: true });
  }

  function setLoginJk(jk) {
    var el = document.getElementById('lg-jk');
    if (!el) return;
    el.querySelector('b').textContent = 'Masuk ' + (JK_LABEL[jk] || '');
    el.style.display = JK_LABEL[jk] ? '' : 'none';
  }

  pilih.querySelectorAll('.pl-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var jk = btn.getAttribute('data-jk');
      try { sessionStorage.setItem(JK_KEY, jk); } catch (e) { /* abaikan */ }
      pilih.style.display = 'none';
      setLoginJk(jk);
      showLoginPage();
    });
  });
  pilih.querySelector('.pl-back').addEventListener('click', function () { showPublic(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && pilih.style.display === 'block') showPublic();
  });

  function showPublic() {
    pilih.style.display = 'none';
    pub.style.display = 'block';
    app.style.display = 'none';
    login.style.display = 'none';
    document.documentElement.dataset.t = (typeof D !== 'undefined' && D.theme) || 'dark';
    renderToday();
    SHOL.view();
  }

  function showLoginPage() {
    pub.style.display = 'none';
    app.style.display = 'none';
    if (typeof showLogin === 'function') showLogin();
    else login.style.display = 'flex';
  }

  pub.querySelectorAll('.pub-go-login').forEach(function (btn) {
  btn.addEventListener('click', showLoginPage);
  });

  var loginInner = login.querySelector('.lg-inner');
  if (loginInner) {
    var jkTag = document.createElement('p');
    jkTag.className = 'pub-jk';
    jkTag.id = 'lg-jk';
    jkTag.style.display = 'none';
    jkTag.innerHTML = '<b></b><button type="button">Ganti pilihan</button>';
    jkTag.querySelector('button').addEventListener('click', showPilih);
    loginInner.insertBefore(jkTag, loginInner.firstChild);


    var back = document.createElement('a');
    back.className = 'pub-back';
    back.href = '#jadwal-sholat';
    back.textContent = '← Kembali ke halaman depan';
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
