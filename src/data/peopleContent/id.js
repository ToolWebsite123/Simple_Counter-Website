// Indonesian content for /id/people-counter.
// Main search term (verified via Google Autocomplete id/id): "penghitung orang".

export const PEOPLE_ID = {
  intro:
    'Gunakan penghitung orang online gratis ini (juga praktis sebagai penghitung pengunjung) untuk mencatat orang masuk, keluar, dan kepadatan ruangan langsung dari peramban. Alat ini gratis tanpa akun di ponsel maupun laptop, menyimpan data secara lokal, dan tetap berjalan offline setelah kunjungan pertama.',
  intent:
    'Tentukan kapasitas maksimum lalu ketuk **+ 1 MASUK** untuk setiap pengunjung datang dan **− 1 KELUAR** saat ada yang keluar, atau lihat [cara menggunakannya](#how-to-use-the-people-counter).',

  whatIs: {
    title: 'Apa Itu Penghitung Pengunjung Online?',
    paragraphs: [
      'Penghitung pengunjung online adalah alat manual di peramban yang menghitung berapa banyak orang berada di dalam suatu ruangan seiring Anda mengetuk tombol masuk dan keluar. Berbeda dari sensor inframerah plafon atau kamera komersial, alat ini tidak memerlukan pemasangan, kabel, maupun biaya langganan.',
      'Menghitung orang di ponsel atau tablet menggantikan hitungan di kepala dan dua alat klik terpisah dengan satu layar yang menampilkan jumlah saat ini, sisa tempat, serta puncak pengunjung.',
    ],
  },

  howTo: {
    title: 'Cara Menggunakan Penghitung Orang',
    lead: 'Semua tombol pintu tersedia di dalam kartu di atas dan mengubah layar Anda menjadi alat hitung pengunjung yang responsif dalam hitungan detik:',
    steps: [
      '**Atur Kapasitas Maks.:** Masukkan ambang ruangan Anda pada kotak **Kapasitas Maks.** (bawaan `100`, minimal `1`).',
      '**Ketuk + 1 MASUK:** Tekan tombol hijau **+ 1 MASUK** (atau tekan <kbd>Spasi</kbd>, <kbd>↑</kbd>, atau <kbd>+</kbd> di papan ketik) setiap kali seseorang masuk.',
      '**Ketuk − 1 KELUAR:** Tekan tombol merah **− 1 KELUAR** (atau tekan <kbd>↓</kbd> atau <kbd>-</kbd>) saat seseorang keluar; tombol nonaktif di angka nol sehingga jumlah tidak pernah di bawah `0`.',
      '**Pantau peringatan kapasitas:** Bilah progres berubah kuning saat 85% penuh dan berubah merah disertai lencana **KAPASITAS PENUH**, bunyi, dan getar di 100%, sambil tetap memungkinkan Anda menekan `+ 1 MASUK` bila ada yang tetap masuk.',
      '**Jaga layar aktif, bisukan, atau ulang:** Nyalakan **Bunyi** atau **Jaga Layar** (pada perangkat yang mendukung) selama bertugas, dan klik **Ulang** lalu konfirmasi untuk mengenolkan catatan sesi tanpa menghapus nilai kapasitas.',
    ],
  },

  readouts: {
    title: 'Penjelasan Jumlah Saat Ini, Kapasitas, dan Puncak',
    lead: 'Penghitungan ruangan langsung memakai rumus sederhana: {{jumlah saat ini = total masuk − total keluar}}. Bersama bilah persentase, indikator ini memisahkan siapa yang berada di dalam sekarang dari total lalu lintas seharian.',
    colReadout: 'Indikator',
    colMeaning: 'Artinya',
    rows: [
      {
        readout: 'Jumlah saat ini',
        meaning: 'Jumlah orang yang berada di dalam ruangan saat ini (Total Masuk − Total Keluar)',
      },
      {
        readout: 'Tempat tersisa & % terisi',
        meaning: 'Sisa ruang di bawah Kapasitas Maks. beserta bilah progres persentase',
      },
      {
        readout: 'Total Masuk',
        meaning: 'Akumulasi seluruh ketukan + 1 MASUK sejak terakhir diulang',
      },
      {
        readout: 'Total Keluar',
        meaning: 'Akumulasi seluruh ketukan − 1 KELUAR sejak terakhir diulang',
      },
      {
        readout: 'Puncak Pengunjung',
        meaning: 'Jumlah tertinggi secara bersamaan yang pernah tercapai selama sesi',
      },
    ],
    safetyNote:
      'Tidak seperti alat klik sederhana yang hanya menampilkan satu angka, melihat kelima indikator sekaligus membantu mendeteksi antrean lebih awal. Perlu diingat bahwa halaman web ini bukan sistem pemantauan kapasitas bersertifikat: angka **Kapasitas Maks.** hanya peringatan pribadi di peramban dan tidak menggantikan batas resmi maupun aturan keselamatan kebakaran setempat.',
  },

  doorTips: {
    title: 'Tips Menghitung Pengunjung di Pintu dengan Akurat',
    lead: 'Karena alat ini dioperasikan secara manual, kebiasaan sederhana di pintu masuk menjaga angka di layar tetap sesuai kondisi ruangan:',
    items: [
      '**Tentukan satu garis batas imajiner:** Hitung tiap pengunjung tepat saat melewati kusen pintu, jangan menunggu sampai mereka berjalan jauh ke dalam.',
      '**Satu petugas untuk satu pintu:** Jika gedung punya dua pintu masuk, tempatkan satu petugas di tiap pintu daripada menebak dari lorong.',
      '**Aktifkan Jaga Layar di ponsel:** Nyalakan fitur ini sebelum jam sibuk agar layar tidak meredup di tengah antrean.',
      '**Andalkan bunyi atau getar:** Biarkan **Bunyi** atau getar ponsel aktif sehingga mata tetap fokus pada pintu sambil mengetuk dengan ibu jari.',
      '**Cek ulang saat arus sepi:** Di jeda lengang, bandingkan layar dengan pandangan cepat ke ruangan untuk memperbaiki orang keluar yang terlewat.',
    ],
    closing:
      'Saat keluarga atau rombongan besar masuk bersama, hitung cepat per dua atau tiga orang ketika melintasi pintu agar tidak tergabung dalam satu ketukan. Bila relawan lain menggantikan jaga di tengah acara, serahkan ponsel yang sama atau biarkan tab tetap terbuka agar data lokal terjaga. Sebelum menekan **Ulang** di akhir acara, catat **Total Masuk** dan **Puncak Pengunjung** untuk laporan Anda.',
  },

  places: {
    title: 'Siapa yang Memakai Penghitung Pengunjung dan Kehadiran?',
    lead: 'Penghitung orang membantu staf, relawan, dan panitia mengatur ruangan, antrean, serta kegiatan tanpa membeli perangkat khusus. Dari acara komunitas hingga pintu toko, satu layar sudah memadai untuk penghitungan harian.',
    colPlace: 'Tempat',
    colWhat: 'Yang dihitung',
    rows: [
      {
        place: 'Ruang kelas dan laboratorium',
        what: 'Absensi peserta didik, kunjungan lapangan, dan penghitungan rombongan',
      },
      {
        place: 'Tempat ibadah dan balai warga',
        what: 'Kehadiran jamaah di aula utama, ruang tambahan, dan kelas',
      },
      {
        place: 'Perpustakaan dan museum',
        what: 'Arus pengunjung, ruang baca, dan akses ruang pameran',
      },
      {
        place: 'Toko ritel dan kafe',
        what: 'Menghitung pelanggan dan mengatur antrean pintu depan',
      },
      {
        place: 'Gym, kolam renang, dan studio',
        what: 'Memantau kepadatan area bersama terhadap batas ruangan',
      },
      {
        place: 'Acara komunitas dan seminar',
        what: 'Pencatatan peserta lokakarya, diskusi, dan gerbang masuk',
      },
    ],
    closing:
      'Tim penerimaan tamu dan operasional memakai layar ini sebagai penghitung kehadiran dan catatan pintu masuk kapan pun mereka butuh angka cepat tanpa instalasi.',
  },

  vsSensors: {
    title: 'Penghitung Pintu Online vs Sensor Otomatis',
    lead: 'Alat online ini menjembatani penghitung klik mekanis saku dengan sensor plafon otomatis. Jika Anda hanya butuh hitungan satu arah dengan langkah khusus dan ekspor riwayat tanpa tombol masuk/keluar, gunakan [penghitung manual online](tool:tally-counter) kami.',
    colFeature: 'Fitur',
    colOnline: 'Alat online ini',
    colClicker: 'Alat klik tangan',
    colSensor: 'Sensor atau kamera',
    rows: [
      {
        feature: 'Biaya',
        online: 'Gratis di peramban mana saja',
        clicker: 'Sekitar $5–$25 per unit',
        sensor: 'Ratusan hingga ribuan plus pemasangan',
      },
      {
        feature: 'Pelacakan Masuk/Keluar',
        online: 'Tombol khusus + 1 MASUK dan − 1 KELUAR',
        clicker: 'Hanya hitung naik (perlu dua unit)',
        sensor: 'Sinar dua arah atau video otomatis',
      },
      {
        feature: 'Data langsung',
        online: 'Saat ini, % terisi, Masuk/Keluar, Puncak',
        clicker: 'Hanya satu total berjalan',
        sensor: 'Dasbor dan laporan otomatis',
      },
      {
        feature: 'Waktu persiapan',
        online: 'Instan dan bisa dipakai offline',
        clicker: 'Instan',
        sensor: 'Pemasangan fisik dan kalibrasi',
      },
      {
        feature: 'Petugas',
        online: 'Memerlukan petugas mengetuk di pintu',
        clicker: 'Memerlukan petugas menekan tombol',
        sensor: 'Berjalan otomatis 24 jam',
      },
    ],
  },

  severalGroups: {
    title: 'Menghitung Beberapa Kelompok Sekaligus',
    body: 'Halaman ini memantau satu total ruangan bersama dalam satu waktu. Bila tugas Anda memerlukan hitungan terpisah berdampingan untuk dewasa, anak-anak, tamu khusus, atau beberapa jalur pintu dengan total gabungan, beralihlah ke [multi penghitung](tool:multi-counter) kami.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apa itu penghitung orang?',
      answer:
        'Alat peramban atau perangkat pintu yang mencatat berapa banyak orang masuk, keluar, dan masih berada di dalam suatu ruangan. Halaman ini menyediakan tombol + 1 MASUK dan − 1 KELUAR lengkap dengan bilah kapasitas dan angka puncak.',
    },
    {
      question: 'Bagaimana cara menghitung orang masuk dan keluar ruangan?',
      answer:
        'Isi batas ruangan di Kapasitas Maks., lalu ketuk + 1 MASUK (atau tekan Spasi) setiap ada yang masuk dan − 1 KELUAR (atau ↓) saat ada yang keluar. Sesi tersimpan otomatis di localStorage peramban.',
    },
    {
      question: 'Apa perbedaan Total Masuk dan jumlah saat ini?',
      answer:
        'Total Masuk menjumlahkan seluruh kedatangan sepanjang sesi dan tidak pernah berkurang saat orang keluar. Jumlah saat ini mengurangi Total Keluar dari Total Masuk untuk menunjukkan berapa orang yang masih berada di dalam.',
    },
    {
      question: 'Apa arti Puncak Pengunjung?',
      answer:
        'Puncak Pengunjung merekam jumlah orang terbanyak yang berada di dalam secara bersamaan selama sesi berlangsung. Meski pengunjung mulai pulang dan jumlah saat ini turun, angka puncak tetap terjaga hingga Anda menekan Ulang.',
    },
    {
      question: 'Bisakah dipakai sebagai penghitung kehadiran kelas atau acara?',
      answer:
        'Ya, guru dan panitia rutin memakainya untuk menghitung kehadiran di kelas, kajian, maupun seminar. Cukup ketuk + 1 MASUK saat peserta tiba lalu lihat Total Masuk atau Puncak Pengunjung saat acara dimulai.',
    },
    {
      question: 'Apakah penghitung orang online seakurat sensor?',
      answer:
        'Ketepatan alat manual di peramban bergantung pada fokus petugas yang menekan tombol. Petugas yang cermat di satu pintu mencatat arus dengan sangat akurat, sementara gedung besar dengan banyak pintu tanpa penjaga biasanya memakai sensor otomatis.',
    },
    {
      question: 'Apakah Kapasitas Maks. menggantikan batas resmi gedung?',
      answer:
        'Tidak, halaman ini bukan sistem kapasitas bersertifikat dan kotak Kapasitas Maks. hanyalah pengingat visual serta bunyi di peramban Anda. Selalu patuhi batas resmi gedung serta peraturan keselamatan kebakaran setempat.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}
