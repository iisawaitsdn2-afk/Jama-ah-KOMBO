# 🕌 KOMBO JAMA'AH

Aplikasi web untuk **pengurus pondok pesantren** dalam mengelola data jama'ah,
mencatat pelanggaran mingguan per kelas, dan melihat jadwal sholat. Bisa dipakai
dari HP maupun komputer, dan bisa dipasang di layar utama (PWA).

🔗 **Buka aplikasi:** https://iisawaitsdn2-afk.github.io/Jama-ah-KOMBO/
📖 Halaman info: [Tentang](tentang.html)

## ✨ Fitur

- **Login per akun.** Admin melihat semua kelas, pengurus hanya melihat kelas yang menjadi tanggung jawabnya.
- **Data jama'ah per kelas.** Tambah, ubah, hapus, dan cari anggota.
- **Catatan pelanggaran.** Tabel 12 bulan, 4 minggu per bulan. Ketik kode pelanggaran dipisah koma (contoh `TDRS,TA,TS`), jumlah dihitung otomatis.
- **Rekap pelanggaran** mingguan, bulanan, dan tahunan, per kelas, per angkatan, atau semua kelas. Isinya total, peringkat kode, 5 santri pelanggaran terbanyak, ringkasan per angkatan, dan rincian per minggu/bulan. Tersedia juga **ekspor CSV**.
- **Jadwal sholat** dengan hitung mundur ke sholat berikutnya, sholat sunnah (Dhuha, Tahajjud, Witir), puasa sunnah, dan tanggal Hijriah. Sumber: Aladhan, metode Kemenag RI. Pilih kota atau pakai lokasi perangkat.
- **Sinkron Google Sheets** otomatis: data terkirim 3 detik setelah ada perubahan dan diambil ulang tiap 1 menit.
- Tema gelap / terang, jam digital, dan efek suara (bisa dimatikan).

## 🏫 Kelas

VII, VIII, IX, X (Wali Kamar, Non Waka), XI (Wali Kamar, Non Waka, Pelaksana), dan XII.

## 📱 Cara Pakai

1. Buka link aplikasi, lalu masuk dengan username dan password dari admin.
2. Menu **Jama'ah** → pilih kelas → **Pelanggaran** → pilih bulan.
3. Isi kode pelanggaran pada kolom minggu yang sesuai.
4. Tekan **Rekap Bulanan** untuk ringkasan, atau **Ekspor CSV** untuk mengunduh.
5. Menu **Jadwal Sholat** untuk melihat waktu sholat di kotamu.
6. Pasang di HP: menu browser → *Tambahkan ke layar utama*.

### Kode pelanggaran bawaan

`TS` (Telat Subuh), `TD` (Telat Dluha), `TA` (Telat Asar), `TM` (Telat Maghrib),
`TDRS`, `TI`, `TBM`, `TBS`, `A`. Admin bisa menambah, mengubah, atau menghapus kode
di **Pengaturan → Kode Pelanggaran**.

## 🔐 Akun

- Admin bisa menambah pengguna dan menentukan kelas yang boleh dibuka tiap pengurus.
- Password disimpan dalam bentuk hash di sheet tersembunyi `USERS`.

## 🗄️ Menyiapkan Google Sheets

1. Buat Google Sheet dengan satu sheet untuk tiap kelas, dengan nama persis:
   `VII`, `VIII`, `IX`, `X-WK`, `X-NW`, `XI-WK`, `XI-NW`, `XI-PL`, `XII`.
2. Di setiap sheet kelas, buat tabel per bulan berjudul seperti `JANUARI - KELAS VII`,
   dengan kolom **Nama** dan **Minggu 1 sampai 4** (maksimal 40 nama).
3. Buka **Ekstensi → Apps Script**, hapus isinya, lalu tempel kode skrip.
   Kode skrip bisa disalin lewat aplikasi: **Pengaturan → Google Sheets → Salin Kode Skrip**.
4. **Deploy → Deployment baru → Web app**, jalankan sebagai *Saya*, akses *Siapa saja*.
   Kalau sudah pernah deploy: **Kelola deployment → Versi baru**.
5. Salin URL berakhiran `/exec`, lalu isi di aplikasi (atau di konstanta `API` pada `index.html`
   supaya pengurus tidak perlu mengisinya).

Jangan bagikan akses edit Google Sheet ke pengurus kelas.

## 💾 Backup

**Pengaturan → Backup & Ekspor** menyediakan ekspor JSON (seluruh data), ekspor CSV
pelanggaran, dan pemulihan dari file backup.

## 📁 Struktur Repo

| File | Keterangan |
|---|---|
| `index.html` | Aplikasi utama |
| `tentang.html` | Halaman info |
| `publik.js` | Halaman depan publik: pengenalan, amalan, dan jadwal sholat |
| `sw.js` | Service worker (PWA) |
| `manifest.webmanifest` | Konfigurasi PWA |
| `ikon-512.png` | Ikon aplikasi |
| `robots.txt`, `sitemap.xml` | Untuk mesin pencari |
| `google69a58b1c5bdf997d.html` | Verifikasi Google Search Console |

## 🛠️ Teknologi

HTML, CSS, dan JavaScript murni dalam satu file, tanpa framework.
Data tersimpan di `localStorage` dan disinkronkan ke Google Sheets lewat Google Apps Script.

## 🚀 Deploy

GitHub Pages: *Settings → Pages → Branch `main` / root*.
## Peta arsitektur
[Peta arsitektur KOMBO JAMA'AH](https://iisawaitsdn2-afk.github.io/Jama-ah-KOMBO/peta-arsitektur.html
