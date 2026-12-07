// Indonesian content for /id/spacebar-counter.
// Main search term (aligned with glossary + Google Autocomplete id/id): "penghitung tombol spasi".

export const SPACEBAR_ID = {
  intro:
    'Gunakan penghitung tombol spasi online gratis ini untuk menguji seberapa cepat Anda menekan tombol spasi dalam 1, 5, 10, atau 30 detik, atau menghitung bebas tanpa batas waktu. Alat spacebar counter berbasis browser ini tanpa login, menyimpan rekor terbaik di perangkat, dan tetap berfungsi offline setelah kunjungan pertama.',
  intent:
    'Pilih mode lalu mulai tekan tombol spasi; pengatur waktu berjalan otomatis pada ketukan pertama, atau langsung lihat [cara menggunakannya](#how-to-use-the-spacebar-counter).',

  whatIs: {
    title: 'Apa itu penghitung tombol spasi?',
    paragraphs: [
      'Penghitung tombol spasi mencatat setiap tekanan pada tombol Spasi lalu membagi total ketukan dengan durasi waktu. Penghitungan mengabaikan pengulangan otomatis saat tombol ditahan sehingga setiap angka menunjukkan tekanan dan pelepasan nyata.',
      'Pemain gim, pengetik cepat, dan penguji keyboard memakai alat ini untuk mengecek ritme, pemanasan jari, atau memastikan switch tombol bekerja baik. Setiap ketukan memutar bunyi klik mekanis opsional dan menggerakkan tampilan tombol di layar.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan penghitung tombol spasi',
    lead: 'Semua kontrol untuk tes berwaktu maupun hitungan santai tersedia pada panel di atas:',
    steps: [
      '**Pilih mode:** klik **Bebas**, **1s**, **5s** (bawaan), **10s**, atau **30s** di baris atas.',
      '**Mulai menekan spasi:** tekan tombol <kbd>Spasi</kbd> di keyboard atau ketuk tombol **TOMBOL SPASI** di layar; hitung mundur langsung berjalan pada tekanan pertama.',
      '**Jaga ketukan tetap rapi:** tekan dan lepas cepat sementara **Ketukan**, **Sisa Waktu**, dan **Ketukan / dtk** diperbarui langsung. Menahan tombol tidak pernah menambah hitungan.',
      '**Lihat hasil dan simpan:** pada `0.00s`, tombol terkunci dan menampilkan total ketukan, kecepatan, serta lencana peringkat. Klik **Unduh Kartu PNG** untuk menyimpan kartu `900×500` dan nikmati konfeti saat meraih **Rekor Pribadi Baru!**.',
      '**Bisukan bunyi atau ulangi:** klik **Bunyi** untuk menyalakan atau mematikan efek suara, dan klik **Ulangi (R)** atau tekan <kbd>R</kbd> kapan saja untuk memulai ulang.',
    ],
    modesTitle: 'Mode mana yang sebaiknya dipilih?',
    modesLead:
      'Setiap durasi menguji sisi yang berbeda, dari ledakan kecepatan singkat hingga ketahanan jari:',
    colMode: 'Mode',
    colShows: 'Yang ditampilkan',
    colBestFor: 'Cocok untuk',
    modeRows: [
      {
        mode: 'Bebas',
        shows: 'Total ketukan (Sisa Waktu ∞, tanpa laju atau kartu PNG)',
        bestFor: 'Ketukan santai, cek tombol keyboard, dan pemanasan tanpa waktu',
      },
      {
        mode: '1s',
        shows: 'Ketukan, hitung mundur 1.00s, Ketukan / dtk, Terbaik (1dtk), PNG',
        bestFor: 'Mengukur puncak kecepatan reaksi sesaat',
      },
      {
        mode: '5s',
        shows: 'Ketukan, hitung mundur 5.00s, Ketukan / dtk, Terbaik (5dtk), PNG',
        bestFor: 'Patokan cepat standar dan latihan harian',
      },
      {
        mode: '10s',
        shows: 'Ketukan, hitung mundur 10.00s, Ketukan / dtk, Terbaik (10dtk), PNG',
        bestFor: 'Keseimbangan ritme cepat dan stamina',
      },
      {
        mode: '30s',
        shows: 'Ketukan, hitung mundur 30.00s, Ketukan / dtk, Terbaik (30dtk), PNG',
        bestFor: 'Daya tahan dan kendali jari jangka panjang',
      },
    ],
  },

  speedTest: {
    title: 'Tes kecepatan spasi dan ketukan per detik',
    paragraphs: [
      'Penghitung tombol spasi berwaktu mengubah total ketukan menjadi laju yang jelas lewat satu rumus: {{ketukan per detik = ketukan ÷ detik}}. Misalnya, mencapai `40` ketukan dalam tes `5` detik berarti `40 ÷ 5 = 8.00` ketukan per detik.',
      'Banyak orang mencari alat ini sebagai tes tombol spasi, spacebar test, atau spacebar CPS test. Apa pun istilahnya, halaman ini mengukur kecepatan murni dalam jangka waktu tetap dan menyimpan skor **Terbaik** per mode di `localStorage` browser.',
      'Saat timer berjalan, **Ketukan / dtk** diperbarui langsung agar Anda bisa merasakan kestabilan irama. Ketika waktu habis, laju akhir dihitung dari durasi penuh dan tombol unduh kartu PNG pun aktif.',
    ],
  },

  fasterTips: {
    title: 'Cara menekan tombol spasi lebih cepat',
    lead: 'Penyesuaian kecil pada posisi tangan dan letak keyboard membuat ritme ketukan lebih cepat dan konsisten:',
    items: [
      '**Tetap dekat dengan titik lepas:** biarkan tombol naik sekadar cukup untuk aktif kembali daripada mengangkat jari terlalu tinggi.',
      '**Gunakan dua jari bergantian:** bergantian antara telunjuk kiri dan kanan atau kedua ibu jari membuat satu jari memantul sementara jari lain menekan.',
      '**Tekan dekat bagian tengah:** menekan pinggir membuat tombol panjang goyang; menekan di tengah menjaga stabilizer tetap seimbang.',
      '**Jaga pergelangan tetap rileks:** posisi pergelangan netral mencegah lengan cepat tegang pada tes 10 atau 30 detik.',
      '**Gunakan meja yang kokoh:** laptop yang bergeser atau alas terlalu empuk menyerap tenaga dan memperlambat pantulan tombol.',
    ],
    closingParagraphs: [
      'Lakukan pemanasan singkat di mode **Bebas** sebelum masuk ke mode berwaktu agar jari terbiasa dengan jarak tekan dan pegas keyboard Anda. Tombol laptop tipis memiliki jarak tekan pendek, sedangkan keyboard mekanis bekerja optimal dengan ketukan ringan berirama dibandingkan hentakan keras.',
      'Berlatihlah dalam sesi singkat dan tekan <kbd>R</kbd> untuk mengulang langsung seusai percobaan. Membandingkan skor **Terbaik** di mode **1s**, **5s**, **10s**, dan **30s** membantu melihat posisi jari mana yang paling cepat pada keyboard Anda; jika kecepatan mulai turun, istirahatkan tangan sejenak sebelum mencoba lagi.',
    ],
  },

  keyboardCheck: {
    title: 'Penghitung keyboard: uji tombol spasi Anda',
    paragraphs: [
      'Beralihlah ke mode **Bebas** untuk memakai halaman ini sebagai pemeriksaan sederhana bagi tombol spasi yang macet atau mengetik ganda. Tekan tombol spasi sepuluh kali secara perlahan sambil memperhatikan **Ketukan**: lompatan ke `11` atau `12` menandakan input ganda, sedangkan `8` atau `9` menunjukkan tekanan yang terlewat.',
      'Sebagai alat uji fokus satu tombol, halaman ini hanya membaca tombol <kbd>Spasi</kbd> (<kbd>R</kbd> hanya mengulang). Tombol huruf atau tombol lain di sekitar tidak akan mengacaukan pengujian keyboard Anda.',
    ],
  },

  vsCps: {
    title: 'Tes Tombol Spasi vs Tes CPS',
    lead: 'Uji kecepatan tombol spasi terasa berbeda dari [tes CPS](tool:cps-test) dengan mouse karena tombol lebar ber-stabilizer punya jarak tekan lebih panjang dan pegas lebih berat daripada microswitch mouse:',
    colFeature: 'Fitur',
    colSpacebar: 'Tes tombol spasi',
    colCps: 'Tes CPS',
    rows: [
      {
        feature: 'Input utama',
        spacebar: 'Tombol Spasi atau tombol layar',
        cps: 'Tombol mouse atau area sentuh',
      },
      {
        feature: 'Mode berwaktu',
        spacebar: 'Bebas, 1s, 5s, 10s, 30s',
        cps: '1s, 5s, 10s, 60s',
      },
      {
        feature: 'Metrik kecepatan',
        spacebar: 'Ketukan / dtk',
        cps: 'Klik Per Detik (CPS)',
      },
      {
        feature: 'Anti tahan tombol',
        spacebar: 'Abaikan ulang otomatis (!e.repeat)',
        cps: 'Hanya hitung klik terpisah',
      },
      {
        feature: 'Paling cocok untuk',
        spacebar: 'Uji switch keyboard dan latihan spasi',
        cps: 'Kecepatan klik mouse dan ketahanan jari',
      },
    ],
    closing:
      'Jika Anda hanya ingin menghitung klik tanpa batas waktu dan mengekspor catatan ke CSV, gunakan [penghitung klik](tool:click-counter) kami.',
  },

  faqTitle: 'Pertanyaan Umum',
  faqs: [
    {
      question: 'Seberapa cepat orang bisa menekan tombol spasi?',
      answer:
        'Kecepatan bergantung pada jenis switch, jarak tekan tombol, teknik jari, dan durasi tes. Karena perangkat dan posisi tangan tiap orang berbeda, jalankan tes 5 atau 10 detik untuk menetapkan rekor pribadi Anda sendiri dan memantau peningkatannya.',
    },
    {
      question: 'Kapan pengatur waktu mulai berjalan?',
      answer:
        'Hitung mundur tetap berhenti di durasi penuh mode hingga tekanan pertama Anda pada tombol Spasi atau sentuhan pertama pada tombol TOMBOL SPASI di layar, sehingga tangan Anda bisa siap sebelum waktu mulai.',
    },
    {
      question: 'Bisakah saya menguji kerusakan keyboard dengan tes ini?',
      answer:
        'Ya, pilih mode Bebas lalu tekan tombol spasi perlahan sepuluh atau dua puluh kali sambil memantau total Ketukan. Karena menahan tombol tidak menambah hitungan, angka yang terlewat atau melonjak ganda membantu mendeteksi switch aus atau kotor.',
    },
    {
      question: 'Apa arti ketukan per detik?',
      answer:
        'Ketukan / dtk adalah rata-rata kecepatan Anda yang dihitung dari total ketukan dibagi detik yang berlalu (ketukan ÷ detik). Pada mode berwaktu nilainya diperbarui langsung dan terkunci pada rata-rata akhir begitu waktu selesai.',
    },
    {
      question: 'Apakah alat ini sama dengan gim Spacebar Clicker?',
      answer:
        'Tidak, halaman ini adalah tes kecepatan di browser untuk mengukur seberapa cepat Anda menekan tombol spasi dalam mode Bebas, 1s, 5s, 10s, dan 30s. Ini bukan gim idle dengan toko, koin, atau pengali otomatis.',
    },
    {
      question: 'Apakah alat ini bisa dipakai di ponsel?',
      answer:
        'Ya, Anda dapat mengetuk tombol besar TOMBOL SPASI langsung di layar ponsel atau tablet, atau menghubungkan keyboard Bluetooth. Semua mode berwaktu, rekor tersimpan, dan unduhan kartu PNG juga berjalan di browser ponsel.',
    },
  ],

  moreToolsTitle: 'Alat Penghitung Lainnya',
}
