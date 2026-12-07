// Turkish content for /tr/habit-counter.
// Main search term (aligned with glossary + Google Autocomplete tr/tr): "alışkanlık takipçisi".

export const HABIT_TR = {
  intro:
    'Bu ücretsiz online alışkanlık takipçisi ile düzenli rutinler oluşturabilir, günlük hedeflerinize ulaşabilir ve 14 günlük görünümde ilerlemenizi izleyebilirsiniz. Üyelik gerektirmeyen bu gizli alışkanlık takibi aracı tüm verileri cihazınızda saklar ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir alışkanlık ekleyin, günlük hedef belirleyin ve istikrarlı kalmak için her defasında **+1** düğmesine dokunun ya da [nasıl kullanılır](#how-to-use-the-habit-tracker) bölümüne geçin.',

  whatIs: {
    title: 'Alışkanlık takipçisi nedir?',
    paragraphs: [
      'Basit bir takip aracı, her gün bir rutini tamamlayıp tamamlamadığınızı kaydederek çabanızı görünür kılar. Yazar James Clear bu temel yaklaşımı duvara bir takvim asıp davranışı uyguladığınız her güne çarpı atmak olarak anlatır.',
      'Pek çok liste yalnızca evet veya hayır kutusu sunduğu için birden fazla adımdan oluşan rutinlerde ara ilerlemeyi göstermez. Sayısal takip daha esnektir: günlük çubuğunuz `100%` olana kadar `8` bardak su, `20` sayfa kitap veya `33` günlük zikir tekrarını tek tek kaydedebilirsiniz.',
    ],
  },

  howTo: {
    title: 'Alışkanlık takipçisi nasıl kullanılır?',
    lead: 'Sayfa hemen başlamanız için üç hazır kartla açılır (**Bardak Su** `8`, **Okunan Sayfa** `20` ve **Günlük Zikir / Farkındalık** `33`); bunları kullanabilir veya kendi listenize göre düzenleyebilirsiniz:',
    steps: [
      '**Alışkanlık adını girin:** Üstteki **Yeni Günlük Alışkanlık** kutusuna takip etmek istediğiniz rutini yazın.',
      '**Günlük Hedef belirleyin:** `1` veya üzeri herhangi bir tam sayı seçin (varsayılan `10`).',
      '**+ Alışkanlık Ekle düğmesine tıklayın:** Yeni kart kendi rengi, ilerleme çubuğu ve 14 günlük tablosuyla listenin altına eklenir.',
      '**Gün içinde +1 veya − dokunun:** Her birim tamamlandığında **+1** düğmesine basın (hedefi geçebilirsiniz) veya fazla dokunuşu `0` değerine kadar geri almak için **−** düğmesini kullanın.',
      '**Kartları düzenleyin veya silin:** Adı veya hedefi değiştirmek için **✎** simgesine, birden fazla alışkanlık varken kartı ve geçmişini silmek için **✕** simgesine tıklayın.',
      '**14 günlük tabloyu inceleyin:** Kartın altındaki herhangi bir kutunun üzerine gelerek o günkü tam sayıyı hedefinize kıyasla görün.',
    ],
    screenTitle: 'Ekranda neler görünür?',
    screenLead:
      'Bu alışkanlık takipçisi üzerindeki her kart bugünkü ilerlemenizi ve son geçmişinizi tek bakışta sunar:',
    colItem: 'Öğe',
    colMeaning: 'Ne anlama gelir',
    screenRows: [
      {
        item: 'Bugün x / hedef (%)',
        meaning: 'Bugünkü sayı, günlük hedef ve %100 yolundaki yüzde',
      },
      {
        item: 'İlerleme çubuğu',
        meaning: 'Bugünkü hedefe ne kadar yaklaştığınızı gösteren renkli doluluk',
      },
      {
        item: '✓ Hedef Tamam rozeti',
        meaning: 'Bugünkü sayı hedefe ulaştığında yeşil kart kenarlığıyla görünür',
      },
      {
        item: 'Seri',
        meaning: 'Günlük hedefi tutturduğunuz ardışık yerel gün sayısı (365 güne kadar)',
      },
      {
        item: '14 günlük tablo',
        meaning: 'Son 14 gün: koyu renk = hedef tamam, açık ton = kısmi, gri = sıfır',
      },
      {
        item: '✎ düğmesi',
        meaning: 'Alışkanlık adını veya günlük hedefi satır içinde düzenlemeyi açar',
      },
      {
        item: '✕ düğmesi',
        meaning: 'Onay alarak alışkanlığı ve geçmişini siler (2+ alışkanlık varken)',
      },
      {
        item: '🔊 / 🔇 düğmesi',
        meaning: 'Tıklama seslerini ve hedefe ulaşma zilini açar veya kapatır',
      },
    ],
  },

  streaks: {
    title: 'Seriler nasıl çalışır?',
    paragraphs: [
      'Günlük seri, kaydettiğiniz toplamın günlük hedefinize ulaştığı veya geçtiği ardışık yerel takvim günlerini ölçer. Bugün bir esneklik penceresi olarak açık kalır: dün hedefinizi tutturduysanız ve bugün henüz bitirmediyseniz mevcut seriniz gece yarısına kadar korunur ve bugünkü hedefi tamamladığınız anda bir gün artar.',
      'Önceki bir gün hedefin altında kalırsa (sıfır veya kısmi), kısmi kutucuk 14 günlük tabloda hafif renkli kalsa da aktif seri `0 gün` değerine sıfırlanır. Bir günü kaçırdığınızda James Clear’ın "asla iki kez üst üste kaçırma" ilkesini uygulayarak ertesi gün yeniden başlayın.',
      'Seri hesabı cihaz saatinize göre geriye doğru `365` yerel güne kadar bakar; böylece gün değişimi kendi gece yarınızda gerçekleşir. Kartın altındaki 14 günlük görünüm son emeğinizi her zaman net gösterir ve bugün yanlışlıkla fazladan **+1** bastıysanız geçmiş günleri bozmadan **−** ile düzeltebilirsiniz.',
    ],
  },

  ideas: {
    title: 'Takip edilebilecek alışkanlıklar ve günlük hedef fikirleri',
    lead: 'Hangi alışkanlıkları izleyeceğinizi seçerken ekranı doldurmak yerine üç veya dört gerçekçi rutinle başlamak en iyi sonucu verir. İyi alışkanlıklar saniyeler içinde işaretlenebilen net sayılara sahiptir; şınav veya squat gibi setli ve dinlenme süreli hedefler için bu sayfayı [tekrar sayacı](tool:rep-counter) aracımızla birlikte kullanabilirsiniz:',
    colHabit: 'Alışkanlık',
    colGoal: 'Örnek günlük hedef',
    rows: [
      { habit: 'Bardak su', goal: '8 bardak' },
      { habit: 'Okunan sayfa', goal: '20 sayfa' },
      { habit: 'Adım (bin cinsinden)', goal: '8 (8.000 adım için)' },
      { habit: 'Şınav', goal: '30 tekrar' },
      { habit: 'Meditasyon dakikası', goal: '10 dakika' },
      { habit: 'Temiz gün (bırakma takibi)', goal: 'Günde 1 işaret' },
    ],
    closingParagraphs: [
      'Yoğun hafta içi günlerde bile tamamlayabileceğiniz kadar küçük bir günlük hedef seçin; ulaşılabilir bir hedefi her gün tutturmak, haftada iki gün atlanan büyük hedeflerden daha güçlü bir ivme oluşturur. İlk üç kartı **✎** ile hemen özelleştirebilir, istemediklerinizi en az bir kart kalacak şekilde **✕** ile silebilir ve zamanla **+ Alışkanlık Ekle** ile yeni rutinler ekleyebilirsiniz.',
      'Birkaç küçük sağlıklı alışkanlığı tek bir kişisel odakla birleştirmek günlük takibi hızlı ve sürdürülebilir tutar. Bu sayfanın yalnızca genel bilgilendirme ve kişisel sayım aracı olduğunu, tıbbi tavsiye veya klinik destek yerine geçmediğini unutmayın. Hazır zikirler ve 33/99/100 turları için [zikirmatik](tool:tasbih-counter) aracımızı açabilirsiniz.',
    ],
  },

  cadence: {
    title: 'Günlük, haftalık veya aylık takip',
    paragraphs: [
      'Alışkanlık takipçisi araçları arasında bu sayfa, her gece yarısı sıfırlanan günlük rutinler için özel olarak tasarlanmıştır. Dahili haftalık program düğmeleri, aylık görünüm veya yıllık grafik içermez.',
      'Haftalık bir hedef (örneğin haftada üç kez koşmak) veya 30 günlük kişisel bir meydan okuma izliyorsanız iki kolay yöntem vardır: haftalık toplamı yediye bölerek küçük bir günlük hedef oluşturabilir ya da etkinliği yaptığınız günlerde `1` işaretleyip son iki haftada kaç kutu doldurduğunuzu 14 günlük tablodan görebilirsiniz.',
    ],
  },

  comparison: {
    title: 'Online araç, telefon uygulamaları ve kağıt çizelgeler',
    lead: 'Mobil alışkanlık uygulamaları, basılı çizelgeler ve tarayıcı sayaçları kolaylık ile gizlilik arasında farklı dengeler kurar. Bu sayfa herhangi bir tarayıcıda üyeliksiz çalışırken telefon uygulamaları bildirim ekler, basılı çizelge ise masanızda tamamen çevrimdışı kalır:',
    colFeature: 'Özellik',
    colPage: 'Bu sayfa',
    colApps: 'Telefon uygulamaları',
    colPaper: 'Kağıt veya PDF',
    colNotion: 'Notion veya tablo',
    rows: [
      {
        feature: 'Üyelik',
        page: 'Yok',
        apps: 'Genellikle gerekir',
        paper: 'Yok',
        notion: 'Hesap gerekir',
      },
      {
        feature: 'Hatırlatıcılar',
        page: 'Yok',
        apps: 'Anlık bildirimler',
        paper: 'Yok',
        notion: 'Elle veya ücretli eklenti',
      },
      {
        feature: 'Cihaz eşitleme',
        page: 'Yalnızca bu tarayıcı',
        apps: 'Cihazlar arası bulut',
        paper: 'Yalnızca fiziksel sayfa',
        notion: 'Bulut eşitleme',
      },
      {
        feature: 'Gizlilik',
        page: 'Tarayıcıda yerel kayıt',
        apps: 'Uygulama sunucularında',
        paper: 'Kağıtta kalır',
        notion: 'Bulut çalışma alanında',
      },
    ],
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Alışkanlık verilerim gizli kalıyor mu?',
      answer:
        'Evet, tüm alışkanlıklar, günlük sayımlar ve ses tercihi hesap açmadan ve sunucuya gönderilmeden yalnızca mevcut tarayıcınızın localStorage alanında saklanır. Site verilerini veya çerezleri temizlerseniz kayıtlı alışkanlıklarınızın ve geçmişinizin silineceğini unutmayın.',
    },
    {
      question: 'Alışkanlıklarım telefon ve bilgisayar arasında eşitlenir mi?',
      answer:
        'Hayır, bu sayfada bulut hesabı veya cihazlar arası senkronizasyon yoktur. Her tarayıcı kendi listesini yerel olarak tutar; bu nedenle günlük kontrol için en sık kullandığınız cihazı seçin.',
    },
    {
      question: 'Bir günü kaçırırsam serime ne olur?',
      answer:
        'Önceki tam bir günü kaçırmak (veya günlük hedefin altında kalmak) zinciri kırar ve görünen seriyi 0 gün yapar; ancak geçmiş sayılar 14 günlük tabloda renkli kalır. James Clear’ın asla iki kez kaçırma ilkesiyle ertesi gün hemen devam edin.',
    },
    {
      question: 'Bırakma veya temiz gün sayacı olarak kullanabilir miyim?',
      answer:
        'Evet, Günlük Hedef değeri 1 olan bir alışkanlık ekleyip her gün +1 dokunabilirsiniz. Seri göstergesi yerel olarak kaydedilen ardışık günleri gösterir; ancak bu sayfanın yalnızca genel bilgilendirme ve kişisel sayım aracı olduğunu, tıbbi tavsiye veya klinik destek olmadığını unutmayın.',
    },
    {
      question: 'Bir alışkanlığın günlük hedefini sonradan değiştirebilir miyim?',
      answer:
        'Evet, herhangi bir karttaki ✎ simgesine tıklayın, hedef sayısını güncelleyin ve Kaydet düğmesine basın. Geçmiş günlük sayımlarınız korunur ve hem seri hem 14 günlük görünüm yeni hedefe göre anında yeniden hesaplanır.',
    },
    {
      question: 'Aynı anda kaç alışkanlık takip edebilirim?',
      answer:
        'Araçta sabit bir üst sınır yoktur (yalnızca son kart silinemediği için en az bir alışkanlık kalır). Çoğu kişi yeni kart eklemeden önce üç veya dört günlük hedefle başladığında daha istikrarlı ilerler.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

