# Portal Bacaan & Ujian PKL — Dooren'z Percetakan Samarinda

Aplikasi web statis ringan (**HTML + CSS + Vanilla JavaScript**, tanpa SQL dan tanpa framework berat) yang siap di-publish ke **GitHub Pages** maupun **Vercel**.

## Fitur Utama
1. **Profil & Pekerja Percetakan:** Pengenalan Dooren'z Creative / Percetakan Samarinda (`Jl. Bukit Salam Gg. Anugrah`), pembagian peran pekerja (CS/Kasir, Desainer & Pra-Cetak, Operator Cetak & Sablon, Tim Finishing, QC & Helper), serta alur kerja produksi.
2. **Bacaan & Kisi-Kisi Lengkap:** 6 bagian materi detail (K3, unsur & prinsip desain, tipografi, manajemen & psikologi warna, software & format file, serta pra-cetak, jenis kertas, teknik cetak, dan finishing).
3. **Ujian PKL Login-Only & Soal Acak:**
   - Peserta masuk memakai **Username & Password** (tanpa pendaftaran mandiri), batas ujian **1x per akun**.
   - Setiap ujian mengambil **25 soal unik acak** dari **54 bank soal** (termasuk 18 ikon & shortcut CorelDRAW 2022) sekaligus mengacak posisi pilihan `A/B/C/D`.
   - Dilengkapi proteksi anti-curang browser (kunci tab materi, deteksi pindah tab/aplikasi maks 3x, blokir salin teks) serta tombol **Salin Hasil untuk WhatsApp**.
4. **Panel Admin (Rekap Nilai, Print & Kelola Anak PKL):**
   - Login Admin (`username: admin`) menggunakan verifikasi hash SHA-256 pada `app.js`.
   - Admin dapat melihat rekap nilai siswa, **mencetak nilai (Print / Save PDF)**, serta **menambah dan menghapus data akun anak PKL** langsung dari Panel Admin.

## Catatan Penyimpanan Lokal (`localStorage`) di GitHub Pages & Vercel
* Karena aplikasi ini berjalan murni statis **tanpa database SQL maupun backend**, data nilai ujian dan akun PKL yang ditambahkan di Panel Admin tersimpan di `localStorage` browser pada perangkat yang dipakai.
* Jika siswa mengerjakan ujian dari HP masing-masing, hasil nilai dapat dikirim ke pembimbing melalui tombol **Salin Hasil untuk WhatsApp**, dan akun siswa yang perlu diakses dari semua HP dapat ditambahkan ke `DEFAULT_PKL_ACCOUNTS` di `app.js`.
