// Turkish content for /tr/multi-counter.
// Main search term (verified via Google Autocomplete tr/tr): "çoklu sayaç".

export const MULTI_TR = {
  intro:
    'Bu ücretsiz online çoklu sayaç ile canlı Genel Toplam eşliğinde tek ekranda 2 ila 12 farklı toplamı yan yana takip edin. Üyelik gerekmeden tarayıcınızda birden fazla sayacı yönetin; veriler yerel olarak otomatik kaydedilir ve ilk ziyaretten sonra çevrimdışı çalışır.',
  intent:
    'Her öğe için **+ Ekle** düğmesine basın, ardından paralel sayım için karttaki **+** veya **−** tuşlarına dokunun ya da doğrudan [nasıl kullanılacağına](#how-to-use-the-multi-counter) geçin.',

  whatIs: {
    title: 'Çoklu sayaç nedir?',
    paragraphs: [
      'Çoklu sayaç, farklı kategorileri sayarken sekmeler arasında geçiş yapmamanız için birden fazla bağımsız sayım kartını tek ortak ekranda bir araya getirir. Birden çok el sayacı taşımak yerine tüm sayıları aynı anda görünür tutar.',
      'Stok kalemleri, trafikteki araç türleri, anket yanıtları veya sınıf takımları gibi birden fazla öğeyi aynı anda saymak için temiz bir çözümdür. Her kart kendi yüzde çubuğunu günceller ve birleşik toplamı otomatik olarak besler.',
    ],
  },

  howTo: {
    title: 'Çoklu sayaç nasıl kullanılır?',
    lead: 'Bu ızgara dört hazır kartla (`Öğe A` ile `Öğe D` arası) açılır, böylece saniyeler içinde saymaya başlayabilirsiniz:',
    steps: [
      '**Kart ekleyin veya kaldırın:** 12 sayaca kadar genişletmek için sağ üstteki **+ Ekle** düğmesine basın veya herhangi bir kartı kaldırmak için üzerindeki **✕** düğmesine dokunun (en az 2 kart görünür kalır).',
      '**Adlandırın ve renk seçin:** Özel bir ad yazmak için herhangi bir kartın başlığına tıklayın ve yanındaki renk seçiciyle ayırt edici bir renk belirleyin.',
      '**Her kartın adımını seçin:** Her kategorinin kendi temposunda artması için kart içindeki `+1`, `+5` veya `+10` seçeneklerinden birine dokunun.',
      '**Artırmak veya eksiltmek için dokunun:** Bir adım eklemek için renkli **+** düğmesine, eksiltmek için **−** düğmesine (negatif sayılar desteklenir) veya yalnızca o kartı sıfırlamak için **0** düğmesine basın.',
      '**Sıralayın ve toplamları izleyin:** **Genel Toplam** değerini ve her kartın yüzde çubuğunu izlerken **Sıra**, **En Yüksek** ve **A–Z** görünümleri arasında geçiş yapın.',
      '**Dışa aktarın veya sıfırlayın:** Tüm kartları ve Genel Toplamı içeren tabloyu indirmek için **CSV** düğmesine, hepsini birden sıfırlamak için **Tümünü Sıfırla** düğmesine tıklayın.',
    ],
  },

  features: {
    title: 'Izgara sayacının özellikleri',
    lead: 'Bu online çoklu sayaç aracındaki tüm kontroller ücretli sınır olmadan tarayıcınızda yerel çalışır:',
    colFeature: 'Özellik',
    colDoes: 'Ne yapar',
    rows: [
      {
        feature: '2 ila 12 kart',
        does: '4 kartla başlar; 12 karta kadar ekleyin veya 2 karta düşürün',
      },
      {
        feature: 'Canlı Genel Toplam',
        does: 'Üst bölümde tüm etkin sayaç kartlarını otomatik toplar',
      },
      {
        feature: 'Yüzde paylaşım çubuğu',
        does: 'Her kartın yuvarlanmış yüzde payını ve renkli çubuğunu gösterir',
      },
      {
        feature: 'Kart başına adım',
        does: 'Her kartta bağımsız +1, +5 veya +10 adım seçenekleri',
      },
      {
        feature: 'Özel renkler',
        does: 'Renk seçici kartın üst çizgisini, sayısını ve düğmesini ayarlar',
      },
      {
        feature: 'Sıralama',
        does: 'Oluşturma Sırası, En Yüksek değer veya A–Z alfabetik görünüm',
      },
      {
        feature: 'Ses ve titreşim',
        does: 'Tıklama sesini açıp kapatın; mobilde dokunuşta hafif titreşim',
      },
      {
        feature: 'Otomatik kayıt ve CSV',
        does: 'Düzeni localStorage içine kaydeder; yüzde ve Genel Toplamlı CSV indirir',
      },
    ],
    closing:
      'Her kart ortak ızgarada bağımsız çalıştığından, diğer kartları etkilemeden tek bir kategoriyi `0` düğmesiyle sıfırlayabilirsiniz. **Sıra**, **En Yüksek** ve **A–Z** arasında geçiş yapmak kayıtlı değerleri veya renkleri bozmadan ekranı anında yeniden düzenler. Tüm kartlar ve tercihler tarayıcının {{localStorage}} alanında otomatik saklandığı için sekmeyi yenilemek veya çevrimdışı çalışmak düzeninizi korur.',
  },

  examples: {
    title: 'İkili, üçlü veya 12 sayaç: kullanım örnekleri',
    lead: 'Aynı anda kaç kategori takip ettiğinize göre ızgarayı 2 ile 12 sayaç arasında ölçeklendirin. Her kategoriyi yan yana görmek sekme değiştirmeyi ortadan kaldırır ve canlı yüzde dağılımını anında gösterir. Genel bir ızgara yerine mekan kapasite uyarıları gerekiyorsa [kişi sayacı](tool:people-counter) aracımızı kullanın:',
    colSetup: 'Kurulum',
    colExample: 'Örnek',
    colCounters: 'Sayaç sayısı',
    rows: [
      {
        setup: 'İkili sayaç (2)',
        example: 'Evet / Hayır oylaması veya iki kapılı giriş akışı kontrolü',
        counters: '2 sayaç',
      },
      {
        setup: 'Üçlü sayaç (3)',
        example: 'Kavşaktan geçen otomobil, bisiklet ve otobüs sayımı',
        counters: '3 sayaç',
      },
      {
        setup: 'Dörtlü ızgara (4)',
        example: 'Stok sayımında dört ürün bedeni (S, M, L, XL)',
        counters: '4 sayaç',
      },
      {
        setup: 'Altı ila on iki (6–12)',
        example: 'Çok kalemli depo rafları, fuar standı ziyaretçileri veya anket şıkları',
        counters: '6–12 sayaç',
      },
    ],
    closing:
      'Etkinlik ekipleri genellikle çift şeritli giriş kontrolü için 2 sayaçla başlarken, saha araştırmacıları gözlemleri, araç sınıflarını veya anket yanıtlarını tek tablet ekranında toplamak için 6 veya 10 karta çıkar. Her karta ayrı renk ve adım atamak hızlı yan yana sayımda hata payını azaltır. `+1`, `+2`, `+3` puan düğmeleri ve turlarla özel bir spor panosu isterseniz [skor sayacı](tool:score-counter) aracımıza geçin.',
  },

  vsSeparate: {
    title: 'Tek çoklu ızgara ve ayrı sayaç sekmeleri farkı',
    lead: 'Çoklu sayaç ızgarası sekmeler arası tıklamadan tüm kategorileri aynı anda görünür tutarken, tek kartlı araçlar tüm ekranı geçmiş kaydı ve hedeflere sahip tek büyük bir dokunma alanına ayırır.',
    colFeature: 'Özellik',
    colGrid: 'Çoklu kart ızgarası',
    colTabs: 'Ayrı sayaç sekmeleri',
    rows: [
      {
        feature: 'Görünürlük',
        grid: 'Aynı anda ekranda 2 ila 12 toplam',
        tabs: 'Sekme başına bir büyük dokunma alanı',
      },
      {
        feature: 'Birleşik toplam',
        grid: 'Canlı Genel Toplam ve % pay çubukları',
        tabs: 'Sekme başına ayrı toplamlar',
      },
      {
        feature: 'Adım seçenekleri',
        grid: 'Kart başına +1, +5, +10',
        tabs: '+1, +5, +10, +100 veya özel değer',
      },
      {
        feature: 'Dışa aktarma',
        grid: 'Tüm kartlar için tek tıkla CSV',
        tabs: '500 kayıtlık geçmiş, grafikler ve CSV/Excel/PDF/JSON',
      },
    ],
    closing:
      'Hedefler, geri alma ve ayrıntılı geçmişle yalnızca tek bir büyük dokunma alanına ihtiyacınız varsa aşağıdaki listeden **Çetele Sayacı** aracını açın.',
  },

  faqTitle: 'Sıkça sorulan sorular',
  faqs: [
    {
      question: 'Çoklu sayaç nedir?',
      answer:
        'Aynı ekranda 2 ila 12 bağımsız sayım kartını eş zamanlı gösteren bir tarayıcı ızgarasıdır. Tüm kartları canlı bir Genel Toplam içinde toplar ve her kategorinin yüzde payını otomatik hesaplar.',
    },
    {
      question: 'Her sayaca ayrı renk verebilir miyim?',
      answer:
        'Evet, istediğiniz özel rengi seçmek için herhangi bir kartın sağ üst köşesindeki renk karesine tıklayın. Seçtiğiniz renk kartın üst kenarını, rakamını, ilerleme çubuğunu ve artırma düğmesini günceller ve tarayıcıda saklanır.',
    },
    {
      question: 'Toplamın yüzdesi neyi gösterir?',
      answer:
        'Her kart, kendi değerini canlı Genel Toplama bölerek yuvarlanmış yüzde payını görsel bir çubukla birlikte gösterir. Genel Toplam sıfır olduğunda tüm paylar %0 olarak görünür.',
    },
    {
      question: 'Sayaçlarımı sıralayabilir miyim?',
      answer:
        'Evet, kartları oluşturma Sırası, En Yüksek değer veya alfabetik A–Z düzeninde görmek için üstteki seçiciyi kullanın. Sıralamayı değiştirmek değerleri asla sıfırlamaz ve tercihinizi hatırlar.',
    },
    {
      question: 'Tüm sayaçları bir elektronik tabloya aktarabilir miyim?',
      answer:
        'Evet, her sayacın adını, değerini, adımını, yüzde payını ve Genel Toplam satırını içeren bir .csv dosyası indirmek için özet çubuğundaki CSV düğmesine tıklayın. Dosya Excel veya Google E-Tablolar ile doğrudan açılır.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

