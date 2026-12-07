// Turkish content for /tr/spacebar-counter.
// Main search term (verified via Google Autocomplete tr/tr): "boşluk tuşu sayacı".

export const SPACEBAR_TR = {
  intro:
    'Bu ücretsiz online boşluk tuşu sayacı ile 1, 5, 10 veya 30 saniyede boşluk tuşuna ne kadar hızlı bastığınızı ölçebilir ya da süre sınırı olmadan sayım yapabilirsiniz. Üyelik gerektirmeyen bu space tuşu testi en iyi skorlarınızı cihazınızda saklar ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir mod seçip boşluk tuşuna basmaya başlayın; sayaç ilk basışınızla birlikte başlar veya [nasıl kullanılır](#how-to-use-the-spacebar-counter) bölümüne geçebilirsiniz.',

  whatIs: {
    title: 'Boşluk tuşu sayacı nedir?',
    paragraphs: [
      'Boşluk tuşu sayacı, klavyedeki boşluk tuşuna yapılan her basışı kaydeder ve toplam basış sayısını geçen süreye böler. Tuşa basılı tutulduğunda oluşan otomatik tekrarı yok saydığı için her sayı gerçek bir bas-bırak hareketini yansıtır.',
      'Oyuncular, hızlı yazanlar ve klavye kontrolü yapanlar ritim ölçmek, parmakları ısıtmak veya tuş anahtarının sağlam çalıştığını görmek için bu aracı kullanır. Her basışta isteğe bağlı mekanik tıklama sesi çalar ve ekrandaki tuş animasyonu çalışır.',
    ],
  },

  howTo: {
    title: 'Boşluk tuşu sayacı nasıl kullanılır?',
    lead: 'Süreli hız testi veya serbest sayım için tüm kontroller yukarıdaki kartta yer alır:',
    steps: [
      '**Bir mod seçin:** Üst çubuktan **Serbest**, **1s**, **5s** (varsayılan), **10s** veya **30s** seçeneğine tıklayın.',
      '**Boşluk tuşuna basmaya başlayın:** Klavyenizdeki <kbd>Boşluk</kbd> tuşuna basın veya ekrandaki **BOŞLUK TUŞU** düğmesine dokunun; süre ilk basışla başlar.',
      '**Temiz ritimle devam edin:** **Basış**, **Kalan Süre** ve **Basış / sn** canlı güncellenirken hızlıca basıp bırakın. Tuşa basılı tutmak ekstra basış eklemez.',
      '**Skoru inceleyin ve kaydedin:** Süre `0.00s` olduğunda düğme kilitlenir ve toplam basış, hız ve seviye rozeti görünür. `900×500` skor görseli indirmek için **PNG Kart İndir** düğmesine tıklayın; **Yeni Kişisel Rekor!** kırdığınızda konfeti açılır.',
      '**Sesi kapatın veya yeniden başlatın:** Tıklama sesini ve bitiş zilini **Ses** düğmesiyle açıp kapatabilir, **Yeniden (R)** veya <kbd>R</kbd> tuşuyla anında yeni deneme başlatabilirsiniz.',
    ],
    modesTitle: 'Hangi modu seçmelisiniz?',
    modesLead:
      'Her süre seçeneği kısa patlayıcı hızdan uzun süreli dayanıklılığa kadar farklı bir beceriyi ölçer:',
    colMode: 'Mod',
    colShows: 'Neleri gösterir',
    colBestFor: 'En uygun kullanım',
    modeRows: [
      {
        mode: 'Serbest',
        shows: 'Toplam basış (Kalan Süre ∞, hız veya PNG kartı yok)',
        bestFor: 'Günlük denemeler, tuş kontrolü ve süresiz ısınma',
      },
      {
        mode: '1s',
        shows: 'Basış, 1.00s geri sayım, Basış / sn, En İyi (1sn), PNG kartı',
        bestFor: 'Anlık en yüksek patlayıcı hızı ölçmek',
      },
      {
        mode: '5s',
        shows: 'Basış, 5.00s geri sayım, Basış / sn, En İyi (5sn), PNG kartı',
        bestFor: 'Varsayılan hızlı ölçüm ve günlük pratik',
      },
      {
        mode: '10s',
        shows: 'Basış, 10.00s geri sayım, Basış / sn, En İyi (10sn), PNG kartı',
        bestFor: 'Ritim ve dayanıklılık dengesini kontrol etmek',
      },
      {
        mode: '30s',
        shows: 'Basış, 30.00s geri sayım, Basış / sn, En İyi (30sn), PNG kartı',
        bestFor: 'Uzun süreli tempo ve parmak kontrolü',
      },
    ],
  },

  speedTest: {
    title: 'Boşluk tuşu hız testi ve saniye başına basış',
    paragraphs: [
      'Boşluk tuşu sayacı süre bittiğinde toplamınızı tek bir formülle net hıza dönüştürür: {{saniye başına basış = basış ÷ saniye}}. Örneğin `5` saniyelik testte `40` basış yapmak `40 ÷ 5 = 8.00` basış/sn anlamına gelir.',
      'Kullanıcılar bu aracı space tuşu testi, boşluk tuşu hız testi veya spacebar CPS testi olarak arar. Hangi adla aranırsa aransın belirli süredeki gerçek hızınızı ölçer ve her modun **En İyi** skorunu tarayıcının `localStorage` alanına kaydeder.',
      'Süre akarken **Basış / sn** anlık güncellenir ve temponuzu koruyup koruyamadığınızı görmenizi sağlar. Süre bittiğinde nihai ortalama hesaplanır ve PNG sonuç kartı açılır.',
    ],
  },

  fasterTips: {
    title: 'Boşluk tuşuna daha hızlı nasıl basılır?',
    lead: 'El duruşu ve klavye yerleşimindeki ufak ayarlar hızınızı belirgin şekilde iyileştirir:',
    items: [
      '**Sıfırlama noktasına yakın kalın:** Parmağınızı tuştan çok kaldırmak yerine tuşun yeniden algılayacağı kadar yükselmesine izin verin.',
      '**İki parmakla sırayla basın:** Sol ve sağ işaret parmaklarını veya başparmakları dönüşümlü kullanmak bir parmak kalkarken diğerinin basmasını sağlar.',
      '**Ortaya yakın basın:** Uzun tuşların kenarına basmak dengeyi bozar; ortaya basmak sabitleyicileri düz tutar.',
      '**Bilekleri rahat bırakın:** Doğal bilek açısı 10 veya 30 saniyelik testlerde ön kol kasılmasını azaltır.',
      '**Sağlam bir masa kullanın:** Kayan bir dizüstü bilgisayar veya yumuşak altlık kuvveti emer ve geri tepmeyi yavaşlatır.',
    ],
    closingParagraphs: [
      'Süreli denemelere geçmeden önce **Serbest** modda kısa bir ısınma yaparak klavyenizin yay sertliğine ve tuş mesafesine alışın. İnce dizüstü tuşları kısa mesafede sıfırlanırken mekanik klavyeler sert vurmak yerine hafif ve ritmik dokunuşlarla daha yüksek hız verir.',
      'Kısa bloklar halinde çalışın ve her deneme sonrası <kbd>R</kbd> tuşuyla anında sıfırlayın. **1s**, **5s**, **10s** ve **30s** modlarındaki kayıtlı **En İyi** değerlerini kıyaslamak hangi parmak tekniğinin klavyenizde en verimli olduğunu gösterir; hızınız düşmeye başladığında elinizi birkaç saniye dinlendirin.',
    ],
  },

  keyboardCheck: {
    title: 'Klavye sayacı: boşluk tuşunuzu test edin',
    paragraphs: [
      'Takılan veya çift algılayan bir boşluk tuşunu kontrol etmek için **Serbest** moda geçin. Boşluk tuşuna yavaşça on kez basın ve **Basış** sayısını izleyin: sayının `11` veya `12` olması çift basış sorununa, `8` veya `9` kalması ise kaçırılan basışlara işaret eder.',
      'Tek tuşa odaklı bu kontrol yalnızca <kbd>Boşluk</kbd> tuşunu dinler (<kbd>R</kbd> sadece sıfırlar). Böylece diğer harfler veya kısayol tuşları testinizi etkilemeden temiz bir donanım kontrolü yapabilirsiniz.',
    ],
  },

  vsCps: {
    title: 'Boşluk Tuşu Testi ve CPS Testi Karşılaştırması',
    lead: 'Boşluk tuşu hız denemesi, fare ile yapılan [CPS testi](tool:cps-test) deneyiminden oldukça farklıdır; çünkü geniş ve dengeli bir klavye tuşu fare mikro anahtarına göre daha uzun basış yoluna ve daha sert yaya sahiptir:',
    colFeature: 'Özellik',
    colSpacebar: 'Boşluk tuşu testi',
    colCps: 'CPS testi',
    rows: [
      {
        feature: 'Ana giriş',
        spacebar: 'Boşluk tuşu veya ekran düğmesi',
        cps: 'Fare düğmesi veya dokunma alanı',
      },
      {
        feature: 'Süreli modlar',
        spacebar: 'Serbest, 1s, 5s, 10s, 30s',
        cps: '1s, 5s, 10s, 60s',
      },
      {
        feature: 'Hız ölçütü',
        spacebar: 'Basış / sn',
        cps: 'Saniye Başına Tıklama (CPS)',
      },
      {
        feature: 'Basılı tutma koruması',
        spacebar: 'Tuş tekrarını yok sayar (!e.repeat)',
        cps: 'Yalnızca ayrı tıklamaları sayar',
      },
      {
        feature: 'En iyi kullanım',
        spacebar: 'Klavye kontrolü ve boşluk ritmi',
        cps: 'Fare tıklama hızı ve parmak dayanıklılığı',
      },
    ],
    closing:
      'Süre sınırı olmadan sınırsız fare tıklaması saymak ve geçmişi CSV olarak indirmek için [tıklama sayacı](tool:click-counter) aracımıza geçebilirsiniz.',
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Boşluk tuşuna ne kadar hızlı basılabilir?',
      answer:
        'Hızınız klavye anahtarına, tuş mesafesine, parmak tekniğine ve seçilen süreye göre değişir. Donanım ve el duruşu kişiden kişiye farklılık gösterdiği için 5 veya 10 saniyelik bir testle kendi rekorunuzu belirleyip gelişiminizi takip edebilirsiniz.',
    },
    {
      question: 'Zamanlayıcı ne zaman başlar?',
      answer:
        'Geri sayım, siz Boşluk tuşuna ilk kez basana veya ekrandaki BOŞLUK TUŞU düğmesine dokunana kadar tam sürede bekler. Böylece sayaç başlamadan önce ellerinizi rahatça yerleştirebilirsiniz.',
    },
    {
      question: 'Bu araçla klavyemdeki boşluk tuşunu test edebilir miyim?',
      answer:
        'Evet, Serbest modu seçin ve Basış toplamını izleyerek boşluk tuşuna yavaşça on veya yirmi kez basın. Basılı tutma tekrar eklemediği için atlanan bir basış veya ani çift artış aşınmış bir anahtarı kolayca fark etmenizi sağlar.',
    },
    {
      question: 'Basış / sn ne anlama gelir?',
      answer:
        'Basış / sn ortalama hızınızdır ve toplam basış sayısının geçen saniyeye bölünmesiyle hesaplanır (basış ÷ saniye). Süreli modlarda test sırasında canlı güncellenir ve süre bitince kesin ortalamanız kilitlenir.',
    },
    {
      question: 'Bu sayfa Spacebar Clicker oyunu ile aynı mı?',
      answer:
        'Hayır, bu sayfa Serbest, 1s, 5s, 10s ve 30s modlarında boşluk tuşu hızınızı ölçen bir tarayıcı test aracıdır. Mağaza, puan birimi veya yükseltme içeren bir tıklama oyunu değildir.',
    },
    {
      question: 'Telefonda da çalışır mı?',
      answer:
        'Evet, herhangi bir telefon veya tablet ekranındaki büyük BOŞLUK TUŞU düğmesine dokunabilir ya da Bluetooth klavye bağlayıp fiziksel tuşla deneyebilirsiniz. Tüm süreli modlar, en iyi skorlar ve PNG kart indirme mobilde de çalışır.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

