# Portal Bacaan & Ujian PKL — Dooren'z Percetakan Samarinda

Aplikasi web statis ringan (**HTML + CSS + Vanilla JavaScript**, tanpa SQL) yang siap di-publish ke **GitHub Pages** maupun **Vercel**, dan mendukung sinkronisasi ke **Google Sheets (via Google Apps Script)**.

## Fitur Utama
1. **Profil & Pekerja Percetakan:** Pengenalan Dooren'z Creative / Percetakan Samarinda (`Jl. Bukit Salam Gg. Anugrah`), pembagian peran pekerja, serta alur kerja produksi.
2. **Bacaan & Kisi-Kisi Lengkap:** 6 bagian materi detail termasuk **18 ikon resmi & shortcut CorelDRAW 2022** serta alternatif web **TraceDraw**.
3. **Ujian PKL Login-Only & Soal Acak:**
   - Peserta masuk memakai **Username & Password** (tanpa pendaftaran mandiri), batas ujian **1x per akun**.
   - Setiap ujian mengambil **25 soal unik acak** dari **54 bank soal** sekaligus mengacak posisi pilihan `A/B/C/D`.
   - Dilengkapi proteksi anti-curang browser (kunci tab materi, deteksi pindah tab/aplikasi maks 3x, blokir salin teks) serta tombol **Salin Hasil untuk WhatsApp**.
4. **Panel Admin & Simpan Permanen ke Google Sheets:**
   - Login Admin (`username: admin`) untuk melihat rekap nilai, **Cetak / Print Nilai**, serta **kelola data anak PKL**.

## Cara Menyambungkan ke Google Apps Script (Google Sheets)
Agar data nilai ujian & akun PKL tersimpan permanen dan tidak hilang meski siswa ujian dari HP berbeda:
1. Buat Google Sheets baru di `https://sheets.new`.
2. Klik menu **Extensions (Ekstensi) → Apps Script**.
3. Salin seluruh isi file `google-apps-script.gs` di folder ini ke editor Apps Script, lalu klik **Save**.
4. Klik **Deploy → New deployment**, pilih **Type: Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
5. Klik **Deploy**, izinkan akses (*Authorize access*), lalu salin **Web app URL** yang berakhiran `/exec`.
6. Buka `app.js`, tempel URL tersebut ke baris paling atas:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/....../exec";
   ```
7. Commit dan `git push` ke GitHub agar Vercel/GitHub Pages langsung terbarui.
