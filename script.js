/* =========================================================
   A. DATA  (ubah isi website cukup di bagian ini)
   Format teks dua bahasa: ['Indonesia', 'English']
   ========================================================= */

// Foto yang berganti di bawah header: [nama file di folder assets, [lokasi ID, lokasi EN]]
const SLIDES = [
  ['slide-1.jpg', ['Bendung Rentang', 'Rentang Weir']],
  ['slide-2.jpg', ['Bendungan Jatigede', 'Jatigede Dam']],
  ['slide-3.jpg', ['Bendungan Setupatok', 'Setupatok Dam']],
  ['slide-4.jpg', ['Bendungan Malayahayu', 'Malayahayu Dam']],
  ['slide-5.jpg', ['Bendungan Darma', 'Darma Dam']]
];

// Kartu informasi: [ikon, angka, judul, keterangan]
const STATS = [
  ['river', ['1', '1'], ['Wilayah Sungai', 'River Basin'], ['Cimanuk - Cisanggarung', 'Cimanuk - Cisanggarung']],
  ['field', ['10', '10'], ['Daerah Irigasi', 'Irrigation Areas'], ['Kewenangan pusat', 'Central authority']],
  ['drop', ['25', '25'], ['Daerah Aliran Sungai', 'Watersheds'], ['Di wilayah kerja', 'In the work area']],
  ['area', ['7.775,83 km²', '7,775.83 km²'], ['Luas Wilayah Sungai', 'River Basin Area'], ['Total wilayah kerja', 'Total work area']],
  ['field', ['602,73 km²', '602.73 km²'], ['Luas Daerah Irigasi', 'Irrigation Area Size'], ['Total areal layanan', 'Total service area']],
  ['dam', ['663+', '663+'], ['Infrastruktur SDA', 'Water Infrastructure'], ['Bendungan, embung, situ, dll', 'Dams, reservoirs, lakes, etc.']]
];

