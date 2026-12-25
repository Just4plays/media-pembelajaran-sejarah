"use strict";
/* Pencarian & filter kartu materi (index) */
(function(){
  var input=document.getElementById("cari-materi");
  var select=document.getElementById("filter-materi");
  var cards=document.querySelectorAll("[data-materi]");
  var kosong=document.getElementById("materi-kosong");
  if(!cards.length)return;
  function saring(){
    var q=input?input.value.toLowerCase():"";
    var f=select?select.value:"semua";
    var tampil=0;
    cards.forEach(function(c){
      var cocokTeks=c.textContent.toLowerCase().indexOf(q)>-1;
      var cocokFilter=f==="semua"||c.getAttribute("data-materi")===f;
      var show=cocokTeks&&cocokFilter;
      c.style.display=show?"":"none";
      if(show)tampil++;
    });
    if(kosong)kosong.style.display=tampil?"none":"";
  }
  if(input)input.addEventListener("input",saring);
  if(select)select.addEventListener("change",saring);
})();

/* Filter garis waktu */
(function(){
  var select=document.getElementById("filter-zaman");
  var items=document.querySelectorAll("[data-zaman]");
  if(!select||!items.length)return;
  select.addEventListener("change",function(){
    items.forEach(function(li){
      li.style.display=(select.value==="semua"||li.getAttribute("data-zaman")===select.value)?"":"none";
    });
  });
})();

