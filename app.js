// Tempel Web App URL Google Apps Script (/exec) di bawah ini agar nilai & akun PKL tersimpan ke Google Sheets
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbznlt2Wr4RhCyfPSZ5Zf3v7Fc7VqP73YcOq0_9VtmDqDbOt7zRM4PjBxP6RjIe330G6lw/exec";

// Akun Admin untuk melihat rekap, kelola peserta PKL, & cetak nilai (password disimpan sebagai hash SHA-256)
const ADMIN_ACCOUNTS = [
  {
    username: "admin",
    passwordHash: "5c303596998e828db7444f37fb6c56bf97cd2796ec9ddcf4d8374e367a762030",
    name: "Admin Dooren'z"
  }
];

// Daftar akun peserta PKL bawaan (Admin juga dapat menambah/menghapus langsung di Panel Admin)
const DEFAULT_PKL_ACCOUNTS = [
  { username: "pkl01", password: "doorenz01", name: "Peserta PKL 01", school: "SMK Samarinda" }
];

const RESULTS_STORAGE_KEY = "doorenz_pkl_results_v1";
const PKL_ACCOUNTS_STORAGE_KEY = "doorenz_pkl_accounts_v1";
const PENILAIAN_STORAGE_KEY = "doorenz_pkl_penilaian_v1";

// 18 Ikon SVG Resmi Toolbox CorelDRAW Graphics Suite 2022
const COREL_ICONS = {
  pick: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><g><polygon class="svgFillBaseColor" fill-rule="nonzero" points="1500,0 3748,2785 2945,3125 3535,4554 2943,4797 2355,3375 1504,3736 "/><path class="svgFillBaseColor" fill-rule="nonzero" d="M1500 0l2248 2785 -803 340 590 1429 -592 243 -588 -1422 -851 361 -4 -3736zm1766 2665l-1466 -1817 2 2437 437 -185 278 -118 115 279 473 1146 39 -16 -476 -1152 -113 -273 274 -116 437 -185z"/></g></g></svg>',
  shape: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><polygon class="svgFillBaseColor" fill-rule="nonzero" points="2700,2700 4796,3744 3756,4793 "/><path class="svgFillBaseColor" fill-rule="nonzero" d="M921 1200c29,-130 65,-269 103,-396 48,-161 220,-625 289,-798l278 112c-65,161 -234,616 -280,771 -36,119 -64,212 -89,311l578 0 0 1200 -594 0c86,1207 874,2204 875,2206l-236 183c-2,-2 -849,-1085 -939,-2389l-306 0 0 -1200 321 0zm579 300l-600 0 0 600 600 0 0 -600z"/></g></svg>',
  crop: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M1800 2100l0 900 3000 0 0 600 -1200 0 0 1200 -600 0 0 -1200 -1500 0 -300 0 0 -300 0 -1200 600 0zm-600 -900l0 -1200 600 0 0 1200 1500 0 300 0 0 300 0 1200 -600 0 0 -900 -3000 0 0 -600 1200 0z"/></g></svg>',
  vsd: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><g><g><path class="svgFillAccent1" d="M391 0c60,0 109,49 109,109 0,61 -49,110 -109,110 -61,0 -110,-49 -110,-110 0,-60 49,-109 110,-109zm-78 94l156 0 0 31 -156 0 0 -31z"/></g><path class="svgFillBaseColor" fill-rule="nonzero" d="M187 500l0 -219 -62 0 0 219 -31 0 0 -219 -63 0 0 219 -31 0 0 -281 0 -6 5 -5 187 -182 27 -26 0 37 0 463 -32 0zm0 -386l0 -40 -156 152 0 24 20 0 136 -136z"/></g></svg>',
  eraser: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M1405 4500l2005 0 0 1c23,-1 45,-6 66,-14 25,-10 47,-25 67,-45 20,-19 34,-42 44,-66 12,-30 11,-46 13,-76l0 -1600 -2400 0 0 1599c0,26 5,51 14,76 10,24 25,46 45,66 19,19 42,35 66,44 26,10 53,15 80,15zm1895 -4500c75,-3 186,1 256,26 70,24 135,64 189,118 51,51 90,113 115,181 23,62 43,129 40,196l0 3776c0,66 -11,131 -35,191 -25,62 -62,118 -110,166 -48,48 -105,85 -167,110 -56,23 -116,35 -178,36l-1910 0 -96 -1c-66,0 -130,-12 -190,-36 -62,-25 -120,-62 -168,-110 -47,-48 -84,-104 -109,-166 -24,-59 -36,-122 -36,-188l-1 0 0 -3399 791 -900 1609 0z"/></g></svg>',
  zoom: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M1949 1c1077,0 1950,873 1950,1950 0,427 -138,822 -371,1143l1272 1284 -424 422 -1269 -1281c-324,239 -724,381 -1158,381 -1076,0 -1949,-873 -1949,-1949 0,-1077 873,-1950 1949,-1950zm1167 783c-299,-298 -711,-483 -1167,-483 -455,0 -868,185 -1166,483 -298,299 -483,711 -483,1167 0,455 185,868 483,1166 298,298 711,483 1166,483 456,0 868,-185 1167,-483 298,-298 483,-711 483,-1166 0,-456 -185,-868 -483,-1167z"/></g></svg>',
  pen: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M2549 0l975 2610 -606 690 82 0 0 1500 -1500 0 0 -1500 79 0 -605 -690 975 -2610 151 0 300 0 149 0zm-449 449l-784 2098 617 703 631 0 617 -703 -781 -2091 0 1684c89,52 149,149 149,260 0,165 -134,299 -299,299 -166,0 -300,-134 -300,-299 0,-111 60,-208 150,-260l0 -1691zm600 3151l-900 0 0 900 900 0 0 -900z"/></g></svg>',
  bezier: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M150 3900l550 0 -6 -6 1100 -1100 6 6 0 -1000 1000 0 -6 -6 1106 -1106 0 -538 0 -150 150 0 600 0 150 0 0 150 0 600 0 150 -150 0 -538 0 -1106 1106 -6 -6 0 1000 -1000 0 6 6 -1100 1100 -6 -6 0 550 0 150 -150 0 -600 0 -150 0 0 -150 0 -600 0 -150 150 0zm2550 -1800l-600 0 0 600 600 0 0 -600z"/></g></svg>',
  rectangle: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M0 0l4800 0 0 4800 -4800 0 0 -4800zm4500 300l-4200 0 0 4200 4200 0 0 -4200z"/></g></svg>',
  ellipse: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M2400 0c1325,0 2400,1075 2400,2400 0,1325 -1075,2400 -2400,2400 -1325,0 -2400,-1075 -2400,-2400 0,-1325 1075,-2400 2400,-2400zm1485 915c-380,-380 -905,-615 -1485,-615 -580,0 -1105,235 -1485,615 -380,380 -615,905 -615,1485 0,580 235,1105 615,1485 380,380 905,615 1485,615 580,0 1105,-235 1485,-615 380,-380 615,-905 615,-1485 0,-580 -235,-1105 -615,-1485z"/></g></svg>',
  polygon: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M0 2400l600 -1200 600 -1200 1200 0 1200 0 600 1200 600 1200 -600 1200 -600 1200 -1200 0 -1200 0 -600 -1200 -600 -1200zm867 -1066l-533 1066 533 1066 517 1034 1016 0 1016 0 517 -1034 533 -1066 -533 -1066 -517 -1034 -1016 0 -1016 0 -517 1034z"/></g></svg>',
  text: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M3300 2700l-900 -2100 -900 2100 1800 0zm-3300 2100l2100 -4800 600 0 2100 4800 -600 0 -600 -1500 -2400 0 -600 1500 -600 0z"/></g></svg>',
  contour: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M0 0l4800 0 0 4800 -4800 0 0 -4800zm4500 300l-4200 0 0 4200 4200 0 0 -4200z"/><path class="svgFillBaseColor" fill-rule="nonzero" d="M600 600l3600 0 0 3600 -3600 0 0 -3600zm3300 300l-3000 0 0 3000 3000 0 0 -3000z"/><path class="svgFillBaseColor" fill-rule="nonzero" d="M1200 1200l2400 0 0 2400 -2400 0 0 -2400zm2100 300l-1800 0 0 1800 1800 0 0 -1800z"/></g></svg>',
  shadow: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><g><polygon class="svgFillBaseColor" fill-rule="nonzero" points="453,125 484,125 500,125 500,141 500,484 500,500 484,500 141,500 125,500 125,484 125,453 125,437 141,437 437,437 437,141 437,125 "/><path class="svgFillBaseColor" fill-rule="nonzero" d="M16 0l375 0 15 0 0 16 0 375 0 15 -15 0 -375 0 -16 0 0 -15 0 -375 0 -16 16 0zm359 31l-344 0 0 344 344 0 0 -344z"/></g></svg>',
  transparency: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M0 0l4800 0c0,1600 0,3200 0,4800 -1600,0 -3200,0 -4800,0l0 -4800zm3900 3900l600 0 0 -900 -600 0 0 900 -900 0 0 -900 -900 0 0 900 -900 0 0 -900 -900 0 0 900 900 0 0 600 900 0 0 -600 900 0 0 600 900 0 0 -600zm0 -1800l600 0 0 -900 -600 0 0 900 -900 0 0 -900 -900 0 0 900 -900 0 0 -900 -900 0 0 900 900 0 0 900 900 0 0 -900 900 0 0 900 900 0 0 -900zm0 -1800c0,0 -2700,0 -2700,0l0 900 900 0 0 -900 900 0 0 900 900 0 0 -900z"/></g></svg>',
  eyedropper: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillAccent2" d="M0 4800l550 0 1177 -1119 -577 -531 -1150 1050c0,0 0,650 0,600z"/><path class="svgFillBaseColor" fill-rule="nonzero" d="M3119 371l120 119 370 -370c80,-80 185,-120 291,-120 105,0 211,40 291,120l478 478c80,81 121,186 121,292 0,105 -41,211 -121,291l-370 370 93 93 99 99 -92 105 -177 204 -106 121 -113 -113 -276 -276 -2915 2928 -88 88 -124 0 -300 0 -300 0 0 -300 0 -300 0 -124 88 -88 2914 -2929 -272 -272 -99 -99 92 -105 177 -204 106 -121 113 113zm395 1200l-300 -299 -2914 2928 0 300 300 0 2914 -2929z"/></g></svg>',
  fill: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><polygon class="svgFillAccent1" points="3300,2700 2300,3731 1200,2700 "/><path class="svgFillBaseColor" fill-rule="nonzero" d="M2354 0l2446 2446 -638 639 -88 -89 -1655 1655 -120 120 -120 -120 -2030 -2030 -120 -120 120 -120 1655 -1654 -89 -89 639 -638zm1480 2757l-1791 -1791 -1535 1535 1791 1791 1535 -1535z"/><polygon class="svgFillAccent1" points="4800,4800 3600,4800 4800,2700 "/></g></svg>',
  smartfill: '<svg xmlns="http://www.w3.org/2000/svg" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 4800 4800"><g><path class="svgFillBaseColor" fill-rule="nonzero" d="M3650 2092l-1208 1208 -1582 -1581 1209 -1208 -37 -37 464 -464 1704 1704 -464 464 -86 -86zm-232 -232l-1117 -1117 -976 976 1117 1117 976 -976z"/><path class="svgFillAccent2" d="M2989 1799l-528 601 -600 -600 1128 -1zm1211 301l0 1200c0,0 -488,-37 -366,-484 82,-244 325,-716 366,-716z"/><polygon class="svgFillAccent2" points="2400,3896 4500,3896 4500,4500 2400,4500 "/><path class="svgFillBaseColor" fill-rule="nonzero" d="M150 3600l4500 0 150 0 0 150 0 900 0 150 -150 0 -4500 0 -150 0 0 -150 0 -900 0 -150 150 0zm4350 300l-4200 0 0 600 4200 0 0 -600z"/></g></svg>'
};

