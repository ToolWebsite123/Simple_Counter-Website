// Indonesian content for /id/cps-test.
// Main search term (verified via Google Autocomplete id/id): "tes cps".

export const CPS_ID = {
  intro:
    'Gunakan tes CPS online gratis ini untuk mengukur kecepatan klik per detik Anda dalam 1, 5, 10, atau 60 detik langsung di peramban. Tes kecepatan klik ini tidak butuh pendaftaran, menyimpan skor terbaik tiap mode di perangkat Anda, dan tetap bekerja offline setelah kunjungan pertama.',
  intent:
    'Pilih durasi lalu klik kotak di atas; timer dimulai tepat pada klik pertama Anda, atau baca [cara mengikutinya](#how-to-take-the-cps-test) lebih dulu.',

  whatIs: {
    title: 'Apa Itu Tes CPS?',
    paragraphs: [
      'Pengukuran klik per detik menghitung berapa kali Anda menekan tombol tetikus atau mengetuk layar sentuh selama hitung mundur tetap. Gamer, pengulas perangkat keras, dan pengguna umum memakai penghitung CPS untuk mengecek kecepatan klik, membandingkan tetikus, atau memantau kestabilan tempo.',
      'Skornya menggunakan rumus sederhana: {{CPS = klik ÷ detik}}. Misalnya, 33 klik dalam 5 detik menghasilkan `33 ÷ 5 = 6.6 CPS`. Untuk mengubah skor menjadi klik per menit (CPM), kalikan dengan 60 (`CPM = CPS × 60`), sehingga `6.6 CPS` setara dengan `396 CPM`.',
    ],
  },

  howTo: {
    title: 'Cara Mengikuti Tes CPS',
    lead: 'Semua kendali uji kecepatan klik berada pada kartu di atas, dan skor terbaik per mode tersimpan lokal di {{localStorage}}:',
    steps: [
      '**Pilih durasi tes:** Klik **Tes 1 dtk**, **Tes 5 dtk**, **Tes 10 dtk**, atau **Tes 60 dtk** di baris atas (bawaan 5 dtk), lalu pilih **Bunyi** atau **Bisu** di sebelah kanan.',
      '**Klik untuk mulai:** Klik atau ketuk di dalam area besar. Hitung mundur mulai tepat pada klik pertama Anda, yang langsung dihitung sebagai klik 1.',
      '**Terus klik:** Pertahankan kecepatan sampai **Sisa Waktu** menyentuh `0.00 dtk`. Setiap klik memutar bunyi jernih bila suara aktif.',
      '**Baca Klik dan Skor:** Lihat total **Klik**, **Skor (CPS)** akhir, lencana peringkat, dan rekor **Terbaik** yang diperbarui. Jeda 700 ms mencegah tombol akhir tertekan tidak sengaja.',
      '**Unduh kartu hasil:** Klik **Unduh Kartu Hasil (PNG)** untuk menyimpan gambar ringkasan 900×500, atau klik **Coba Lagi** untuk putaran berikutnya.',
    ],
  },

  lengths: {
    heading: 'Durasi Mana yang Sebaiknya Dipilih?',
    lead: 'Setiap durasi menyorot sisi berbeda dari kecepatan klik Anda, dari ledakan awal hingga daya tahan penuh.',
    colLength: 'Durasi',
    colMeasures: 'Yang diukur',
    colBestFor: 'Paling cocok untuk',
    rows: [
      {
        length: 'Tes 1 dtk',
        measures: 'Kecepatan ledakan puncak selama satu detik singkat',
        bestFor: 'Menguji refleks maksimal jari tanpa kelelahan',
      },
      {
        length: 'Tes 5 dtk',
        measures: 'Kecepatan singkat dengan ritme stabil',
        bestFor: 'Patokan standar harian dan perbandingan cepat',
      },
      {
        length: 'Tes 10 dtk',
        measures: 'Konsistensi jarak menengah saat tangan mulai lelah',
        bestFor: 'Latihan Minecraft PvP dan evaluasi seimbang',
      },
      {
        length: 'Tes 60 dtk',
        measures: 'Daya tahan dan kendali klik selama satu menit penuh',
        bestFor: 'Mengukur stamina dan melihat penurunan tempo',
      },
    ],
  },

  goodScore: {
    title: 'Berapa Skor CPS yang Bagus?',
    introParagraphs: [
      'Tes CPS menghasilkan angka yang beragam tergantung apakah Anda memakai satu jari atau teknik dua jari serta panjang waktunya. Pada patokan publikasi kecepatan klik, RapidTables mencatat mayoritas orang mengklik sekitar 5–7 kali per detik, MouseAccuracy melaporkan 4–8 CPS dengan satu jari pada durasi 5 detik, dan CPSTest.app mencatat rata-rata pemain sekitar 6.1–6.8 CPS lintas mode.',
      'Klaim rekor dunia di internet sering berbeda antar sumber, jadi sikapi angka tunggal secara wajar dan ukur kemajuan Anda lewat rekor **Terbaik** Anda sendiri. Tabel di bawah merangkum rentang umum dari RapidTables dan MouseAccuracy:',
    ],
    colCps: 'CPS',
    colRating: 'Tingkat',
    rows: [
      { cps: 'Di bawah 4 CPS', rating: 'Tempo lambat, lazim saat menjelajah santai atau ketukan ringan' },
      { cps: '4–5 CPS', rating: 'Tempo satu jari yang stabil di batas bawah skor umum' },
      { cps: '5–7 CPS', rating: 'Rentang CPS rata-rata bagi kebanyakan orang dengan satu jari' },
      { cps: '7–8 CPS', rating: 'Tempo satu jari yang cepat di puncak tes 5 detik' },
      { cps: '8–10 CPS', rating: 'Klik biasa sangat cepat atau tahap awal jitter clicking' },
      { cps: '10–14 CPS', rating: 'Kecepatan lanjutan yang biasanya dicapai lewat jitter atau butterfly clicking' },
      { cps: '14+ CPS', rating: 'Tempo ekstrem yang umumnya muncul pada butterfly cepat atau drag clicking' },
    ],
    closing:
      'Durasi memengaruhi posisi Anda pada skala ini karena lengan bawah cepat lelah setelah beberapa detik pertama. Tes 1 detik mencerminkan puncak reaksi, sedangkan 5 detik sesuai dengan jendela standar RapidTables dan MouseAccuracy. Pada 10 dan 60 detik, wajar bila skor sedikit turun di bawah 1 detik saat tangan menyesuaikan ritme yang stabil. Menyimpan skor **Terbaik** terpisah di keempat mode memudahkan membandingkan kecepatan ledakan dengan daya tahan.',
  },

  techniques: {
    title: 'Teknik Mengklik',
    lead: 'Gerakan tangan yang berbeda menghasilkan skor yang sangat berlainan pada tetikus, mulai dari klik santai sehari-hari hingga gaya cepat PvP yang dipopulerkan format Kohi 10 detik. Pilih cara yang tetap nyaman untuk pergelangan tangan dan cocok dengan tombol tetikus Anda.',
    items: [
      {
        title: 'Klik Biasa (Regular Clicking)',
        body: 'Memakai jari telunjuk pada tombol kiri dengan tangan rileks dan irama teratur. Kebanyakan orang berada di kisaran 4–8 CPS dengan cara ini, sekaligus menjaga bidikan kursor tetap akurat karena pergelangan tangan tenang.',
      },
      {
        title: 'Jitter Clicking',
        body: 'Menegangkan sedikit lengan bawah dan pergelangan tangan sehingga getaran mikro cepat menekan tombol lebih kencang dari klik biasa, sering melampaui 10 CPS setelah berlatih. Karena menegangkan otot dapat memicu pegal pada pergelangan atau lengan bawah, buat sesi tetap singkat, sering beristirahat, dan segera berhenti bila tangan terasa nyeri atau kaku.',
      },
      {
        title: 'Butterfly Clicking',
        body: 'Bergantian memakai jari telunjuk dan jari tengah pada tombol kiri sehingga satu jari terangkat saat jari lain menekan. Pada tetikus dengan tombol utama cukup lebar, bergantian dua jari dapat menembus 10 CPS tanpa ketegangan otot sekuat jitter clicking.',
      },
      {
        title: 'Drag Clicking',
        body: 'Menggeser jari secara ringan di atas permukaan tombol yang kesat sehingga gesekan memantulkan sakelar berulang kali dengan cepat. Teknik ini sangat bergantung pada lapisan permukaan dan pantulan sakelar, sehingga hanya berhasil pada tetikus tertentu serta mengurangi kestabilan arah kursor.',
      },
    ],
  },

  improve: {
    title: 'Cara Meningkatkan Klik per Detik Anda',
    lead: 'Meningkatkan klik per detik secara rapi bergantung pada posisi ergonomis, irama, dan latihan singkat alih-alih gerakan kaku:',
    items: [
      '**Gunakan genggaman seimbang:** Letakkan telapak atau ujung jari secara alami agar jari hanya terangkat seperlunya untuk melepas sakelar.',
      '**Jaga pergelangan tetap netral:** Sejajarkan lengan bawah dengan tepi meja, jangan menekuk pergelangan ke atas karena memperlambat pantulan.',
      '**Pemanasan 30 detik:** Jalankan satu putaran santai 5 detik sebelum menekan cepat agar sendi jari dan lengan bawah lebih lentur.',
      '**Latih dalam sesi singkat berulang:** Lakukan tiga sampai lima putaran 5 atau 10 detik dengan jeda singkat daripada tes 60 detik berturut-turut.',
      '**Periksa tetikus dan alasnya:** Tetikus ringan dengan sakelar tegas serta alas datar antiselip mencegah bodi tetikus bergeser.',
      '**Pantau satu mode dalam satu sesi:** Tetap pada satu durasi per latihan agar skor **Terbaik** benar-benar mencerminkan peningkatan teknik.',
    ],
    closing:
      'Konsistensi lebih penting daripada memaksakan satu percobaan dengan tangan tegang. Menjaga jari dekat dengan permukaan tombol memperpendek jarak tekan, sementara memberi waktu sakelar kembali utuh mencegah klik terlewat. Padukan pemanasan ringan dengan jeda tangan 20 detik agar kecepatan naik bertahap tanpa membebani pergelangan. Jika tempo turun tajam di tengah tes 10 detik, sedikit pelankan awal putaran agar detik-detik akhir tetap stabil.',
  },

  mouseTests: {
    title: 'Tes Tetikus: Klik Kanan dan Klik Ganda',
    paragraphs: [
      'Karena halaman ini mendengarkan peristiwa `click` utama peramban pada kotak tes, alat ini menghitung klik kiri tetikus dan ketukan layar sentuh. Klik kanan membuka menu konteks peramban dan tidak menambah skor sehingga tidak ada mode klik kanan di sini; untuk menguji kecepatan papan ketik, coba [penghitung tombol spasi](tool:spacebar-counter) kami.',
      'Selama tes berlangsung, kotak tidak menerapkan filter jeda atau debounce sehingga setiap peristiwa `click` standar menambah satu ke total. Jika Anda memakai halaman ini sebagai pengecekan klik ganda tidak resmi, klik ganda tercatat sebagai dua klik dan membantu mengenali sakelar yang mulai aus atau memantul.',
      'Touchpad dan layar ponsel berperilaku berbeda dari sakelar mekanis tetikus meja karena tidak memiliki pegas fisik. Pada ponsel dan tablet, area tes memakai gaya `touch-manipulation` untuk menahan pembesaran ketuk ganda agar ketukan cepat terbaca mulus. Bila Anda curiga tetikus mengalami double-click sendiri, jalankan tes santai 5 detik sambil menghitung sepuluh klik pelan dengan suara keras: jika angka **Klik** melewati sepuluh, pantulan berlebih langsung terlihat tanpa memasang perangkat lunak tambahan.',
    ],
  },

  vsClickCounter: {
    title: 'Tes CPS vs Penghitung Klik',
    body: 'Tes berwaktu mengukur laju klik melawan batas tetap 1 dtk, 5 dtk, 10 dtk, atau 60 dtk dan mengunci skor akhir saat waktu habis lengkap dengan peringkat dan kartu PNG. Jika Anda menginginkan penghitungan terbuka tanpa hitung mundur, lengkap dengan pengurangan, sesi tersimpan, dan ekspor CSV, gunakan [penghitung klik online](tool:click-counter) kami.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan tentang Tes CPS',
  faqs: [
    {
      question: 'Apa kepanjangan dari CPS?',
      answer:
        'CPS adalah singkatan dari clicks per second (klik per detik). Nilainya dihitung dengan membagi total klik terhadap jumlah detik dalam tes, memberi satu angka pembanding untuk mode 1 dtk, 5 dtk, 10 dtk, dan 60 dtk.',
    },
    {
      question: 'Berapa skor CPS yang dianggap bagus?',
      answer:
        'Berdasarkan rentang RapidTables dan MouseAccuracy, mencetak 7–8 CPS sudah tergolong cepat untuk klik biasa satu jari. Mencapai 10 CPS ke atas dianggap mahir dan biasanya membutuhkan latihan jitter, butterfly, atau drag clicking.',
    },
    {
      question: 'Berapa rata-rata CPS?',
      answer:
        'Patokan yang dipublikasikan menempatkan rata-rata harian sekitar 5–7 CPS di RapidTables, 4–8 CPS satu jari 5 detik di MouseAccuracy, dan sekitar 6.1–6.8 CPS lintas mode di CPSTest.app. Skor cenderung sedikit menurun pada durasi 60 detik dibanding ledakan 1 detik.',
    },
    {
      question: 'Berapa banyak klik per detik yang bisa dilakukan manusia?',
      answer:
        'Dengan klik normal satu jari, kebanyakan orang berada di antara 4 hingga 8 klik per detik. Pengguna terlatih dengan butterfly dua jari atau jitter clicking dapat melewati 10 CPS, dan RapidTables menempatkan butterfly cepat atau drag clicking di angka 14+ CPS.',
    },
    {
      question: 'Apa itu jitter clicking?',
      answer:
        'Jitter clicking adalah teknik menegangkan ringan pergelangan dan lengan bawah sehingga getaran cepat menekan tombol tetikus berulang kali. Teknik ini bisa meningkatkan skor di atas klik biasa, tetapi tetap beristirahatlah dan berhenti bila pergelangan mulai lelah.',
    },
    {
      question: 'Apakah tes CPS bisa digunakan di HP?',
      answer:
        'Ya, kotak tes berjalan mulus di ponsel dan tablet dengan dukungan touch-manipulation yang mencegah layar membesar saat mengetuk cepat. Skor terbaik tiap durasi tetap tersimpan lokal di peramban HP dan bisa dipakai offline setelah kunjungan pertama.',
    },
    {
      question: 'Apakah auto clicker bekerja di tes ini?',
      answer:
        'Kotak tes menghitung semua peristiwa click standar peramban tanpa filter anti-cheat bawaan, sehingga aplikasi auto clicker akan menaikkan angka secara buatan. Memakai auto clicker menghilangkan tujuan mengukur kecepatan tangan asli dan tidak kami sarankan.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

