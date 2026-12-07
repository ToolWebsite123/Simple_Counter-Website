// Indonesian article for /id/tally-counter. Mirrors the English TallyContent structure.
export const TALLY_ID = {
  intro:
    'Gunakan penghitung manual online gratis ini untuk mengetuk di mana saja pada area hitung dan mencatat setiap item langsung di peramban Anda. Tanpa perlu mendaftar, total tersimpan otomatis di perangkat, dan penghitung digital tetap bekerja offline setelah kunjungan pertama.',
  intent:
    'Ketuk di mana saja atau tekan <kbd>Spasi</kbd> untuk menambah satu, tekan <kbd>↓</kbd> untuk mengurangi satu, atau lompat ke [cara menggunakan](#how-to-use-the-tally-counter).',

  whatIs: {
    title: 'Apa itu penghitung manual?',
    lead: 'Penghitung manual adalah alat sederhana yang menambah satu pada angka tampilan setiap kali Anda menekan tuas atau mengetuk layar. Alat hitung mekanis telah dipakai selama puluhan tahun untuk pengunjung dan stok, sedangkan versi ponsel dan peramban menambahkan urungkan, langkah khusus, serta riwayat tersimpan.',
    colType: 'Jenis',
    colHow: 'Cara kerja',
    colBest: 'Paling cocok untuk',
    rows: [
      {
        type: 'Penghitung genggam mekanis',
        how: 'Tuas jempol memutar roda angka; kenop samping untuk mengulang',
        bestFor: 'Pencatatan luar ruangan tanpa baterai',
      },
      {
        type: 'Penghitung genggam digital',
        how: 'Layar LCD berbaterai dengan tombol tekan dan tombol ulang',
        bestFor: 'Penghitungan genggam senyap di dalam ruangan',
      },
      {
        type: 'Penghitung jari',
        how: 'Cincin ringkas di satu jari untuk ditekan dengan ibu jari',
        bestFor: 'Jalan kaki, doa, atau baris rajutan',
      },
      {
        type: 'Penghitung manual online',
        how: 'Area ketuk peramban dengan tab, urungkan, langkah, dan ekspor',
        bestFor: 'Ponsel dan laptop yang membutuhkan catatan tersimpan',
      },
    ],
  },

  howTo: {
    title: 'Cara menggunakan penghitung manual',
    lead: 'Semua tombol utama tersedia di dalam kartu atas agar Anda bisa langsung mulai menghitung:',
    steps: [
      '**Ketuk untuk menambah:** Klik atau ketuk di dalam kotak bergaris putus-putus, tekan **+**, atau tekan <kbd>Spasi</kbd>, <kbd>↑</kbd>, <kbd>→</kbd>, <kbd>+</kbd>, atau <kbd>=</kbd>.',
      '**Kurangi:** Klik **−** atau tekan <kbd>↓</kbd>, <kbd>←</kbd>, <kbd>-</kbd>, atau <kbd>_</kbd> untuk mengurangi satu langkah.',
      '**Pilih langkah:** Pilih `+1`, `+5`, `+10`, `+100`, atau **+ Khusus** (bilangan bulat positif apa pun) pada bilah **Langkah**.',
      '**Tambah penghitung baru:** Klik **+ Penghitung Baru** pada baris tab atas (atau buka **Penghitung**) untuk membuat dan berpindah daftar.',
      '**Atur sasaran:** Klik tombol **Sasaran** (`33`, `99`, `100`, `1000`, atau khusus) atau buka **Pengaturan** untuk batas minimum, maksimum, **Saat ini**, dan **Nilai Awal**.',
      '**Urungkan atau ulang:** Tekan <kbd>U</kbd> atau <kbd>Ctrl+Z</kbd> untuk mengurungkan hingga 50 ketukan, <kbd>Ctrl+Y</kbd> untuk mengulangi, atau **Ulang** (<kbd>R</kbd>) untuk kembali ke nilai awal.',
    ],
  },

  shortcuts: {
    heading: 'Pintasan papan ketik',
    colKey: 'Tombol',
    colAction: 'Fungsi',
    rows: [
      { keys: 'Spasi, ↑, →, +, =', action: 'Tambah satu langkah' },
      { keys: '↓, ←, -, _', action: 'Kurangi satu langkah' },
      { keys: 'U atau Ctrl+Z (Cmd+Z)', action: 'Urungkan ketukan terakhir (50 langkah)' },
      { keys: 'Ctrl+Y atau Ctrl+Shift+Z', action: 'Ulangi ketukan yang dibatalkan (50 langkah)' },
      { keys: 'R', action: 'Kembalikan ke Nilai Awal' },
      { keys: 'F', action: 'Buka/tutup layar penuh (Esc keluar)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Cari alat di situs' },
    ],
    note: 'Pintasan otomatis berhenti sementara saat Anda mengetik di kolom teks atau membuka jendela dialog.',
  },

  features: {
    title: 'Fitur penghitung manual digital',
    lead: 'Penghitung digital ini memadukan area ketuk cepat dengan tab, catatan riwayat, dan tombol ekspor.',
    tapZone: {
      title: 'Area ketuk luas di mana saja',
      body: 'Panel tengah berfungsi sebagai bantalan ketuk besar bertuliskan "Ketuk di mana saja untuk menghitung", sehingga Anda tidak perlu membidik tombol kecil saat mengawasi keramaian atau rak barang. Di ponsel, tombol besar **−**, **+**, dan **Ulang** berada tepat di bawahnya untuk jangkauan ibu jari.',
    },
    multiTabs: {
      title: 'Banyak hitungan sekaligus',
      body: 'Baris tab di bagian atas menampilkan setiap penghitung beserta titik warna, nama, dan totalnya. Klik **+ Penghitung Baru** atau pilih salah satu dari lima templat cepat (Air, Tasbih, Olahraga, Stok, Bacaan). Data penghitung manual disimpan terpisah dari beranda; untuk melihat 2 hingga 12 total berdampingan dalam satu layar, buka [multi penghitung](tool:multi-counter) kami.',
    },
    stepsTargets: {
      title: 'Langkah, sasaran, dan penanda catatan',
      body: 'Saat menghitung barang dalam dus, mengubah langkah ke **+5** atau **+10** menghemat banyak ketukan. Misalnya, menghitung peti berisi 10 botol dengan **Sasaran** `100` menampilkan bilah kemajuan dan memicu kilau hijau, konfeti, serta bunyi lonceng tepat di angka 100. Klik **Tandai** di atas angka untuk mencatat penanda waktu seperti `Lorong 4`.',
    },
    soundVoice: {
      title: 'Bunyi, suara, dan layar penuh',
      bullets: [
        '**Bunyi dan pembacaan suara:** Atur empat paket bunyi Web Audio (Lembut, Mekanis, Kayu, Digital), pembacaan angka bersuara, atau getaran ponsel di **Pengaturan**.',
        '**Perintah suara:** Di peramban yang mendukung Web Speech API, klik **Suara** lalu ucapkan `tambah`, `lanjut`, `kurang`, atau `ulang`.',
        '**Layar penuh dan tema:** Tekan <kbd>F</kbd> untuk memperluas area ketuk, pilih mode terang atau gelap, 10 tema atau warna khusus, ukuran angka (`K` hingga `SB` atau `Oto`), atau aktifkan **Layar Aktif**.',
      ],
    },
    historyShare: {
      title: 'Urungkan, riwayat, bagikan, dan sematkan',
      bullets: [
        '**Riwayat dan grafik:** Tinjau hingga 500 entri di **Riwayat** lengkap dengan nilai puncak, perubahan bersih, laju per menit, peta 24 jam, dan grafik 7 hari atau 4 minggu.',
        '**Ekspor dan cadangan:** Unduh **CSV**, **Excel (.xls)**, atau **PDF** siap cetak dari Riwayat, atau cadangkan dan pulihkan hingga 100 penghitung sebagai **JSON** di dalam **Penghitung**.',
        '**Bagikan dan sematkan:** Salin tautan cuplikan yang dapat diedit atau hanya-baca maupun kartu **PNG** di **Bagikan**, atau salin kode iframe di **Sematkan**.',
      ],
    },
  },

  marks: {
    title: 'Tanda turus kertas vs penghitung digital',
    paragraphs: [
      'Penghitungan tradisional di kertas menggunakan coretan berkelompok lima (turus): empat garis tegak lalu satu garis miring melintang di atasnya. Mengelompokkan per lima memudahkan pembacaan daftar pendek, namun coretan manual mudah tercoreng dan salah hitung di atas seratus.',
      'Penghitung manual digital jauh lebih cepat begitu sesi bertambah panjang atau bergerak cepat. Setiap ketukan memperbarui total seketika, memungkinkan pengurangan jika keliru, dan tersimpan lokal di {{localStorage}} peramban meski halaman dimuat ulang (menghapus data situs atau menutup jendela samaran akan menghapus penyimpanan lokal).',
      'Kertas tetap nyaman untuk pengecekan singkat 10 atau 20 item tanpa layar. Saat arus meningkat atau terbagi ke beberapa kategori, penghitung online menghilangkan batas kertas yang sempit: setiap ketukan mencatat waktu di **Riwayat**, menghitung kecepatan langsung, dan mengekspor ringkasan rapi ke **CSV**, **Excel**, atau **PDF**.',
    ],
  },

  compare: {
    title: 'Penghitung manual online vs alat genggam fisik',
    lead: 'Bandingkan bantalan ketuk di peramban dengan alat hitung genggam mekanis atau LCD sebelum mulai menghitung.',
    colFeature: 'Fitur',
    colOnline: 'Penghitung online',
    colHandheld: 'Alat genggam fisik',
    rows: [
      { feature: 'Biaya', online: 'Gratis di peramban mana pun', handheld: 'Sekitar $5 hingga $25 per unit' },
      { feature: 'Urungkan', online: 'Urungkan dan Ulangi hingga 50 langkah', handheld: 'Tidak ada' },
      { feature: 'Kurangi', online: 'Tombol − dan panah ↓; mendukung negatif', handheld: 'Umumnya hanya bisa menambah' },
      { feature: 'Banyak daftar', online: 'Tab cepat dan laci untuk banyak daftar', handheld: 'Satu alat per kategori' },
      { feature: 'Riwayat', online: '500 entri, grafik, CSV/Excel/PDF/JSON', handheld: 'Tidak ada (ulang menghapus semua)' },
      { feature: 'Bunyi', online: 'Senyap ditambah 4 paket bunyi sintetis', handheld: 'Bunyi klik mekanis tetap' },
      { feature: 'Baterai', online: 'Memakai ponsel atau laptop; offline (PWA)', handheld: 'Mekanis tanpa baterai; LCD baterai koin' },
    ],
  },

  useCases: {
    title: 'Apa saja yang bisa dihitung dengan alat ini?',
    lead: 'Dari pintu masuk acara yang ramai hingga hobi di rumah, penghitung manual digital menjaga setiap angka akurat dengan satu ketukan per item. Pilih halaman khusus di bawah untuk kapasitas orang atau dzikir, atau gunakan halaman ini untuk penghitungan umum.',
    colUse: 'Kegunaan',
    colExample: 'Contoh',
    colTool: 'Alat terbaik di situs ini',
    rows: [
      { use: 'Acara dan pintu masuk', example: 'Mencatat keluar masuk terhadap kapasitas', tool: 'Penghitung Orang', toolId: 'people-counter' },
      { use: 'Doa dan dzikir', example: 'Menghitung putaran 33, 99, atau 100 bacaan', tool: 'Tasbih Digital', toolId: 'tasbih-counter' },
      { use: 'Olahraga', example: 'Mencatat push-up, putaran, atau set', tool: 'Halaman ini (atau Repetisi)', highlight: true },
      { use: 'Inventaris', example: 'Menghitung stok rak per +5 atau +10', tool: 'Halaman ini', highlight: true },
      { use: 'Pengamatan burung', example: 'Satu tab cepat per spesies', tool: 'Halaman ini', highlight: true },
      { use: 'Survei', example: 'Mencatat arus lalu lintas atau jajak pendapat', tool: 'Halaman ini', highlight: true },
      { use: 'Baris rajutan', example: 'Mengikuti tusukan atau baris pola', tool: 'Halaman ini', highlight: true },
    ],
    closing:
      'Untuk pekerjaan banyak kategori seperti survei atau pengamatan burung, buat tab bernama dengan warna berbeda agar total tidak tercampur. Saat audit gudang, ubah langkah ke `+5` atau `+10` dan klik **Tandai** untuk mencatat lorong; saat olahraga atau merajut, atur **Sasaran** agar kilau dan lonceng menandai tiap putaran selesai.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apa itu penghitung manual?',
      answer:
        'Penghitung manual adalah alat fisik atau aplikasi peramban yang menambah total berjalan pada setiap ketukan atau tekanan tombol. Alat ini dipakai untuk mencatat pengunjung, stok, atau pengulangan tanpa menghitung di kepala.',
    },
    {
      question: 'Apa itu tanda turus?',
      answer:
        'Tanda turus adalah coretan tangan berkelompok lima, terdiri dari empat garis tegak yang disilang oleh garis kelima secara miring. Pengelompokan tiap lima garis memudahkan penjumlahan di kertas.',
    },
    {
      question: 'Bagaimana cara menggunakan penghitung manual?',
      answer:
        'Ketuk di dalam kotak bergaris putus-putus di atas atau tekan Spasi untuk menambah satu, lalu klik − atau tekan ↓ untuk mengurangi. Gunakan bilah bawah untuk langkah, Sasaran untuk tujuan, dan + Penghitung Baru untuk tab tambahan.',
    },
    {
      question: 'Apa saja kemampuan penghitung ini?',
      answer:
        'Setiap ketukan langsung tercatat, hingga 500 entri tersimpan di penyimpanan peramban, lengkap dengan urungkan, peringatan sasaran, grafik, ekspor CSV/Excel/PDF, dan tautan berbagi.',
    },
    {
      question: 'Bisakah saya menjalankan lebih dari satu hitungan bersamaan?',
      answer:
        'Ya, klik + Penghitung Baru pada baris tab atas untuk membuat daftar terpisah dengan warna khusus lalu berpindah sekali ketuk. Jika ingin melihat semua daftar sekaligus di satu layar, buka alat Multi Penghitung di bawah.',
    },
    {
      question: 'Bisakah saya membatalkan ketukan yang salah?',
      answer:
        'Ya, klik Urungkan atau tekan U atau Ctrl+Z untuk membatalkan hingga 50 tindakan, atau Ctrl+Y untuk mengulanginya. Anda juga bisa menekan − kapan saja untuk mengurangi secara manual.',
    },
    {
      question: 'Bisakah penghitung ini dipakai di ponsel?',
      answer:
        'Ya, layar ponsel menampilkan area ketuk luas dengan tombol −, +, dan Ulang berukuran jempol di bawahnya. Hitungan tersimpan otomatis di peramban, mendukung getaran, dan bekerja offline setelah kunjungan pertama.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

