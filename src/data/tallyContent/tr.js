// Turkish article for /tr/tally-counter. Mirrors the English TallyContent structure.
export const TALLY_TR = {
  intro:
    'Bu ücretsiz online el sayacı ile sayım alanının herhangi bir yerine dokunarak her öğeyi doğrudan tarayıcınızda kaydedin. Üyelik gerekmez, toplamlar cihazınızda otomatik saklanır ve dijital sayaç ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir eklemek için herhangi bir yere dokunun veya <kbd>Boşluk</kbd> tuşuna basın, bir azaltmak için <kbd>↓</kbd> tuşunu kullanın ya da [nasıl kullanılır](#how-to-use-the-tally-counter) bölümüne geçin.',

  whatIs: {
    title: 'El sayacı nedir?',
    lead: 'El sayacı (manuel sayaç), her bastığınızda veya ekrana dokunduğunuzda görünür toplamı bir artıran pratik bir araçtır. Mekanik el sayaçları yıllardır kalabalık ve stok sayımında kullanılırken, telefon ve tarayıcı sürümleri geri alma, özel adım ve kayıtlı geçmiş ekler.',
    colType: 'Tür',
    colHow: 'Nasıl çalışır',
    colBest: 'En iyi kullanım',
    rows: [
      {
        type: 'Mekanik el sayacı',
        how: 'Başparmak kolu numaralı çarkları çevirir; yan düğme sıfırlar',
        bestFor: 'Pilsiz açık hava sayımları',
      },
      {
        type: 'Dijital el sayacı',
        how: 'Pilli LCD ekran, basma düğmesi ve sıfırlama anahtarı',
        bestFor: 'Sessiz iç mekan sayımı',
      },
      {
        type: 'Parmak sayacı',
        how: 'Başparmakla basmak için tek parmağa takılan küçük halka',
        bestFor: 'Yürüyüş, zikir veya örgü sıraları',
      },
      {
        type: 'Online el sayacı',
        how: 'Sekmeler, geri alma, adım seçimi ve dışa aktarmalı tarayıcı alanı',
        bestFor: 'Kayıtlı geçmiş isteyen telefon ve bilgisayarlar',
      },
    ],
  },

  howTo: {
    title: 'El sayacı nasıl kullanılır?',
    lead: 'Tüm ana kontroller yukarıdaki kartta yer alır; saymaya hemen başlayabilirsiniz:',
    steps: [
      '**Eklemek için dokunun:** Kesikli alanın içine tıklayın/dokunun, **+** düğmesine basın veya <kbd>Boşluk</kbd>, <kbd>↑</kbd>, <kbd>→</kbd>, <kbd>+</kbd> ya da <kbd>=</kbd> tuşlarına basın.',
      '**Azaltın:** Bir adım düşmek için **−** düğmesine tıklayın veya <kbd>↓</kbd>, <kbd>←</kbd>, <kbd>-</kbd> ya da <kbd>_</kbd> tuşuna basın.',
      '**Adım seçin:** **Adım** çubuğundan `+1`, `+5`, `+10`, `+100` veya **+ Özel** (herhangi bir pozitif tam sayı) seçin.',
      '**Yeni sayaç ekleyin:** Üst sekme şeridinden **+ Yeni Sayaç** düğmesine tıklayın (veya **Sayaçlar** çekmecesini açın) ve listeler arasında geçiş yapın.',
      '**Hedef belirleyin:** **Hedef** etiketine tıklayıp `33`, `99`, `100`, `1000` ya da özel hedef seçin; alt/üst sınır, **Mevcut** ve **Başlangıç Değeri** için **Ayarlar** menüsünü açın.',
      '**Geri alın veya sıfırlayın:** En fazla 50 adımı geri almak için <kbd>U</kbd> veya <kbd>Ctrl+Z</kbd>, yinelemek için <kbd>Ctrl+Y</kbd>, başlangıç değerine dönmek için **Sıfırla** (<kbd>R</kbd>) kullanın.',
    ],
  },

  shortcuts: {
    heading: 'Klavye kısayolları',
    colKey: 'Tuş',
    colAction: 'İşlev',
    rows: [
      { keys: 'Boşluk, ↑, →, +, =', action: 'Bir adım ekle' },
      { keys: '↓, ←, -, _', action: 'Bir adım çıkar' },
      { keys: 'U veya Ctrl+Z (Cmd+Z)', action: 'Son dokunuşu geri al (50 adım)' },
      { keys: 'Ctrl+Y veya Ctrl+Shift+Z', action: 'Geri alınan adımı ileri al (50 adım)' },
      { keys: 'R', action: 'Başlangıç Değerine sıfırla' },
      { keys: 'F', action: 'Tam ekranı aç/kapat (Esc çıkar)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Site araçlarında ara' },
    ],
    note: 'Metin kutularına yazarken veya pencereler açıkken klavye kısayolları otomatik duraklar.',
  },

  features: {
    title: 'Dijital el sayacı özellikleri',
    lead: 'Bu dijital el sayacı hızlı dokunma alanını sekmeler, kayıt geçmişi ve dışa aktarma araçlarıyla birleştirir.',
    tapZone: {
      title: 'Her yere dokunulabilen geniş alan',
      body: 'Orta panel "Saymak için herhangi bir yere dokunun" etiketli geniş bir kesikli yüzey olarak çalışır; böylece kalabalığa veya rafa bakarken küçük bir düğmeye nişan almanız gerekmez. Telefonlarda başparmak boyutunda **−**, **+** ve **Sıfırla** düğmeleri hemen altta yer alır.',
    },
    multiTabs: {
      title: 'Aynı anda birden fazla sayaç',
      body: 'Üst sekme çubuğu her sayacı renkli noktası, adı ve toplamıyla gösterir. **+ Yeni Sayaç** düğmesine tıklayın veya beş hazır şablondan (Su, Tesbih, Spor, Stok, Okuma) birini yükleyin. El sayacı verileri ana sayfadan ayrı bir alanda saklanır; 2 ile 12 sayacı aynı ekranda yan yana görmek için [çoklu sayaç](tool:multi-counter) sayfasını açabilirsiniz.',
    },
    stepsTargets: {
      title: 'Adımlar, hedefler ve sabitlenen notlar',
      body: 'Kolili ürünleri sayarken adımı **+5** veya **+10** yapmak dokunuş sayısını azaltır. Örneğin 10 şişelik kasaları `100` **Hedef** ile saydığınızda ilerleme çubuğu görünür ve 100’e ulaşınca yeşil parlama, konfeti ve zil sesi devreye girer. Sayının üstündeki **Sabitle** düğmesine tıklayıp `Reyon 4` gibi zaman damgalı notlar ekleyebilirsiniz.',
    },
    soundVoice: {
      title: 'Ses, sesli sayım ve tam ekran',
      bullets: [
        '**Ses ve sesli okuma:** **Ayarlar** içinden dört Web Audio ses paketini (Yumuşak, Mekanik, Ahşap, Dijital), sesli sayı okumayı veya mobil titreşimi açıp kapatın.',
        '**Sesli komutlar:** Web Speech API destekleyen tarayıcılarda **Sesli Sayım** düğmesine dokunup `artı`, `sonraki`, `eksi` veya `sıfırla` deyin.',
        '**Tam ekran ve temalar:** Alanı genişletmek için <kbd>F</kbd> tuşuna basın, açık/koyu tema veya 10 renk temasından birini seçin, rakam boyutunu (`K`–`ÇB` veya `Oto`) ayarlayın ya da **Ekranı Açık Tut** seçeneğini açın.',
      ],
    },
    historyShare: {
      title: 'Geri alma, geçmiş, paylaşım ve gömme',
      bullets: [
        '**Geçmiş ve grafikler:** **Geçmiş** içinde en fazla 500 kaydı en yüksek değer, net değişim, dakikalık hız, 24 saatlik ısı haritası ve 7 günlük / 4 haftalık grafiklerle inceleyin.',
        '**Dışa aktarma ve yedek:** Geçmişten **CSV**, **Excel (.xls)** veya yazdırılabilir **PDF** indirin; **Sayaçlar** içinden 100 sayaca kadar **JSON** yedeği alıp geri yükleyin.',
        '**Paylaş ve göm:** **Paylaş** ile düzenlenebilir ya da salt okunur bağlantı veya **PNG** kartı kopyalayın; **Göm** ile sitenize iframe kodu ekleyin.',
      ],
    },
  },

  marks: {
    title: 'Kağıda çetele tutmak vs dijital el sayacı',
    paragraphs: [
      'Geleneksel çetele tutma beşli gruplar halinde çizgi atmaya dayanır: dört dikey çizgi çekilip beşinci çapraz çizgiyle bağlanır. Beşli gruplar kısa kağıt listelerini okumayı kolaylaştırsa da yüzün üzerinde elle çetele tutmak karalama ve sayım hatası riski taşır.',
      'El sayacı uygulamaları oturum büyüdüğünde veya hızlandığında çok daha seri sonuç verir. Her dokunuş toplamı anında günceller, hatalı basışları eksiltmeye izin verir ve yenilemeler arasında tarayıcının {{localStorage}} alanında yerel olarak saklanır (site verilerini silmek veya gizli pencereyi kapatmak yerel kaydı temizler).',
      'Kağıt listeler ekran olmadan 10 veya 20 öğelik kısa kontroller için hala iş görür. Ancak akış hızlandığında veya birden fazla kategoriye ayrıldığında online el sayacı sıkışık satırları ve hataları ortadan kaldırır: her dokunuşu zaman damgasıyla **Geçmiş** içine işler, canlı tempoyu hesaplar ve temiz **CSV**, **Excel** veya **PDF** özetleri verir.',
    ],
  },

  compare: {
    title: 'Online el sayacı vs fiziksel mekanik sayaç',
    lead: 'Bir sonraki sayımınızdan önce tarayıcı dokunma alanını fiziksel bir el sayacıyla karşılaştırın.',
    colFeature: 'Özellik',
    colOnline: 'Online el sayacı',
    colHandheld: 'Fiziksel el sayacı',
    rows: [
      { feature: 'Maliyet', online: 'Her tarayıcıda ücretsiz', handheld: 'Adet başına yaklaşık $5–$25' },
      { feature: 'Geri alma', online: '50 adımlık Geri Al ve İleri Al', handheld: 'Yok' },
      { feature: 'Azaltma', online: '− düğmesi ve ↓ tuşu; eksi değer destekli', handheld: 'Çoğu modelde yalnızca artırma' },
      { feature: 'Birden çok liste', online: 'Hızlı sekmeler ve çoklu sayaç çekmecesi', handheld: 'Her kategori için ayrı cihaz' },
      { feature: 'Geçmiş', online: '500 kayıt, grafikler, CSV/Excel/PDF/JSON', handheld: 'Yok (sıfırlama her şeyi siler)' },
      { feature: 'Ses', online: 'Sessiz mod artı 4 sentezlenmiş tıklama sesi', handheld: 'Sabit mekanik klik' },
      { feature: 'Pil', online: 'Telefon veya bilgisayarı kullanır; çevrimdışı (PWA)', handheld: 'Mekanikte pil yok; LCD düğme pil kullanır' },
    ],
  },

  useCases: {
    title: 'Bu el sayacı ile neler sayabilirsiniz?',
    lead: 'Kalabalık etkinlik girişlerinden günlük hobilere kadar her öğenin tek dokunuş olduğu sayımlarda dijital el sayacı hatasız takip sunar. Kişi kapasitesi veya zikir için aşağıdaki özel sayfaları seçebilir ya da genel sayım için burada kalabilirsiniz.',
    colUse: 'Kullanım',
    colExample: 'Örnek',
    colTool: 'Bu sitedeki en iyi araç',
    rows: [
      { use: 'Etkinlik ve girişler', example: 'Kapasiteye göre giriş-çıkış kaydı', tool: 'Kişi Sayacı', toolId: 'people-counter' },
      { use: 'Dua ve zikir', example: '33, 99 veya 100 tekrarlı turlar', tool: 'Zikirmatik', toolId: 'tasbih-counter' },
      { use: 'Antrenmanlar', example: 'Şınav, tur veya set takibi', tool: 'Bu sayfa (veya Tekrar Sayacı)', highlight: true },
      { use: 'Stok sayımı', example: 'Raf ürünlerini +5 veya +10 artırma', tool: 'Bu sayfa', highlight: true },
      { use: 'Kuş gözlemi', example: 'Her tür için ayrı hızlı sekme', tool: 'Bu sayfa', highlight: true },
      { use: 'Anketler', example: 'Trafik veya anket yanıt kaydı', tool: 'Bu sayfa', highlight: true },
      { use: 'Örgü sıraları', example: 'İlmek veya desen sırası takibi', tool: 'Bu sayfa', highlight: true },
    ],
    closing:
      'Anket veya kuş gözlemi gibi çok kategorili işlerde özel renkli ayrı sekmeler açarak toplamları karıştırmadan geçiş yapın. Depo sayımlarında adımı `+5` veya `+10` yapıp **Sabitle** ile reyon notu ekleyin; spor veya örgüde her tur bitiminde parlama ve sesli uyarı için **Hedef** belirleyin.',
  },

  faqTitle: 'Sık sorulan sorular',
  faqs: [
    {
      question: 'El sayacı nedir?',
      answer:
        'Her dokunuş veya tuş basışında toplamı artıran pratik bir cihaz veya tarayıcı uygulamasıdır. Etkinlik katılımcılarını, stokları veya tekrarları akılda tutmadan saymak için kullanılır.',
    },
    {
      question: 'Çetele işaretleri nedir?',
      answer:
        'Beşli gruplar halinde elle çizilen çizgilerdir; dört dikey çizgi beşinci çapraz çizgiyle birleştirilir. Her beş çizgiyi gruplamak kağıt üzerindeki toplamı hızlıca okumayı kolaylaştırır.',
    },
    {
      question: 'El sayacı nasıl kullanılır?',
      answer:
        'Bir eklemek için yukarıdaki kesikli kutuya dokunun veya Boşluk tuşuna basın, azaltmak için − veya ↓ kullanın. Alt çubuktan adım seçebilir, Hedef ile amaç koyabilir ve + Yeni Sayaç ile yeni sekmeler ekleyebilirsiniz.',
    },
    {
      question: 'Bu sayaç hangi özellikleri sunar?',
      answer:
        'Her dokunuşu anında kaydeder, tarayıcı depolamasında 500 kayda kadar geçmiş tutar; geri alma, hedef uyarıları, grafikler, CSV/Excel/PDF dışa aktarma ve paylaşım bağlantıları sunar.',
    },
    {
      question: 'Aynı anda birden fazla sayım tutabilir miyim?',
      answer:
        'Evet, üst sekme şeridindeki + Yeni Sayaç düğmesine tıklayarak kendi rengiyle ayrı sayaçlar açıp tek dokunuşla geçiş yapabilirsiniz. Tüm listeleri aynı anda ekranda görmek isterseniz aşağıdaki Çoklu Sayaç aracına geçebilirsiniz.',
    },
    {
      question: 'Yanlış bir dokunuşu geri alabilir miyim?',
      answer:
        'Evet, Geri Al düğmesine tıklayarak veya U / Ctrl+Z tuşlarıyla 50 işleme kadar geri alabilir, Ctrl+Y ile ileri alabilirsiniz. Ayrıca istediğiniz an − düğmesiyle elle eksiltebilirsiniz.',
    },
    {
      question: 'Bu sayacı telefonumda kullanabilir miyim?',
      answer:
        'Evet, mobil ekranlarda geniş dokunma alanı ve altında başparmak dostu −, + ve Sıfırla düğmeleri görünür. Sayımlar tarayıcıda otomatik saklanır, titreşim destekler ve ilk ziyaretten sonra çevrimdışı çalışır.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