// Bank soal lengkap PKL: Dooren'z Percetakan Samarinda (54 soal unik -> diacak 25 soal tiap ujian)
const QUESTION_BANK = [
  // 1-4: Profil Dooren'z & Layanan
  {
    topic: "Profil Dooren'z",
    q: "Dooren'z Creative / Dooren'z Percetakan di Samarinda bergerak terutama di bidang usaha apa?",
    options: [
      "Perakitan komputer dan jaringan LAN",
      "Percetakan, sablon kemasan (packaging), dan jasa desain grafis",
      "Penjualan bahan bangunan dan alat pertukangan",
      "Jasa akuntansi dan pelaporan pajak"
    ],
    answer: 1,
    explain: "Dooren'z Creative di Samarinda melayani percetakan/offset, sablon plastik dan kemasan (cup/kotak take away), serta jasa desain grafis."
  },
  {
    topic: "Profil Dooren'z",
    q: "Salah satu produk kemasan (packaging) yang umum dikerjakan untuk pelanggan UMKM di Dooren'z Percetakan Samarinda adalah...",
    options: [
      "Sablon gelas plastik (cup) dan kotak take away",
      "Pembuatan aplikasi perbankan nasional",
      "Pemasangan instalasi listrik gedung",
      "Pencetakan pelat nomor kendaraan"
    ],
    answer: 0,
    explain: "Layanan sablon dan packaging meliputi sablon plastik, gelas cup minuman, dan kotak take away untuk branding UMKM."
  },
  {
    topic: "Profil Dooren'z",
    q: "Layanan desain grafis di usaha percetakan kreatif seperti Dooren'z Samarinda umumnya mencakup pembuatan...",
    options: [
      "Logo, desain kemasan produk, layout promosi, dan ilustrasi",
      "Pemasangan menara pemancar sinyal seluler",
      "Perakitan mesin diesel industri",
      "Pengecoran beton jalan raya"
    ],
    answer: 0,
    explain: "Divisi desain kreatif menangani kebutuhan visual seperti logo usaha, desain kemasan, poster/brosur promosi, dan ilustrasi."
  },
  {
    topic: "Profil Dooren'z",
    q: "Mengapa usaha UMKM kuliner di Samarinda banyak memesan kemasan bersablon/bercetak merek sendiri?",
    options: [
      "Agar makanan tidak perlu dimasak",
      "Sebagai media branding untuk meningkatkan identitas dan daya tarik produk",
      "Supaya ukuran gelas otomatis bertambah besar",
      "Untuk menggantikan fungsi kulkas penyimpanan"
    ],
    answer: 1,
    explain: "Kemasan dengan logo dan identitas visual membantu produk UMKM lebih mudah diingat dan terlihat profesional di mata pembeli."
  },

  // 5-12: Pekerja Percetakan, Helper PKL & K3
  {
    topic: "Pekerja Percetakan",
    q: "Pekerja percetakan yang bertugas menerima brief klien, mencatat spesifikasi bahan/ukuran, serta menghitung estimasi biaya adalah...",
    options: [
      "Operator mesin cetak",
      "Customer Service / Kasir",
      "Tim Finishing",
      "Teknisi listrik"
    ],
    answer: 1,
    explain: "Customer Service/Kasir berada di garda depan untuk mencatat detail pesanan (ukuran, bahan, jumlah, deadline) dan estimasi harga."
  },
  {
    topic: "Pekerja Percetakan",
    q: "Sebelum desain masuk ke tahap cetak massal oleh operator mesin, langkah wajib yang harus dilakukan pekerja desain/CS kepada pelanggan adalah...",
    options: [
      "Langsung memotong kertas terlebih dahulu",
      "Meminta persetujuan pratinjau desain (ACC / Proofing)",
      "Menghapus file master setelah selesai didesain",
      "Mengubah ukuran desain secara sepihak"
    ],
    answer: 1,
    explain: "ACC/Proofing memastikan tidak ada salah ketik (typo), salah kontak, atau ketidaksesuaian ukuran sebelum dicetak dalam jumlah banyak."
  },
  {
    topic: "Pekerja Percetakan",
    q: "Tugas utama tim Finishing & Quality Control (QC) setelah hasil cetak keluar dari mesin adalah...",
    options: [
      "Membuat konsep logo dari awal",
      "Memotong sesuai crop mark, laminasi, melipat kemasan, dan mengecek kualitas akhir",
      "Mencari klien baru di media sosial",
      "Menghitung gaji karyawan setiap bulan"
    ],
    answer: 1,
    explain: "Tim Finishing & QC menyelesaikan tahap akhir (potong, laminasi, lipat/jilid) dan memastikan cetakan bebas cacat serta sesuai jumlah."
  },
  {
    topic: "Pekerja Percetakan",
    q: "Urutan alur kerja (workflow) order percetakan yang paling tepat adalah...",
    options: [
      "Cetak -> Desain -> Brief -> Finishing -> QC",
      "Finishing -> Brief -> Cetak -> Desain -> Serah Terima",
      "Brief & Order -> Desain & ACC -> Pra-Cetak -> Produksi Cetak -> Finishing & QC -> Serah Terima",
      "Pra-Cetak -> Serah Terima -> Desain -> Brief"
    ],
    answer: 2,
    explain: "Alur produksi yang tertib dimulai dari pencatatan brief, desain & ACC, pengecekan pra-cetak, produksi cetak, finishing & QC, lalu serah terima."
  },
  {
    topic: "Helper Percetakan",
    q: "Dalam tim produksi percetakan, berikut yang merupakan contoh tugas helper yang tepat saat membantu operasional adalah...",
    options: [
      "Mengubah harga jual percetakan tanpa sepengetahuan kasir",
      "Membantu menyiapkan bahan, melipat/merapikan kemasan saat finishing, dan menghitung jumlah pesanan sesuai arahan operator",
      "Menyetujui ACC desain pelanggan tanpa melibatkan desainer",
      "Mematikan mesin cetak yang sedang berjalan tanpa melapor"
    ],
    answer: 1,
    explain: "Helper membantu kelancaran kerja tim seperti menyiapkan bahan, membantu finishing/pengemasan, menghitung kelengkapan pesanan, dan menjaga kebersihan area kerja."
  },
  {
    topic: "Helper Percetakan",
    q: "Saat membantu menghitung dan mengepak kotak take away yang baru selesai dilipat, sikap teliti yang harus dilakukan helper adalah...",
    options: [
      "Memasukkan dus yang sobek atau kotor tinta ke bagian paling bawah agar tidak terlihat",
      "Menyisihkan kemasan yang cacat cetak/terlipat miring dan memastikan jumlah sesuai pesanan",
      "Mengurangi jumlah pesanan tanpa memberi tahu operator",
      "Langsung membuang seluruh hasil cetak"
    ],
    answer: 1,
    explain: "Quality Control dasar oleh helper memastikan barang yang dikemas bersih, rapi, tidak cacat, dan jumlahnya tepat."
  },
  {
    topic: "K3 Percetakan",
    q: "Saat pekerja bagian sablon kemasan atau cetak bekerja di area tinta, alat pelindung diri (APD) dasar dan kondisi ruang yang penting diperhatikan adalah...",
    options: [
      "Masker dan ventilasi udara yang baik",
      "Helm proyek baja",
      "Kacamata las listrik",
      "Sepatu selam"
    ],
    answer: 0,
    explain: "Masker, sarung tangan bila perlu, serta sirkulasi udara yang baik menjaga pekerja tetap aman dan nyaman di area tinta sablon maupun cetak."
  },
  {
    topic: "K3 Percetakan",
    q: "Mengapa operator mesin pemotong kertas (guillotine) dan mesin laminating panas harus bekerja dengan fokus penuh tanpa bercanda?",
    options: [
      "Agar suara mesin lebih pelan",
      "Karena pisau potong sangat tajam dan rol laminating bersuhu tinggi yang berisiko melukai tangan",
      "Supaya warna tinta menjadi lebih terang",
      "Agar komputer desainer tidak lambat"
    ],
    answer: 1,
    explain: "Mesin potong kertas dan mesin laminating panas memiliki risiko kecelakaan kerja serius bila pekerja tidak fokus."
  },
  {
    topic: "K3 Percetakan",
    q: "Cara mengangkat tumpukan kertas atau dus bahan yang berat secara aman (ergonomis) di gudang percetakan adalah...",
    options: [
      "Membungkukkan punggung lurus sambil menghentak beban",
      "Menekuk lutut dengan punggung tetap tegak dan mendekatkan beban ke tubuh",
      "Menarik kardus dari ujung menggunakan satu jari",
      "Melempar tumpukan kertas dari jarak jauh"
    ],
    answer: 1,
    explain: "Posisi jongkok/menekuk lutut dengan punggung tegak melindungi tulang belakang dari cedera pinggang."
  },
  {
    topic: "K3 Percetakan",
    q: "Mengapa sisa potongan kertas (scrap) di sekitar mesin potong dan area finishing harus rutin dibersihkan?",
    options: [
      "Agar ruangan terasa lebih panas",
      "Untuk mencegah pekerja terpeleset, menjaga jalur kerja rapi, dan menghindari bahaya kebakaran",
      "Supaya harga cetak naik",
      "Agar tinta printer cepat habis"
    ],
    answer: 1,
    explain: "Kertas sisa potongan yang berserakan di lantai mudah membuat kaki terpeleset dan rawan terbakar bila dekat sumber panas."
  },

  // 15-21: Unsur & Prinsip Desain Grafis
  {
    topic: "Desain Grafis",
    q: "Prinsip tata letak (layout) yang bertujuan menonjolkan informasi paling penting—seperti nama produk atau diskon utama—disebut...",
    options: [
      "Tekstur",
      "Hierarki Visual / Emphasis (Penekanan)",
      "Distorsi",
      "Duplikasi"
    ],
    answer: 1,
    explain: "Emphasis atau hierarki visual mengarahkan pandangan pembaca ke informasi utama terlebih dahulu."
  },
  {
    topic: "Desain Grafis",
    q: "Ruang kosong di sekitar teks dan gambar pada sebuah desain poster atau kemasan yang berfungsi memberi kesan rapi dan tidak sesak disebut...",
    options: [
      "White Space (Ruang Negatif)",
      "Crop Mark",
      "Pixelation",
      "Color Separation"
    ],
    answer: 0,
    explain: "White space membantu mata bernapas sehingga elemen desain lebih mudah dibaca dan terlihat profesional."
  },
  {
    topic: "Desain Grafis",
    q: "Agar teks pada brosur atau poster promosi mudah dibaca dengan cepat, prinsip desain yang paling perlu diperhatikan antara teks dan latar belakang adalah...",
    options: [
      "Kontras warna yang cukup tinggi (misal teks gelap di latar terang)",
      "Menyamakan warna teks dengan warna latar belakang",
      "Memperkecil ukuran huruf sekecil mungkin",
      "Menumpuk teks di atas foto ramai tanpa kotak pelapis"
    ],
    answer: 0,
    explain: "Kontras yang kuat antara warna huruf dan latar belakang membuat informasi cepat terbaca."
  },
  {
    topic: "Desain Grafis",
    q: "Fungsi utama penggunaan Grid System saat desainer menyusun katalog produk atau menu multi-halaman adalah...",
    options: [
      "Membuat tinta hitam menjadi biru",
      "Menjaga konsistensi margin, perataan kolom, dan kerapian tata letak antar halaman",
      "Menghapus gambar secara otomatis",
      "Mengubah file JPG menjadi MP3"
    ],
    answer: 1,
    explain: "Grid system adalah garis bantu kisi yang memastikan posisi teks, foto, dan margin selaras di setiap halaman."
  },
  {
    topic: "Desain Grafis",
    q: "Perbedaan keseimbangan simetris dan asimetris dalam tata letak desain adalah...",
    options: [
      "Simetris membagi elemen sama persis kiri-kanan/atas-bawah, sedangkan asimetris tetap seimbang secara visual meski elemennya tidak identik",
      "Simetris hanya memakai warna merah, asimetris hanya hitam",
      "Asimetris berarti desain berantakan tanpa aturan",
      "Keduanya hanya digunakan untuk cetak hitam putih"
    ],
    answer: 0,
    explain: "Keseimbangan simetris memberi kesan formal dan stabil, sedangkan asimetris terasa dinamis namun tetap seimbang bobot visualnya."
  },
  {
    topic: "Desain Grafis",
    q: "Prinsip desain yang memastikan seluruh elemen (warna, ikon, font, foto) dalam satu poster terlihat menyatu dan tidak saling bertabrakan tema disebut...",
    options: [
      "Unity (Kesatuan)",
      "Bleed",
      "Overprint",
      "Trim"
    ],
    answer: 0,
    explain: "Unity (kesatuan) membuat seluruh bagian desain terasa sebagai satu karya utuh yang serasi."
  },

  // 22-27: Tipografi
  {
    topic: "Tipografi",
    q: "Kategori huruf tanpa kait di ujungnya (seperti Poppins, Montserrat, atau Arial) yang memberi kesan modern dan mudah dibaca pada kemasan disebut...",
    options: [
      "Serif",
      "Sans Serif",
      "Script",
      "Blackletter"
    ],
    answer: 1,
    explain: "Sans Serif berarti 'tanpa kait', tampil bersih, modern, dan tinggi keterbacaannya di berbagai ukuran media."
  },
  {
    topic: "Tipografi",
    q: "Jenis huruf berkait kecil di ujung batangnya seperti Times New Roman atau Garamond yang memberi kesan klasik dan formal termasuk kategori...",
    options: [
      "Serif",
      "Sans Serif",
      "Monospace",
      "Pixel"
    ],
    answer: 0,
    explain: "Serif memiliki kait/kaki kecil di ujung huruf dan sering dipakai pada buku, undangan formal, dan dokumen resmi."
  },
  {
    topic: "Tipografi",
    q: "Mengapa font bergaya Script (tulisan tangan bersambung) atau Display dekoratif sebaiknya TIDAK digunakan untuk teks paragraf panjang atau komposisi bahan berukuran kecil?",
    options: [
      "Karena harganya mahal",
      "Karena tingkat keterbacaannya rendah jika berukuran kecil atau disusun rapat",
      "Karena mesin cetak tidak bisa mencetak huruf miring",
      "Karena font Script otomatis berubah menjadi gambar"
    ],
    answer: 1,
    explain: "Font Script/Display cocok untuk judul pendek atau logo, tetapi melelahkan mata bila dipakai untuk isi teks panjang/kecil."
  },
  {
    topic: "Tipografi",
    q: "Perbedaan antara legibility dan readability dalam tipografi desain cetak adalah...",
    options: [
      "Legibility adalah warna tinta, readability adalah ketebalan kertas",
      "Legibility adalah kejelasan bentuk tiap huruf, sedangkan readability adalah kenyamanan membaca susunan teks/paragraf",
      "Keduanya hanya berlaku untuk desain website, bukan cetak",
      "Legibility memakai huruf besar semua, readability memakai huruf miring"
    ],
    answer: 1,
    explain: "Legibility menilai seberapa mudah satu karakter dibedakan dari karakter lain; readability menilai kenyamanan membaca teks secara keseluruhan."
  },
  {
    topic: "Tipografi",
    q: "Dalam pengaturan tipografi, jarak vertikal antar baris teks dalam satu paragraf disebut...",
    options: [
      "Leading",
      "Bleed",
      "Crop Mark",
      "Resolution"
    ],
    answer: 0,
    explain: "Leading mengatur jarak antar baris teks; Kerning mengatur jarak dua huruf tertentu; Tracking mengatur jarak huruf secara keseluruhan."
  },
  {
    topic: "Tipografi",
    q: "Berapa batas ideal jumlah variasi jenis font dalam satu desain media promosi agar tetap rapi dan profesional?",
    options: [
      "Maksimal 2–3 jenis font yang saling melengkapi",
      "Minimal 10 jenis font berbeda per halaman",
      "Setiap kata wajib memakai font yang berbeda",
      "Tidak boleh memakai huruf sama sekali"
    ],
    answer: 0,
    explain: "Membatasi kombinasi font maksimal 2–3 jenis menjaga hierarki visual jelas dan mencegah tampilan berantakan."
  },

  // 28-32: Manajemen Warna & Psikologi Warna
  {
    topic: "Manajemen Warna",
    q: "Mode warna yang WAJIB digunakan pada file desain sebelum dicetak ke mesin percetakan agar hasil warna tinta tidak meleset jauh adalah...",
    options: [
      "RGB (Red, Green, Blue)",
      "CMYK (Cyan, Magenta, Yellow, Black)",
      "HEX Web Color",
      "HSB"
    ],
    answer: 1,
    explain: "Mesin percetakan menggunakan tinta CMYK. Mode RGB hanya untuk tampilan layar (monitor/HP) berbasis cahaya."
  },
  {
    topic: "Manajemen Warna",
    q: "Mengapa warna biru atau hijau neon yang sangat terang di layar HP (mode RGB) sering terlihat lebih redup saat sudah dicetak di kertas?",
    options: [
      "Karena layar memancarkan cahaya (aditif), sedangkan tinta CMYK di kertas bersifat memantulkan cahaya (subtraktif) dengan cakupan warna lebih terbatas",
      "Karena kertas menyerap listrik dari komputer",
      "Karena mesin cetak hanya memiliki tinta putih",
      "Karena ukuran resolusi selalu 10 DPI"
    ],
    answer: 0,
    explain: "Gamut warna cahaya RGB lebih luas dibanding tinta fisik CMYK sehingga warna neon digital akan turun kecerahannya saat dicetak."
  },
  {
    topic: "Manajemen Warna",
    q: "Kombinasi warna yang letaknya saling berseberangan pada lingkaran warna (misalnya biru dengan oranye) untuk menghasilkan kontras tinggi disebut harmoni...",
    options: [
      "Komplementer",
      "Monokromatik",
      "Akromatik",
      "Grayscale"
    ],
    answer: 0,
    explain: "Warna komplementer berada berseberangan di roda warna sehingga menciptakan kontras kuat dan menarik perhatian."
  },
  {
    topic: "Manajemen Warna",
    q: "Dalam psikologi warna untuk desain kemasan UMKM makanan/minuman atau poster promo diskon, warna merah dan kuning sering dipilih karena...",
    options: [
      "Memberi kesan membosankan dan mengantuk",
      "Membangkitkan selera makan, energi, dan menarik perhatian cepat",
      "Membuat tulisan menjadi tidak terlihat",
      "Menghemat pemakaian kertas"
    ],
    answer: 1,
    explain: "Merah dan kuning/oranye secara psikologis memicu nafsu makan dan menciptakan rasa urgensi pada promosi."
  },
  {
    topic: "Manajemen Warna",
    q: "Proses pemecahan warna desain menjadi beberapa pelat atau screen terpisah (misal Cyan, Magenta, Yellow, Black, atau warna spot) untuk cetak offset/sablon disebut...",
    options: [
      "Separasi Warna (Color Separation)",
      "Cropping",
      "Laminating",
      "Binding"
    ],
    answer: 0,
    explain: "Separasi warna memisahkan komponen tinta sehingga setiap pelat/screen sablon mencetak warnanya secara presisi."
  },

  // 33-36: Software Desain & Format File
  {
    topic: "Software Desain",
    q: "Mengapa logo dan pola potong kemasan (die-cut) sebaiknya dibuat menggunakan software grafis vektor seperti CorelDRAW atau Adobe Illustrator?",
    options: [
      "Karena ukurannya selalu otomatis 100 MB",
      "Karena grafis vektor tersusun dari kurva matematis sehingga tidak pecah saat diperbesar ke ukuran poster besar",
      "Karena hanya software vektor yang bisa membuka file foto JPG",
      "Karena software vektor tidak memerlukan komputer"
    ],
    answer: 1,
    explain: "Grafis vektor bersifat resolution-independent, artinya tetap tajam ketika diperkecil untuk kartu nama maupun diperbesar untuk poster besar."
  },
  {
    topic: "Software Desain",
    q: "Untuk membuat simulasi tampilan kemasan 3D (mockup produk) agar menarik saat dipresentasikan ke klien sebelum cetak, software yang paling tepat digunakan adalah...",
    options: [
      "Adobe Photoshop",
      "Notepad",
      "Microsoft Excel",
      "Audacity"
    ],
    answer: 0,
    explain: "Adobe Photoshop berbasis raster/bitmap dengan fitur Smart Object yang sangat umum dipakai untuk mengolah mockup kemasan 3D."
  },
  {
    topic: "Format File",
    q: "Format file standar universal yang paling aman dikirim ke percetakan karena mengunci layout, ukuran halaman, dan objek vektor/gambar adalah...",
    options: [
      "PDF / PDF-X",
      "MP4",
      "TXT",
      "GIF animasi"
    ],
    answer: 0,
    explain: "PDF (khususnya standar cetak PDF/X) menjaga tata letak dan ukuran tetap akurat saat dibuka di komputer percetakan."
  },
  {
    topic: "Format File",
    q: "Kelebihan format PNG dibanding JPG saat menyimpan aset logo atau ilustrasi untuk desain kemasan adalah...",
    options: [
      "PNG mendukung latar belakang transparan tanpa kotak putih di belakang objek",
      "PNG otomatis mengubah warna menjadi CMYK",
      "JPG tidak bisa menampilkan foto manusia",
      "PNG hanya bisa dibuka di Microsoft Word"
    ],
    answer: 0,
    explain: "PNG memiliki kanal alpha (transparansi) sehingga logo mudah ditempelkan di atas latar warna apa saja."
  },

  // 37-40: Pra-Cetak, Bahan Kertas & Finishing
  {
    topic: "Pra-Cetak",
    q: "Standar resolusi minimal untuk file gambar/foto yang akan dicetak pada brosur, stiker, atau kemasan skala 1:1 agar tidak buram adalah...",
    options: [
      "72 DPI",
      "96 DPI",
      "150 DPI",
      "300 DPI"
    ],
    answer: 3,
    explain: "72 DPI cukup untuk layar, tetapi untuk hasil cetak yang tajam pada jarak baca dekat diperlukan minimal 300 DPI/PPI."
  },
  {
    topic: "Pra-Cetak",
    q: "Fungsi pemberian area 'Bleed' (lebihan 2–5 mm di luar ukuran jadi) pada file desain siap cetak adalah...",
    options: [
      "Menambah harga jual kertas",
      "Mencegah munculnya garis tepi putih jika pisau pemotong bergeser tipis saat proses finishing",
      "Mengurangi ukuran file agar lebih ringan di WhatsApp",
      "Mengubah warna CMYK menjadi hitam putih"
    ],
    answer: 1,
    explain: "Bleed memastikan warna atau gambar latar tetap penuh sampai pinggiran kertas setelah dipotong mengikuti crop mark."
  },
  {
    topic: "Pra-Cetak",
    q: "Sebelum mengirim file desain vektor (misal format CDR/AI) ke operator mesin percetakan, teks sebaiknya diubah menggunakan fitur 'Convert to Curves / Create Outlines' agar...",
    options: [
      "Teks bisa diterjemahkan ke bahasa asing otomatis",
      "Jenis huruf (font) tidak berubah atau berantakan jika komputer operator tidak memiliki font tersebut",
      "Warna hitam berubah menjadi transparan",
      "Kertas otomatis terpotong tanpa mesin"
    ],
    answer: 1,
    explain: "Mengubah teks menjadi kurva/outline mengunci bentuk huruf sebagai vektor sehingga aman dibuka di komputer mana pun tanpa missing font."
  },
  {
    topic: "Bahan & Finishing",
    q: "Jenis kertas yang tebal (250–350 gsm), satu sisi halus dan sisi dalamnya putih bersih sehingga paling umum dipilih untuk kotak makanan (take away) adalah...",
    options: [
      "Kertas Ivory",
      "Kertas Koran",
      "Kertas HVS 70 gsm",
      "Kertas Karbon"
    ],
    answer: 0,
    explain: "Kertas Ivory kokoh dan bersih di kedua sisi (tidak abu-abu seperti Duplex) sehingga standar untuk dus makanan take away."
  },
  {
    topic: "Bahan & Finishing",
    q: "Untuk label stiker gelas cup minuman dingin yang sering terkena embun air atau masuk kulkas, bahan stiker yang paling tahan air adalah...",
    options: [
      "Stiker Vinyl",
      "Stiker HVS biasa",
      "Kertas Buram",
      "Stiker Chromo tanpa laminasi"
    ],
    answer: 0,
    explain: "Stiker Vinyl berbahan plastik tahan air dan tidak mudah sobek, berbeda dengan Chromo yang berbahan dasar kertas."
  },
  {
    topic: "Bahan & Finishing",
    q: "Perbedaan hasil akhir laminasi Glossy dan laminasi Doff (Matte) pada kemasan atau kartu nama adalah...",
    options: [
      "Glossy memberi efek mengkilap memantulkan cahaya, sedangkan Doff bertekstur halus elegan dan tidak silau",
      "Glossy membuat kertas menjadi tipis seperti tisu",
      "Doff hanya digunakan untuk kertas koran",
      "Keduanya membuat tinta luntur terkena udara"
    ],
    answer: 0,
    explain: "Laminasi Glossy tampak cerah mengkilap, sedangkan Doff memberi kesan lembut, mewah, dan bebas pantulan cahaya."
  },
  {
    topic: "Bahan & Finishing",
    q: "Proses pembuatan garis lekuk/tekan pada kertas karton tebal (seperti Art Carton atau Ivory) agar mudah dilipat menjadi kotak tanpa membuat tinta pecah/retak disebut...",
    options: [
      "Creasing / Rel",
      "Jilid Kawat",
      "Proofing",
      "Tracking"
    ],
    answer: 0,
    explain: "Creasing menekan alur lipatan sebelum dus dilipat oleh tim finishing/helper sehingga sudut lipatan rapi dan tidak retak."
  },

  // 43-50: CorelDRAW & Ikon Tool CorelDRAW
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "pick",
    q: "Perhatikan ikon tool CorelDRAW di atas (Pick Tool). Fungsi utama ikon panah tersebut adalah...",
    options: [
      "Memilih, menggeser, memutar, dan mengubah ukuran objek",
      "Memberi warna gradasi otomatis pada latar belakang",
      "Menghapus seluruh halaman kerja secara permanen",
      "Mengubah resolusi foto bitmap menjadi 300 DPI"
    ],
    answer: 0,
    explain: "Pick Tool adalah alat dasar CorelDRAW untuk menyeleksi, memindah, memutar, dan mengatur skala objek."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "shape",
    q: "Perhatikan ikon Shape Tool (shortcut F10) di atas. Pada pembuatan desain kemasan dan logo di CorelDRAW, alat ini digunakan untuk...",
    options: [
      "Mengedit titik node/kurva dan melengkungkan sudut objek",
      "Mencetak dokumen langsung ke mesin offset",
      "Mengetik paragraf berita panjang",
      "Menggabungkan dua file PDF yang berbeda"
    ],
    answer: 0,
    explain: "Shape Tool (F10) berfungsi memodifikasi titik node kurva serta mengatur kelengkungan sudut kotak atau jarak karakter teks."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "pen",
    q: "Perhatikan ikon Pen / Bézier Tool di atas. Di lingkungan percetakan, tool berujung pena ini paling sering dipakai desainer untuk...",
    options: [
      "Menggambar garis dan kurva presisi saat tracing logo atau membuat pola potong (die-cut)",
      "Menghitung harga pokok produksi pesanan",
      "Menyetel suhu rol mesin laminating",
      "Mengubah warna CMYK menjadi RGB"
    ],
    answer: 0,
    explain: "Pen / Bézier Tool membuat garis lurus maupun kurva Bézier secara presisi, sangat berguna untuk tracing ulang logo buram dan membuat garis potong die-cut."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "text",
    q: "Perhatikan ikon huruf 'A' (Text Tool / F8) pada toolbox CorelDRAW di atas. Fungsi ikon tersebut adalah...",
    options: [
      "Mengetik teks Artistic untuk judul/label maupun teks Paragraph untuk uraian brosur",
      "Memotong bagian gambar yang tidak terpakai",
      "Memperbesar tampilan zoom layar kerja",
      "Mengunci seluruh layer agar tidak bisa diklik"
    ],
    answer: 0,
    explain: "Text Tool (F8) dipakai untuk membuat tulisan Artistic (klik sekali, cocok untuk judul/logo) atau Paragraph (klik-seret kotak, cocok untuk teks panjang)."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "crop",
    q: "Perhatikan ikon Crop Tool di atas. Pada toolbox CorelDRAW, kegunaan ikon siku potong tersebut adalah...",
    options: [
      "Memotong dan membuang bagian area objek atau foto yang tidak diperlukan",
      "Memasukkan efek bayangan jatuh (drop shadow)",
      "Menyatukan dua objek menjadi satu bentuk (weld)",
      "Menggandakan halaman menjadi 10 salinan"
    ],
    answer: 0,
    explain: "Crop Tool memangkas area di luar kotak seleksi sehingga hanya bagian desain yang dibutuhkan yang tersisa."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "fill",
    q: "Perhatikan ikon Interactive Fill (shortcut G) di atas. Tool CorelDRAW tersebut berfungsi untuk...",
    options: [
      "Mengisi warna solid, gradasi (fountain fill), atau pola pada objek secara interaktif",
      "Memeriksa ejaan bahasa Inggris pada teks",
      "Memutar tampilan kanvas 90 derajat",
      "Mengonversi file CDR menjadi MP4"
    ],
    answer: 0,
    explain: "Interactive Fill (G) memudahkan pengaturan arah gradasi warna atau isian pola langsung di atas objek."
  },
  {
    topic: "CorelDRAW",
    q: "Di CorelDRAW, kombinasi shortcut keyboard Ctrl+Q digunakan untuk menjalankan perintah...",
    options: [
      "Convert to Curves (mengubah teks atau bentuk dasar menjadi kurva vektor)",
      "Menutup program CorelDRAW tanpa menyimpan",
      "Memperbesar tampilan canvas menjadi 400%",
      "Mengubah bahasa menu aplikasi"
    ],
    answer: 0,
    explain: "Ctrl+Q mengubah teks menjadi kurva vektor sehingga aman dikirim ke operator percetakan tanpa risiko font berubah."
  },
  {
    topic: "CorelDRAW",
    q: "Fitur CorelDRAW yang digunakan untuk memasukkan foto produk ke dalam bingkai bentuk tertentu (misalnya lingkaran atau kotak label kemasan) tanpa merusak foto aslinya adalah...",
    options: [
      "PowerClip Inside",
      "Zoom Tool (Z)",
      "Ungroup All",
      "Spell Check"
    ],
    answer: 0,
    explain: "PowerClip Inside menempatkan gambar atau objek ke dalam wadah (container) berbentuk khusus dan tetap bisa diedit sewaktu-waktu."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "contour",
    q: "Perhatikan ikon Contour Tool CorelDRAW 2022 di atas. Di percetakan stiker dan kemasan, tool ini sangat berguna untuk...",
    options: [
      "Membuat garis batas konsentris (misal garis offset luar stiker untuk potong die-cut)",
      "Menghapus seluruh warna di dokumen",
      "Mengukur berat kertas dalam satuan gram",
      "Mengubah file JPG menjadi dokumen teks"
    ],
    answer: 0,
    explain: "Contour Tool menghasilkan garis paralel ke dalam atau ke luar objek secara presisi, cocok untuk garis potong stiker atau border teks."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "vsd",
    q: "Perhatikan ikon Virtual Segment Delete di atas. Fungsi alat pada toolbox CorelDRAW 2022 ini adalah...",
    options: [
      "Menghapus segmen garis yang saling berpotongan secara cepat",
      "Menggandakan halaman kerja sebanyak 5 kali",
      "Mengisi warna gradasi pelangi pada teks",
      "Menampilkan pratinjau cetak layar penuh"
    ],
    answer: 0,
    explain: "Virtual Segment Delete menghapus bagian garis di antara dua titik perpotongan tanpa merusak sisa bentuk lainnya."
  },
  {
    topic: "CorelDRAW & Ikon",
    iconKey: "eyedropper",
    q: "Perhatikan ikon Color Eyedropper di atas. Fungsi utama ikon pipet pada CorelDRAW 2022 tersebut adalah...",
    options: [
      "Mengambil sampel warna persis dari objek atau foto referensi agar bisa diterapkan ke objek lain",
      "Memotong sudut kertas secara otomatis",
      "Membuat efek bayangan jatuh di belakang judul",
      "Mengunci posisi objek agar tidak bergeser"
    ],
    answer: 0,
    explain: "Color Eyedropper mengambil kode warna (CMYK/RGB) tepat dari gambar atau objek lain supaya warna desain seragam."
  },
  {
    topic: "CorelDRAW",
    q: "Pada CorelDRAW 2022, shortcut huruf 'P', tombol 'F12', dan tombol 'F4' berturut-turut berfungsi untuk...",
    options: [
      "Memusatkan objek ke tengah halaman (Center to Page), membuka dialog Outline Pen, dan Zoom All Objects",
      "Mencetak dokumen, menutup aplikasi, dan menghapus halaman",
      "Membuat lingkaran, membuat kotak, dan mengetik teks",
      "Mengelompokkan objek, memutar objek, dan menyalin warna"
    ],
    answer: 0,
    explain: "Shortcut P memusatkan objek ke tengah kertas, F12 membuka pengaturan garis tepi (Outline Pen), dan F4 menampilkan seluruh objek."
  }
];

