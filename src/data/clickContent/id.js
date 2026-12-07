// Indonesian article for /id/click-counter. Mirrors the English ClickContent structure.
export const CLICK_ID = {
  intro:
    'Gunakan penghitung klik online gratis ini untuk mencatat setiap klik mouse, sentuhan touchpad, atau ketukan layar langsung di peramban Anda. Tanpa perlu mendaftar, total aktif dan sesi terbaru Anda tersimpan di perangkat, dan halaman tetap bekerja offline setelah kunjungan pertama.',
  intent:
    'Klik di mana saja dalam kotak atau tekan <kbd>Spasi</kbd> untuk menghitung satu per satu, tekan **− 1** untuk mengurangi satu, atau lompat ke [cara menggunakan](#how-to-use-the-click-counter).',

  whatIs: {
    title: 'Apa itu penghitung klik?',
    paragraphs: [
      'Penghitung klik adalah alat peramban ringan yang menambah satu pada total layar setiap kali Anda mengeklik mouse, mengetuk layar sentuh, atau menekan tombol papan ketik. Daripada menghitung di kepala, alat ini memperbarui angka besar di layar lengkap dengan efek riak visual setiap kali ditekan.',
      'Alat penghitung genggam tradisional mengharuskan Anda membeli tombol pegas fisik dan hanya menampilkan satu angka. Versi peramban bisa langsung dibuka di ponsel, tablet, atau laptop mana pun, memperbaiki tekanan tidak sengaja lewat **− 1**, menyimpan riwayat sesi secara lokal, dan mengekspor hasil ke CSV.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan penghitung klik',
    lead: 'Semua yang Anda perlukan untuk menghitung klik secara online tersedia di kartu atas, siap dipakai seketika:',
    steps: [
      '**Klik atau tekan Spasi:** Klik di mana saja di dalam kotak bergaris putus-putus, atau tekan <kbd>Spasi</kbd> atau <kbd>↑</kbd> di papan ketik, untuk menambah satu klik.',
      '**Kurangi dengan − 1:** Klik tombol **− 1** di bawah kotak klik untuk menghapus tekanan tidak sengaja (total berhenti di nol dan tidak pernah menjadi negatif).',
      '**Pantau statistik langsung:** Lihat kartu **CPS Langsung**, **CPS Puncak**, **Rata-rata CPS**, dan **Grafik Kecepatan** di atas kotak diperbarui otomatis saat Anda menghitung.',
      '**Nyalakan atau matikan bunyi:** Klik **Bunyi Klik** untuk beralih antara bunyi klik mekanis sintetis dan mode **Bisu** (pilihan Anda tersimpan otomatis).',
      '**Atur ulang, simpan, dan ekspor:** Klik **Atur Ulang & Simpan (R)** untuk mengarsipkan sesi selesai ke daftar tersimpan (hingga 30 sesi) dan mengembalikan angka ke nol, atau klik **Ekspor CSV** untuk mengunduh sesi aktif dan sesi tersimpan.',
    ],
  },

  shortcuts: {
    heading: 'Pintasan papan ketik',
    lead: 'Memakai papan ketik mengubah halaman ini menjadi penghitung cepat tanpa perlu menyentuh mouse:',
    colKey: 'Tombol',
    colAction: 'Fungsi',
    rows: [
      { keys: 'Spasi', action: 'Tambah +1 klik ke total' },
      { keys: '↑ (Panah Atas)', action: 'Tambah +1 klik ke total' },
      { keys: 'R', action: 'Atur ulang dan simpan sesi saat ini' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Cari alat di seluruh situs' },
    ],
    note: 'Pintasan papan ketik berhenti sementara secara otomatis saat kursor berada di dalam kolom teks.',
  },

  features: {
    title: 'Fitur penghitung klik',
    lead: 'Alat ini berfokus pada input yang cepat dan rapi sehingga setiap tekanan tercatat secara akurat:',
    bigArea: {
      title: 'Area klik dan ketuk layar yang luas',
      body: 'Bagian utama berupa zona besar bergaris putus-putus yang dibuat untuk mouse, touchpad, dan layar sentuh. Di ponsel dan tablet, area ini bekerja mulus dengan gaya `touch-manipulation` untuk mencegah zoom ketuk ganda saat mengetuk cepat, disertai efek riak dan getaran singkat.',
    },
    liveStats: {
      title: 'Statistik klik langsung',
      body: 'Empat kartu langsung tampil di atas area klik: **CPS Langsung** (klik dalam 1 detik terakhir), **CPS Puncak** (ledakan 1 detik tertinggi), **Rata-rata CPS** (total klik dibagi durasi sesi), dan **Grafik Kecepatan** animasi yang diperbarui empat kali per detik tanpa mengganggu hitungan Anda.',
    },
    sound: {
      title: 'Bunyi klik',
      body: 'Setiap klik memutar bunyi mekanis jernih yang dihasilkan langsung lewat Web Audio API peramban, tanpa mengunduh berkas audio dan tetap bekerja offline. Klik tombol **Bunyi Klik** kapan saja untuk beralih ke mode **Bisu**.',
    },
    saveExport: {
      title: 'Atur Ulang & Simpan dan ekspor CSV',
      bullets: [
        '**Penyimpanan lokal otomatis:** Total aktif, CPS puncak, pilihan bunyi, dan hingga 30 sesi tersimpan direkam otomatis di {{localStorage}} peramban sehingga memuat ulang halaman tidak menghapus hitungan Anda (membersihkan data situs atau menutup jendela samaran akan menghapus penyimpanan lokal).',
        '**Arsip sesi sekali klik:** Menekan **Atur Ulang & Simpan (R)** mencatat setiap hitungan di atas nol beserta CPS puncak, rata-rata CPS, dan waktunya di bawah **Sesi Tersimpan**, tempat Anda juga bisa menekan **Hapus Riwayat**.',
        '**Unduhan CSV:** Mengeklik **Ekspor CSV** mengunduh berkas `.csv` UTF-8 (`Session`, `Total Clicks`, `Peak CPS`, `Avg CPS`, `Timestamp`) yang terbuka rapi di Excel atau Google Sheets.',
      ],
    },
  },

  vsCps: {
    title: 'Penghitung klik vs tes kecepatan CPS',
    lead: 'Penghitung klik berfokus menjaga total berjalan yang akurat selama Anda perlu menghitung, bukan berpacu melawan waktu singkat. Meskipun angka CPS langsung ditampilkan sebagai referensi, halaman ini tidak memiliki hitungan mundur maupun peringkat kecepatan; jika ingin tantangan berwaktu, buka [tes CPS berwaktu](tool:cps-test) kami.',
    colQuestion: 'Perbandingan',
    colTool: 'Alat ini',
    colCps: 'Tes CPS',
    rows: [
      {
        question: 'Tujuan',
        tool: 'Menjaga total terbuka yang akurat',
        cps: 'Mengukur kecepatan klik dalam durasi tetap',
      },
      {
        question: 'Pengatur waktu',
        tool: 'Tidak ada (berjalan sampai menekan Atur Ulang & Simpan)',
        cps: 'Mode hitung mundur tetap (1 dtk, 5 dtk, 10 dtk, 60 dtk)',
      },
      {
        question: 'Hasil',
        tool: 'Total hitungan, daftar sesi tersimpan, dan ekspor CSV',
        cps: 'Skor CPS akhir, peringkat kecepatan, dan kartu hasil',
      },
      {
        question: 'Cocok untuk',
        tool: 'Menghitung kejadian, pemeriksaan, suara, dan tugas berulang',
        cps: 'Menguji kecepatan klik berbatas waktu',
      },
    ],
  },

  types: {
    title: 'Jenis penghitung: mouse, tombol layar, dan genggam',
    lead: 'Pekerjaan hitung yang berbeda memerlukan klik mouse, tombol layar sentuh, papan ketik, atau alat hitung genggam fisik. Halaman ini menerima klik mouse, sentuhan, dan tombol ketik di satu area luas, sedangkan [penghitung manual online](tool:tally-counter) kami menambahkan banyak tab bernama dan ukuran langkah khusus saat dibutuhkan.',
    colType: 'Jenis',
    colHow: 'Cara menghitung',
    colBest: 'Paling cocok untuk',
    rows: [
      {
        type: 'Input mouse',
        how: 'Klik kiri di dalam area peramban dengan mouse atau touchpad',
        bestFor: 'Kerja meja, uji antarmuka, dan cek tombol mouse',
      },
      {
        type: 'Tombol di layar',
        how: 'Klik atau ketuk tombol besar di peramban komputer maupun ponsel',
        bestFor: 'Layar sentuh, ponsel, dan tablet',
      },
      {
        type: 'Input papan ketik',
        how: 'Menekan Spasi atau ↑ sambil melihat jendela atau layar lain',
        bestFor: 'Hitung di meja tanpa menyentuh mouse',
      },
      {
        type: 'Penghitung genggam fisik',
        how: 'Menekan tuas pegas mekanis atau tombol jempol LCD',
        bestFor: 'Pencatatan pintu luar ruangan tanpa layar',
      },
    ],
    closing:
      'Memilih cara input yang tepat mengurangi kelelahan pada sesi panjang dan mencegah tekanan terlewat. Klik kiri nyaman di meja kerja, sementara area sentuh cocok untuk ponsel dan tablet tanpa alat tambahan. Jika Anda lebih suka menekan satu tombol lebar tanpa mouse, gunakan <kbd>Spasi</kbd> di sini atau buka **Penghitung Tombol Spasi** (pada daftar di bawah).',
  },

  useCases: {
    title: 'Apa saja yang bisa dihitung dengan penghitung klik?',
    lead: 'Penghitung klik sederhana di peramban membantu berbagai pekerjaan harian, belajar, dan pengecekan perangkat tanpa membuka spreadsheet atau memasang aplikasi:',
    items: [
      {
        title: 'Uji antarmuka dan situs web:',
        body: 'Hitung berapa banyak klik yang dibutuhkan alur pengguna pada formulir, menu, atau langkah pembayaran.',
      },
      {
        title: 'Jawaban survei:',
        body: 'Catat jawaban survei lisan maupun kertas dengan cepat sambil membaca lembaran di meja.',
      },
      {
        title: 'Pemungutan suara di kelas:',
        body: 'Hitung angkat tangan atau jajak pendapat cepat di proyektor maupun tablet.',
      },
      {
        title: 'Aksi dalam gim:',
        body: 'Catat giliran, langkah, atau percobaan secara manual tanpa meninggalkan tab peramban.',
      },
      {
        title: 'Pengecekan tombol mouse:',
        body: 'Periksa apakah sakelar mouse yang mulai aus mencatat setiap klik dengan bersih atau malah memicu klik ganda sendiri.',
      },
      {
        title: 'Tugas berulang:',
        body: 'Catat tiket selesai, unit pemeriksaan mutu, atau repetisi latihan lalu ekspor ke CSV di akhir giliran kerja.',
      },
    ],
    closing:
      'Bila pekerjaan terbagi dalam beberapa putaran atau kelompok, klik **Atur Ulang & Simpan (R)** di antara setiap sesi agar masing-masing total tersimpan di **Sesi Tersimpan** (hingga 30 catatan). Jika tidak sengaja menekan dua kali, klik **− 1** untuk mengoreksi tanpa menghapus sesi, lalu klik **Ekspor CSV** saat selesai untuk menyimpan semua total dan waktunya.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apa itu penghitung klik?',
      answer:
        'Ini adalah alat peramban ringan yang menambah satu ke total di layar setiap kali Anda mengeklik mouse, mengetuk layar sentuh, atau menekan Spasi. Alat ini juga menampilkan statistik kecepatan langsung, menyimpan sesi sebelumnya secara lokal, dan mengekspor total ke CSV.',
    },
    {
      question: 'Bagaimana cara menghitung klik mouse saya?',
      answer:
        'Buka halaman ini lalu klik di mana saja di dalam kotak bergaris putus-putus dengan mouse atau touchpad Anda. Setiap klik langsung menaikkan angka biru besar, dan Anda bisa menekan Atur Ulang & Simpan saat selesai untuk merekam sesi tersebut.',
    },
    {
      question: 'Bisakah saya memakai penghitung ini di layar sentuh?',
      answer:
        'Ya, area klik mendukung layar sentuh ponsel dan tablet dengan touch-manipulation untuk mencegah zoom saat ketuk cepat. Setiap ketukan jari menambah satu, menampilkan riak, dan memicu getaran singkat pada perangkat yang mendukung.',
    },
    {
      question: 'Apakah penghitung klik online sama dengan alat hitung genggam?',
      answer:
        'Keduanya menambah satu ke total berjalan di setiap tekanan, tetapi versi peramban gratis di perangkat yang sudah Anda miliki serta menambah koreksi − 1, bunyi yang bisa dibisukan, riwayat sesi tersimpan, dan ekspor CSV.',
    },
    {
      question: 'Apakah klik ganda dihitung sebagai dua klik?',
      answer:
        'Ya, area klik mendengarkan setiap peristiwa click standar peramban tanpa jeda atau penyaring debounce. Karena klik ganda memicu dua peristiwa terpisah, total bertambah dua, yang juga membantu mendeteksi tombol mouse rusak yang sering klik ganda sendiri.',
    },
    {
      question: 'Bisakah saya mengekspor hasil hitungan klik?',
      answer:
        'Ya, klik Ekspor CSV di bawah kotak klik setelah memiliki minimal satu klik atau satu sesi tersimpan. Peramban akan mengunduh berkas .csv berisi hitungan aktif, sesi tersimpan, CPS puncak, rata-rata CPS, dan cap waktu.',
    },
    {
      question: 'Bisakah saya mematikan bunyi klik?',
      answer:
        'Ya, klik tombol Bunyi Klik di bawah area klik untuk mengubahnya ke mode Bisu. Pilihan bisu Anda tersimpan otomatis di penyimpanan peramban agar tetap senyap pada kunjungan berikutnya.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

