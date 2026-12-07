// Indonesian content for /id/rep-counter.
// Main search term (verified via Google Autocomplete id/id): "penghitung repetisi".

export const REP_ID = {
  intro:
    'Gunakan penghitung repetisi online gratis ini untuk menghitung setiap repetisi, mencatat set yang selesai, dan mengatur jeda istirahat selama latihan. Alat rep counter berbasis browser ini langsung siap dipakai tanpa unduh aplikasi, menyimpan progres secara lokal di perangkat, dan tetap berfungsi offline setelah kunjungan pertama.',
  intent:
    'Pilih jenis latihan, atur sasaran Anda, lalu ketuk tombol atau tekan <kbd>Spasi</kbd> setiap repetisi, atau langsung lihat [cara menggunakannya](#how-to-use-the-rep-counter).',

  howTo: {
    title: 'Cara menggunakan penghitung repetisi ini',
    lead: 'Ikuti langkah berikut untuk menghitung repetisi dan set pada panel di atas:',
    steps: [
      '**Pilih latihan:** klik salah satu dari 6 preset (**Push-up**, **Pull-up**, **Squat**, **Sit-up**, **Bench Press**, **Bicep Curl**) atau ketik **Nama Latihan** sendiri.',
      '**Atur Sasaran Repetisi:** masukkan jumlah sasaran repetisi per set (bawaan `12`, minimum `1`).',
      '**Sesuaikan sasaran set:** ketuk `−` atau `+` di sebelah **Sasaran: 4 Set** (bawaan `4`, minimum `1`).',
      '**Atur Timer Istirahat (dtk):** masukkan durasi jeda dalam detik (bawaan `60`, atau `0` jika tanpa istirahat).',
      '**Ketuk atau tekan Spasi:** tekan tombol biru **+1 Repetisi** atau tombol <kbd>Spasi</kbd> setiap selesai satu gerakan.',
      '**Biarkan set dan jeda berjalan otomatis:** saat sasaran tercapai, set langsung tercatat dan **Istirahat Antar Set** mulai menghitung mundur dengan tombol **Lewati Istirahat**.',
    ],
    settingsTitle: 'Fungsi setiap pengaturan',
    settingsLead:
      'Setiap kontrol membantu menjaga hitungan repetisi dan catatan set Anda tetap rapi sepanjang sesi:',
    colSetting: 'Pengaturan',
    colDefault: 'Bawaan',
    colWhat: 'Fungsinya',
    settingsRows: [
      {
        setting: 'Nama Latihan',
        defaultVal: 'Push-up',
        what: 'Memilih preset atau label khusus untuk setiap set yang disimpan',
      },
      {
        setting: 'Sasaran Repetisi',
        defaultVal: '12',
        what: 'Menyelesaikan dan mencatat set secara otomatis saat sasaran tercapai',
      },
      {
        setting: 'Sasaran Set',
        defaultVal: '4',
        what: 'Melacak jumlah set selesai dan memunculkan konfeti saat sasaran terpenuhi',
      },
      {
        setting: 'Timer Istirahat (dtk)',
        defaultVal: '60 dtk',
        what: 'Memulai hitung mundur dengan tombol Lewati Istirahat antar set',
      },
      {
        setting: 'Bunyi',
        defaultVal: 'Aktif',
        what: 'Memutar bunyi klik repetisi, nada set selesai, pengingat istirahat, dan getaran',
      },
      {
        setting: 'Jaga Layar',
        defaultVal: 'Nonaktif',
        what: 'Menjaga layar tetap menyala pada browser yang mendukung',
      },
      {
        setting: 'Ekspor CSV',
        defaultVal: 'Catatan tersimpan',
        what: 'Mengunduh hingga 30 set tercatat; Hapus membersihkan daftar catatan',
      },
    ],
    shortcutsNote:
      'Pintasan keyboard: <kbd>Spasi</kbd> menambah `+1` repetisi, <kbd>S</kbd> mengakhiri set lebih awal, dan <kbd>R</kbd> mengatur ulang repetisi saat ini, set, serta istirahat (pintasan otomatis jeda saat Anda mengetik di kolom input).',
  },

  whyCount: {
    title: 'Mengapa perlu menghitung repetisi?',
    paragraphs: [
      'Banyak pelaku latihan beban bertanya apakah repetisi harus selalu dihitung di setiap sesi. Alasan utamanya adalah beban progresif: mencatat hasil nyata membantu Anda menyamai atau melampaui sesi sebelumnya alih-alih sekadar menebak.',
      'Catatan yang jujur juga membuat pikiran lebih fokus pada napas dan teknik gerakan tanpa sibuk mengingat angka. Untuk hitungan non-olahraga tanpa set atau jeda istirahat, gunakan [penghitung manual online](tool:tally-counter) kami.',
    ],
  },

  muscleGrowth: {
    title: 'Bagaimana jumlah repetisi memengaruhi pertumbuhan otot?',
    lead: 'Mencatat setiap set membantu Anda berlatih di rentang yang tepat, mendorong beban progresif, dan menghitung total volume mingguan. Menurut panduan resmi ACSM tahun 2009 tentang model progresi latihan beban untuk orang dewasa sehat, pemula umumnya memakai beban untuk 8 hingga 12 repetisi, sementara tidak ada satu jumlah repetisi terbaik untuk semua tujuan:',
    colGoal: 'Tujuan',
    colReps: 'Repetisi per set',
    colRest: 'Istirahat',
    rows: [
      {
        goal: 'Kekuatan maksimal',
        reps: '1 hingga 6 repetisi',
        rest: 'Minimal 3 menit',
      },
      {
        goal: 'Pertumbuhan otot',
        reps: '1 hingga 12 periodisasi (umumnya 6 hingga 12)',
        rest: '1 hingga 2 menit',
      },
      {
        goal: 'Daya tahan otot',
        reps: '15+ repetisi (beban lebih ringan)',
        rest: 'Di bawah 90 detik',
      },
    ],
    closing:
      'Dalam pembaruan latihan beban ACSM 2026 (pertama sejak 2009), panduan untuk pertumbuhan otot menekankan volume mingguan sekitar 10 set per kelompok otot dan menegaskan bahwa konsistensi lebih penting daripada mengejar program sempurna. Panduan ini bersifat informasi umum, bukan nasihat medis atau resep latihan pribadi; konsultasikan dengan tenaga kesehatan atau pelatih profesional bila Anda memiliki cedera atau kondisi tertentu.',
  },

  whatCounts: {
    title: 'Apa yang dihitung sebagai satu repetisi penuh?',
    paragraphs: [
      'Repetisi yang bersih dilakukan dengan rentang gerak penuh dan kedalaman yang konsisten di setiap gerakan. Pada squat, standar powerlifting memberi patokan jelas: pinggul turun hingga di bawah garis atas lutut.',
      'Pertanyaan lain yang sering muncul adalah apakah setengah repetisi ikut dihitung. Setengah repetisi tidak dihitung sebagai repetisi penuh; jika Anda memang sengaja melatih gerakan parsial, catat terpisah dengan nama latihan sendiri.',
      'Pada push-up, pull-up, atau bench press, tentukan titik awal dan akhir yang konsisten sebelum set pertama, dan kendalikan fase turun agar pantulan tidak membuat catatan latihan tampak lebih tinggi. Jika kelelahan membuat teknik mulai goyah sebelum mencapai **Sasaran Repetisi**, tekan <kbd>S</kbd> (**Selesai Set**) agar log Anda hanya merekam repetisi penuh yang benar.',
    ],
  },

  russianTwists: {
    title: 'Cara menghitung repetisi untuk Russian twist',
    paragraphs: [
      'Ada dua kebiasaan umum dalam menghitung Russian twist: sebagian orang menghitung setiap sentuhan sisi sebagai `1` repetisi, sementara yang lain menghitung satu putaran lengkap kiri dan kanan sebagai `1` repetisi. Tidak ada aturan tunggal yang wajib, jadi pilih satu cara dan gunakan konsisten di setiap latihan.',
      'Menuliskan gaya hitungan langsung di **Nama Latihan** (seperti "Russian Twist (tiap sisi)" atau "Russian Twist (putaran penuh)") mencegah kebingungan saat Anda mengekspor file CSV nanti. Putar tubuh dengan tempo stabil agar kedua sisi otot perut bekerja seimbang, lalu biarkan alat mencatat set dan memulai jeda istirahat saat hitungan selesai.',
      'Sebagai contoh, `20` sentuhan total sama dengan `10` per sisi, sehingga atur **Sasaran Repetisi** ke `20` bila menghitung tiap sentuhan atau `10` bila menghitung putaran penuh. Jika Anda lebih suka latihan perut berbasis durasi waktu, gunakan [stopwatch online](tool:stopwatch) kami.',
    ],
  },

  vsApps: {
    title: 'Alat web gratis atau aplikasi penghitung repetisi?',
    lead: 'Penghitung repetisi tersedia dalam tiga bentuk utama: panel ketuk di browser, aplikasi kamera berbasis AI yang mencoba membaca gerakan lewat video, atau aplikasi buku catatan latihan untuk memantau beban jangka panjang. Halaman ini adalah alat web gratis tanpa instalasi: Anda mengetuk sekali tiap repetisi sementara perpindahan set, hitung mundur istirahat, dan catatan berjalan otomatis:',
    colFeature: 'Fitur',
    colWeb: 'Halaman ini',
    colCamera: 'Aplikasi kamera (AI)',
    colLog: 'Aplikasi catatan latihan',
    rows: [
      {
        feature: 'Perlu instalasi',
        web: 'Tidak (langsung di browser)',
        camera: 'Ya (toko aplikasi)',
        log: 'Ya (toko aplikasi)',
      },
      {
        feature: 'Pendaftaran akun',
        web: 'Tidak ada',
        camera: 'Umumnya wajib',
        log: 'Umumnya wajib',
      },
      {
        feature: 'Cara menghitung',
        web: 'Ketuk manual atau Spasi',
        camera: 'Pengenalan kamera ponsel',
        log: 'Ketik manual setelah set',
      },
    ],
  },

  faqTitle: 'Pertanyaan Umum',
  faqs: [
    {
      question: 'Bagaimana cara menghitung repetisi dan set di alat ini?',
      answer:
        'Pilih latihan, masukkan Sasaran Repetisi dan Sasaran Set, lalu ketuk tombol biru atau tekan Spasi setiap selesai satu repetisi. Set akan selesai otomatis saat sasaran tercapai, atau tekan S (Selesai Set) untuk mencatat set yang lebih singkat.',
    },
    {
      question: 'Apakah setengah repetisi ikut dihitung?',
      answer:
        'Setengah repetisi tidak dihitung sebagai repetisi penuh karena jarak gerak yang lebih pendek mengubah beban kerja otot. Jika Anda sengaja melatih gerakan parsial, ketik label terpisah seperti "Squat Parsial" dan catat sebagai set tersendiri.',
    },
    {
      question: 'Apakah alat ini menghitung repetisi otomatis lewat kamera?',
      answer:
        'Tidak, halaman ini tidak memakai kamera, sensor gerak, atau pelacakan AI. Anda mengetuk layar atau menekan Spasi untuk setiap repetisi, sedangkan pergantian set, timer istirahat, dan daftar set selesai diperbarui otomatis.',
    },
    {
      question: 'Bisakah durasi istirahat antar set diubah?',
      answer:
        'Bisa, ketik angka detik berapa pun pada kolom Timer Istirahat (dtk) (bawaan 60, atau 0 untuk mematikan istirahat). Saat sedang istirahat, klik Lewati Istirahat atau ketuk +1 Repetisi kapan saja untuk langsung mulai set berikutnya.',
    },
    {
      question: 'Apakah catatan set tetap tersimpan jika halaman ditutup?',
      answer:
        'Ya, jenis latihan, repetisi saat ini, jumlah set, pengaturan, dan hingga 30 set selesai tersimpan otomatis di localStorage browser Anda. Klik Ekspor CSV kapan pun Anda ingin menyimpan salinan spreadsheet di perangkat.',
    },
    {
      question: 'Bisakah dipakai di ponsel saat berlatih di gym?',
      answer:
        'Ya, tombol ketuk yang besar dirancang agar mudah ditekan cepat di layar ponsel di sela-sela latihan. Aktifkan Jaga Layar pada browser yang mendukung agar layar tidak mati saat Anda sedang berlatih.',
    },
  ],

  moreToolsTitle: 'Alat Penghitung Lainnya',
}