const EXAM_QUESTION_COUNT = 25;
const EXAM_DURATION_SECONDS = 25 * 60;
const MAX_VIOLATIONS = 3;
const POINTS_PER_QUESTION = 100 / EXAM_QUESTION_COUNT;

const state = {
  activeAttemptId: "",
  lastFinishedEntry: null,
  studentUsername: "",
  studentName: "",
  studentClass: "",
  activeQuestions: [],
  currentIndex: 0,
  answers: [],
  secondsLeft: EXAM_DURATION_SECONDS,
  timerId: null,
  examActive: false,
  violations: 0,
  lastViolationAt: 0,
  ignoreCheatUntil: 0,
  suppressBlur: false
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function shuffleCopy(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Pilih 25 soal unik (tanpa duplikat) sekaligus acak posisi pilihan A/B/C/D
function buildRandomExamQuestions() {
  const picked = shuffleCopy(QUESTION_BANK).slice(0, EXAM_QUESTION_COUNT);
  return picked.map((item) => {
    const indexedOpts = item.options.map((text, idx) => ({
      text,
      isCorrect: idx === item.answer
    }));
    const shuffledOpts = shuffleCopy(indexedOpts);
    return {
      topic: item.topic,
      iconKey: item.iconKey || null,
      q: item.q,
      options: shuffledOpts.map((o) => o.text),
      answer: shuffledOpts.findIndex((o) => o.isCorrect),
      explain: item.explain
    };
  });
}

function switchTab(tabName) {
  if (state.examActive && tabName !== "ujian") {
    showCheatWarning("Tab materi dikunci selama ujian berlangsung.");
    return;
  }
  $$(".tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  $$(".tab-panel").forEach((panel) => {
    const active = panel.id === `tab-${tabName}`;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerDisplay() {
  const el = $("#timer-display");
  el.textContent = formatTime(Math.max(0, state.secondsLeft));
  el.classList.toggle("urgent", state.secondsLeft <= 180);
}

function startTimer() {
  stopTimer();
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    state.secondsLeft -= 1;
    updateTimerDisplay();
    if (state.secondsLeft <= 0) {
      finishExam(true, false);
    }
  }, 1000);
}

function renderQuestion() {
  const item = state.activeQuestions[state.currentIndex];
  const total = state.activeQuestions.length;
  const chosen = state.answers[state.currentIndex];
  const answeredCount = state.answers.filter((v) => v !== null).length;

  $("#q-counter").textContent = `Soal ${state.currentIndex + 1} / ${total}`;
  $("#q-topic").textContent = item.topic;
  $("#q-answered").textContent = `Terjawab ${answeredCount}/${total}`;
  const vBadge = $("#q-violations");
  vBadge.textContent = `Peringatan ${state.violations}/${MAX_VIOLATIONS}`;
  vBadge.classList.toggle("has-warn", state.violations > 0);

  const iconWrap = $("#q-icon-wrap");
  if (item.iconKey && COREL_ICONS[item.iconKey]) {
    iconWrap.innerHTML = `<span class="question-icon-svg" aria-hidden="true">${COREL_ICONS[item.iconKey]}</span><span class="question-icon-label">Ikon Tool CorelDRAW</span>`;
    iconWrap.hidden = false;
  } else {
    iconWrap.innerHTML = "";
    iconWrap.hidden = true;
  }

  $("#q-text").textContent = item.q;
  $("#progress-fill").style.width = `${(answeredCount / total) * 100}%`;

  const letters = ["A", "B", "C", "D"];
  const optionsEl = $("#q-options");
  optionsEl.innerHTML = "";

  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `option-btn${chosen === idx ? " selected" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(chosen === idx));

    const letterSpan = document.createElement("span");
    letterSpan.className = "opt-letter";
    letterSpan.textContent = letters[idx];

    const textSpan = document.createElement("span");
    textSpan.textContent = optText;

    btn.append(letterSpan, textSpan);
    btn.addEventListener("click", () => {
      state.answers[state.currentIndex] = idx;
      renderQuestion();
      renderDots();
    });
    optionsEl.appendChild(btn);
  });

  $("#btn-prev").disabled = state.currentIndex === 0;
  const isLast = state.currentIndex === total - 1;
  $("#btn-next").hidden = isLast;
  $("#btn-finish").hidden = !isLast;
}

function renderDots() {
  const dotsEl = $("#question-dots");
  dotsEl.innerHTML = "";

  state.activeQuestions.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dot-btn";
    if (state.answers[idx] !== null) btn.classList.add("answered");
    if (idx === state.currentIndex) btn.classList.add("current");
    btn.textContent = String(idx + 1);
    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      renderQuestion();
      renderDots();
    });
    dotsEl.appendChild(btn);
  });
}

function applyReviewFilter(filter) {
  $$(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
  $$("#review-list .review-item").forEach((card) => {
    card.hidden = filter === "wrong" && card.classList.contains("correct");
  });
}

function setExamLock(locked) {
  state.examActive = locked;
  document.body.classList.toggle("exam-locked", locked);
  if (!locked) {
    document.body.classList.remove("exam-blurred");
    $("#cheat-overlay").hidden = true;
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
}

function tryEnterFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen && !document.fullscreenElement) {
    state.ignoreCheatUntil = Date.now() + 900;
    el.requestFullscreen().catch(() => {});
  }
}

function showCheatWarning(reason) {
  document.body.classList.add("exam-blurred");
  $("#cheat-reason").textContent = reason;
  $("#cheat-count-text").textContent =
    `Peringatan: ${state.violations} / ${MAX_VIOLATIONS} (Jika mencapai ${MAX_VIOLATIONS}x, ujian otomatis selesai)`;
  $("#cheat-overlay").hidden = false;
  $("#btn-resume-exam").focus();
}

function recordViolation(reason) {
  if (!state.examActive || state.suppressBlur) return;
  const now = Date.now();
  if (now < state.ignoreCheatUntil || now - state.lastViolationAt < 1200) return;

  state.lastViolationAt = now;
  state.violations += 1;

  const vBadge = $("#q-violations");
  if (vBadge) {
    vBadge.textContent = `Peringatan ${state.violations}/${MAX_VIOLATIONS}`;
    vBadge.classList.add("has-warn");
  }

  if (state.violations >= MAX_VIOLATIONS) {
    finishExam(false, true);
    return;
  }

  showCheatWarning(reason);
}

function finishExam(isTimeout = false, isCheatLimit = false) {
  stopTimer();
  setExamLock(false);

  let correctCount = 0;
  const letters = ["A", "B", "C", "D"];
  const reviewEl = $("#review-list");
  reviewEl.innerHTML = "";

  state.activeQuestions.forEach((item, idx) => {
    const userAns = state.answers[idx];
    const isCorrect = userAns === item.answer;
    if (isCorrect) correctCount += 1;

    const div = document.createElement("div");
    div.className = `review-item ${isCorrect ? "correct" : "wrong"}`;

    const title = document.createElement("p");
    const titleStrong = document.createElement("strong");
    titleStrong.textContent = `${idx + 1}. ${item.q}`;
    title.appendChild(titleStrong);

    const yours = document.createElement("p");
    yours.textContent =
      userAns === null
        ? "Jawaban Anda: (Tidak dijawab)"
        : `Jawaban Anda: ${letters[userAns]}. ${item.options[userAns]}`;

    const right = document.createElement("p");
    right.append("Kunci Jawaban: ");
    const rightStrong = document.createElement("strong");
    rightStrong.textContent = `${letters[item.answer]}. ${item.options[item.answer]}`;
    right.appendChild(rightStrong);

    const exp = document.createElement("p");
    exp.className = "muted";
    exp.textContent = `Pembahasan: ${item.explain}`;

    div.append(title, yours, right, exp);
    reviewEl.appendChild(div);
  });

  const total = state.activeQuestions.length;
  const score = Math.round(correctCount * POINTS_PER_QUESTION);
  const wrongCount = total - correctCount;
  const usedSec = EXAM_DURATION_SECONDS - Math.max(0, state.secondsLeft);

  const stamp = $("#result-status");
  stamp.className = "stamp-badge";
  if (isCheatLimit) {
    stamp.textContent = "Dihentikan (Batas Peringatan)";
    stamp.classList.add("retry");
  } else if (isTimeout) {
    stamp.textContent = "Waktu Habis";
    stamp.classList.add(score >= 75 ? "pass" : "retry");
  } else if (score >= 75) {
    stamp.textContent = "Kompeten / Lulus";
    stamp.classList.add("pass");
  } else {
    stamp.textContent = "Perlu Belajar Lagi";
    stamp.classList.add("retry");
  }

  $("#result-score").textContent = String(score);
  $("#result-title").textContent = `Nilai ${state.studentName}`;
  $("#result-meta").textContent =
    `${state.studentClass} • Peringatan keluar tab/layar: ${state.violations}x`;
  $("#res-correct").textContent = String(correctCount);
  $("#res-wrong").textContent = String(wrongCount);
  $("#res-time").textContent = formatTime(usedSec);

  const resultEntry = {
    id: state.activeAttemptId || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    username: state.studentUsername,
    name: state.studentName,
    school: state.studentClass,
    correct: correctCount,
    total,
    score,
    violations: state.violations,
    duration: formatTime(usedSec),
    status: stamp.textContent,
    finishedAt: new Date().toLocaleString("id-ID")
  };
  state.lastFinishedEntry = resultEntry;
  saveExamResult(resultEntry);

  applyReviewFilter("all");
  $("#result-review-section").hidden = false;
  $("#exam-quiz").hidden = true;
  $("#exam-result").hidden = false;
  $("#copy-feedback").hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// SHA-256 pure-JS agar verifikasi password Admin tetap jalan di HTTP/LAN maupun HTTPS
function sha256Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const rrot = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);
  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i += 1) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i += 1) {
      const s0 = rrot(w[i - 15], 7) ^ rrot(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rrot(w[i - 2], 17) ^ rrot(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((x) => x.toString(16).padStart(8, "0")).join("");
}

function verifyAdminPassword(acc, input) {
  if (acc.passwordHash) return sha256Utf8(`doorenz-salt:${input}`) === acc.passwordHash;
  return acc.password === input;
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota/private mode restriction
  }
}

function loadExamResults() {
  return readJsonStorage(RESULTS_STORAGE_KEY, []);
}

function writeExamResults(list) {
  writeJsonStorage(RESULTS_STORAGE_KEY, list);
}

function saveExamResult(entry) {
  const list = loadExamResults();
  const existingIdx = list.findIndex((item) => item.id === entry.id);
  if (existingIdx >= 0) {
    list[existingIdx] = entry;
  } else {
    list.unshift(entry);
  }
  writeExamResults(list);
  postToGoogleSheets({ action: "saveResult", entry });
}

function postToGoogleSheets(payload) {
  if (!GOOGLE_SCRIPT_URL) return Promise.resolve(false);
  return fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    keepalive: true
  })
    .then((res) => res.ok)
    .catch(() => false);
}

async function syncFromGoogleSheets() {
  if (!GOOGLE_SCRIPT_URL) return false;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=getAll&t=${Date.now()}`, {
      signal: controller.signal
    });
    if (!res.ok) return false;
    const data = await res.json();
    if (!data || !data.ok) return false;
    if (Array.isArray(data.results)) writeExamResults(data.results);
    if (Array.isArray(data.accounts)) {
      writePklAccounts(data.accounts.length > 0 ? data.accounts : DEFAULT_PKL_ACCOUNTS);
    }
    if (Array.isArray(data.penilaian)) writePenilaianList(data.penilaian);
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function hasAttemptedExam(username) {
  const target = username.trim().toLowerCase();
  return loadExamResults().some((r) => (r.username || "").toLowerCase() === target);
}

function loadPklAccounts() {
  return readJsonStorage(PKL_ACCOUNTS_STORAGE_KEY, DEFAULT_PKL_ACCOUNTS);
}

function writePklAccounts(list) {
  writeJsonStorage(PKL_ACCOUNTS_STORAGE_KEY, list);
}

function loadPenilaianList() {
  return readJsonStorage(PENILAIAN_STORAGE_KEY, []);
}

function writePenilaianList(list) {
  writeJsonStorage(PENILAIAN_STORAGE_KEY, list);
}

function getPenilaianByUsername(username) {
  const target = (username || "").trim().toLowerCase();
  if (!target) return null;
  return loadPenilaianList().find((p) => (p.username || "").trim().toLowerCase() === target) || null;
}

function getPenilaianPredicate(nilai) {
  const n = Number(nilai || 0);
  if (n >= 90) return "A (Sangat Baik)";
  if (n >= 80) return "B (Baik)";
  if (n >= 70) return "C (Cukup)";
  return "D (Kurang)";
}

function calculatePenilaianMetrics(vals, scoreUjian) {
  const praktik =
    Number(vals.soft_skill || 0) * 0.20 +
    Number(vals.norma_pos_k3lh || 0) * 0.20 +
    Number(vals.kompetensi_teknis || 0) * 0.25 +
    Number(vals.alur_bisnis || 0) * 0.10 +
    Number(vals.kedisiplinan || 0) * 0.15 +
    Number(vals.ketelitian || 0) * 0.10;
  const praktikRounded = Math.round(praktik * 10) / 10;
  const cbt = Number(scoreUjian || 0);
  const nilaiAkhir = Math.round((praktik * 0.80 + cbt * 0.20) * 10) / 10;
  return {
    praktik: praktikRounded,
    cbt,
    nilai_akhir: nilaiAkhir,
    predikat: getPenilaianPredicate(nilaiAkhir)
  };
}

function getAttendanceStats(pen) {
  const totalHari = Math.max(0, Number(pen?.total_hari || 0));
  const sakit = Math.max(0, Number(pen?.sakit || 0));
  const izin = Math.max(0, Number(pen?.izin || 0));
  const alpa = Math.max(0, Number(pen?.alpa || 0));
  const hadir = totalHari > 0 ? Math.max(0, totalHari - sakit - izin - alpa) : 0;
  const fmtPct = (n) => (totalHari > 0 ? `${(Math.round((n / totalHari) * 1000) / 10).toFixed(1)}%` : "-");
  const fmtItem = (n) => (totalHari > 0 ? `${n} (${fmtPct(n)})` : String(n));
  return {
    totalHari,
    hadir,
    sakit,
    izin,
    alpa,
    hadirText: totalHari > 0 ? `${hadir} (${fmtPct(hadir)})` : "-",
    sakitText: fmtItem(sakit),
    izinText: fmtItem(izin),
    alpaText: fmtItem(alpa)
  };
}

function renderPklAccounts() {
  const list = loadPklAccounts();
  const tbody = $("#admin-pkl-tbody");
  tbody.innerHTML = "";
  $("#admin-pkl-empty").hidden = list.length > 0;
  $("#admin-pkl-wrap").hidden = list.length === 0;

  list.forEach((acc, idx) => {
    const tr = document.createElement("tr");
    [String(idx + 1), acc.username, acc.password, acc.name, acc.school].forEach((val) => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });

    const tdAct = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-del-row";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => {
      const updated = loadPklAccounts().filter((item) => item.username.toLowerCase() !== acc.username.toLowerCase());
      writePklAccounts(updated);
      postToGoogleSheets({ action: "deleteAccount", username: acc.username });
      renderPklAccounts();
    });
    tdAct.appendChild(delBtn);
    tr.appendChild(tdAct);
    tbody.appendChild(tr);
  });
}

