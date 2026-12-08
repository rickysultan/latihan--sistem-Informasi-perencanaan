/* =====================================================================
   BAGIAN SOAL — EDIT DI SINI
   - Untuk MENGGANTI soal: ubah teks pada "soal", "pilihan", dan "jawaban".
   - Untuk MENAMBAH soal: salin satu blok { ... }, tempel di bawahnya
     (beri koma di antara blok), lalu isi dengan soal baru.
   - Untuk MENGHAPUS soal: hapus satu blok { ... } beserta komanya.
   - "pilihan"  : urutan pilihan = A, B, C, D, ... (jumlah bebas).
   - "jawaban"  : nomor urut pilihan yang benar, mulai dari 0
                  (0 = A, 1 = B, 2 = C, 3 = D).
   - Nomor soal di sidebar dibuat otomatis mengikuti jumlah soal.
   ===================================================================== */
const JUDUL_KUIS = "STPL4211 – Sistem Informasi Perencanaan";

/* Pilihan siap pakai untuk soal pernyataan (1), (2), (3) dan koordinat.
   Pada soal, tulis pilihan:P atau pilihan:L jika ingin memakainya lagi. */
const P = ["(1) dan (2)","(1) dan (3)","(2) dan (3)","(1), (2), dan (3)"];
const L = ["Lintang, bujur, dan tinggi","Bujur, lintang, dan tinggi","Tinggi, lintang, dan bujur","Lintang, tinggi, dan bujur"];

