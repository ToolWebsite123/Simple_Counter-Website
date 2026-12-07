// Turkish content for /tr/people-counter.
// Main search term (verified via Google Autocomplete tr/tr): "kişi sayacı".

export const PEOPLE_TR = {
  intro:
    'Bu ücretsiz online kişi sayacı ile tarayıcınızdan girişleri, çıkışları ve anlık mekan doluluğunu kolayca takip edin. Kayıt gerektirmeyen araç telefon ve bilgisayarlarda pratik kişi sayımı sunar, verileri yerel olarak saklar ve ilk ziyaretin ardından çevrimdışı da çalışır.',
  intent:
    'Kapasite sınırınızı yazın, ardından her girişte **+ 1 GİRİŞ** ve her çıkışta **− 1 ÇIKIŞ** düğmesine dokunun, ya da [nasıl kullanılacağına](#how-to-use-the-people-counter) geçin.',

  whatIs: {
    title: 'Online Doluluk ve Kişi Sayacı Nedir?',
    paragraphs: [
      'Online doluluk sayacı, giriş ve çıkış düğmelerine dokundukça bir mekanda kaç kişinin bulunduğunu anlık olarak hesaplayan manuel bir tarayıcı aracıdır. Tavana takılan kızılötesi sensörler veya ticari kameraların aksine kurulum, kablo veya aylık abonelik gerektirmez.',
      'Telefon ya da tablette sayım yapmak, zihinden hesaplamayı ve iki ayrı mekanik sayaç taşımayı tek bir net ekranla değiştirir; içerideki mevcut sayıyı, kalan boşluğu ve zirve yoğunluğu bir arada gösterir.',
    ],
  },

  howTo: {
    title: 'Kişi Sayacı Nasıl Kullanılır?',
    lead: 'Kapı kontrolü için gereken tüm düğmeler yukarıdaki karttadır ve ekranınızı saniyeler içinde hızlı bir sayaca dönüştürür:',
    steps: [
      '**Maks. Kapasite belirleyin:** Kendi mekan eşiğinizi **Maks. Kapasite** kutusuna yazın (varsayılan `100`, en az `1`).',
      '**+ 1 GİRİŞ düğmesine dokunun:** İçeri giren her kişi için yeşil **+ 1 GİRİŞ** düğmesine basın (veya klavyede <kbd>Boşluk</kbd>, <kbd>↑</kbd> ya da <kbd>+</kbd> tuşuna basın).',
      '**− 1 ÇIKIŞ düğmesine dokunun:** Çıkan her kişi için kırmızı **− 1 ÇIKIŞ** düğmesine basın (veya <kbd>↓</kbd> ya da <kbd>-</kbd>); sayı sıfırda kilitlenir ve `0` altına inmez.',
      '**Kapasite uyarılarını izleyin:** Çubuk %85 dolulukta sarıya döner, %100 olduğunda kırmızıya geçerek **KAPASİTE DOLDU** rozeti, sesli uyarı ve titreşim verir; yine de biri girerse `+ 1 GİRİŞ` çalışmaya devam eder.',
      '**Ekranı açık tutun, sesi kapatın veya sıfırlayın:** Vardiya sırasında destekleyen cihazlarda **Ekranı Açık Tut** veya **Ses** ayarını kullanın; kapasite sınırını koruyarak oturumu sıfırlamak için **Sıfırla** düğmesine basıp onaylayın.',
    ],
  },

  readouts: {
    title: 'Doluluk, Kapasite ve Zirve Değerleri Ne Anlama Gelir?',
    lead: 'Canlı doluluk takibi basit bir formülle işler: {{mevcut doluluk = toplam giriş − toplam çıkış}}. Doluluk çubuğuyla birlikte bu göstergeler şu an içeride olanlarla gün boyu gelen toplam kişiyi birbirinden ayırır.',
    colReadout: 'Gösterge',
    colMeaning: 'Anlamı',
    rows: [
      {
        readout: 'Mevcut doluluk',
        meaning: 'Şu anda mekan içinde bulunan kişi sayısı (Toplam Giriş − Toplam Çıkış)',
      },
      {
        readout: 'Kalan boşluk ve doluluk %',
        meaning: 'Maks. Kapasite altında kalan yer sayısı ve yüzdelik ilerleme çubuğu',
      },
      {
        readout: 'Toplam Giriş',
        meaning: 'Son sıfırlamadan bu yana yapılan tüm + 1 GİRİŞ dokunuşlarının toplamı',
      },
      {
        readout: 'Toplam Çıkış',
        meaning: 'Son sıfırlamadan bu yana yapılan tüm − 1 ÇIKIŞ dokunuşlarının toplamı',
      },
      {
        readout: 'Zirve Yoğunluk',
        meaning: 'Oturum boyunca aynı anda içeride ulaşılan en yüksek kişi sayısı',
      },
    ],
    safetyNote:
      'Yalnızca tek sayı gösteren basit sayaçların aksine beş değeri birden görmek yoğunluğu erken fark etmenizi sağlar. Bu web aracı onaylı ve sertifikalı bir kapasite kontrol sistemi değildir: **Maks. Kapasite** alanı yalnızca kişisel bir uyarı eşiğidir ve yerel yangın güvenliği kuralları ile yetkili kurumların belirlediği resmi mekan sınırlarının yerine geçmez.',
  },

  doorTips: {
    title: 'Kapıda Doğru Sayım İçin İpuçları',
    lead: 'Bu araç manuel bir kapı sayacı olduğundan, girişte birkaç düzenli alışkanlık rakamların salonla uyumlu kalmasını sağlar:',
    items: [
      '**Sabit bir eşik çizgisi seçin:** Ziyaretçileri içeriye dağılmalarını beklemeden tam kapı çerçevesinden geçtikleri anda sayın.',
      '**Her kapıya bir kişi atayın:** Mekanın birden fazla girişi varsa koridordan tahmin etmek yerine her kapıda ayrı bir sayıcı görevlendirin.',
      '**Telefonda Ekranı Açık Tut seçeneğini açın:** Yoğun vardiya öncesi bu düğmeyi etkinleştirin ki giriş ortasında ekran kararmasın.',
      '**Ekrana bakmak yerine ses ve titreşim kullanın:** **Ses** veya telefon titreşimini açık bırakın; gözünüzü sıradan ayırmadan başparmağınızla sayabilirsiniz.',
      '**Sakin anlarda kontrol edin:** Akış yavaşladığında gözle hızlı bir tarama yapıp ekrandaki sayıyla kıyaslayarak kaçan çıkışları erken düzeltin.',
    ],
    closing:
      'Aileler veya kalabalık gruplar birlikte girdiğinde tek dokunuşta kaybolmamaları için eşikten geçerken ikişer üçer hızlıca sayın. Vardiya ortasında başka bir görevli devralacaksa yerel kaydın korunması için aynı telefonu devredin veya sekmeyi açık bırakın. Etkinlik sonunda **Sıfırla** demeden önce **Toplam Giriş** ve **Zirve Yoğunluk** rakamlarını not almayı unutmayın.',
  },

  places: {
    title: 'Kişi ve Katılım Sayaçları Nerelerde Kullanılır?',
    lead: 'Kişi sayacı çözümleri, ek donanım satın almadan salonları, sıraları ve programları yönetmek isteyen personel ve gönüllülere büyük kolaylık sağlar. Toplantı salonlarından mağaza girişlerine kadar tüm günlük akış tek ekrandan izlenebilir.',
    colPlace: 'Mekan',
    colWhat: 'Ne sayılır?',
    rows: [
      {
        place: 'Sınıflar ve laboratuvarlar',
        what: 'Öğrenci yoklaması, okul gezileri ve salon içi kişi kontrolü',
      },
      {
        place: 'İbadethaneler ve toplum merkezleri',
        what: 'Ana salonlar, ek odalar ve toplu etkinlik katılımları',
      },
      {
        place: 'Kütüphaneler ve müzeler',
        what: 'Okuma salonu trafiği ve sergi giriş ziyaretçileri',
      },
      {
        place: 'Mağazalar ve kafeler',
        what: 'Müşteri sayısı ve kapı önü sıra düzeni',
      },
      {
        place: 'Spor salonları ve havuzlar',
        what: 'Ortak kullanım alanı yoğunluğunun salon sınırına göre izlenmesi',
      },
      {
        place: 'Etkinlikler ve konferans salonları',
        what: 'Atölye, seminer ve kapı giriş katılımcı takibi',
      },
    ],
    closing:
      'Karşılama ve organizasyon ekipleri kurulum gerektirmeden hızlı ziyaretçi ve katılım kaydı tutmak istediğinde bu ekranı kullanır.',
  },

  vsSensors: {
    title: 'Online Kapı Sayacı ve Otomatik Sensör Karşılaştırması',
    lead: 'Bu online sayaç, cepte taşınan mekanik el sayacı ile tavana monte otomatik sensörler arasındaki boşluğu doldurur. Giriş/çıkış yerine yalnızca tek yönlü artış, özel adım ve geçmiş dışa aktarımı gerekiyorsa [online el sayacı](tool:tally-counter) aracımızı kullanın.',
    colFeature: 'Özellik',
    colOnline: 'Bu online araç',
    colClicker: 'Mekanik el sayacı',
    colSensor: 'Sensör veya kamera',
    rows: [
      {
        feature: 'Maliyet',
        online: 'Her tarayıcıda ücretsiz',
        clicker: 'Adet başına yaklaşık 5–25 USD',
        sensor: 'Yüzlerce ila binlerce + kurulum',
      },
      {
        feature: 'Giriş / Çıkış takibi',
        online: 'Ayrı + 1 GİRİŞ ve − 1 ÇIKIŞ düğmeleri',
        clicker: 'Yalnızca yukarı sayar (iki cihaz gerekir)',
        sensor: 'Otomatik çift yönlü ışın veya video',
      },
      {
        feature: 'Canlı veriler',
        online: 'Doluluk, % doluluk, Giriş/Çıkış, Zirve',
        clicker: 'Yalnızca tek toplam rakam',
        sensor: 'Otomatik panolar ve raporlar',
      },
      {
        feature: 'Kurulum süresi',
        online: 'Anında; çevrimdışı çalışır',
        clicker: 'Anında',
        sensor: 'Fiziksel montaj ve kalibrasyon',
      },
      {
        feature: 'Görevli ihtiyacı',
        online: 'Kapıda dokunan bir kişi gerekir',
        clicker: 'Kapıda basan bir kişi gerekir',
        sensor: '7/24 gözetimsiz çalışır',
      },
    ],
  },

  severalGroups: {
    title: 'Birden Fazla Grubu Aynı Anda Saymak',
    body: 'Bu sayfa mekan başına tek bir ortak toplam tutar. Yetişkinler, çocuklar, davetliler veya farklı giriş kapıları için yan yana ayrı sayaçlar ve otomatik genel toplam gerekiyorsa [çoklu sayaç](tool:multi-counter) sayfamıza geçebilirsiniz.',
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Kişi sayacı nedir?',
      answer:
        'Bir alana giren, çıkan ve içeride kalan kişi sayısını takip eden web aracı veya kapı cihazıdır. Bu sayfa kapasite çubuğu ve zirve göstergesiyle birlikte özel + 1 GİRİŞ ve − 1 ÇIKIŞ düğmeleri sunar.',
    },
    {
      question: 'Odaya giren ve çıkan kişileri nasıl sayarım?',
      answer:
        'Maks. Kapasite alanına mekan eşiğinizi yazın, ardından her girişte + 1 GİRİŞ (veya Boşluk) ve her çıkışta − 1 ÇIKIŞ (veya ↓) kullanın. Oturumunuz tarayıcının localStorage belleğinde otomatik saklanır.',
    },
    {
      question: 'Toplam giriş ile mevcut doluluk arasındaki fark nedir?',
      answer:
        'Toplam Giriş tüm oturum boyunca gelen herkesi toplar ve biri çıkınca azalmaz. Mevcut doluluk ise Toplam Giriş değerinden Toplam Çıkış değerini çıkararak şu an içeride kaç kişi bulunduğunu gösterir.',
    },
    {
      question: 'Zirve yoğunluk neyi gösterir?',
      answer:
        'Zirve Yoğunluk, mevcut oturumunuzda aynı anda ulaşılan en yüksek kişi sayısını kaydeder. Ziyaretçiler ayrılmaya başlayıp anlık doluluk düşse bile Sıfırla düğmesine basana kadar en kalabalık anı korur.',
    },
    {
      question: 'Sınıf veya etkinlik yoklaması için kullanabilir miyim?',
      answer:
        'Evet, öğretmenler ve görevliler dersler, seminerler ve toplu etkinliklerde yoklama sayacı olarak sıkça kullanır. Katılımcılar geldikçe + 1 GİRİŞ düğmesine basıp başlangıçta Toplam Giriş veya Zirve Yoğunluk değerini okumanız yeterlidir.',
    },
    {
      question: 'Online kişi sayacı sensörler kadar doğru mu?',
      answer:
        'Manuel bir tarayıcı aracının doğruluğu düğmelere basan kişinin dikkatine bağlıdır. Tek kapıda dikkatli bir görevli girişleri çok net takip eder; tüm gün gözetimsiz çalışan çok kapılı büyük mekanlar ise genelde otomatik sensör kullanır.',
    },
    {
      question: 'Maks. Kapasite alanı mekanın yasal sınırının yerine geçer mi?',
      answer:
        'Hayır, bu sayfa sertifikalı bir kapasite sistemi değildir ve Maks. Kapasite kutusu yalnızca tarayıcınızdaki kişisel görsel ve sesli uyarıdır. Mekanınızın resmi kapasite sınırını her zaman yerel yangın güvenliği ve ilgili kurum kurallarına göre doğrulayın.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