function renderAdminPanel() {
  const list = loadExamResults();
  const total = list.length;
  const avg = total ? Math.round(list.reduce((s, r) => s + Number(r.score || 0), 0) / total) : 0;
  const passCount = list.filter((r) => Number(r.score || 0) >= 75).length;

  $("#adm-total").textContent = String(total);
  $("#adm-avg").textContent = String(avg);
  $("#adm-pass").textContent = String(passCount);

  const tbody = $("#admin-tbody");
  tbody.innerHTML = "";
  $("#admin-empty").hidden = total > 0;
  $("#admin-table-wrap").hidden = total === 0;

  list.forEach((row, idx) => {
    const tr = document.createElement("tr");
    const cells = [
      String(idx + 1),
      `${row.name} (${row.username})`,
      row.school,
      row.finishedAt || "-",
      `${row.correct}/${row.total}`,
      `${row.violations}x`,
      String(row.score)
    ];

    cells.forEach((val, colIdx) => {
      const td = document.createElement("td");
      if (colIdx === 6) td.className = "score-cell";
      td.textContent = val;
      tr.appendChild(td);
    });

    const tdStatus = document.createElement("td");
    const chip = document.createElement("span");
    const isPass = Number(row.score || 0) >= 75;
    chip.className = `status-chip ${isPass ? "pass" : "retry"}`;
    chip.textContent = row.status || (isPass ? "Kompeten" : "Perlu Belajar");
    tdStatus.appendChild(chip);
    tr.appendChild(tdStatus);

    const tdAct = document.createElement("td");
    tdAct.className = "no-print";
    const existingPenilaian = getPenilaianByUsername(row.username);
    const nilaiBtn = document.createElement("button");
    nilaiBtn.type = "button";
    nilaiBtn.className = `btn-nilai-row${existingPenilaian ? " graded" : ""}`;
    nilaiBtn.textContent = existingPenilaian ? `Nilai (${existingPenilaian.nilai_akhir})` : "Nilai PKL";
    nilaiBtn.addEventListener("click", () => openPenilaianModal(row.username));

    const certBtn = document.createElement("button");
    certBtn.type = "button";
    certBtn.className = "btn-cert-row";
    certBtn.textContent = "Sertifikat";
    certBtn.addEventListener("click", () => openCertificate(row, idx + 1));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn-del-row";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => {
      const updated = loadExamResults().filter((item) => item.id !== row.id);
      writeExamResults(updated);
      postToGoogleSheets({ action: "deleteResult", id: row.id });
      renderAdminPanel();
    });
    tdAct.append(nilaiBtn, certBtn, delBtn);
    tr.appendChild(tdAct);

    tbody.appendChild(tr);
  });
}

