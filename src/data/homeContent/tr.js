export const TR_HOME_CONTENT = {
  spaceKey: 'Boşluk',
  intro:
    'Doğrudan tarayıcınızda sayı eklemek, çıkarmak ve toplamları takip etmek için bu ücretsiz sayı sayacı aracını kullanın. Kayıt gerektirmez, cihazınıza otomatik kaydeder ve ilk ziyaretten sonra çevrimdışı çalışır.',
  intentBefore: 'Artırmak için',
  intentMid1: 'düğmesine veya',
  intentMid2: 'tuşuna basın, azaltmak için',
  intentMid3: 'tuşunu kullanın ya da',
  intentLinkText: 'nasıl kullanıldığına geçin',

  whatIs: {
    title: 'Online sayı sayacı nedir?',
    paragraphs: [
      'Sayı sayacı, bir düğmeye veya tuşa her bastığınızda anlık toplamı güncelleyen dijital bir araçtır. Kafadan saymak ya da kağıda çizik atmak yerine tek dokunuşla ekranda net bir toplam görürsünüz.',
      'Yalnızca birer birer artıran ve sıfırlama düğmesiyle her şeyi silen mekanik el sayaçlarının aksine dijital sayaç tam kontrol sunar. Hataları düzeltmek için geri alabilir, istediğiniz başlangıç değerine atlayabilir, adım boyutunu değiştirebilir ve oturum geçmişini inceleyebilirsiniz.',
    ],
  },

  howTo: {
    title: 'Sayı sayacı nasıl kullanılır?',
    lead: 'Tüm temel kontroller yukarıdaki kartın içinde olduğundan bu sayı sayacı birkaç saniyede kullanıma hazırdır. Toplamı güncellemek veya ayarları değiştirmek için şu adımları izleyin:',
    steps: [
      {
        lead: 'Artırın:',
        body: 'Bir adım eklemek için mavi + düğmesine tıklayın veya Boşluk, ↑, →, + ya da = tuşuna basın.',
      },
      {
        lead: 'Azaltın:',
        body: 'Bir adım çıkarmak için − düğmesine tıklayın veya ↓, ←, - ya da _ tuşuna basın.',
      },
      {
        lead: 'Başlangıç sayısı belirleyin:',
        body: 'Ekrandaki büyük sayıya tıklayın, herhangi bir tam sayı yazın ve anında geçmek için Enter tuşuna basın. Sıfırla düğmesinin hangi sayıya döneceğini belirlemek için Ayarlar (dişli simgesi) içinden Başlangıç değeri alanını düzenleyin.',
      },
      {
        lead: 'Adım boyutu seçin:',
        body: 'Adım çubuğundan +1, +5, +10 veya +100 seçin ya da herhangi bir pozitif tam sayı girmek için + Özel düğmesine tıklayın.',
      },
      {
        lead: 'Hedef koyun:',
        body: '33, 99, 100, 1000 veya özel bir hedef seçmek için sayının üzerindeki Hedef etiketine tıklayın. Hem alt hem üst sınır koymak için Ayarlar menüsünü açın.',
      },
      {
        lead: 'Geri alın veya sıfırlayın:',
        body: '50 adıma kadar geri almak için U veya Ctrl+Z, ileri almak için Ctrl+Y, başlangıç değerine dönmek için R tuşunu (veya Sıfırla düğmesini) kullanın.',
      },
    ],
  },

  shortcuts: {
    heading: 'Klavye kısayolları',
    colKey: 'Tuş',
    colAction: 'İşlem',
    rows: [
      { keys: 'Boşluk, ↑, →, +, =', action: 'Bir adım artırır' },
      { keys: '↓, ←, -, _', action: 'Bir adım azaltır' },
      { keys: 'U veya Ctrl+Z (Cmd+Z)', action: 'Son değişikliği geri alır (50 adım)' },
      { keys: 'Ctrl+Y veya Ctrl+Shift+Z', action: 'Geri alınan işlemi ileri alır (50 adım)' },
      { keys: 'R', action: 'Başlangıç değerine sıfırlar' },
      { keys: 'F', action: 'Tam ekranı açar veya kapatır (Esc çıkar)' },
      { keys: 'Ctrl+K (Cmd+K)', action: 'Hızlı araç araması' },
    ],
    note: 'Bir metin alanına yazarken veya bir pencere açtığınızda klavye kısayolları otomatik duraklatılır.',
  },

  countUpDown: {
    title: 'Artırma, azaltma ve sıfırlama',
    lead: 'Her sayım farklı hızda ilerler; bu yüzden hem adım miktarını hem de sıfırlama davranışını doğrudan bu sayfada ayarlayabilirsiniz. Yanlışlıkla silmeyi önlemek için Sıfırlamadan önce onayla seçeneği Ayarlar içinde varsayılan olarak açıktır ve tek tıkla sıfırlamak isterseniz kapatabilirsiniz.',
    boxes: [
      {
        title: 'Başlangıç değeri belirleme',
        body: 'Bir sayı sayacı sizi sıfırdan başlamaya zorlamamalıdır. Büyük rakama tıklayarak oturum ortasında istediğiniz tam sayıya atlayabilir, Ayarlar içindeki Başlangıç değeri ile Sıfırla düğmesinin döneceği sayıyı belirleyebilirsiniz. Bu özellik, 250’de kalan bir stok sayımına devam ederken veya 50’den geriye sayarken işinizi kolaylaştırır.',
      },
      {
        title: 'Özel adımlar: +1, +5, +10, +100',
        body: 'Ürünler paket halinde geldiğinde adım boyutunu artırmak toplu sayımı hızlandırır. Örneğin her depo kolisinde 10 adet varsa alt çubuktan +10 seçin; her dokunuşta 10, 20, 30 ve 40 şeklinde ilerler. 12 veya 24 adetlik koliler için + Özel düğmesine tıklayıp 1’den büyük istediğiniz tam sayıyı girin.',
      },
      {
        title: 'Hedef uyarıları',
        body: 'Hedef açıldığında sayının altında alt sınır, tamamlanma yüzdesi ve hedefi gösteren bir ilerleme çubuğu belirir. Hedefe ulaşıldığında sayım durur; yeşil parlama, konfeti, tamamlama sesi (ses açıksa), telefon titreşimi ve sesli okuma açıksa sesli uyarı devreye girer.',
      },
    ],
  },

  features: {
    title: 'Dijital sayaç özellikleri',
    lead: 'Artırma ve azaltmanın ötesinde bu ücretsiz sayaç; düzenleme, geçmiş takibi ve görünüm seçeneklerini tek bir sade ekranda toplar.',
    multi: {
      title: 'Birden fazla kayıtlı sayaç',
      beforeLink:
        'Adlandırılmış toplamlar oluşturmak veya hazır şablonları (su, egzersiz, stok kolisi, okuma veya tesbih) yüklemek için üstteki Sayaçlar düğmesine tıklayın. Kayıtlı listeleri istediğiniz zaman yeniden adlandırabilir, çoğaltabilir, arayabilir, sıralayabilir ve aralarında geçiş yapabilirsiniz. Canlı Genel Toplam ile aynı ekranda 2 ila 12 sayacı yan yana takip etmek için',
      linkText: 'çoklu sayaç ızgarası aracımızı',
      afterLink: ' açın.',
    },
    history: {
      title: 'Geçmiş, yer imleri ve dışa aktarma',
      bullets: [
        {
          lead: 'Etkinlik kaydı ve istatistikler:',
          body: 'En fazla 500 kaydı, en yüksek değeri, net değişimi, toplam etkinliği ve dakikadaki sayım hızını görmek için Geçmiş penceresini açın.',
        },
        {
          lead: 'Grafikler ve sabit notlar:',
          body: '24 saatlik yoğunluk haritasını, 7 günlük veya 4 haftalık grafikleri inceleyin ve zaman damgalı notlar (örneğin Parti #2) sabitleyin.',
        },
        {
          lead: 'Dışa aktarma ve paylaşım:',
          body: 'Geçmiş içinden CSV, Excel (.xls) veya yazdırılabilir PDF raporu indirin, Paylaş üzerinden PNG kartı ya da bağlantı alın veya Sayaçlar içinden tüm sayaçları JSON olarak yedekleyin.',
        },
      ],
    },
    autosave: {
      title: 'Otomatik kayıt ve çevrimdışı kullanım',
      beforeCode: 'Bu site sayaçlarınızı, ayarlarınızı, geri alma geçmişinizi ve kayıtlarınızı tarayıcınızın',
      afterCode:
        'alanına kaydeder ve aynı tarayıcıdaki açık sekmeler arasında eşzamanlar. Bulut hesabına hiçbir veri yüklenmez; sayfayı yenileseniz veya kapatsanız da toplamlarınız korunur. Veriler tarayıcıda tutulduğu için gizli pencere kapatıldığında veya site verileri silindiğinde temizlenir; ilk ziyaretinizden sonra tarayıcı önbelleği uygulamayı çevrimdışı kullanım için saklar.',
    },
    display: {
      title: 'Tam ekran, ses ve koyu mod',
      bullets: [
        {
          lead: 'Tam ekran dokunma modu:',
          body: 'Dijital sayacı büyütmek için F tuşuna basın ve artırmak için ekran alanının herhangi bir yerine dokunun.',
        },
        {
          lead: 'Ses, sesli okuma ve sesli komut:',
          body: 'Dört yerleşik tıklama sesinden birini (Yumuşak, Mekanik, Ahşap, Dijital), sayıyı sesli okumayı, mobil titreşimi veya desteklenen tarayıcılarda sesli komutları açabilirsiniz.',
        },
        {
          lead: 'Temalar, ekranı açık tutma ve yerleştirme:',
          body: 'Açık veya koyu moda geçin, 10 temadan ya da özel renklerden seçin, rakam boyutunu ayarlayın (K ile ÇB arası veya Otomatik), Ekranı açık tut seçeneğini açın veya Göm üzerinden iframe kodu kopyalayın.',
        },
      ],
    },
  },

  useCases: {
    title: 'Bu sayaç ile neler sayabilirsiniz?',
    lead: 'Sayı sayacı, hızlı bir toplamın kağıt notlardan daha güvenilir olduğu hemen her rutine uyar. İster masaüstünde ister telefonda sayım yapın, doğru aracı seçmek rakamlarınızı hatasız tutar.',
    colUse: 'Kullanım',
    colExample: 'Örnek',
    colTool: 'En uygun araç',
    rows: [
      {
        use: 'Stok kontrolü',
        example: 'Sabit notlar ve CSV aktarımı ile +5 veya +10 koli sayımı',
        tool: 'Bu sayfa',
        isThisPage: true,
      },
      {
        use: 'Ders ve okuma',
        example: 'Okunan sayfa, bilgi kartı veya çözülen soru takibi',
        tool: 'Bu sayfa',
        isThisPage: true,
      },
      {
        use: 'Giriş ve kapasite',
        example: 'Mekan kapasitesine göre giriş ve çıkış takibi',
        tool: 'Kişi Sayacı',
        isThisPage: false,
      },
      {
        use: 'Oyun ve maçlar',
        example: 'Takım puanlarını yan yana tutma (+1, +2, +3)',
        tool: 'Skor Sayacı',
        isThisPage: false,
      },
      {
        use: 'Zamanlı aralıklar',
        example: 'Dokunmadan sabit aralıkla otomatik artırma',
        tool: 'Otomatik Sayaç',
        isThisPage: false,
      },
      {
        use: 'Antrenman setleri',
        example: 'Otomatik dinlenme sayacıyla tekrar ve set takibi',
        tool: 'Tekrar Sayacı',
        isThisPage: false,
      },
    ],
  },

  comparison: {
    title: 'Dijital sayı sayacı vs mekanik el sayacı',
    beforeLink:
      'Tarayıcı tabanlı bir sayaç, fiziksel yaylı düğme yerine geri alma, özel adımlar ve kayıtlı geçmiş sunar. Hızlı sekmeli geniş bir dokunma alanı arıyorsanız',
    linkText: 'online el sayacı aracımızı',
    afterLink: ' deneyebilirsiniz.',
    colFeature: 'Özellik',
    colOnline: 'Online sayaç',
    colHandheld: 'Mekanik el sayacı',
    rows: [
      {
        feature: 'Artırma ve azaltma',
        online: 'Ekleme, çıkarma, negatif sayılar, 50 adımlı geri ve ileri alma',
        handheld: 'Yalnızca +1 artırır; geri alma yok',
      },
      {
        feature: 'Özel adımlar',
        online: '+1, +5, +10, +100 veya istediğiniz pozitif tam sayı',
        handheld: 'Her basışta sabit +1',
      },
      {
        feature: 'Birden çok toplam',
        online: 'Birçok kayıtlı listeyi adlandırın, arayın ve değiştirin',
        handheld: 'Her toplam için ayrı fiziksel sayaç',
      },
      {
        feature: 'Hedef uyarıları',
        online: 'İlerleme çubuğu, parlama, konfeti, ses ve titreşim',
        handheld: 'Yok',
      },
      {
        feature: 'Geçmiş ve dışa aktarma',
        online: '500 kayıt, notlar, grafikler, CSV, Excel, PDF ve JSON',
        handheld: 'Yok (sıfırlama her şeyi siler)',
      },
      {
        feature: 'Donanım',
        online: 'Her telefon, tablet veya bilgisayar; çevrimdışı çalışır',
        handheld: 'Pilsiz; mekanik yaylı yapı',
      },
    ],
  },

  whichCounter: {
    title: 'Hangi sayacı seçmelisiniz?',
    lead: 'Her dokunuşun pratik kalması için sayılarınızın değişim şekline uygun aracı seçin.',
    colNeed: 'İhtiyaç',
    colTool: 'Araç',
    rows: [
      {
        need: 'Adım, hedef, geçmiş ve dışa aktarma ile manuel artırma/azaltma',
        tool: 'Bu sayfa',
        isThisPage: true,
      },
      {
        need: '0,1 sn ile 60 sn arasında eller serbest otomatik sayım',
        tool: 'Otomatik Sayaç (aşağıda)',
        isThisPage: false,
      },
      {
        need: 'Alarmlı belirli süre geri sayımı',
        tool: 'Geri Sayım Sayacı (aşağıda)',
        isThisPage: false,
      },
      {
        need: 'Canlı CPS hızıyla fare tıklaması veya dokunma sayma',
        tool: 'Tıklama Sayacı (aşağıda)',
        isThisPage: false,
      },
    ],
  },

  faqTitle: 'Sık sorulan sorular',
  faqs: [
    {
      question: 'Sayı sayacı nedir?',
      answer:
        'Tıkladığınızda veya tuşlara bastığınızda değer ekleyip çıkararak anlık toplamı tutan dijital bir araçtır. Kağıt çetelelerinin yerini anında güncelleme, özel adım boyutları, geri alma desteği ve dışa aktarılabilir kayıtlarla alır.',
    },
    {
      question: 'İnternette kullanılacak en iyi sayaç hangisidir?',
      answer:
        'Doğru seçenek yapacağınız işe bağlıdır. Özel adım, hedef, kayıtlı listeler ve CSV veya JSON aktarımıyla esnek manuel sayım için bu sayfa ücretsiz ve kayıtsız çalışır; maç skoru, kapı kapasitesi veya zamanlı aralıklar için aşağıdan ilgili aracı seçin.',
    },
    {
      question: 'Aynı anda kaç sayaç kullanabilirim?',
      answer:
        'Bu sayfadaki Sayaçlar panelinden tarayıcı depolamasının izin verdiği kadar ayrı sayaç oluşturup aralarında geçiş yapabilirsiniz (JSON geri yükleme tek seferde en fazla 100 sayaç aktarır). 2 ila 12 toplamı aynı ekranda yan yana görmek için Çoklu Sayaç aracını açın.',
    },
    {
      question: 'Tarayıcıyı kapatırsam sayımım kaybolur mu?',
      answer:
        'Hayır, toplamlarınız, ayarlarınız ve etkinlik kayıtlarınız otomatik olarak tarayıcının localStorage alanına kaydedilir; sayfayı yenilediğinizde veya aynı tarayıcıyı yeniden açtığınızda hazır kalır. Veriler cihazlar arasında eşzamanlanmaz ve gizli pencere kapatıldığında ya da site verileri silindiğinde temizlenir.',
    },
    {
      question: 'Sayaç internet olmadan çalışır mı?',
      answer:
        'Evet, çevrimdışı önbellek destekleyen bir tarayıcıda ilk yüklemeden sonra internetsiz çalışır. Arayüz, sentezlenen sesler, yerel depolama ve CSV, Excel, JSON dışa aktarmaları cihazınızda çalıştığı için bağlantı olmadan da saymaya devam edebilirsiniz.',
    },
    {
      question: 'Geriye doğru veya sıfırın altına sayabilir miyim?',
      answer:
        'Evet, istediğiniz zaman adımınızı çıkarmak için − düğmesine tıklayın veya aşağı ok tuşuna basın. Sınırlar kapalıyken sayılar serbestçe sıfırın altına iner; Hedef ve sınırlar açıkken Ayarlar içinden negatif bir alt sınır da girebilirsiniz.',
    },
    {
      question: 'Sayabileceğim en yüksek bir sayı sınırı var mı?',
      answer:
        'Sınırlar kapalıyken yerleşik bir tavan yoktur ve standart JavaScript tam sayıları 9.007.199.254.740.991 değerine kadar tam doğruluk korurken uzun sayılarda yazı boyutunu otomatik küçültür. Hedef sınırı aktifken sayım belirlediğiniz üst değerde durur.',
    },
    {
      question: 'Bu araç etkileşimli bir sayaç mı yoksa web siteleri için animasyonlu sayaç aracı mı?',
      answer:
        'Bu sayfa, animasyonlu bir pazarlama istatistik göstergesi değil, doğrudan tarayıcınızda manuel artırma ve azaltma için tasarlanmış bir sayı sayacı aracıdır. Kendi web sitenize veya blogunuza tıklanabilir bir sayaç eklemek isterseniz sayacın üzerindeki Göm düğmesine tıklayıp hafif iframe kodunu kopyalayabilirsiniz.',
    },
  ],

  moreToolsTitle: 'Diğer sayım araçları',
}