/* Kuis */
var questions=[
 {q:"Kerajaan bercorak Hindu tertua yang dikenal di Nusantara adalah?",a:["Majapahit","Kutai","Sriwijaya","Mataram Islam"],c:1,e:"Kutai dikenal melalui prasasti Yupa di Kalimantan Timur; raja terkenalnya Mulawarman."},
 {q:"Siapakah pendiri Kerajaan Majapahit?",a:["Gajah Mada","Hayam Wuruk","Raden Wijaya","Ken Arok"],c:2,e:"Raden Wijaya mendirikan Majapahit pada akhir abad ke-13."},
 {q:"Kerajaan Sriwijaya dikenal sebagai kerajaan?",a:["Maritim","Agraris pedalaman","Industri","Kolonial"],c:0,e:"Sriwijaya menguasai jalur perdagangan laut di sekitar Selat Malaka."},
 {q:"Siapakah mahapatih terkenal dari Majapahit?",a:["Mpu Tantular","Gajah Mada","Sultan Agung","Purnawarman"],c:1,e:"Gajah Mada mahapatih pada masa Hayam Wuruk."},
 {q:"Kitab Sutasoma ditulis oleh?",a:["Mpu Prapanca","Mpu Sedah","Mpu Tantular","Empu Kanwa"],c:2,e:"Sutasoma karya Mpu Tantular memuat ungkapan Bhinneka Tunggal Ika."},
 {q:"Prasasti Ciaruteun berkaitan dengan raja?",a:["Mulawarman","Purnawarman","Balaputradewa","Airlangga"],c:1,e:"Prasasti Ciaruteun di Jawa Barat memuat jejak kaki Raja Purnawarman dari Tarumanegara."},
 {q:"Masa praaksara berakhir ketika manusia mulai?",a:["Bertani","Mengenal tulisan","Membuat alat batu","Tinggal di gua"],c:1,e:"Praaksara berarti sebelum mengenal tulisan; sesudahnya disebut masa aksara/sejarah."},
 {q:"Kebudayaan megalitik ditandai oleh?",a:["Bangunan batu besar","Kapal layar","Uang logam","Tulisan paku"],c:0,e:"Contohnya menhir, dolmen, dan sarkofagus."},
 {q:"Kerajaan Islam pertama yang dikenal di Nusantara adalah?",a:["Demak","Samudera Pasai","Mataram Islam","Banten"],c:1,e:"Samudera Pasai di pesisir utara Sumatra berkembang sejak akhir abad ke-13."},
 {q:"Wali Songo berperan besar dalam?",a:["Perdagangan rempah","Penyebaran Islam di Jawa","Pembangunan candi","Perlawanan terhadap VOC"],c:1,e:"Wali Songo menyebarkan Islam di Jawa dengan pendekatan budaya setempat."},
 {q:"Sultan Agung adalah raja dari kerajaan?",a:["Demak","Banten","Mataram Islam","Aceh"],c:2,e:"Sultan Agung memerintah Mataram Islam dan pernah menyerang Batavia."},
 {q:"VOC dibubarkan pada akhir abad ke-18 terutama karena?",a:["Kalah perang","Korupsi dan utang besar","Kehabisan rempah","Dilarang raja Jawa"],c:1,e:"VOC bangkrut akibat korupsi, biaya perang, dan utang yang menumpuk."},
 {q:"Sistem Tanam Paksa (Cultuurstelsel) diterapkan pada masa?",a:["Daendels","Raffles","Van den Bosch","J.P. Coen"],c:2,e:"Van den Bosch menerapkan Tanam Paksa mulai 1830."},
 {q:"Politik Etis pada awal abad ke-20 meliputi bidang?",a:["Irigasi, emigrasi, edukasi","Perdagangan, militer, pajak","Industri, tambang, pelayaran","Agama, adat, bahasa"],c:0,e:"Tiga bidang Politik Etis: irigasi, emigrasi (transmigrasi), dan edukasi."},
 {q:"Pernyataan yang benar tentang Sumpah Palapa adalah?",a:["Tertulis lengkap di prasasti sezaman","Dikenal dari kitab Pararaton yang ditulis kemudian","Diumumkan Hayam Wuruk","Isinya janji membangun Borobudur"],c:1,e:"Sumpah Palapa dikenal dari Pararaton, sumber yang ditulis sesudah masa Gajah Mada, jadi perlu dibaca kritis."},
 {q:"Situs Sangiran terkenal karena temuan?",a:["Prasasti Yupa","Fosil Homo erectus","Nekara perunggu","Candi Buddha"],c:1,e:"Sangiran kaya fosil manusia purba Homo erectus dan hewan purba."},
 {q:"Perubahan terbesar pada masa Neolitikum adalah?",a:["Mengenal tulisan","Bertani dan tinggal menetap","Membuat kapal layar","Memonopoli rempah"],c:1,e:"Revolusi pertanian membuat manusia menetap dan membentuk perkampungan."},
 {q:"Pemberontakan PETA di Blitar pada 1945 dipimpin oleh?",a:["Supriyadi","Pattimura","Diponegoro","Antasari"],c:0,e:"Supriyadi memimpin pemberontakan PETA di Blitar, Februari 1945."},
 {q:"Perang Jawa 1825-1830 dipimpin oleh?",a:["Sultan Agung","Pangeran Diponegoro","Tuanku Imam Bonjol","Sisingamangaraja XII"],c:1,e:"Perang Jawa dipimpin Pangeran Diponegoro dan berakhir pada 1830."},
 {q:"Organisasi modern pertama bangsa Indonesia yang berdiri 20 Mei 1908 adalah?",a:["Sarekat Islam","Indische Partij","Budi Utomo","PNI"],c:2,e:"Budi Utomo didirikan 20 Mei 1908; tanggalnya Hari Kebangkitan Nasional."},
 {q:"Partai pertama yang terang-terangan bertujuan kemerdekaan adalah?",a:["Indische Partij","Budi Utomo","Jong Java","Taman Siswa"],c:0,e:"Indische Partij didirikan tiga serangkai pada 1912."},
 {q:"Sumpah Pemuda diikrarkan pada?",a:["20 Mei 1908","28 Oktober 1928","1 Juni 1945","17 Agustus 1945"],c:1,e:"Kongres Pemuda II menghasilkan Sumpah Pemuda, 28 Oktober 1928."},
 {q:"Romusha adalah?",a:["Tentara sukarela","Pekerja paksa masa Jepang","Organisasi pemuda","Polisi militer Jepang"],c:1,e:"Romusha pekerja paksa yang dimobilisasi Jepang untuk perang."},
 {q:"BPUPKI bertugas terutama untuk?",a:["Memproklamasikan kemerdekaan","Merumuskan dasar negara dan UUD","Memimpin PETA","Berunding dengan Belanda"],c:1,e:"BPUPKI menyelidiki dan merumuskan persiapan kemerdekaan, termasuk dasar negara."},
 {q:"Proklamasi kemerdekaan Indonesia dibacakan pada?",a:["15 Agustus 1945","16 Agustus 1945","17 Agustus 1945","1 Juni 1945"],c:2,e:"Soekarno membacakan Proklamasi pada 17 Agustus 1945 di Jakarta."}
];
(function(){
  var quiz=document.getElementById("quiz");
  var result=document.getElementById("result");
  if(!quiz)return;
  var cur=0,score=0;
  function show(){
    var q=questions[cur];
    quiz.innerHTML='<p>Soal '+(cur+1)+' dari '+questions.length+'</p>'+
      '<div class="progress" aria-hidden="true"><div style="width:'+(cur/questions.length*100)+'%"></div></div>'+
      '<h3>'+q.q+'</h3><div id="answers"></div><p id="feedback" aria-live="polite"></p>';
    var box=document.getElementById("answers");
    q.a.forEach(function(ans,i){
      var b=document.createElement("button");
      b.type="button";b.className="answer-button";b.textContent=ans;
      b.addEventListener("click",function(){check(i);});
      box.appendChild(b);
    });
  }
  function check(sel){
    var q=questions[cur];
    var buttons=quiz.querySelectorAll(".answer-button");
    buttons.forEach(function(b,i){
      b.disabled=true;
      if(i===q.c)b.classList.add("benar");
      if(i===sel&&sel!==q.c)b.classList.add("salah");
    });
    var fb=document.getElementById("feedback");
    if(sel===q.c){score++;fb.innerHTML="Benar! <span class='penjelasan'>"+q.e+"</span>";}
    else{fb.innerHTML="Belum tepat. Jawaban benar: "+q.a[q.c]+". <span class='penjelasan'>"+q.e+"</span>";}
    var next=document.createElement("button");
    next.type="button";next.className="btn";
    next.textContent=cur===questions.length-1?"Lihat Hasil":"Soal Berikutnya";
    next.addEventListener("click",function(){cur++;if(cur<questions.length)show();else done();});
    quiz.appendChild(next);next.focus();
  }
  function done(){
    var final=Math.round(score/questions.length*100);
    quiz.innerHTML="";
    result.innerHTML="<h3>Kuis Selesai!</h3><p style='font-size:2rem;color:var(--gold);margin:.3rem 0'>"+final+"/100</p>"+
      "<p>Jawaban benar: "+score+" dari "+questions.length+".</p>"+
      "<button type='button' class='btn' id='ulang'>Ulangi Kuis</button>";
    document.getElementById("ulang").addEventListener("click",function(){
      cur=0;score=0;result.innerHTML="";show();
    });
  }
  show();
})();