async function openAdminPanel() {
  setExamLock(false);
  renderAdminPanel();
  renderPklAccounts();
  $("#admin-pkl-msg").hidden = true;
  $("#exam-start").hidden = true;
  $("#exam-quiz").hidden = true;
  $("#exam-result").hidden = true;
  $("#admin-panel").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });

  const statusEl = $("#admin-sync-status");
  if (!GOOGLE_SCRIPT_URL) {
    statusEl.textContent = "Mode lokal (localStorage). Menghapus baris nilai siswa akan mengizinkan akun tersebut ujian ulang 1x.";
    return;
  }

  statusEl.textContent = "Menyinkronkan data dari Google Sheets...";
  const ok = await syncFromGoogleSheets();
  if (ok) {
    renderAdminPanel();
    renderPklAccounts();
    statusEl.textContent = "Terhubung ke Google Sheets (data nilai & akun PKL tersinkron otomatis).";
  } else {
    statusEl.textContent = "Gagal terhubung ke Google Sheets (menampilkan cache lokal sementara).";
  }
}

function resetExam() {
  stopTimer();
  setExamLock(false);
  state.activeAttemptId = "";
  state.activeQuestions = [];
  state.currentIndex = 0;
  state.answers = [];
  state.secondsLeft = EXAM_DURATION_SECONDS;
  state.violations = 0;

  $("#exam-result").hidden = true;
  $("#exam-quiz").hidden = true;
  $("#admin-panel").hidden = true;
  $("#exam-start").hidden = false;
  $("#login-password").value = "";
  $("#login-error").hidden = true;
}

// Render ikon CorelDRAW pada tab Kisi-Kisi dari satu sumber COREL_ICONS
$$("[data-corel-icon]").forEach((slot) => {
  const svg = COREL_ICONS[slot.dataset.corelIcon];
  if (svg) slot.innerHTML = svg;
});

// Navigation & Accordion Controls
$$(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

$$("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.jump));
});

$("#btn-expand-all").addEventListener("click", () => {
  $$("#kisi-accordion details").forEach((d) => { d.open = true; });
});

$("#btn-collapse-all").addEventListener("click", () => {
  $$("#kisi-accordion details").forEach((d) => { d.open = false; });
});

// Quiz Events (Login-only, tanpa pendaftaran mandiri)
$("#start-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = $("#login-username").value.trim().toLowerCase();
  const password = $("#login-password").value;
  const errEl = $("#login-error");
  const submitBtn = $("#btn-login-submit");

  const adminAcc = ADMIN_ACCOUNTS.find(
    (acc) => acc.username.toLowerCase() === username && verifyAdminPassword(acc, password)
  );
  if (adminAcc) {
    errEl.hidden = true;
    $("#login-password").value = "";
    openAdminPanel();
    return;
  }

  if (GOOGLE_SCRIPT_URL) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Memeriksa akun...";
    await syncFromGoogleSheets();
    submitBtn.disabled = false;
    submitBtn.textContent = "Masuk";
  }

  const account = loadPklAccounts().find(
    (acc) => acc.username.toLowerCase() === username && acc.password === password
  );

  if (!account) {
    errEl.textContent = "Username atau password salah. Hubungi pembimbing untuk mendapatkan akun.";
    errEl.hidden = false;
    return;
  }

  if (hasAttemptedExam(account.username)) {
    const results = loadExamResults();
    let idx = -1;
    for (let i = results.length - 1; i >= 0; i--) {
      if ((results[i].username || "").toLowerCase() === account.username.toLowerCase()) {
        idx = i;
        break;
      }
    }
    const entry = results[idx];
    const stamp = $("#result-status");
    const scoreVal = Number(entry.score || 0);
    const totalQ = Number(entry.total || EXAM_QUESTION_COUNT);
    const correctVal = Number(entry.correct || 0);
    stamp.className = `stamp-badge ${scoreVal >= 75 ? "pass" : "retry"}`;
    stamp.textContent = entry.status || (scoreVal >= 75 ? "Kompeten / Lulus" : "Perlu Belajar Lagi");

    $("#result-score").textContent = String(scoreVal);
    $("#result-title").textContent = `Nilai ${entry.name || account.name}`;
    $("#result-meta").textContent =
      `${entry.school || account.school} • Peringatan keluar tab/layar: ${entry.violations ?? 0}x`;
    $("#res-correct").textContent = String(correctVal);
    $("#res-wrong").textContent = String(Math.max(0, totalQ - correctVal));
    $("#res-time").textContent = entry.duration || "00:00";

    state.lastFinishedEntry = entry;
    state.studentUsername = account.username;
    state.studentName = entry.name || account.name;
    state.studentClass = entry.school || account.school;
    $("#login-password").value = "";
    errEl.hidden = true;

    $("#result-review-section").hidden = true;
    $("#copy-feedback").hidden = true;
    $("#exam-start").hidden = true;
    $("#exam-quiz").hidden = true;
    $("#admin-panel").hidden = true;
    $("#exam-result").hidden = false;
    openCertificate(entry, idx >= 0 ? idx + 1 : 1);
    return;
  }

  errEl.hidden = true;
  state.activeAttemptId = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  state.studentUsername = account.username;
  state.studentName = account.name;
  state.studentClass = account.school;
  $("#login-password").value = "";

  state.activeQuestions = buildRandomExamQuestions();
  state.currentIndex = 0;
  state.answers = Array(state.activeQuestions.length).fill(null);
  state.secondsLeft = EXAM_DURATION_SECONDS;
  state.violations = 0;
  state.lastViolationAt = 0;

  saveExamResult({
    id: state.activeAttemptId,
    username: state.studentUsername,
    name: state.studentName,
    school: state.studentClass,
    correct: 0,
    total: state.activeQuestions.length,
    score: 0,
    violations: 0,
    duration: "00:00",
    status: "Sedang / Terputus",
    finishedAt: new Date().toLocaleString("id-ID")
  });

  $("#exam-start").hidden = true;
  $("#exam-result").hidden = true;
  $("#admin-panel").hidden = true;
  $("#exam-quiz").hidden = false;

  setExamLock(true);
  tryEnterFullscreen();
  renderQuestion();
  renderDots();
  startTimer();
});

$("#admin-add-pkl-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = $("#new-pkl-user").value.trim().toLowerCase().replace(/\s+/g, "");
  const password = $("#new-pkl-pass").value;
  const name = $("#new-pkl-name").value.trim();
  const school = $("#new-pkl-school").value.trim();
  const msgEl = $("#admin-pkl-msg");

  if (!username || !password || !name || !school) {
    msgEl.className = "admin-pkl-msg err";
    msgEl.textContent = "Semua kolom (username, password, nama, kelas/sekolah) wajib diisi.";
    msgEl.hidden = false;
    return;
  }

  const isReserved = ADMIN_ACCOUNTS.some((a) => a.username.toLowerCase() === username);
  const existing = loadPklAccounts();
  const isDuplicate = existing.some((a) => a.username.toLowerCase() === username);

  if (isReserved || isDuplicate) {
    msgEl.className = "admin-pkl-msg err";
    msgEl.textContent = `Username "${username}" sudah terpakai. Gunakan username lain.`;
    msgEl.hidden = false;
    return;
  }

  const newAcc = { username, password, name, school };
  existing.push(newAcc);
  writePklAccounts(existing);
  postToGoogleSheets({ action: "addAccount", account: newAcc });
  renderPklAccounts();
  $("#admin-add-pkl-form").reset();
  msgEl.className = "admin-pkl-msg ok";
  msgEl.textContent = `Akun anak PKL "${name}" (${username}) berhasil ditambahkan.`;
  msgEl.hidden = false;
});

$("#btn-admin-refresh").addEventListener("click", () => {
  openAdminPanel();
});

