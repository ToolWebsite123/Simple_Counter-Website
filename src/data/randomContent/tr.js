// Turkish content for /tr/random-number.
// Main search term (verified via Google Autocomplete tr/tr): "rastgele sayı üreteci".

export const RANDOM_TR = {
  intro:
    'Bu ücretsiz online rastgele sayı üreteci ile tarayıcınızdan istediğiniz aralıkta bir ile elli arasında tam sayı seçebilirsiniz. Giriş gerektirmeyen bu hafif araç anında sonuç üretir, ayarlarınızı ve son çekimleri cihazınızda saklar ve ilk ziyaretten sonra çevrimdışı da çalışır.',
  intent:
    'Bir aralık belirleyin veya hazır düğmeye tıklayın, ardından **Sayı Üret** düğmesine ya da <kbd>Boşluk</kbd> veya <kbd>Enter</kbd> tuşuna basın, ya da [nasıl kullanılacağına](#how-to-use-the-random-number-generator) geçin.',

  howTo: {
    title: 'Rastgele Sayı Üreteci Nasıl Kullanılır?',
    lead: 'Rastgele sayı çekmek için gereken tüm denetimler yukarıdaki kartta yer alır:',
    steps: [
      '**Bir aralık seçin:** Üstteki beş hazır düğmeden birine (**Yazı Tura**, **Zar**, **1–10**, **1–100**, **1–1000**) tıklayın ya da **Minimum** ve **Maksimum** kutularına kendi tam sayılarınızı girin (her iki uç dahildir ve ters girilen sınırlar otomatik yer değiştirir).',
      '**Adet belirleyin:** Her çekimde kaç sonuç istediğinizi `1` ile `50` arasında yazın (varsayılan `1`).',
      '**Tekrarı engelleyin veya serbest bırakın:** Aynı çekim içinde benzersiz sonuçlar için **Tekrarlanan sayı olmasın** kutusunu işaretli bırakın, tekrarlara izin vermek için işareti kaldırın.',
      '**Gerekirse sıralayın:** Çoklu çekimleri küçükten büyüğe görmek için **Küçükten büyüğe sırala** seçeneğini işaretleyin.',
      '**Sonuçları üretin:** Anında çekim yapmak için **Sayı Üret** düğmesine tıklayın (veya <kbd>Boşluk</kbd> ya da <kbd>Enter</kbd> tuşuna basın); isteğe bağlı tıklama sesi ve hafif mobil titreşim eşlik eder.',
      '**Kopyalayın veya geçmişi inceleyin:** Sonuçları virgülle ayrılmış biçimde kopyalamak için **Sonucu Kopyala** düğmesine tıklayın veya son yirmi çekimi alttaki **Son Çekimler** listesinden inceleyin.',
    ],
  },

  options: {
    heading: 'Bir Bakışta Seçenekler',
    lead: 'Yaptığınız tüm ayarlar bir sonraki ziyaretiniz için tarayıcı belleğine otomatik olarak kaydedilir:',
    colOption: 'Seçenek',
    colWhat: 'Ne işe yarar?',
    rows: [
      {
        option: 'Minimum ve Maksimum',
        what: 'Dahil olan tam sayı sınırlarını belirler (negatif sayılar desteklenir; varsayılan 1–100)',
      },
      {
        option: 'Adet (1–50)',
        what: 'Tek çekimde kaç adet tam sayı üretileceğini belirler',
      },
      {
        option: 'Tekrarlanan sayı olmasın',
        what: 'Tek bir çekimdeki her sayının benzersiz olmasını sağlar (varsayılan olarak açık)',
      },
      {
        option: 'Küçükten büyüğe sırala',
        what: 'Çoklu çekimleri artan sayısal sıraya dizer (varsayılan olarak kapalı)',
      },
      {
        option: 'Hazır aralıklar',
        what: 'Yazı Tura (0–1), Zar (1–6), 1–10, 1–100 ve 1–1000 için tek tık düğmeleri',
      },
      {
        option: 'Son Çekimler',
        what: 'Son 20 çekimi [min–maks] aralığı ve saatle listeler; Geçmişi Temizle içerir',
      },
      {
        option: 'Ses (🔊 / 🔇)',
        what: 'Çekim sırasındaki tıklama sesini açar veya kapatır',
      },
    ],
  },

  presets: {
    title: 'Sayı Seçin: Hızlı Hazır Aralıklar',
    lead: 'Beş hazır düğme sayesinde klavyeye dokunmadan en sık kullanılan aralıklarda sayı çekebilirsiniz:',
    colPreset: 'Hazır aralık',
    colRange: 'Aralık',
    colGoodFor: 'Kullanım alanı',
    rows: [
      {
        preset: 'Yazı Tura (0–1)',
        range: '0 ile 1',
        goodFor: 'Hızlı yazı tura kararları (0 = yazı, 1 = tura) veya iki seçenek arasında seçim',
      },
      {
        preset: 'Zar (1–6)',
        range: '1 ile 6',
        goodFor: 'Masa oyunları ve sınıfta olasılık örnekleri için tek tıkla zar atışı',
      },
      {
        preset: '1–10',
        range: '1 ile 10',
        goodFor: '1 ile 10 arasında hızlı sayı seçimi ve kısa oyun turları',
      },
      {
        preset: '1–100',
        range: '1 ile 100',
        goodFor: 'Yüzde örnekleri, tahmin oyunları ve çekilişler için varsayılan 1–100 aralığı',
      },
      {
        preset: '1–1000',
        range: '1 ile 1.000',
        goodFor: 'Geniş katılımcı listeleri, büyük öğrenci grupları ve numaralı biletler',
      },
    ],
    closing:
      'Daha küçük özel aralıklar için **Minimum** ve **Maksimum** kutularına kendi sınırlarınızı yazın: `1` veya `2` seçmek, `1` ile `3`, `1` ile `4`, `1` ile `5` arasında sayı çekmek ya da rol yapma oyunları için `1` ile `20` aralığını ayarlamak saniyeler sürer.',
  },

  noRepeats: {
    title: 'Tekrarsız Çoklu Sayı Üretin',
    paragraphs: [
      'Tek bir tıklamayla elliye kadar benzersiz sayıdan oluşan temiz bir liste üretebilirsiniz. **Adet** değerini `5` yapın, **Tekrarlanan sayı olmasın** kutusunu işaretli bırakın, `1` ile `50` aralığını girin ve **Küçükten büyüğe sırala** seçeneğini işaretleyerek tek seferde sıralı beş sayı çekin.',
      '**Tekrarlanan sayı olmasın** işaretliyken aralıktaki sayı adedinden fazlasını isterseniz (örneğin `1` ile `6` arasında `10` benzersiz sayı), araç donmaz veya aynı sayıyı tekrarlamaz. Bunun yerine aralıktaki tüm benzersiz sayıları (toplam `6` adet) üretir ve üstte sarı bir bilgi notuyla neden aralık boyutunda sınırlandığını açıklar.',
      '**Küçükten büyüğe sırala** seçeneğini kapalı bırakmak çekiliş sırasını korur; ilk çıkan sayının birinci, ikincinin ikinci ödülü kazandığı kuralar için idealdir. Sıralamayı açmak ise çoklu sonuçları basılı bir listeyle karşılaştırmayı çok hızlandırır. Sonuçları sohbet, tablo veya belgeye yapıştırmak için **Sonucu Kopyala** düğmesine tıklayıp tüm sayıları virgülle ayrılmış biçimde kopyalayabilirsiniz. **Tekrarlanan sayı olmasın** kuralı tek bir çekim içinde geçerli olduğundan, yeni bir çekim tüm aralıktan temiz bir set çeker.',
    ],
  },

  uses: {
    title: 'Kullanım Alanları: Çekilişler, Sınıflar ve Oyunlar',
    lead: 'Kağıt kesip katlamak yerine tarayıcıda hızlı tam sayı seçimi gerektiğinde çekilişler, dersler ve oyun geceleri için bu araç tercih edilir:',
    items: [
      '**Sıra numarasına göre çekilişler:** Tablodaki her katılımcıya bir satır numarası verin ve tekrarsız olarak bir veya birden fazla kazanan belirleyin.',
      '**Sınıfta adil söz hakkı:** Öğrenci yoklama numaralarını (`1` ile `30` arası) girerek her öğrenciye eşit şans tanıyın.',
      '**Masa ve kutu oyunları:** Kayıp zarların yerine `1–6` düğmesini kullanın veya `1` ile `20` gibi özel sınırlar girin; oyun puanlarını da [online skor sayacı](tool:score-counter) sayfamızda takip edin.',
      '**Oyun sırası belirleme:** **Adet** alanına oyuncu sayısını yazın (**Tekrarlanan sayı olmasın** açık, sıralama kapalı) ve kimin birinci, ikinci, üçüncü başlayacağını anında belirleyin.',
      '**Numaralı bilet kurası:** Basılı biletlerin ilk ve son numarasını girerek paylaşılan ekranda şeffaf biçimde kazanan biletleri çekin.',
    ],
    closing:
      'Canlı bir çekilişi ekranda paylaşırken kontrollerin altındaki **Son Çekimler** paneli, yirmi tura kadar çıkan sayıları, aralığı ve saati otomatik olarak kaydeder. Öğretmenler ve etkinlik düzenleyiciler, katılımcıların önceki turları net biçimde görebilmesi için geçmişi açık tutarak 1–100 veya 1–30 arasında çekim yapar. Ders veya kura bittiğinde **Geçmişi Temizle** düğmesiyle eski kayıtları silip <kbd>Boşluk</kbd> veya <kbd>Enter</kbd> ile yeni tura başlayabilirsiniz.',
  },

  howItWorks: {
    title: 'Rastgele Sayı Üreteci Nasıl Çalışır?',
    paragraphs: [
      'Bu sayfa, JavaScript içinde yerleşik bulunan `Math.random()` işleviyle çalışan sözde rastgele (pseudo-random) bir üreteçtir ({{Math.floor(Math.random() * rangeSize) + min}}). Her çekimde tarayıcının dahili motoru, harici bir sunucuya bağlanmadan belirlediğiniz dahil sınırlar arasında düzgün dağılımlı bir tam sayı hesaplar.',
      'Tarayıcı tabanlı bir sayı üreteci; hız ve pratikliğin öne çıktığı oyunlar, sınıf içi seçimler ve gündelik çekilişler için son derece uygundur. Buna karşılık gerçek rastgele üreteçler, özel donanımlarla öngörülemeyen fiziksel gürültüyü (örneğin atmosferik radyo paraziti veya donanım entropisi) örnekler. `Math.random()` sözde rastgele olduğu için bu aracı şifreler, kriptografik anahtarlar, güvenlik belirteçleri veya resmi yasal piyangolar için kullanmayın.',
    ],
  },

  vsDice: {
    title: 'Dijital Üreteç ile Zar ve Kura Kağıdı Karşılaştırması',
    lead: 'Rastgele sayı üreteci, fiziksel zar aramadan veya kağıt katlamadan istediğiniz her aralıkta anında sonuç verir. Tarayıcıda sayı çekmeyi fiziksel zar veya torbadan kağıt çekmekle karşılaştırın:',
    colFeature: 'Özellik',
    colTool: 'Bu araç',
    colDice: 'Fiziksel zar',
    colHat: 'Torbadan kağıt',
    rows: [
      {
        feature: 'Aralık',
        tool: 'Negatifler dahil her tam sayı sınırı',
        dice: 'Zarın yüzleriyle sınırlı (genelde 1–6)',
        hat: 'Her kağıdı elle yazmayı gerektirir',
      },
      {
        feature: 'Hız',
        tool: 'Tıklama, Boşluk veya Enter ile anında',
        dice: 'Tek atışta hızlı, büyük listelerde yavaş',
        hat: 'Hazırlaması ve katlaması zaman alır',
      },
      {
        feature: 'Tekrarlar',
        tool: 'Yerleşik Tekrarlanan sayı olmasın seçeneği',
        dice: 'Her atışta aynı sayı çıkabilir',
        hat: 'Kağıt geri atılmadıkça tekrar etmez',
      },
      {
        feature: 'Kayıt',
        tool: 'Otomatik Son Çekimler geçmişi (son 20)',
        dice: 'Dahili kayıt yok',
        hat: 'Yalnızca elle not tutma',
      },
    ],
    closing:
      '**Maksimum** sınırını girmeden önce toplam katılımcı veya bilet sayısını saymanız gerekirse önce [online sayı sayacı](tool:home) aracımızı kullanabilirsiniz.',
  },

  faqTitle: 'Sık Sorulan Sorular',
  faqs: [
    {
      question: 'Üretilen sayılar gerçekten rastgele mi?',
      answer:
        'Hayır, araç fiziksel donanım gürültüsü yerine tarayıcının sözde rastgele Math.random() işlevini kullanır. Oyunlar, sınıflar ve gündelik çekilişler için çok uygundur ancak şifreler, güvenlik anahtarları veya resmi piyangolar için kullanılmamalıdır.',
    },
    {
      question: 'Aynı sayı iki kez çıkabilir mi?',
      answer:
        'Tekrarlanan sayı olmasın işaretliyken (varsayılan) tek bir çekimdeki tüm sayılar benzersizdir, ancak sonraki bir çekimde daha önce çıkan bir sayı yeniden gelebilir. Aynı çoklu çekim içinde tekrarlara izin vermek isterseniz bu seçeneğin işaretini kaldırın.',
    },
    {
      question: 'Negatif sayı veya ondalıklı sayı kullanabilir miyim?',
      answer:
        'Hem Minimum hem de Maksimum kutusunda negatif tam sayılar tam olarak desteklenir (örneğin -50 ile 50). Ondalıklı sayılar desteklenmez; girişler tam sayı olarak okunur ve yalnızca tam sayı üretilir.',
    },
    {
      question: 'Kullanabileceğim en büyük aralık nedir?',
      answer:
        'Minimum ve Maksimum girişlerinde küçük sabit bir üst sınır yoktur; standart JavaScript güvenli tam sayı sınırlarına (trilyonlar ve ötesi) kadar aralık girebilirsiniz. Tek çekimdeki Adet değeri en fazla 50 sayı ile sınırlıdır.',
    },
    {
      question: 'Çekim geçmişim kaydediliyor mu?',
      answer:
        'Evet, son 20 çekiminiz (sayılar, aralık ve saat bilgisiyle) ile aralık ve onay kutusu ayarlarınız tarayıcınızın localStorage belleğinde yerel olarak saklanır. Listeyi temizlemek için istediğiniz zaman Geçmişi Temizle düğmesine tıklayabilirsiniz.',
    },
    {
      question: 'Tek tıkla 1 ile 10 arasında rastgele sayı seçebilir miyim?',
      answer:
        'Evet, üst çubuktaki 1–10 hazır düğmesine tıklayarak 1 ve 10 sınırlarını hemen yükleyin, ardından Sayı Üret düğmesine tıklayın veya Boşluk ya da Enter tuşuna basın.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

