/**
 * Penerima nilai ujian History Learning Hub.
 * Tempel seluruh isi file ini ke Apps Script yang terikat pada
 * Google Sheet nilai (Extensions > Apps Script), lalu deploy
 * sebagai Web App. Panduan lengkap: PANDUAN-APPS-SCRIPT.md
 */

var NAMA_SHEET = 'Nilai';
var KEPALA = [
  'Waktu Server', 'ID Ujian', 'Nama', 'Kelas', 'Absen', 'Paket',
  'Skor', 'Benar', 'Total Soal', 'Mulai', 'Selesai',
  'Durasi (detik)', 'Jawaban'
];

function doGet() {
  return balas_({ ok: true, pesan: 'Penerima nilai ujian aktif.' });
}

function doPost(e) {
  var kunci = LockService.getScriptLock();
  kunci.waitLock(30000);
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return balas_({ ok: false, pesan: 'Data kosong.' });
    }
    var d = JSON.parse(e.postData.contents);

    // Validasi: semua kolom wajib ada dan masuk akal.
    var nama = teks_(d.nama, 80);
    var kelas = teks_(d.kelas, 30);
    var absen = teks_(d.absen, 10);
    var paket = teks_(d.paket, 80);
    var idUjian = teks_(d.idUjian, 60);
    var skor = Number(d.skor);
    var benar = Number(d.benar);
    var total = Number(d.totalSoal);
    var durasi = Number(d.durasiDetik);
    if (!nama || !kelas || !absen || !paket || !idUjian) {
      return balas_({ ok: false, pesan: 'Identitas tidak lengkap.' });
    }
    if (!(skor >= 0 && skor <= 100) || !(total > 0 && total <= 200) ||
        !(benar >= 0 && benar <= total) || !(durasi >= 0 && durasi <= 86400)) {
      return balas_({ ok: false, pesan: 'Angka nilai tidak masuk akal.' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(NAMA_SHEET) || ss.insertSheet(NAMA_SHEET);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(KEPALA);
      sheet.setFrozenRows(1);
    }

    // Cegah kirim ganda: ID ujian yang sama tidak dicatat dua kali.
    var ids = sheet.getRange(2, 2, Math.max(sheet.getLastRow() - 1, 1), 1).getValues();
    for (var i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === idUjian) {
        return balas_({ ok: true, pesan: 'Sudah tercatat sebelumnya.' });
      }
    }

    sheet.appendRow([
      new Date(), idUjian, nama, kelas, absen, paket,
      skor, benar, total,
      teks_(d.mulai, 40), teks_(d.selesai, 40), durasi,
      teks_(d.jawaban, 5000)
    ]);
    return balas_({ ok: true, pesan: 'Nilai tercatat.' });
  } catch (err) {
    return balas_({ ok: false, pesan: 'Gagal mencatat: ' + err.message });
  } finally {
    kunci.releaseLock();
  }
}

function teks_(v, maks) {
  return String(v == null ? '' : v).trim().slice(0, maks);
}

function balas_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