$("#btn-admin-print").addEventListener("click", () => {
  $("#print-date").textContent = `Dicetak pada: ${new Date().toLocaleString("id-ID")}`;
  window.print();
});

$("#btn-admin-clear").addEventListener("click", () => {
  if (loadExamResults().length === 0) return;
  if (window.confirm("Hapus seluruh data nilai ujian?")) {
    writeExamResults([]);
    postToGoogleSheets({ action: "clearResults" });
    renderAdminPanel();
  }
});

$("#btn-admin-logout").addEventListener("click", resetExam);

$("#btn-prev").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
    renderDots();
  }
});

$("#btn-next").addEventListener("click", () => {
  if (state.currentIndex < state.activeQuestions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    renderDots();
  }
});

$("#btn-finish").addEventListener("click", () => {
  const unanswered = state.answers.filter((v) => v === null).length;
  if (unanswered > 0) {
    state.suppressBlur = true;
    const ok = window.confirm(
      `Masih ada ${unanswered} soal yang belum dijawab. Tetap selesaikan ujian sekarang?`
    );
    state.suppressBlur = false;
    state.ignoreCheatUntil = Date.now() + 400;
    if (!ok) return;
  }
  finishExam(false, false);
});

$("#btn-resume-exam").addEventListener("click", () => {
  $("#cheat-overlay").hidden = true;
  document.body.classList.remove("exam-blurred");
  tryEnterFullscreen();
});

// Anti-Cheat Browser Guards (Active only during exam)
document.addEventListener("visibilitychange", () => {
  if (state.examActive && document.hidden) {
    recordViolation("Terdeteksi berpindah tab atau meminimalkan browser.");
  }
});

window.addEventListener("blur", () => {
  if (state.examActive && !state.suppressBlur) {
    recordViolation("Terdeteksi membuka aplikasi atau jendela lain.");
  }
});

document.addEventListener("fullscreenchange", () => {
  if (state.examActive && !document.fullscreenElement) {
    recordViolation("Terdeteksi keluar dari mode layar penuh.");
  }
});

["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (state.examActive) e.preventDefault();
  });
});

document.addEventListener("keydown", (e) => {
  if (!state.examActive) return;

  if (e.key === "PrintScreen") {
    e.preventDefault();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("").catch(() => {});
    }
    recordViolation("Percobaan tangkapan layar (PrintScreen) tidak diizinkan.");
    return;
  }

  const key = e.key.toLowerCase();
  const blockedCombo =
    e.key === "F12" ||
    ((e.ctrlKey || e.metaKey) && ["c", "x", "a", "u", "s", "p"].includes(key)) ||
    ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c", "s"].includes(key));

  if (blockedCombo) {
    e.preventDefault();
  }
});

$("#btn-retry").addEventListener("click", resetExam);

$$(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyReviewFilter(btn.dataset.filter));
});

$("#btn-copy-wa").addEventListener("click", async () => {
  const score = $("#result-score").textContent;
  const correct = $("#res-correct").textContent;
  const duration = $("#res-time").textContent;
  const total = state.activeQuestions.length;
  const text =
    `*HASIL UJIAN PKL - DOOREN'Z PERCETAKAN SAMARINDA*\n` +
    `Nama: ${state.studentName} (${state.studentUsername})\n` +
    `Kelas/Sekolah: ${state.studentClass}\n` +
    `Benar: ${correct} / ${total} soal (${duration})\n` +
    `Peringatan Keluar Tab/Layar: ${state.violations}x\n` +
    `Skor Akhir: *${score} / 100*`;

  try {
    await navigator.clipboard.writeText(text);
    $("#copy-feedback").hidden = false;
  } catch {
    window.prompt("Salin teks hasil ujian di bawah ini:", text);
  }
});

// Template Sertifikat Siswa (Tema Hijau Tua & Emas)
function getCertPredicate(score) {
  const n = Number(score || 0);
  if (n >= 90) return "Sangat Baik";
  if (n >= 75) return "Baik";
  if (n >= 60) return "Cukup";
  return "Partisipasi";
}

// Generator QR Code SVG murni JS (ISO 18004 Byte Mode, Level M, Versi 1-6)
// [size, totalDataCap, numBlocks, blockDataLen, eccPerBlock, alignCoords]
const QR_V_SPEC = [
  null,
  [21, 16, 1, 16, 10, []],
  [25, 28, 1, 28, 16, [6, 18]],
  [29, 44, 1, 44, 26, [6, 22]],
  [33, 64, 2, 32, 18, [6, 26]],
  [37, 86, 2, 43, 24, [6, 30]],
  [41, 108, 4, 27, 16, [6, 34]]
];

const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
})();

function qrPolyMul(a, b) {
  const out = new Uint8Array(a.length + b.length - 1);
  for (let i = 0; i < a.length; i += 1) {
    for (let j = 0; j < b.length; j += 1) {
      out[i + j] ^= a[i] && b[j] ? QR_GF_EXP[QR_GF_LOG[a[i]] + QR_GF_LOG[b[j]]] : 0;
    }
  }
  return out;
}

function qrRsEcc(data, eccLen) {
  let gen = new Uint8Array([1]);
  for (let i = 0; i < eccLen; i += 1) gen = qrPolyMul(gen, new Uint8Array([1, QR_GF_EXP[i]]));
  const res = new Uint8Array(data.length + eccLen);
  res.set(data);
  for (let i = 0; i < data.length; i += 1) {
    const coef = res[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j] ^= QR_GF_EXP[QR_GF_LOG[gen[j]] + QR_GF_LOG[coef]];
      }
    }
  }
  return res.slice(data.length);
}

function generateQrMatrix(text) {
  const bytes = new TextEncoder().encode(text);
  let ver = 1;
  while (ver <= 6 && bytes.length + 2 > QR_V_SPEC[ver][1]) ver += 1;
  if (ver > 6) ver = 6;

  const [size, dataCap, blocks, blkLen, eccEach, align] = QR_V_SPEC[ver];
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  bytes.forEach((b) => pushBits(b, 8));
  pushBits(0, Math.min(4, dataCap * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const dataBytes = new Uint8Array(dataCap);
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j += 1) v = (v << 1) | bits[i + j];
    dataBytes[i >> 3] = v;
  }
  for (let i = bits.length >> 3, p = 0; i < dataCap; i += 1, p ^= 1) {
    dataBytes[i] = p ? 0x11 : 0xec;
  }

  const dBlocks = [];
  const eBlocks = [];
  for (let b = 0; b < blocks; b += 1) {
    const slice = dataBytes.slice(b * blkLen, (b + 1) * blkLen);
    dBlocks.push(slice);
    eBlocks.push(qrRsEcc(slice, eccEach));
  }
  const stream = [];
  for (let i = 0; i < blkLen; i += 1) dBlocks.forEach((b) => stream.push(b[i]));
  for (let i = 0; i < eccEach; i += 1) eBlocks.forEach((b) => stream.push(b[i]));

  const mat = Array.from({ length: size }, () => Array(size).fill(null));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));
  const setMod = (r, c, val) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = val;
      reserved[r][c] = true;
    }
  };
  const drawFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const dark = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setMod(r0 + r, c0 + c, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  if (align.length === 2) {
    const ar = align[1];
    const ac = align[1];
    for (let r = -2; r <= 2; r += 1) {
      for (let c = -2; c <= 2; c += 1) {
        setMod(ar + r, ac + c, Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0));
      }
    }
  }
  for (let i = 8; i < size - 8; i += 1) {
    setMod(6, i, i % 2 === 0);
    setMod(i, 6, i % 2 === 0);
  }
  setMod(size - 8, 8, true);

  // Cadangkan area format info
  for (let i = 0; i < 9; i += 1) {
    if (!reserved[8][i]) reserved[8][i] = true;
    if (!reserved[i][8]) reserved[i][8] = true;
  }
  for (let i = 0; i < 8; i += 1) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  let bitIdx = 0;
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col -= 1;
    for (let i = 0; i < size; i += 1) {
      const r = up ? size - 1 - i : i;
      for (let dc = 0; dc < 2; dc += 1) {
        const c = col - dc;
        if (!reserved[r][c]) {
          const byteVal = stream[bitIdx >> 3] || 0;
          const bitVal = ((byteVal >> (7 - (bitIdx & 7))) & 1) === 1;
          mat[r][c] = bitVal ^ ((r + c) % 2 === 0); // Mask 0
          bitIdx += 1;
        }
      }
    }
    up = !up;
  }

  // Format info Level M (00) + Mask 0 (000) -> BCH + mask 0x5412 = 0x5412
  const fmt = 0x5412;
  const fCoords1 = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
  ];
  const fCoords2 = [
    [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8],
    [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]
  ];
  for (let i = 0; i < 15; i += 1) {
    const bit = ((fmt >> (14 - i)) & 1) === 1;
    mat[fCoords1[i][0]][fCoords1[i][1]] = bit;
    mat[fCoords2[i][0]][fCoords2[i][1]] = bit;
  }
  return mat;
}

function renderQrSvg(text) {
  const mat = generateQrMatrix(text);
  const n = mat.length;
  const pad = 2;
  const vb = n + pad * 2;
  let rects = `<rect width="${vb}" height="${vb}" rx="1.5" fill="#ffffff" stroke="#c99b32" stroke-width="0.45"/>`;
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (mat[r][c]) rects += `<rect x="${c + pad}" y="${r + pad}" width="1" height="1" fill="#093521"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges">${rects}</svg>`;
}

const CUSTOM_CERT_NUMBERS = {
  pretest02: "005.XII/04-DRZ.026",
  pretest07: "007.XII/04-DRZ.026",
  pretest01: "008.XII/04-DRZ.026",
  pretest03: "009.XII/04-DRZ.026",
  pretest05: "010.XII/04-DRZ.026",
  pretest04: "011.XII/04-DRZ.026"
};

function getCertificateNumber(entry, seqNum = 1) {
  const uname = (entry?.username || "").trim().toLowerCase();
  if (uname && CUSTOM_CERT_NUMBERS[uname]) return CUSTOM_CERT_NUMBERS[uname];
  const nextNum = Math.max(12, Number(seqNum) + 5);
  return `${String(nextNum).padStart(3, "0")}.XII/04-DRZ.026`;
}

