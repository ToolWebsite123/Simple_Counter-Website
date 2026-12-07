export const ID_HOME_CONTENT = {
  spaceKey: 'Spasi',
  intro:
    'Gunakan penghitung angka online gratis ini untuk menambah, mengurangi, dan mencatat jumlah langsung di peramban Anda. Tanpa perlu mendaftar, tersimpan otomatis di perangkat, dan tetap berfungsi tanpa internet setelah kunjungan pertama.',
  intentBefore: 'Ketuk',
  intentMid1: 'atau tekan',
  intentMid2: 'untuk menambah, tekan',
  intentMid3: 'untuk mengurangi, atau lihat',
  intentLinkText: 'cara menggunakannya',

  whatIs: {
    title: 'Apa itu penghitung angka online?',
    paragraphs: [
      'Penghitung angka adalah alat digital yang memperbarui jumlah berjalan setiap kali Anda mengetuk tombol atau menekan papan ketik. Daripada menghitung di kepala atau mencoret kertas, Anda memperbarui satu jumlah yang jelas dengan sekali ketuk.',
      'Berbeda dengan alat hitung genggam mekanis yang hanya menambah satu dan menghapus semuanya dengan tuas putar, alat digital memberi kendali penuh. Anda dapat mengurungkan kesalahan, langsung melompat ke nilai awal mana pun, mengubah ukuran langkah, dan meninjau riwayat sesi.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan penghitung angka',
    lead: 'Semua kontrol utama berada di dalam kartu di atas, sehingga penghitung angka ini siap dipakai dalam hitungan detik. Ikuti langkah berikut untuk mengubah hitungan atau menyesuaikan pengaturan:',
    steps: [
      {
        lead: 'Hitung maju:',
        body: 'Klik tombol + berwarna biru atau tekan Spasi, ↑, →, +, atau = untuk menambah satu langkah.',
      },
      {
        lead: 'Hitung mundur:',
        body: 'Klik − atau tekan ↓, ←, -, atau _ untuk mengurangi satu langkah.',
      },
      {
        lead: 'Atur angka awal:',
        body: 'Klik angka besar yang tampil, ketik bilangan bulat apa saja, lalu tekan Enter untuk langsung berpindah. Buka Pengaturan (ikon roda gigi) dan ubah Nilai Awal untuk menentukan angka tujuan saat diatur ulang.',
      },
      {
        lead: 'Pilih ukuran langkah:',
        body: 'Pilih +1, +5, +10, atau +100 pada bilah Langkah, atau klik + Khusus untuk memasukkan bilangan bulat positif apa pun.',
      },
      {
        lead: 'Tetapkan sasaran:',
        body: 'Klik label Sasaran di atas angka untuk memilih 33, 99, 100, 1000, atau sasaran khusus. Buka Pengaturan untuk menentukan batas minimum dan maksimum sekaligus.',
      },
      {
        lead: 'Urungkan atau atur ulang:',
        body: 'Tekan U atau Ctrl+Z untuk mengurungkan hingga 50 perubahan, Ctrl+Y untuk mengulangi, atau R (atau tombol Ulang) untuk kembali ke nilai awal.',
      },
    ],
  },

  shortcuts: {
    heading: 'Pintasan papan ketik',
    colKey: 'Tombol',
    colAction: 'Tindakan',
    rows: [
      { keys: 'Spasi, ↑, →, +, =', action: 'Tambah satu langkah' },
      { keys: '↓, ←, -, _', action: 'Kurangi satu langkah' },
      { keys: 'U atau Ctrl+Z (Cmd+Z)', action: 'Urungkan perubahan terakhir (50 langkah)' },
      { keys: 'Ctrl+Y atau Ctrl+Shift+Z', action: 'Ulangi perubahan yang diurungkan (50 langkah)' },
      { keys: 'R', action: 'Kembalikan ke nilai awal' },
      { keys: 'F', action: 'Aktifkan atau keluar dari layar penuh (Esc keluar)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Pencarian cepat alat' },
    ],
    note: 'Pintasan papan ketik dijeda otomatis saat Anda mengetik di kolom input atau membuka jendela dialog.',
  },

  countUpDown: {
    title: 'Hitung maju, hitung mundur, dan atur ulang',
    lead: 'Setiap pekerjaan memiliki ritme berbeda, sehingga Anda dapat menyesuaikan kelipatan langkah maupun perilaku atur ulang langsung di halaman ini. Opsi Konfirmasi sebelum atur ulang aktif secara bawaan di Pengaturan untuk mencegah penghapusan tidak sengaja, dan bisa dimatikan untuk pengaturan ulang instan.',
    boxes: [
      {
        title: 'Menentukan angka awal',
        body: 'Alat hitung seharusnya tidak memaksa Anda selalu mulai dari nol. Mengklik angka besar memungkinkan Anda melompat ke bilangan bulat mana pun di tengah sesi, sedangkan Nilai Awal di Pengaturan menentukan angka yang dipulihkan tombol Ulang. Fitur ini sangat membantu saat melanjutkan pemeriksaan stok dari angka 250 atau menghitung mundur dari 50.',
      },
      {
        title: 'Langkah khusus: +1, +5, +10, +100',
        body: 'Mengubah kelipatan langkah mempercepat perhitungan massal saat barang datang dalam kemasan. Misalnya, jika setiap dus gudang berisi 10 unit, pilih +10 di bilah bawah agar tiap ketukan maju rapi dari 10 ke 20, 30, dan 40. Untuk isi kemasan seperti 12 atau 24, klik + Khusus lalu masukkan bilangan bulat mulai dari 1 ke atas.',
      },
      {
        title: 'Peringatan sasaran',
        body: 'Mengaktifkan sasaran akan menampilkan bilah kemajuan di bawah angka dengan batas minimum, persentase capaian, dan nilai sasaran. Saat sasaran tercapai, hitungan berhenti dan memicu kilau hijau, konfeti, bunyi selesai (jika bunyi aktif), getaran ponsel, serta pengumuman suara bila fitur Ucapkan Angka aktif.',
      },
    ],
  },

  features: {
    title: 'Fitur penghitung online',
    lead: 'Selain menambah dan mengurangi, alat gratis ini menyediakan pengelolaan daftar, riwayat, dan opsi tampilan dalam satu antarmuka yang bersih.',
    multi: {
      title: 'Banyak daftar tersimpan',
      beforeLink:
        'Klik Penghitung di sudut kiri atas untuk membuat jumlah bernama atau memuat templat cepat (air minum, olahraga, kotak stok, bacaan, atau tasbih). Anda dapat mengganti nama, menggandakan, mencari, mengurutkan, dan berpindah antar daftar kapan saja. Untuk memantau 2 hingga 12 jumlah berdampingan dengan Total Keseluruhan langsung, buka',
      linkText: 'alat grid multi penghitung kami',
      afterLink: '.',
    },
    history: {
      title: 'Riwayat, penanda, dan ekspor',
      bullets: [
        {
          lead: 'Catatan aktivitas dan statistik:',
          body: 'Buka Riwayat untuk melihat hingga 500 catatan, nilai puncak, perubahan bersih, total aktivitas, dan kecepatan aktif (hitungan per menit).',
        },
        {
          lead: 'Grafik dan penanda:',
          body: 'Lihat peta aktivitas 24 jam, grafik 7 hari atau 4 minggu, serta sematkan catatan berstempel waktu (seperti Kloter #2).',
        },
        {
          lead: 'Ekspor dan bagikan:',
          body: 'Unduh laporan CSV, Excel (.xls), atau PDF siap cetak dari Riwayat, simpan kartu PNG atau tautan dari Bagikan, atau cadangkan semua daftar sebagai JSON di dalam Penghitung.',
        },
      ],
    },
    autosave: {
      title: 'Simpan otomatis dan pakai tanpa internet',
      beforeCode: 'Situs ini menyimpan daftar, pengaturan, riwayat urungkan, dan catatan Anda secara lokal di',
      afterCode:
        'peramban dan menyinkronkannya di seluruh tab terbuka pada peramban yang sama. Tidak ada data yang diunggah ke akun awan, sehingga jumlah Anda tetap aman setelah halaman dimuat ulang atau ditutup. Karena tersimpan di penyimpanan peramban, data akan terhapus saat jendela penyamaran ditutup atau data situs dibersihkan; setelah kunjungan pertama, cache peramban menyimpan aplikasi untuk penggunaan tanpa internet.',
    },
    display: {
      title: 'Layar penuh, bunyi, dan mode gelap',
      bullets: [
        {
          lead: 'Mode ketuk layar penuh:',
          body: 'Tekan F untuk memperbesar tampilan angka dan ketuk di mana saja pada area tampilan untuk menambah hitungan.',
        },
        {
          lead: 'Bunyi, pembacaan angka, dan perintah suara:',
          body: 'Aktifkan salah satu dari empat efek bunyi bawaan peramban (Lembut, Mekanis, Kayu, Digital), pembacaan angka otomatis, getaran ponsel, atau perintah suara di peramban yang mendukung.',
        },
        {
          lead: 'Tema, layar aktif, dan sematkan:',
          body: 'Beralih antara mode terang atau gelap, pilih dari 10 tema atau warna khusus, atur ukuran angka (K hingga SB atau Oto), aktifkan Layar Aktif, atau salin kode iframe melalui Sematkan.',
        },
      ],
    },
  },

  useCases: {
    title: 'Apa saja yang bisa dihitung di sini?',
    lead: 'Penghitung angka ini cocok untuk hampir semua rutinitas saat jumlah cepat lebih praktis daripada catatan kertas. Baik saat menghitung di komputer maupun di ponsel, memilih alat yang tepat menjaga catatan Anda tetap akurat.',
    colUse: 'Kegunaan',
    colExample: 'Contoh',
    colTool: 'Alat terbaik di situs ini',
    rows: [
      {
        use: 'Cek stok gudang',
        example: 'Menghitung dus per +5 atau +10 dengan catatan berstempel waktu dan ekspor CSV',
        tool: 'Halaman ini',
        isThisPage: true,
      },
      {
        use: 'Belajar dan membaca',
        example: 'Mencatat halaman terbaca, kartu hafalan, atau soal latihan yang selesai',
        tool: 'Halaman ini',
        isThisPage: true,
      },
      {
        use: 'Kapasitas pengunjung',
        example: 'Mencatat pengunjung masuk dan keluar sesuai batas kapasitas ruangan',
        tool: 'Penghitung Orang',
        isThisPage: false,
      },
      {
        use: 'Permainan dan pertandingan',
        example: 'Mencatat skor tim secara berdampingan (+1, +2, +3)',
        tool: 'Papan Skor',
        isThisPage: false,
      },
      {
        use: 'Interval berjangka',
        example: 'Menambah otomatis pada jeda waktu tetap tanpa mengetuk',
        tool: 'Penghitung Otomatis',
        isThisPage: false,
      },
      {
        use: 'Set olahraga',
        example: 'Mencatat repetisi dan set latihan dengan waktu istirahat otomatis',
        tool: 'Penghitung Repetisi',
        isThisPage: false,
      },
    ],
  },

  comparison: {
    title: 'Penghitung angka online vs alat hitung genggam',
    beforeLink:
      'Alat berbasis peramban menggantikan tombol pegas fisik dengan fitur urungkan, langkah khusus, dan catatan tersimpan. Jika Anda menginginkan area ketuk lebar dengan tab cepat di peramban, coba',
    linkText: 'alat hitung manual online kami',
    afterLink: '.',
    colFeature: 'Fitur',
    colOnline: 'Penghitung online',
    colHandheld: 'Alat genggam mekanis',
    rows: [
      {
        feature: 'Hitung maju dan mundur',
        online: 'Tambah, kurang, angka negatif, Urungkan/Ulangi 50 langkah',
        handheld: 'Hanya tambah +1; tidak bisa urungkan',
      },
      {
        feature: 'Langkah khusus',
        online: '+1, +5, +10, +100, atau bilangan bulat khusus',
        handheld: 'Tetap +1 tiap tekan',
      },
      {
        feature: 'Banyak jumlah',
        online: 'Beri nama, cari, dan pindah antar banyak daftar tersimpan',
        handheld: 'Satu alat fisik untuk tiap jumlah',
      },
      {
        feature: 'Peringatan sasaran',
        online: 'Bilah kemajuan, kilau hijau, konfeti, bunyi, dan getaran',
        handheld: 'Tidak ada',
      },
      {
        feature: 'Riwayat dan ekspor',
        online: '500 catatan, penanda, grafik, CSV, Excel, PDF, dan JSON',
        handheld: 'Tidak ada (atur ulang menghapus semuanya)',
      },
      {
        feature: 'Perangkat',
        online: 'Ponsel, tablet, atau komputer apa pun; aktif tanpa internet',
        handheld: 'Tanpa baterai; pegas mekanis',
      },
    ],
  },

  whichCounter: {
    title: 'Alat hitung mana yang sebaiknya Anda pilih?',
    lead: 'Sesuaikan alat dengan cara angka Anda berubah agar setiap ketukan tetap ringkas.',
    colNeed: 'Kebutuhan',
    colTool: 'Alat',
    rows: [
      {
        need: 'Hitung manual maju/mundur dengan langkah, sasaran, riwayat, dan ekspor',
        tool: 'Halaman ini',
        isThisPage: true,
      },
      {
        need: 'Penghitungan otomatis tanpa sentuh pada jeda 0,1 dtk hingga 60 dtk',
        tool: 'Penghitung Otomatis (di bawah)',
        isThisPage: false,
      },
      {
        need: 'Menghitung mundur durasi waktu tertentu dengan alarm',
        tool: 'Penghitung Mundur (di bawah)',
        isThisPage: false,
      },
      {
        need: 'Menghitung klik tetikus atau ketukan dengan kecepatan CPS langsung',
        tool: 'Penghitung Klik (di bawah)',
        isThisPage: false,
      },
    ],
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apa itu penghitung angka?',
      answer:
        'Ini adalah alat digital yang menjaga jumlah berjalan saat Anda menambah atau mengurangi nilai dengan mengklik atau menekan tombol. Alat ini menggantikan coretan kertas dengan pembaruan instan, langkah khusus, fitur urungkan, dan catatan yang bisa diekspor.',
    },
    {
      question: 'Apa alat hitung online terbaik untuk digunakan?',
      answer:
        'Pilihan terbaik bergantung pada kebutuhan Anda. Untuk hitungan manual yang fleksibel dengan langkah khusus, sasaran, daftar tersimpan, serta ekspor CSV atau JSON, halaman ini gratis tanpa daftar; untuk skor tim, kapasitas pintu, atau jeda berjangka, pilih alat khusus di bawah.',
    },
    {
      question: 'Berapa banyak penghitung yang bisa digunakan bersamaan?',
      answer:
        'Di panel Penghitung pada halaman ini, Anda dapat membuat dan berpindah antar sebanyak mungkin daftar terpisah sesuai kapasitas penyimpanan peramban (pemulihan JSON mengimpor hingga 100 daftar sekaligus). Untuk memantau dan mengetuk 2 hingga 12 jumlah berdampingan di satu layar, buka Multi Penghitung.',
    },
    {
      question: 'Apakah hitungan saya tetap tersimpan jika peramban ditutup?',
      answer:
        'Ya, jumlah, pengaturan, dan catatan aktivitas Anda tersimpan otomatis ke localStorage peramban, sehingga tetap tersedia saat halaman dimuat ulang atau peramban yang sama dibuka kembali. Data tidak tersinkron antar perangkat dan akan terhapus jika jendela penyamaran ditutup atau data situs dibersihkan.',
    },
    {
      question: 'Apakah alat ini berfungsi tanpa internet?',
      answer:
        'Ya, setelah pemuatan pertama pada peramban yang mendukung cache tanpa internet. Karena tampilan, bunyi sintetis, penyimpanan lokal, serta ekspor CSV, Excel, dan JSON berjalan di perangkat Anda, penghitungan tetap berlanjut tanpa koneksi internet.',
    },
    {
      question: 'Bisakah saya menghitung mundur atau di bawah nol?',
      answer:
        'Ya, klik − atau tekan tombol panah bawah untuk mengurangi langkah kapan saja. Saat batas dimatikan, angka bebas turun di bawah nol, dan saat Batas & Sasaran aktif Anda juga dapat memasukkan nilai minimum negatif di Pengaturan.',
    },
    {
      question: 'Apakah ada batas angka maksimum yang dapat dihitung?',
      answer:
        'Saat batas dimatikan, tidak ada batas bawaan, dan perhitungan bilangan bulat JavaScript tetap akurat hingga 9.007.199.254.740.991 sambil mengecilkan ukuran huruf otomatis untuk angka panjang. Saat batas sasaran aktif, hitungan berhenti di nilai maksimum yang Anda atur.',
    },
    {
      question: 'Apakah ini alat hitung interaktif atau penghitung animasi untuk situs web?',
      answer:
        'Halaman ini adalah alat hitung manual untuk menambah dan mengurangi angka langsung di peramban, bukan animasi statistik pemasaran. Jika Anda ingin memasang alat hitung yang bisa diklik di situs web atau blog sendiri, klik tombol Sematkan di atas kartu untuk menyalin kode iframe ringan.',
    },
  ],

  moreToolsTitle: 'Alat hitung lainnya',
}