const questions = [
  {soal:"Komponen utama pada sistem transportasi berdasarkan faktor lingkungan adalah ....",pilihan:["Hasil produksi","Kondisi jalan","Volume lalu lintas","Pejalan kaki"],jawaban:1},
  {soal:"Data/informasi terukur yang dibutuhkan dalam aspek lingkungan adalah ....",pilihan:["Hidrologi","Ekologi","Geologi","Klimatologi"],jawaban:0},
  {soal:"Data/informasi aspek sosial dari BPS adalah ....",pilihan:["PDRB","Laju pertumbuhan penduduk","Luas lahan perumahan","Jumlah hasil pertanian"],jawaban:1},
  {soal:"Peta Rencana Tata Ruang Wilayah Nasional memiliki tingkat ketelitian minimal dengan skala ....",pilihan:["1:10.000.000","1:1.000.000","1:100.000","1:10.000"],jawaban:1},
  {soal:"Data yang dikumpulkan dan diolah langsung oleh organisasi/perseorangan dari objeknya disebut data ....",pilihan:["Kuesioner","Sekunder","Primer","Tersier"],jawaban:2},
  {soal:"Rencana Detail Tata Ruang (RDTR) pada umumnya merupakan dokumen yang diperoleh dari ....",pilihan:["Kementerian PUPR","Kementerian Kehutanan","Kementerian Kelautan dan Perikanan","Kementerian Agraria dan Tata Ruang"],jawaban:3},
  {soal:"Data/informasi yang dapat diperoleh dari sumber BMKG adalah ....",pilihan:["Topografi dan kemiringan lereng","Jenis dan sifat batuan","Curah hujan dan suhu udara","Jaringan jalan dan utilitas"],jawaban:2},
  {soal:"Salah satu tujuan klasifikasi data adalah untuk memudahkan ....",pilihan:["Perbandingan","Penjabaran","Perhitungan","Pendeskripsian"],jawaban:0},
  {soal:"Sistem jaringan nasional yang menghubungkan simpul-simpul jasa distribusi adalah sistem jaringan ....",pilihan:["Primer","Sekunder","Tersier","Campuran"],jawaban:0},
  {soal:"Bagian data/informasi geografis: (1) penjualan industri keramik; (2) sebaran tingkat kepadatan penduduk; (3) sebaran jumlah penduduk miskin. Pernyataan yang termasuk data geografis adalah ....",pilihan:P,jawaban:2},
  {soal:"Komponen/kelengkapan peta antara lain: (1) judul, skala, orientasi, legenda; (2) judul, skala, gratikul, inset, foto, legenda, tahun; (3) gratikul, inset, legenda, sumber dan tahun pembuatan. Pernyataan yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"Data fisik binaan yang dibutuhkan dalam penyusunan rencana kota/wilayah yaitu ....",pilihan:["Pola penggunaan lahan","Curah hujan","Topografi dan kemiringan lahan","Jenis dan sifat batuan"],jawaban:0},
  {soal:"Perkebunan, kehutanan, dan perikanan merupakan bagian penggunaan data aspek ekonomi dari segi kebutuhan ....",pilihan:["Pertambangan","Industri","Perdagangan","Pertanian"],jawaban:3},
  {soal:"Kebutuhan data aspek sosial terkait ketenagakerjaan adalah ....",pilihan:["Komposisi umur","Struktur mata pencaharian","Jumlah rumah tangga","Laju pertumbuhan penduduk"],jawaban:1},
  {soal:"Kondisi saat hujan atau terik matahari dalam traffic counting termasuk bagian ....",pilihan:["Waktu survei","Lokasi survei","Peraturan lalu lintas setempat","Faktor cuaca"],jawaban:3},
  {soal:"Pernyataan tentang analisis shift share: (1) pertumbuhan daerah dianalisis dengan melihat pengaruh pertumbuhan ekonomi nasional; (2) proportional shift membandingkan pangsa sektor daerah dengan pangsa sektor yang sama secara nasional; (3) differential/regional shift menjelaskan keunggulan kompetitif sektor daerah dibanding pertumbuhan sektor nasional. Yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"LQ merupakan metode untuk membandingkan sumbangan nilai tambah sektor di suatu daerah terhadap sumbangan sektor yang sama pada tingkat provinsi/nasional. Location quotient digunakan untuk menentukan sektor basis/nonbasis. Pernyataan (1), (2), dan (3) tentang LQ yang tercantum pada soal adalah ....",pilihan:P,jawaban:3},
  {soal:"Perbandingan luas yang tertutup bangunan dengan luas tanah terbuka sesuai blok peruntukannya merupakan penjabaran survei .... bangunan.",pilihan:["Kondisi","Usia","Kepadatan","Proyeksi"],jawaban:2},
  {soal:"Teknik proyeksi paling sederhana berdasarkan kecenderungan adalah model ....",pilihan:["Konstan","Linier","Paralel","Semi"],jawaban:0},
  {soal:"Rencana perinci dari Rencana Tata Ruang Wilayah Nasional adalah ....",pilihan:["RTR Kawasan Strategis Provinsi","RDTR Kabupaten/Kota","RTR Kawasan Strategis Kabupaten/Kota","RTR Pulau/Kepulauan"],jawaban:3},
  {soal:"Dalam peta penggunaan lahan, warna kuning biasa digunakan untuk kawasan ....",pilihan:["RTH","Perumahan/hunian","Perdagangan","Kantor pemerintahan"],jawaban:1},
  {soal:"Pada rumus proyeksi penduduk model berganda, simbol Pt menunjukkan ....",pilihan:["Penduduk pada tahun proyeksi","Penduduk pada tahun dasar","Rata-rata pertambahan penduduk","Selisih tahun proyeksi dengan tahun dasar"],jawaban:0},
  {soal:"Data yang dikategorikan berdasarkan kriteria tertentu tanpa urutan disebut data ....",pilihan:["Interval","Rasio","Ordinal","Nominal"],jawaban:3},
  {soal:"Peninjauan kembali rencana tata ruang wilayah provinsi dilakukan sebanyak satu kali dalam .... tahun.",pilihan:["Dua","Tiga","Empat","Lima"],jawaban:3},
  {soal:"Faktor fisik untuk menunjukkan keadaan batuan, sesar, serta geseran batuan di bawah tanah disebut ....",pilihan:["Bentukan kawasan berkaitan kesulitan fisik","Topografi","Geologi","Lansekap"],jawaban:2},
  {soal:"Data yang dinyatakan dalam bentuk angka (numeric) adalah data ....",pilihan:["Kuantitatif","Kualitatif","Deskriptif","Spasial"],jawaban:0},
  {soal:"Peta asal-tujuan dari dan ke tempat kerja serta kawasan hunian menunjukkan faktor sosial ekonomi ....",pilihan:["Perubahan populasi","Pola pergerakan penduduk","Tenaga kerja","Ekuitas layanan"],jawaban:1},
  {soal:"Jenis data yang dikumpulkan dari waktu ke waktu disebut ....",pilihan:["Time series","Cross section","Sporadic","Periodic"],jawaban:0},
  {soal:"Pola perkembangan daerah yang direncanakan dapat diasumsikan sama dengan ....",pilihan:["Pola perkembangan daerah pembanding","Pola perumpamaan daerah pembagi","Pola peribaratan daerah pusat","Pola perhitungan daerah tepi"],jawaban:0},
  {soal:"Data merupakan suatu kenyataan apa adanya yang dapat disebut ....",pilihan:["True fact","False fact","Raw fact","Raw fake"],jawaban:2},
  {soal:"Pernyataan tentang jenis peta berdasarkan skala: (1) skala peta bergantung tujuan dan lingkup wilayah; (2) jenisnya meliputi skala besar/detail, menengah/semidetail, dan kecil/ikhtisar; (3) tidak semua skala dapat diterapkan pada peta topografi. Pernyataan yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"Kesenian merupakan contoh sistem kegiatan ....",pilihan:["Sosial","Rumah tangga","Interaksi sosial","Rekreasi"],jawaban:0},
  {soal:"Monumen Nasional merupakan ruang terbuka besar yang berada di pusat kota ....",pilihan:["Makassar","Palembang","Jakarta","Semarang"],jawaban:2},
  {soal:"Jenis peta yang datanya diperoleh melalui pengukuran langsung di lapangan: (1) peta topografi standar; (2) peta curah hujan; (3) peta situasi. Yang tepat adalah ....",pilihan:P,jawaban:1},
  {soal:"Model proses perencanaan sederhana adalah ....",pilihan:["Data – analisis – deskripsi","Data – analisis – sintesis","Informasi – analisis – kebijakan","Informasi – analisis – peta"],jawaban:1},
  {soal:"Dalam koordinat geodetik, simbol lintang, bujur, dan tinggi secara berurutan bermakna ....",pilihan:L,jawaban:0},
  {soal:"Komponen dasar SIG meliputi: (1) data dan SDM; (2) perangkat lunak dan perangkat keras; (3) artificial intelligence. Pernyataan yang tepat adalah ....",pilihan:P,jawaban:0},
  {soal:"Kebutuhan data spesifik berdasarkan aspek fisik yaitu ....",pilihan:["Kemiringan tanah","Jumlah penduduk","PBB","Jumlah rumah tangga"],jawaban:0},
  {soal:"Yang bukan merupakan aspek tujuan Sistem Informasi Perencanaan adalah ....",pilihan:["Agama dan politik","Kependudukan","Tata guna lahan","Infrastruktur"],jawaban:0},
  {soal:"Pernyataan tentang pengelompokan data dan regionalisasi: (1) pengelompokan berdasarkan kesamaan sifat/atribut; (2) regionalisasi memiliki pendekatan general/generic dan specific regional system; (3) klasifikasi dapat dilakukan dengan subdividing atau agglomerating. Yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"Menciptakan lingkungan tempat hidup manusia agar dapat beraktivitas dan bekerja dengan baik merupakan perumusan ....",pilihan:["Rencana","Implementasi","Fungsi","Tujuan"],jawaban:3},
  {soal:"Data yang dinyatakan dalam aspek fisik adalah ....",pilihan:["Lokasi tempat tinggal","Harga lahan","Kelompok etnis","Pendapatan"],jawaban:0},
  {soal:"Pernyataan korelasi peta menurut Laurini dan Thompson: (1) korelasi polygon-polygon dan polygon-point; (2) ada tiga jenis korelasi: polygon-polygon, polygon-line, polygon-point; (3) operasi polygon-polygon meliputi clip, erase, split, identity, union, intersect. Yang tepat adalah ....",pilihan:P,jawaban:2},
  {soal:"Data/informasi aspek ekonomi dari BPS adalah ....",pilihan:["PDRB","Laju pertumbuhan penduduk","Luas lahan perumahan","Degradasi kawasan permukiman"],jawaban:0},
  {soal:"Jangka waktu Rencana Tata Ruang Wilayah Nasional adalah .... tahun.",pilihan:["10","20","30","40"],jawaban:1},
  {soal:"Data yang diperoleh dalam bentuk jadi dan telah diolah pihak lain disebut data ....",pilihan:["Kuesioner","Sekunder","Primer","Tersier"],jawaban:1},
  {soal:"RTRW pada umumnya merupakan dokumen yang diperoleh dari ....",pilihan:["Kementerian PUPR","Kementerian Kehutanan","Kementerian Kelautan dan Perikanan","Kementerian Agraria dan Tata Ruang"],jawaban:3},
  {soal:"Data/informasi yang dapat diperoleh dari Direktorat Geologi adalah ....",pilihan:["Topografi dan kemiringan lereng","Kelembaban udara","Air tanah dan resapan","Jaringan jalan dan utilitas"],jawaban:2},
  {soal:"Klasifikasi data memudahkan perlakuan .... misalnya untuk analisis, interpretasi, atau penyusunan laporan.",pilihan:["Statistik","Spasial","Parsial","Skolastik"],jawaban:0},
  {soal:"Sistem jaringan yang menghubungkan kawasan dengan fungsi primer, sekunder, hingga perumahan dalam tata ruang kota adalah jaringan ....",pilihan:["Primer","Sekunder","Tersier","Campuran"],jawaban:1},
  {soal:"Data fisik dasar untuk penyusunan rencana kota/wilayah yaitu ....",pilihan:["Pola penggunaan lahan","Kondisi bangunan","Topografi dan kemiringan lahan","Ruang terbuka"],jawaban:2},
  {soal:"Penyiapan lahan, instalasi gedung, dan bangunan sipil merupakan penggunaan data aspek ekonomi dari segi kebutuhan ....",pilihan:["Pertambangan","Industri","Perdagangan","Konstruksi"],jawaban:3},
  {soal:"Kebutuhan data aspek sosial terkait perumahan dan lingkungan adalah ....",pilihan:["Usia pernikahan","Luas rumah rata-rata","Pengeluaran rata-rata per kapita","Laju pertumbuhan penduduk"],jawaban:1},
  /* Soal nomor 54 pada PDF (Metode LA) tidak dimasukkan karena PDF sendiri menandai jawabannya perlu verifikasi. */
  {soal:"Survei bangunan untuk mengetahui kawasan perumahan yang masih dihuni dan dipelihara dengan baik adalah survei .... bangunan.",pilihan:["Kondisi","Usia","Kepadatan","Proyeksi"],jawaban:0},
  {soal:"Rumus Pt = Po + aT merupakan rumus perhitungan .... penduduk.",pilihan:["Jumlah","Proyeksi","Kepadatan","Distribusi"],jawaban:1},
  {soal:"Rencana perinci dari RTRW provinsi adalah ....",pilihan:["RTR Kawasan Strategis Jawa Barat","RDTR Kota Semarang","RTR Kawasan Strategis Kabupaten Semarang","RTR Kepulauan Seribu"],jawaban:0},
  {soal:"Dalam peta penggunaan lahan, warna merah biasa digunakan untuk kawasan ....",pilihan:["RTH","Perumahan/hunian","Perdagangan","Kantor pemerintahan"],jawaban:2},
  {soal:"Pada rumus model berganda, simbol T menunjukkan ....",pilihan:["Penduduk pada tahun proyeksi","Penduduk pada tahun dasar","Rata-rata pertambahan penduduk","Selisih tahun proyeksi dengan tahun dasar"],jawaban:3},
  {soal:"Tingkatan data paling rendah menurut tingkat pengukurannya disebut data ....",pilihan:["Interval","Rasio","Ordinal","Nominal"],jawaban:3},
  {soal:"Drainase, energi, telekomunikasi, dan persampahan merupakan kebutuhan faktor fisik ekonomi bidang ....",pilihan:["Sumber daya mineral","Jaringan utilitas","Pertanian","Transportasi"],jawaban:1},
  {soal:"Proporsi ruang terbuka hijau publik pada wilayah kota paling sedikit .... persen dari luas wilayah kota.",pilihan:["30","25","20","15"],jawaban:2},
  {soal:"Skala 1:250.000 merupakan tingkat ketelitian Peta RTRW ....",pilihan:["Nasional","Provinsi","Kabupaten","Kota"],jawaban:1},
  {soal:"Faktor fisik untuk mengetahui koordinat lokasi, ketinggian, dan selang kontur disebut ....",pilihan:["Bentukan kawasan dengan kesulitan fisik","Topografi","Geomorfologi","Lansekap"],jawaban:1},
  {soal:"Data nonangka/non-numerik yang biasa disebut atribut adalah data ....",pilihan:["Kuantitatif","Kualitatif","Deskriptif","Spasial"],jawaban:1},
  {soal:"Peta asal-tujuan dari dan ke tempat aktivitas sehari-hari (pendidikan, kesehatan, olahraga, dan lain-lain) menunjukkan ....",pilihan:["Perubahan populasi","Pola pergerakan penduduk","Tenaga kerja","Ekuitas layanan"],jawaban:1},
  {soal:"Model dengan metode paling sederhana disebut model ....",pilihan:["Perbandingan","Perumpamaan","Peribaratan","Perhitungan"],jawaban:0},
  {soal:"Bahasa matematis dan simbol pengganti yang disepakati umum untuk menggambarkan objek, manusia, peristiwa, aktivitas, dan konsep disebut ....",pilihan:["Informasi","Rumus","Data","Poin"],jawaban:2},
  {soal:"Pada peta RBI, unsur kenampakan yang termasuk tema utilitas adalah: (1) bangunan perkantoran; (2) rel kereta api; (3) kabel transmisi. Yang tepat adalah ....",pilihan:P,jawaban:2},
  {soal:"Pendidikan merupakan contoh sistem kegiatan ....",pilihan:["Sosial","Rumah tangga","Interaksi sosial","Rekreasi"],jawaban:0},
  {soal:"Simpang Lima merupakan ruang terbuka besar di pusat kota ....",pilihan:["Makassar","Palembang","Jakarta","Semarang"],jawaban:3},
  {soal:"Jenis peta yang datanya diperoleh dengan mengolah data statistik: (1) peta penyebaran industri; (2) peta curah hujan; (3) peta situasi. Yang tepat adalah ....",pilihan:P,jawaban:0},
  {soal:"Jumlah tenaga kerja berdasarkan jenis pekerjaannya merupakan data/informasi aspek ....",pilihan:["Kependudukan","Ekonomi","Kegiatan/aktivitas","Kualitas ruang"],jawaban:2},
  {soal:"Koordinat geodetik dengan simbol φ, λ, dan H secara berurutan menunjukkan ....",pilihan:L,jawaban:0},
  {soal:"Fungsi dasar SIG pada akuisisi data dan proses awal meliputi: (1) pengukuran dan analisis daerah penyangga; (2) digitasi dan pembangunan topologi; (3) konversi format data dan pemberian atribut. Yang tepat adalah ....",pilihan:P,jawaban:2},
  {soal:"Kebutuhan data spesifik berdasarkan aspek ekonomi yaitu ....",pilihan:["Distribusi spasial sektor industri","Jumlah penduduk","PBB","Jumlah rumah tangga"],jawaban:0},
  {soal:"Data yang dinyatakan dalam bentuk angka disebut ....",pilihan:["Kuantitatif","Kualitatif","Deskriptif","Naratif"],jawaban:0},
  {soal:"Pernyataan tentang proses analisis dan korelasi peta: (1) analisis meliputi regionalisasi dan membandingkan dua data untuk melihat kaitan/korelasi; (2) pengelompokan berdasarkan kesamaan sifat/atribut; (3) teknik korelasi peta mencakup overlay/superposisi. Yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"Komponen utama sistem transportasi berdasarkan faktor manusia adalah ....",pilihan:["Sarana angkutan","Lokasi","Volume lalu lintas","Pejalan kaki"],jawaban:3},
  {soal:"Data/informasi terukur yang dibutuhkan dalam aspek fisik adalah ....",pilihan:["Biologi","Ekologi","Geologi","Klimatologi"],jawaban:2},
  {soal:"Pengertian data/informasi keruangan: (1) hanya dihasilkan ilmu tertentu dan tidak berhubungan dengan ruang muka bumi; (2) selalu terkait aspek lokasi; (3) dapat menjawab pertanyaan 'di mana'. Yang tepat adalah ....",pilihan:P,jawaban:2},
  {soal:"Penyajian skala peta umumnya dilampirkan dalam bentuk: (1) skala pecahan; (2) skala verbal; (3) skala garis. Yang tepat adalah ....",pilihan:P,jawaban:3},
  {soal:"Pengalihan arus lalu lintas saat traffic counting merupakan bagian ....",pilihan:["Waktu survei","Lokasi survei","Peraturan lalu lintas setempat","Faktor cuaca"],jawaban:2},
  {soal:"Jenis data yang dikumpulkan pada suatu periode tertentu disebut ....",pilihan:["Time series","Cross section","Sporadic","Periodic"],jawaban:1},
  {soal:"Sistem informasi merupakan metode untuk mengorganisasikan ....",pilihan:["Data","Unsur","Faktor","Poin"],jawaban:0},
  {soal:"Suatu cara untuk mencapai standar yang telah ditentukan merupakan bagian dari proses ....",pilihan:["Rencana","Implementasi","Fungsi","Tujuan"],jawaban:1}
  // ← tambahkan soal baru di sini (jangan lupa koma setelah blok sebelumnya)
];
/* ================= AKHIR BAGIAN SOAL ================= */

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let current = 0;
let answers = new Array(questions.length).fill(null); // jawaban pengguna
const $ = id => document.getElementById(id);

document.title = JUDUL_KUIS;
$("judul").textContent = JUDUL_KUIS;

function show(page){
  ["page1","page2","page3"].forEach(p => $(p).classList.toggle("active", p === page));
  window.scrollTo(0,0);
}

/* Sidebar nomor soal (dipakai di halaman 1 dan 3) */
function buildNav(containerId, mode){
  const c = $(containerId);
  c.innerHTML = "";
  questions.forEach((q,i) => {
    const b = document.createElement("button");
    b.className = "num";
    b.textContent = i + 1;
    if (mode === "quiz" && answers[i] !== null) b.classList.add("answered");
    if (mode === "review") b.classList.add(answers[i] === q.jawaban ? "ok" : "bad");
    if (i === current) b.classList.add("current");
    b.onclick = () => { current = i; mode === "quiz" ? renderQuiz() : renderReview(); };
    c.appendChild(b);
  });
}

/* Halaman 1 */
function renderQuiz(){
  const q = questions[current];
  $("qNo").textContent = `Soal ${current+1} dari ${questions.length}`;
  $("qText").textContent = q.soal;
  const box = $("opts"); box.innerHTML = "";
  q.pilihan.forEach((p,i) => {
    const l = document.createElement("label"); l.className = "opt";
    const r = document.createElement("input");
    r.type = "radio"; r.name = "jawab"; r.checked = answers[current] === i;
    r.onchange = () => { answers[current] = i; buildNav("nav1","quiz"); };
    l.append(r, document.createTextNode(`${LETTERS[i]}. ${p}`));
    box.appendChild(l);
  });
  $("prev").disabled = current === 0;
  const last = current === questions.length - 1;
  $("next").textContent = last ? "Selesai" : "Selanjutnya";
  buildNav("nav1","quiz");
}

$("prev").onclick = () => { if (current > 0){ current--; renderQuiz(); } };
$("next").onclick = () => {
  if (current < questions.length - 1){ current++; renderQuiz(); return; }
  const kosong = answers.filter(a => a === null).length;
  if (kosong > 0 && !window.__confirmed){
    // konfirmasi di dalam halaman (dialog bawaan browser tidak tersedia)
    $("next").textContent = `${kosong} soal kosong, klik lagi untuk selesai`;
    window.__confirmed = true;
    return;
  }
  window.__confirmed = false;
  finish();
};

/* Halaman 2 */
function finish(){
  const benar = questions.filter((q,i) => answers[i] === q.jawaban).length;
  $("score").textContent = `${benar} / ${questions.length}`;
  const kosong = answers.filter(a => a === null).length;
  $("detail").textContent = `Salah: ${questions.length - benar - kosong} · Tidak dijawab: ${kosong}`;
  show("page2");
}
$("toReview").onclick = () => { current = 0; renderReview(); show("page3"); };
function ulangiKuis(){ answers.fill(null); current = 0; navHidden = NOMOR_AWAL_TERSEMBUNYI; applyNavVisibility(); renderQuiz(); show("page1"); }
$("retry").onclick = ulangiKuis;
$("retry2").onclick = ulangiKuis; // tombol ulangi di halaman pembahasan

/* Halaman 3: hijau = jawaban benar, merah = jawaban pengguna yang salah */
function renderReview(){
  const q = questions[current], u = answers[current];
  $("rNo").textContent = `Soal ${current+1} dari ${questions.length}`;
  $("rText").textContent = q.soal;
  const box = $("rOpts"); box.innerHTML = "";
  q.pilihan.forEach((p,i) => {
    const l = document.createElement("label"); l.className = "opt review";
    const r = document.createElement("input");
    r.type = "radio"; r.disabled = true; r.checked = (i === q.jawaban || i === u);
    let tag = "";
    if (i === q.jawaban){ l.classList.add("ok"); tag = "Jawaban benar"; }
    else if (i === u){ l.classList.add("bad"); tag = "Jawabanmu"; }
    l.append(r, document.createTextNode(`${LETTERS[i]}. ${p}`));
    if (tag){ const s = document.createElement("span"); s.className = "tag"; s.textContent = tag; l.appendChild(s); }
    box.appendChild(l);
  });
  $("rInfo").textContent = u === null ? "Kamu tidak menjawab soal ini."
    : u === q.jawaban ? "Jawabanmu benar." : `Jawabanmu salah. Jawaban benar: ${LETTERS[q.jawaban]}.`;
  $("rPrev").disabled = current === 0;
  $("rNext").disabled = current === questions.length - 1;
  buildNav("nav3","review");
}
$("rPrev").onclick = () => { if (current > 0){ current--; renderReview(); } };
$("rNext").onclick = () => { if (current < questions.length - 1){ current++; renderReview(); } };
$("toResult").onclick = () => show("page2");

renderQuiz();

/* Tombol sembunyikan / tampilkan nomor soal (berlaku di halaman 1 dan 3).
   Ubah NOMOR_AWAL_TERSEMBUNYI menjadi false jika nomor ingin langsung terlihat. */
const NOMOR_AWAL_TERSEMBUNYI = true; // true = nomor tersembunyi saat awal masuk halaman 1 dan setiap mengulangi kuis
let navHidden = NOMOR_AWAL_TERSEMBUNYI;
function applyNavVisibility(){
  ["nav1","nav3"].forEach(id => $(id).classList.toggle("hidden", navHidden));
  document.querySelectorAll(".toggle-nav").forEach(b => b.textContent = navHidden ? "Tampilkan" : "Sembunyikan");
}
document.querySelectorAll(".toggle-nav").forEach(b => b.onclick = () => { navHidden = !navHidden; applyNavVisibility(); });
applyNavVisibility();
