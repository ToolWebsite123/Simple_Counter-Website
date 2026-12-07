// Indonesian content for /id/random-number.
// Main search term (verified via Google Autocomplete id/id): "generator angka acak".

export const RANDOM_ID = {
  intro:
    'Gunakan generator angka acak online gratis ini untuk mengambil satu hingga lima puluh bilangan bulat pada rentang khusus langsung dari peramban Anda. Alat ringan ini mengacak angka seketika tanpa login, menyimpan pengaturan serta riwayat acakan secara lokal, dan tetap berjalan offline setelah kunjungan pertama.',
  intent:
    'Tentukan rentang atau klik tombol cepat, lalu klik **Hasilkan Angka** atau tekan <kbd>Spasi</kbd> atau <kbd>Enter</kbd>, atau langsung ke [cara menggunakannya](#how-to-use-the-random-number-generator).',

  howTo: {
    title: 'Cara Menggunakan Generator Angka Acak',
    lead: 'Semua pengaturan untuk mengacak bilangan bulat berada di dalam kartu di atas:',
    steps: [
      '**Pilih rentang:** Klik salah satu dari lima tombol cepat di atas (**Koin**, **Dadu**, **1–10**, **1–100**, **1–1000**) atau ketik bilangan bulat pada kotak **Minimum** dan **Maksimum** (kedua ujung disertakan, dan batas terbalik ditukar otomatis).',
      '**Tentukan jumlah:** Isi berapa banyak hasil yang diinginkan per acakan, dari `1` hingga `50` (bawaan `1`).',
      '**Hindari atau izinkan pengulangan:** Biarkan **Tanpa angka duplikat** tercentang agar setiap angka dalam satu acakan unik, atau hapus centang bila ingin mengizinkan angka berulang.',
      '**Urutkan bila perlu:** Centang **Urutkan dari terkecil ke terbesar** kapan saja Anda ingin hasil acakan banyak angka tersusun urut.',
      '**Hasilkan angka:** Klik **Hasilkan Angka** (atau tekan <kbd>Spasi</kbd> maupun <kbd>Enter</kbd>) untuk mengacak seketika dengan bunyi klik dan getar halus di ponsel.',
      '**Salin atau cek riwayat:** Klik **Salin Hasil** untuk menyalin angka berpisah koma ke papan klip, atau lihat **Riwayat Acakan** di bawah untuk dua puluh hasil terakhir.',
    ],
  },

  options: {
    heading: 'Ringkasan Pengaturan',
    lead: 'Setiap pengaturan yang Anda pilih tersimpan otomatis di peramban untuk kunjungan berikutnya:',
    colOption: 'Pengaturan',
    colWhat: 'Fungsinya',
    rows: [
      {
        option: 'Minimum & Maksimum',
        what: 'Menentukan batas bilangan bulat inklusif (mendukung negatif; bawaan 1 sampai 100)',
      },
      {
        option: 'Jumlah (1–50)',
        what: 'Mengatur berapa banyak bilangan bulat yang muncul dalam satu kali acak',
      },
      {
        option: 'Tanpa angka duplikat',
        what: 'Memastikan tiap angka di dalam satu acakan unik (aktif secara bawaan)',
      },
      {
        option: 'Urutkan dari terkecil ke terbesar',
        what: 'Mengurutkan hasil banyak angka secara menaik (nonaktif secara bawaan)',
      },
      {
        option: 'Pilihan rentang cepat',
        what: 'Tombol sekali klik untuk Koin (0–1), Dadu (1–6), 1–10, 1–100, dan 1–1000',
      },
      {
        option: 'Riwayat Acakan',
        what: 'Mencatat 20 acakan terakhir beserta rentang [min–maks] dan waktu, plus Hapus Riwayat',
      },
      {
        option: 'Bunyi (🔊 / 🔇)',
        what: 'Menyalakan atau mematikan bunyi klik saat mengacak',
      },
    ],
  },

  presets: {
    title: 'Pilih Angka: Rentang Cepat',
    lead: 'Lima tombol siap pakai memudahkan Anda mengacak pada rentang yang paling sering digunakan tanpa mengetik:',
    colPreset: 'Pilihan cepat',
    colRange: 'Rentang',
    colGoodFor: 'Cocok untuk',
    rows: [
      {
        preset: 'Koin (0–1)',
        range: '0 sampai 1',
        goodFor: 'Keputusan lempar koin cepat (0 = ekor, 1 = kepala) atau memilih antara dua opsi',
      },
      {
        preset: 'Dadu (1–6)',
        range: '1 sampai 6',
        goodFor: 'Lempar satu dadu instan untuk permainan papan dan contoh peluang di kelas',
      },
      {
        preset: '1–10',
        range: '1 sampai 10',
        goodFor: 'Memilih angka 1 sampai 10 untuk giliran cepat atau undian kecil',
      },
      {
        preset: '1–100',
        range: '1 sampai 100',
        goodFor: 'Rentang bawaan 1 sampai 100 untuk persentase, tebak angka, dan doorprize',
      },
      {
        preset: '1–1000',
        range: '1 sampai 1.000',
        goodFor: 'Daftar peserta besar, rombongan kelas luas, dan nomor kupon',
      },
    ],
    closing:
      'Untuk rentang kecil khusus, masukkan batas sendiri di **Minimum** dan **Maksimum**: memilih `1` atau `2`, mengacak `1` sampai `3`, `1` sampai `4`, `1` sampai `5`, atau memasang `1` sampai `20` untuk permainan papan.',
  },

  noRepeats: {
    title: 'Hasilkan Beberapa Angka Tanpa Duplikat',
    paragraphs: [
      'Alat ini mampu menyusun daftar rapi hingga lima puluh angka unik hanya dalam satu klik. Atur **Jumlah** ke `5`, biarkan **Tanpa angka duplikat** tercentang, masukkan `1` sampai `50`, lalu centang **Urutkan dari terkecil ke terbesar** untuk menghasilkan lima angka terurut sekaligus.',
      'Bila Anda meminta lebih banyak angka daripada isi rentang saat **Tanpa angka duplikat** aktif (misalnya meminta `10` angka unik antara `1` dan `6`), alat tidak akan macet atau mengulang nilai. Sebagai gantinya, alat menghasilkan semua angka unik di rentang itu (`6` angka) dan menampilkan pemberitahuan kuning yang menjelaskan alasannya.',
      'Membiarkan **Urutkan dari terkecil ke terbesar** tidak tercentang mempertahankan urutan keluar aslinya, cocok ketika angka pertama menjadi juara satu dan angka kedua menjadi juara dua. Mengaktifkan pengurutan mempercepat pengecekan hasil banyak angka terhadap daftar absen atau nomor kupon. Jika ingin membagikan hasil ke obrolan, spreadsheet, atau dokumen, klik **Salin Hasil** untuk menyalin seluruh angka berpisah koma sekaligus. Karena **Tanpa angka duplikat** berlaku di dalam satu kali acak, klik berikutnya mengambil himpunan baru dari rentang penuh.',
    ],
  },

  uses: {
    title: 'Kegunaan: Undian, Ruang Kelas, dan Permainan',
    lead: 'Banyak orang memilih pengacak angka di peramban untuk undian, pelajaran, dan malam permainan ketika pilihan bilangan bulat instan jauh lebih praktis daripada potongan kertas:',
    items: [
      '**Undian berdasarkan nomor urut:** Beri tiap peserta nomor baris di lembar kerja lalu acak satu atau beberapa pemenang tanpa duplikat.',
      '**Pemanggilan acak di kelas:** Gunakan nomor absen siswa (`1` hingga `30`) agar setiap siswa memperoleh kesempatan menjawab yang adil.',
      '**Permainan papan:** Gantikan dadu yang hilang dengan tombol `1–6` atau atur batas seperti `1` sampai `20`, lalu catat poin permainan di [papan skor online](tool:score-counter) kami.',
      '**Menentukan urutan giliran:** Isi **Jumlah** sesuai banyaknya pemain (dengan **Tanpa angka duplikat** aktif dan urutan dimatikan) untuk menentukan siapa main pertama, kedua, dan seterusnya.',
      '**Nomor kupon doorprize:** Masukkan nomor kupon cetak pertama dan terakhir agar pengundian pemenang di layar bersama berlangsung transparan.',
    ],
    closing:
      'Saat mengundi langsung di layar bersama, panel **Riwayat Acakan** di bawah kontrol otomatis mencatat angka keluar, rentang, dan jam hingga dua puluh putaran. Guru dan panitia acara sering mengacak 1 sampai 100 atau 1 sampai 30 sambil menampilkan riwayat agar peserta melihat setiap putaran sebelumnya dengan jelas. Setelah kelas atau acara selesai, klik **Hapus Riwayat** untuk membersihkan catatan lama lalu tekan <kbd>Spasi</kbd> atau <kbd>Enter</kbd> untuk mulai lagi.',
  },

  howItWorks: {
    title: 'Bagaimana Cara Kerja Generator Angka Acak?',
    paragraphs: [
      'Halaman ini adalah generator angka acak semu (pseudo-random) yang ditenagai fungsi bawaan JavaScript `Math.random()` ({{Math.floor(Math.random() * rangeSize) + min}}). Setiap kali Anda mengacak, mesin bawaan peramban menghitung bilangan bulat seragam di dalam batas inklusif Anda tanpa bergantung pada server luar.',
      'Pengacak angka di peramban sangat memadai untuk permainan, pemilihan siswa di kelas, dan undian santai yang mengutamakan kecepatan dan kemudahan. Sebaliknya, generator acak sejati mengambil derau fisik yang tak terprediksi (seperti statis radio atmosfer atau entropi perangkat keras) pada peralatan khusus. Karena `Math.random()` bersifat acak semu (pseudo-random), jangan gunakan alat ini untuk kata sandi, kunci kriptografi, token keamanan, atau undian lotere resmi yang diatur hukum.',
    ],
  },

  vsDice: {
    title: 'Perbandingan dengan Dadu Fisik dan Kertas Kocokan',
    lead: 'Generator angka acak di peramban memberi hasil seketika pada rentang berapa pun tanpa mencari dadu atau melipat kertas. Bandingkan mengacak di peramban dengan dadu fisik atau kocokan kertas:',
    colFeature: 'Fitur',
    colTool: 'Alat ini',
    colDice: 'Dadu fisik',
    colHat: 'Kertas kocokan',
    rows: [
      {
        feature: 'Rentang',
        tool: 'Batas bilangan bulat apa saja (termasuk negatif)',
        dice: 'Terbatas pada sisi dadu (umumnya 1–6)',
        hat: 'Harus menulis tiap kertas secara manual',
      },
      {
        feature: 'Kecepatan',
        tool: 'Instan lewat klik, Spasi, atau Enter',
        dice: 'Cepat untuk sekali lempar, lambat untuk daftar besar',
        hat: 'Lama saat menulis dan melipat',
      },
      {
        feature: 'Pengulangan',
        tool: 'Opsi bawaan Tanpa angka duplikat',
        dice: 'Bisa berulang di setiap lemparan',
        hat: 'Tidak berulang kecuali kertas dimasukkan lagi',
      },
      {
        feature: 'Catatan',
        tool: 'Riwayat Acakan otomatis (20 terakhir)',
        dice: 'Tanpa riwayat bawaan',
        hat: 'Hanya pencatatan manual',
      },
    ],
    closing:
      'Jika Anda perlu menghitung total peserta atau kupon sebelum mengisi **Maksimum**, hitung terlebih dahulu dengan [penghitung angka online](tool:home) kami.',
  },

  faqTitle: 'Pertanyaan yang sering diajukan',
  faqs: [
    {
      question: 'Apakah angka yang dihasilkan benar-benar acak?',
      answer:
        'Tidak, alat ini memakai fungsi acak semu (pseudo-random) Math.random() milik peramban, bukan derau perangkat keras fisik. Alat ini cocok untuk permainan, kelas, dan undian santai, tetapi tidak boleh dipakai untuk kata sandi, kunci keamanan, atau lotere resmi.',
    },
    {
      question: 'Bisakah saya mendapat angka yang sama dua kali?',
      answer:
        'Saat Tanpa angka duplikat tercentang (bawaan), setiap angka di dalam satu kali acak bersifat unik, meski acakan berikutnya tetap bisa memunculkan angka yang pernah keluar sebelumnya. Hapus centang Tanpa angka duplikat bila ingin mengizinkan angka berulang dalam satu acakan.',
    },
    {
      question: 'Bisakah saya memakai angka negatif atau desimal?',
      answer:
        'Bilangan bulat negatif didukung penuh pada Minimum maupun Maksimum (misalnya -50 sampai 50). Angka desimal tidak didukung; masukan dibaca sebagai bilangan bulat dan generator hanya menghasilkan bilangan bulat.',
    },
    {
      question: 'Berapa rentang terbesar yang bisa digunakan?',
      answer:
        'Tidak ada batas kecil tetap pada kotak Minimum atau Maksimum, jadi Anda bisa memasukkan rentang hingga batas aman bilangan bulat JavaScript (triliunan ke atas). Perlu diingat Jumlah dibatasi maksimal 50 angka per acakan.',
    },
    {
      question: 'Apakah riwayat acakan saya tersimpan?',
      answer:
        'Ya, 20 acakan terakhir Anda (termasuk angka, rentang, dan waktu) beserta pengaturan rentang dan kotak centang tersimpan lokal di localStorage peramban. Klik Hapus Riwayat kapan saja untuk mengosongkan daftar.',
    },
    {
      question: 'Bisakah saya mengacak angka 1 sampai 10 dengan satu klik?',
      answer:
        'Ya, klik tombol cepat 1–10 di bilah atas untuk langsung memuat 1 dan 10, lalu klik Hasilkan Angka atau tekan Spasi atau Enter.',
    },
  ],

  moreToolsTitle: 'Alat penghitung lainnya',
}

