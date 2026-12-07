// Turkish content for /tr/auto-counter.
// Main search term (verified via Google Autocomplete tr/tr): "otomatik sayaç".

export const AUTO_TR = {
  intro:
    'Bu ücretsiz online otomatik sayaç ile tarayıcınızda hiçbir tuşa basmadan sabit hızda yukarı veya aşağı sayın. Üyelik gerektirmez, geçerli sayıyı ve ayarlarınızı cihazınıza kaydeder ve ilk ziyaretten sonra çevrimdışı çalışır.',
  intent:
    'Hızı ayarlayın ve kendi kendine sayması için **Otomatik Sayımı Başlat** düğmesine ya da <kbd>Boşluk</kbd> tuşuna basın, veya doğrudan [nasıl kullanılacağına](#how-to-use-the-auto-counter) geçin.',

  whatIs: {
    title: 'Otomatik sayaç nedir?',
    paragraphs: [
      'Otomatik sayaç, elle dokunmayı beklemek yerine sabit bir aralıkta sayıyı kendi başına artıran veya azaltan bir web aracıdır. Aralığı, başlangıç değerini ve adımı belirledikten sonra sayım fare veya klavye kullanmadan akıcı biçimde ilerler.',
      'Düzenli bir tempo gerektiğinde otomatik mod kullanmak zahmetten kurtarır. İlerlemeniz, hızınız, yönünüz ve hedefiniz tarayıcının `localStorage` alanına kaydedildiği için sayfayı yenileseniz bile ayarlarınız hazır kalır.',
    ],
  },

  howTo: {
    title: 'Otomatik sayaç nasıl kullanılır?',
    lead: 'Tüm kontroller ana ekranın hemen altında yer alır, böylece saniyeler içinde başlayabilirsiniz:',
    steps: [
      '**Başlangıç değerini belirleyin:** **Başlangıç** alanına herhangi bir tam sayı yazın (sıfır ve negatif sayılar desteklenir).',
      '**Adımı seçin:** **Adım** alanına `1` veya daha büyük bir pozitif tam sayı girin.',
      '**Hız Aralığını seçin:** `0.1` ile `60` saniye arasında bir değer girin veya hızlı seçeneklerden birine dokunun (`0.1s`, `0.5s`, `1s`, `2s` veya `5s`).',
      '**Yönü belirleyin:** **Yukarı Say** veya **Aşağı Say** seçeneğini işaretleyin.',
      '**Hedef Sınırını ayarlayın:** Hedefe ulaşınca durmak ve ilerleme çubuğu ile tahmini süreyi görmek için **Hedef Sınırı** kutusunu işaretli bırakın ya da döngü halinde yeniden başlatmak için **Döngü Tekrarı** seçeneğini açın.',
      '**Başlatın veya sıfırlayın:** Başlatmak ya da duraklatmak için **Otomatik Sayımı Başlat** düğmesine (veya <kbd>Boşluk</kbd> tuşuna), başlangıç değerine dönmek için **Sıfırla** düğmesine (veya <kbd>R</kbd> tuşuna) basın.',
    ],
    shortcutsTitle: 'Klavye kısayolları',
    colKey: 'Tuş',
    colAction: 'İşlem',
    shortcuts: [
      { keys: 'Boşluk', action: 'Sayımı başlatır veya duraklatır' },
      { keys: 'R', action: 'Durdurur ve Başlangıç değerine döner' },
    ],
    shortcutsNote: 'Bir giriş alanına yazı yazarken kısayollar otomatik olarak duraklatılır.',
  },

  settings: {
    title: 'Hız, adım ve hedef ayarları',
    lead: 'Esnek kontroller, kullanışlı bir otomatik sayaç aracını sıradan bir zamanlayıcıdan ayırır:',
    colSetting: 'Ayar',
    colOptions: 'Seçenekler',
    colExample: 'Örnek',
    rows: [
      {
        setting: 'Hız Aralığı',
        options: '0.1sn – 60sn (0.1s, 0.5s, 1s, 2s, 5s hızlı tuşları)',
        example: '0.5s saniyede iki kez ilerler',
      },
      {
        setting: 'Yön',
        options: 'Yukarı Say veya Aşağı Say',
        example: 'Süreli alıştırmalar için Aşağı Say',
      },
      {
        setting: 'Başlangıç',
        options: 'Herhangi bir tam sayı (negatif dahil)',
        example: '60 veya 0 ile başlayın',
      },
      {
        setting: 'Adım',
        options: '1 ve üzeri herhangi bir tam sayı',
        example: 'Adım 5 ile 5, 10, 15 ilerler',
      },
      {
        setting: 'Hedef Sınırı',
        options: 'Açık (varsayılan 50) veya kapalı (sınırsız)',
        example: '100 değerinde uyarıyla otomatik durma',
      },
      {
        setting: 'Döngü Tekrarı',
        options: 'Başlangıç değerinden yeniler ve döngüleri sayar',
        example: '0 ile 20 arasında kesintisiz tekrar',
      },
      {
        setting: 'Tık Sesi',
        options: 'Her adımda isteğe bağlı sesli tık (başlangıçta kapalı)',
        example: 'Temponuzu kulaktan takip etmek için açın',
      },
    ],
    closing:
      'Sayım ilerlerken alt çubuk başlangıç değerinizi, tamamlanma yüzdesini ve tahmini kalan süreyi gösterir. **Hedef Sınırı** işaretini kaldırırsanız sayaç sınırsız devam eder (hedef tekrar açılana kadar **Döngü Tekrarı** devre dışı kalır) ve tüm değişiklikler tarayıcınızda saklanır.',
  },

  upDown: {
    title: 'Otomatik olarak yukarı veya aşağı sayma',
    body: 'Otomatik sayım hem artan toplamlar hem de geri sayımlar için uygundur. Örneğin 20 saniyede 100 sayısına ulaşmak için **Başlangıç** `0`, **Adım** `5`, **Hedef Sınırı** `100` ve **Hız Aralığı** `1s` olarak ayarlayın. Basit bir geri sayım için **Aşağı Say**, **Başlangıç** `60`, **Hedef Sınırı** `0`, **Adım** `1` ve **Hız Aralığı** `1s` seçin; saat, dakika ve saniyeli bir saat isterseniz [geri sayım sayacı](tool:countdown-timer) aracımızı açabilirsiniz.',
  },

  uses: {
    title: 'Otomatik sayaç ne için kullanılır?',
    lead: 'Otomatik sayaç gibi araçlar, sabit bir ritmin elle dokunmaktan daha iyi çalıştığı her durumda idealdir:',
    items: [
      '**Tempo alıştırmaları:** Nefes egzersizleri, spor aralıkları veya sınıf etkinlikleri için düzenli bir ritim belirleyin.',
      '**Video ve canlı yayın katmanları:** Girişler veya canlı sayımlar için büyük sayıyı kayıt programınızda kırpıp kullanın.',
      '**Döngülü çalışma:** Müzik, esneme veya konuşma pratiği için **Döngü Tekrarı** ile 0 ile 30 arası tekrarlı bloklar çalıştırın.',
      '**Sunumlar ve dersler:** Paylaşılan ekranda beşer beşer, onar onar saymayı veya negatif sayıları gösterin.',
      '**Görsel testler:** `0.1s` hızında ekran yenilemesini veya rakam genişliğini kontrol edin.',
    ],
    closing:
      'Öğretmenler ve konuşmacılar grup etkinliklerinde veya süreli dönüşümlerde tüm salonun ilerlemeyi net görmesi için bunu yansıtır. Antrenörler ve müzisyenler ritmi korumak için **Tık Sesi** özelliğini `0.5s` veya `1s` aralıklarla birleştirir; **Döngü Tekrarı** her turu otomatik kaydeder.',
  },

  vsManual: {
    title: 'Otomatik sayım ve manuel sayım farkı',
    lead: 'Saatle belirlenen sabit bir tempo gerektiğinde bu sayfayı kullanın; her artışın bilinçli bir dokunuşla yapılmasını istiyorsanız [manuel sayı sayacı](tool:home) aracımıza geçin:',
    colFeature: 'Özellik',
    colAuto: 'Otomatik sayaç',
    colManual: 'Manuel sayaç',
    rows: [
      {
        feature: 'Tetikleyici',
        auto: 'Sabit zamanlayıcı (0.1sn – 60sn)',
        manual: 'Düğme tıklaması veya tuş basımı',
      },
      {
        feature: 'Eller serbest',
        auto: 'Duraklatılana veya hedefe kadar kendi ilerler',
        manual: 'Her sayı için ayrı işlem gerekir',
      },
      {
        feature: 'Tekrarlama',
        auto: 'Tur sayacına sahip yerleşik Döngü Tekrarı',
        manual: 'Her turda elle sıfırlama',
      },
      {
        feature: 'Hedef uyarısı',
        auto: 'Çubuk, tahmini süre, parlama, ses ve titreşim',
        manual: 'Çubuk, parlama, konfeti ve ses',
      },
      {
        feature: 'En uygun alan',
        auto: 'Ritim, ekranlar ve süreli egzersizler',
        manual: 'Envanter, giriş ve canlı sayımlar',
      },
    ],
    closing:
      'Zamanla yarışarak elle ne kadar hızlı tıklayabildiğinizi ölçmek istiyorsanız aşağıdaki listeden **CPS Testi** aracını deneyin.',
  },

  faqTitle: 'Sıkça sorulan sorular',
  faqs: [
    {
      question: 'Otomatik sayaç en fazla ne kadar hızlı sayabilir?',
      answer:
        'En hızlı Hız Aralığı 0.1 saniyedir; bu da sayıyı saniyede 10 kez günceller (yavaş tempolar için 60 saniyeye kadar çıkar). Adım değerini artırmak, her tıktaki artış miktarını katlar.',
    },
    {
      question: 'Belirli bir sayıya ulaşınca kendiliğinden durabilir mi?',
      answer:
        'Evet, Hedef Sınırı kutusunu işaretli tutun ve hedef sayınızı yazın. Sayaç tam o sayıda durur, yeşil renkte parlar, sesli uyarı verir ve Hedefe Ulaşıldı bilgisini gösterir.',
    },
    {
      question: 'Döngü Tekrarı seçeneği ne işe yarar?',
      answer:
        'Hedef Sınırı ve Döngü Tekrarı aynı anda açıkken hedefe ulaşıldığında uyarı sesi çalar, sayı Başlangıç değerine döner, Tamamlanan Döngü rozeti bir artar ve sayım kesintisiz devam eder.',
    },
    {
      question: 'Beşer beşer veya onar onar sayması için ayarlayabilir miyim?',
      answer:
        'Evet, Adım alanına 5, 10 veya herhangi bir pozitif tam sayı yazın. Her tık, seçtiğiniz yöne göre bu değeri ekler veya çıkarır.',
    },
    {
      question: 'Her tıktaki sesi kapatabilir miyim?',
      answer:
        'Evet, Tık Sesi sessiz çalışmanız için varsayılan olarak kapalı gelir. İstediğiniz zaman açıp kapatabilirsiniz; tercihiniz tarayıcıda otomatik olarak saklanır.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

