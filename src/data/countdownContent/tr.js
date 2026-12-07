// Turkish content for /tr/countdown-timer.
// Main search term (verified via Google Autocomplete tr/tr): "geri sayım sayacı".

export const COUNTDOWN_TR = {
  intro:
    'Bu ücretsiz online geri sayım sayacı ile bir saniyeden doksan dokuz saatin üzerine kadar tüm süreleri doğrudan tarayıcınızda takip edebilirsiniz. Kayıt gerektirmeyen bu hafif zamanlayıcı, son seçtiğiniz süreyi ve alarm tercihini yerel olarak saklar ve ilk ziyaretinizden sonra çevrimdışı da çalışır.',
  intent:
    'Bir hazır süre seçin veya kendi sürenizi yazın, ardından **Başlat** düğmesine ya da <kbd>Boşluk</kbd> tuşuna basarak alarmı başlatın veya doğrudan [nasıl kullanılacağına](#how-to-use-the-countdown-timer) geçin.',

  howTo: {
    title: 'Geri Sayım Sayacı Nasıl Kullanılır?',
    lead: 'İster hazır bir düğmeye tıklayın ister kendi sürenizi girin, yukarıdaki kartta geri sayım kurmak sadece birkaç saniye sürer:',
    steps: [
      '**Hazır süre seçin veya özel uzunluk girin:** Üstteki yedi hazır düğmeden birine (**1 dk** ile **45 dk** arası, varsayılan `05:00`) tıklayın ya da alttaki **Saat**, **Dk** ve **Sn** kutularına değer yazın.',
      '**Özel süreyi onaylayın:** Seçtiğiniz sürenin kadrana yansıması için **Özel Süreyi Ayarla** düğmesine tıklayın.',
      '**Sayacı başlatın:** **▶ Başlat** düğmesine tıklayın veya <kbd>Boşluk</kbd> tuşuna basın; saniyeler azaldıkça dairesel halka pürüzsüz biçimde küçülür.',
      '**İstediğiniz an duraklatın veya devam edin:** Kalan süreyi bekletmek için **⏸ Duraklat** düğmesine ya da <kbd>Boşluk</kbd> tuşuna basın; aynı saniyeden sürdürmek için tekrar basın.',
      '**Çalışırken süre ekleyin:** Aktif bir sayacı durdurmadan altmış saniye eklemek için **+1 dk** düğmesine tıklayın (duraklatıldığında veya süre dolduğunda da çalışır).',
      '**Sıfırlayın veya sıfırda tamamlayın:** Ayarladığınız süreye dönmek için **Sıfırla** düğmesine tıklayın veya <kbd>R</kbd> tuşuna basın. `00:00` olduğunda halka yeşile döner, kart yanıp söner, **Süre Doldu!** yazısı belirir, mobil cihazlar titrer ve **Alarm Açık** etkinse sesli uyarı çalar.',
    ],
  },

  shortcuts: {
    heading: 'Klavye Kısayolları',
    lead: 'Fareye dokunmadan sayacı yönetin (bir sayı kutusuna yazarken kısayollar otomatik olarak devre dışı kalır):',
    colKey: 'Tuş',
    colAction: 'İşlem',
    rows: [
      { key: 'Boşluk', action: 'Geri sayımı başlatır veya duraklatır' },
      { key: 'R', action: 'Seçili süreye geri sıfırlar' },
      { key: 'F', action: 'Tam ekran görünümünü açar/kapatır (Esc ile çıkılır)' },
    ],
  },

  presets: {
    title: 'Hazır Süreler: 1 ile 45 Dakika Arası Zamanlayıcılar',
    lead: 'Mutfakta, ders çalışırken veya sınıf etkinliklerinde sık kullanılan süreleri yeniden yazmamanız için üst çubukta yedi tek tık düğmesi bulunur:',
    colPreset: 'Hazır Süre',
    colGoodFor: 'Kullanım Alanı',
    rows: [
      {
        preset: '1 dakikalık sayaç (1 dk)',
        goodFor: 'Kısa masa toparlama, hızlı soru-cevap turu veya bir dakikalık beyin fırtınası',
      },
      {
        preset: '3 dakikalık sayaç (3 dk)',
        goodFor: 'Yeşil veya siyah çay demleme, rafadan yumurta ya da kısa konuşma alıştırması',
      },
      {
        preset: '5 dakikalık sayaç (5 dk Mola)',
        goodFor: 'Kısa ekran molası, sınıf içi geçiş veya hızlı düzenleme',
      },
      {
        preset: '10 dakikalık sayaç (10 dk)',
        goodFor: 'Ders başlangıcı ısınma etkinliği, kısa okuma oturumu veya kısık ateşte pişirme',
      },
      {
        preset: '15 dakikalık sayaç (15 dk)',
        goodFor: 'Günlük ekip toplantısı, odaklı temizlik bloğu veya kısa deneme testi',
      },
      {
        preset: '25 dakikalık sayaç (25 dk Odak)',
        goodFor: 'Standart çalışma bloğu, derin ders oturumu veya yazı seansı',
      },
      {
        preset: '45 dakikalık sayaç (45 dk)',
        goodFor: 'Tam ders saati, atölye bölümü veya uzun prova bloğu',
      },
    ],
    closing:
      'Seçili her hazır düğme mavi renkle vurgulanır ve yüklü süreyi net biçimde görmeniz için alttaki **Saat**, **Dk** ve **Sn** kutularını otomatik doldurur. Başka bir hazır süreye tıklamak çalışan geri sayımı anında sıfırlar ve yeni göreve temiz bir başlangıç yapmanızı sağlar.',
  },

  custom: {
    title: 'İstediğiniz Uzunlukta Özel Süre Ayarlayın',
    paragraphs: [
      'Hazır düğmeler planınıza uymadığında, alttaki satırı saniye hassasiyetli özel zamanlayıcı olarak kullanabilirsiniz. **Saat** kutusu `0` ile `99`, **Dk** kutusu `0` ile `999` ve **Sn** kutusu `0` ile `59` arasındaki değerleri kabul eder; bir saatin altındaki süreler `MM:SS`, daha uzun süreler ise otomatik olarak `HH:MM:SS` biçiminde görünür.',
      'İki hızlı örnek verelim. 20 dakikalık (veya 30 dakikalık) bir zamanlayıcı için **Saat** kutusunu `0` bırakın, **Dk** kutusuna `20` (veya `30`) yazın, **Sn** kutusunu `0` tutun ve **Özel Süreyi Ayarla** düğmesine tıklayın. 1 saatlik veya 1 saat 30 dakikalık bir sınav bloğu için **Saat** kutusuna `1`, **Dk** kutusuna `0` ya da `30`, **Sn** kutusuna `0` yazıp önce **Özel Süreyi Ayarla**, sonra **▶ Başlat** düğmesine tıklayın.',
      '**Özel Süreyi Ayarla** ile belirlediğiniz her süre tarayıcı belleğine otomatik olarak kaydedilir; sayfaya yeniden döndüğünüzde aynı başlangıç değeri tekrar yazmanıza gerek kalmadan hazır gelir. Esneme veya sunum slaytı için `45` saniyelik kısa bir aralık gerekiyorsa **Saat** ve **Dk** kutularını `0` bırakın, **Sn** kutusuna `45` yazın, **Özel Süreyi Ayarla** düğmesine tıklayın ve hemen başlamak için <kbd>Boşluk</kbd> tuşuna basın.',
    ],
  },

  visual: {
    title: 'Görsel Zamanlayıcı: İlerleme Halkası ve Tam Ekran',
    lead: 'Net bir görsel zamanlayıcı, odanın diğer ucundan bile küçük rakamlara gözünüzü kısmadan kalan süreyi anlamanızı sağlar. Canlı sayaç geriye doğru işlerken rakamların etrafındaki mavi halka kalan süreyle orantılı olarak küçülür ve sınıflar, atölyeler ve toplantılar için kolayca takip edilen bir gösterge sunar:',
    items: [
      '**Dairesel ilerleme halkası:** Doludan boşa pürüzsüz biçimde azalır ve sıfırda parlak yeşile dönerek **Süre Doldu!** uyarısını gösterir.',
      '**Tam ekran modu (F):** Alt formu gizleyerek halkayı ve rakamları tüm monitöre veya projektöre yayar; böylece öğrenciler ve konuşmacılar yalnızca kadrana ve ana düğmelere odaklanır.',
      '**Ekranı açık tutma (Ekran):** Desteklenen tarayıcılarda Screen Wake Lock özelliğini kullanarak telefon, tablet ve dizüstü bilgisayarların sunum veya etkinlik ortasında kararmasını önler.',
      '**Açık ve koyu temada yüksek okunabilirlik:** Yüksek kontrastlı rakamlar akıllı tahtalarda ve paylaşılan ekranlarda her saniyenin net görünmesini sağlar.',
    ],
    closingParagraphs: [
      'Geri sayımı projektöre yansıtmak için sağ üst köşedeki tam ekran simgesine tıklamanız (veya <kbd>F</kbd> tuşuna basmanız) yeterlidir; tekrar <kbd>F</kbd> ya da <kbd>Esc</kbd> tuşuna bastığınızda normal sayfaya dönersiniz.',
      'Sınıflarda, eğitimlerde veya toplantı odalarında yavaşça küçülen geniş bir halka, herkesin sık sık kaç dakika kaldığını sormadan temposunu sakin biçimde ayarlamasına yardımcı olur. Bir tartışma biraz uzarsa tam ekrandan çıkmadan doğrudan **+1 dk** düğmesine basarak akışı bölmeden altmış saniye ekleyebilirsiniz. Üst çubuktaki açık/koyu tema anahtarı ise aydınlık sınıflara veya loş salonlara göre arka sıradan bile net görüş sağlar.',
    ],
  },

  pomodoro: {
    title: 'Pomodoro İçin 25 ve 5 Dakikalık Hazır Süreleri Kullanın',
    paragraphs: [
      'Yerleşik **25 dk Odak** ve **5 dk Mola** düğmeleri, ek ayar yapmadan klasik Pomodoro tekniğini uygulamanızı kolaylaştırır. 1980lerin sonunda Francesco Cirillo tarafından geliştirilen Pomodoro Tekniği, tek bir göreve yirmi beş dakika odaklanmayı beş dakikalık kısa molayla eşleştirir ve dört tur tamamlandığında daha uzun bir mola önerir.',
      'Sessiz bir odak veya ders zamanlayıcısı olarak **25 dk Odak** düğmesine tıklayın, sıfırda alarmın çalmasını bekleyin ve sonraki tura geçmeden önce **5 dk Mola** düğmesine basın. Araç turları otomatik ilerletmediği için her tıklama görevler arasında temiz bir geçiş sağlar; gün boyunca tamamladığınız odak bloklarını [online alışkanlık takipçisi](tool:habit-counter) sayfamızla kaydedebilirsiniz.',
    ],
  },

  vsStopwatch: {
    title: 'Geri Sayım Sayacı ve Kronometre Farkı',
    lead: 'Geri sayım sayacı belirlenen bir süreden sıfıra doğru inerek bitişte uyarı verirken, kronometre sıfırdan başlayıp ileri doğru sayarak geçen süreyi ölçer. Sabit bir zaman sınırınız mı yoksa ucu açık bir ölçümünüz mü olduğuna göre uygun aracı seçin:',
    colFeature: 'Özellik',
    colCountdown: 'Geri Sayım Sayacı',
    colStopwatch: 'Kronometre',
    rows: [
      {
        feature: 'Yön',
        countdown: 'Belirlenen süreden 00:00 değerine geri sayar',
        stopwatch: '00:00 değerinden ileri doğru süresiz sayar',
      },
      {
        feature: 'Bitiş uyarısı',
        countdown: 'Sıfırda alarm, parlama, yeşil halka ve titreşim',
        stopwatch: 'Siz manuel olarak durdurana kadar çalışır',
      },
      {
        feature: 'Canlı müdahale',
        countdown: '+1 dk çalışırken süre ekler',
        stopwatch: 'Sınırsız tur zamanı kaydeder',
      },
      {
        feature: 'En uygun alan',
        countdown: 'Yemek pişirme, ders blokları, toplantılar, süreli sınavlar',
        stopwatch: 'Yarışlar, antrenmanlar, toplam görev süresi ölçümü',
      },
    ],
    closing:
      'Alarm için geri saymak yerine salise hassasiyetinde ileri saymanız ve tur süreleri kaydetmeniz gerektiğinde [online kronometre](tool:stopwatch) aracımıza geçebilirsiniz.',
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Başka bir sekmeye geçersem alarm çalar mı?',
      answer:
        'Sayaç kalan süreyi sistem saatiyle (Date.now()) karşılaştırır, bu yüzden tarayıcı arka plandaki sekmeleri yavaşlatsa bile saniyeler doğru kalır. Ancak bazı tarayıcılar ve mobil cihazlar etkin olmayan sekmelerde veya kilitli ekranlarda web sesini duraklatabildiğinden, alarmı duymanız gerekiyorsa bu sekmeyi açık ve Alarm Açık seçeneğini etkin tutun.',
    },
    {
      question: 'Sayaç çalışırken süre ekleyebilir miyim?',
      answer:
        'Evet, geri sayım devam ederken Başlat düğmesinin yanındaki +1 dk düğmesine istediğiniz an tıklayarak sayacı duraklatmadan canlı olarak altmış saniye ekleyebilirsiniz. +1 dk düğmesi duraklatılmışken veya süre sıfıra ulaştıktan sonra da çalışır.',
    },
    {
      question: 'Ayarlayabileceğim en uzun süre nedir?',
      answer:
        'Saat kutusu en fazla 99, Dk kutusu en fazla 999 ve Sn kutusu en fazla 59 değerini kabul eder; böylece 99:59:59 değerine kadar standart süreler (59 üzeri dakika girerseniz daha da uzun süreler) ayarlayabilirsiniz. Geçerli en kısa süre 1 saniyedir.',
    },
    {
      question: 'Gelecekteki bir takvim tarihine geri sayım yapabilir miyim?',
      answer:
        'Hayır, bu sayfa gelecekteki bir tatil veya takvim gününe değil sabit bir süreye (örneğin 15 dakika veya 2 saat) geri sayım yapar. İstediğiniz saat, dakika ve saniyeyi girin; kadran sıfıra ulaştığında uyarı devreye girer.',
    },
    {
      question: 'Alarm sesini kapatabilir miyim?',
      answer:
        'Evet, üst çubuktaki 🔊 Alarm Açık düğmesine tıklayarak 🔇 Sessiz moduna geçebilirsiniz; seçiminiz tarayıcıda otomatik saklanır. Sessiz modda bile süre sıfıra indiğinde halka yeşile döner, kenarlık yanıp söner, Süre Doldu! yazısı görünür ve destekleyen mobil cihazlarda titreşim çalışır.',
    },
    {
      question: 'Uzun bir geri sayım sırasında ekranım kapanır mı?',
      answer:
        'Tarayıcınız Screen Wake Lock desteklediğinde üst çubukta görünen ☀ Ekran düğmesine tıklayarak ☀ Açık durumuna geçirebilir ve uzun toplantı, antrenman veya ders bloklarında ekranın açık kalmasını sağlayabilirsiniz. Kilidi bırakmak için tekrar tıklamanız yeterlidir.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

