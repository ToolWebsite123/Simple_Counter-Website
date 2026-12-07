// Turkish article for /tr/stopwatch. Mirrors the English StopwatchContent structure.
export const STOPWATCH_TR = {
  intro:
    'Bu ücretsiz online kronometre ile geçen süreyi saniyenin yüzde biri hassasiyetinde ölçün, sınırsız tur kaydı alın ve sonuçları doğrudan CSV olarak indirin. Üyelik gerektirmez, duraklatılan ölçümleri tarayıcınızda yerel olarak saklar ve ilk ziyaretin ardından çevrimdışı da çalışır.',
  intent:
    'Süreyi başlatmak için <kbd>Boşluk</kbd> tuşuna veya **Başlat** düğmesine basın, tur kaydetmek için <kbd>L</kbd> tuşunu kullanın ya da [nasıl kullanılır](#how-to-use-the-online-stopwatch) bölümüne geçin.',

  howTo: {
    title: 'Online kronometre nasıl kullanılır?',
    lead: 'Başlatma, durdurma ve tur kaydı için gereken tüm kontroller yukarıdaki kartta yer alır:',
    steps: [
      '**Ölçümü başlatın:** `00:00.00` üzerinden saymaya başlamak için **▶ Başlat** düğmesine tıklayın veya <kbd>Boşluk</kbd> tuşuna basın.',
      '**Tur kaydedin:** Kronometre çalışırken saati durdurmadan ara süre almak için **🏁 Tur** düğmesine veya <kbd>L</kbd> tuşuna basın; en yeni tur listenin üstüne eklenir.',
      '**Saati durdurun:** Ekranı dondurmak ve geçen süreyle turları tarayıcı depolamasına kaydetmek için **⏸ Durdur** düğmesine veya <kbd>Boşluk</kbd> tuşuna basın.',
      '**Kaldığınız yerden devam edin:** Tam durduğunuz noktadan devam etmek için **▶ Devam Et** düğmesine veya <kbd>Boşluk</kbd> tuşuna basın.',
      '**Her şeyi sıfırlayın:** Saati durdurup `00:00.00` değerine dönmek ve tüm turları temizlemek için **Sıfırla** düğmesine veya <kbd>R</kbd> tuşuna basın.',
    ],
  },

  shortcuts: {
    heading: 'Klavye kısayolları',
    lead: 'Masaüstü klavyede fareye dokunmadan bu web kronometreyi kontrol edin (herhangi bir metin kutusuna yazarken kısayollar otomatik duraklar):',
    colKey: 'Tuş',
    colAction: 'İşlev',
    rows: [
      { key: 'Boşluk', action: 'Süreyi başlat, durdur veya devam ettir' },
      { key: 'L', action: 'Tur süresi kaydet (çalışırken)' },
      { key: 'R', action: 'Durdur, 00:00.00 değerine sıfırla ve turları sil' },
    ],
  },

  laps: {
    title: 'Tur süreleri: en hızlı, en yavaş ve ortalama',
    paragraphs: [
      'Tur kayıtlı bir kronometre kullanmak, yalnızca tek bir toplam süre yerine her turu ayrı ayrı karşılaştırmanızı sağlar. Listede her satır iki değeri yan yana gösterir: başında `+` bulunan tek tur süresi ve **Başlat** anından itibaren geçen toplam süre.',
      'Örneğin **Tur 1** `00:00.79` anında biterse tur süresi (`+00:00.79`) ile toplam süre (`00:00.79`) aynıdır. Kırk salise sonra tekrar **Tur** bastığınızda **Tur 2** satırı tur süresi olarak `+00:00.40`, toplam süre olarak `00:01.19` (`00:00.79 + 00:00.40`) gösterir.',
      'En az iki tur kaydettiğinizde listenin hemen üstünde **En Hızlı Tur**, **Ortalama Tur** ve **En Yavaş Tur** kartları otomatik açılır. En hızlı ve en yavaş turlar farklı olduğunda renkli **En hızlı** ve **En yavaş** etiketleri o satırları vurgular.',
    ],
  },

  reading: {
    title: 'Dijital kronometre nasıl okunur?',
    introParagraphs: [
      'Dijital kronometre sıfırdan ileriye {{MM:SS.HH}} biçiminde sayar: iki noktadan önce dakikalar, iki noktadan sonra saniyeler ve noktadan sonra saniyenin yüzde birleri (saliseler) yer alır.',
      'Antrenman veya deneme sırasında ekranı tek bakışta okumak için şu örneklere göz atın:',
    ],
    colDisplay: 'Ekran',
    colMeaning: 'Anlamı',
    rows: [
      { display: '00:02.38', meaning: '2 saniye ve 38 yüzde bir saniye' },
      { display: '00:45.05', meaning: '45 saniye ve 5 yüzde bir saniye' },
      { display: '01:15.50', meaning: '1 dakika, 15 saniye ve 50 yüzde bir saniye (15,5 saniye)' },
      { display: '60:00.00', meaning: '60 dakika (1 saat); toplam dakikalar 59 sonrasında da artmayı sürdürür' },
    ],
    outroParagraphs: [
      'Noktadan sonraki iki basamaklı sayı `0.01` saniyeyi temsil eder (`100` parça bir tam saniye eder). Bu gösterimi bilmek yakın bitişleri ve tur farklarını karşılaştırmayı kolaylaştırır.',
      'Ekran tam saniyeler yerine yüzde birleri gösterdiği için denemeler arasındaki ufak tempo gelişmeleri hemen fark edilir. Örneğin `00:45.10` yerine `00:44.82` yapmak `28` yüzde bir saniyelik bir iyileşmedir. Baştaki sıfırlar basamakları sabit hizada tutar ve bir saati geçen uzun oturumlarda dakikalar `60:00.00`, `75:30.00` şeklinde sorunsuz ilerler.',
    ],
  },

  exportCsv: {
    title: 'Tur sürelerini CSV olarak dışa aktarma',
    paragraphs: [
      'Tur sürelerini kaydettikten sonra rakamları elle kopyalamanız gerekmez. **Turlar** başlığının yanındaki **↓ CSV İndir** düğmesine tıklayarak Microsoft Excel, Google E-Tablolar veya Apple Numbers ile doğrudan açılan `stopwatch_laps_YYYY-MM-DD.csv` dosyasını indirebilirsiniz.',
      'Her satır **Tur 1** kaydından başlayarak kronolojik sırada üç sütunla dışa aktarılır: `Lap`, `Split Time` ve `Total Time` (iki süre sütunu da `MM:SS.HH` biçiminde). Böylece antrenman gelişimini grafiğe dökmek veya paylaşmak kolaylaşır.',
    ],
  },

  uses: {
    title: 'Kronometre kullanım alanları',
    lead: 'Tarayıcıdaki sade bir kronometre hem günlük rutinlere hem süreli denemelere uygundur:',
    items: [
      '**Ders ve paragraf çalışmaları:** Odaklanma akışını bölmeden soru setlerinin veya okuma bloklarının gerçekte ne kadar sürdüğünü görün.',
      '**Sınıf içi etkinlikler:** Laboratuvar tepkimelerini, grup değişimlerini veya akıcı okuma kontrollerini bilgisayardan takip edin.',
      '**Koşu turları:** Pistin her dönüşünde **Tur** tuşuna basıp ardından **En Hızlı Tur** ve **Ortalama Tur** değerlerini karşılaştırın.',
      '**Antrenman setleri:** Plank, dinlenme veya kondisyon turlarını ölçün; tekrar ve otomatik dinlenme saymak için [tekrar sayacı](tool:rep-counter) aracımızı kullanabilirsiniz.',
      '**Sunum provaları:** Her slayt geçişinde bir tur kaydederek fazla uzayan bölümleri kolayca tespit edin.',
      '**Mutfak ve kahve demleme:** Demleme, mühürleme veya sos çektirme sürelerini tahmin etmek yerine saniyesi saniyesine izleyin.',
    ],
    closing:
      'Klavye kısayolları elleriniz doluyken bile ölçüm yapmayı kolaylaştırır: <kbd>Boşluk</kbd> başlatır/durdurur, <kbd>L</kbd> tur kaydeder. Duraklattığınızda süre ve turlar tarayıcıda saklanır; telefonda dış mekanda ölçüm yaparken ekranın kararmaması için **Ekranı Açık Tut** düğmesini açabilirsiniz.',
  },

  vsTimer: {
    title: 'Online kronometre ve geri sayım sayacı farkı',
    lead: 'Kronometre sıfırdan başlayıp siz **Durdur** diyene kadar ileri sayar; geri sayım sayacı ise belirlediğiniz süreden geriye sayıp sıfırda alarm çalar. Görevinize uygun aracı seçmek için karşılaştırın:',
    colFeature: 'Özellik',
    colStopwatch: 'Kronometre',
    colCountdown: 'Geri sayım sayacı',
    rows: [
      { feature: 'Yön', stopwatch: '00:00.00 değerinden ileri sayar', countdown: 'Belirlenen süreden 00:00 değerine geri sayar' },
      { feature: 'Bitiş davranışı', stopwatch: 'Durdurulana kadar çalışmaya devam eder', countdown: 'Sıfırda alarm çalar ve yanıp söner' },
      { feature: 'Ara süre', stopwatch: 'En hızlı, Ortalama, En yavaş ile sınırsız tur', countdown: 'Tur yerine canlı +1 dk uzatma düğmesi' },
      { feature: 'Dışa aktarma', stopwatch: 'Turlar için tek tıkla CSV İndir', countdown: 'Tur kaydı gerekmez' },
    ],
    closing:
      'Sıfıra ulaşınca alarm çalan sabit 5 dakikalık, 15 dakikalık veya özel bir süre gerekiyorsa [online geri sayım sayacı](tool:countdown-timer) sayfamıza geçin.',
  },

  faqTitle: 'Sık sorulan sorular',
  faqs: [
    {
      question: 'Bu kronometre ne kadar hassas?',
      answer:
        'Geçen süreyi cihazınızın sistem saatinden (Date.now()) hesaplar, ekranı saniyede yaklaşık 40 kez yeniler ve saniyenin yüzde biri (0.01 sn) hassasiyetinde gösterir. Gerçek ölçümlerde Boşluk veya Durdur tuşuna basarken oluşan insan tepki süresi tarayıcı saatinden çok daha büyük fark yaratır.',
    },
    {
      question: 'Sekme değiştirirsem veya telefon kilitlenirse çalışmaya devam eder mi?',
      answer:
        'Evet, geçen süre başlangıç zaman damgasına (Date.now()) göre hesaplandığı için sekme bellekte açık kaldığı sürece arka plan yavaşlamalarında veya ekran kilidinde bile doğru kalır. Telefonlarda ekranın açık kalması için Ekranı Açık Tut düğmesini kullanın ve kapatmadan önce durdurursanız kayıt localStorage içinde saklanır.',
    },
    {
      question: 'Aynı anda birden fazla şeyi ölçebilir miyim?',
      answer:
        'Hayır, klavye kısayollarının (Boşluk, L, R) tek bir saati karışıklık olmadan yönetmesi için her sekmede bir kronometre çalışır. İki etkinliği aynı anda ölçmek için bu sayfayı ikinci bir tarayıcı sekmesinde açabilirsiniz.',
    },
    {
      question: 'Bir zaman sınırı var mı?',
      answer:
        'Kodda sabit bir üst sınır yoktur. Ekran ayrı saat sütunu olmadan MM:SS.HH biçimini kullandığı için sekme açık kaldığı sürece dakikalar 59:59.99 sonrasında da (60:00.00, 90:00.00 vb.) artmayı sürdürür.',
    },
    {
      question: 'CSV dosyasında neler bulunur?',
      answer:
        'İndirilen dosya (stopwatch_laps_YYYY-MM-DD.csv) üç sütun içerir: Lap, Split Time ve Total Time. Turlar Tur 1 kaydından başlayarak kronolojik sırada ve MM:SS.HH biçiminde dışa aktarılır.',
    },
    {
      question: 'Her turda ses duyabilir miyim?',
      answer:
        'Evet, Ses varsayılan olarak açıktır ve Başlat, Devam Et veya Tur düğmelerinde net bir tık sesi, Sıfırla düğmesinde ise sıfırlama tonu çalar (Durdur sessizdir). İstediğiniz an Sessiz moda geçebilirsiniz; tercihiniz otomatik kaydedilir.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

