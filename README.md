# media-pembelajaran-sejarah

Media pembelajaran interaktif Sejarah Indonesia Kelas X dan Sejarah Tingkat Lanjut Kelas XI (Fase F) untuk siswa SMA, selaras Pembelajaran Mendalam (berkesadaran, bermakna, menggembirakan).

## Isi
- `index.html` — halaman utama dengan pencarian & filter materi
- `materi-praaksara.html` — Bab 1 masa praaksara diperdalam, 8 subbab + situs/peninggalan + tujuan, ringkasan, latihan, glosarium
- `materi-hindu-buddha.html` — Bab 2 kerajaan Hindu-Buddha, 8 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-islam.html` — Bab 3 Islam di Nusantara, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-kolonialisme.html` — Bab 4 kolonialisme diperdalam, 7 subbab + tabel perlawanan daerah + tujuan, ringkasan, latihan, glosarium
- `materi-pergerakan-nasional.html` — Bab 5 pergerakan nasional, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `materi-pendudukan-jepang-proklamasi.html` — Bab 6 pendudukan Jepang dan Proklamasi, 7 subbab + tujuan, ringkasan, latihan, glosarium
- `tingkat-lanjut.html` — peta jalur Sejarah Tingkat Lanjut Kelas XI Fase F
- `stl-konsep-historiografi.html` — TL Bab 1 konsep dasar, sumber, kritik sumber, historiografi, penelitian sejarah
- `stl-peradaban-dunia.html` — TL Bab 2 peradaban-peradaban besar dunia
- `stl-pemikiran-besar.html` — TL Bab 3 pemikiran besar dunia (Renaissance–Revolusi Industri)
- `stl-revolusi-dunia.html` — TL Bab 4 revolusi-revolusi besar dunia
- `stl-perang-dunia.html` — TL Bab 5 Perang Dunia I dan II, Liga Bangsa-Bangsa, PBB
- `stl-perang-dingin.html` — TL Bab 6 Perang Dingin dan Gerakan Non-Blok
- `stl-kontemporer.html` — TL Bab 7 dunia kontemporer abad ke-21 dan Indonesia
- Tiap bab (Kelas X dan Tingkat Lanjut) berisi tujuan, subbab, tabel, kotak Pembelajaran Mendalam (pemantik, dimensi profil lulusan, mindful/meaningful/joyful, proyek, refleksi), ringkasan, latihan, glosarium
- `garis-waktu.html` — garis waktu interaktif Indonesia & dunia (bisa disaring per zaman)
- `latihan.html` — latihan interaktif: kartu kilat 44 istilah/tokoh, tebak tokoh 12 dari petunjuk bertahap, urutkan 12 peristiwa Indonesia-dunia, latihan acak per bab dengan skor terbaik
- `kuis.html` — kuis 40 soal (25 Kelas X + 15 Tingkat Lanjut) dengan umpan balik, penjelasan, dan skor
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
