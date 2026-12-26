# Panduan Pasang Apps Script — Nilai Ujian Masuk Google Sheet (Drive)

Sekali pasang, sesudah itu nilai tiap siswa yang mengumpulkan ujian di
`ujian.html` otomatis tercatat sebagai baris baru di Google Sheet milik guru.
Gratis, tanpa server sendiri. Waktu pasang ±10 menit.

## Langkah 1 — Buat Google Sheet nilai

1. Buka [Google Drive](https://drive.google.com) dengan akun guru.
2. **New → Google Sheets**, beri nama misalnya `Nilai Ujian Sejarah`.
3. Sheet kosong saja, tidak perlu membuat kolom — Apps Script membuat
   sheet bernama **Nilai** beserta kepala kolomnya sendiri.

## Langkah 2 — Tempel kode Apps Script

1. Di Sheet yang baru dibuat, klik menu **Extensions → Apps Script**.
2. Hapus isi editor `Code.gs` yang ada.
3. Buka file [`apps-script-nilai.gs`](apps-script-nilai.gs) di repo ini,
   salin **seluruh** isinya, tempel ke editor Apps Script.
4. Klik ikon **Save** (atau Ctrl+S), beri nama proyek misalnya
   `Penerima Nilai Ujian`.

## Langkah 3 — Deploy sebagai Web App

1. Klik **Deploy → New deployment**.
2. Klik ikon roda gigi di kiri, pilih **Web app**.
3. Isi:
   - **Description**: `Penerima nilai ujian`
   - **Execute as**: **Me** (akun guru)
   - **Who has access**: **Anyone** ← wajib, supaya HP siswa bisa mengirim
     tanpa login. Ini hanya membuka alamat penerima nilai; Sheet-nya sendiri
     tetap privat dan tidak bisa dibaca orang lain.
4. Klik **Deploy**, lalu **Authorize access** dan izinkan dengan akun guru
   (Google akan menampilkan peringatan aplikasi belum terverifikasi —
   klik **Advanced → Go to Penerima Nilai Ujian (unsafe)**; ini aman karena
   kodenya milik sendiri).
5. Salin **Web app URL** yang muncul, bentuknya
   `https://script.google.com/macros/s/AKfyc.../exec`.

## Langkah 4 — Tempel URL ke halaman ujian

1. Buka file `script.js` di repo ini, cari bagian **UJIAN — KONFIGURASI GURU**.
2. Tempel URL tadi ke baris endpoint:

   ```js
   var HLH_UJIAN_CONFIG={
     endpoint:"https://script.google.com/macros/s/AKfyc.../exec",
     ...
   };
   ```

3. Simpan/commit/push (atau sebutkan URL-nya ke Muse, biar Muse yang
   menempel dan push). Tunggu ±1 menit sampai GitHub Pages terbit ulang.

## Langkah 5 — Uji satu kiriman

1. Buka halaman ujian, isi nama `Uji Coba`, kelas `Uji`, absen `1`,
   mulai ujian, jawab seadanya, kumpulkan.
2. Buka Google Sheet `Nilai Ujian Sejarah` — harus ada sheet **Nilai**
   dengan satu baris: waktu server, nama Uji Coba, skor, dan rincian jawaban.
3. Hapus baris uji itu. Selesai — siswa tinggal membuka halaman ujian.

## Catatan penting

- **Mengubah kode Apps Script** sesudah deploy: harus **Deploy → Manage
  deployments → Edit → Version: New version → Deploy**, kalau tidak,
  yang jalan tetap versi lama. URL tidak berubah.
- **Kirim ganda dicegah**: tiap pengumpulan punya ID ujian unik; ID yang
  sama tidak dicatat dua kali di Sheet.
- **Bila pengiriman gagal** (jaringan siswa putus), nilai tidak hilang:
  tersimpan di perangkat siswa dan bisa diunduh sebagai CSV bukti untuk
  diserahkan ke guru.
- **Mengganti soal**: soal ujian diambil dari bank soal kuis di `script.js`
  (variabel `questions`); bab berawalan `stl-` di `HLH_SOAL_BAB` masuk
  paket Tingkat Lanjut, sisanya Kelas X. Jumlah soal dan waktu bawaan
  diatur di `HLH_UJIAN_CONFIG`.
- **Kejujuran ujian**: halaman ini tidak mengunci layar siswa. Untuk ujian
  yang ketat, tetap awasi di kelas; acak soal/opsi dan timer membantu
  mengurangi contekan antar-siswa.
