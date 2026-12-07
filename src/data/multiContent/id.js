// Indonesian content for /id/multi-counter.
// Main search term (verified via Google Autocomplete id/id): "multi penghitung" (also mentions "multi counter").

export const MULTI_ID = {
  intro:
    'Gunakan multi penghitung online gratis ini, juga dikenal sebagai multi counter, untuk mencatat 2 hingga 12 jumlah berdampingan di satu layar dengan Total Keseluruhan langsung. Jalankan beberapa penghitung di peramban tanpa daftar akun, dengan penyimpanan lokal otomatis dan dukungan offline setelah kunjungan pertama.',
  intent:
    'Tekan **+ Tambah** untuk setiap item lalu ketuk **+** atau **−** di kartunya agar cepat menghitung banyak kategori sekaligus, atau lompat ke [cara menggunakannya](#how-to-use-the-multi-counter).',

  whatIs: {
    title: 'Apa itu multi penghitung?',
    paragraphs: [
      'Multi penghitung menempatkan beberapa kartu hitungan independen dalam satu layar bersama sehingga Anda tidak perlu berpindah tab saat memantau berbagai kategori. Alih-alih membawa banyak alat klik fisik, semua angka tetap terlihat bersamaan.',
      'Alat ini praktis untuk menghitung banyak hal sekaligus seperti stok barang, jenis kendaraan di jalan, jawaban survei, atau kelompok kelas. Setiap kartu memperbarui bilah persentasenya sendiri dan langsung masuk ke jumlah gabungan.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan multi penghitung',
    lead: 'Kisi ini langsung terbuka dengan empat kartu siap pakai (`Item A` sampai `Item D`) agar Anda dapat menghitung dalam hitungan detik:',
    steps: [
      '**Tambah atau hapus kartu:** klik **+ Tambah** di kanan atas untuk menambah hingga 12 penghitung, atau klik **✕** pada kartu mana saja untuk menghapusnya (minimal 2 kartu tetap tampil).',
      '**Ubah nama dan pilih warna:** klik judul kartu mana saja untuk mengetik label khusus lalu klik kotak warna di sebelahnya agar tiap kartu punya warna berbeda.',
      '**Pilih langkah tiap kartu:** tekan `+1`, `+5`, atau `+10` di dalam kartu sehingga setiap kategori bertambah dengan kelipatan sendiri.',
      '**Ketuk untuk menambah atau mengurangi:** klik tombol berwarna **+** untuk menambah satu langkah, **−** untuk mengurangi (mendukung angka negatif), atau **0** untuk mengosongkan kartu itu saja.',
      '**Urutkan dan pantau jumlah:** beralih antara **Urutan**, **Tertinggi**, dan **A–Z** sambil melihat **Total Keseluruhan** serta bilah **% dari total** pada setiap kartu.',
      '**Ekspor atau atur ulang:** klik **CSV** untuk mengunduh lembar data berisi semua kartu dan Total Keseluruhan, atau klik **Atur Ulang Semua** untuk mengembalikan semua kartu ke nol.',
    ],
  },

  features: {
    title: 'Fitur kisi multi penghitung',
    lead: 'Semua kontrol dalam multi penghitung online ini berjalan secara lokal di peramban Anda tanpa batas berbayar:',
    colFeature: 'Fitur',
    colDoes: 'Fungsinya',
    rows: [
      {
        feature: '2 hingga 12 kartu',
        does: 'Dimulai dari 4 kartu; tambah hingga 12 atau kurangi sampai 2',
      },
      {
        feature: 'Total Keseluruhan langsung',
        does: 'Menjumlahkan seluruh kartu penghitung aktif secara otomatis di bagian atas',
      },
      {
        feature: 'Bilah % dari total',
        does: 'Menampilkan persentase pembulatan dan bilah warna tiap kartu',
      },
      {
        feature: 'Langkah per kartu',
        does: 'Pilihan langkah mandiri +1, +5, atau +10 di masing-masing kartu',
      },
      {
        feature: 'Warna khusus',
        does: 'Pemilih warna mengatur garis atas, angka, dan tombol tiap kartu',
      },
      {
        feature: 'Pengurutan',
        does: 'Pindah antara Urutan awal, nilai Tertinggi dulu, atau A–Z menurut nama',
      },
      {
        feature: 'Suara dan getar',
        does: 'Nyalakan atau matikan bunyi klik; getaran halus di ponsel saat diketuk',
      },
      {
        feature: 'Simpan otomatis & CSV',
        does: 'Menyimpan tata letak di localStorage; ekspor CSV lengkap dengan Porsi % dan Total Keseluruhan',
      },
    ],
    closing:
      'Setiap kartu bekerja terpisah di dalam kisi bersama, jadi Anda bisa mengembalikan satu kategori ke nol dengan tombol `0` tanpa mengganggu kartu lain. Mengubah tampilan antara **Urutan**, **Tertinggi**, dan **A–Z** langsung menata ulang layar tanpa mengubah angka tersimpan maupun warna kartu. Karena semua kartu dan setelan tersimpan otomatis di {{localStorage}} peramban, memuat ulang tab atau bekerja offline tetap menjaga seluruh kisi utuh.',
  },

  examples: {
    title: 'Penghitung ganda, tiga, atau 12 kartu: contoh penggunaan',
    lead: 'Sesuaikan kisi dari 2 hingga 12 penghitung tergantung berapa banyak kategori yang Anda pantau sekaligus. Melihat semua kategori berdampingan menghilangkan repot berpindah tab dan menampilkan porsi persentase secara langsung. Jika Anda butuh peringatan kapasitas ruangan khusus alih-alih kisi umum, gunakan [penghitung orang](tool:people-counter) kami:',
    colSetup: 'Susunan',
    colExample: 'Contoh',
    colCounters: 'Penghitung',
    rows: [
      {
        setup: 'Penghitung ganda (2)',
        example: 'Jajak pendapat Ya lawan Tidak, atau pengecekan dua jalur pintu masuk',
        counters: '2 penghitung',
      },
      {
        setup: 'Penghitung tiga (3)',
        example: 'Mobil, sepeda motor, dan bus yang melintas di persimpangan',
        counters: '3 penghitung',
      },
      {
        setup: 'Kisi empat kartu (4)',
        example: 'Empat ukuran produk (S, M, L, XL) saat pengecekan stok',
        counters: '4 penghitung',
      },
      {
        setup: 'Enam hingga dua belas (6–12)',
        example: 'Rak stok banyak barang, pengunjung stan pameran, atau pilihan survei',
        counters: '6–12 penghitung',
      },
    ],
    closing:
      'Panitia acara sering mulai dengan 2 penghitung untuk pintu masuk terpisah, sedangkan peneliti lapangan memperluas ke 6 atau 10 kartu untuk mencatat pengamatan, jenis kendaraan, atau jawaban survei di satu layar tablet. Memberi warna dan langkah berbeda pada tiap kartu mengurangi salah ketuk saat beberapa kategori bergerak bersamaan. Bila Anda memerlukan papan skor olahraga dengan tombol `+1`, `+2`, `+3` dan babak, beralihlah ke [penghitung skor](tool:score-counter) kami.',
  },

  vsSeparate: {
    title: 'Satu kisi multi penghitung dibanding penghitung terpisah',
    lead: 'Multi penghitung dalam satu kisi menjaga semua kategori terlihat serentak tanpa berpindah tab, sedangkan alat satu kartu menyediakan layar penuh untuk satu tombol besar lengkap dengan riwayat dan sasaran.',
    colFeature: 'Fitur',
    colGrid: 'Kisi banyak kartu',
    colTabs: 'Tab penghitung terpisah',
    rows: [
      {
        feature: 'Tampilan',
        grid: '2 hingga 12 total terlihat sekaligus di layar',
        tabs: 'Satu bidang ketuk besar per tab',
      },
      {
        feature: 'Jumlah gabungan',
        grid: 'Total Keseluruhan langsung dan bilah % porsi',
        tabs: 'Total terpisah pada tiap tab',
      },
      {
        feature: 'Pilihan langkah',
        grid: '+1, +5, +10 per kartu',
        tabs: '+1, +5, +10, +100, atau khusus',
      },
      {
        feature: 'Ekspor',
        grid: 'CSV satu klik untuk semua kartu',
        tabs: 'Riwayat 500 entri, grafik, dan CSV/Excel/PDF/JSON',
      },
    ],
    closing:
      'Jika Anda hanya memerlukan satu bidang ketuk raksasa dengan sasaran, urungkan, dan riwayat lengkap, buka **Penghitung Tally** pada daftar di bawah.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apa itu multi penghitung?',
      answer:
        'Ini adalah kisi di peramban yang menampilkan 2 hingga 12 kartu hitungan mandiri di satu layar secara bersamaan. Alat ini menjumlahkan setiap kartu ke Total Keseluruhan langsung dan menghitung persentase tiap kategori otomatis.',
    },
    {
      question: 'Bisakah saya memberi warna berbeda untuk setiap penghitung?',
      answer:
        'Ya, klik kotak pemilih warna di pojok kanan atas kartu mana saja untuk memilih warna sesuai selera. Warna pilihan langsung memperbarui garis atas, angka, bilah progres, dan tombol tambah kartu tersebut serta tersimpan di peramban.',
    },
    {
      question: 'Apa arti persentase dari total pada kartu?',
      answer:
        'Setiap kartu membagi nilainya dengan Total Keseluruhan langsung untuk menampilkan porsi persentase bulat beserta bilah visualnya. Saat Total Keseluruhan masih nol, setiap porsi menampilkan 0%.',
    },
    {
      question: 'Bisakah saya mengurutkan kartu penghitung?',
      answer:
        'Ya, gunakan tombol di atas untuk melihat kartu sesuai Urutan awal, nilai Tertinggi dulu, atau abjad A–Z. Mengubah urutan tidak pernah menghapus angka Anda dan preferensi akan diingat.',
    },
    {
      question: 'Bisakah saya mengekspor semua penghitung ke lembar kerja?',
      answer:
        'Ya, klik CSV pada bilah ringkasan untuk mengunduh berkas .csv yang memuat nama, nilai, langkah, porsi persentase tiap penghitung, serta baris Total Keseluruhan. Berkas dapat dibuka langsung di Excel atau Google Sheets.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