function formatExamDate(finishedAt) {
  let dt = null;
  if (typeof finishedAt === "string" && finishedAt.trim()) {
    const idMatch = finishedAt.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (idMatch) {
      dt = new Date(Number(idMatch[3]), Number(idMatch[2]) - 1, Number(idMatch[1]));
    } else {
      const parsed = new Date(finishedAt);
      if (!Number.isNaN(parsed.getTime())) dt = parsed;
    }
  }
  if (!dt) dt = new Date();
  return dt.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function openCertificate(entry, seqNum = 1) {
  if (!entry) return;
  const defaultNo = getCertificateNumber(entry, seqNum);
  const dateStr = formatExamDate(entry.finishedAt);
  const pen = getPenilaianByUsername(entry.username);
  const cbtScore = Number(entry.score ?? 0);
  const calc = pen ? calculatePenilaianMetrics(pen, cbtScore) : null;
  const frontScore = calc ? calc.nilai_akhir : cbtScore;

  $("#cert-number").textContent = `No: ${defaultNo}`;
  $("#cert-toolbar-no").textContent = `No: ${defaultNo}`;
  $("#cert-toolbar-name").textContent = entry.name || "-";
  $("#cert-name").textContent = entry.name || "-";
  $("#cert-school").textContent = entry.school || "-";
  $("#cert-score").textContent = String(frontScore);
  $("#cert-predicate").textContent = getCertPredicate(frontScore);
  $("#cert-date").textContent = `Samarinda, ${dateStr}`;
  $("#cert-signer-display").textContent = "David Laksono";

  const publicUrl = `https://ujian-pkl-rho.vercel.app/?cert=${defaultNo}`;
  const qrWrap = $("#cert-qr-wrap");
  if (qrWrap) {
    qrWrap.innerHTML = renderQrSvg(publicUrl);
    qrWrap.title = publicUrl;
  }

  // Isi Halaman 2 (Belakang Sertifikat: Transkrip Nilai PKL + CBT)
  $("#cert-back-name").textContent = entry.name || "-";
  $("#cert-back-school").textContent = entry.school || "-";
  $("#cert-back-date").textContent = dateStr;

  if (pen && calc) {
    const pt = (val, totalWeight) => (Math.round(Number(val || 0) * totalWeight * 10) / 10).toFixed(1);
    $("#cb-soft").textContent = String(pen.soft_skill ?? 0);
    $("#cb-soft-pt").textContent = pt(pen.soft_skill, 0.16);
    $("#cb-norma").textContent = String(pen.norma_pos_k3lh ?? 0);
    $("#cb-norma-pt").textContent = pt(pen.norma_pos_k3lh, 0.16);
    $("#cb-teknis").textContent = String(pen.kompetensi_teknis ?? 0);
    $("#cb-teknis-pt").textContent = pt(pen.kompetensi_teknis, 0.20);
    $("#cb-bisnis").textContent = String(pen.alur_bisnis ?? 0);
    $("#cb-bisnis-pt").textContent = pt(pen.alur_bisnis, 0.08);
    $("#cb-disiplin").textContent = String(pen.kedisiplinan ?? 0);
    $("#cb-disiplin-pt").textContent = pt(pen.kedisiplinan, 0.12);
    $("#cb-teliti").textContent = String(pen.ketelitian ?? 0);
    $("#cb-teliti-pt").textContent = pt(pen.ketelitian, 0.08);
    $("#cb-praktik").textContent = String(calc.praktik);
    $("#cb-praktik-pt").textContent = pt(calc.praktik, 0.80);
    $("#cb-cbt").textContent = String(cbtScore);
    $("#cb-cbt-pt").textContent = pt(cbtScore, 0.20);
    $("#cb-akhir").textContent = String(calc.nilai_akhir);
    $("#cb-predikat").textContent = calc.predikat;
    const att = getAttendanceStats(pen);
    $("#cb-total-hari").textContent = att.totalHari > 0 ? `${att.totalHari} hr` : "-";
    $("#cb-hadir").textContent = att.hadirText;
    $("#cb-sakit").textContent = att.sakitText;
    $("#cb-izin").textContent = att.izinText;
    $("#cb-alpa").textContent = att.alpaText;
    $("#cb-desc").textContent = `Catatan Pembimbing: ${pen.deskripsi || "-"}`;
  } else {
    [
      "#cb-soft", "#cb-soft-pt", "#cb-norma", "#cb-norma-pt",
      "#cb-teknis", "#cb-teknis-pt", "#cb-bisnis", "#cb-bisnis-pt",
      "#cb-disiplin", "#cb-disiplin-pt", "#cb-teliti", "#cb-teliti-pt",
      "#cb-praktik", "#cb-praktik-pt"
    ].forEach((id) => {
      $(id).textContent = "-";
    });
    $("#cb-cbt").textContent = String(cbtScore);
    $("#cb-cbt-pt").textContent = (Math.round(cbtScore * 0.2 * 10) / 10).toFixed(1);
    $("#cb-akhir").textContent = "-";
    $("#cb-predikat").textContent = "Belum Dinilai";
    $("#cb-total-hari").textContent = "-";
    $("#cb-hadir").textContent = "-";
    $("#cb-sakit").textContent = "0";
    $("#cb-izin").textContent = "0";
    $("#cb-alpa").textContent = "0";
    $("#cb-desc").textContent = "Catatan Pembimbing: Menunggu input penilaian praktik lapangan.";
  }

  $("#cert-overlay").hidden = false;
  $("#btn-cert-print").focus();
}

function closeCertificate() {
  $("#cert-overlay").hidden = true;
}

$("#btn-view-cert").addEventListener("click", () => {
  const results = loadExamResults();
  const idx = state.lastFinishedEntry
    ? results.findIndex((r) => r.id && r.id === state.lastFinishedEntry.id)
    : -1;
  openCertificate(state.lastFinishedEntry, idx >= 0 ? idx + 1 : results.length || 1);
});

$("#btn-cert-close").addEventListener("click", closeCertificate);

$("#btn-cert-print").addEventListener("click", () => {
  let pageStyle = $("#cert-page-style");
  if (!pageStyle) {
    pageStyle = document.createElement("style");
    pageStyle.id = "cert-page-style";
    pageStyle.textContent = "@media print { @page { size: A4 landscape; margin: 0; } }";
    document.head.appendChild(pageStyle);
  }
  document.body.classList.add("printing-cert");
  requestAnimationFrame(() => window.print());
});

window.addEventListener("afterprint", () => {
  document.body.classList.remove("printing-cert");
  const pageStyle = $("#cert-page-style");
  if (pageStyle) pageStyle.remove();
});

function loadImageAsync(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function svgElementToImage(svgEl, width, height) {
  const clone = svgEl.cloneNode(true);
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  if (width) clone.setAttribute("width", String(width));
  if (height) clone.setAttribute("height", String(height));
  const xml = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  return loadImageAsync(url).finally(() => URL.revokeObjectURL(url));
}

function triggerCanvasPngDownload(canvas, filename) {
  return new Promise((resolve) => {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          resolve();
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = filename;
        link.href = url;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        resolve();
      }, "image/png");
    } else {
      const link = document.createElement("a");
      link.download = filename;
      link.href = canvas.toDataURL("image/png");
      link.click();
      resolve();
    }
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(ctx, text, cx, startY, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  let line = "";
  let y = startY;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, cx, y);
  return y;
}

async function downloadCertificatePng() {
  const btn = $("#btn-cert-download");
  btn.disabled = true;
  btn.textContent = "Menyiapkan...";
  try {
    const SCALE = 2; // 3840x2712 (~328 DPI A4 landscape — kualitas cetak HD)
    const W = 1920;
    const H = 1356;
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // 1. Latar SVG lengkungan hijau tua & emas (dirender native 4K)
    const bgSvg = $(".cert-bg-svg");
    if (bgSvg) {
      const bgImg = await svgElementToImage(bgSvg, W * SCALE, H * SCALE);
      ctx.drawImage(bgImg, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#fbfaf5";
      ctx.fillRect(0, 0, W, H);
    }

    // 2. Logo Dooren'z di tengah atas
    try {
      const logoImg = await loadImageAsync("logo-doorenz.jpg");
      const lx = W / 2;
      const ly = 122;
      const lr = 56;
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.clip();
      ctx.drawImage(logoImg, lx - lr, ly - lr, lr * 2, lr * 2);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(lx, ly, lr, 0, Math.PI * 2);
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#0d442b";
      ctx.stroke();
    } catch {
      // Abaikan jika logo gagal dimuat pada mode file://
    }

    // 3. Header Perusahaan & Nomor Sertifikat
    ctx.textAlign = "center";
    ctx.fillStyle = "#0d442b";
    ctx.font = "800 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("DOOREN'Z PERCETAKAN SAMARINDA", W / 2, 214);
    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Jl. Bukit Salam Gg. Anugrah • Samarinda, Kalimantan Timur", W / 2, 246);

    const certNoText = $("#cert-number").textContent.trim();
    ctx.font = "700 20px Consolas, monospace";
    const noW = Math.max(260, ctx.measureText(certNoText).width + 44);
    drawRoundedRect(ctx, W - 110 - noW, 66, noW, 44, 22);
    ctx.fillStyle = "rgba(251, 250, 245, 0.92)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(201, 155, 50, 0.75)";
    ctx.stroke();
    ctx.fillStyle = "#0d442b";
    ctx.fillText(certNoText, W - 110 - noW / 2, 95);

    // 4. Judul SERTIFIKAT & Pita Swallowtail UJI KOMPETENSI (dinaikkan agar area TTD lega)
    ctx.fillStyle = "#093521";
    ctx.font = "700 94px Georgia, 'Times New Roman', serif";
    ctx.fillText("SERTIFIKAT", W / 2, 344);

    const ribW = 420;
    const ribH = 54;
    const ribX = W / 2 - ribW / 2;
    const ribY = 372;
    ctx.strokeStyle = "#c99b32";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 540, ribY + ribH / 2);
    ctx.lineTo(ribX - 24, ribY + ribH / 2);
    ctx.moveTo(ribX + ribW + 24, ribY + ribH / 2);
    ctx.lineTo(W / 2 + 540, ribY + ribH / 2);
    ctx.stroke();

    ctx.fillStyle = "#c99b32";
    [W / 2 - 540, W / 2 + 540].forEach((dx) => {
      ctx.beginPath();
      ctx.arc(dx, ribY + ribH / 2, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.beginPath();
    ctx.moveTo(ribX, ribY);
    ctx.lineTo(ribX + ribW, ribY);
    ctx.lineTo(ribX + ribW - 18, ribY + ribH / 2);
    ctx.lineTo(ribX + ribW, ribY + ribH);
    ctx.lineTo(ribX, ribY + ribH);
    ctx.lineTo(ribX + 18, ribY + ribH / 2);
    ctx.closePath();
    ctx.fillStyle = "#0d442b";
    ctx.fill();
    ctx.strokeStyle = "#e7cc7f";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#fdfcf7";
    ctx.font = "800 25px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("UJI KOMPETENSI", W / 2, ribY + 36);

    // 5. Penerima, Sekolah, & Deskripsi
    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Diberikan kepada:", W / 2, 478);

    const recipientName = $("#cert-name").textContent.trim();
    ctx.fillStyle = "#072c1b";
    ctx.font = "700 66px Georgia, 'Times New Roman', serif";
    ctx.fillText(recipientName, W / 2, 558);
    const nameLineW = Math.max(460, Math.min(920, ctx.measureText(recipientName).width + 120));
    ctx.strokeStyle = "#c99b32";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameLineW / 2, 580);
    ctx.lineTo(W / 2 + nameLineW / 2, 580);
    ctx.stroke();

    ctx.fillStyle = "#166534";
    ctx.font = "700 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText($("#cert-school").textContent.trim(), W / 2, 626);

    ctx.fillStyle = "#213d2f";
    ctx.font = "500 25px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    const desc = "Telah mengikuti dan menyelesaikan ujian kompetensi bidang Operasional Percetakan, Helper Produksi, Desain Grafis, Pra-Cetak, & CorelDRAW yang diselenggarakan oleh Dooren'z Percetakan Samarinda dengan perolehan hasil:";
    drawWrappedText(ctx, desc, W / 2, 682, 1240, 36);

    // 6. Kotak Metrik Skor & Predikat
    const boxW = 620;
    const boxH = 112;
    const boxX = W / 2 - boxW / 2;
    const boxY = 786;
    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 18);
    ctx.fillStyle = "#093521";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#c99b32";
    ctx.stroke();

    const metrics = [
      ["SKOR AKHIR", $("#cert-score").textContent.trim()],
      ["PREDIKAT", $("#cert-predicate").textContent.trim()]
    ];
    metrics.forEach(([lbl, val], idx) => {
      const mx = boxX + (boxW / 2) * (idx + 0.5);
      ctx.fillStyle = "#e8d08b";
      ctx.font = "700 19px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillText(lbl, mx, boxY + 42);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 32px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillText(val, mx, boxY + 84);
    });

    // 7. QR Code (Kiri) & Tanda Tangan Pimpinan (Kanan) dengan ruang TTD lega
    const sealSvg = $("#cert-qr-wrap svg");
    if (sealSvg) {
      const sealImg = await svgElementToImage(sealSvg, 204 * SCALE, 204 * SCALE);
      ctx.drawImage(sealImg, 270, 1020, 204, 204);
    }

    const rightX = W - 430;
    const rightName = $("#cert-signer-display").textContent.trim();

    ctx.fillStyle = "#213d2f";
    ctx.font = "600 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText($("#cert-date").textContent.trim(), rightX, 976);

    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Pimpinan", rightX, 1012);

    ctx.fillStyle = "#093521";
    ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText(rightName, rightX, 1188);

    const rightW = ctx.measureText(rightName).width;
    ctx.strokeStyle = "#093521";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rightX - rightW / 2, 1197);
    ctx.lineTo(rightX + rightW / 2, 1197);
    ctx.stroke();

    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Dooren'z Percetakan Samarinda", rightX, 1228);

    try {
      const ttdDavid = await loadImageAsync("ttd-david.png");
      const ttdH = 196;
      const ttdW = (ttdDavid.width / ttdDavid.height) * ttdH;
      ctx.drawImage(ttdDavid, rightX - ttdW / 2, 1022, ttdW, ttdH);
    } catch {
      // Abaikan jika gambar ttd gagal dimuat
    }

    const safeName = recipientName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "peserta";
    await triggerCanvasPngDownload(canvas, `Sertifikat-PKL-${safeName}.png`);
  } finally {
    btn.disabled = false;
    btn.textContent = "Download PNG (Depan)";
  }
}

async function downloadCertificateBackPng() {
  const btn = $("#btn-cert-download-back");
  btn.disabled = true;
  btn.textContent = "Menyiapkan...";
  try {
    const SCALE = 2; // 3840x2712 (~328 DPI A4 landscape — kualitas cetak HD)
    const W = 1920;
    const H = 1356;
    const canvas = document.createElement("canvas");
    canvas.width = W * SCALE;
    canvas.height = H * SCALE;
    const ctx = canvas.getContext("2d");
    ctx.scale(SCALE, SCALE);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const backSvg = $("#cert-back-sheet .cert-bg-svg");
    if (backSvg) {
      const bgImg = await svgElementToImage(backSvg, W * SCALE, H * SCALE);
      ctx.drawImage(bgImg, 0, 0, W, H);
    } else {
      ctx.fillStyle = "#fbfaf5";
      ctx.fillRect(0, 0, W, H);
    }

    // Header
    ctx.textAlign = "left";
    ctx.fillStyle = "#9e741c";
    ctx.font = "800 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("DAFTAR NILAI PRAKTIK KERJA LAPANGAN (PKL)", 110, 118);
    ctx.fillStyle = "#093521";
    ctx.font = "800 34px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("DOOREN'Z PERCETAKAN SAMARINDA", 110, 162);

    ctx.strokeStyle = "#c99b32";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(110, 186);
    ctx.lineTo(W - 110, 186);
    ctx.stroke();

    // Info Siswa
    drawRoundedRect(ctx, 110, 214, W - 220, 96, 16);
    ctx.fillStyle = "#f3f7f4";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cfe0d5";
    ctx.stroke();

    const infoCols = [
      ["Nama Peserta:", $("#cert-back-name").textContent.trim()],
      ["Kelas / Sekolah:", $("#cert-back-school").textContent.trim()],
      ["Tanggal Penilaian:", $("#cert-back-date").textContent.trim()]
    ];
    ctx.textAlign = "left";
    infoCols.forEach(([lbl, val], i) => {
      const ix = 140 + i * 560;
      ctx.fillStyle = "#3f5e4e";
      ctx.font = "500 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillText(lbl, ix, 252);
      ctx.fillStyle = "#093521";
      ctx.font = "700 24px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillText(val, ix, 288);
    });

    // Tabel Nilai (5 kolom: No, Komponen & Indikator, Bobot, Nilai, Poin)
    const rows = [
      ["1", "Soft Skill Dunia Kerja (Komunikasi, tim, inisiatif & etika)", "16%", $("#cb-soft").textContent.trim(), $("#cb-soft-pt").textContent.trim(), false],
      ["2", "Norma, POS, & K3LH (SOP, keselamatan & kebersihan area)", "16%", $("#cb-norma").textContent.trim(), $("#cb-norma-pt").textContent.trim(), false],
      ["3", "Kompetensi Teknis Helper (Bahan, finishing, sortir & operator)", "20%", $("#cb-teknis").textContent.trim(), $("#cb-teknis-pt").textContent.trim(), false],
      ["4", "Alur Bisnis & Wawasan Wirausaha (Order hingga serah terima)", "8%", $("#cb-bisnis").textContent.trim(), $("#cb-bisnis-pt").textContent.trim(), false],
      ["5", "Kedisiplinan, Kehadiran, & Etos Kerja (Waktu & konsistensi)", "12%", $("#cb-disiplin").textContent.trim(), $("#cb-disiplin-pt").textContent.trim(), false],
      ["6", "Ketelitian, Kerapian, & Kecekatan Kerja (Akurasi & kecepatan)", "8%", $("#cb-teliti").textContent.trim(), $("#cb-teliti-pt").textContent.trim(), false],
      ["", "Rata-Rata Nilai Praktik Lapangan (Bobot 80%)", "80%", $("#cb-praktik").textContent.trim(), $("#cb-praktik-pt").textContent.trim(), true],
      ["", "Nilai Ujian Kompetensi CBT (Bobot 20%)", "20%", $("#cb-cbt").textContent.trim(), $("#cb-cbt-pt").textContent.trim(), true]
    ];

    const tX = 110;
    const tW = W - 220;
    let tY = 340;
    const rowH = 58;

    ctx.fillStyle = "#093521";
    ctx.fillRect(tX, tY, tW, rowH);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("NO", tX + 50, tY + 37);
    ctx.textAlign = "left";
    ctx.fillText("KOMPONEN & ASPEK PENILAIAN", tX + 110, tY + 37);
    ctx.textAlign = "center";
    ctx.fillText("BOBOT", tX + tW - 430, tY + 37);
    ctx.fillText("NILAI", tX + tW - 250, tY + 37);
    ctx.fillText("POIN", tX + tW - 95, tY + 37);
    tY += rowH;

    rows.forEach(([no, label, bobot, val, ptVal, isSub]) => {
      ctx.fillStyle = isSub ? "#f5f9f6" : "#ffffff";
      ctx.fillRect(tX, tY, tW, rowH);
      ctx.strokeStyle = "#d5e2da";
      ctx.lineWidth = 2;
      ctx.strokeRect(tX, tY, tW, rowH);

      ctx.fillStyle = "#093521";
      ctx.font = `${isSub ? "700" : "500"} 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`;
      ctx.textAlign = "center";
      if (no) ctx.fillText(no, tX + 50, tY + 37);
      ctx.textAlign = "left";
      ctx.fillText(label, tX + (no ? 110 : 30), tY + 37);
      ctx.textAlign = "center";
      ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
      ctx.fillText(bobot, tX + tW - 430, tY + 37);
      ctx.fillText(val, tX + tW - 250, tY + 37);
      ctx.fillText(ptVal, tX + tW - 95, tY + 37);
      tY += rowH;
    });

    ctx.fillStyle = "#0d442b";
    ctx.fillRect(tX, tY, tW, 64);
    ctx.fillStyle = "#f3df9b";
    ctx.font = "800 25px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Nilai Akhir Gabungan & Predikat", tX + 30, tY + 42);
    ctx.textAlign = "center";
    ctx.fillText($("#cb-predikat").textContent.trim(), tX + tW - 340, tY + 42);
    ctx.fillText($("#cb-akhir").textContent.trim(), tX + tW - 95, tY + 42);

    // Kehadiran, Catatan, & TTD (sejajar rata kiri-kanan di bagian bawah)
    const botY = 1132;
    ctx.textAlign = "left";
    ctx.fillStyle = "#093521";
    ctx.font = "700 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    const attText = `Kehadiran — Total: ${$("#cb-total-hari").textContent}  Hadir: ${$("#cb-hadir").textContent}  Sakit: ${$("#cb-sakit").textContent}  Izin: ${$("#cb-izin").textContent}  Alpa: ${$("#cb-alpa").textContent}`;
    ctx.fillText(attText, 110, botY);
    ctx.fillStyle = "#213d2f";
    ctx.font = "500 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    drawWrappedText(ctx, $("#cb-desc").textContent.trim(), 110, botY + 42, 1160, 32);

    const signX = W - 320;
    ctx.textAlign = "center";
    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Pembimbing Lapangan", signX, 1044);
    ctx.fillStyle = "#093521";
    ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    const sName = "Jefrianus Markus";
    ctx.fillText(sName, signX, 1172);
    const sW = ctx.measureText(sName).width;
    ctx.strokeStyle = "#093521";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(signX - sW / 2, 1181);
    ctx.lineTo(signX + sW / 2, 1181);
    ctx.stroke();
    ctx.fillStyle = "#3f5e4e";
    ctx.font = "500 20px -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Dooren'z Percetakan Samarinda", signX, 1212);
    try {
      const ttdImg = await loadImageAsync("ttd-jefri.png");
      const ttdH = 160;
      const ttdW = (ttdImg.width / ttdImg.height) * ttdH;
      ctx.drawImage(ttdImg, signX - ttdW / 2, 1038, ttdW, ttdH);
    } catch {
      // Abaikan jika gambar ttd gagal dimuat
    }

    const safeName = $("#cert-back-name").textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "peserta";
    await triggerCanvasPngDownload(canvas, `Nilai-PKL-${safeName}.png`);
  } finally {
    btn.disabled = false;
    btn.textContent = "Download PNG (Belakang)";
  }
}

