// Indonesian content for /id/countdown-timer.
// Main search term (verified via Google Autocomplete id/id): "timer online".

export const COUNTDOWN_ID = {
  intro:
    'Gunakan timer online gratis ini sebagai penghitung mundur praktis dari satu detik hingga lebih dari sembilan puluh sembilan jam langsung di peramban Anda. Alat ringan ini tidak memerlukan akun, menyimpan durasi terakhir serta pilihan alarm secara lokal, dan tetap bisa dipakai tanpa internet setelah kunjungan pertama.',
  intent:
    'Pilih tombol cepat atau ketik durasi, lalu klik **Mulai** atau tekan <kbd>Spasi</kbd> untuk menyalakan alarm, atau lompat ke [cara menggunakannya](#how-to-use-the-countdown-timer).',

  howTo: {
    title: 'Cara Menggunakan Timer Online',
    lead: 'Menyiapkan hitung mundur di kartu atas hanya butuh beberapa detik, baik lewat tombol cepat maupun dengan mengetik durasi sendiri:',
    steps: [
      '**Pilih tombol cepat atau masukkan durasi khusus:** Klik salah satu dari tujuh tombol di atas (**1 mnt** sampai **45 mnt**, bawaan `05:00`), atau isi angka di kotak **Jam**, **Mnt**, dan **Dtk** pada baris bawah.',
      '**Terapkan waktu khusus:** Klik **Atur Waktu** agar angka pada lingkaran langsung berubah sesuai durasi pilihan Anda.',
      '**Mulai hitung mundur:** Klik **▶ Mulai** atau tekan <kbd>Spasi</kbd>; cincin melingkar akan menyusut halus seiring detik berjalan mundur.',
      '**Jeda atau lanjutkan kapan saja:** Klik **⏸ Jeda** atau tekan <kbd>Spasi</kbd> untuk menahan sisa waktu, lalu tekan lagi untuk melanjutkan dari detik yang sama.',
      '**Tambah waktu secara langsung:** Klik **+1 mnt** untuk menambah enam puluh detik tanpa menghentikan hitung mundur yang sedang jalan (tetap bisa dipakai saat dijeda atau sesudah selesai).',
      '**Ulang atau selesaikan di angka nol:** Klik **Ulang** atau tekan <kbd>R</kbd> untuk kembali ke durasi awal. Saat mencapai `00:00`, cincin berubah hijau, kartu berkedip, muncul tulisan **Waktu Habis!**, ponsel bergetar, dan alarm berbunyi bila **Alarm Aktif** menyala.',
    ],
  },

  shortcuts: {
    heading: 'Pintasan Papan Ketik',
    lead: 'Kendalikan hitung mundur tanpa menyentuh tetikus (pintasan otomatis nonaktif saat Anda mengetik di kotak angka):',
    colKey: 'Tombol',
    colAction: 'Fungsi',
    rows: [
      { key: 'Spasi', action: 'Memulai atau menjeda hitung mundur' },
      { key: 'R', action: 'Mengulang kembali ke durasi yang diatur' },
      { key: 'F', action: 'Masuk atau keluar layar penuh (Esc juga keluar)' },
    ],
  },

  presets: {
    title: 'Pilihan Cepat: Timer 1 hingga 45 Menit',
    lead: 'Tujuh tombol sekali klik tersedia di bilah atas agar Anda tidak perlu mengetik ulang durasi yang sering dipakai saat memasak, belajar, atau mengajar:',
    colPreset: 'Pilihan cepat',
    colGoodFor: 'Cocok untuk',
    rows: [
      {
        preset: 'Timer 1 menit (1 mnt)',
        goodFor: 'Merapikan meja singkat, sesi tanya jawab cepat, atau curah gagasan satu menit',
      },
      {
        preset: 'Timer 3 menit (3 mnt)',
        goodFor: 'Menyeduh teh hijau atau hitam, merebus telur setengah matang, atau latihan bicara singkat',
      },
      {
        preset: 'Timer 5 menit (5 mnt Istirahat)',
        goodFor: 'Istirahat mata sejenak, pergantian aktivitas kelas, atau beres-beres cepat',
      },
      {
        preset: 'Timer 10 menit (10 mnt)',
        goodFor: 'Pemanasan sebelum pelajaran, membaca cepat berwaktu, atau memasak api kecil',
      },
      {
        preset: 'Timer 15 menit (15 mnt)',
        goodFor: 'Rapat singkat tim, bersih-bersih fokus, atau kuis latihan',
      },
      {
        preset: 'Timer 25 menit (25 mnt Fokus)',
        goodFor: 'Sesi kerja standar, belajar mendalam, atau blok menulis',
      },
      {
        preset: 'Timer 45 menit (45 mnt)',
        goodFor: 'Satu jam pelajaran penuh, sesi lokakarya, atau latihan presentasi panjang',
      },
    ],
    closing:
      'Setiap pilihan cepat disorot biru saat aktif dan otomatis mengisi kotak **Jam**, **Mnt**, dan **Dtk** di bawah agar durasi yang terpasang terlihat jelas. Menekan tombol cepat lain langsung mengatur ulang hitung mundur yang berjalan sehingga Anda bisa langsung berpindah ke kegiatan berikutnya.',
  },

  custom: {
    title: 'Atur Durasi Khusus Sesuai Kebutuhan',
    paragraphs: [
      'Jika pilihan cepat belum pas dengan jadwal Anda, gunakan baris bawah untuk mengatur durasi khusus hingga tingkat detik. Kotak **Jam** menerima `0` sampai `99`, kotak **Mnt** menerima `0` sampai `999`, dan kotak **Dtk** menerima `0` sampai `59`; durasi di bawah satu jam tampil sebagai `MM:SS`, sedangkan waktu lebih panjang otomatis beralih ke `HH:MM:SS`.',
      'Berikut dua contoh cepat. Untuk memasang timer 20 menit (atau 30 menit), biarkan **Jam** di `0`, ketik `20` (atau `30`) di **Mnt**, biarkan **Dtk** di `0`, lalu klik **Atur Waktu**. Untuk ujian 1 jam atau 1 jam 30 menit, isi `1` di **Jam**, `0` atau `30` di **Mnt**, dan `0` di **Dtk**, lalu klik **Atur Waktu** dan **▶ Mulai**.',
      'Setiap kali Anda menerapkan durasi lewat **Atur Waktu**, nilai tersebut tersimpan otomatis di penyimpanan peramban sehingga kunjungan berikutnya langsung memuat waktu awal yang sama tanpa mengetik ulang. Butuh jeda singkat `45` detik untuk peregangan atau pergantian salindia? Biarkan **Jam** dan **Mnt** di `0`, ketik `45` di **Dtk**, klik **Atur Waktu**, lalu tekan <kbd>Spasi</kbd>.',
    ],
  },

  visual: {
    title: 'Timer Visual: Cincin Progres dan Layar Penuh',
    lead: 'Tampilan visual yang jelas membuat sisa waktu mudah terbaca dari seberang ruangan tanpa menyipitkan mata. Saat detik terus berkurang, cincin biru di sekeliling angka menyusut sebanding dengan sisa durasi sehingga menjadi penanda waktu yang tegas untuk ruang kelas, lokakarya, dan rapat:',
    items: [
      '**Cincin progres melingkar:** Menyusut halus dari penuh hingga habis lalu berubah hijau terang dengan tulisan **Waktu Habis!** tepat di angka nol.',
      '**Mode layar penuh (F):** Memperbesar cincin dan angka memenuhi seluruh monitor atau proyektor sambil menyembunyikan formulir bawah agar peserta hanya melihat jam dan tombol utama.',
      '**Jaga layar tetap aktif (Layar):** Memanfaatkan fitur Screen Wake Lock peramban jika didukung agar ponsel, tablet, dan laptop tidak meredup di tengah presentasi atau sesi berwaktu.',
      '**Tata letak bersih di mode terang dan gelap:** Angka berkontras tinggi menjaga setiap detik tetap tajam di papan tulis digital maupun layar bersama.',
    ],
    closingParagraphs: [
      'Menampilkan hitung mundur di proyektor cukup satu klik pada ikon layar penuh di kanan atas (atau tekan <kbd>F</kbd>), dan menekan <kbd>F</kbd> atau <kbd>Esc</kbd> mengembalikan tampilan ke halaman biasa.',
      'Di ruang kelas, pelatihan, atau ruang rapat, cincin besar yang mengecil membantu semua orang menjaga tempo kerja dengan tenang tanpa terus-menerus menanyakan sisa menit. Bila diskusi sedikit melampaui jadwal, klik **+1 mnt** langsung di tampilan layar penuh untuk menambah enam puluh detik tanpa keluar dari proyektor atau mengganggu ruangan. Pengalih tema terang dan gelap di bagian atas situs juga memudahkan penyesuaian untuk ruangan terang maupun ruang presentasi redup.',
    ],
  },

  pomodoro: {
    title: 'Gunakan Pilihan 25 dan 5 Menit untuk Pomodoro',
    paragraphs: [
      'Tombol bawaan **25 mnt Fokus** dan **5 mnt Istirahat** memudahkan Anda menjalankan teknik Pomodoro klasik tanpa pengaturan tambahan. Dikembangkan oleh Francesco Cirillo pada akhir 1980-an, Teknik Pomodoro memadukan dua puluh lima menit fokus pada satu tugas dengan lima menit istirahat, diikuti jeda lebih panjang setelah empat sesi selesai.',
      'Klik **25 mnt Fokus** saat belajar atau bekerja, tunggu alarm berbunyi di angka nol, lalu pilih **5 mnt Istirahat** sebelum memulai putaran berikutnya. Karena alat ini tidak memindahkan sesi secara otomatis, setiap klik memberi transisi yang rapi antar tugas, dan Anda bisa mencatat total blok fokus harian di [pelacak kebiasaan online](tool:habit-counter) kami.',
    ],
  },

  vsStopwatch: {
    title: 'Timer Online vs Stopwatch',
    lead: 'Timer online dimulai dari durasi pilihan dan menghitung mundur menuju nol dengan alarm, sedangkan stopwatch dimulai dari nol dan menghitung maju untuk mengukur waktu yang telah berlalu. Pilih alat yang sesuai apakah Anda memiliki batas waktu tetap atau pengukuran terbuka:',
    colFeature: 'Fitur',
    colCountdown: 'Timer Online',
    colStopwatch: 'Stopwatch',
    rows: [
      {
        feature: 'Arah hitung',
        countdown: 'Menghitung mundur dari durasi pilihan ke 00:00',
        stopwatch: 'Menghitung maju dari 00:00 tanpa batas',
      },
      {
        feature: 'Tanda selesai',
        countdown: 'Alarm, kedipan, cincin hijau, dan getar di nol',
        stopwatch: 'Terus berjalan sampai Anda menghentikannya',
      },
      {
        feature: 'Penyesuaian langsung',
        countdown: '+1 mnt menambah waktu saat berjalan',
        stopwatch: 'Mencatat waktu putaran tanpa batas',
      },
      {
        feature: 'Paling cocok untuk',
        countdown: 'Memasak, sesi belajar, rapat, ujian berwaktu',
        stopwatch: 'Lomba lari, latihan fisik, mengukur lama tugas',
      },
    ],
    closing:
      'Kapan pun Anda perlu menghitung maju dalam seperseratus detik dan mencatat waktu putaran alih-alih menghitung mundur ke alarm, beralihlah ke [stopwatch online](tool:stopwatch) kami.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apakah alarm tetap berbunyi jika saya berpindah tab?',
      answer:
        'Jam membandingkan sisa waktu dengan jam sistem perangkat (Date.now()), sehingga hitungan detik tetap akurat meski peramban memperlambat tab latar belakang. Namun, beberapa peramban dan ponsel menjeda audio web pada tab tidak aktif atau layar terkunci, jadi biarkan tab ini terbuka dan Alarm Aktif menyala bila Anda mengandalkan suara.',
    },
    {
      question: 'Bisakah saya menambah waktu saat timer sedang berjalan?',
      answer:
        'Ya, klik +1 mnt di samping Mulai kapan saja saat hitung mundur berjalan untuk menambah enam puluh detik secara langsung tanpa menjeda jam. Tombol +1 mnt juga bisa dipakai saat dijeda atau setelah mencapai nol.',
    },
    {
      question: 'Berapa durasi terlama yang bisa diatur?',
      answer:
        'Kotak Jam menerima hingga 99, Mnt hingga 999, dan Dtk hingga 59, sehingga Anda bisa mengatur durasi standar sampai 99:59:59 (atau lebih lama lagi bila mengisi menit di atas 59). Durasi terpendek yang berlaku adalah 1 detik.',
    },
    {
      question: 'Bisakah dipakai untuk menghitung mundur ke tanggal kalender?',
      answer:
        'Tidak, halaman ini mengukur durasi tetap (seperti 15 menit atau 2 jam) bukan menghitung hari menuju tanggal kalender atau hari libur tertentu. Masukkan jam, menit, dan detik yang ingin dijalankan, lalu tanda selesai akan aktif saat mencapai nol.',
    },
    {
      question: 'Bisakah saya mematikan suara alarm?',
      answer:
        'Ya, klik 🔊 Alarm Aktif di bilah atas untuk beralih ke 🔇 Bisu, dan pilihan tersebut tersimpan otomatis di peramban. Meski dalam mode bisu, saat mencapai nol cincin tetap berubah hijau, tepi kartu berkedip, muncul Waktu Habis!, dan ponsel yang mendukung tetap bergetar.',
    },
    {
      question: 'Apakah layar saya akan mati saat timer berjalan lama?',
      answer:
        'Klik ☀ Layar di bilah atas (muncul jika peramban mendukung Screen Wake Lock) hingga berubah menjadi ☀ Aktif agar layar tetap menyala selama rapat, olahraga, atau sesi belajar panjang. Klik lagi kapan saja untuk melepas kunci layar.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

