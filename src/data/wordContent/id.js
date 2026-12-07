// Indonesian article for /id/word-counter. Mirrors the English WordContent structure.
export const WORD_ID = {
  intro:
    'Gunakan penghitung kata online gratis ini untuk memeriksa jumlah kata, karakter, kalimat, serta perkiraan waktu baca dan bicara langsung di peramban Anda. Semua perhitungan berjalan secara lokal tanpa mendaftar, draf Anda tersimpan di peramban saat menulis, dan halaman tetap bekerja offline setelah dimuat pertama kali.',
  intent:
    'Tempel atau ketik teks Anda untuk menghitung kata seketika, atau langsung lompat ke [cara menggunakan](#how-to-use-the-word-counter).',

  howTo: {
    title: 'Cara menggunakan penghitung kata',
    lead: 'Memeriksa draf di penghitung teks ini cukup lima langkah singkat, baik untuk artikel panjang maupun takarir media sosial:',
    steps: [
      '**Ketik atau tempel draf Anda:** Masukkan teks apa pun ke kotak editor untuk melihat jumlah kata, karakter, dan kalimat seketika.',
      '**Pilih batas opsional:** Klik **Tanpa batas**, **Meta desk. (160)**, **X / Tweet (280)**, atau **Esai (500 kata)** untuk menampilkan bilah kemajuan langsung di atas editor.',
      '**Pantau metrik langsung:** Lihat empat kartu teratas (**Kata**, **Karakter**, **Tanpa spasi**, **Kalimat**) serta **Paragraf**, **Waktu baca**, **Waktu bicara**, dan **Kata tersering** di bawah editor.',
      '**Rapikan format sekali klik:** Gunakan **AA** (huruf besar), **aa** (huruf kecil), **Aa** (huruf judul), atau **Rapikan spasi** untuk membersihkan spasi berlebih.',
      '**Salin, ekspor, atau hapus:** Klik **Salin teks** untuk menyalin ke papan klip, **↓ Ekspor .TXT** untuk mengunduh `teks-{kata}-kata.txt`, atau **Hapus** (dengan spanduk **↶ Urungkan hapus** sekali klik jika terhapus tanpa sengaja).',
    ],
  },

  metrics: {
    heading: 'Arti setiap angka hitungan',
    lead: 'Setiap kartu di penghitung kata ini diperbarui secara langsung saat Anda mengetik untuk menjawab berapa jumlah kata dalam teks tanpa menekan tombol kirim:',
    colCard: 'Kartu',
    colCounts: 'Yang dihitung',
    rows: [
      { card: 'Kata', counts: 'Kelompok karakter tanpa spasi yang dipisahkan spasi, tab, atau baris baru' },
      { card: 'Karakter', counts: 'Panjang total termasuk setiap huruf, angka, tanda baca, spasi, dan baris baru' },
      { card: 'Tanpa spasi', counts: 'Jumlah karakter setelah menghapus spasi, tab, dan baris baru (tanda baca tetap dihitung)' },
      { card: 'Kalimat', counts: 'Bagian yang dipisahkan tanda ., !, ?, ؟ (Arab), atau ۔ (Urdu)' },
      { card: 'Paragraf', counts: 'Blok teks yang dipisahkan setidaknya satu baris kosong' },
      { card: 'Waktu baca', counts: 'Perkiraan durasi baca dalam hati pada kecepatan 225 kata per menit' },
      { card: 'Waktu bicara', counts: 'Perkiraan durasi penyampaian lisan pada kecepatan 135 kata per menit' },
      { card: 'Kata tersering', counts: 'Hingga 6 kata paling sering muncul (3+ karakter, mengecualikan 39 kata umum bahasa Inggris) beserta jumlah dan %' },
    ],
  },

  chars: {
    title: 'Penghitung karakter: dengan dan tanpa spasi',
    paragraphs: [
      'Banyak formulir penerbitan membatasi panjang berdasarkan karakter, bukan kata, sehingga halaman ini juga berfungsi sebagai penghitung karakter online yang menampilkan **Karakter** dan **Tanpa spasi** berdampingan. **Karakter** mengukur panjang string total (`text.length`), termasuk spasi, tab, tanda baca, dan baris baru, yang merupakan angka pasti untuk meta deskripsi, kotak SMS, dan bidang media sosial.',
      '**Tanpa spasi** menghapus seluruh spasi kosong agar editor, penerjemah, dan korektor dapat melihat jumlah karakter terlihat murni. Perlu diingat bahwa tanda baca dan angka tetap masuk dalam hitungan **Tanpa spasi**; alat ini tidak memisahkan huruf alfabet dari angka maupun tanda baca.',
    ],
  },

  presets: {
    title: 'Batas siap pakai: meta deskripsi, kiriman X, dan esai',
    lead: 'Memilih salah satu batas akan menampilkan bilah kemajuan langsung tepat di atas kotak teks agar Anda bisa mengecek kiriman X, deskripsi SEO, atau panjang esai saat mengetik:',
    colPreset: 'Batas',
    colLimit: 'Batas atas',
    colUse: 'Penggunaan umum',
    rows: [
      { preset: 'Tanpa batas', limit: 'Tidak ada (bawaan)', use: 'Artikel panjang, transkrip, catatan kuliah, dan bab buku' },
      { preset: 'Meta desk. (160)', limit: '160 karakter', use: 'Meta deskripsi pencarian dan ringkasan halaman singkat' },
      { preset: 'X / Tweet (280)', limit: '280 karakter', use: 'Kiriman pendek media sosial, tajuk, dan bio profil' },
      { preset: 'Esai (500 kata)', limit: '500 kata', use: 'Esai singkat, tugas sekolah, dan surat lamaran' },
    ],
    paragraphs: [
      'Saat batas aktif, penghitung menampilkan sisa ruang (`tersisa X`), mengubah warna bilah dari biru menjadi kuning keemasan pada `85%`, lalu berubah merah dengan tanda `+N berlebih` jika melewati batas. Melewati batas hanya menandai kelebihan tanpa memblokir ketikan atau memotong teks Anda.',
      'Berpindah antara **Tanpa batas**, **Meta desk. (160)**, **X / Tweet (280)**, dan **Esai (500 kata)** tidak pernah menghapus atau mengubah draf Anda, sehingga satu teks bisa langsung diuji terhadap beberapa batas sekaligus. Banyak penulis menyusun draf bebas dalam mode **Tanpa batas**, lalu mengaktifkan batas untuk memangkas teks hingga bilah kembali biru. Menggabungkan batas dengan **Rapikan spasi** juga membersihkan spasi ganda tersembunyi yang memakan kuota karakter pada cuplikan pencarian dan media sosial.',
    ],
  },

  reading: {
    title: 'Waktu baca dan waktu bicara',
    paragraphs: [
      'Mengetahui jumlah kata dalam draf akan jauh lebih berguna bila diterjemahkan ke durasi nyata bagi pembaca atau pendengar. Di bawah editor, **Waktu baca** memperkirakan bacaan dalam hati pada `225` kata per menit, sedangkan **Waktu bicara** memperkirakan penyampaian lisan pada `135` kata per menit.',
      'Sebagai gambaran, artikel sepanjang `1.000` kata membutuhkan sekitar `4,5` menit untuk dibaca (`4mnt 27dtk` pada tampilan) dan sekitar `7,5` menit untuk disampaikan secara lisan (`7mnt 24dtk`). Teks pendek di bawah satu menit ditampilkan dalam detik (`0dtk` hingga `59dtk`), sehingga mudah mengatur tempo pembukaan podcast, presentasi, dan ringkasan artikel.',
    ],
  },

  sentences: {
    title: 'Penghitung kalimat dan paragraf',
    paragraphs: [
      'Memantau jumlah kalimat dan paragraf membantu memecah blok teks yang padat sebelum pembaca kehilangan fokus. Penghitung kalimat ini memisahkan teks pada tanda `.`, `!`, `?`, `؟`, atau `۔`, lalu membuang potongan kosong agar tanda baca akhir tidak menggandakan hasil.',
      'Karena pemisahan mengikuti tanda tersebut secara ketat, singkatan bertitik seperti `Dr.`, `Prof.`, atau `dkk.` dapat menambah satu hitungan kalimat. Untuk paragraf, alat ini hanya memisah pada baris kosong (dua baris baru atau lebih), sehingga satu kali tekan Enter tetap berada dalam paragraf yang sama. Jika Anda memantau sasaran menulis harian, padukan draf Anda dengan [penghitung kebiasaan harian](tool:habit-counter).',
      'Melihat **Kalimat** berdampingan dengan **Kata** memudahkan Anda menemukan kalimat yang terlalu panjang sebelum mengirim surel, artikel, atau surat lamaran. Jika **Paragraf** menampilkan `1` setelah menempelkan esai, periksa apakah naskah sumber memakai satu baris baru alih-alih baris kosong antarbagian. Setelah selesai, klik **Salin teks** atau **↓ Ekspor .TXT** untuk menyimpan versi rapi langsung ke perangkat Anda.',
    ],
  },

  keywords: {
    title: 'Kepadatan kata kunci dan alat huruf besar/kecil',
    lead: 'Di bawah tombol aksi, panel **Kata tersering** menampilkan kepadatan cepat untuk enam kata paling sering muncul bersama tombol pembersih teks sekali klik:',
    bullets: [
      '**Kata tersering (%):** Menghitung kata minimal tiga karakter, menghapus tanda baca di tepi kata, mengecualikan `39` kata umum bahasa Inggris (seperti `the`, `and`, `for`, `that`, dan `with`), lalu menampilkan jumlah dan persentase masing-masing.',
      '**Tombol huruf (`AA`, `aa`, `Aa`):** Mengubah seluruh draf menjadi **HURUF BESAR**, **huruf kecil**, atau **Huruf Judul** dalam satu klik.',
      '**Rapikan spasi:** Merapatkan spasi atau tab berulang menjadi satu spasi, mengubah tiga atau lebih baris baru berurutan menjadi satu baris kosong, serta menghapus spasi berlebih di awal dan akhir.',
      '**Bunyi dan Urungkan hapus:** Gunakan tombol pengeras suara (`🔊` / `🔇`) untuk bunyi klik ringan saat memformat, dan klik **↶ Urungkan hapus** bila kotak teks terhapus tanpa sengaja.',
    ],
    closing:
      'Untuk menghitung benda fisik, pengulangan, atau kejadian langsung alih-alih teks ketikan, kembali ke [penghitung angka online](tool:home) utama kami.',
  },

  docsCompare: {
    title: 'Penghitung kata vs Word dan Google Docs',
    lead: 'Penghitung kata di peramban memungkinkan Anda memeriksa teks tempelan, surel, atau cuplikan PDF dalam sedetik tanpa membuka pengolah kata berat maupun membuat berkas sementara. Berikut perbandingan halaman ini dengan Microsoft Word dan Google Docs:',
    colFeature: 'Fitur',
    colPage: 'Halaman ini',
    colWord: 'Microsoft Word',
    colDocs: 'Google Docs',
    rows: [
      {
        feature: 'Lokasi tampilan hitungan',
        page: 'Selalu terlihat di atas editor',
        word: 'Bilah status bawah (Tinjau > Jumlah Kata)',
        docs: 'Alat > Jumlah kata (kotak langsung opsional)',
      },
      {
        feature: 'Pintasan papan ketik',
        page: 'Tidak perlu (selalu langsung)',
        word: 'Ctrl+Shift+G (Cmd+Shift+G di Mac)',
        docs: 'Ctrl+Shift+C (Cmd+Shift+C di Mac)',
      },
      {
        feature: 'Angka tambahan',
        page: 'Waktu baca/bicara, batas siap pakai, kata tersering',
        word: 'Halaman, baris, karakter dengan dan tanpa spasi',
        docs: 'Halaman, karakter dengan dan tanpa spasi',
      },
    ],
    closing:
      'Gunakan editor desktop saat Anda memerlukan tata letak halaman penuh, catatan kaki, atau pelacakan revisi, dan biarkan halaman ini terbuka untuk cek batas cepat, pembersihan spasi, dan hitung tempel seketika.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apakah teks saya disimpan atau dikirim ke server?',
      answer:
        'Seluruh perhitungan berjalan secara lokal di peramban Anda dan tidak ada teks yang dikirim ke server mana pun. Draf Anda saat ini tersimpan otomatis di localStorage peramban agar tidak hilang saat halaman dimuat ulang; klik Hapus (atau bersihkan data situs) kapan pun Anda ingin menghapusnya.',
    },
    {
      question: 'Apakah kata berstrip dan angka dihitung sebagai kata?',
      answer:
        'Ya, kata dipisahkan murni berdasarkan spasi kosong, sehingga setiap kelompok karakter di antara spasi dihitung sebagai satu kata. Misalnya, anak-anak dihitung 1 kata, 2026 dihitung 1 kata, dan 500 dihitung 1 kata.',
    },
    {
      question: 'Bagaimana cara menghitung kata dari berkas PDF?',
      answer:
        'Buka PDF di pembaca Anda, pilih lalu salin teksnya (Ctrl+C atau Cmd+C), kemudian tempel ke kotak editor di atas (Ctrl+V atau Cmd+V). Halaman ini dirancang untuk teks tempelan langsung dan tidak menyediakan unggahan langsung berkas PDF atau dokumen.',
    },
    {
      question: 'Apakah alat ini bekerja untuk teks Mandarin atau Jepang?',
      answer:
        'Karena penghitung kata memisahkan berdasarkan spasi, teks Mandarin atau Jepang tanpa spasi tidak terpecah menjadi kata terpisah yang akurat di kartu Kata. Namun, kartu Karakter dan Tanpa spasi menghitung setiap aksara dengan tepat, sehingga sebaiknya gunakan metrik karakter untuk aksara tanpa spasi.',
    },
    {
      question: 'Apakah spasi dan tanda baca dihitung sebagai karakter?',
      answer:
        'Ya, kartu Karakter menghitung setiap huruf, angka, tanda baca, spasi, tab, dan baris baru. Kartu Tanpa spasi hanya membuang spasi, tab, dan baris baru, sehingga koma, titik, dan simbol tetap masuk ke total Tanpa spasi.',
    },
    {
      question: 'Apakah ada batas panjang teks yang bisa ditempel?',
      answer:
        'Tidak, mode Tanpa batas aktif secara bawaan dan tidak ada batas kata atau karakter tetap di editor. Batas praktis hanya bergantung pada memori peramban Anda dan kuota penyimpanan lokal saat menyimpan draf yang sangat panjang.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