// Video YouTube: id = kode video, by = pengunggah, w = waktu, t = judul, d = deskripsi
const VIDEOS = [
  { id: 'MALlWjXZ0pU', by: 'Tim Kompu Cimancis', w: ['1 bulan yang lalu', '1 month ago'],
    t: ['Dukung Swasembada Pangan, Kementerian PU Perkuat Layanan Irigasi Pertanian', 'Supporting Food Self-Sufficiency: Ministry of PU Strengthens Agricultural Irrigation Services'],
    d: ['Swasembada pangan menjadi salah satu langkah menuju kemandirian bangsa. Dalam dua tahun pemerintahan Prabowo Subianto–Gibran Rakabuming Raka, berbagai upaya dilakukan untuk memperkuat ketahanan pangan nasional, termasuk melalui dukungan infrastruktur sumber daya air. Kementerian Pekerjaan Umum melalui Direktorat Jenderal Sumber Daya Air terus mendukung upaya tersebut melalui pembangunan dan rehabilitasi jaringan irigasi, optimalisasi pemanfaatan sumber daya air, serta pompanisasi untuk memperluas layanan pengairan ke lahan pertanian. Ketersediaan air yang memadai diharapkan dapat meningkatkan produktivitas pertanian, mendukung peningkatan indeks pertanaman, dan menjaga keberlanjutan produksi pangan. Dari jaringan irigasi hingga penguatan layanan air untuk lahan pertanian, Kementerian PU terus berupaya menghadirkan infrastruktur yang mendukung produktivitas petani dan mewujudkan swasembada pangan demi ketahanan pangan Indonesia.',
        'Food self-sufficiency is a step toward national independence. During the first two years of the Prabowo Subianto–Gibran Rakabuming Raka administration, various efforts have been made to strengthen national food security, including through water resources infrastructure support. The Ministry of Public Works, through the Directorate General of Water Resources, continues to support these efforts by building and rehabilitating irrigation networks, optimizing the use of water resources, and providing pumping systems to extend irrigation services to farmland. Adequate water availability is expected to raise agricultural productivity, support a higher cropping index, and sustain food production. From irrigation networks to stronger water services for farmland, the Ministry of PU keeps working to deliver infrastructure that supports farmers\' productivity and realizes food self-sufficiency for Indonesia\'s food security.'] },
  { id: 'QbGwU0b__bY', by: 'Admin SISDA', w: ['7 bulan lalu', '7 months ago'],
    t: ['Siaga Gerak Cepat Antisipasi Bencana, Strategi Pengendalian Banjir dan Kekeringan', 'SIGAB: Rapid Response Readiness for Disaster Anticipation, a Flood and Drought Control Strategy'],
    d: ['SIGAB hadir sebagai wujud Siaga Gerak Cepat Antisipasi Bencana dalam menghadapi potensi banjir dan kekeringan di wilayah Cimanuk Cisanggarung.\n\nMelalui pemantauan intensif, kesiapsiagaan personel, dukungan alat berat, hingga respons cepat di lapangan, SIGAB menjadi garda terdepan dalam menjaga keselamatan masyarakat serta keberlanjutan sumber daya air.\n\nLangkah cepat hari ini adalah perlindungan bagi hari esok.\nBersama, kita perkuat mitigasi bencana untuk wilayah yang lebih aman, tangguh, dan berkelanjutan.',
        'SIGAB stands for Siaga Gerak Cepat Antisipasi Bencana (Rapid Response Readiness for Disaster Anticipation), created to face potential floods and droughts in the Cimanuk Cisanggarung region.\n\nThrough intensive monitoring, personnel readiness, heavy equipment support, and quick field response, SIGAB is the front line in protecting public safety and sustaining water resources.\n\nA quick step today is protection for tomorrow.\nTogether, let us strengthen disaster mitigation for a safer, more resilient, and more sustainable region.'] },
  { id: 'hgVVmABXiYs', by: 'Admin SISDA', w: ['7 bulan lalu', '7 months ago'],
    t: ['Sobat Cimancis tau gak sih perbedaan Gratifikasi, Suap, Hadiah & Pemerasan?', 'Cimancis Friends, do you know the difference between Gratuity, Bribery, Gifts & Extortion?'],
    d: ['Hai Sobat Cimancis Memahami perbedaan gratifikasi, suap, hadiah, dan pemerasan itu penting agar kita tidak salah langkah dalam kehidupan sehari-hari. Gratifikasi adalah pemberian dalam arti luas—bisa berupa uang, barang, atau fasilitas—yang diterima oleh pejabat atau pegawai, dan bisa menjadi masalah hukum jika berhubungan dengan jabatan serta tidak dilaporkan. Suap adalah pemberian yang jelas-jelas bertujuan memengaruhi keputusan atau tindakan seseorang, sehingga termasuk tindak pidana korupsi. Sementara hadiah umumnya bersifat wajar, diberikan tanpa maksud tertentu dan tidak terkait kepentingan jabatan. Berbeda lagi dengan pemerasan, yaitu tindakan memaksa seseorang memberikan sesuatu dengan ancaman atau tekanan. Yuk, lebih bijak memahami batasannya agar tetap aman dan berintegritas dalam setiap tindakan!',
        'Hi Cimancis Friends! Understanding the difference between gratuity, bribery, gifts, and extortion is important so we do not take a wrong step in daily life. A gratuity is a gift in the broad sense, such as money, goods, or facilities, received by an official or employee, and it can become a legal issue if it relates to their position and is not reported. Bribery is a gift clearly intended to influence someone\'s decision or action, so it is a criminal act of corruption. A gift, on the other hand, is generally reasonable, given without particular intent and unrelated to official interests. Extortion is different again: forcing someone to give something through threats or pressure. Let us be wiser about these boundaries so we stay safe and act with integrity!'] },
  { id: 'n3M1y_t9kPA', by: 'Admin SISDA', w: ['7 bulan lalu', '7 months ago'],
    t: ['Geo Cimancis, Menjawab Tantangan dan Dinamika Pengelolaan Sumber Daya Air', 'Geo Cimancis: Answering the Challenges and Dynamics of Water Resources Management'],
    d: ['BBWS Cimanuk–Cisanggarung menghadirkan GeoCimancis, sebuah aplikasi geospasial yang dikembangkan untuk mempermudah akses informasi sumber daya air dan infrastruktur pengairan di wilayah kerja kami.\nDalam video ini, Anda akan mendengar testimoni pengguna yang telah merasakan manfaat GeoCimancis, mulai dari kemudahan memperoleh data hingga peningkatan efektivitas dalam pengelolaan sumber daya air.\n\nManfaat Aplikasi GeoCimancis:\n- Akses informasi jaringan infrastruktur sumber daya air secara cepat\n- Mendukung transparansi dan akurasi data\n- Membantu pengambilan keputusan yang lebih tepat\n- Memudahkan kolaborasi antara pemerintah, stakeholder, dan masyarakat\n\nDengan adanya GeoCimancis, BBWS Cimanuk–Cisanggarung berkomitmen untuk terus berinovasi, menghadirkan layanan berbasis teknologi demi mendukung ketahanan air dan swasembada pangan nasional.',
        'BBWS Cimanuk–Cisanggarung presents GeoCimancis, a geospatial application developed to make water resources and irrigation infrastructure information in our work area easier to access.\nIn this video, you will hear testimonials from users who have benefited from GeoCimancis, from easier data access to more effective water resources management.\n\nBenefits of the GeoCimancis application:\n- Quick access to water resources infrastructure network information\n- Supports data transparency and accuracy\n- Helps make better-informed decisions\n- Eases collaboration between government, stakeholders, and the public\n\nWith GeoCimancis, BBWS Cimanuk–Cisanggarung is committed to continued innovation, delivering technology-based services to support water security and national food self-sufficiency.'] }
];

