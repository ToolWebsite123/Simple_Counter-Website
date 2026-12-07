// Indonesian content for /id/auto-counter.
// Main search term (verified via Google Autocomplete id/id): "penghitung otomatis".

export const AUTO_ID = {
  intro:
    'Gunakan penghitung otomatis online gratis ini untuk menghitung naik atau turun dengan tempo tetap tanpa menekan tombol terus-menerus di peramban Anda. Tanpa daftar akun, menyimpan angka aktif serta pengaturan di perangkat Anda, dan tetap bekerja secara offline setelah kunjungan pertama.',
  intent:
    'Atur kecepatan lalu klik **Mulai Hitung Otomatis** atau tekan <kbd>Spasi</kbd> agar angka berjalan sendiri, atau langsung baca [cara menggunakannya](#how-to-use-the-auto-counter).',

  whatIs: {
    title: 'Apa itu penghitung otomatis?',
    paragraphs: [
      'Penghitung otomatis adalah alat web yang menambah atau mengurangi angka secara mandiri pada selang waktu tetap, alih-alih menunggu klik manual. Setelah Anda menetapkan interval, angka awal, dan langkah, hitungan berjalan mulus tanpa mouse maupun papan ketik.',
      'Mengaktifkan mode otomatis menghemat tenaga saat ritme yang stabil dibutuhkan. Karena progres, kecepatan, arah, dan sasaran Anda tersimpan di `localStorage` peramban, memuat ulang halaman tetap menjaga semua setelan siap dipakai.',
    ],
  },

  howTo: {
    title: 'Cara menggunakan penghitung otomatis',
    lead: 'Semua kontrol terletak tepat di bawah layar utama sehingga Anda bisa mulai dalam hitungan detik:',
    steps: [
      '**Tentukan nilai Awal:** ketik bilangan bulat apa saja di kolom **Awal** (mendukung nol dan angka negatif).',
      '**Pilih Langkah:** masukkan bilangan bulat positif (`1` atau lebih) pada kolom **Langkah**.',
      '**Atur Interval Kecepatan:** masukkan `0.1` hingga `60` detik atau tekan tombol cepat (`0.1s`, `0.5s`, `1s`, `2s`, atau `5s`).',
      '**Pilih arah hitungan:** klik **Hitung Naik** atau **Hitung Turun**.',
      '**Tetapkan Batas Sasaran:** biarkan **Batas Sasaran** tercentang agar berhenti otomatis dengan bilah progres dan perkiraan waktu, atau aktifkan **Ulangi Putaran** untuk mengulang terus secara berputar.',
      '**Mulai atau atur ulang:** tekan **Mulai Hitung Otomatis** (atau <kbd>Spasi</kbd>) untuk menjalankan maupun menjeda, dan **Atur Ulang** (atau <kbd>R</kbd>) untuk kembali ke angka awal.',
    ],
    shortcutsTitle: 'Pintasan papan ketik',
    colKey: 'Tombol',
    colAction: 'Fungsi',
    shortcuts: [
      { keys: 'Spasi', action: 'Mulai atau jeda hitungan' },
      { keys: 'R', action: 'Hentikan dan kembali ke nilai Awal' },
    ],
    shortcutsNote: 'Pintasan berhenti sementara secara otomatis saat Anda mengetik di dalam kolom input.',
  },

  settings: {
    title: 'Pengaturan kecepatan, langkah, dan sasaran',
    lead: 'Kontrol yang fleksibel membedakan penghitung otomatis yang praktis dari pengatur waktu biasa:',
    colSetting: 'Pengaturan',
    colOptions: 'Pilihan',
    colExample: 'Contoh',
    rows: [
      {
        setting: 'Interval Kecepatan',
        options: '0.1dtk hingga 60dtk (pilihan cepat 0.1s, 0.5s, 1s, 2s, 5s)',
        example: '0.5s bertambah dua kali per detik',
      },
      {
        setting: 'Arah',
        options: 'Hitung Naik atau Hitung Turun',
        example: 'Hitung Turun untuk latihan berwaktu',
      },
      {
        setting: 'Awal',
        options: 'Bilangan bulat apa saja (termasuk negatif)',
        example: 'Mulai dari 60 atau dari 0',
      },
      {
        setting: 'Langkah',
        options: 'Bilangan bulat mulai dari 1',
        example: 'Langkah 5 berjalan 5, 10, 15',
      },
      {
        setting: 'Batas Sasaran',
        options: 'Aktif (bawaan 50) atau nonaktif (tanpa batas)',
        example: 'Berhenti otomatis di 100 dengan penanda',
      },
      {
        setting: 'Ulangi Putaran',
        options: 'Mulai lagi dari Awal dan mencatat jumlah putaran',
        example: 'Mengulang 0 sampai 20 tanpa henti',
      },
      {
        setting: 'Bunyi Detak',
        options: 'Suara detak opsional tiap langkah (mati secara bawaan)',
        example: 'Aktifkan untuk mengikuti tempo lewat suara',
      },
    ],
    closing:
      'Saat hitungan berjalan, bilah bawah menampilkan nilai awal, persentase selesai, dan perkiraan waktu tersisa. Jika **Batas Sasaran** tidak dicentang, penghitung terus berjalan tanpa batas (dan **Ulangi Putaran** nonaktif sampai sasaran diaktifkan lagi), sementara setiap perubahan langsung tersimpan di peramban.',
  },

  upDown: {
    title: 'Menghitung naik atau turun secara otomatis',
    body: 'Hitungan otomatis cocok untuk penjumlahan naik maupun hitungan mundur. Misalnya, atur **Awal** ke `0`, **Langkah** ke `5`, **Batas Sasaran** ke `100`, dan **Interval Kecepatan** ke `1s` untuk mencapai 100 dalam 20 detik. Untuk hitungan mundur sederhana, pilih **Hitung Turun**, **Awal** `60`, **Batas Sasaran** `0`, **Langkah** `1`, dan **Interval Kecepatan** `1s`; jika Anda butuh tampilan jam, menit, dan detik, buka [timer online](tool:countdown-timer) kami.',
  },

  uses: {
    title: 'Kegunaan penghitung otomatis',
    lead: 'Penghitung otomatis seperti ini sangat membantu setiap kali tempo tetap lebih efektif daripada klik manual:',
    items: [
      '**Latihan tempo:** jaga irama stabil untuk latihan napas, interval olahraga, atau kegiatan kelas.',
      '**Tampilan video dan siaran langsung:** potong tampilan angka besar di aplikasi rekam untuk pembuka atau hitungan langsung.',
      '**Latihan berputar:** jalankan sesi berulang dari 0 ke 30 memakai **Ulangi Putaran** untuk musik, peregangan, atau latihan bicara.',
      '**Demonstrasi dan pembelajaran:** peragakan loncatan angka 5, kelipatan 10, atau bilangan negatif di layar bersama.',
      '**Pengujian visual:** cek pembaruan layar atau lebar angka pada kecepatan 0.1s.',
    ],
    closing:
      'Guru dan pembicara sering menampilkannya di proyektor saat diskusi kelompok atau rotasi berwaktu agar seluruh ruangan melihat progres dengan jelas. Pelatih dan musisi memadukan **Bunyi Detak** dengan interval `0.5s` atau `1s` untuk menjaga ketukan, sementara **Ulangi Putaran** menghitung setiap sesi secara otomatis.',
  },

  vsManual: {
    title: 'Hitungan otomatis dibanding hitungan manual',
    lead: 'Gunakan halaman ini saat membutuhkan tempo berbasis waktu, atau pindah ke [penghitung angka manual](tool:home) kami ketika setiap angka harus ditekan secara sengaja:',
    colFeature: 'Fitur',
    colAuto: 'Penghitung otomatis',
    colManual: 'Penghitung manual',
    rows: [
      {
        feature: 'Pemicu',
        auto: 'Pengatur waktu tetap (0.1dtk – 60dtk)',
        manual: 'Klik tombol atau tekan papan ketik',
      },
      {
        feature: 'Tanpa sentuh',
        auto: 'Berjalan sendiri hingga dijeda atau mencapai sasaran',
        manual: 'Memerlukan klik untuk setiap angka',
      },
      {
        feature: 'Pengulangan',
        auto: 'Fitur Ulangi Putaran dengan penghitung putaran bawaan',
        manual: 'Atur ulang manual tiap putaran',
      },
      {
        feature: 'Penanda sasaran',
        auto: 'Bilah progres, perkiraan waktu, kilatan, bunyi, dan getar',
        manual: 'Bilah progres, kilatan, konfeti, dan bunyi',
      },
      {
        feature: 'Cocok untuk',
        auto: 'Tempo, layar presentasi, dan latihan berwaktu',
        manual: 'Stok barang, pengunjung, dan hitungan langsung',
      },
    ],
    closing:
      'Jika Anda ingin mengukur seberapa cepat klik manual Anda melawan waktu, coba **Tes CPS** pada daftar di bawah.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Seberapa cepat penghitung otomatis ini dapat menghitung?',
      answer:
        'Interval Kecepatan tercepat adalah 0.1 detik, yang memperbarui angka 10 kali per detik (dan hingga 60 detik untuk tempo lambat). Memperbesar nilai Langkah akan melipatgandakan perubahan angka pada setiap detak.',
    },
    {
      question: 'Apakah penghitung bisa berhenti sendiri di angka tertentu?',
      answer:
        'Ya, biarkan Batas Sasaran tercentang lalu masukkan angka tujuan Anda. Penghitung akan berhenti tepat di angka tersebut, berkedip hijau, membunyikan nada, dan menampilkan Sasaran Tercapai.',
    },
    {
      question: 'Apa fungsi opsi Ulangi Putaran?',
      answer:
        'Saat Batas Sasaran dan Ulangi Putaran aktif bersamaan, begitu sasaran tercapai nada penanda berbunyi, angka kembali ke nilai Awal, lencana Putaran Selesai bertambah satu, dan hitungan langsung berlanjut.',
    },
    {
      question: 'Bisakah saya mengaturnya untuk menghitung loncat 5 atau 10?',
      answer:
        'Ya, ketik 5, 10, atau bilangan bulat positif apa pun di kolom Langkah. Setiap detak akan menambah atau mengurangi sejumlah nilai tersebut sesuai arah yang dipilih.',
    },
    {
      question: 'Apakah suara detak di tiap hitungan bisa dimatikan?',
      answer:
        'Ya, Bunyi Detak mati secara bawaan agar tidak mengganggu. Anda bisa menyalakan atau mematikannya kapan saja dan pilihan Anda tersimpan otomatis di peramban.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

