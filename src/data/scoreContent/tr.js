// Turkish content for /tr/score-counter.
// Main search term (verified via Google Autocomplete tr/tr): "skor sayacı".

export const SCORE_TR = {
  intro:
    'Bu ücretsiz online skor sayacı (dijital skor tabelası) ile telefon, tablet veya dizüstü bilgisayarınızdan maç puanlarını, oyun turlarını ve geçen süreyi kolayca takip edin. Kayıt gerektirmeyen araç mevcut maçı cihazınıza otomatik kaydeder ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Takım adlarını yazın, bir puan düzeni seçin ve her takımın skorunu güncellemek için **+1**, **+2** veya **+3** düğmelerine tıklayın, ya da doğrudan [nasıl kullanılacağına](#how-to-use-the-score-counter) geçin.',

  whatIs: {
    title: 'Skor Sayacı Nedir?',
    paragraphs: [
      'Skor sayacı, iki veya daha fazla oyuncu ya da takımın puanlarını tek bir net ekranda anlık olarak tutan dijital skor tabelasıdır. Müsvedde kağıtları karalamak yerine her dokunuşta odanın her köşesinden okunabilen dev renkli rakamlar güncellenir.',
      'İster spor karşılaşması ister bilgi yarışması veya oyun gecesi olsun, tarayıcıda puan tutmak toplama hatalarını ortadan kaldırır. Dahili geri alma, taraf değiştirme ve otomatik lider rozeti hızlı maçların akıcı ilerlemesini sağlar.',
    ],
  },

  howTo: {
    title: 'Skor Sayacı Nasıl Kullanılır?',
    lead: 'Maç puanlarını yönetmek için gereken her şey üst kontrol çubuğu ve takım kartlarındadır:',
    steps: [
      '**Takımları adlandırın ve renk seçin:** Özel isim yazmak için **Ev Sahibi** veya **Deplasman** alanına tıklayın ve forma ya da piyon renklerine uydurmak için yanındaki renk kutusuna dokunun.',
      '**Yeni takımlar ekleyin:** Tek ekranda 6 takıma kadar takip etmek için üst çubuktaki **+ Takım Ekle** düğmesine tıklayın; fazla kartları kaldırmak için **✕** simgesine basın (en az 2 takım).',
      '**Puan düzeni seçin:** Puan satırından **Basketbol (+1/+2/+3)**, **Kriket (+1/+4/+6)** veya **Voleybol / Raket (+1/+5/+10)** seçeneklerinden birine tıklayın.',
      '**Puan ekleyin veya çıkarın:** Puan vermek için renkli **+** düğmelerine, bir puan düşmek için **−1** düğmesine basın (skorlar sıfırda durur ve eksiye inmez).',
      '**Tur ve maç saatini takip edin:** Set, periyot veya devre ilerletmek için **Tur − / +** düğmelerini kullanın; `MM:SS` maç saatini başlatmak için **Saat**, bekletmek için **Duraklat** düğmesine tıklayın (**↺** yalnızca saati sıfırlar).',
      '**Geri alın veya taraf değiştirin:** Son 30 puan değişikliğini geri almak için **Geri Al** düğmesine, takımlar saha değiştirdiğinde kart sırasını çevirmek için **Değiştir** düğmesine tıklayın.',
      '**Sesi kapatın veya sıfırlayın:** Tıklama sesi için hoparlör simgesini açıp kapatın; tüm skorları, saati ve turu `1` değerine döndürmek için **Sıfırla** düğmesine basıp onaylayın.',
    ],
  },

  features: {
    title: 'Ücretsiz Online Skor Tabelası Özellikleri',
    lead: 'Tüm özellikler tarayıcınızda otomatik {{localStorage}} kaydıyla anında çalışır:',
    colFeature: 'Özellik',
    colDoes: 'Ne yapar?',
    rows: [
      {
        feature: '2 ila 6 takım kartı',
        does: 'Ev Sahibi ve Deplasman ile başlar; özel isim ve renklerle 6 takıma kadar eklenir',
      },
      {
        feature: 'Lider rozeti',
        does: 'Tek başına önde giden takımı otomatik olarak ★ Önde rozetiyle vurgular',
      },
      {
        feature: 'Üç puan düzeni',
        does: 'Düğme adımlarını anında +1/+2/+3, +1/+4/+6 ve +1/+5/+10 arasında değiştirir',
      },
      {
        feature: '30 adımlı Geri Al',
        does: 'Tahtayı temizlemeden herhangi bir takımdaki son puan dokunuşlarını geri alır',
      },
      {
        feature: 'Taraf değiştirme',
        does: 'Devre arasında veya set aralarında takım kartlarının sırasını temizce çevirir',
      },
      {
        feature: 'Tur ve maç saati',
        does: 'Tur numarasını (1den başlayarak) ve ileri sayan MM:SS saatini takip eder',
      },
      {
        feature: 'Ses ve otomatik kayıt',
        does: 'Açılıp kapanabilen ses, mobil titreşim, yerel tarayıcı kaydı ve çevrimdışı kullanım',
      },
    ],
  },

  presets: {
    title: 'Her Spor İçin Puan Düzenleri',
    lead: 'Skor sayacı puan düzenleri tüm takım kartlarındaki düğme değerlerini tek tıkla günceller, böylece art arda `+1` basmanız gerekmez. Düzen değiştirmek mevcut skorları asla silmez; bonus puanlı bir tura geçerken maç ortasında bile güvenle değiştirebilirsiniz.',
    colPreset: 'Düzen',
    colButtons: 'Düğmeler',
    colGoodFor: 'En uygun alan',
    rows: [
      {
        preset: 'Basketbol',
        buttons: '−1, +1, +2, +3',
        goodFor: 'Serbest atış, iki sayılık, üç sayılık basketler ve halı saha / sokak maçları',
      },
      {
        preset: 'Kriket',
        buttons: '−1, +1, +4, +6',
        goodFor: 'Tekli koşular, dörtlükler ve altılıklar için amatör veya kulüp kriket maçları',
      },
      {
        preset: 'Voleybol / Raket',
        buttons: '−1, +1, +5, +10',
        goodFor: 'Ralli puanları, bonus turları, masa oyunları ve yüksek puanlı bilgi yarışmaları',
      },
    ],
    closingParagraphs: [
      'Basketbol maçlarında varsayılan düzeni kullanın; voleybol (25 puanlık temiz set takibi), badminton, masa tenisi veya langırt için gol/sayı başına `+1` ve setler için **Tur** sayacıyla `+1/+5/+10` düzenine geçin.',
      'Basketbolda **+1**, **+2** ve **+3** serbest atış, turnike ve üçlükleri hızla işlerken **Tur** çeyrekleri veya devreleri gösterir. **Kriket (+1/+4/+6)** düzeni dörtlük ve altılıkları tek tıkla kaydeder. Voleybol, badminton veya masa tenisi gibi setli sporlarda her set sonunda **Tur** değerini artırmak hem güncel sayıyı hem set ilerleyişini saha kenarından okunaklı kılar.',
    ],
  },

  boardGames: {
    title: 'Kutu Oyunları ve Bilgi Yarışmalarında Puan Tutma',
    lead: 'Spor sahalarının ötesinde, oturma odasında veya sınıfta herkesin görebileceği bir puan tablosu gerektiğinde tarayıcı tabelası büyük kolaylık sağlar. 7 ila 12 oyuncuyu genel toplam ve CSV indirme ile takip etmeniz gerekirse [çoklu sayaç](tool:multi-counter) sayfamıza geçebilirsiniz:',
    items: [
      '**Bilgi yarışmaları ve quiz geceleri:** +1, +5 veya +10 bonus düğmeleriyle 6 masaya kadar yan yana takip edin.',
      '**Kutu ve kart oyunları:** Not defteri dolaştırmadan okey, domino, Scrabble veya Catan puanlarını temiz tutun.',
      '**Sınıf içi takım yarışmaları:** Büyük renkli rakamları ekrana yansıtarak her grubun toplamını anında görünür kılın.',
      '**Açık hava oyunları:** Bahçe ve park turnuvalarını telefonda titreşim geri bildirimiyle kolayca puanlayın.',
      '**Arkadaş turnuvaları:** Eşleşmeler ve turlar arasında **Değiştir** ve **Tur** düğmeleriyle düzeni koruyun.',
    ],
    closingParagraphs: [
      'Özel takım adları ve belirgin renkler seçmek, sınıfta veya salonda uzaktan bakan herkesin hangi sütunun kendine ait olduğunu hemen görmesini sağlar. Çok turlu yarışmalarda her soru grubu veya el sonunda **Tur** değerini ilerletin. Yanlış takıma puan verirseniz **Geri Al** başkalarını etkilemeden 30 adıma kadar geri gider ve **Sıfırla** onaylanana kadar tüm skorlar tarayıcıda saklanır.',
      'Rakip takımlar yerine özel artış adımlı ve saat kayıtlı tek bir sayım tutmak için [online el sayacı](tool:tally-counter) aracımızı deneyebilirsiniz.',
    ],
  },

  vsPaper: {
    title: 'Online Skor Tabelası vs Kağıt Skor Çizelgesi',
    lead: 'Bir sonraki maçınızdan veya oyun gecenizden önce dijital skor sayacını kağıt kalemle karşılaştırın:',
    colFeature: 'Özellik',
    colOnline: 'Online skor tabelası',
    colPaper: 'Kağıt çizelge',
    rows: [
      {
        feature: 'Görünürlük',
        online: 'Odanın öbür ucundan okunan dev renkli rakamlar',
        paper: 'Yalnızca yakından görülen küçük el yazısı',
      },
      {
        feature: 'Hesaplama',
        online: 'Otomatik toplama ve anında ★ Önde rozeti',
        paper: 'Hata yapmaya açık elle toplama',
      },
      {
        feature: 'Düzeltmeler',
        online: 'Tek dokunuşta −1 ve 30 adımlı Geri Al',
        paper: 'Üzeri çizilmiş rakamlar ve dağınık kenarlar',
      },
      {
        feature: 'Zamanlama',
        online: 'Dahili ileri sayan MM:SS maç saati',
        paper: 'Ayrı bir saat veya telefon gerektirir',
      },
      {
        feature: 'Kurulum',
        online: 'Her tarayıcıda ücretsiz ve çevrimdışı çalışır',
        paper: 'Kağıt, altlık ve yazan kalem ister',
      },
    ],
    closing:
      'Maçınız ileri sayan saat yerine süre bitiminde alarmlı sabit bir geri sayım gerektiriyorsa aşağıdaki **Geri Sayım Sayacı** aracını açabilirsiniz.',
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'İkiden fazla takım ekleyebilir miyim?',
      answer:
        'Evet, tek ekranda 6 takıma kadar göstermek için üst çubuktaki + Takım Ekle düğmesine tıklayın. İkiden fazla takım aktif olduğunda her takımın düzenlenebilir adı, renk seçicisi ve kaldırma (✕) düğmesi bulunur.',
    },
    {
      question: 'Skor sayacı hangi sporlar için uygundur?',
      answer:
        'Basketbol, kriket, voleybol, badminton, masa tenisi, futbol, langırt ve kutu oyunları ya da bilgi yarışmaları için uygundur. Puan artışınıza uyan düzeni (+1/+2/+3, +1/+4/+6 veya +1/+5/+10) seçin ve setleri Tur ile takip edin.',
    },
    {
      question: 'Puan düzeni düğmeleri ne işe yarar?',
      answer:
        'Üç Puan Düzeni düğmesi her takım kartındaki üç renkli toplama düğmesini (+1/+2/+3, +1/+4/+6 veya +1/+5/+10) değiştirirken −1 düğmesini her zaman açık tutar. Düzen değiştirmek mevcut skorları sıfırlamaz.',
    },
    {
      question: 'Teniste skor nasıl tutulur?',
      answer:
        'Teniste her oyun 0, 15, 30, 40 ve oyun şeklinde ilerler; 40–40 beraberliği (deuce) üst üste iki sayı (avantaj ve oyun) kazanmayı gerektirir. Bu araçta özel tenis düzeni bulunmadığından kazanılan her sayı için +1 kullanıp tamamlanan oyunları Tur ile sayabilirsiniz.',
    },
    {
      question: 'Yanlış girilen bir puanı nasıl düzeltirim?',
      answer:
        'Üst çubuktaki Geri Al düğmesine tıklayarak son 30 puan değişikliğini sırayla geri alabilir veya takım kartındaki −1 düğmesiyle bir puan düşebilirsiniz. Skorlar sıfırda durur ve negatif değere inmez.',
    },
    {
      question: 'Maç saati ileri mi yoksa geri mi sayar?',
      answer:
        'Dahili maç saati kronometre gibi 00:00 değerinden ileri doğru MM:SS biçiminde sayar. Başlatmak için Saat, bekletmek için Duraklat ve takım skorlarını silmeden yalnızca saati sıfırlamak için ↺ düğmesine tıklayın.',
    },
    {
      question: 'Takımların yerini değiştirebilir miyim?',
      answer:
        'Evet, tüm takım kartlarının soldan sağa sırasını tersine çevirmek için üst çubuktaki Değiştir düğmesine tıklayın. Bu işlem hiçbir sayıyı değiştirmeden her takımın adını, rengini ve güncel skorunu temizce taşır.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

