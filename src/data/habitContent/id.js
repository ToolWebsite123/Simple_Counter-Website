// Indonesian content for /id/habit-counter.
// Main search term (aligned with glossary + Google Autocomplete id/id): "pelacak kebiasaan".

export const HABIT_ID = {
  intro:
    'Gunakan pelacak kebiasaan online gratis ini untuk membangun rutinitas yang konsisten, menandai sasaran harian, dan melihat kemajuan Anda lewat tampilan 14 hari. Alat habit tracker pribadi berbasis browser ini tidak memerlukan pendaftaran, menyimpan semua data di perangkat Anda, dan tetap berjalan offline setelah kunjungan pertama.',
  intent:
    'Tambahkan kebiasaan, atur sasaran harian, lalu ketuk **+1** setiap kali melakukannya agar tetap konsisten, atau langsung lihat [cara menggunakannya](#how-to-use-the-habit-tracker).',

  whatIs: {
    title: 'Apa itu pelacak kebiasaan?',
    paragraphs: [
      'Alat pencatat sederhana merekam apakah Anda menyelesaikan sebuah rutinitas setiap hari sehingga usaha Anda tetap terlihat, bukan sekadar diingat di kepala. Penulis James Clear menjelaskan pendekatan dasarnya seperti menempel kalender di dinding lalu menandai setiap hari Anda menjalankan kebiasaan tersebut.',
      'Banyak daftar centang hanya menyediakan kotak ya atau tidak sehingga kemajuan bertahap sulit terlihat. Menghitung angka secara rinci jauh lebih fleksibel: Anda bisa mencatat `8` gelas air, `20` halaman dibaca, atau `33` dzikir harian satu ketukan demi satu ketukan hingga bilah harian mencapai `100%`.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan pelacak kebiasaan',
    lead: 'Halaman ini dibuka dengan tiga kartu awal (**Gelas Air** `8`, **Halaman Dibaca** `20`, dan **Dzikir / Meditasi Harian** `33`) agar Anda bisa langsung mulai atau mengubahnya sesuai rutinitas:',
    steps: [
      '**Masukkan nama kebiasaan:** ketik rutinitas pada kolom **Kebiasaan Harian Baru** di bagian atas.',
      '**Atur Sasaran Harian:** pilih bilangan bulat mulai dari `1` ke atas (bawaan `10`).',
      '**Klik + Tambah Kebiasaan:** kartu baru muncul di bawah dengan warna sendiri, bilah progres, dan kotak 14 hari.',
      '**Ketuk +1 atau − sepanjang hari:** tekan **+1** tiap selesai satu unit (boleh melampaui sasaran) atau tekan **−** untuk mengurangi ketukan berlebih hingga `0`.',
      '**Ubah atau hapus kartu:** klik **✎** untuk mengganti nama atau sasaran, atau klik **✕** (tersedia saat ada lebih dari satu kebiasaan) untuk menghapus kartu beserta riwayatnya.',
      '**Tinjau kotak 14 hari:** arahkan kursor ke kotak mana pun di bawah kartu untuk melihat jumlah tepat pada tanggal tersebut dibandingkan sasaran Anda.',
    ],
    screenTitle: 'Apa yang ditampilkan di layar',
    screenLead:
      'Setiap kartu pada pelacak kebiasaan ini menampilkan progres hari ini dan riwayat terbaru dalam satu tampilan:',
    colItem: 'Bagian',
    colMeaning: 'Artinya',
    screenRows: [
      {
        item: 'Hari ini x / sasaran (%)',
        meaning: 'Hitungan hari ini, sasaran harian, dan persentase menuju 100%',
      },
      {
        item: 'Bilah progres',
        meaning: 'Isian warna yang menunjukkan seberapa dekat Anda dengan sasaran hari ini',
      },
      {
        item: 'Lencana ✓ Sasaran Tercapai',
        meaning: 'Muncul bersama bingkai hijau begitu hitungan hari ini mencapai sasaran',
      },
      {
        item: 'Beruntun',
        meaning: 'Jumlah hari lokal berturut-turut saat sasaran tercapai (hingga 365 hari)',
      },
      {
        item: 'Kotak 14 hari',
        meaning: '14 hari terakhir: warna penuh = tercapai, warna tipis = sebagian, abu-abu = nol',
      },
      {
        item: 'Tombol ✎',
        meaning: 'Membuka kolom langsung di kartu untuk mengubah nama atau sasaran harian',
      },
      {
        item: 'Tombol ✕',
        meaning: 'Meminta konfirmasi lalu menghapus kebiasaan dan riwayatnya (jika ada 2+ kartu)',
      },
      {
        item: 'Tombol 🔊 / 🔇',
        meaning: 'Menyalakan atau mematikan bunyi klik serta nada saat sasaran tercapai',
      },
    ],
  },

  streaks: {
    title: 'Cara kerja catatan beruntun',
    paragraphs: [
      'Catatan beruntun harian menghitung hari kalender lokal berturut-turut saat total Anda mencapai atau melampaui sasaran harian. Hari ini berlaku sebagai masa tenggang: jika kemarin Anda memenuhi sasaran dan hari ini belum selesai, angka beruntun sebelumnya tetap tampil sampai tengah malam lalu bertambah satu segera setelah sasaran hari ini terpenuhi.',
      'Jika hari sebelumnya berakhir di bawah sasaran (nol atau sebagian), hitungan beruntun aktif kembali ke `0 hari`, meskipun kotak parsial tetap berwarna tipis di tampilan 14 hari. Jika sempat terlewat, terapkan aturan praktis James Clear untuk tidak melewatkan dua hari berturut-turut agar ritme segera pulih besok.',
      'Perhitungan memeriksa hingga `365` hari lokal berdasarkan jam perangkat Anda sehingga pergantian hari terjadi tepat di tengah malam setempat. Kotak warna 14 hari di bawah kartu tetap memperlihatkan upaya terakhir Anda, dan bila Anda tidak sengaja mengetuk **+1** terlalu banyak hari ini, cukup tekan **−** tanpa mengubah catatan hari sebelumnya.',
    ],
  },

  ideas: {
    title: 'Kebiasaan yang bisa dipantau dan ide sasaran harian',
    lead: 'Memilih kebiasaan untuk dipantau paling efektif jika dimulai dari tiga atau empat rutinitas realistis agar layar tetap fokus. Kebiasaan yang baik punya satuan jelas yang cepat diketuk; bila rutinitas Anda berupa latihan set dan jeda istirahat seperti push-up atau squat, padukan halaman ini dengan [penghitung repetisi](tool:rep-counter) kami:',
    colHabit: 'Kebiasaan',
    colGoal: 'Contoh sasaran harian',
    rows: [
      { habit: 'Gelas air', goal: '8 gelas' },
      { habit: 'Halaman dibaca', goal: '20 halaman' },
      { habit: 'Langkah (dalam ribuan)', goal: '8 (untuk 8.000 langkah)' },
      { habit: 'Push-up', goal: '30 repetisi' },
      { habit: 'Menit meditasi', goal: '10 menit' },
      { habit: 'Hari bebas kebiasaan lama', goal: '1 tanda per hari' },
    ],
    closingParagraphs: [
      'Pilih sasaran harian yang cukup ringan untuk diselesaikan bahkan di hari sibuk, karena menuntaskan sasaran sederhana setiap hari membangun momentum jauh lebih kuat dibanding sasaran berat yang sering terlewat. Anda dapat langsung menyesuaikan tiga kartu awal lewat **✎** atau menghapus yang tidak diperlukan lewat **✕** dengan menyisakan minimal satu kartu aktif, lalu menaikkan sasaran atau menambah kartu baru lewat **+ Tambah Kebiasaan**.',
      'Menggabungkan beberapa kebiasaan sehat sederhana dengan satu fokus pribadi membuat pencatatan harian terasa ringan. Perlu diingat bahwa halaman ini hanya menyediakan informasi umum dan alat hitung pribadi, bukan nasihat medis maupun pendampingan klinis. Untuk dzikir terstruktur dengan pilihan bacaan dan putaran 33/99/100, buka [tasbih digital](tool:tasbih-counter) kami.',
    ],
  },

  cadence: {
    title: 'Pemantauan harian, mingguan, atau bulanan',
    paragraphs: [
      'Pelacak kebiasaan ini dibuat khusus untuk rutinitas harian yang diperbarui setiap tengah malam waktu setempat. Alat ini tidak memiliki pengaturan jadwal mingguan, tampilan bulanan, ataupun grafik tahunan.',
      'Jika Anda menjalankan sasaran mingguan (seperti lari tiga kali seminggu) atau tantangan pribadi 30 hari, ada dua cara mudah: bagi volume mingguan dengan tujuh untuk membuat sasaran harian kecil, atau catat `1` pada hari Anda menyelesaikan aktivitas lalu lihat kotak 14 hari untuk mengecek jumlah hari yang terisi dalam dua minggu terakhir.',
    ],
  },

  comparison: {
    title: 'Alat online vs aplikasi ponsel dan lembar cetak',
    lead: 'Aplikasi ponsel, lembar kertas cetak, dan penghitung browser menawarkan kompromi berbeda antara kepraktisan dan privasi. Halaman ini berjalan langsung di browser tanpa pendaftaran, sementara aplikasi ponsel menyediakan notifikasi dan lembar cetak tetap sepenuhnya offline di meja Anda:',
    colFeature: 'Fitur',
    colPage: 'Halaman ini',
    colApps: 'Aplikasi ponsel',
    colPaper: 'Kertas atau PDF',
    colNotion: 'Notion atau spreadsheet',
    rows: [
      {
        feature: 'Pendaftaran',
        page: 'Tidak ada',
        apps: 'Umumnya wajib',
        paper: 'Tidak ada',
        notion: 'Perlu akun',
      },
      {
        feature: 'Pengingat',
        page: 'Tidak ada',
        apps: 'Notifikasi push',
        paper: 'Tidak ada',
        notion: 'Manual atau add-on berbayar',
      },
      {
        feature: 'Sinkronisasi perangkat',
        page: 'Satu browser saja',
        apps: 'Sinkronisasi cloud',
        paper: 'Lembar fisik saja',
        notion: 'Sinkronisasi cloud',
      },
      {
        feature: 'Privasi',
        page: 'Disimpan lokal di browser',
        apps: 'Disimpan di server aplikasi',
        paper: 'Tetap di kertas',
        notion: 'Disimpan di ruang kerja cloud',
      },
    ],
  },

  faqTitle: 'Pertanyaan Umum',
  faqs: [
    {
      question: 'Apakah data kebiasaan saya bersifat pribadi?',
      answer:
        'Ya, setiap kebiasaan, hitungan harian, dan pilihan bunyi tersimpan murni di localStorage browser Anda tanpa akun dan tanpa unggah ke server. Perlu diingat bahwa menghapus data situs atau cookie browser akan menghapus kebiasaan dan riwayat yang tersimpan.',
    },
    {
      question: 'Apakah kebiasaan saya tersinkronisasi antara ponsel dan komputer?',
      answer:
        'Tidak, halaman ini tidak memakai akun cloud maupun sinkronisasi lintas perangkat. Setiap browser menyimpan daftarnya sendiri secara lokal, jadi pilih satu perangkat yang paling sering Anda gunakan setiap hari.',
    },
    {
      question: 'Apa yang terjadi pada catatan beruntun jika terlewat satu hari?',
      answer:
        'Melewatkan satu hari penuh sebelumnya (atau belum mencapai sasaran harian) memutus rantai dan mengatur ulang tampilan beruntun ke 0 hari, sementara hasil hari sebelumnya tetap terlihat di kotak 14 hari. Ikuti prinsip James Clear untuk tidak melewatkan dua hari berturut-turut dan kembali lagi esok harinya.',
    },
    {
      question: 'Bisakah dipakai untuk menghitung hari bebas kebiasaan tertentu?',
      answer:
        'Bisa, tambahkan kebiasaan baru dengan Sasaran Harian 1 lalu ketuk +1 setiap hari Anda berhasil menjaganya. Angka beruntun menampilkan hari berturut-turut yang tersimpan lokal, namun halaman ini hanyalah alat hitung pribadi dan informasi umum, bukan nasihat medis atau dukungan klinis.',
    },
    {
      question: 'Bisakah sasaran harian diubah di kemudian hari?',
      answer:
        'Ya, klik ikon ✎ pada kartu mana pun, ubah angka sasaran, lalu klik Simpan. Hitungan hari-hari sebelumnya tetap tersimpan, dan catatan beruntun serta warna kotak 14 hari otomatis dihitung ulang mengikuti sasaran baru.',
    },
    {
      question: 'Berapa banyak kebiasaan yang bisa dipantau bersamaan?',
      answer:
        'Tidak ada batas maksimal yang dikunci di alat ini (hanya minimal satu kebiasaan yang harus tetap ada agar kartu terakhir tidak terhapus). Sebagian besar orang lebih konsisten jika memulai dengan tiga atau empat kebiasaan harian dulu.',
    },
  ],

  moreToolsTitle: 'Alat Penghitung Lainnya',
}