// Jejaring: [nama, alamat web, keterangan ID, keterangan EN]
const NET = [
  ['BMKG', 'https://www.bmkg.go.id/', 'Informasi cuaca, iklim, dan gempa bumi.', 'Weather, climate, and earthquake information.'],
  ['BAPPENAS', 'https://www.bappenas.go.id/', 'Kementerian PPN / Badan Perencanaan Pembangunan Nasional.', 'Ministry of National Development Planning.'],
  ['DSDAN', 'https://www.dsdan.go.id/', 'Dewan Sumber Daya Air Nasional.', 'National Water Resources Council.'],
  ['SIH3 Cimancis', 'https://sih3.wscimancis.id/', 'Sistem informasi hidrologi wilayah sungai Cimanuk-Cisanggarung.', 'Hydrology information system for the Cimanuk-Cisanggarung river basin.'],
  ['SIHKA', 'https://sihka.sda.pu.go.id/', 'Sistem informasi sumber daya air Kementerian PU.', 'Water resources information system of the Ministry of PU.'],
  ['TKPSDA 2025', 'https://tkpsda2025.sistemsda.com/', 'Tim Koordinasi Pengelolaan Sumber Daya Air.', 'Water Resources Management Coordination Team.'],
  ['HATHI', 'https://hathi.id/', 'Himpunan Ahli Teknik Hidraulik Indonesia.', 'Indonesian Association of Hydraulic Engineers.'],
  ['BNPB', 'https://www.bnpb.go.id/', 'Badan Nasional Penanggulangan Bencana.', 'National Disaster Management Agency.'],
  ['KNI-BB INACOLD', 'https://knibbinacold.com/', 'Komite Nasional Indonesia untuk Bendungan Besar.', 'Indonesian National Committee on Large Dams.'],
  ['WRDC', 'https://pdsda.sda.pu.go.id/', 'Pusat data sumber daya air.', 'Water resources data center.']
];

const MISI = [
  ['Mengkonservasi sumber daya air secara berkelanjutan', 'Conserving water resources sustainably'],
  ['Mendayagunakan sumber daya air secara adil serta memenuhi persyaratan kualitas dan kuantitas', 'Utilizing water resources fairly while meeting quality and quantity requirements'],
  ['Mengendalikan daya rusak air', 'Controlling water-related damage'],
  ['Memberdayakan dan meningkatkan peran masyarakat dan pemerintah', 'Empowering and increasing the role of the public and government'],
  ['Meningkatkan keterbukaan data dan informasi pengelolaan sumber daya air', 'Improving openness of water resources management data and information']
];

const FUNC = [
  ['Penyusunan pola pengelolaan sumber daya air dan rencana pengelolaan sumber daya air pada wilayah sungai;', 'Preparing the water resources management pattern and plan for the river basin;'],
  ['Penyusunan program pengelolaan sumber daya air dan rencana kegiatan pengelolaan sumber daya air pada wilayah sungai;', 'Preparing water resources management programs and activity plans for the river basin;'],
  ['Pemantauan dan evaluasi penyelenggaraan/penerapan pola pengelolaan sumber daya air dan rencana pengelolaan sumber daya air;', 'Monitoring and evaluating the implementation of the water resources management pattern and plan;'],
  ['Penyusunan studi kelayakan dan perencanaan teknis/desain/pengembangan sumber daya air;', 'Preparing feasibility studies and technical planning, design, and development of water resources;'],
  ['Pelaksanaan pengadaan barang dan jasa serta penetapan pemenang selaku Unit Layanan Pengadaan (ULP);', 'Carrying out procurement of goods and services and determining winners as the Procurement Service Unit (ULP);'],
  ['Penyelenggaraan sistem manajemen mutu dan sistem manajemen keselamatan dan kesehatan kerja (SMK3);', 'Operating the quality management system and the occupational safety and health management system (SMK3);'],
  ['Pengelolaan sumber daya air yang meliputi konservasi sumber daya air, pendayagunaan sumber daya air, dan pengendalian daya rusak air pada wilayah sungai;', 'Managing water resources, covering conservation, utilization, and control of water-related damage in the river basin;'],
  ['Pengelolaan drainase utama perkotaan;', 'Managing main urban drainage;'],
  ['Pengelolaan sistem hidrologi;', 'Managing the hydrology system;'],
  ['Pengelolaan sistem informasi sumber daya air;', 'Managing the water resources information system;'],
  ['Pelaksanaan operasi dan pemeliharaan sumber daya air pada wilayah sungai;', 'Carrying out operation and maintenance of water resources in the river basin;'],
  ['Pelaksanaan bimbingan teknis pengelolaan sumber daya air yang menjadi kewenangan provinsi dan kabupaten/kota;', 'Providing technical guidance on water resources management under provincial and regency/city authority;'],
  ['Penyusunan dan penyampaian rekomendasi teknis dalam pemberian izin penggunaan sumber daya air dan izin pengusahaan sumber daya air pada wilayah sungai;', 'Preparing and submitting technical recommendations for water use permits and water business permits in the river basin;'],
  ['Fasilitasi kegiatan Tim Koordinasi Pengelolaan Sumber Daya Air;', 'Facilitating the activities of the Water Resources Management Coordination Team;'],
  ['Pemberdayaan masyarakat dalam pengelolaan sumber daya air;', 'Empowering the public in water resources management;'],
  ['Pelaksanaan penyusunan laporan akuntansi keuangan dan akuntansi barang milik negara selaku Unit Akuntansi Wilayah;', 'Preparing financial and state property accounting reports as the Regional Accounting Unit;'],
  ['Pelaksanaan pemungutan, penerimaan dan penggunaan biaya jasa pengelolaan sumber daya air (BJPSDA) sesuai dengan ketentuan peraturan perundang-undangan;', 'Collecting, receiving, and using water resources management service fees (BJPSDA) in accordance with laws and regulations;'],
  ['Pelaksanaan urusan tata usaha dan rumah tangga balai serta komunikasi publik;', 'Handling administration, household affairs of the Balai, and public communication;'],
  ['Penyusunan perjanjian kinerja dan laporan kinerja Balai; dan', 'Preparing the performance agreement and performance report of the Balai; and'],
  ['Menyelenggarakan pemantauan dan pengawasan penggunaan sumber daya air dan penyidikan tindak pidana bidang sumber daya air.', 'Conducting monitoring and supervision of water resources use and investigating criminal offenses in the water resources sector.']
];