$("#btn-cert-download").addEventListener("click", downloadCertificatePng);
$("#btn-cert-download-back").addEventListener("click", downloadCertificateBackPng);

// Penilaian Praktik PKL (Admin & Link Publik Karyawan ?penilaian=1)
function getCbtScoreForUsername(username) {
  const target = (username || "").trim().toLowerCase();
  const match = loadExamResults().find((r) => (r.username || "").trim().toLowerCase() === target);
  return match ? Number(match.score || 0) : 0;
}

function getAllStudentsForPenilaian() {
  const map = new Map();
  loadPklAccounts().forEach((a) => {
    const u = (a.username || "").trim().toLowerCase();
    if (u) map.set(u, { username: u, name: a.name || u, school: a.school || "-" });
  });
  loadExamResults().forEach((r) => {
    const u = (r.username || "").trim().toLowerCase();
    if (u && !map.has(u)) map.set(u, { username: u, name: r.name || u, school: r.school || "-" });
  });
  return Array.from(map.values());
}

function updatePenilaianLivePreview() {
  const username = $("#penilaian-student-select").value;
  const cbt = getCbtScoreForUsername(username);
  const vals = {
    soft_skill: Number($("#pn-soft-skill").value || 0),
    norma_pos_k3lh: Number($("#pn-norma").value || 0),
    kompetensi_teknis: Number($("#pn-teknis").value || 0),
    alur_bisnis: Number($("#pn-bisnis").value || 0),
    kedisiplinan: Number($("#pn-disiplin").value || 0),
    ketelitian: Number($("#pn-teliti").value || 0)
  };
  const calc = calculatePenilaianMetrics(vals, cbt);
  $("#pn-cbt-inline").textContent = String(cbt);
  $("#pn-praktik-val").textContent = String(calc.praktik);
  $("#pn-cbt-val").textContent = String(calc.cbt);
  $("#pn-akhir-val").textContent = String(calc.nilai_akhir);
  $("#pn-predikat-val").textContent = calc.predikat;
  const evalName = $("#pn-evaluator").value.trim();
  $("#pn-sign-evaluator").textContent = evalName || "Jefrianus Markus";
  const att = getAttendanceStats({
    total_hari: $("#pn-total-hari").value,
    sakit: $("#pn-sakit").value,
    izin: $("#pn-izin").value,
    alpa: $("#pn-alpa").value
  });
  $("#pn-att-summary").textContent = att.totalHari > 0
    ? `Total ${att.totalHari} hari — Hadir: ${att.hadirText} • Sakit: ${att.sakitText} • Izin: ${att.izinText} • Alpa: ${att.alpaText}`
    : "Isi Total Hari PKL untuk menghitung persentase Hadir, Sakit, Izin, & Alpa.";
  return calc;
}

function loadPenilaianIntoForm(username) {
  const students = getAllStudentsForPenilaian();
  const stu = students.find((s) => s.username === username) || students[0];
  if (!stu) return;
  $("#penilaian-student-select").value = stu.username;
  $("#pn-school-display").textContent = stu.school || "-";

  const existing = getPenilaianByUsername(stu.username);
  $("#pn-soft-skill").value = existing ? String(existing.soft_skill ?? "") : "";
  $("#pn-norma").value = existing ? String(existing.norma_pos_k3lh ?? "") : "";
  $("#pn-teknis").value = existing ? String(existing.kompetensi_teknis ?? "") : "";
  $("#pn-bisnis").value = existing ? String(existing.alur_bisnis ?? "") : "";
  $("#pn-disiplin").value = existing ? String(existing.kedisiplinan ?? "") : "";
  $("#pn-teliti").value = existing ? String(existing.ketelitian ?? "") : "";
  $("#pn-total-hari").value = existing ? String(existing.total_hari ?? 0) : "0";
  $("#pn-sakit").value = existing ? String(existing.sakit ?? 0) : "0";
  $("#pn-izin").value = existing ? String(existing.izin ?? 0) : "0";
  $("#pn-alpa").value = existing ? String(existing.alpa ?? 0) : "0";
  $("#pn-deskripsi").value = existing ? String(existing.deskripsi || "") : "";
  $("#penilaian-save-msg").hidden = true;
  updatePenilaianLivePreview();
}

function openPenilaianModal(defaultUsername = "") {
  const select = $("#penilaian-student-select");
  const students = getAllStudentsForPenilaian();
  select.innerHTML = "";
  students.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.username;
    opt.textContent = `${s.name} (${s.username})`;
    select.appendChild(opt);
  });
  const target = (defaultUsername || (students[0] && students[0].username) || "").toLowerCase();
  if (target) loadPenilaianIntoForm(target);
  $("#penilaian-overlay").hidden = false;
}

$("#penilaian-student-select").addEventListener("change", (e) => {
  loadPenilaianIntoForm(e.target.value);
});

["#pn-soft-skill", "#pn-norma", "#pn-teknis", "#pn-bisnis", "#pn-disiplin", "#pn-teliti", "#pn-evaluator", "#pn-total-hari", "#pn-sakit", "#pn-izin", "#pn-alpa"].forEach((sel) => {
  $(sel).addEventListener("input", updatePenilaianLivePreview);
});

$("#btn-penilaian-close").addEventListener("click", () => {
  $("#penilaian-overlay").hidden = true;
});

$("#btn-penilaian-print").addEventListener("click", () => {
  $("#penilaian-print-date").textContent = `Dicetak: ${new Date().toLocaleString("id-ID")}`;
  document.body.classList.add("printing-penilaian");
  window.print();
});

window.addEventListener("afterprint", () => {
  document.body.classList.remove("printing-penilaian");
});

$("#penilaian-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = $("#penilaian-student-select").value.trim().toLowerCase();
  const stu = getAllStudentsForPenilaian().find((s) => s.username === username);
  if (!stu) return;

  const vals = {
    soft_skill: Number($("#pn-soft-skill").value || 0),
    norma_pos_k3lh: Number($("#pn-norma").value || 0),
    kompetensi_teknis: Number($("#pn-teknis").value || 0),
    alur_bisnis: Number($("#pn-bisnis").value || 0),
    kedisiplinan: Number($("#pn-disiplin").value || 0),
    ketelitian: Number($("#pn-teliti").value || 0)
  };
  const cbt = getCbtScoreForUsername(username);
  const calc = calculatePenilaianMetrics(vals, cbt);
  const evalName = $("#pn-evaluator").value.trim();
  let deskripsi = $("#pn-deskripsi").value.trim();
  if (evalName && !deskripsi.startsWith(`[Penilai: ${evalName}]`)) {
    deskripsi = `[Penilai: ${evalName}] ${deskripsi}`.trim();
  }

  const existing = getPenilaianByUsername(username);
  const entry = {
    id: (existing && existing.id) || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    username,
    name: stu.name,
    school: stu.school,
    ...vals,
    score_ujian: cbt,
    nilai_akhir: calc.nilai_akhir,
    predikat: calc.predikat,
    total_hari: Number($("#pn-total-hari").value || 0),
    sakit: Number($("#pn-sakit").value || 0),
    izin: Number($("#pn-izin").value || 0),
    alpa: Number($("#pn-alpa").value || 0),
    deskripsi,
    updatedAt: new Date().toLocaleString("id-ID")
  };

  const list = loadPenilaianList().filter((p) => (p.username || "").toLowerCase() !== username);
  list.push(entry);
  writePenilaianList(list);

  const btn = $("#btn-penilaian-save");
  const msgEl = $("#penilaian-save-msg");
  btn.disabled = true;
  btn.textContent = "Menyimpan...";
  const ok = await postToGoogleSheets({ action: "savePenilaian", penilaian: entry });
  btn.disabled = false;
  btn.textContent = "Simpan Penilaian";

  msgEl.className = "admin-pkl-msg ok";
  msgEl.textContent = ok
    ? `Penilaian "${stu.name}" tersimpan ke Google Sheets (Nilai Akhir: ${calc.nilai_akhir} · ${calc.predikat}).`
    : `Penilaian "${stu.name}" tersimpan lokal (Nilai Akhir: ${calc.nilai_akhir} · ${calc.predikat}).`;
  msgEl.hidden = false;

  if (!$("#admin-panel").hidden) renderAdminPanel();
});

$("#btn-copy-penilaian-link").addEventListener("click", async () => {
  const link = window.location.protocol.startsWith("http")
    ? `${window.location.origin}${window.location.pathname}?penilaian=1`
    : "https://ujian-pkl-rho.vercel.app/?penilaian=1";
  const statusEl = $("#admin-sync-status");
  try {
    await navigator.clipboard.writeText(link);
    statusEl.textContent = `Link penilaian karyawan disalin: ${link}`;
  } catch {
    window.prompt("Salin link penilaian karyawan:", link);
  }
});

// Akses link publik Penilaian Karyawan (?penilaian=1 atau ?nilai=1)
(async function handlePublicPenilaianLink() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("penilaian") && !params.has("nilai")) return;
  if (GOOGLE_SCRIPT_URL) await syncFromGoogleSheets();
  openPenilaianModal(params.get("user") || "");
})();

// Akses sertifikat publik melalui URL QR Code (?cert=005.XII/04-DRZ.026)
(async function handlePublicCertLink() {
  const certParam = new URLSearchParams(window.location.search).get("cert");
  if (!certParam) return;
  const target = certParam.trim().toLowerCase();
  if (GOOGLE_SCRIPT_URL) await syncFromGoogleSheets();
  const results = loadExamResults();
  let idx = -1;
  for (let i = results.length - 1; i >= 0; i -= 1) {
    const r = results[i];
    const no = getCertificateNumber(r, i + 1).toLowerCase();
    if (no === target || (r.id || "").toLowerCase() === target || (r.username || "").toLowerCase() === target) {
      idx = i;
      break;
    }
  }
  if (idx >= 0) openCertificate(results[idx], idx + 1);
})();
