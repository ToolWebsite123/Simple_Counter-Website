// Indonesian article for /id/stopwatch. Mirrors the English StopwatchContent structure.
export const STOPWATCH_ID = {
  intro:
    'Gunakan stopwatch online gratis ini sebagai pengukur waktu presisi hingga seperseratus detik, mencatat putaran tanpa batas, dan mengekspor hasilnya langsung ke CSV. Alat di peramban ini tidak memerlukan login, menyimpan sesi yang dijeda secara lokal, dan bekerja offline setelah kunjungan pertama.',
  intent:
    'Tekan <kbd>Spasi</kbd> atau **Mulai** untuk menjalankan stopwatch, tekan <kbd>L</kbd> untuk mencatat putaran, atau lompat ke [cara menggunakan](#how-to-use-the-online-stopwatch).',

  howTo: {
    title: 'Cara menggunakan stopwatch online',
    lead: 'Semua tombol untuk memulai, menjeda, dan mencatat putaran tersedia di kartu atas:',
    steps: [
      '**Mulai pengukuran:** Klik **▶ Mulai** (atau tekan <kbd>Spasi</kbd>) untuk mulai menghitung maju dari `00:00.00`.',
      '**Catat putaran:** Klik **🏁 Putaran** (atau tekan <kbd>L</kbd>) saat waktu berjalan untuk menandai selisih tanpa menghentikan jam; putaran terbaru muncul di bagian paling atas daftar.',
      '**Hentikan jam:** Klik **⏸ Berhenti** (atau tekan <kbd>Spasi</kbd>) untuk membekukan tampilan dan menyimpan durasi serta daftar putaran di penyimpanan lokal peramban.',
      '**Lanjutkan dari jeda:** Klik **▶ Lanjut** (atau tekan <kbd>Spasi</kbd>) untuk meneruskan tepat dari titik berhenti.',
      '**Bersihkan semua:** Klik **Ulang** (atau tekan <kbd>R</kbd>) untuk menghentikan jam, mengembalikan tampilan ke `00:00.00`, dan menghapus semua putaran.',
    ],
  },

  shortcuts: {
    heading: 'Pintasan papan ketik',
    lead: 'Kendalikan stopwatch web ini tanpa menyentuh mouse di komputer (pintasan berhenti otomatis saat Anda mengetik di dalam kolom input):',
    colKey: 'Tombol',
    colAction: 'Fungsi',
    rows: [
      { key: 'Spasi', action: 'Mulai, hentikan, atau lanjutkan waktu' },
      { key: 'L', action: 'Catat waktu putaran (saat berjalan)' },
      { key: 'R', action: 'Berhenti, atur ulang ke 00:00.00, dan hapus putaran' },
    ],
  },

  laps: {
    title: 'Waktu putaran: tercepat, terlama, dan rata-rata',
    paragraphs: [
      'Menjalankan stopwatch dengan catatan putaran memudahkan Anda membandingkan tiap ronde alih-alih hanya melihat satu total akhir. Setiap baris menampilkan dua angka berdampingan: waktu selisih putaran itu yang diawali `+` dan total kumulatif sejak Anda menekan **Mulai**.',
      'Misalnya, jika **Putaran 1** selesai pada `00:00.79`, selisih (`+00:00.79`) dan totalnya (`00:00.79`) sama. Bila Anda menekan **Putaran** lagi empat puluh seperseratus detik kemudian, **Putaran 2** menampilkan `+00:00.40` sebagai selisih dan `00:01.19` sebagai total (`00:00.79 + 00:00.40`).',
      'Begitu tercatat minimal dua putaran, tiga kartu ringkasan muncul otomatis di atas daftar menampilkan **Putaran Tercepat**, **Rata-rata**, dan **Putaran Terlama**. Saat putaran tercepat dan terlama berbeda, label berwarna **Tercepat** dan **Terlama** menandai baris tersebut agar perubahan tempo langsung terlihat.',
    ],
  },

  reading: {
    title: 'Cara membaca tampilan stopwatch digital',
    introParagraphs: [
      'Stopwatch digital menghitung maju dari nol dengan format {{MM:SS.HH}}: menit sebelum titik dua, detik sesudah titik dua, dan seperseratus detik setelah titik desimal.',
      'Agar mudah membaca layar seketika saat latihan atau lomba, perhatikan contoh berikut:',
    ],
    colDisplay: 'Tampilan',
    colMeaning: 'Arti',
    rows: [
      { display: '00:02.38', meaning: '2 detik dan 38 seperseratus detik' },
      { display: '00:45.05', meaning: '45 detik dan 5 seperseratus detik' },
      { display: '01:15.50', meaning: '1 menit, 15 detik, dan 50 seperseratus detik (15,5 detik)' },
      { display: '60:00.00', meaning: '60 menit (1 jam), karena angka menit terus naik melewati 59' },
    ],
    outroParagraphs: [
      'Setiap dua digit setelah titik mewakili `0.01` detik (`100` bagian sama dengan satu detik penuh). Memahami format ini membuat perbandingan finis tipis dan selisih putaran jauh lebih mudah.',
      'Karena layar menampilkan seperseratus detik alih-alih detik bulat saja, peningkatan tempo kecil langsung tampak antar percobaan. Turun dari `00:45.10` menjadi `00:44.82` berarti lebih cepat `28` seperseratus detik. Angka nol di depan menjaga kolom tetap rapi, dan setelah melewati satu jam menit terus berlanjut ke `60:00.00`, `75:30.00`, dan seterusnya.',
    ],
  },

  exportCsv: {
    title: 'Ekspor waktu putaran ke CSV',
    paragraphs: [
      'Setelah mencatat putaran, Anda tidak perlu menyalin angka secara manual. Klik **↓ Ekspor CSV** di samping judul **Putaran** untuk mengunduh berkas bernama `stopwatch_laps_YYYY-MM-DD.csv` yang terbuka rapi di Microsoft Excel, Google Sheets, atau Apple Numbers.',
      'Setiap baris diekspor berurutan dari **Putaran 1** ke atas dalam tiga kolom: `Lap`, `Split Time`, dan `Total Time` (kedua kolom waktu dalam format `MM:SS.HH`). Cara ini memudahkan Anda memantau grafik progres latihan atau berbagi lembar catatan.',
    ],
  },

  uses: {
    title: 'Kegunaan stopwatch sehari-hari',
    lead: 'Pengukur waktu sederhana di peramban cocok untuk rutinitas harian maupun latihan berbatas waktu:',
    items: [
      '**Sesi belajar:** Ukur berapa lama blok membaca atau latihan soal berlangsung tanpa mengganggu fokus.',
      '**Kegiatan kelas:** Catat durasi praktikum, rotasi kelompok, atau uji kelancaran membaca dari laptop pengajar.',
      '**Putaran lari:** Tekan **Putaran** di tiap tikungan lintasan atau penanda jalur lalu bandingkan **Putaran Tercepat** dan **Rata-rata**.',
      '**Set olahraga:** Ukur durasi plank, istirahat, atau sirkuit; bila ingin menghitung repetisi dengan timer istirahat otomatis, pakai [penghitung repetisi](tool:rep-counter) kami.',
      '**Latihan presentasi:** Tandai putaran setiap pergantian slide agar bagian yang terlalu panjang langsung terdeteksi.',
      '**Memasak dan seduh kopi:** Pantau waktu blooming kopi, memanggang, atau mengentalkan saus dengan ketepatan detik.',
    ],
    closing:
      'Pintasan papan ketik tetap nyaman meski tangan sedang sibuk: <kbd>Spasi</kbd> memulai atau menjeda dan <kbd>L</kbd> menandai tiap putaran. Saat dijeda, durasi dan putaran tersimpan di peramban; di ponsel, aktifkan **Layar Aktif** agar layar tidak meredup di sela putaran.',
  },

  vsTimer: {
    title: 'Stopwatch online vs penghitung mundur',
    lead: 'Stopwatch online dimulai dari nol dan menghitung maju sampai Anda menekan **Berhenti**, sedangkan penghitung mundur dimulai dari durasi tetap dan berbunyi saat nol. Bandingkan keduanya sebelum memilih:',
    colFeature: 'Fitur',
    colStopwatch: 'Stopwatch',
    colCountdown: 'Penghitung mundur',
    rows: [
      { feature: 'Arah', stopwatch: 'Menghitung maju dari 00:00.00', countdown: 'Menghitung mundur dari waktu tertentu ke 00:00' },
      { feature: 'Saat selesai', stopwatch: 'Terus berjalan hingga dihentikan', countdown: 'Alarm berbunyi dan berkedip di nol' },
      { feature: 'Catatan putaran', stopwatch: 'Putaran tak terbatas dengan Tercepat, Rata-rata, Terlama', countdown: 'Tombol +1 mnt langsung tanpa putaran' },
      { feature: 'Ekspor', stopwatch: 'Ekspor CSV putaran sekali klik', countdown: 'Tidak memerlukan log putaran' },
    ],
    closing:
      'Jika Anda memerlukan durasi tetap 5 menit, 15 menit, atau waktu khusus dengan alarm di angka nol, beralihlah ke [penghitung mundur online](tool:countdown-timer) kami.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Seberapa akurat stopwatch ini?',
      answer:
        'Alat ini menghitung durasi dari jam sistem perangkat Anda (Date.now()), memperbarui layar sekitar 40 kali per detik, dan menampilkan presisi seperseratus detik (0.01 dtk). Dalam praktik nyata, waktu reaksi manusia saat menekan Spasi atau Berhenti memberi selisih jauh lebih besar dibanding jam peramban.',
    },
    {
      question: 'Apakah tetap berjalan saat pindah tab atau layar ponsel terkunci?',
      answer:
        'Ya, karena waktu dihitung berdasarkan cap waktu awal (Date.now()), jam tetap akurat meski peramban melambatkan tab latar belakang atau layar terkunci, selama tab tidak ditutup. Di ponsel aktifkan Layar Aktif (bila didukung) dan jeda sebelum menutup jika ingin menyimpan sesi di localStorage.',
    },
    {
      question: 'Bisakah saya mengukur beberapa kegiatan sekaligus?',
      answer:
        'Tidak, setiap tab menjalankan satu stopwatch agar pintasan (Spasi, L, R) selalu mengendalikan satu jam dengan jelas. Jika perlu mengukur dua aktivitas bersamaan, buka halaman ini di tab peramban kedua.',
    },
    {
      question: 'Apakah ada batas waktu maksimum?',
      answer:
        'Tidak ada batas waktu tetap di dalam kode. Karena tampilan memakai MM:SS.HH tanpa kolom jam terpisah, angka menit terus bertambah melewati 59:59.99 (60:00.00, 90:00.00, dan seterusnya) selama tab terbuka.',
    },
    {
      question: 'Apa isi berkas CSV yang diunduh?',
      answer:
        'Berkas hasil ekspor (stopwatch_laps_YYYY-MM-DD.csv) berisi tiga kolom: Lap, Split Time, dan Total Time. Putaran diekspor berurutan dari Putaran 1 dengan kedua kolom waktu berformat MM:SS.HH.',
    },
    {
      question: 'Bisakah saya mendengar bunyi di setiap putaran?',
      answer:
        'Ya, Bunyi aktif secara bawaan dan memutar klik jernih setiap kali Anda menekan Mulai, Lanjut, atau Putaran, serta nada khusus saat menekan Ulang (Berhenti tetap senyap). Anda bisa mengubahnya ke mode Bisu kapan saja dan pilihan tersimpan otomatis.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