/* =========================================================
   B. ALAT BANTU
   ========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const H = document.documentElement;
const BAHASA = ['id', 'en'];
let L = 0;                       // 0 = Indonesia, 1 = English

function simpan(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function ambil(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

/* =========================================================
   C. GANTI BAHASA
   ========================================================= */
function setLang(n) {
  L = n;
  H.lang = BAHASA[n];
  // semua elemen yang punya data-id / data-en diganti isinya
  $$('[data-id]').forEach(e => e.textContent = e.dataset[BAHASA[n]]);
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.l === n));
  $('#sq').placeholder = ['Cari kata atau kalimat…', 'Search words or sentences…'][n];
  simpan('lang', n);
  renderAll();
}
$$('.lang button').forEach(b => b.onclick = () => setLang(+b.dataset.l));

/* =========================================================
   D. MENAMPILKAN DATA (kartu, misi, fungsi, dll)
   ========================================================= */
function kartu(daftar) {
  return daftar.map(([ikon, nilai, judul, ket]) =>
    `<div class="stat reveal"><span class="ic"><svg class="i"><use href="#${ikon}"/></svg></span>
     <div><b>${nilai[L]}</b><em>${judul[L]}</em><small>${ket[L]}</small></div></div>`).join('');
}

function renderAll() {
  $('#stats').innerHTML = kartu(STATS);
  $('#stats2').innerHTML = kartu([STATS[0], STATS[2], STATS[3]]);
  $('#misi').innerHTML = MISI.map(m => `<li>${m[L]}</li>`).join('');
  $('#fg').innerHTML = FUNC.map((f, i) => `<div><b>${i + 1}.</b> ${f[L]}</div>`).join('');
  $$('.cap span').forEach((e, i) => e.textContent = SLIDES[i][1][L]);
  $('#vl').innerHTML = VIDEOS.map((v, i) =>
    `<button class="vi${i === vi ? ' on' : ''}" data-i="${i}">
       <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="">
       <span><b>${v.t[L]}</b><small>${v.by} · ${v.w[L]}</small></span></button>`).join('');
  tampilVideo(vi);
  renderNet();
  updateBuka();
  cariHalaman();
  labelZoom();
  pantau();
}

/* =========================================================
   E. FOTO BERGANTIAN (otomatis tiap 5 detik, tanpa tombol)
   ========================================================= */
let slideI = 0, slideTimer;
$('#slider').innerHTML = SLIDES.map(([file], i) =>
  `<div class="sl${i ? '' : ' on'}" style="--img:url('assets/${file}')"><img src="assets/${file}" alt="" onerror="this.remove()">
   <p class="cap"><svg class="i"><use href="#pin"/></svg><span></span></p></div>`).join('') +
  '<span class="zb"><svg class="i"><use href="#zoom"/></svg></span>';
const slides = $$('.sl');

function gantiFoto() {
  slides[slideI].classList.remove('on');
  slideI = (slideI + 1) % slides.length;
  slides[slideI].classList.add('on');
}
function jalankanFoto() {
  clearInterval(slideTimer);
  if (!H.classList.contains('na')) slideTimer = setInterval(gantiFoto, 5000);
}

/* =========================================================
   F. VIDEO (klik gambar = putar)
   ========================================================= */
