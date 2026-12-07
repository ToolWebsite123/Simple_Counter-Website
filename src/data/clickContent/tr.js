// Turkish article for /tr/click-counter. Mirrors the English ClickContent structure.
export const CLICK_TR = {
  intro:
    'Bu ücretsiz online tıklama sayacı ile her fare tıklamasını, dokunmatik yüzey basışını veya ekran dokunuşunu doğrudan tarayıcınızda takip edin. Üyelik gerektirmez, mevcut toplamınızı ve son oturumlarınızı cihazınızda saklar ve ilk ziyaretin ardından çevrimdışı da çalışır.',
  intent:
    'Tek tek saymak için kutunun herhangi bir yerine tıklayın veya <kbd>Boşluk</kbd> tuşuna basın, bir azaltmak için **− 1** düğmesini kullanın ya da [nasıl kullanılır](#how-to-use-the-click-counter) bölümüne geçin.',

  whatIs: {
    title: 'Tıklama sayacı nedir?',
    paragraphs: [
      'Tıklama sayacı, farenize her tıkladığınızda, dokunmatik ekrana her dokunduğunuzda veya bir tuşa her bastığınızda ekrandaki toplamı bir artıran hafif bir tarayıcı aracıdır. Aklınızda tutmaya çalışmak yerine her basışta görsel dalga efektiyle büyük sayıyı anında günceller.',
      'Geleneksel mekanik el sayaçları fiziksel bir cihaz satın almayı gerektirir ve yalnızca tek bir sayı gösterir. Tarayıcı aracı ise her telefon, tablet veya bilgisayarda açılır, yanlış basışları **− 1** ile düzeltir, geçmiş oturumları yerel olarak saklar ve verileri CSV olarak dışa aktarır.',
    ],
  },

  howTo: {
    title: 'Tıklama sayacı nasıl kullanılır?',
    lead: 'Online tıklama saymak için gereken her şey yukarıdaki kartın içinde, hemen başlamaya hazır:',
    steps: [
      '**Tıklayın veya Boşluk tuşuna basın:** Bir tıklama eklemek için büyük kesikli alanın herhangi bir yerine tıklayın ya da klavyeden <kbd>Boşluk</kbd> veya <kbd>↑</kbd> tuşuna basın.',
      '**− 1 ile geri alın:** Yanlışlıkla yapılan bir basışı silmek için tıklama alanının altındaki **− 1** düğmesine tıklayın (toplam sıfırda durur, eksiye inmez).',
      '**Canlı verileri izleyin:** Siz sayarken üstteki **Anlık CPS**, **En Yüksek CPS**, **Ortalama CPS** kartlarının ve gerçek zamanlı **Hız Grafiği** çizgisinin otomatik güncellenmesini izleyin.',
      '**Sesi açın veya kapatın:** Mekanik tıklama sesini açıp **Sessiz** moda geçirmek için **Tıklama Sesi** düğmesine tıklayın (tercihiniz otomatik kaydedilir).',
      '**Sıfırlayın, kaydedin ve dışa aktarın:** Biten oturumu kayıtlı listeye (en fazla 30 oturum) arşivleyip sayacı sıfırlamak için **Sıfırla ve Kaydet (R)** düğmesine, mevcut ve kayıtlı oturumları indirmek için **CSV İndir** düğmesine tıklayın.',
    ],
  },

  shortcuts: {
    heading: 'Klavye kısayolları',
    lead: 'Klavyeyi kullanmak bu sayfayı fareye dokunmadan çalışan pratik bir tuş sayacına dönüştürür:',
    colKey: 'Tuş',
    colAction: 'İşlev',
    rows: [
      { keys: 'Boşluk', action: 'Toplama +1 tıklama ekle' },
      { keys: '↑ (Yukarı Ok)', action: 'Toplama +1 tıklama ekle' },
      { keys: 'R', action: 'Mevcut oturumu sıfırla ve kaydet' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Site genelinde araç ara' },
    ],
    note: 'İmleç bir metin giriş kutusu içindeyken klavye kısayolları otomatik olarak duraklar.',
  },

  features: {
    title: 'Tıklama sayacı özellikleri',
    lead: 'Bu araç hızlı ve dikkat dağıtmayan girişe odaklanır; böylece her tıklama eksiksiz kaydedilir:',
    bigArea: {
      title: 'Geniş tıklama ve dokunma alanı',
      body: 'Ana bölüm fare, dokunmatik yüzey ve dokunmatik ekranlar için tasarlanmış geniş bir kesikli alandır. Telefon ve tabletlerde hızlı dokunmalarda çift dokunma yakınlaştırmasını engelleyen `touch-manipulation` desteğiyle akıcı bir dokunma sayacı gibi çalışır; her dokunuşta dalga efekti ve kısa titreşim verir.',
    },
    liveStats: {
      title: 'Canlı tıklama istatistikleri',
      body: 'Tıklama kutusunun üstünde dört canlı kart bulunur: **Anlık CPS** (son 1 saniyedeki tıklama), **En Yüksek CPS** (en hızlı 1 saniyelik seri), **Ortalama CPS** (toplam tıklama bölü oturum süresi) ve saniyede dört kez yenilenen canlı **Hız Grafiği**. Bu göstergeler sayımınızı bölmeden temponuzu görmenizi sağlar.',
    },
    sound: {
      title: 'Tıklama sesi',
      body: 'Her tıklama, tarayıcının Web Audio API özelliğiyle cihazda anında üretilen net bir mekanik ses çalar; ses dosyası indirmez ve çevrimdışı çalışır. İstediğiniz zaman **Tıklama Sesi** düğmesine tıklayarak **Sessiz** moda geçebilirsiniz.',
    },
    saveExport: {
      title: 'Sıfırla ve Kaydet ile CSV dışa aktarma',
      bullets: [
        '**Otomatik yerel kayıt:** Aktif toplamınız, en yüksek CPS değeriniz, ses tercihiniz ve en fazla 30 kayıtlı oturum tarayıcının {{localStorage}} alanına otomatik kaydedilir; sayfayı yenilemek ilerlemenizi silmez (site verilerini temizlemek veya gizli pencereyi kapatmak yerel kaydı siler).',
        '**Tek tıkla oturum arşivi:** **Sıfırla ve Kaydet (R)** düğmesine basmak sıfırdan büyük sayımları En Yüksek CPS, Ortalama CPS ve saat bilgisiyle **Kayıtlı Oturumlar** altına ekler; dilediğinizde **Geçmişi Temizle** diyebilirsiniz.',
        '**CSV indirme:** **CSV İndir** düğmesine tıkladığınızda Excel veya Google E-Tablolar ile sorunsuz açılan UTF-8 `.csv` dosyası (`Session`, `Total Clicks`, `Peak CPS`, `Avg CPS`, `Timestamp`) indirilir.',
      ],
    },
  },

  vsCps: {
    title: 'Tıklama sayacı ile CPS hız testi karşılaştırması',
    lead: 'Tıklama sayacı araçları kısa bir geri sayımla yarışmak yerine istediğiniz süre boyunca kesin bir toplam tutmaya odaklanır. Kutu üstünde bilgi amaçlı canlı CPS değerleri görünse de bu sayfada geri sayım veya hız derecelendirmesi yoktur; süreli bir yarış için [süreli CPS testi](tool:cps-test) sayfamızı açabilirsiniz.',
    colQuestion: 'Kriter',
    colTool: 'Bu araç',
    colCps: 'CPS testi',
    rows: [
      {
        question: 'Amaç',
        tool: 'Süresiz ve kesin bir toplam tutmak',
        cps: 'Sabit sürede tıklama hızını ölçmek',
      },
      {
        question: 'Zamanlayıcı',
        tool: 'Yok (Sıfırla ve Kaydet basılana kadar sürer)',
        cps: 'Sabit geri sayım modları (1 sn, 5 sn, 10 sn, 60 sn)',
      },
      {
        question: 'Sonuç',
        tool: 'Toplam sayı, kayıtlı oturum listesi ve CSV indirme',
        cps: 'Son CPS puanı, hız seviyesi ve indirilebilir sonuç kartı',
      },
      {
        question: 'En uygun',
        tool: 'Olay, kontrol, oy ve tekrarlı işlem sayımı',
        cps: 'Süreli tıklama hızını test etmek',
      },
    ],
  },

  types: {
    title: 'Sayaç türleri: fare, ekran düğmesi ve el sayacı',
    lead: 'Farklı sayım işleri fare tıklaması, dokunmatik ekran düğmesi, klavye tuşu veya fiziksel el sayacı gerektirebilir. Bu sayfa fare, dokunma ve klavyeyi tek bir geniş alanda birleştirirken, [online el sayacı](tool:tally-counter) sayfamız gerektiğinde birden çok isimli sekme ve özel artış adımları sunar.',
    colType: 'Tür',
    colHow: 'Nasıl sayar',
    colBest: 'En iyi kullanım',
    rows: [
      {
        type: 'Fare girişi',
        how: 'Fare veya dokunmatik yüzeyle tarayıcı alanına sol tıklama',
        bestFor: 'Masa başı işler, arayüz testleri ve fare tuşu kontrolü',
      },
      {
        type: 'Ekran düğmesi',
        how: 'Bilgisayar veya mobilde büyük tarayıcı düğmesine tıklama/dokunma',
        bestFor: 'Dokunmatik ekranlar, telefonlar ve tabletler',
      },
      {
        type: 'Klavye girişi',
        how: 'Başka bir pencereye bakarken Boşluk veya ↑ tuşuna basma',
        bestFor: 'Fare kullanmadan masa başı sayım',
      },
      {
        type: 'Fiziksel el sayacı',
        how: 'Mekanik yaylı kolu veya LCD başparmak düğmesini basma',
        bestFor: 'Ekran olmadan açık hava kapı girişi sayımı',
      },
    ],
    closing:
      'Doğru giriş yöntemini seçmek uzun oturumlarda yorgunluğu azaltır ve kaçırılan basışları önler. Masa başında sol tıklama rahatlık sağlarken, telefon ve tablette ekran alanı ek donanım olmadan iş görür. Fareye dokunmadan geniş tek bir tuş kullanmak isterseniz burada <kbd>Boşluk</kbd> tuşunu kullanabilir veya aşağıdaki listeden **Boşluk Tuşu Sayacı** aracına geçebilirsiniz.',
  },

  useCases: {
    title: 'Tıklama sayacı ile neler sayabilirsiniz?',
    lead: 'Tarayıcınızda açılan basit bir tıklama sayacı, tablo programı açmadan veya yazılım kurmadan iş, eğitim ve donanım kontrollerinde günlük sayım işlerini çözer:',
    items: [
      {
        title: 'Arayüz ve web sitesi testleri:',
        body: 'Bir kullanıcı akışının form, menü veya ödeme adımlarında kaç tıklama gerektirdiğini sayın.',
      },
      {
        title: 'Anket yanıtları:',
        body: 'Masa başında sözlü veya basılı anket formlarını okurken yanıtları hızla kaydedin.',
      },
      {
        title: 'Sınıf içi oylamalar:',
        body: 'Projektör veya tablet üzerinde kalkan elleri ya da hızlı anket sonuçlarını sayın.',
      },
      {
        title: 'Oyun içi eylemler:',
        body: 'Tarayıcı sekmesinden ayrılmadan turları, hamleleri veya denemeleri elle takip edin.',
      },
      {
        title: 'Fare tuşu testi:',
        body: 'Eski bir fare anahtarının her basışı temiz kaydedip kaydetmediğini veya çift tıklama arızası yapıp yapmadığını kontrol edin.',
      },
      {
        title: 'Tekrarlı görevler:',
        body: 'Tamamlanan destek taleplerini, kalite kontrol ürünlerini veya çalışma tekrarlarını kaydedip vardiya sonunda CSV olarak indirin.',
      },
    ],
    closing:
      'İşiniz turlara veya partilere bölünüyorsa her bölüm arasında **Sıfırla ve Kaydet (R)** düğmesine basarak toplamları **Kayıtlı Oturumlar** listesinde (30 kayda kadar) saklayın. Yanlışlıkla iki kez tıklarsanız oturumu silmeden **− 1** ile düzeltin ve işiniz bitince **CSV İndir** ile tüm oturumları tek dosyada saklayın.',
  },

  faqTitle: 'Sık sorulan sorular',
  faqs: [
    {
      question: 'Tıklama sayacı nedir?',
      answer:
        'Farenize her tıkladığınızda, dokunmatik ekrana dokunduğunuzda veya Boşluk tuşuna bastığınızda ekrandaki toplamı bir artıran hafif bir tarayıcı aracıdır. Canlı hız istatistiklerini gösterir, geçmiş oturumları yerel olarak kaydeder ve toplamları CSV olarak dışa aktarır.',
    },
    {
      question: 'Fare tıklamalarımı nasıl sayarım?',
      answer:
        'Bu sayfayı açın ve fareniz veya dokunmatik yüzeyinizle kesikli kutunun herhangi bir yerine tıklayın. Her basış büyük mavi sayıyı anında artırır; işiniz bittiğinde oturumu kaydetmek için Sıfırla ve Kaydet düğmesine basabilirsiniz.',
    },
    {
      question: 'Bu dokunma sayacını dokunmatik ekranda kullanabilir miyim?',
      answer:
        'Evet, tıklama alanı telefon ve tabletlerde çift dokunma yakınlaştırmasını önleyen touch-manipulation desteğiyle çalışır. Her parmak dokunuşu sayıyı bir artırır, dalga efekti gösterir ve destekleyen cihazlarda kısa titreşim verir.',
    },
    {
      question: 'Online tıklama sayacı mekanik el sayacıyla aynı mı?',
      answer:
        'İkisi de her basışta toplamı bir artırır, ancak tarayıcı sürümü sahip olduğunuz cihazlarda ücretsiz çalışır ve mekanik modellerde bulunmayan − 1 düzeltme, kapatılabilir ses, kayıtlı oturum geçmişi ve CSV dışa aktarma özellikleri ekler.',
    },
    {
      question: 'Çift tıklama iki tıklama olarak mı sayılır?',
      answer:
        'Evet, tıklama alanı herhangi bir gecikme veya filtre olmadan her standart tarayıcı click olayını dinler. Çift tıklama iki ayrı click olayı oluşturduğu için toplama iki ekler; bu da çift tıklama sorunu olan bozuk fare tuşlarını fark etmenize yardımcı olur.',
    },
    {
      question: 'Tıklama sayımı dışa aktarabilir miyim?',
      answer:
        'Evet, en az bir tıklama veya kayıtlı oturum olduğunda tıklama kutusunun altındaki CSV İndir düğmesine tıklayın. Tarayıcınız aktif sayımınızı, kayıtlı oturumları, En Yüksek CPS, Ortalama CPS ve zaman damgalarını içeren bir .csv dosyası indirir.',
    },
    {
      question: 'Tıklama sesini kapatabilir miyim?',
      answer:
        'Evet, tıklama alanının altındaki Tıklama Sesi düğmesine tıklayarak Sessiz moda geçebilirsiniz. Sessiz tercihiniz tarayıcı depolamasında otomatik saklanır ve sonraki ziyaretlerde korunur.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

