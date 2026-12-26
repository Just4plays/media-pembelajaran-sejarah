"use strict";
/* Pencarian & filter kartu materi (index) */
(function(){try{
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
      var cocokFilter=f==="semua"||c.getAttribute("data-materi")===f||c.getAttribute("data-jalur")===f;
      var show=cocokTeks&&cocokFilter;
      c.style.display=show?"":"none";
      if(show)tampil++;
    });
    if(kosong)kosong.style.display=tampil?"none":"";
  }
  if(input)input.addEventListener("input",saring);
  if(select)select.addEventListener("change",saring);
}catch(e){}})();

/* Filter garis waktu gabungan: jalur + zaman/bab + pencarian */
(function(){try{
  var cari=document.getElementById("cari-garis-waktu");
  var jalur=document.getElementById("filter-jalur");
  var zaman=document.getElementById("filter-zaman");
  var items=document.querySelectorAll(".timeline [data-zaman]");
  var jumlah=document.getElementById("garis-waktu-jumlah");
  var kosong=document.getElementById("garis-waktu-kosong");
  if(!items.length)return;
  function saring(){
    var q=cari?cari.value.toLowerCase():"";
    var fj=jalur?jalur.value:"semua";
    var fz=zaman?zaman.value:"semua";
    var tampil=0;
    items.forEach(function(li){
      var cocok=(fj==="semua"||li.getAttribute("data-jalur")===fj)
        &&(fz==="semua"||li.getAttribute("data-zaman")===fz)
        &&li.textContent.toLowerCase().indexOf(q)>-1;
      li.style.display=cocok?"":"none";
      if(cocok)tampil++;
    });
    if(jumlah)jumlah.textContent="Menampilkan "+tampil+" dari "+items.length+" peristiwa.";
    if(kosong)kosong.hidden=tampil>0;
  }
  if(cari)cari.addEventListener("input",saring);
  if(jalur)jalur.addEventListener("change",saring);
  if(zaman)zaman.addEventListener("change",saring);
  saring();
}catch(e){}})();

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
 {q:"Proklamasi kemerdekaan Indonesia dibacakan pada?",a:["15 Agustus 1945","16 Agustus 1945","17 Agustus 1945","1 Juni 1945"],c:2,e:"Soekarno membacakan Proklamasi pada 17 Agustus 1945 di Jakarta."},
 {q:"Kritik eksternal dalam penelitian sejarah bertujuan menguji?",a:["Isi keterangan sumber","Keaslian fisik sumber","Jumlah halaman sumber","Harga sumber"],c:1,e:"Kritik eksternal menguji keaslian bahan, tulisan, dan asal-usul sumber; kritik internal menguji isinya."},
 {q:"Sumber primer adalah sumber yang?",a:["Ditulis sejarawan modern","Dibuat sezaman atau oleh saksi langsung","Selalu berupa buku","Tidak perlu dikritik"],c:1,e:"Sumber primer dekat dengan peristiwa: prasasti, arsip, foto sezaman, kesaksian pelaku."},
 {q:"Tulisan paku (cuneiform) dikembangkan oleh peradaban?",a:["Mesir Kuno","Mesopotamia","Yunani","Romawi"],c:1,e:"Bangsa Sumeria di Mesopotamia mengembangkan tulisan paku di lempeng tanah liat."},
 {q:"Demokrasi awal berkembang di kota-negara?",a:["Sparta","Athena","Roma","Babilonia"],c:1,e:"Athena mengembangkan demokrasi awal, meski hanya untuk warga laki-laki merdeka."},
 {q:"Merkantilisme mendorong bangsa Eropa untuk?",a:["Menghapus koloni","Menguasai koloni dan monopoli dagang","Membebaskan perdagangan","Menghentikan pelayaran"],c:1,e:"Merkantilisme menganggap kekayaan negara dari timbunan emas; koloni dan monopoli jadi alatnya, termasuk VOC di Nusantara."},
 {q:"Gagasan pemisahan kekuasaan (trias politica) dikemukakan oleh?",a:["Voltaire","Rousseau","Montesquieu","Locke"],c:2,e:"Montesquieu mengusulkan kekuasaan dibagi legislatif, eksekutif, dan yudikatif."},
 {q:"Revolusi Industri bermula di negara?",a:["Prancis","Jerman","Inggris","Amerika Serikat"],c:2,e:"Mesin uap dan pabrik tekstil pertama berkembang di Inggris abad ke-18."},
 {q:"Semboyan Revolusi Prancis adalah?",a:["Merdeka atau mati","Kebebasan, kesetaraan, persaudaraan","Tanah, roti, perdamaian","Satu bangsa satu bahasa"],c:1,e:"Liberté, Égalité, Fraternité menjadi semboyan Revolusi Prancis 1789."},
 {q:"Revolusi Rusia 1917 melahirkan negara?",a:["Republik Prancis","Uni Soviet","Jerman Timur","Tiongkok"],c:1,e:"Kaum Bolshevik pimpinan Lenin merebut kekuasaan dan Uni Soviet terbentuk."},
 {q:"Republik Rakyat Tiongkok berdiri pada tahun?",a:["1911","1928","1945","1949"],c:3,e:"Sesudah perang saudara panjang, Republik Rakyat Tiongkok dinyatakan pada 1949."},
 {q:"Pemicu langsung Perang Dunia I adalah?",a:["Serangan ke Pearl Harbor","Pembunuhan putra mahkota Austria-Hungaria di Sarajevo","Runtuhnya Tembok Berlin","Krisis Rudal Kuba"],c:1,e:"Pembunuhan di Sarajevo 1914 menyeret aliansi Eropa masuk perang."},
 {q:"PBB didirikan pada tahun?",a:["1919","1939","1945","1955"],c:2,e:"Perserikatan Bangsa-Bangsa berdiri pada 1945, belajar dari kegagalan Liga Bangsa-Bangsa."},
 {q:"Perang Dingin adalah persaingan antara?",a:["Inggris dan Prancis","Amerika Serikat dan Uni Soviet","Jerman dan Jepang","India dan Tiongkok"],c:1,e:"Dua adikuasa berebut pengaruh tanpa perang langsung, 1947–1991."},
 {q:"Konferensi Asia-Afrika 1955 diselenggarakan di kota?",a:["Jakarta","Bandung","Yogyakarta","Surabaya"],c:1,e:"KAA di Bandung melahirkan Dasasila Bandung dan semangat Non-Blok."},
 {q:"Reformasi Indonesia yang mengakhiri Orde Baru terjadi pada tahun?",a:["1966","1989","1998","2004"],c:2,e:"Krisis ekonomi dan tuntutan perubahan memuncak pada Reformasi 1998."}
];
(function(){try{
  var quiz=document.getElementById("quiz");
  var result=document.getElementById("result");
  if(!quiz)return;
  var cur=0,score=0;
  function show(){
    var q=questions[cur];
    quiz.innerHTML='<p>Soal '+(cur+1)+' dari '+questions.length+'</p>'+
      '<div class="progress" aria-hidden="true"><div style="width:'+(cur/questions.length*100)+'%"></div></div>'+
      '<h3>'+q.q+'</h3><div id="answers"></div><p id="hasil-jawaban" aria-live="polite"></p>';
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
    var hasil=document.getElementById("hasil-jawaban");
    if(sel===q.c){score++;hasil.innerHTML="Benar! <span class='penjelasan'>"+q.e+"</span>";}
    else{hasil.innerHTML="Belum tepat. Jawaban benar: "+q.a[q.c]+". <span class='penjelasan'>"+q.e+"</span>";}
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
}catch(e){}})();

/* Util bersama */
function hlhSimpan(kunci,nilai){try{localStorage.setItem(kunci,JSON.stringify(nilai));}catch(e){}}
function hlhAmbil(kunci,bawaan){try{var v=localStorage.getItem(kunci);return v===null?bawaan:JSON.parse(v);}catch(e){return bawaan;}}
function hlhAcak(arr){var a=arr.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* Tema terang/gelap + ukuran huruf (tersimpan di perangkat) */
(function(){try{
  var tema=hlhAmbil("hlh-tema","gelap");
  var font=hlhAmbil("hlh-font",100);
  function terapkan(){
    document.documentElement.setAttribute("data-tema",tema);
    document.documentElement.style.fontSize=font+"%";
  }
  terapkan();
  var nav=document.querySelector("nav");
  if(!nav)return;
  var bar=document.createElement("span");bar.className="toolbar";
  bar.setAttribute("role","group");bar.setAttribute("aria-label","Pengaturan tampilan");
  var bTema=document.createElement("button");bTema.type="button";
  function labelTema(){bTema.textContent=tema==="gelap"?"☀️ Terang":"🌙 Gelap";bTema.setAttribute("aria-label","Ganti mode tampilan");}
  labelTema();
  bTema.addEventListener("click",function(){tema=tema==="gelap"?"terang":"gelap";hlhSimpan("hlh-tema",tema);terapkan();labelTema();});
  var bKecil=document.createElement("button");bKecil.type="button";bKecil.textContent="A−";bKecil.setAttribute("aria-label","Perkecil huruf");
  var bBesar=document.createElement("button");bBesar.type="button";bBesar.textContent="A+";bBesar.setAttribute("aria-label","Perbesar huruf");
  bKecil.addEventListener("click",function(){font=Math.max(85,font-10);hlhSimpan("hlh-font",font);terapkan();});
  bBesar.addEventListener("click",function(){font=Math.min(130,font+10);hlhSimpan("hlh-font",font);terapkan();});
  bar.appendChild(bTema);bar.appendChild(bKecil);bar.appendChild(bBesar);
  nav.appendChild(bar);
}catch(e){}})();

/* Bilah progres membaca */
(function(){try{
  var bilah=document.createElement("div");bilah.id="bilah-baca";bilah.setAttribute("aria-hidden","true");
  document.body.appendChild(bilah);
  function perbarui(){
    var maks=document.documentElement.scrollHeight-window.innerHeight;
    bilah.style.width=(maks>0?Math.min(100,window.scrollY/maks*100):0)+"%";
  }
  window.addEventListener("scroll",perbarui,{passive:true});perbarui();
}catch(e){}})();

/* Progres belajar per bab (localStorage) */
var HLH_BAB={
 "materi-praaksara.html":{id:"praaksara",nama:"Bab 1 Praaksara"},
 "materi-hindu-buddha.html":{id:"hindu-buddha",nama:"Bab 2 Hindu-Buddha"},
 "materi-islam.html":{id:"islam",nama:"Bab 3 Islam"},
 "materi-kolonialisme.html":{id:"kolonialisme",nama:"Bab 4 Kolonialisme"},
 "materi-pergerakan-nasional.html":{id:"pergerakan",nama:"Bab 5 Pergerakan Nasional"},
 "materi-pendudukan-jepang-proklamasi.html":{id:"proklamasi",nama:"Bab 6 Jepang & Proklamasi"},
 "stl-konsep-historiografi.html":{id:"stl-konsep",nama:"TL Bab 1 Konsep & Historiografi"},
 "stl-peradaban-dunia.html":{id:"stl-peradaban",nama:"TL Bab 2 Peradaban Dunia"},
 "stl-pemikiran-besar.html":{id:"stl-pemikiran",nama:"TL Bab 3 Pemikiran Besar"},
 "stl-revolusi-dunia.html":{id:"stl-revolusi",nama:"TL Bab 4 Revolusi Dunia"},
 "stl-perang-dunia.html":{id:"stl-perang-dunia",nama:"TL Bab 5 Perang Dunia"},
 "stl-perang-dingin.html":{id:"stl-perang-dingin",nama:"TL Bab 6 Perang Dingin"},
 "stl-kontemporer.html":{id:"stl-kontemporer",nama:"TL Bab 7 Kontemporer"}
};
(function(){try{
  var progres=hlhAmbil("hlh-progres",{});
  var berkas=location.pathname.split("/").pop();
  var bab=HLH_BAB[berkas];
  if(bab){
    var main=document.getElementById("isi");
    var pager=main?main.querySelector(".pager"):null;
    var panel=document.createElement("div");panel.className="panel-progres";
    var label=document.createElement("label");
    var kotak=document.createElement("input");kotak.type="checkbox";kotak.checked=!!progres[bab.id];
    var teks=document.createElement("span");
    function labelTeks(){teks.textContent=kotak.checked?"✓ "+bab.nama+" sudah selesai dipelajari":"Tandai "+bab.nama+" selesai dipelajari";}
    labelTeks();
    kotak.addEventListener("change",function(){
      progres[bab.id]=kotak.checked;hlhSimpan("hlh-progres",progres);labelTeks();
    });
    label.appendChild(kotak);label.appendChild(teks);panel.appendChild(label);
    var catat=document.createElement("p");
    catat.textContent="Tanda ini tersimpan di perangkatmu saja, tidak dikirim ke mana pun.";
    panel.appendChild(catat);
    if(pager)main.insertBefore(panel,pager);else if(main)main.appendChild(panel);
  }
  /* Lencana di kartu beranda + ringkasan */
  var kartu=document.querySelectorAll("[data-materi]");
  if(kartu.length){
    var selesai=0;
    kartu.forEach(function(c){
      var id=c.getAttribute("data-materi");
      var lencana=document.createElement("span");
      lencana.className="badge-progres"+(progres[id]?" selesai":"");
      lencana.textContent=progres[id]?"✓ Selesai":"Belum selesai";
      if(progres[id])selesai++;
      var judul=c.querySelector("h3");
      if(judul)judul.parentNode.insertBefore(lencana,judul);
    });
    var ringkas=document.getElementById("ringkasan-progres");
    if(ringkas){
      ringkas.innerHTML="<p><strong>Progres belajarmu:</strong> "+selesai+" dari "+kartu.length+" bab selesai ("+Math.round(selesai/kartu.length*100)+"%).</p>"+
        '<div class="progress" aria-hidden="true"><div style="width:'+(selesai/kartu.length*100)+'%"></div></div>';
      if(selesai>0){
        var reset=document.createElement("button");
        reset.type="button";reset.className="btn";reset.textContent="Atur Ulang Progres";
        reset.style.marginTop=".8rem";
        reset.addEventListener("click",function(){hlhSimpan("hlh-progres",{});location.reload();});
        ringkas.appendChild(reset);
      }
    }
  }
}catch(e){}})();

/* Pencarian global isi materi (subbab) */
(function(){try{
  var input=document.getElementById("cari-materi");
  var wadah=document.getElementById("hasil-cari-global");
  if(!input||!wadah)return;
  var indeks=[
   ["Bab 1 Praaksara","1.1 Pengertian dan Sumber Sejarah Praaksara","materi-praaksara.html#pra-1","fosil artefak sumber"],
   ["Bab 1 Praaksara","1.2 Manusia Purba di Nusantara","materi-praaksara.html#pra-2","homo erectus sangiran trinil wajak"],
   ["Bab 1 Praaksara","1.3 Paleolitikum: Berburu dan Meramu","materi-praaksara.html#pra-3","batu tua pacitan ngandong"],
   ["Bab 1 Praaksara","1.4 Mesolitikum: Masa Peralihan","materi-praaksara.html#pra-4","kjokkenmoddinger abriss sous roche"],
   ["Bab 1 Praaksara","1.5 Neolitikum: Revolusi Pertanian","materi-praaksara.html#pra-5","bertani menetap kapak persegi"],
   ["Bab 1 Praaksara","1.6 Megalitik: Bangunan Batu Besar","materi-praaksara.html#pra-6","menhir dolmen sarkofagus gunung padang"],
   ["Bab 1 Praaksara","1.7 Perundagian: Zaman Logam","materi-praaksara.html#pra-7","nekara perunggu besi"],
   ["Bab 1 Praaksara","1.8 Warisan dan Peralihan ke Masa Aksara","materi-praaksara.html#pra-8","tulisan prasasti"],
   ["Bab 2 Hindu-Buddha","2.1 Masuknya Pengaruh Hindu-Buddha","materi-hindu-buddha.html#hb-1","teori brahmana ksatria waisya sudra arus balik"],
   ["Bab 2 Hindu-Buddha","2.2 Kutai: Kerajaan Hindu Tertua yang Dikenal","materi-hindu-buddha.html#hb-2","yupa mulawarman kalimantan"],
   ["Bab 2 Hindu-Buddha","2.3 Tarumanegara di Jawa Barat","materi-hindu-buddha.html#hb-3","purnawarman ciaruteun"],
   ["Bab 2 Hindu-Buddha","2.4 Sriwijaya: Kerajaan Maritim Buddha","materi-hindu-buddha.html#hb-4","kedukan bukit balaputradewa selat malaka"],
   ["Bab 2 Hindu-Buddha","2.5 Mataram Kuno: Borobudur dan Prambanan","materi-hindu-buddha.html#hb-5","syailendra sanjaya candi"],
   ["Bab 2 Hindu-Buddha","2.6 Kediri dan Singhasari","materi-hindu-buddha.html#hb-6","ken arok kertanegara"],
   ["Bab 2 Hindu-Buddha","2.7 Majapahit: Kerajaan Besar Jawa Timur","materi-hindu-buddha.html#hb-7","raden wijaya gajah mada hayam wuruk sumpah palapa"],
   ["Bab 2 Hindu-Buddha","2.8 Peninggalan dan Akulturasi","materi-hindu-buddha.html#hb-8","wayang bhinneka tunggal ika sutasoma"],
   ["Bab 3 Islam","3.1 Jalur Masuk dan Teori Asal Islam","materi-islam.html#is-1","gujarat persia arab perdagangan"],
   ["Bab 3 Islam","3.2 Samudera Pasai: Kerajaan Islam Pertama","materi-islam.html#is-2","malikussaleh ibn battuta"],
   ["Bab 3 Islam","3.3 Islam di Pesisir Jawa dan Wali Songo","materi-islam.html#is-3","sunan kalijaga dakwah budaya"],
   ["Bab 3 Islam","3.4 Demak, Pajang, dan Mataram Islam","materi-islam.html#is-4","raden patah sultan agung"],
   ["Bab 3 Islam","3.5 Aceh, Banten, Makassar, Ternate-Tidore","materi-islam.html#is-5","iskandar muda hasanuddin rempah"],
   ["Bab 3 Islam","3.6 Akulturasi dan Peninggalan","materi-islam.html#is-6","masjid demak sekaten garebeg"],
   ["Bab 3 Islam","3.7 Kerajaan Islam Menghadapi Bangsa Eropa","materi-islam.html#is-7","portugis voc malaka"],
   ["Bab 4 Kolonialisme","4.1 Rempah dan Kedatangan Bangsa Eropa","materi-kolonialisme.html#ko-1","portugis malaka 1511 banda pala"],
   ["Bab 4 Kolonialisme","4.2 VOC: Kongsi Dagang Berkuasa Negara","materi-kolonialisme.html#ko-2","jan pieterszoon coen batavia monopoli bangkrut"],
   ["Bab 4 Kolonialisme","4.3 Pemerintahan Hindia Belanda","materi-kolonialisme.html#ko-3","daendels raffles jalan raya pos"],
   ["Bab 4 Kolonialisme","4.4 Perlawanan Rakyat","materi-kolonialisme.html#ko-4","diponegoro pattimura imam bonjol sisingamangaraja"],
   ["Bab 4 Kolonialisme","4.5 Tanam Paksa (Cultuurstelsel)","materi-kolonialisme.html#ko-5","van den bosch 1830 kopi tebu kelaparan"],
   ["Bab 4 Kolonialisme","4.6 Politik Etis","materi-kolonialisme.html#ko-6","van deventer irigasi emigrasi edukasi"],
   ["Bab 4 Kolonialisme","4.7 Dampak Kolonialisme dan Pergerakan Nasional","materi-kolonialisme.html#ko-7","dijajah 350 tahun"],
   ["Bab 5 Pergerakan Nasional","5.1 Latar Belakang: Pendidikan dan Kesadaran Baru","materi-pergerakan-nasional.html#pn-1","politik etis sekolah"],
   ["Bab 5 Pergerakan Nasional","5.2 Budi Utomo 1908","materi-pergerakan-nasional.html#pn-2","wahidin sudirohusodo sutomo kebangkitan nasional"],
   ["Bab 5 Pergerakan Nasional","5.3 Sarekat Islam: Gerakan Massa","materi-pergerakan-nasional.html#pn-3","tjokroaminoto samanhudi"],
   ["Bab 5 Pergerakan Nasional","5.4 Indische Partij dan Gagasan Merdeka","materi-pergerakan-nasional.html#pn-4","tiga serangkai douwes dekker suwardi tjipto"],
   ["Bab 5 Pergerakan Nasional","5.5 Organisasi Pemuda dan Sumpah Pemuda","materi-pergerakan-nasional.html#pn-5","kongres pemuda 1928 soegondo"],
   ["Bab 5 Pergerakan Nasional","5.6 Partai Politik dan Tekanan Kolonial","materi-pergerakan-nasional.html#pn-6","pni soekarno hatta pembuangan"],
   ["Bab 5 Pergerakan Nasional","5.7 Makna Pergerakan Nasional","materi-pergerakan-nasional.html#pn-7","kesadaran berbangsa"],
   ["Bab 6 Jepang & Proklamasi","6.1 Jepang Masuk dan Belanda Menyerah","materi-pendudukan-jepang-proklamasi.html#jp-1","kalijati 1942"],
   ["Bab 6 Jepang & Proklamasi","6.2 Kehidupan Rakyat: Romusha dan Kelaparan","materi-pendudukan-jepang-proklamasi.html#jp-2","kerja paksa"],
   ["Bab 6 Jepang & Proklamasi","6.3 Organisasi Bentukan Jepang","materi-pendudukan-jepang-proklamasi.html#jp-3","peta putera heiho"],
   ["Bab 6 Jepang & Proklamasi","6.4 Perlawanan terhadap Jepang","materi-pendudukan-jepang-proklamasi.html#jp-4","supriyadi blitar aceh"],
   ["Bab 6 Jepang & Proklamasi","6.5 Janji Kemerdekaan, BPUPKI, dan PPKI","materi-pendudukan-jepang-proklamasi.html#jp-5","pancasila 1 juni piagam jakarta"],
   ["Bab 6 Jepang & Proklamasi","6.6 Kekalahan Jepang dan Rengasdengklok","materi-pendudukan-jepang-proklamasi.html#jp-6","pemuda soekarno hatta"],
   ["Bab 6 Jepang & Proklamasi","6.7 Proklamasi 17 Agustus 1945","materi-pendudukan-jepang-proklamasi.html#jp-7","teks proklamasi pegangsaan"],
   ["TL Bab 1 Konsep & Historiografi","1.1 Sejarah sebagai Ilmu: Diakronis dan Sinkronis","stl-konsep-historiografi.html#stl1-1","diakronis sinkronis sumber primer sekunder kritik historiografi heuristik triangulasi"],
   ["TL Bab 1 Konsep & Historiografi","1.2 Sumber Sejarah: Primer dan Sekunder","stl-konsep-historiografi.html#stl1-2","diakronis sinkronis sumber primer sekunder kritik historiografi heuristik triangulasi"],
   ["TL Bab 1 Konsep & Historiografi","1.3 Kritik Sumber: Eksternal dan Internal","stl-konsep-historiografi.html#stl1-3","diakronis sinkronis sumber primer sekunder kritik historiografi heuristik triangulasi"],
   ["TL Bab 1 Konsep & Historiografi","1.4 Historiografi: Sejarah yang Ditulis Ulang","stl-konsep-historiografi.html#stl1-4","diakronis sinkronis sumber primer sekunder kritik historiografi heuristik triangulasi"],
   ["TL Bab 1 Konsep & Historiografi","1.5 Penelitian Sejarah: Heuristik sampai Historiografi","stl-konsep-historiografi.html#stl1-5","diakronis sinkronis sumber primer sekunder kritik historiografi heuristik triangulasi"],
   ["TL Bab 2 Peradaban Dunia","2.1 Lembah Sungai: Mesopotamia dan Mesir Kuno","stl-peradaban-dunia.html#stl2-1","mesopotamia mesir india tiongkok yunani romawi maya aztek inka peradaban"],
   ["TL Bab 2 Peradaban Dunia","2.2 India dan Tiongkok Kuno","stl-peradaban-dunia.html#stl2-2","mesopotamia mesir india tiongkok yunani romawi maya aztek inka peradaban"],
   ["TL Bab 2 Peradaban Dunia","2.3 Yunani Kuno: Demokrasi dan Filsafat","stl-peradaban-dunia.html#stl2-3","mesopotamia mesir india tiongkok yunani romawi maya aztek inka peradaban"],
   ["TL Bab 2 Peradaban Dunia","2.4 Romawi: Hukum, Jalan, dan Kekaisaran","stl-peradaban-dunia.html#stl2-4","mesopotamia mesir india tiongkok yunani romawi maya aztek inka peradaban"],
   ["TL Bab 2 Peradaban Dunia","2.5 Amerika Kuno dan Kaitan dengan Nusantara","stl-peradaban-dunia.html#stl2-5","mesopotamia mesir india tiongkok yunani romawi maya aztek inka peradaban"],
   ["TL Bab 3 Pemikiran Besar","3.1 Renaissance: Manusia Kembali ke Pusat","stl-pemikiran-besar.html#stl3-1","renaissance luther merkantilisme aufklarung pencerahan revolusi industri humanisme"],
   ["TL Bab 3 Pemikiran Besar","3.2 Reformasi Gereja dan Perpecahan Eropa","stl-pemikiran-besar.html#stl3-2","renaissance luther merkantilisme aufklarung pencerahan revolusi industri humanisme"],
   ["TL Bab 3 Pemikiran Besar","3.3 Merkantilisme: Emas, Rempah, dan Koloni","stl-pemikiran-besar.html#stl3-3","renaissance luther merkantilisme aufklarung pencerahan revolusi industri humanisme"],
   ["TL Bab 3 Pemikiran Besar","3.4 Aufklarung: Akal, Hak, dan Kritik atas Raja","stl-pemikiran-besar.html#stl3-4","renaissance luther merkantilisme aufklarung pencerahan revolusi industri humanisme"],
   ["TL Bab 3 Pemikiran Besar","3.5 Revolusi Industri: Mesin Mengubah Hidup","stl-pemikiran-besar.html#stl3-5","renaissance luther merkantilisme aufklarung pencerahan revolusi industri humanisme"],
   ["TL Bab 4 Revolusi Dunia","4.1 Revolusi Amerika 1776","stl-revolusi-dunia.html#stl4-1","revolusi amerika prancis rusia tiongkok lenin mao napoleon"],
   ["TL Bab 4 Revolusi Dunia","4.2 Revolusi Prancis 1789","stl-revolusi-dunia.html#stl4-2","revolusi amerika prancis rusia tiongkok lenin mao napoleon"],
   ["TL Bab 4 Revolusi Dunia","4.3 Revolusi Rusia 1917","stl-revolusi-dunia.html#stl4-3","revolusi amerika prancis rusia tiongkok lenin mao napoleon"],
   ["TL Bab 4 Revolusi Dunia","4.4 Revolusi Tiongkok 1911–1949","stl-revolusi-dunia.html#stl4-4","revolusi amerika prancis rusia tiongkok lenin mao napoleon"],
   ["TL Bab 4 Revolusi Dunia","4.5 Revolusi Indonesia dalam Cermin Dunia","stl-revolusi-dunia.html#stl4-5","revolusi amerika prancis rusia tiongkok lenin mao napoleon"],
   ["TL Bab 5 Perang Dunia","5.1 Sebab Perang Dunia I: Aliansi yang Saling Mengunci","stl-perang-dunia.html#stl5-1","perang dunia sarajevo versailles hitler holocaust pbb liga bangsa"],
   ["TL Bab 5 Perang Dunia","5.2 Akhir PD I dan Liga Bangsa-Bangsa","stl-perang-dunia.html#stl5-2","perang dunia sarajevo versailles hitler holocaust pbb liga bangsa"],
   ["TL Bab 5 Perang Dunia","5.3 Sebab dan Jalannya Perang Dunia II","stl-perang-dunia.html#stl5-3","perang dunia sarajevo versailles hitler holocaust pbb liga bangsa"],
   ["TL Bab 5 Perang Dunia","5.4 PBB dan Tatanan Dunia Baru","stl-perang-dunia.html#stl5-4","perang dunia sarajevo versailles hitler holocaust pbb liga bangsa"],
   ["TL Bab 5 Perang Dunia","5.5 Perang Dunia dan Kemerdekaan Indonesia","stl-perang-dunia.html#stl5-5","perang dunia sarajevo versailles hitler holocaust pbb liga bangsa"],
   ["TL Bab 6 Perang Dingin","6.1 Dua Blok: Barat dan Timur","stl-perang-dingin.html#stl6-1","perang dingin nato warsawa korea vietnam kuba non blok bandung soviet"],
   ["TL Bab 6 Perang Dingin","6.2 Krisis dan Perang Proksi","stl-perang-dingin.html#stl6-2","perang dingin nato warsawa korea vietnam kuba non blok bandung soviet"],
   ["TL Bab 6 Perang Dingin","6.3 Perlombaan Antariksa dan Teknologi","stl-perang-dingin.html#stl6-3","perang dingin nato warsawa korea vietnam kuba non blok bandung soviet"],
   ["TL Bab 6 Perang Dingin","6.4 Indonesia dan Gerakan Non-Blok","stl-perang-dingin.html#stl6-4","perang dingin nato warsawa korea vietnam kuba non blok bandung soviet"],
   ["TL Bab 6 Perang Dingin","6.5 Runtuhnya Uni Soviet 1991","stl-perang-dingin.html#stl6-5","perang dingin nato warsawa korea vietnam kuba non blok bandung soviet"],
   ["TL Bab 7 Kontemporer","7.1 Globalisasi: Dunia yang Saling Terhubung","stl-kontemporer.html#stl7-1","globalisasi reformasi 1998 digital kecerdasan buatan iklim kontemporer"],
   ["TL Bab 7 Kontemporer","7.2 Reformasi 1998 dan Demokrasi Indonesia","stl-kontemporer.html#stl7-2","globalisasi reformasi 1998 digital kecerdasan buatan iklim kontemporer"],
   ["TL Bab 7 Kontemporer","7.3 Revolusi Digital dan Kecerdasan Buatan","stl-kontemporer.html#stl7-3","globalisasi reformasi 1998 digital kecerdasan buatan iklim kontemporer"],
   ["TL Bab 7 Kontemporer","7.4 Krisis Iklim dan Masa Depan Bumi","stl-kontemporer.html#stl7-4","globalisasi reformasi 1998 digital kecerdasan buatan iklim kontemporer"],
   ["TL Bab 7 Kontemporer","7.5 Indonesia di Tengah Dunia","stl-kontemporer.html#stl7-5","globalisasi reformasi 1998 digital kecerdasan buatan iklim kontemporer"]
  ];
  input.addEventListener("input",function(){
    var q=input.value.trim().toLowerCase();
    wadah.innerHTML="";
    if(q.length<2)return;
    var hasil=indeks.filter(function(it){
      return (it[0]+" "+it[1]+" "+it[3]).toLowerCase().indexOf(q)>-1;
    }).slice(0,8);
    if(!hasil.length){
      wadah.innerHTML="<p>Tidak ada subbab yang cocok dengan kata kunci itu.</p>";
      return;
    }
    var ul=document.createElement("ul");ul.className="hasil-cari";
    hasil.forEach(function(it){
      var li=document.createElement("li");
      var a=document.createElement("a");a.href=it[2];
      var kecil=document.createElement("span");kecil.className="bab-kecil";kecil.textContent=it[0];
      a.appendChild(kecil);a.appendChild(document.createElement("br"));
      a.appendChild(document.createTextNode(it[1]));
      li.appendChild(a);ul.appendChild(li);
    });
    var judul=document.createElement("p");
    judul.innerHTML="<strong>Hasil pencarian isi materi:</strong>";
    wadah.appendChild(judul);wadah.appendChild(ul);
  });
}catch(e){}})();

/* Kartu kilat */
var HLH_KARTU=[
 ["praaksara","Praaksara","Masa sebelum manusia mengenal tulisan; sumbernya fosil dan artefak."],
 ["praaksara","Homo erectus","Manusia purba yang fosilnya banyak ditemukan di Sangiran dan Trinil, Jawa."],
 ["praaksara","Neolitikum","Zaman batu baru: manusia mulai bertani, beternak, dan tinggal menetap."],
 ["praaksara","Megalitik","Kebudayaan bangunan batu besar, misalnya menhir, dolmen, dan sarkofagus."],
 ["praaksara","Nekara","Genderang perunggu besar peninggalan zaman logam, ditemukan antara lain di Bali dan Selayar."],
 ["hindu-buddha","Prasasti Yupa","Prasasti Kutai di Kalimantan Timur, bukti awal kerajaan Hindu di Nusantara; raja terkenalnya Mulawarman."],
 ["hindu-buddha","Purnawarman","Raja Tarumanegara di Jawa Barat, dikenal dari prasasti Ciaruteun."],
 ["hindu-buddha","Sriwijaya","Kerajaan maritim Buddha yang menguasai jalur perdagangan Selat Malaka."],
 ["hindu-buddha","Gajah Mada","Mahapatih Majapahit pada masa Hayam Wuruk; Sumpah Palapa dikenal dari kitab Pararaton yang ditulis kemudian."],
 ["hindu-buddha","Bhinneka Tunggal Ika","Ungkapan dari kitab Sutasoma karya Mpu Tantular: berbeda-beda tetapi tetap satu."],
 ["islam","Samudera Pasai","Kerajaan Islam pertama yang dikenal di Nusantara, di pesisir utara Sumatra, berkembang akhir abad ke-13."],
 ["islam","Wali Songo","Sembilan wali penyebar Islam di Jawa dengan pendekatan budaya setempat; kisah karamahnya adalah cerita turun-temurun."],
 ["islam","Raden Patah","Pendiri Kesultanan Demak, kerajaan Islam pertama di Jawa."],
 ["islam","Sultan Agung","Raja Mataram Islam yang pernah menyerang Batavia pada 1628–1629."],
 ["islam","Akulturasi","Percampuran dua kebudayaan tanpa menghilangkan ciri aslinya, misalnya atap tumpang Masjid Agung Demak."],
 ["kolonialisme","VOC","Kongsi dagang Belanda berdiri 1602, berkuasa seperti negara, bangkrut akhir abad ke-18 karena korupsi dan utang."],
 ["kolonialisme","Tanam Paksa","Cultuurstelsel mulai 1830 masa Van den Bosch: petani wajib menanam tanaman ekspor untuk pemerintah kolonial."],
 ["kolonialisme","Politik Etis","Kebijakan awal abad ke-20: irigasi, emigrasi, dan edukasi."],
 ["kolonialisme","Pangeran Diponegoro","Pemimpin Perang Jawa 1825–1830 melawan Belanda."],
 ["kolonialisme","Monopoli","Penguasaan perdagangan oleh satu pihak, misalnya monopoli rempah VOC di Maluku."],
 ["pergerakan","Budi Utomo","Organisasi modern pertama bangsa Indonesia, berdiri 20 Mei 1908."],
 ["pergerakan","Sarekat Islam","Organisasi massa besar dipimpin H.O.S. Tjokroaminoto."],
 ["pergerakan","Indische Partij","Partai pertama yang terang-terangan bertujuan kemerdekaan, didirikan 1912 oleh tiga serangkai."],
 ["pergerakan","Sumpah Pemuda","Ikrar 28 Oktober 1928: satu tanah air, satu bangsa, satu bahasa Indonesia."],
 ["pergerakan","Kebangkitan Nasional","Tumbuhnya kesadaran berbangsa, ditandai berdirinya Budi Utomo 20 Mei 1908."],
 ["proklamasi","Romusha","Pekerja paksa yang dimobilisasi Jepang untuk kepentingan perang; jumlah korbannya diperdebatkan para ahli."],
 ["proklamasi","PETA","Pembela Tanah Air, tentara sukarela bentukan Jepang; anggotanya kelak banyak jadi cikal bakal TNI."],
 ["proklamasi","BPUPKI","Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia, merumuskan dasar negara dan UUD."],
 ["proklamasi","Rengasdengklok","Peristiwa 16 Agustus 1945: pemuda membawa Soekarno-Hatta agar segera memproklamasikan kemerdekaan."],
 ["proklamasi","Proklamasi","Pernyataan kemerdekaan Indonesia dibacakan Soekarno pada 17 Agustus 1945 di Jakarta."],
 ["stl-konsep","Kritik sumber","Menguji sumber: eksternal menguji keaslian fisik, internal menguji isi dan keberpihakan."],
 ["stl-konsep","Historiografi","Penulisan sejarah; tafsir berkembang mengikuti sumber dan pertanyaan baru."],
 ["stl-peradaban","Mesopotamia","Peradaban lembah Tigris-Efrat: tulisan paku dan hukum Hammurabi."],
 ["stl-peradaban","Athena","Kota-negara Yunani pelopor demokrasi awal, meski belum untuk semua orang."],
 ["stl-pemikiran","Merkantilisme","Paham kekayaan negara dari emas; mendorong koloni dan monopoli seperti VOC."],
 ["stl-pemikiran","Aufklarung","Pencerahan Eropa: akal, hak manusia, pemisahan kekuasaan."],
 ["stl-revolusi","Revolusi Prancis","1789: kebebasan, kesetaraan, persaudaraan; monarki absolut runtuh."],
 ["stl-revolusi","Bolshevik","Kelompok komunis pimpinan Lenin yang merebut kekuasaan Rusia pada 1917."],
 ["stl-perang-dunia","Liga Bangsa-Bangsa","Organisasi damai sesudah PD I yang gagal mencegah PD II; pendahulu PBB."],
 ["stl-perang-dunia","Holocaust","Pembunuhan massal jutaan orang Yahudi oleh Nazi; kejahatan kemanusiaan."],
 ["stl-perang-dingin","Gerakan Non-Blok","Negara yang tidak memihak blok Barat/Timur; Indonesia ikut memeloporinya."],
 ["stl-perang-dingin","Tembok Berlin","Pembatas Berlin Barat-Timur 1961–1989, simbol Perang Dingin."],
 ["stl-kontemporer","Reformasi 1998","Perubahan besar Indonesia menuju demokrasi sesudah Orde Baru."],
 ["stl-kontemporer","Globalisasi","Saling terhubungnya dunia lewat perdagangan, informasi, dan teknologi."]
];
(function(){try{
  var kartu=document.getElementById("kartu");
  if(!kartu)return;
  var depan=document.getElementById("kartu-depan");
  var belakang=document.getElementById("kartu-belakang");
  var petunjuk=document.getElementById("kartu-petunjuk");
  var status=document.getElementById("kartu-status");
  var skorEl=document.getElementById("kartu-skor");
  var filter=document.getElementById("filter-kartu");
  var daftar=HLH_KARTU.slice(),pos=0,tahu=0,belum=0,terbalik=false;
  function tampil(){
    var k=daftar[pos];
    depan.textContent=k[1];belakang.textContent=k[2];
    belakang.hidden=!terbalik;depan.hidden=terbalik;
    petunjuk.textContent=terbalik?"Ketuk kartu untuk kembali ke istilah":"Ketuk kartu untuk melihat jawaban";
    kartu.classList.toggle("terbalik",terbalik);
    status.textContent="Kartu "+(pos+1)+" dari "+daftar.length;
    skorEl.textContent="Sudah tahu: "+tahu+" · Belum tahu: "+belum;
  }
  function saring(){
    var f=filter.value;
    daftar=f==="semua"?HLH_KARTU.slice():HLH_KARTU.filter(function(k){return k[0]===f;});
    pos=0;terbalik=false;tampil();
  }
  kartu.addEventListener("click",function(){terbalik=!terbalik;tampil();});
  filter.addEventListener("change",saring);
  document.getElementById("kartu-acak").addEventListener("click",function(){daftar=hlhAcak(daftar);pos=0;terbalik=false;tampil();});
  document.getElementById("kartu-berikutnya").addEventListener("click",function(){pos=(pos+1)%daftar.length;terbalik=false;tampil();});
  document.getElementById("kartu-sebelumnya").addEventListener("click",function(){pos=(pos-1+daftar.length)%daftar.length;terbalik=false;tampil();});
  document.getElementById("kartu-tahu").addEventListener("click",function(){tahu++;pos=(pos+1)%daftar.length;terbalik=false;tampil();});
  document.getElementById("kartu-belum").addEventListener("click",function(){belum++;pos=(pos+1)%daftar.length;terbalik=false;tampil();});
  tampil();
}catch(e){}})();

/* Tebak tokoh */
var HLH_TOKOH=[
 {nama:"Gajah Mada",petunjuk:["Aku pejabat tinggi sebuah kerajaan besar di Jawa Timur.","Aku mengabdi pada masa Raja Hayam Wuruk.","Sumpahku yang terkenal dikenal dari kitab Pararaton."],pilihan:["Gajah Mada","Ken Arok","Raden Wijaya","Airlangga"]},
 {nama:"Pangeran Diponegoro",petunjuk:["Aku bangsawan Yogyakarta yang memilih hidup sederhana.","Perang yang kupimpin berlangsung 1825–1830.","Aku ditangkap dan dibuang ke Makassar."],pilihan:["Sultan Agung","Pangeran Diponegoro","Tuanku Imam Bonjol","Pattimura"]},
 {nama:"Raden Ajeng Kartini",petunjuk:["Aku perempuan bangsawan dari Jepara.","Surat-suratku diterbitkan menjadi buku Habis Gelap Terbitlah Terang.","Aku memperjuangkan pendidikan bagi perempuan."],pilihan:["Cut Nyak Dien","Dewi Sartika","Raden Ajeng Kartini","Martha Christina Tiahahu"]},
 {nama:"Sultan Agung",petunjuk:["Aku raja sebuah kerajaan Islam besar di Jawa.","Aku menyatukan kalender Jawa dan Islam dalam kalender Sultan Agungan.","Pasukanku pernah menyerang Batavia."],pilihan:["Raden Patah","Sultan Agung","Sultan Hasanuddin","Sultan Iskandar Muda"]},
 {nama:"Soekarno",petunjuk:["Aku mendirikan PNI pada 1927 dan pernah dibuang ke Ende dan Bengkulu.","Pada 1 Juni 1945 aku menyampaikan gagasan Pancasila di sidang BPUPKI.","Aku membacakan teks Proklamasi pada 17 Agustus 1945."],pilihan:["Mohammad Hatta","Soekarno","Sutan Sjahrir","Tan Malaka"]},
 {nama:"Cut Nyak Dien",petunjuk:["Aku perempuan pejuang dari Aceh.","Aku melanjutkan perlawanan setelah suamiku, Teuku Umar, gugur.","Aku ditangkap Belanda pada 1905 dan dibuang ke Sumedang."],pilihan:["Cut Nyak Dien","Raden Ajeng Kartini","Dewi Sartika","Nyi Ageng Serang"]},
 {nama:"Hayam Wuruk",petunjuk:["Aku raja Majapahit yang memerintah paling lama.","Mahapatihku bernama Gajah Mada.","Pada masaku Majapahit mencapai puncak kejayaan."],pilihan:["Raden Wijaya","Kertanegara","Hayam Wuruk","Jayanegara"]},
 {nama:"Mohammad Hatta",petunjuk:["Aku ikut mendirikan Perhimpunan Indonesia di Belanda.","Aku dibawa pemuda ke Rengasdengklok bersama Soekarno.","Aku wakil presiden pertama dan dikenal sebagai Bapak Koperasi."],pilihan:["Mohammad Hatta","Ki Hajar Dewantara","Wahidin Sudirohusodo","Soepomo"]},
 {nama:"Leonardo da Vinci",petunjuk:["Aku seniman dan ilmuwan Italia masa Renaissance.","Lukisanku yang paling terkenal adalah Mona Lisa.","Aku juga merancang mesin terbang jauh sebelum pesawat ada."],pilihan:["Leonardo da Vinci","Michelangelo","Galileo Galilei","Isaac Newton"]},
 {nama:"Abraham Lincoln",petunjuk:["Aku presiden Amerika Serikat masa Perang Saudara.","Aku menghapus perbudakan di Amerika.","Pidatoku di Gettysburg sangat terkenal."],pilihan:["George Washington","Abraham Lincoln","Thomas Jefferson","Theodore Roosevelt"]},
 {nama:"Mahatma Gandhi",petunjuk:["Aku memimpin perjuangan kemerdekaan India tanpa kekerasan.","Aku memimpin Pawai Garam pada 1930.","Julukanku adalah Bapak Bangsa India."],pilihan:["Jawaharlal Nehru","Mahatma Gandhi","Rabindranath Tagore","Sardar Patel"]},
 {nama:"Marie Curie",petunjuk:["Aku ilmuwan perempuan perintis penelitian radioaktivitas.","Aku meraih Hadiah Nobel dua kali di bidang berbeda.","Unsur polonium dan radium kutemukan bersama suamiku."],pilihan:["Marie Curie","Ada Lovelace","Rosalind Franklin","Florence Nightingale"]}
];
(function(){try{
  var wadah=document.getElementById("tokoh-petunjuk");
  if(!wadah)return;
  var status=document.getElementById("tokoh-status");
  var pilihanEl=document.getElementById("tokoh-pilihan");
  var umpan=document.getElementById("tokoh-umpan");
  var bBuka=document.getElementById("tokoh-buka");
  var bLanjut=document.getElementById("tokoh-lanjut");
  var urutan=hlhAcak(HLH_TOKOH),pos=0,dibuka=1,poin=0,selesai=false;
  function tampil(){
    var t=urutan[pos];selesai=false;dibuka=1;
    status.textContent="Tokoh "+(pos+1)+" dari "+urutan.length+" · Poinmu: "+poin;
    umpan.textContent="";bLanjut.hidden=true;bBuka.hidden=false;
    gambarPetunjuk();gambarPilihan();
  }
  function gambarPetunjuk(){
    var t=urutan[pos];wadah.innerHTML="";
    for(var i=0;i<dibuka;i++){
      var li=document.createElement("li");li.textContent=t.petunjuk[i];wadah.appendChild(li);
    }
    bBuka.textContent=dibuka>=3?"Semua petunjuk sudah dibuka":"Buka Petunjuk Berikutnya (poin turun)";
    bBuka.disabled=dibuka>=3;
  }
  function gambarPilihan(){
    var t=urutan[pos];pilihanEl.innerHTML="";
    hlhAcak(t.pilihan).forEach(function(nama){
      var b=document.createElement("button");
      b.type="button";b.className="answer-button";b.textContent=nama;
      b.addEventListener("click",function(){jawab(nama,b);});
      pilihanEl.appendChild(b);
    });
  }
  function jawab(nama,tombol){
    if(selesai)return;selesai=true;
    var t=urutan[pos];
    var nilai=[30,20,10][dibuka-1];
    pilihanEl.querySelectorAll("button").forEach(function(b){
      b.disabled=true;
      if(b.textContent===t.nama)b.classList.add("benar");
    });
    if(nama===t.nama){poin+=nilai;umpan.textContent="Benar! Tokohnya "+t.nama+". Kamu dapat "+nilai+" poin.";}
    else{tombol.classList.add("salah");umpan.textContent="Belum tepat. Tokohnya adalah "+t.nama+".";}
    status.textContent="Tokoh "+(pos+1)+" dari "+urutan.length+" · Poinmu: "+poin;
    bBuka.hidden=true;bLanjut.hidden=false;
    bLanjut.textContent=pos===urutan.length-1?"Main Lagi dari Awal":"Tokoh Berikutnya →";
    bLanjut.focus();
  }
  bBuka.addEventListener("click",function(){if(dibuka<3){dibuka++;gambarPetunjuk();}});
  bLanjut.addEventListener("click",function(){
    pos++;
    if(pos>=urutan.length){urutan=hlhAcak(HLH_TOKOH);pos=0;poin=0;}
    tampil();
  });
  tampil();
}catch(e){}})();

/* Urutkan peristiwa */
var HLH_URUT=[
 ["Prasasti Yupa Kutai dibuat","Abad ke-4–5 M"],
 ["Prasasti Kedukan Bukit Sriwijaya","683 M"],
 ["Raden Wijaya mendirikan Majapahit","1293 M"],
 ["Portugis merebut Malaka","1511"],
 ["VOC didirikan","1602"],
 ["Revolusi Prancis meletus","1789"],
 ["Tanam Paksa mulai diterapkan","1830"],
 ["Budi Utomo didirikan","20 Mei 1908"],
 ["Perang Dunia I dimulai","1914"],
 ["Sumpah Pemuda diikrarkan","28 Oktober 1928"],
 ["Proklamasi kemerdekaan Indonesia","17 Agustus 1945"],
 ["Tembok Berlin runtuh","1989"]
];
(function(){try{
  var daftarEl=document.getElementById("urut-daftar");
  if(!daftarEl)return;
  var status=document.getElementById("urut-status");
  var hasil=document.getElementById("urut-hasil");
  var pilihan=[],acak=[];
  function mulai(){
    pilihan=[];hasil.textContent="";
    acak=hlhAcak(HLH_URUT.map(function(e,i){return {teks:e[0],tahun:e[1],urutan:i};}));
    gambar();
  }
  function gambar(){
    daftarEl.innerHTML="";
    acak.forEach(function(e){
      var b=document.createElement("button");
      b.type="button";b.className="urut-item";
      var idx=pilihan.indexOf(e.urutan);
      if(idx>-1){
        b.classList.add("dipilih");
        var nomor=document.createElement("span");nomor.className="nomor-urut";nomor.textContent=idx+1;
        b.appendChild(nomor);
      }
      b.appendChild(document.createTextNode(e.teks));
      b.setAttribute("aria-pressed",idx>-1?"true":"false");
      b.addEventListener("click",function(){
        var i=pilihan.indexOf(e.urutan);
        if(i>-1)pilihan.splice(i,1);else pilihan.push(e.urutan);
        hasil.textContent="";gambar();
      });
      daftarEl.appendChild(b);
    });
    status.textContent="Sudah dipilih: "+pilihan.length+" dari "+HLH_URUT.length+" peristiwa.";
  }
  document.getElementById("urut-periksa").addEventListener("click",function(){
    if(pilihan.length<HLH_URUT.length){
      hasil.textContent="Pilih dulu semua "+HLH_URUT.length+" peristiwa, baru periksa.";
      return;
    }
    var benar=0;
    pilihan.forEach(function(u,i){if(u===i)benar++;});
    daftarEl.querySelectorAll(".urut-item").forEach(function(b){
      var teks=b.textContent.replace(/^\d+/,"");
      var e=acak.filter(function(x){return x.teks===teks;})[0];
      var posisi=pilihan.indexOf(e.urutan);
      b.classList.add(posisi===e.urutan?"benar":"salah");
      b.appendChild(document.createTextNode(" — "+e.tahun));
      b.disabled=true;
    });
    hasil.textContent=benar===HLH_URUT.length?
      "Sempurna! Semua "+benar+" peristiwa berurutan dengan benar. 🎉":
      benar+" dari "+HLH_URUT.length+" posisi sudah benar. Tahun tiap peristiwa kini ditampilkan — pelajari, lalu acak ulang.";
  });
  document.getElementById("urut-ulang").addEventListener("click",mulai);
  mulai();
}catch(e){}})();

/* Latihan acak per bab (bank soal sama dengan kuis) */
var HLH_SOAL_BAB=["hindu-buddha","hindu-buddha","hindu-buddha","hindu-buddha","hindu-buddha","hindu-buddha","praaksara","praaksara","islam","islam","islam","kolonialisme","kolonialisme","kolonialisme","hindu-buddha","praaksara","praaksara","proklamasi","kolonialisme","pergerakan","pergerakan","pergerakan","proklamasi","proklamasi","proklamasi","stl-konsep","stl-konsep","stl-peradaban","stl-peradaban","stl-pemikiran","stl-pemikiran","stl-pemikiran","stl-revolusi","stl-revolusi","stl-revolusi","stl-perang-dunia","stl-perang-dunia","stl-perang-dingin","stl-perang-dingin","stl-kontemporer"];
(function(){try{
  var mulaiBtn=document.getElementById("latihan-mulai");
  if(!mulaiBtn||typeof questions==="undefined")return;
  var pilih=document.getElementById("pilih-bab-latihan");
  var soalEl=document.getElementById("latihan-soal");
  var hasilEl=document.getElementById("latihan-hasil");
  var terbaikEl=document.getElementById("latihan-terbaik");
  var soal=[],pos=0,skor=0;
  function tampilTerbaik(){
    var t=hlhAmbil("hlh-terbaik-"+pilih.value,null);
    terbaikEl.textContent=t===null?"":"Skor terbaikmu untuk pilihan ini: "+t+"/100.";
  }
  pilih.addEventListener("change",tampilTerbaik);tampilTerbaik();
  mulaiBtn.addEventListener("click",function(){
    var bab=pilih.value;
    var bank=questions.filter(function(q,i){return bab==="semua"||HLH_SOAL_BAB[i]===bab;});
    soal=hlhAcak(bank).slice(0,Math.min(10,bank.length));
    pos=0;skor=0;hasilEl.innerHTML="";tampil();
  });
  function tampil(){
    var q=soal[pos];
    soalEl.innerHTML="<p>Soal "+(pos+1)+" dari "+soal.length+"</p>"+
      '<div class="progress" aria-hidden="true"><div style="width:'+(pos/soal.length*100)+'%"></div></div>'+
      "<h3></h3><div id='latihan-jawaban'></div><p id='latihan-umpan' aria-live='polite'></p>";
    soalEl.querySelector("h3").textContent=q.q;
    var wadah=document.getElementById("latihan-jawaban");
    var opsi=hlhAcak(q.a.map(function(teks,i){return {teks:teks,benar:i===q.c};}));
    opsi.forEach(function(o){
      var b=document.createElement("button");
      b.type="button";b.className="answer-button";b.textContent=o.teks;
      b.addEventListener("click",function(){jawab(o,b);});
      wadah.appendChild(b);
    });
  }
  function jawab(o,tombol){
    var q=soal[pos];
    soalEl.querySelectorAll(".answer-button").forEach(function(b){
      b.disabled=true;
      if(b.textContent===q.a[q.c])b.classList.add("benar");
    });
    var umpan=document.getElementById("latihan-umpan");
    if(o.benar){skor++;umpan.innerHTML="Benar! <span class='penjelasan'></span>";}
    else{tombol.classList.add("salah");umpan.innerHTML="Belum tepat. Jawaban benar: "+q.a[q.c]+". <span class='penjelasan'></span>";}
    umpan.querySelector(".penjelasan").textContent=q.e;
    var lanjut=document.createElement("button");
    lanjut.type="button";lanjut.className="btn";
    lanjut.textContent=pos===soal.length-1?"Lihat Hasil":"Soal Berikutnya";
    lanjut.addEventListener("click",function(){pos++;if(pos<soal.length)tampil();else selesai();});
    soalEl.appendChild(lanjut);lanjut.focus();
  }
  function selesai(){
    var nilai=Math.round(skor/soal.length*100);
    soalEl.innerHTML="";
    var kunci="hlh-terbaik-"+pilih.value;
    var lama=hlhAmbil(kunci,null);
    if(lama===null||nilai>lama)hlhSimpan(kunci,nilai);
    hasilEl.innerHTML="<div class='panel-latihan'><h3>Latihan Selesai!</h3>"+
      "<p style='font-size:2rem;color:var(--gold);margin:.3rem 0'>"+nilai+"/100</p>"+
      "<p>Jawaban benar: "+skor+" dari "+soal.length+".</p></div>";
    tampilTerbaik();
  }
}catch(e){}})();


/* ============================================================
   UJIAN — KONFIGURASI GURU (satu tempat untuk diubah)
   1) endpoint: tempel URL Web App Apps Script di antara tanda
      kutip sesudah deploy (lihat PANDUAN-APPS-SCRIPT.md).
      Kosong = nilai hanya tersimpan di perangkat siswa + CSV.
   2) durasiMenit: waktu bawaan (siswa tetap bisa memilih).
   3) jumlahSoal: banyak soal yang diambil acak dari bank soal.
   Soal ujian diambil dari bank soal kuis di atas (variabel
   "questions" + "HLH_SOAL_BAB"): bab berawalan "stl-" masuk
   paket Tingkat Lanjut, sisanya paket Kelas X. Untuk mengganti
   soal, ubah bank soal itu — kunci jawaban huruf "c" adalah
   nomor opsi benar mulai dari 0.
   ============================================================ */
var HLH_UJIAN_CONFIG={
  endpoint:"",
  durasiMenit:30,
  jumlahSoal:{"kelas-x":25,"tingkat-lanjut":15}
};
(function(){try{
  var formulir=document.getElementById("ujian-formulir");
  if(!formulir||typeof questions==="undefined"||typeof HLH_SOAL_BAB==="undefined")return;
  var elNama=document.getElementById("ujian-nama");
  var elKelas=document.getElementById("ujian-kelas");
  var elAbsen=document.getElementById("ujian-absen");
  var elPaket=document.getElementById("ujian-paket");
  var elDurasi=document.getElementById("ujian-durasi");
  var elGalat=document.getElementById("ujian-galat");
  var lembar=document.getElementById("ujian-lembar");
  var hasilEl=document.getElementById("ujian-hasil");
  elDurasi.value=String(HLH_UJIAN_CONFIG.durasiMenit);
  var soal=[],jawaban=[],pos=0,aktif=false,terkumpul=false;
  var mulaiPada=null,batasPada=null,timerId=null,identitas=null,muatan=null;

  function namaPaket(p){return p==="tingkat-lanjut"?"Sejarah Tingkat Lanjut Kelas XI":"Sejarah Indonesia Kelas X";}
  function dua(n){return (n<10?"0":"")+n;}
  function formatSisa(ms){
    if(ms<0)ms=0;
    var d=Math.floor(ms/1000);
    return dua(Math.floor(d/60))+":"+dua(d%60);
  }
  function terjawab(){return jawaban.filter(function(j){return j!==null;}).length;}

  document.getElementById("ujian-mulai").addEventListener("click",function(){
    var nama=elNama.value.trim(),kelas=elKelas.value.trim(),absen=elAbsen.value.trim();
    if(!nama||!kelas||!absen){
      elGalat.textContent="Nama, kelas, dan nomor absen wajib diisi dulu.";
      return;
    }
    elGalat.textContent="";
    identitas={nama:nama,kelas:kelas,absen:absen,paket:elPaket.value};
    var bank=questions.filter(function(q,i){
      var tl=HLH_SOAL_BAB[i].indexOf("stl-")===0;
      return identitas.paket==="tingkat-lanjut"?tl:!tl;
    });
    var jumlah=Math.min(HLH_UJIAN_CONFIG.jumlahSoal[identitas.paket]||bank.length,bank.length);
    soal=hlhAcak(bank).slice(0,jumlah).map(function(q){
      return {q:q.q,opsi:hlhAcak(q.a.map(function(teks,i){return {teks:teks,benar:i===q.c};}))};
    });
    jawaban=soal.map(function(){return null;});
    pos=0;aktif=true;terkumpul=false;
    mulaiPada=new Date();
    batasPada=new Date(mulaiPada.getTime()+parseInt(elDurasi.value,10)*60000);
    formulir.hidden=true;hasilEl.hidden=true;lembar.hidden=false;
    document.getElementById("ujian-identitas").textContent=
      identitas.nama+" · "+identitas.kelas+" · Absen "+identitas.absen+" · "+namaPaket(identitas.paket);
    gambarNomor();tampil();
    clearInterval(timerId);
    timerId=setInterval(denyut,500);denyut();
    lembar.scrollIntoView();
  });

  function denyut(){
    var sisa=batasPada-new Date();
    var t=document.getElementById("ujian-timer");
    t.textContent=formatSisa(sisa);
    t.classList.toggle("hampir-habis",sisa<=5*60000);
    if(sisa<=0&&aktif){kumpul(true);}
  }

  function gambarNomor(){
    var wadah=document.getElementById("ujian-nomor");
    wadah.innerHTML="";
    soal.forEach(function(_,i){
      var b=document.createElement("button");
      b.type="button";b.textContent=String(i+1);
      b.setAttribute("aria-label","Soal nomor "+(i+1)+(jawaban[i]!==null?", sudah dijawab":", belum dijawab"));
      if(jawaban[i]!==null)b.classList.add("terjawab");
      if(i===pos)b.classList.add("aktif");
      b.addEventListener("click",function(){pos=i;tampil();});
      wadah.appendChild(b);
    });
    document.getElementById("ujian-progres").textContent=
      "Terjawab "+terjawab()+" dari "+soal.length+" soal.";
    document.getElementById("ujian-progres-isi").style.width=
      (soal.length?terjawab()/soal.length*100:0)+"%";
  }

  function tampil(){
    var q=soal[pos];
    document.getElementById("ujian-posisi").textContent="Soal "+(pos+1)+" dari "+soal.length;
    document.getElementById("ujian-soal").textContent=q.q;
    var wadah=document.getElementById("ujian-opsi");
    wadah.innerHTML="";
    q.opsi.forEach(function(o,i){
      var b=document.createElement("button");
      b.type="button";b.className="answer-button";
      b.textContent="ABCD"[i]+". "+o.teks;
      b.setAttribute("aria-pressed",jawaban[pos]===i?"true":"false");
      if(jawaban[pos]===i)b.classList.add("dipilih");
      b.addEventListener("click",function(){jawaban[pos]=i;tampil();});
      wadah.appendChild(b);
    });
    document.getElementById("ujian-sebelumnya").disabled=pos===0;
    document.getElementById("ujian-berikutnya").disabled=pos===soal.length-1;
    gambarNomor();
  }
  document.getElementById("ujian-sebelumnya").addEventListener("click",function(){if(pos>0){pos--;tampil();}});
  document.getElementById("ujian-berikutnya").addEventListener("click",function(){if(pos<soal.length-1){pos++;tampil();}});

  var konfirmasi=document.getElementById("ujian-konfirmasi");
  document.getElementById("ujian-kumpul").addEventListener("click",function(){
    var kosong=soal.length-terjawab();
    document.getElementById("ujian-konfirmasi-teks").textContent=kosong>0?
      "Masih ada "+kosong+" soal belum dijawab. Sesudah dikumpulkan, jawaban tidak bisa diubah.":
      "Semua soal sudah dijawab. Sesudah dikumpulkan, jawaban tidak bisa diubah.";
    konfirmasi.hidden=false;
    konfirmasi.scrollIntoView();
  });
  document.getElementById("ujian-batal-kumpul").addEventListener("click",function(){konfirmasi.hidden=true;});
  document.getElementById("ujian-ya-kumpul").addEventListener("click",function(){kumpul(false);});

  window.addEventListener("beforeunload",function(e){
    if(aktif&&!terkumpul){e.preventDefault();e.returnValue="";}
  });

  function csvDari(m){
    function sel(v){return '"'+String(v==null?"":v).replace(/"/g,'""')+'"';}
    var kepala=["id_ujian","nama","kelas","absen","paket","skor","benar","total_soal","mulai","selesai","durasi_detik","jawaban"];
    var baris=[m.idUjian,m.nama,m.kelas,m.absen,m.paket,m.skor,m.benar,m.totalSoal,m.mulai,m.selesai,m.durasiDetik,m.jawaban];
    return kepala.map(sel).join(",")+"\n"+baris.map(sel).join(",")+"\n";
  }

  function kumpul(otomatis){
    if(terkumpul||!aktif)return;
    terkumpul=true;aktif=false;
    clearInterval(timerId);
    konfirmasi.hidden=true;
    var selesaiPada=new Date();
    var benar=0;
    var rincian=soal.map(function(q,i){
      var pilih=jawaban[i]===null?null:q.opsi[jawaban[i]];
      if(pilih&&pilih.benar)benar++;
      return (i+1)+". "+(pilih?pilih.teks:"(kosong)")+(pilih&&pilih.benar?" ✓":" ✗");
    });
    var skor=soal.length?Math.round(benar/soal.length*100):0;
    muatan={
      idUjian:"UJ-"+mulaiPada.getTime().toString(36).toUpperCase()+"-"+Math.floor(Math.random()*1e6).toString(36).toUpperCase(),
      nama:identitas.nama,kelas:identitas.kelas,absen:identitas.absen,
      paket:namaPaket(identitas.paket),skor:skor,benar:benar,totalSoal:soal.length,
      mulai:mulaiPada.toISOString(),selesai:selesaiPada.toISOString(),
      durasiDetik:Math.round((selesaiPada-mulaiPada)/1000),
      jawaban:rincian.join(" | ")
    };
    var riwayat=hlhAmbil("hlh-ujian-hasil",[]);
    riwayat.push(muatan);hlhSimpan("hlh-ujian-hasil",riwayat);
    lembar.hidden=true;hasilEl.hidden=false;
    hasilEl.innerHTML="<h3>Ujian Selesai"+(otomatis?" (waktu habis)":"")+"</h3>"+
      "<p class='ujian-skor'>"+skor+"/100</p>"+
      "<p>"+identitas.nama+" · "+identitas.kelas+" · Absen "+identitas.absen+"<br>"+
      namaPaket(identitas.paket)+" — jawaban benar "+benar+" dari "+soal.length+" soal.</p>"+
      "<p class='ujian-status' id='ujian-status'>Mengirim nilai ke guru…</p>"+
      "<div class='kontrol'><button type='button' class='btn' id='ujian-unduh-csv'>Unduh Bukti Nilai (CSV)</button></div>"+
      "<p>Nilai juga tersimpan di perangkat ini. Unduh CSV sebagai bukti cadangan dan tunjukkan ke guru bila diminta.</p>";
    hasilEl.scrollIntoView();
    document.getElementById("ujian-unduh-csv").addEventListener("click",function(){
      var blob=new Blob(["\ufeff"+csvDari(muatan)],{type:"text/csv;charset=utf-8"});
      var a=document.createElement("a");
      a.href=URL.createObjectURL(blob);
      a.download="nilai-"+muatan.nama.replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"-"+muatan.idUjian+".csv";
      document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
    });
    kirim();
  }

  function kirim(){
    var status=document.getElementById("ujian-status");
    if(!HLH_UJIAN_CONFIG.endpoint){
      status.textContent="⚠️ Pengiriman ke guru belum terhubung (guru belum memasang Apps Script). "+
        "Nilai TIDAK hilang: tersimpan di perangkat ini dan bisa diunduh sebagai CSV untuk diserahkan ke guru.";
      return;
    }
    var kontrol=("AbortController" in window)?new AbortController():null;
    var batas=setTimeout(function(){if(kontrol)kontrol.abort();},20000);
    fetch(HLH_UJIAN_CONFIG.endpoint,{
      method:"POST",mode:"no-cors",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify(muatan),
      signal:kontrol?kontrol.signal:undefined
    }).then(function(){
      clearTimeout(batas);
      status.textContent="✅ Nilai terkirim ke guru. Browser tidak dapat menampilkan balasan server, "+
        "jadi simpan juga CSV-nya sebagai bukti sampai guru mengonfirmasi di Sheet.";
    }).catch(function(){
      clearTimeout(batas);
      status.textContent="⚠️ Pengiriman ke guru gagal (jaringan/server). Nilai TIDAK hilang: "+
        "tersimpan di perangkat ini — unduh CSV-nya dan serahkan ke guru.";
    });
  }
}catch(e){}})();