let vi = 0;
function tampilVideo(i) {
  vi = i;
  const v = VIDEOS[i];
  $('#player').innerHTML =
    `<img src="https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg" alt="" onerror="this.src='https://i.ytimg.com/vi/${v.id}/hqdefault.jpg'">
     <button class="pbtn" aria-label="Play"><span><svg class="i"><use href="#play"/></svg></span></button>`;
  $('#player .pbtn').onclick = () => {
    if (location.protocol === 'file:') {      // YouTube tidak bisa tertanam jika file dibuka langsung
      alert(['Video akan dibuka di YouTube. Agar bisa diputar di sini, buka website lewat Live Server atau hosting.',
             'The video will open on YouTube. To play it here, open the website via Live Server or hosting.'][L]);
      window.open('https://youtu.be/' + v.id, '_blank');
      return;
    }
    $('#player').innerHTML = `<iframe src="https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0" title="${v.t[L]}"
      allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen></iframe>`;
  };
  $('#vt').textContent = v.t[L];
  $('#vb').textContent = v.by;
  $('#vw').textContent = v.w[L];
  $('#vd').textContent = v.d[L];
  $('#vd').classList.add('clamp');                 // deskripsi dipotong dulu
  labelMore();
  $('#vy').href = 'https://youtu.be/' + v.id;
  $$('.vi').forEach((e, j) => e.classList.toggle('on', j === i));
}
function labelMore() {
  const terbuka = !$('#vd').classList.contains('clamp');
  $('#vmore').textContent = terbuka ? ['Sembunyikan', 'Show less'][L] : ['Lihat selengkapnya', 'Show more'][L];
}
$('#vmore').onclick = () => { $('#vd').classList.toggle('clamp'); labelMore(); };
$('#vl').onclick = e => { const b = e.target.closest('.vi'); if (b) tampilVideo(+b.dataset.i); };

/* =========================================================
   G. JEJARING (kartu menu: klik langsung menuju situsnya)
   ========================================================= */
