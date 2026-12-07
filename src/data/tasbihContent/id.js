// Indonesian article for /id/tasbih-counter. Mirrors the English TasbihContent structure.
// Arabic dhikr text is copied unchanged from the English page / dhikrPresets.js. Do not edit it.
export const TASBIH_ID = {
  intro:
    'Gunakan tasbih digital gratis ini untuk menghitung dzikir di ponsel, tablet, atau komputer dengan 54 bacaan siap pakai dan bacaan sendiri. Mulai berdzikir online tanpa mendaftar, dengan penyimpanan otomatis di peramban dan akses tanpa internet setelah kunjungan pertama.',
  intent:
    'Pilih bacaan dzikir dan sasaran, lalu ketuk untuk menghitung atau langsung lihat [cara menggunakannya](#how-to-use-the-tasbih-counter).',

  whatIs: {
    title: 'Apa itu tasbih digital?',
    paragraphs: [
      'Tasbih (juga dieja tasbeeh) adalah untaian butir doa, biasanya berjumlah 33 atau 99 butir, yang digunakan untuk menghitung bacaan dzikir. Tasbih digital membawa kebiasaan tersebut ke layar Anda dengan satu ketukan per bacaan dan penunjuk kemajuan yang jelas.',
      'Baik disebut tasbih digital maupun penghitung dzikir online, alat peramban ini menyimpan putaran selesai dan total keseluruhan di {{localStorage}} sambil menampilkan tulisan Arab, transliterasi, dan arti dalam bahasa Indonesia.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan tasbih digital',
    lead: 'Ikuti langkah berikut untuk menggunakan penghitung dzikir dan tasbih online di atas dengan mudah:',
    steps: [
      '**Pilih dzikir atau tambahkan sendiri:** Pilih dari bilah atas, buka **Semua tasbih (54)**, atau klik **+ Zikir Khusus**.',
      '**Tentukan sasaran:** Pilih `3`, `7`, `33`, `34`, `99`, `100`, `1000`, atau **Tak terbatas**, atau ketuk **Tasbih Fatimah 33-33-34**.',
      '**Ketuk untuk menghitung:** Klik cincin atau butiran tasbih, atau tekan <kbd>Spasi</kbd>, <kbd>↑</kbd>, atau <kbd>Enter</kbd>.',
      '**Pantau butir dan putaran:** Beralih antara tampilan **Cincin** dan **Butir**. Saat sasaran tercapai, angka **Putaran** bertambah satu, bunyi penanda terdengar, ponsel bergetar, dan cincin kembali ke nol.',
      '**Urungkan atau atur ulang:** Tekan **Urungkan** (<kbd>↓</kbd>, <kbd>Backspace</kbd>, <kbd>U</kbd>) untuk mundur satu langkah, bahkan setelah satu putaran selesai. Klik **Ulang** untuk menghapus putaran yang sedang berjalan saja.',
      '**Periksa total keseluruhan:** Lihat **Total** di atas cincin dan **Total Semua Zikir** di bagian bawah.',
    ],
  },

  features: {
    title: 'Fitur penghitung dzikir dan tasbih',
    lead: 'Berbeda dari alat hitung sederhana, penghitung dzikir online ini memadukan area ketuk yang tenang dengan 54 bacaan siap pakai dan catatan total tersimpan.',
    boxes: [
      {
        title: '54 bacaan dzikir siap pakai dan zikir khusus',
        paragraphs: [
          'Penghitung ini menyediakan 54 bacaan dalam kategori Utama, Istighfar, Shalawat, Pagi & Petang, Doa Al-Qur\'an, dan Asmaul Husna. Contohnya antara lain SubhanAllah (<ar>سُبْحَانَ اللَّهِ</ar>), Alhamdulillah (<ar>الْحَمْدُ لِلَّهِ</ar>), Allahu Akbar (<ar>اللَّهُ أَكْبَرُ</ar>), Astaghfirullah (<ar>أَسْتَغْفِرُ اللَّهَ</ar>), Shalawat (<ar>اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</ar>), dan SubhanAllahi wa bihamdihi (<ar>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</ar>). Tandai favorit dengan bintang atau simpan bacaan sendiri.',
          'Di dalam pustaka **Semua tasbih**, pencarian instan menyaring berdasarkan transliterasi, tulisan Arab, atau arti bahasa Indonesia sehingga Anda dapat langsung menemukan bacaan tanpa menggulir panjang. Mengetuk ikon bintang akan menyematkan bacaan harian Anda ke bilah atas agar selalu siap dalam satu ketukan.',
        ],
      },
      {
        title: 'Sasaran, putaran, dan tampilan butir',
        paragraphs: [
          'Ubah sasaran kapan saja antara `3`, `7`, `33`, `34`, `99`, `100`, `1000`, atau **Tak terbatas**, atau aktifkan **Tasbih Fatimah 33-33-34** agar berpindah otomatis dari 33, 33, ke 34. Beralihlah antara tampilan **Cincin** dan **Butir** sesuai kenyamanan Anda.',
          'Pada tampilan **Cincin**, garis hijau zamrud terisi perlahan mengelilingi angka saat Anda mendekati sasaran, sedangkan tampilan **Butir** menggeser untaian 11 butir di layar setiap kali Anda mengetuk. Jika tidak sengaja mengetuk dua kali di akhir putaran, tombol **Urungkan** mengembalikan putaran yang baru selesai dengan rapi.',
        ],
      },
      {
        title: 'Total keseluruhan',
        paragraphs: [
          'Setiap ketukan memperbarui **Total** untuk bacaan tersebut sekaligus **Total Semua Zikir** gabungan. Untuk memadukan catatan dzikir harian dengan rentetan hari dan peta 14 hari, buka [pelacak kebiasaan harian kami](tool:habit-counter).',
        ],
      },
      {
        title: 'Tulisan Arab, transliterasi, dan arti bahasa Indonesia',
        paragraphs: [
          'Setiap bacaan siap pakai menampilkan teks Arab lengkap dengan transliterasi dan arti dalam bahasa Indonesia di atas tombol ketuk.',
          'Jika Anda perlu menghitung klik atau ketukan cepat untuk keperluan lain di luar dzikir, Anda juga dapat membuka [penghitung klik online](tool:click-counter) kami.',
        ],
      },
      {
        title: 'Bunyi, simpan PNG, dan penggunaan tanpa internet',
        bullets: [
          '**Audio dan getaran:** Aktifkan atau matikan bunyi klik butir kayu sintetis, bunyi selesai putaran, dan getaran ponsel.',
          '**Layar aktif dan layar penuh:** Gunakan ikon matahari agar layar tetap menyala (pada perangkat yang mendukung) atau tekan <kbd>F</kbd> untuk mode layar penuh.',
          '**Simpan PNG dan mode offline:** Klik **PNG** untuk mengunduh kartu ringkasan 960×540; hitungan tersimpan di {{localStorage}} dan tetap berjalan tanpa internet setelah kunjungan pertama.',
        ],
      },
    ],
  },

  salah: {
    title: 'Dzikir setelah shalat: 33, 33, dan 34',
    lead: 'Tasbih digital membantu menjaga hitungan dzikir tetap teratur setelah shalat maupun saat menggunakan penghitung istighfar. Dua riwayat dalam Sahih Muslim mencatat jumlah bacaan yang umum diamalkan setelah shalat:',
    colDhikr: 'Dzikir',
    colMeaning: 'Arti',
    colCount: 'Jumlah',
    rows: [
      {
        dhikr: 'SubhanAllah',
        arabic: 'سُبْحَانَ اللَّهِ',
        meaning: 'Maha Suci Allah',
        count: '33',
      },
      {
        dhikr: 'Alhamdulillah',
        arabic: 'الْحَمْدُ لِلَّهِ',
        meaning: 'Segala puji bagi Allah',
        count: '33',
      },
      {
        dhikr: 'Allahu Akbar',
        arabic: 'اللَّهُ أَكْبَرُ',
        meaning: 'Allah Maha Besar',
        count: '34 (atau 33)',
      },
      {
        dhikr: 'La ilaha illallahu wahdahu la sharika lahu',
        arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        meaning: 'Menggenapkan 99 menjadi 100',
        count: '1 (dalam pola 33-33-33+1)',
      },
    ],
    note: '**Sahih Muslim 596** (Ka\'b bin \'Ujrah) menyebutkan membaca SubhanAllah 33 kali, Alhamdulillah 33 kali, dan Allahu Akbar 34 kali setiap selesai shalat fardhu. **Sahih Muslim 597** (Abu Hurairah) menyebutkan 33 kali masing-masing (99), lalu digenapkan menjadi 100 dengan "La ilaha illallah wahdahu la sharika lah...".',
  },

  comparison: {
    title: 'Tasbih digital vs tasbih fisik',
    lead: 'Bandingkan tasbih digital dengan tasbih butir fisik; untuk penghitungan umum beberapa tab di luar dzikir, coba **Penghitung Manual** (di daftar bawah).',
    colFeature: 'Fitur',
    colDigital: 'Tasbih digital',
    colBeads: 'Tasbih fisik',
    rows: [
      { feature: 'Kepraktisan', digital: 'Sudah tersedia di ponsel atau laptop Anda', beads: 'Untaian fisik terpisah' },
      { feature: 'Sasaran', digital: '3, 7, 33, 34, 99, 100, 1000, tak terbatas', beads: 'Tetap 33 atau 99 butir' },
      {
        feature: 'Urungkan',
        digital: 'Urungkan satu ketukan (termasuk putaran yang selesai)',
        beads: 'Geser butir kembali secara manual',
      },
      { feature: 'Total', digital: 'Putaran dan total keseluruhan tersimpan', beads: 'Tidak tercatat' },
      {
        feature: 'Bunyi',
        digital: 'Senyap, klik butir kayu, atau getaran',
        beads: 'Butir tanpa suara keras',
      },
      { feature: 'Daya', digital: 'Ponsel atau laptop; aktif tanpa internet', beads: 'Tanpa baterai' },
    ],
    closing:
      'Baik Anda mencari tasbih digital maupun penghitung dzikir online (atau menulisnya tasbeeh), keduanya membantu menjaga kekhusyukan yang sama.',
  },

  whenToUse: {
    title: 'Kapan menggunakan penghitung dzikir',
    lead: 'Penghitung dzikir online membantu menjaga fokus saat tasbih fisik sedang tidak dibawa:',
    items: [
      {
        title: 'Setelah setiap shalat:',
        body: 'Ikuti urutan otomatis 33-33-34 atau pola 33-33-33+1.',
      },
      {
        title: 'Dzikir pagi dan petang:',
        body: 'Saring pustaka ke kategori **Pagi & Petang**.',
      },
      {
        title: 'Sasaran istighfar:',
        body: 'Atur sasaran 100 atau 1000 dan catat putaran yang selesai.',
      },
      {
        title: 'Malam Ramadan:',
        body: 'Gunakan mode gelap, audio senyap, dan **Layar Aktif** agar lebih tenang dan fokus.',
      },
      {
        title: 'Sasaran harian:',
        body: 'Pantau total keseluruhan dan simpan kartu PNG saat mencapai sasaran tertentu.',
      },
    ],
    closing:
      'Menyimpan tasbih di tab peramban juga sangat membantu selama perjalanan harian, di ruang tunggu, atau saat bepergian ketika membawa tasbih fisik kurang praktis. Karena setiap hitungan, putaran selesai, dan bacaan sendiri tersimpan langsung di penyimpanan lokal peramban, Anda bisa menutup tab di tengah sesi lalu melanjutkannya lagi di perangkat yang sama dari angka terakhir. Beralih ke layar penuh dengan tombol <kbd>F</kbd> menyembunyikan menu agar lebih khusyuk. Setelah mencapai sasaran, ekspor kartu ringkasan PNG sebagai catatan pribadi dzikir Anda.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan tentang tasbih digital',
  faqs: [
    {
      question: 'Apa itu tasbih digital?',
      answer:
        'Tasbih digital adalah alat genggam atau berbasis peramban yang menghitung bacaan dzikir dengan satu ketukan per bacaan. Alat ini melengkapi tasbih tradisional 33 atau 99 butir sambil menyimpan putaran dan total keseluruhan.',
    },
    {
      question: 'Apakah tasbih dan tasbeeh sama?',
      answer:
        'Keduanya merupakan transliterasi dari kata bahasa Arab yang sama; tasbih dan tasbeeh memiliki arti yang persis sama, sedangkan penutur bahasa Turki sering menulisnya tesbih.',
    },
    {
      question: 'Berapa kali membaca SubhanAllah setelah shalat?',
      answer:
        'Riwayat yang dikutip dalam Sahih Muslim (596 dan 597) menyebutkan 33 kali bacaan SubhanAllah setelah shalat fardhu. Satu riwayat diakhiri dengan 34 kali takbir, sedangkan riwayat lainnya menggenapkan 100 dengan bacaan penutup setelah masing-masing 33 kali.',
    },
    {
      question: 'Bisakah saya menambahkan dzikir sendiri?',
      answer:
        'Ya, klik + Zikir Khusus pada bilah atas untuk menambahkan judul sendiri, teks Arab opsional, dan arti opsional dalam bahasa Indonesia. Bacaan tersebut disematkan ke favorit dan tersimpan lokal di peramban Anda.',
    },
    {
      question: 'Bisakah dipakai sebagai penghitung istighfar?',
      answer:
        'Ya, buka Semua tasbih (54) lalu pilih Istighfar untuk Astaghfirullah dan tujuh bacaan istighfar lainnya. Pilih sasaran 100, 1000, atau Tak terbatas untuk mencatat putaran dan total keseluruhan.',
    },
    {
      question: 'Apa arti angka putaran?',
      answer:
        'Putaran menghitung berapa kali Anda mencapai sasaran untuk dzikir yang aktif. Setiap kali sasaran terpenuhi, angka Putaran bertambah satu dan cincin kembali ke nol.',
    },
    {
      question: 'Apakah penghitung ini menampilkan teks Arab dan arti bahasa Indonesia?',
      answer:
        'Setiap bacaan bawaan menampilkan tulisan Arab, transliterasi, dan arti bahasa Indonesia langsung di halaman ini, serta tersedia versi penuh bahasa Arab kanan-ke-kiri di pemilih bahasa.',
    },
  ],

  moreToolsTitle: 'Alat hitung lainnya',
}

