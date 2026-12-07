// Indonesian content for /id/score-counter.
// Main search term (verified via Google Autocomplete id/id): "papan skor online".

export const SCORE_ID = {
  intro:
    'Gunakan papan skor online gratis ini untuk mencatat poin pertandingan, babak permainan, dan waktu berjalan di ponsel, tablet, atau laptop apa saja. Penghitung skor di peramban ini tidak memerlukan akun, menyimpan skor aktif otomatis di perangkat Anda, dan dapat dipakai offline setelah kunjungan pertama.',
  intent:
    'Beri nama tim Anda, pilih preset poin, lalu tekan **+1**, **+2**, atau **+3** untuk memperbarui skor tiap tim, atau lihat [cara menggunakannya](#how-to-use-the-score-counter).',

  whatIs: {
    title: 'Apa Itu Papan Skor Online?',
    paragraphs: [
      'Papan skor digital mencatat perolehan poin secara instan untuk dua atau lebih pemain maupun tim dalam satu layar yang jelas. Alih-alih mencoret-coret kertas bekas selama permainan, setiap ketukan memperbarui angka besar berwarna yang mudah dibaca dari seberang ruangan.',
      'Baik untuk pertandingan olahraga, lomba cerdas cermat, maupun permainan papan, menghitung poin di peramban menghilangkan kesalahan penjumlahan. Fitur urungkan, tukar sisi, dan lencana pemimpin otomatis menjaga jalannya laga tetap lancar.',
    ],
  },

  howTo: {
    title: 'Cara Menggunakan Papan Skor Online',
    lead: 'Semua kendali pencatatan skor tersedia di bilah kontrol atas dan kartu masing-masing tim:',
    steps: [
      '**Beri nama tim dan pilih warna:** Klik **Tim Tuan Rumah** atau **Tim Tamu** untuk mengetik nama sendiri, lalu ketuk kotak warna di samping nama agar sesuai warna seragam atau bidak.',
      '**Tambahkan lebih banyak tim:** Klik **+ Tambah Tim** di bilah atas untuk memantau hingga 6 tim dalam satu layar, atau klik **✕** pada kartu tambahan untuk menghapusnya (minimal 2 tim).',
      '**Pilih preset poin:** Pilih **Bola Basket (+1/+2/+3)**, **Kriket (+1/+4/+6)**, atau **Voli / Raket (+1/+5/+10)** pada baris preset.',
      '**Tambah atau kurangi poin:** Ketuk tombol **+** berwarna untuk menambah poin atau **−1** untuk mengurangi satu poin (skor berhenti di nol dan tidak pernah minus).',
      '**Pantau babak dan jam pertandingan:** Gunakan **Babak − / +** untuk memajukan set atau ronde, lalu klik **Jam** untuk memulai atau **Jeda** untuk menahan waktu `MM:SS` (klik **↺** untuk mengulang jam saja).',
      '**Urungkan atau tukar sisi:** Klik **Urungkan** untuk membatalkan hingga 30 perubahan skor terakhir, atau klik **Tukar** untuk membalik urutan kartu saat tim berpindah lapangan.',
      '**Bisukan atau atur ulang:** Tekan ikon pengeras suara untuk mengatur bunyi klik, dan klik **Ulang** lalu konfirmasi untuk mengembalikan semua skor, jam, dan babak ke `1`.',
    ],
  },

  features: {
    title: 'Fitur Papan Skor Digital Gratis',
    lead: 'Semua fitur berjalan langsung di peramban dengan penyimpanan otomatis di {{localStorage}}:',
    colFeature: 'Fitur',
    colDoes: 'Fungsinya',
    rows: [
      {
        feature: 'Kartu 2 hingga 6 tim',
        does: 'Dimulai dengan Tuan Rumah dan Tamu; tambah hingga 6 tim dengan nama dan warna khusus',
      },
      {
        feature: 'Lencana pemimpin',
        does: 'Otomatis menyorot tim yang unggul sendirian dengan lencana ★ Memimpin',
      },
      {
        feature: 'Tiga preset poin',
        does: 'Mengubah langkah tombol seketika antara +1/+2/+3, +1/+4/+6, dan +1/+5/+10',
      },
      {
        feature: 'Urungkan 30 langkah',
        does: 'Membatalkan ketukan poin terakhir pada tim mana pun tanpa menghapus papan',
      },
      {
        feature: 'Tukar sisi',
        does: 'Membalik urutan kartu tim secara rapi saat jeda babak atau pergantian set',
      },
      {
        feature: 'Babak & jam pertandingan',
        does: 'Mencatat nomor babak (mulai dari 1) ditambah jam hitung maju MM:SS',
      },
      {
        feature: 'Bunyi & simpan otomatis',
        does: 'Bunyi klik opsional, getar ponsel, penyimpanan lokal, dan dukungan offline',
      },
    ],
  },

  presets: {
    title: 'Preset Poin untuk Setiap Olahraga',
    lead: 'Papan skor online menyediakan preset yang langsung mengganti nilai tombol di semua kartu tim sekaligus sehingga Anda tidak perlu menekan `+1` berulang kali. Mengganti preset tidak pernah menghapus skor berjalan, sehingga fleksibel saat ada babak bonus.',
    colPreset: 'Preset',
    colButtons: 'Tombol',
    colGoodFor: 'Cocok untuk',
    rows: [
      {
        preset: 'Bola Basket',
        buttons: '−1, +1, +2, +3',
        goodFor: 'Lemparan bebas, dua angka, tiga angka, dan laga santai',
      },
      {
        preset: 'Kriket',
        buttons: '−1, +1, +4, +6',
        goodFor: 'Lari tunggal, empat, dan enam untuk pertandingan kriket lokal',
      },
      {
        preset: 'Voli / Raket',
        buttons: '−1, +1, +5, +10',
        goodFor: 'Poin reli, babak bonus, permainan meja, dan cerdas cermat',
      },
    ],
    closingParagraphs: [
      'Gunakan preset bawaan untuk bola basket, atau beralih ke `+1/+5/+10` untuk voli (menjaga skor set hingga 25 dengan rapi), bulu tangkis, tenis meja, atau futsal memakai `+1` per poin dan **Babak** untuk set.',
      'Pada bola basket, **+1**, **+2**, dan **+3** menangani lemparan bebas, layup, dan tembakan tiga angka sembari **Babak** mencatat kuarter. Di **Kriket (+1/+4/+6)** Anda mencatat angka cepat dengan sekali sentuh. Untuk olahraga reli seperti voli, bulu tangkis, atau pingpong, menaikkan **Babak** tiap akhir set membuat skor saat ini maupun jumlah set tetap terbaca jelas dari pinggir lapangan.',
    ],
  },

  boardGames: {
    title: 'Mencatat Skor Permainan Papan dan Cerdas Cermat',
    lead: 'Di luar lapangan olahraga, papan skor digital sangat praktis di ruang keluarga maupun ruang kelas saat semua peserta butuh melihat total poin. Jika permainan Anda melibatkan 7 hingga 12 pemain dengan total gabungan dan ekspor CSV, beralihlah ke [multi penghitung](tool:multi-counter) kami:',
    items: [
      '**Cerdas cermat dan kuis:** Pantau hingga 6 regu berdampingan dengan tombol +1, +5, atau +10 untuk soal bonus.',
      '**Permainan papan dan kartu:** Catat skor rapi untuk domino, remi, Scrabble, atau Catan tanpa mengoper buku catatan.',
      '**Lomba kelompok di kelas:** Tampilkan angka besar berkode warna di proyektor agar tiap kelompok melihat poinnya seketika.',
      '**Permainan luar ruang:** Hitung skor lomba halaman atau taman dari ponsel dengan umpan balik getar.',
      '**Turnamen bersama teman:** Manfaatkan **Tukar** dan **Babak** untuk melacak giliran dan babak penyisihan dengan tertib.',
    ],
    closingParagraphs: [
      'Mengatur nama tim dan warna yang kontras memudahkan semua orang membaca layar dari jauh tanpa bertanya kolom mana miliknya. Pada lomba atau permainan kartu beberapa ronde, majukan **Babak** setelah tiap set pertanyaan atau putaran. Bila salah memberi poin ke tim lain, **Urungkan** mundur hingga 30 ketukan tanpa mengganggu skor tim lain, dan seluruh data tersimpan otomatis di peramban sampai Anda menekan **Ulang**.',
      'Untuk melacak satu hitungan mandiri dengan langkah khusus dan riwayat berwaktu alih-alih tim yang bertanding, coba [penghitung manual online](tool:tally-counter) kami.',
    ],
  },

  vsPaper: {
    title: 'Papan Skor Online vs Kertas Skor',
    lead: 'Bandingkan papan skor digital melawan kertas dan pena sebelum pertandingan atau malam permainan Anda berikutnya:',
    colFeature: 'Aspek',
    colOnline: 'Papan skor online',
    colPaper: 'Kertas skor',
    rows: [
      {
        feature: 'Keterbacaan',
        online: 'Angka besar berwarna terbaca dari seluruh ruangan',
        paper: 'Tulisan kecil hanya terlihat dari dekat',
      },
      {
        feature: 'Perhitungan',
        online: 'Penjumlahan otomatis dengan lencana ★ Memimpin',
        paper: 'Hitung manual rawan salah jumlah',
      },
      {
        feature: 'Perbaikan',
        online: 'Satu ketuk −1 dan Urungkan 30 langkah',
        paper: 'Coretan berantakan di tepi kertas',
      },
      {
        feature: 'Waktu',
        online: 'Jam pertandingan hitung maju MM:SS bawaan',
        paper: 'Perlu jam atau ponsel terpisah',
      },
      {
        feature: 'Persiapan',
        online: 'Gratis di peramban mana saja dan bisa offline',
        paper: 'Butuh kertas, papan alas, dan pulpen',
      },
    ],
    closing:
      'Jika pertandingan Anda memerlukan hitung mundur tetap dengan alarm akhir babak alih-alih jam hitung maju, buka **Timer Online** (tercantum di bawah).',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Bisakah saya menambahkan lebih dari dua tim?',
      answer:
        'Ya, klik + Tambah Tim di bilah atas untuk menampilkan hingga 6 tim dalam satu layar. Setiap tim punya nama yang bisa diedit, pemilih warna sendiri, dan tombol hapus (✕) bila ada lebih dari dua tim aktif.',
    },
    {
      question: 'Olahraga apa saja yang cocok dengan papan skor ini?',
      answer:
        'Cocok untuk bola basket, kriket, voli, bulu tangkis, tenis meja, sepak bola, futsal, domino, cerdas cermat, dan permainan papan. Pilih preset (+1/+2/+3, +1/+4/+6, atau +1/+5/+10) sesuai aturan dan catat set dengan Babak.',
    },
    {
      question: 'Apa fungsi tombol preset poin?',
      answer:
        'Tiga tombol Preset Poin mengubah tiga tombol penambah berwarna di setiap kartu tim (+1/+2/+3, +1/+4/+6, atau +1/+5/+10) sembari tetap menyediakan −1. Mengganti preset memperbarui tombol seketika tanpa mereset skor.',
    },
    {
      question: 'Bagaimana cara menghitung skor tenis?',
      answer:
        'Dalam tenis setiap gim berjalan dari 0 ke 15, 30, 40, lalu gim; skor imbang 40–40 (deuce) mengharuskan menang dua poin beruntun (advantage lalu gim). Karena alat ini tidak memiliki preset khusus tenis, tekan +1 untuk tiap poin dan gunakan Babak untuk menghitung gim yang selesai.',
    },
    {
      question: 'Bagaimana cara memperbaiki skor yang salah?',
      answer:
        'Klik Urungkan di bilah atas untuk membatalkan hingga 30 perubahan skor terakhir secara berurutan, atau ketuk −1 langsung pada kartu tim untuk mengurangi satu poin. Skor berhenti di nol dan tidak pernah negatif.',
    },
    {
      question: 'Apakah jam menghitung maju atau mundur?',
      answer:
        'Jam pertandingan bawaan menghitung maju dari 00:00 dalam format MM:SS seperti stopwatch. Klik Jam untuk mulai, Jeda untuk menahan waktu, dan ↺ untuk mengulang jam saja tanpa menghapus skor tim.',
    },
    {
      question: 'Bisakah saya menukar posisi sisi tim?',
      answer:
        'Ya, klik Tukar di bilah atas untuk membalik urutan kiri ke kanan semua kartu tim. Menukar sisi memindahkan nama, warna, dan skor tiap tim dengan rapi tanpa mengubah angkanya.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

