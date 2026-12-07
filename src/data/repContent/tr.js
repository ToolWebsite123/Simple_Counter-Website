// Turkish content for /tr/rep-counter.
// Main search term (verified via Google Autocomplete tr/tr): "tekrar sayacı".

export const REP_TR = {
  intro:
    'Bu ücretsiz online tekrar sayacı ile antrenman sırasında tekrarları sayabilir, tamamlanan setleri kaydedebilir ve set arası dinlenme süresini ölçebilirsiniz. Tarayıcıda kurulum gerektirmeden çalışan bu set sayacı verilerinizi cihazınızda saklar ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir egzersiz seçip hedefinizi belirleyin, ardından her tekrarda düğmeye dokunun veya <kbd>Boşluk</kbd> tuşuna basın; dilerseniz [nasıl kullanılır](#how-to-use-the-rep-counter) bölümüne geçin.',

  howTo: {
    title: 'Bu tekrar sayacı nasıl kullanılır?',
    lead: 'Yukarıdaki tekrar sayacı kartıyla tekrarları ve setleri şu adımlarla takip edebilirsiniz:',
    steps: [
      '**Egzersiz seçin:** 6 hazır seçenekten (**Şınav**, **Barfiks**, **Squat**, **Mekik**, **Bench Press**, **Biceps Curl**) birine tıklayın veya **Egzersiz Adı** alanına kendi hareketinizi yazın.',
      '**Hedef Tekrar belirleyin:** Her set için hedef tekrar sayısını girin (varsayılan `12`, en az `1`).',
      '**Hedef set sayısını ayarlayın:** **Hedef: 4 Set** yanındaki `−` veya `+` düğmelerine basın (varsayılan `4`, en az `1`).',
      '**Dinlenme (sn) ayarlayın:** Setler arası dinlenme süresini saniye cinsinden yazın (varsayılan `60`, kapatmak için `0`).',
      '**Dokunun veya Boşluk tuşuna basın:** Her tekrarda mavi **+1 Tekrar** düğmesine dokunun veya <kbd>Boşluk</kbd> tuşuna basın.',
      '**Set ve dinlenme otomatik ilerlesin:** Hedefe ulaştığınızda set kaydedilir ve **Dinlenmeyi Geç** düğmeli **Set Arası Dinlenme** sayacı başlar.',
    ],
    settingsTitle: 'Her ayar ne işe yarar?',
    settingsLead:
      'Ayarlar tekrar sayımınızı ve tamamlanan set kaydınızı antrenman boyunca düzenli tutar:',
    colSetting: 'Ayar',
    colDefault: 'Varsayılan',
    colWhat: 'Ne işe yarar',
    settingsRows: [
      {
        setting: 'Egzersiz Adı',
        defaultVal: 'Şınav',
        what: 'Kaydedilen her set için hazır veya özel hareket etiketi belirler',
      },
      {
        setting: 'Hedef Tekrar',
        defaultVal: '12',
        what: 'Hedefe ulaşıldığında seti otomatik bitirip kaydeder',
      },
      {
        setting: 'Hedef Set',
        defaultVal: '4',
        what: 'Set ilerlemesini izler ve hedefe ulaşınca kutlama konfetisi açar',
      },
      {
        setting: 'Dinlenme (sn)',
        defaultVal: '60 sn',
        what: 'Setler arasında Dinlenmeyi Geç seçenekli geri sayım başlatır',
      },
      {
        setting: 'Ses',
        defaultVal: 'Açık',
        what: 'Tekrar tıklaması, set zili, dinlenme uyarısı ve titreşim verir',
      },
      {
        setting: 'Ekranı Açık Tut',
        defaultVal: 'Kapalı',
        what: 'Destekleyen tarayıcılarda ekranın kapanmasını önler',
      },
      {
        setting: 'CSV Dışa Aktar',
        defaultVal: 'Kayıtlı geçmiş',
        what: 'En fazla 30 kayıtlı seti indirir; Temizle geçmişi siler',
      },
    ],
    shortcutsNote:
      'Klavye kısayolları: <kbd>Boşluk</kbd> `+1` tekrar ekler, <kbd>S</kbd> seti erken bitirir ve <kbd>R</kbd> mevcut tekrar, set ve dinlenme sayacını sıfırlar (bir metin kutusuna yazarken kısayollar duraklar).',
  },

  whyCount: {
    title: 'Neden tekrar saymalısınız?',
    paragraphs: [
      'Ağırlık çalışan pek çok kişi her antrenmanda tekrar saymanın gerekli olup olmadığını sorar. Temel neden aşamalı yüklenmedir: yaptığınız işi kaydetmek tahmine dayanmak yerine önceki antrenmanı yakalamanızı veya geçmenizi sağlar.',
      'Düzenli bir kayıt, sayıları aklınızda tutmaya çalışmak yerine nefesinize ve doğru forma odaklanmanıza yardımcı olur. Set veya dinlenme gerektirmeyen günlük sayımlar için [el sayacı](tool:tally-counter) aracımızı kullanabilirsiniz.',
    ],
  },

  muscleGrowth: {
    title: 'Tekrar sayısı kas gelişimini nasıl etkiler?',
    lead: 'Her seti takip etmek hedef antrenman aralıklarında kalmanıza, aşamalı yüklenme uygulamanıza ve haftalık toplam hacmi görmenize yardımcı olur. ACSM 2009 sağlıklı yetişkinler için direnç antrenmanı ilerleme rehberine göre yeni başlayanlar genellikle 8 ile 12 tekrar aralığındaki ağırlıkları kullanır; ancak her hedef için tek bir en iyi tekrar sayısı yoktur:',
    colGoal: 'Hedef',
    colReps: 'Set başına tekrar',
    colRest: 'Dinlenme',
    rows: [
      {
        goal: 'Maksimum kuvvet',
        reps: '1 ile 6 tekrar',
        rest: 'En az 3 dakika',
      },
      {
        goal: 'Kas gelişimi',
        reps: 'Dönemsel 1 ile 12 tekrar (çoğunlukla 6 ile 12)',
        rest: '1 ile 2 dakika',
      },
      {
        goal: 'Kas dayanıklılığı',
        reps: '15+ tekrar (daha hafif ağırlık)',
        rest: '90 saniyenin altında',
      },
    ],
    closing:
      'ACSM 2026 direnç antrenmanı güncellemesinde (2009 sonrası ilk güncelleme) kas gelişimi için kas grubu başına haftada yaklaşık 10 setlik hacim vurgulanır ve düzenli devam etmenin kusursuz bir program aramaktan daha önemli olduğu belirtilir. Bu değerler genel bilgilendirme amaçlıdır ve tıbbi tavsiye yerine geçmez; sakatlık veya sağlık durumunuz varsa uzman bir hekim ya da antrenöre danışın.',
  },

  whatCounts: {
    title: 'Geçerli bir tekrar nasıl sayılır?',
    paragraphs: [
      'Temiz bir tekrar, her seferinde aynı derinlik ve tam hareket açıklığıyla yapılır. Squat için güç sporlarındaki standart nettir: kalça dizlerin üst hizasının altına iner.',
      'Yarım tekrarların sete dahil olup olmadığı da sık sorulur. Yarım tekrarlar tam tekrar sayılmaz; bilinçli olarak kısmi tekrar çalışıyorsanız ayrı bir egzersiz etiketiyle kaydedin.',
      'Şınav, barfiks veya bench press yaparken ilk setten önce net başlangıç ve bitiş noktaları belirleyin; kontrollü iniş yapmak ivmeyle şişirilmiş tekrarların önüne geçer. Yorgunluk nedeniyle **Hedef Tekrar** sayısına ulaşmadan form bozulmaya başlarsa <kbd>S</kbd> (**Seti Bitir**) düğmesine basarak kaydınızda yalnızca temiz tekrarları tutun.',
    ],
  },

  russianTwists: {
    title: 'Russian twist tekrarları nasıl sayılır?',
    paragraphs: [
      'Russian twist sayımı konusunda iki yaygın yöntem vardır: bazıları her iki yana dokunuşu `1` tekrar sayarken, bazıları sol ve sağ tam dönüşü `1` tekrar kabul eder. Tek bir zorunlu kural olmadığından bir yöntemi seçip tüm antrenmanlarda aynı şekilde devam etmeniz yeterlidir.',
      'Seçtiğiniz yöntemi doğrudan **Egzersiz Adı** kutusuna yazmak (örneğin "Russian Twist (her dokunuş)" veya "Russian Twist (tam tur)") daha sonra CSV dosyasını dışa aktardığınızda karışıklığı önler. Her iki yan karın kasını eşit çalıştırmak için acele etmeden dengeli bir tempoyla dönün; son tekrarı tamamladığınızda araç seti kaydedip dinlenme sayacını otomatik başlatır.',
      'Örneğin toplam `20` dokunuş her taraf için `10` tekrara eşittir; her dokunuşu sayıyorsanız **Hedef Tekrar** değerini `20`, tam tur sayıyorsanız `10` yapın. Karın egzersizlerini tekrar yerine süreyle yapmak isterseniz [online kronometre](tool:stopwatch) aracımızı açabilirsiniz.',
    ],
  },

  vsApps: {
    title: 'Ücretsiz web aracı mı yoksa tekrar sayacı uygulaması mı?',
    lead: 'Tekrar sayacı çözümleri üç grupta toplanır: tarayıcıda çalışan dokunmatik sayaç, telefon kamerasıyla hareket algılamaya çalışan yapay zeka uygulamaları veya uzun dönem ağırlık takibi yapan antrenman günlükleri. Bu sayfa kurulum gerektirmeyen ücretsiz bir web aracıdır; her tekrarda dokunursunuz, set ilerlemesi, dinlenme ve kayıt otomatik çalışır:',
    colFeature: 'Özellik',
    colWeb: 'Bu sayfa',
    colCamera: 'Kameralı (YZ) uygulamalar',
    colLog: 'Antrenman günlüğü',
    rows: [
      {
        feature: 'Kurulum',
        web: 'Gerekmez (tarayıcı)',
        camera: 'Gerekir (uygulama mağazası)',
        log: 'Gerekir (uygulama mağazası)',
      },
      {
        feature: 'Üyelik',
        web: 'Yok',
        camera: 'Genellikle gerekir',
        log: 'Genellikle gerekir',
      },
      {
        feature: 'Sayım şekli',
        web: 'Dokunma veya Boşluk tuşu',
        camera: 'Telefon kamerası görüşü',
        log: 'Set sonrası elle yazma',
      },
    ],
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Bu araçla tekrar ve set nasıl sayılır?',
      answer:
        'Bir egzersiz seçin, Hedef Tekrar ve Hedef Set değerlerini girin, ardından her tekrarda mavi düğmeye dokunun veya Boşluk tuşuna basın. Hedefe ulaşınca set otomatik tamamlanır; daha kısa bir seti kaydetmek için S (Seti Bitir) düğmesine basabilirsiniz.',
    },
    {
      question: 'Yarım tekrarlar tam tekrar sayılır mı?',
      answer:
        'Hayır, hareket açıklığı kısaldığı için yarım tekrarlar tam tekrar yerine geçmez. Bilinçli olarak kısmi tekrar yapıyorsanız "Yarım Squat" gibi ayrı bir ad yazıp kendi setleri olarak kaydedin.',
    },
    {
      question: 'Bu araç kamerayla otomatik tekrar sayar mı?',
      answer:
        'Hayır, bu sayfada kamera, hareket sensörü veya yapay zeka takibi yoktur. Her tekrarda siz dokunur ya da Boşluk tuşuna basarsınız; set geçişi, dinlenme geri sayımı ve tamamlanan set kaydı otomatik güncellenir.',
    },
    {
      question: 'Setler arası dinlenme süresini değiştirebilir miyim?',
      answer:
        'Evet, Dinlenme (sn) kutusuna istediğiniz saniye değerini yazabilirsiniz (varsayılan 60, dinlenmeyi kapatmak için 0). Dinlenme sırasında Dinlenmeyi Geç düğmesine basarak veya +1 Tekrar alanına dokunarak yeni sete erken başlayabilirsiniz.',
    },
    {
      question: 'Sayfayı kapatırsam setlerim kaydedilir mi?',
      answer:
        'Evet, seçtiğiniz egzersiz, mevcut tekrarlar, setler, ayarlar ve en fazla 30 tamamlanan set tarayıcınızın localStorage alanına otomatik kaydedilir. Kalıcı bir tablo kopyası için dilediğiniz zaman CSV Dışa Aktar düğmesine tıklayın.',
    },
    {
      question: 'Spor salonunda telefonda kullanabilir miyim?',
      answer:
        'Evet, büyük dokunma alanı mobil tarayıcılarda set arasında hızlıca dokunmak için tasarlanmıştır. Antrenman sırasında ekranın kapanmaması için destekleyen tarayıcılarda Ekranı Açık Tut seçeneğini etkinleştirebilirsiniz.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}
