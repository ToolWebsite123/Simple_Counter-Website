// Turkish article for /tr/tasbih-counter. Mirrors the English TasbihContent structure.
// Arabic dhikr text is copied unchanged from the English page / dhikrPresets.js. Do not edit it.
export const TASBIH_TR = {
  intro:
    'Telefonunuzda, tabletinizde veya bilgisayarınızda 54 hazır zikir ve kendi eklediğiniz ifadelerle zikir çekmek için bu ücretsiz online zikirmatik aracını kullanın. Kayıt gerekmeden hemen başlayın; tarayıcınız sayıları otomatik kaydeder ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir zikir ve hedef seçip saymak için dokunun ya da doğrudan [nasıl kullanıldığına](#how-to-use-the-tasbih-counter) geçin.',

  whatIs: {
    title: 'Online zikirmatik nedir?',
    paragraphs: [
      'Tesbih, genellikle 33 veya 99 taneden oluşan ve zikir çekerken sayıyı takip etmeye yarayan bir dizidir. Online zikirmatik bu alışkanlığı ekranınıza taşır; her ifadede tek dokunuşla sayar ve ilerlemenizi net biçimde gösterir.',
      'İster dijital tesbih ister elektronik tesbih deyin, bu tarayıcı aracı tamamlanan turları ve toplam sayıları {{localStorage}} alanında saklarken Arapça metni, okunuşu ve Türkçe anlamı birlikte gösterir.',
    ],
  },

  howTo: {
    title: 'Zikirmatik nasıl kullanılır?',
    lead: 'Yukarıdaki zikirmatik ve dijital tesbih sayacıyla kolayca zikir çekmek için şu adımları izleyin:',
    steps: [
      '**Bir zikir seçin veya kendiniz ekleyin:** Üst çubuktan seçin, **Tüm tesbihler (54)** kitaplığını açın veya **+ Özel ekle** düğmesine tıklayın.',
      '**Hedef belirleyin:** `3`, `7`, `33`, `34`, `99`, `100`, `1000` ya da **Sınırsız** seçin veya **Fatıma Tesbihi 33-33-34** moduna dokunun.',
      '**Saymak için dokunun:** Halkaya veya tanelere tıklayın ya da <kbd>Boşluk</kbd>, <kbd>↑</kbd> veya <kbd>Enter</kbd> tuşuna basın.',
      '**Taneleri ve turları izleyin:** **Halka** ile **Tane** görünümü arasında geçiş yapın. Hedefe ulaşıldığında **Tur** sayısı bir artar, uyarı sesi çalar, telefon titreşir ve halka sıfırlanır.',
      '**Geri alın veya sıfırlayın:** Bir tur bittikten sonra bile geri dönmek için **Geri al** (<kbd>↓</kbd>, <kbd>Backspace</kbd>, <kbd>U</kbd>) kullanın. Yalnızca mevcut turu temizlemek için **Sıfırla** düğmesine tıklayın.',
      '**Toplam sayıları kontrol edin:** Halkanın üstünde **Toplam**, altında ise **Tüm zikirlerin toplamı** bilgisini görün.',
    ],
  },

  features: {
    title: 'Dijital tesbih özellikleri',
    lead: 'Temel sayaçların aksine bu online zikirmatik, sessiz bir dokunma alanını 54 hazır zikir ve kaydedilen toplamlarla birleştirir.',
    boxes: [
      {
        title: '54 hazır zikir ve özel zikir ekleme',
        paragraphs: [
          'Bu zikir sayacı Temel, İstiğfar, Salavat, Sabah ve akşam, Kur\'an duaları ve Esmaül Hüsna kategorilerinde 54 hazır zikir sunar. Sübhanallah (<ar>سُبْحَانَ اللَّهِ</ar>), Elhamdülillah (<ar>الْحَمْدُ لِلَّهِ</ar>), Allahu Ekber (<ar>اللَّهُ أَكْبَرُ</ar>), Estağfirullah (<ar>أَسْتَغْفِرُ اللَّهَ</ar>), Salavat (<ar>اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ</ar>) ve Sübhanallahi ve bihamdihi (<ar>سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</ar>) bunlardan bazılarıdır. Favorilerinizi yıldızlayın veya kendi zikirlerinizi kaydedin.',
          '**Tüm tesbihler** kitaplığındaki anlık arama, okunuş, Arapça yazı veya Türkçe anlama göre filtreleme yaparak uzun listelerde kaydırmadan istediğiniz zikre ulaşmanızı sağlar. Yıldız düğmesine dokunmak günlük zikirlerinizi üst çubuğa sabitler; böylece her dönüşünüzde tek dokunuşla hazır olur.',
        ],
      },
      {
        title: 'Hedefler, turlar ve tane ilerlemesi',
        paragraphs: [
          'Hedefinizi istediğiniz zaman `3`, `7`, `33`, `34`, `99`, `100`, `1000` veya **Sınırsız** arasında değiştirin ya da 33, 33 ve 34 arasında otomatik ilerlemek için **Fatıma Tesbihi 33-33-34** modunu açın. Araçta **Halka** ve **Tane** görünümleri arasında geçiş yapabilirsiniz.',
          '**Halka** görünümünde hedefe yaklaştıkça zümrüt yeşili yay mevcut sayınızın etrafında dolar; **Tane** görünümünde ise her dokunuşta 11 tanelik bir dizi ekranda kayar. Tur sonunda yanlışlıkla iki kez dokunursanız **Geri al** tuşu tamamlanan turu eksiksiz geri yükler.',
        ],
      },
      {
        title: 'Toplam zikir kayıtları',
        paragraphs: [
          'Her dokunuş hem seçili zikrin kendi **Toplam** sayısını hem de **Tüm zikirlerin toplamı** değerini günceller. Zikir takibinizi günlük seriler ve 14 günlük bir tablo ile birleştirmek için [günlük alışkanlık takipçimizi](tool:habit-counter) açabilirsiniz.',
        ],
      },
      {
        title: 'Arapça metin, okunuş ve Türkçe anlam',
        paragraphs: [
          'Her hazır zikir, dokunma düğmesinin üzerinde Arapça metni, Latin harfli okunuşu ve Türkçe anlamıyla birlikte görüntülenir.',
          'Zikir dışındaki günlük işlerinizde hızlı tıklama veya dokunma saymak için [online tıklama sayacı](tool:click-counter) aracımızı da kullanabilirsiniz.',
        ],
      },
      {
        title: 'Ses, PNG kayıt ve çevrimdışı kullanım',
        bullets: [
          '**Ses ve titreşim:** Ahşap tesbih tıklama sesini, tur tamamlama zilini ve dokunsal titreşimi açıp kapatabilirsiniz.',
          '**Ekranı açık tutma ve tam ekran:** Destekleyen cihazlarda ekranın kapanmasını önlemek için güneş simgesini kullanın veya tam ekran için <kbd>F</kbd> tuşuna basın.',
          '**PNG kartı ve çevrimdışı kullanım:** 960×540 özet kartı indirmek için **PNG** düğmesine tıklayın; sayılar {{localStorage}} içinde saklanır ve ilk ziyaretten sonra internet olmadan çalışır.',
        ],
      },
    ],
  },

  salah: {
    title: 'Namaz sonrası tesbihat: 33, 33 ve 34',
    lead: 'Zikirmatik araçları, namaz sonrasında veya istiğfar çekerken sayımı düzenli tutmanıza yardımcı olur. Sahih Muslim\'deki iki rivayet namaz sonrası yaygın tesbihat sayılarını aktarır:',
    colDhikr: 'Zikir',
    colMeaning: 'Anlamı',
    colCount: 'Sayı',
    rows: [
      {
        dhikr: 'SubhanAllah (Sübhanallah)',
        arabic: 'سُبْحَانَ اللَّهِ',
        meaning: 'Allah her türlü eksiklikten münezzehtir',
        count: '33',
      },
      {
        dhikr: 'Alhamdulillah (Elhamdülillah)',
        arabic: 'الْحَمْدُ لِلَّهِ',
        meaning: 'Bütün hamd Allah\'a mahsustur',
        count: '33',
      },
      {
        dhikr: 'Allahu Akbar (Allahu Ekber)',
        arabic: 'اللَّهُ أَكْبَرُ',
        meaning: 'Allah en büyüktür',
        count: '34 (veya 33)',
      },
      {
        dhikr: 'La ilaha illallahu wahdahu la sharika lahu',
        arabic: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        meaning: '99\'u 100\'e tamamlama duası',
        count: '1 (33-33-33+1 düzeninde)',
      },
    ],
    note: '**Sahih Muslim 596** (Ka\'b bin Ucre) her farz namazdan sonra 33 kez Sübhanallah, 33 kez Elhamdülillah ve 34 kez Allahu Ekber demeyi aktarır. **Sahih Muslim 597** (Ebu Hureyre) ise her birinden 33 kez (99) okuyup "La ilaha illallah wahdahu la sharika lah..." ile 100\'e tamamlamayı bildirir.',
  },

  comparison: {
    title: 'Zikirmatik ve fiziksel tesbih karşılaştırması',
    lead: 'Dijital tesbih sayacını fiziksel tesbihle karşılaştırın; zikir dışında çok sekmeli genel sayımlar için aşağıdaki **El Sayacı** aracını deneyebilirsiniz.',
    colFeature: 'Özellik',
    colDigital: 'Dijital zikirmatik',
    colBeads: 'Fiziksel tesbih',
    rows: [
      { feature: 'Taşıma', digital: 'Telefonunuzda veya bilgisayarınızda hazır', beads: 'Fiziksel tesbih dizisi' },
      { feature: 'Hedefler', digital: '3, 7, 33, 34, 99, 100, 1000, sınırsız', beads: 'Sabit 33 veya 99 tane' },
      {
        feature: 'Geri alma',
        digital: 'Tek dokunuşla geri alma (biten turlar dahil)',
        beads: 'Taneyi parmakla geri çekme',
      },
      { feature: 'Toplamlar', digital: 'Kaydedilen turlar ve genel toplamlar', beads: 'Kayıt tutmaz' },
      {
        feature: 'Ses',
        digital: 'Sessiz, ahşap tane tıklaması veya titreşim',
        beads: 'Sessiz taneler',
      },
      { feature: 'Pil', digital: 'Telefon veya bilgisayar; çevrimdışı çalışır', beads: 'Gerekmez' },
    ],
    closing:
      'İster online zikirmatik ister dijital tesbih (veya tasbih) olarak arayın, her ikisi de aynı sakin odaklanmaya hizmet eder.',
  },

  whenToUse: {
    title: 'Zikir sayacı ne zaman kullanılır?',
    lead: 'Yanınızda fiziksel bir tesbih olmadığında online zikir sayacı dikkatinizi korumanıza yardımcı olur:',
    items: [
      {
        title: 'Her namazdan sonra:',
        body: 'Yönlendirmeli 33-33-34 sırasını veya 33-33-33+1 düzenini takip edin.',
      },
      {
        title: 'Sabah ve akşam zikirleri:',
        body: 'Kitaplığı **Sabah ve akşam** zikirlerine göre filtreleyin.',
      },
      {
        title: 'İstiğfar hedefleri:',
        body: '100 veya 1000 hedefi koyun ve tamamlanan turları kaydedin.',
      },
      {
        title: 'Ramazan geceleri:',
        body: 'Sessiz odaklanma için koyu modu, sessiz sesi ve **Ekranı açık tut** özelliğini kullanın.',
      },
      {
        title: 'Günlük hedefler:',
        body: 'Toplam sayıları izleyin ve belirli aşamalarda PNG kartı kaydedin.',
      },
    ],
    closing:
      'Zikirmatiği tarayıcı sekmesinde hazır tutmak, fiziksel tesbih taşımanın zor olduğu yolculuklarda, bekleme salonlarında veya günlük ulaşımda da pratiktir. Her dokunuş, tamamlanan tur ve özel zikir tarayıcının yerel depolamasına kaydedildiği için sekmeyi ortada kapatıp aynı cihazda kaldığınız sayıdan devam edebilirsiniz. <kbd>F</kbd> tuşuyla tam ekrana geçmek menüleri kaldırarak sakin bir odak sağlar. Bir hedefe ulaştığınızda kişisel kayıt tutmak için PNG özet kartını indirebilirsiniz.',
  },

  faqTitle: 'Zikirmatik hakkında sık sorulan sorular',
  faqs: [
    {
      question: 'Zikirmatik nedir?',
      answer:
        'Zikirmatik, her zikirde tek dokunuşla sayım yapan el tipi veya tarayıcı tabanlı bir araçtır. Geleneksel 33\'lük veya 99\'luk tesbihleri tamamlar; turları ve genel toplamları kaydeder.',
    },
    {
      question: 'Tesbih, tasbih ve tasbeeh aynı şey midir?',
      answer:
        'Evet, hepsi aynı Arapça sözcüğün farklı dillerdeki yazımlarıdır; Türkçede tesbih veya zikirmatik, İngilizcede ise tasbih ve tasbeeh olarak yazılır ve aynı anlamı taşır.',
    },
    {
      question: 'Namazdan sonra kaç kez Sübhanallah denir?',
      answer:
        'Sahih Muslim\'de aktarılan rivayetler (596 ve 597) farz namazlardan sonra 33 kez Sübhanallah demeyi bildirir. Bir rivayet 34 tekbir ile biterken, diğeri her birinden 33\'er kez okuduktan sonra ek bir dua ile 100\'e tamamlar.',
    },
    {
      question: 'Kendi zikrimi ekleyebilir miyim?',
      answer:
        'Evet, üst çubuktaki + Özel ekle düğmesine tıklayarak kendi başlığınızı, isteğe bağlı Arapça metni ve isteğe bağlı anlamı ekleyebilirsiniz. Eklenen zikir favorilere sabitlenir ve tarayıcınızda yerel olarak saklanır.',
    },
    {
      question: 'İstiğfar sayacı olarak kullanabilir miyim?',
      answer:
        'Evet, Tüm tesbihler (54) kitaplığını açıp İstiğfar kategorisini seçerek Estağfirullah ve diğer yedi istiğfar zikrine ulaşabilirsiniz. Turları ve toplamları izlemek için 100, 1000 veya Sınırsız hedefini seçin.',
    },
    {
      question: 'Tur sayısı ne anlama gelir?',
      answer:
        'Tur sayısı, aktif zikirde belirlediğiniz hedefe kaç kez ulaştığınızı gösterir. Hedefi her tamamladığınızda Tur bir artar ve halka sıfırlanır.',
    },
    {
      question: 'Bu sayaç Arapça metin ve Türkçe anlamla birlikte mi sunuluyor?',
      answer:
        'Tüm hazır zikirler bu sayfada Arapça metni, okunuşu ve Türkçe anlamıyla gösterilir; ayrıca dil seçicide tamamen sağdan sola Arapça sürümü de bulunur.',
    },
  ],

  moreToolsTitle: 'Diğer sayım araçları',
}