// Logo: file otomatis dicari di assets/jejaring/ dengan nama = nama instansi huruf kecil.
// Contoh: BMKG -> assets/jejaring/bmkg.png , SIH3 Cimancis -> assets/jejaring/sih3-cimancis.png
// Jika file tidak ada, yang tampil kotak warna berisi 2 huruf.
function slugNet(n) { return n[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function logoNet(n) {
  return '<img src="assets/jejaring/' + slugNet(n) + '.png" alt="" onerror="this.remove()">' + n[0].slice(0, 2);
}

/* ---- Carousel jejaring: berputar tanpa ujung ----
   Kartu ditulis 3 kali (salinan - asli - salinan). Posisi selalu dijaga di
   kelompok tengah, jadi setelah kartu terakhir langsung muncul kartu pertama
   di sebelahnya (tanpa meluncur balik). */
var netT = null;          // timer pemeriksa posisi
var netHover = false;     // true bila kursor ada di atas kartu
var netSampai = 0;        // waktu sampai kapan gerak otomatis ditunda
var netSiap = false;      // true bila posisi awal sudah diatur

function renderNet() {
  const panah = (d) => `<svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const kartu = (n, klon) =>
    `<a class="nc" href="${n[1]}" target="_blank" rel="noopener" ${klon ? 'aria-hidden="true" tabindex="-1"' : ''}>
       <span class="nl">${logoNet(n)}</span>
       <span class="nt"><b>${n[0]}</b><small>${n[2 + L]}</small></span>
       <svg class="i go"><use href="#out"/></svg>
     </a>`;
  const kelompok = (klon) => NET.map((n) => kartu(n, klon)).join('');

  $('#net').innerHTML =
    '<div class="net-track" id="netTrack">' + kelompok(true) + kelompok(false) + kelompok(true) + '</div>' +
    `<div class="net-ctl">
       <button type="button" id="netPrev" aria-label="${L ? 'Previous' : 'Sebelumnya'}">${panah('M15 6l-6 6 6 6')}</button>
       <button type="button" id="netNext" aria-label="${L ? 'Next' : 'Berikutnya'}">${panah('M9 6l6 6-6 6')}</button>
     </div>`;

  const track = $('#netTrack');
  $('#netPrev').onclick = () => { tundaNet(); geserNet(-1); };
  $('#netNext').onclick = () => { tundaNet(); geserNet(1); };
  track.addEventListener('scroll', () => { clearTimeout(netT); netT = setTimeout(netNormal, 120); }, { passive: true });
  ['touchstart', 'wheel'].forEach((e) => track.addEventListener(e, tundaNet, { passive: true }));   // digeser jari / mouse
  track.addEventListener('mouseenter', () => { netHover = true; });
  track.addEventListener('mouseleave', () => { netHover = false; });
  netSiap = false;
  netPosisiAwal();
}

// jarak antar kartu (lebar kartu + celah)
function langkahNet() {
  const k = $$('#netTrack .nc');
  return k[1].getBoundingClientRect().left - k[0].getBoundingClientRect().left;
}
// geser satu kartu: arah 1 = kanan, -1 = kiri
function geserNet(arah) {
  $('#netTrack').scrollBy({ left: arah * langkahNet(), behavior: 'smooth' });
}
// tunda gerak otomatis 6 detik setelah pengguna menyentuh / menekan
function tundaNet() { netSampai = Date.now() + 6000; }

// letakkan posisi di kelompok tengah (hanya bisa bila bagian ini sedang tampil)
function netPosisiAwal() {
  const track = $('#netTrack');
  if (!track || !track.clientWidth) { netSiap = false; return; }
  track.style.scrollBehavior = 'auto';
  track.scrollLeft = NET.length * langkahNet();
  netSiap = true;
}
// bila sudah masuk kelompok salinan, lompat diam-diam ke kartu yang sama di kelompok tengah
function netNormal() {
  const track = $('#netTrack');
  if (!track || !track.clientWidth) return;
  const langkah = langkahNet(), kelompok = NET.length * langkah;
  let x = track.scrollLeft;
  if (x < kelompok - langkah / 2) x += kelompok;
  else if (x >= 2 * kelompok - langkah / 2) x -= kelompok;
  else return;
  track.style.scrollSnapType = 'none';
  track.style.scrollBehavior = 'auto';
  track.scrollLeft = x;
  requestAnimationFrame(() => { track.style.scrollSnapType = ''; });
}

// gerak otomatis tiap 3,5 detik
setInterval(() => {
  const track = $('#netTrack');
  if (!track || !track.clientWidth) return;                      // bagian sedang tidak tampil
  if (!netSiap) netPosisiAwal();
  if (netHover || document.hidden || Date.now() < netSampai) return;
  if (document.documentElement.classList.contains('na')) return; // animasi dimatikan lewat menu aksesibilitas
  geserNet(1);
}, 3500);
addEventListener('resize', () => { netSiap = false; netPosisiAwal(); });
addEventListener('hashchange', () => setTimeout(() => { if (!netSiap) netPosisiAwal(); }, 100));

/* =========================================================
   H. PINDAH HALAMAN (menu = halaman terpisah lewat #hash)
   ========================================================= */
const HALAMAN = ['beranda', 'struktur', 'visi', 'peta'];
function route() {
  let h = location.hash.slice(1);
  if (h === 'isi') return;                          // tombol "lewati ke konten"
  if (!HALAMAN.includes(h)) h = 'beranda';
  $$('.page').forEach(p => p.classList.toggle('on', p.id === 'p-' + h));
  $$('#drawer a').forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + h));
  document.body.classList.remove('menu');
  scrollTo(0, 0);
}
addEventListener('hashchange', route);

/* Menu samping */
$('#btnMenu').onclick = () => document.body.classList.add('menu');
$('#btnTutup').onclick = $('#scrim').onclick = () => document.body.classList.remove('menu');

/* =========================================================
   I. EFEK MUNCUL SAAT DI-SCROLL + TOMBOL KE ATAS
   ========================================================= */
const pengamat = new IntersectionObserver(daftar => {
  daftar.forEach(d => { if (d.isIntersecting) { d.target.classList.add('show'); pengamat.unobserve(d.target); } });
}, { threshold: 0.12 });
function pantau() { $$('.reveal:not(.show)').forEach(e => pengamat.observe(e)); }

addEventListener('scroll', () => { $('#toTop').hidden = scrollY < 500; });
$('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* =========================================================
   J. JAM BUKA (Senin–Jumat 08.00–16.00 WIB)
   Ubah angka di bawah jika jam layanan berbeda.
   ========================================================= */
function updateBuka() {
  const JAM_BUKA = 8 * 60, JAM_TUTUP = 16 * 60;      // dalam menit
  const wib = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
  const hari = wib.getDay();                         // 0 = Minggu, 6 = Sabtu
  const menit = wib.getHours() * 60 + wib.getMinutes();
  const buka = hari >= 1 && hari <= 5 && menit >= JAM_BUKA && menit < JAM_TUTUP;
  const b = $('#badge');
  b.textContent = buka ? ['Buka sekarang', 'Open now'][L] : ['Tutup sekarang', 'Closed now'][L];
  b.className = 'badge ' + (buka ? 'ok' : 'no');
}

/* =========================================================
   K. AKSESIBILITAS
   ========================================================= */
const ap = $('#ap'), tombolA = $('#btnA11y');
let ukuran = 100;                                    // persen: 10 sampai 200, per 10

function ikonNa() {
  const aktif = H.classList.contains('na');
  $('[data-m="na"] use').setAttribute('href', aktif ? '#play' : '#pause');
}

function setUkuran() {
  H.style.fontSize = ukuran + '%';
  $('#fv').textContent = ukuran + '%';
  simpan('ukuran', ukuran);
}
function tutupPanel() { ap.classList.remove('on'); tombolA.setAttribute('aria-expanded', false); }

tombolA.onclick = e => {
  e.stopPropagation();
  const buka = ap.classList.toggle('on');
  tombolA.setAttribute('aria-expanded', buka);
};
document.addEventListener('click', e => { if (ap.classList.contains('on') && !ap.contains(e.target)) tutupPanel(); });

$('#fu').onclick = () => { ukuran = Math.min(200, ukuran + 10); setUkuran(); };
$('#fd').onclick = () => { ukuran = Math.max(10, ukuran - 10); setUkuran(); };

$$('[data-m]').forEach(b => b.onclick = () => {
  const aktif = H.classList.toggle(b.dataset.m);
  b.setAttribute('aria-pressed', aktif);
  simpan('mode-' + b.dataset.m, aktif ? 1 : 0);
  if (b.dataset.m === 'na') { ikonNa(); jalankanFoto(); }
});
$('#ar').onclick = () => {
  ukuran = 100; setUkuran();
  ['night', 'gs', 'ul', 'rf', 'ws', 'na'].forEach(c => { H.classList.remove(c); simpan('mode-' + c, 0); });
  $$('[data-m]').forEach(b => b.setAttribute('aria-pressed', false));
  ikonNa(); jalankanFoto();
};

/* =========================================================
   L. PENCARIAN (mencari kata/kalimat di SEMUA isi website)
   ========================================================= */
const NAMA_HAL = {
  beranda: ['Beranda', 'Home'],
  struktur: ['Struktur Organisasi', 'Organization Structure'],
  visi: ['Visi, Misi & Fungsi', 'Vision, Mission & Functions'],
  peta: ['Peta Wilayah Kerja', 'Work Area Map']
};
let hasilCari = [];

const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Ambil sepotong kalimat di sekitar kata yang dicari, lalu beri warna kuning pada katanya
function potongan(teks, q) {
  const i = teks.toLowerCase().indexOf(q);
  const a = Math.max(0, i - 40), b = Math.min(teks.length, i + q.length + 90);
  const s = (a ? '…' : '') + teks.slice(a, b) + (b < teks.length ? '…' : '');
  const pola = new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  return esc(s).replace(pola, m => '<mark>' + m + '</mark>');
}

function cariHalaman() {
  const q = $('#sq').value.trim().toLowerCase();
  const hasil = [];

  if (q.length >= 2) {
    const cocok = t => t.toLowerCase().includes(q);

    // 1. Semua teks yang ada di halaman (termasuk halaman yang sedang tidak dibuka)
    $$('main .page').forEach(pg => {
      const hal = pg.id.slice(2);
      pg.querySelectorAll('h1,h2,h3,p,li,.stat,.fg div,.mandat').forEach(el => {
        if (el.closest('.vid, .net')) return;          // video & jejaring dicari lewat data di bawah
        const teks = el.textContent.replace(/\s+/g, ' ').trim();
        if (teks && cocok(teks)) hasil.push({ el, hal, teks, label: NAMA_HAL[hal][L] });
      });
    });

    // 2. Semua video (judul + deskripsi lengkap)
    VIDEOS.forEach((v, i) => {
      const teks = cocok(v.t[L]) ? v.t[L] : v.d[L].replace(/\s+/g, ' ');
      if (cocok(v.t[L] + ' ' + v.d[L]))
        hasil.push({ tipe: 'video', i, hal: 'beranda', teks, label: ['Video', 'Video'][L] + ' · ' + v.t[L] });
    });

    // 3. Jejaring
    NET.forEach((n, i) => {
      const teks = n[0] + ' – ' + n[2 + L];
      if (cocok(teks)) hasil.push({ tipe: 'net', i, hal: 'beranda', teks, label: ['Jejaring Kami', 'Our Network'][L] });
    });

    // 4. Footer (alamat, jam layanan, kontak)
    $$('footer li, footer h4, footer p').forEach(el => {
      const teks = el.textContent.replace(/\s+/g, ' ').trim();
      if (teks && cocok(teks)) hasil.push({ el, hal: null, teks, label: ['Bagian bawah (footer)', 'Footer'][L] });
    });
  }

  hasilCari = hasil.slice(0, 40);
  let isi;
  if (q.length < 2) isi = '<li class="info">' + ['Ketik kata atau kalimat yang ingin dicari…', 'Type a word or sentence to search…'][L] + '</li>';
  else if (!hasil.length) isi = '<li class="info">' + ['Tidak ada hasil untuk', 'No results for'][L] + ' “' + esc(q) + '”</li>';
  else isi = '<li class="info">' + hasil.length + ' ' + ['hasil ditemukan', 'results found'][L] + '</li>' +
    hasilCari.map((h, i) => '<li><button data-i="' + i + '"><small>' + esc(h.label) + '</small><span>' + potongan(h.teks, q) + '</span></button></li>').join('');
  $('#sr').innerHTML = isi;
}

// Klik hasil: pindah ke halamannya, lalu gulir ke bagian yang ditemukan dan beri sorotan kuning
function bukaHasil(h) {
  $('#sm').classList.remove('on');
  const sekarang = $('.page.on').id.slice(2);
  if (h.hal && h.hal !== sekarang) location.hash = h.hal;
  setTimeout(() => {
    let target = h.el;
    if (h.tipe === 'video') { tampilVideo(h.i); $('#vd').classList.remove('clamp'); labelMore(); target = $('.vid'); }
    if (h.tipe === 'net') target = $$('.nc')[h.i + NET.length];
    target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    target.classList.remove('hit'); void target.offsetWidth; target.classList.add('hit');
    setTimeout(() => target.classList.remove('hit'), 2600);
  }, 150);
}
$('#sr').onclick = e => { const b = e.target.closest('button'); if (b) bukaHasil(hasilCari[+b.dataset.i]); };
$('#sq').onkeydown = e => { if (e.key === 'Enter' && hasilCari[0]) bukaHasil(hasilCari[0]); };
$('#btnCari').onclick = () => { $('#sm').classList.add('on'); $('#sq').value = ''; cariHalaman(); $('#sq').focus(); };
$('#sq').oninput = cariHalaman;
$('#sm').onclick = e => { if (e.target.id === 'sm' || e.target.tagName === 'A') $('#sm').classList.remove('on'); };
addEventListener('keydown', e => {
  if (e.key === 'Escape') { $('#sm').classList.remove('on'); tutupPanel(); document.body.classList.remove('menu'); }
});

/* =========================================================
   O. FOTO UKURAN PENUH (klik foto mana saja untuk memperbesar)
   Foto yang bisa diperbesar = elemen dengan class "zoomable".
   Tombol dengan data-zoom="#id" juga membuka foto yang sama.
   ========================================================= */
const lb = $('#lb'), lbImg = $('#lbImg'), lbStage = $('#lbStage');
let lbFokus = null;

function labelZoom() {
  $$('.zoomable').forEach(z => z.setAttribute('aria-label', ['Perbesar foto', 'Enlarge photo'][L]));
  $('#lbX').setAttribute('aria-label', ['Tutup', 'Close'][L]);
  $('#lbDl').setAttribute('aria-label', ['Unduh', 'Download'][L]);
  lb.setAttribute('aria-label', ['Foto ukuran penuh', 'Full size photo'][L]);
  labelMode();
}
function labelMode() {
  const penuh = lbStage.classList.contains('full');
  const teks = penuh ? ['Muat ke layar', 'Fit to screen'][L] : ['Ukuran asli', 'Actual size'][L];
  $('#lbMode').setAttribute('aria-label', teks);
  $('#lbMode').title = teks;
}
function bukaFoto(src, ket, pemicu) {
  lbImg.src = src;
  lbImg.alt = ket || '';
  $('#lbCap').textContent = ket || '';
  $('#lbDl').href = src;
  lbStage.classList.remove('full');
  labelMode();
  lbFokus = pemicu || null;
  lb.hidden = false;
  document.body.classList.add('lb');
  $('#lbX').focus();
}
function tutupFoto() {
  lb.hidden = true;
  document.body.classList.remove('lb');
  lbImg.removeAttribute('src');
  if (lbFokus) lbFokus.focus();
}
function fotoDari(z) {
  const slider = z.id === 'slider';
  const im = z.querySelector(slider ? '.sl.on img' : 'img');
  if (!im) return null;                                  // foto belum ada / gagal dimuat
  const cap = slider ? $('.sl.on .cap') : null;
  return { src: im.currentSrc || im.src, ket: im.alt || (cap ? cap.textContent.trim() : '') };
}
document.addEventListener('click', e => {
  const tombol = e.target.closest('[data-zoom]');
  const z = tombol ? $(tombol.dataset.zoom) : e.target.closest('.zoomable');
  if (!z) return;
  const f = fotoDari(z);
  if (f) bukaFoto(f.src, f.ket, tombol || z);
});
$$('.zoomable').forEach(z => {                           // bisa dibuka lewat keyboard (Enter / Spasi)
  z.tabIndex = 0;
  z.setAttribute('role', 'button');
  z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); z.click(); } });
});
// klik foto (atau tombol kaca pembesar) = bolak-balik antara muat layar dan ukuran asli
$('#lbMode').onclick = lbImg.onclick = () => { lbStage.classList.toggle('full'); labelMode(); };
$('#lbX').onclick = tutupFoto;
lb.onclick = e => { if (e.target === lb || e.target === lbStage) tutupFoto(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) tutupFoto(); });

/* =========================================================
   M. GELEMBUNG LATAR
   ========================================================= */
for (let i = 0; i < 14; i++) {
  const g = document.createElement('span');
  const besar = 10 + Math.random() * 40;
  g.style.cssText = `left:${Math.random() * 100}%;width:${besar}px;height:${besar}px;` +
                    `animation-duration:${14 + Math.random() * 16}s;animation-delay:-${Math.random() * 20}s`;
  $('#bubbles').appendChild(g);
}

/* =========================================================
   N. MULAI (pulihkan pilihan pengunjung yang tersimpan)
   ========================================================= */
['night', 'gs', 'ul', 'rf', 'ws', 'na'].forEach(c => {
  if (ambil('mode-' + c) === '1') {
    H.classList.add(c);
    $(`[data-m="${c}"]`).setAttribute('aria-pressed', true);
  }
});
ikonNa();
ukuran = +ambil('ukuran') || 100;
setUkuran();
route();
jalankanFoto();
setLang(+ambil('lang') || 0);
setInterval(updateBuka, 60000);
