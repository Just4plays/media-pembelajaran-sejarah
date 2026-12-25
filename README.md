# media-pembelajaran-sejarah

Media pembelajaran interaktif Sejarah Indonesia untuk siswa SMA.

## Isi
- `index.html` — halaman utama dengan pencarian & filter materi
- `materi-praaksara.html` — Bab 1 masa praaksara diperdalam, 8 subbab + situs/peninggalan + tujuan, ringkasan, latihan, glosarium
- `materi-hindu-buddha.html` — Bab 2 kerajaan Hindu-Buddha, 8 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-islam.html` — Bab 3 Islam di Nusantara, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-kolonialisme.html` — Bab 4 kolonialisme diperdalam, 7 subbab + tabel perlawanan daerah + tujuan, ringkasan, latihan, glosarium
- `materi-pergerakan-nasional.html` — Bab 5 pergerakan nasional, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-pendudukan-jepang-proklamasi.html` — Bab 6 pendudukan Jepang dan Proklamasi, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `garis-waktu.html` — garis waktu interaktif (bisa disaring per zaman)
- `latihan.html` — latihan interaktif: kartu kilat 30 istilah/tokoh, tebak tokoh dari petunjuk bertahap, urutkan 9 peristiwa, latihan acak per bab dengan skor terbaik
- `kuis.html` — kuis 25 soal dengan umpan balik, penjelasan, dan skor
- `style.css`, `script.js` — tampilan responsif dan logika interaktif

## Cara membuka
Buka `index.html` di peramban, atau aktifkan GitHub Pages dari branch `main`.
Fakta dan legenda dibedakan secara visual di dalam materi.
Fitur interaktif lain: pencarian global subbab di beranda, penanda progres per bab, mode terang/gelap, dan ukuran huruf — semuanya tersimpan di perangkat siswa (localStorage), tanpa akun dan tanpa pelacakan.

## Feedback siswa
Di bawah semua halaman ada panel feedback: penilaian bintang 1–5, pilihan bab, nama/kelas (opsional), dan kolom saran.
Tujuan pengiriman diatur di satu tempat, konstanta `HLH_FEEDBACK_TUJUAN` di `script.js`:
isi `whatsapp` dengan nomor format internasional tanpa "+" (contoh `"6281234567890"`) atau `email` dengan alamat tujuan.
Bila keduanya kosong, feedback tersimpan di perangkat siswa dan pesannya bisa disalin untuk dikirim manual ke guru.
