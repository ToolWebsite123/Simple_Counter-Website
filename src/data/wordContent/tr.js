// Turkish article for /tr/word-counter. Mirrors the English WordContent structure.
export const WORD_TR = {
  intro:
    'Bu ücretsiz online kelime sayacı ile metninizdeki tam kelime, karakter, cümle ve tahmini okuma ya da konuşma süresini tarayıcınızda anında görün. Tüm hesaplamalar kayıt olmadan cihazınızda yerel olarak yapılır, taslağınız yazarken tarayıcıda kaydedilir ve sayfa ilk yüklemeden sonra çevrimdışı da çalışır.',
  intent:
    'Hemen saymak için metninizi yazın veya yapıştırın, ya da doğrudan [nasıl kullanılır](#how-to-use-the-word-counter) bölümüne geçin.',

  howTo: {
    title: 'Kelime sayacı nasıl kullanılır?',
    lead: 'İster uzun bir makale ister kısa bir sosyal medya metni kontrol edin, bu metin sayacında bir taslağı incelemek beş kısa adım sürer:',
    steps: [
      '**Taslağınızı yazın veya yapıştırın:** Kelime, karakter ve cümle sayılarını anında görmek için herhangi bir metni editör kutusuna yapıştırın.',
      '**İsteğe bağlı hazır sınır seçin:** Editörün üstünde canlı ilerleme çubuğu görmek için **Sınır yok**, **Meta açıkl. (160)**, **X / Tweet (280)** veya **Kompozisyon (500 kelime)** seçeneklerinden birine tıklayın.',
      '**Canlı metrikleri izleyin:** Üstteki dört kartı (**Kelime**, **Karakter**, **Boşluksuz**, **Cümle**) ve editörün altındaki **Paragraf**, **Okuma**, **Konuşma** ile **En sık kelimeler** satırını takip edin.',
      '**Biçimi tek tıkla düzenleyin:** Metnin harf düzenini değiştirmek için **AA** (büyük harf), **aa** (küçük harf), **Aa** (başlık düzeni) veya fazla boşlukları kaldırmak için **Boşlukları temizle** düğmesini kullanın.',
      '**Kopyalayın, indirin veya temizleyin:** Metni panoya almak için **Metni kopyala**, `metin-{kelime}-kelime.txt` dosyası indirmek için **↓ .TXT indir** ya da kutuyu boşaltmak için **Temizle** düğmesine tıklayın (yanlışlıkla silerseniz tek tıkla **↶ Temizlemeyi geri al** çubuğu görünür).',
    ],
  },

  metrics: {
    heading: 'Her sayı ne anlama gelir?',
    lead: 'Bu kelime sayacı içindeki her sayaç siz yazarken anında güncellenir, böylece gönder düğmesine basmadan metninizde kaç kelime olduğunu görürsünüz:',
    colCard: 'Kart',
    colCounts: 'Neyi sayar',
    rows: [
      { card: 'Kelime', counts: 'Boşluk, sekme veya satır sonu ile ayrılmış boşluksuz karakter grupları' },
      { card: 'Karakter', counts: 'Her harf, rakam, noktalama işareti, boşluk ve satır sonu dahil toplam uzunluk' },
      { card: 'Boşluksuz', counts: 'Boşluk, sekme ve satır sonları çıkarıldıktan sonraki karakter sayısı (noktalama dahil)' },
      { card: 'Cümle', counts: '., !, ?, ؟ (Arapça) veya ۔ (Urduca) işaretleriyle ayrılan bölümler' },
      { card: 'Paragraf', counts: 'En az bir boş satırla ayrılmış metin blokları' },
      { card: 'Okuma', counts: 'Dakikada 225 kelime hızla tahmini sessiz okuma süresi' },
      { card: 'Konuşma', counts: 'Dakikada 135 kelime hızla tahmini sesli sunum süresi' },
      { card: 'En sık kelimeler', counts: 'En çok tekrar eden 6 kelimeye kadar (3+ karakter, 39 yaygın İngilizce bağlaç hariç) sayı ve % ile' },
    ],
  },

  chars: {
    title: 'Karakter sayacı: boşluklu ve boşluksuz',
    paragraphs: [
      'Birçok yayın formu kelime yerine karakter sınırı koyduğu için bu sayfa aynı zamanda **Karakter** ve **Boşluksuz** sayılarını yan yana gösteren bir online karakter sayacı olarak çalışır. **Karakter** kartı boşluklar, sekmeler, noktalama işaretleri ve satır sonları dahil toplam uzunluğu (`text.length`) ölçer; arama motoru meta açıklamaları, SMS kutuları ve sosyal medya alanları bu sayıyı kullanır.',
      '**Boşluksuz** kartı ise tüm boşluk karakterlerini çıkararak editörlerin, çevirmenlerin ve metin yazarlarının saf görünür karakter sayısını görmesini sağlar. Noktalama işaretleri ve rakamlar **Boşluksuz** toplamında kalır; araç harfleri rakamlardan veya noktalamadan ayırmaz.',
    ],
  },

  presets: {
    title: 'Hazır sınırlar: meta açıklama, X gönderisi ve kompozisyon',
    lead: 'Bir hazır sınır seçtiğinizde metin kutusunun hemen üstünde canlı bir ilerleme çubuğu açılır; böylece X gönderisi, SEO açıklaması veya kompozisyon uzunluğunu yazarken kontrol edebilirsiniz:',
    colPreset: 'Sınır',
    colLimit: 'Üst limit',
    colUse: 'Yaygın kullanım',
    rows: [
      { preset: 'Sınır yok', limit: 'Yok (varsayılan)', use: 'Uzun makaleler, dökümler, ders notları ve kitap bölümleri' },
      { preset: 'Meta açıkl. (160)', limit: '160 karakter', use: 'Arama motoru meta açıklamaları ve kısa sayfa özetleri' },
      { preset: 'X / Tweet (280)', limit: '280 karakter', use: 'Kısa sosyal medya gönderileri, başlıklar ve profil tanıtımları' },
      { preset: 'Kompozisyon (500 kelime)', limit: '500 kelime', use: 'Kısa kompozisyonlar, ödevler ve başvuru metinleri' },
    ],
    paragraphs: [
      'Bir sınır etkinken sayaç ne kadar alan kaldığını (`X kaldı`) gösterir, doluluk `85%` düzeyine ulaşınca çubuğu maviden kehribara çevirir ve sınırı aşınca `+N fazla` uyarısıyla kırmızıya döner. Üst limiti geçmek yalnızca aşımı vurgular; yazmanızı engellemez ve metninizi kesmez.',
      '**Sınır yok**, **Meta açıkl. (160)**, **X / Tweet (280)** ve **Kompozisyon (500 kelime)** arasında geçiş yapmak taslağınızı asla silmez veya değiştirmez; aynı metni farklı uzunluk hedeflerine karşı kolayca test edebilirsiniz. Pek çok yazar önce **Sınır yok** modunda rahatça yazıp ardından bir sınır açarak çubuk yeniden maviye dönene kadar metni kısaltır. Bir sınırı **Boşlukları temizle** düğmesiyle birlikte kullanmak, arama ve sosyal medya özetlerinde yer kaplayan gizli çift boşlukları da ortadan kaldırır.',
    ],
  },

  reading: {
    title: 'Okuma süresi ve konuşma süresi',
    paragraphs: [
      'Bir taslakta kaç kelime olduğunu bilmek, bunu okuyucu veya dinleyici için gerçek süreye çevirdiğinizde çok daha yararlı olur. Editörün altındaki **Okuma** göstergesi dakikada `225` kelime hızla sessiz okuma süresini, **Konuşma** göstergesi ise dakikada `135` kelime hızla sesli sunum süresini tahmin eder.',
      'Örneğin `1.000` kelimelik bir yazı yaklaşık `4,5` dakikalık okuma (`4dk 27sn`) ve yaklaşık `7,5` dakikalık konuşma (`7dk 24sn`) süresi verir. Bir dakikanın altındaki kısa metinler saniye cinsinden (`0sn` ile `59sn` arası) gösterilir; böylece podcast girişleri, sunum slaytları ve makale özetlerinin temposunu kolayca ayarlayabilirsiniz.',
    ],
  },

  sentences: {
    title: 'Cümle ve paragraf sayacı',
    paragraphs: [
      'Cümle ve paragraf sayısını takip etmek, okuyucu kopmadan önce yoğun metin bloklarını bölmenize yardımcı olur. Bu cümle sayacı metni `.`, `!`, `?`, `؟` veya `۔` işaretlerinden ayırır ve sondaki noktalama işaretlerinin sayıyı şişirmemesi için boş parçaları eler.',
      'Bölme işlemi kesin olarak bu işaretlere göre yapıldığı için `Dr.`, `Prof.` veya `vb.` gibi noktalı kısaltmalar ek bir cümle olarak sayılabilir. Paragraf sayacı ise yalnızca boş satırlardan (iki veya daha fazla satır sonu) böler; tek satır atlamalar aynı paragraf içinde kalır. Günlük yazma hedefleri takip ediyorsanız taslaklarınızı [günlük alışkanlık sayacı](tool:habit-counter) ile birlikte kullanabilirsiniz.',
      '**Cümle** sayısını **Kelime** sayısıyla birlikte izlemek, bir e-posta, makale veya başvuru mektubunu göndermeden önce aşırı uzun cümleleri fark etmenizi sağlar. Bir kompozisyonu yapıştırdıktan sonra **Paragraf** `1` görünüyorsa kaynak metnin bloklar arasında boş satır yerine tek satır sonu kullanıp kullanmadığını kontrol edin. İşiniz bitince **Metni kopyala** veya **↓ .TXT indir** ile düzenlediğiniz sürümü hemen kaydedebilirsiniz.',
    ],
  },

  keywords: {
    title: 'Kelime yoğunluğu ve harf düzeni araçları',
    lead: 'Eylem düğmelerinin hemen altındaki **En sık kelimeler** paneli, metninizde en çok geçen altı kelimenin yoğunluğunu ve tek tıkla metin temizleme araçlarını bir arada sunar:',
    bullets: [
      '**En sık kelimeler (%):** En az üç karakterli kelimeleri sayar, kenarlardaki standart noktalama işaretlerini temizler, `39` yaygın İngilizce bağlacı (`the`, `and`, `for`, `that`, `with` vb.) hariç tutar ve sayı ile yüzdeyi gösterir. Türkçe bağlaçlar otomatik filtrelenmez ve kelime başı/sonundaki `ğ, ş, ı, ö, ü, ç` harfleri kenar temizleyici tarafından kırpılabilir.',
      '**Harf düzeni düğmeleri (`AA`, `aa`, `Aa`):** Tüm metni tek tıkla **BÜYÜK HARF**, **küçük harf** veya **Başlık Düzeni** biçimine çevirir. Standart Unicode dönüşümü kullanıldığı için Türkçe `i/İ` ve `ı/I` harflerini sonradan kısaca gözden geçirmeniz önerilir.',
      '**Boşlukları temizle:** Tekrarlanan boşlukları ve sekmeleri tek boşluğa indirir, üç veya daha fazla ardışık satır sonunu tek boş satıra sıkıştırır ve baştaki ile sondaki fazla boşlukları siler.',
      '**Ses ve Temizlemeyi geri al:** Biçimlendirme düğmelerinde hafif bir tıklama sesi için hoparlör düğmesini (`🔊` / `🔇`) açıp kapatın; kutuyu yanlışlıkla boşaltırsanız **↶ Temizlemeyi geri al** ile metninizi geri getirin.',
    ],
    closing:
      'Yazılı metin yerine fiziksel nesneleri, tekrarları veya canlı olayları saymak için [online sayı sayacı](tool:home) ana sayfasına dönebilirsiniz.',
  },

  docsCompare: {
    title: 'Kelime sayacı ile Word ve Google Dokümanlar karşılaştırması',
    lead: 'Kelime sayacı tarayıcıda doğrudan çalıştığı için yapıştırılan metinleri, e-postaları veya PDF alıntılarını ağır bir ofis programı açmadan ya da geçici dosya oluşturmadan bir saniyede kontrol edebilirsiniz. Bu sayfanın Microsoft Word ve Google Dokümanlar ile karşılaştırması:',
    colFeature: 'Özellik',
    colPage: 'Bu sayfa',
    colWord: 'Microsoft Word',
    colDocs: 'Google Dokümanlar',
    rows: [
      {
        feature: 'Sayım nerede görünür',
        page: 'Editörün üstünde her zaman görünür',
        word: 'Alt durum çubuğu (Gözden Geçir > Sözcük Sayımı)',
        docs: 'Araçlar > Kelime sayısı (isteğe bağlı canlı kutu)',
      },
      {
        feature: 'Klavye kısayolu',
        page: 'Gerekmez (her zaman canlı)',
        word: 'Ctrl+Shift+G (Mac: Cmd+Shift+G)',
        docs: 'Ctrl+Shift+C (Mac: Cmd+Shift+C)',
      },
      {
        feature: 'Ek göstergeler',
        page: 'Okuma/konuşma süresi, hazır sınırlar, en sık kelimeler',
        word: 'Sayfa, satır, boşluklu ve boşluksuz karakter',
        docs: 'Sayfa, boşluklu ve boşluksuz karakter',
      },
    ],
    closing:
      'Tam sayfa düzeni, dipnot veya değişiklik takibi gerektiğinde masaüstü editörleri kullanın; anında karakter sınırı, boşluk temizleme ve hızlı yapıştır-say kontrolü için bu sayfayı açık tutun.',
  },

  faqTitle: 'Sık sorulan sorular',
  faqs: [
    {
      question: 'Metnim bir sunucuya kaydediliyor veya gönderiliyor mu?',
      answer:
        'Tüm sayım işlemleri tarayıcınızda yerel olarak çalışır ve hiçbir metin bir sunucuya gönderilmez. Mevcut taslağınız sayfayı yenilediğinizde kaybolmaması için tarayıcınızın localStorage alanına otomatik kaydedilir; kaldırmak istediğinizde Temizle düğmesine basabilir veya site verilerini silebilirsiniz.',
    },
    {
      question: 'Tireli kelimeler ve sayılar kelime olarak sayılır mı?',
      answer:
        'Evet, kelimeler kesin olarak boşluklara göre ayrılır; bu nedenle boşluklar arasındaki herhangi bir karakter grubu tek kelime sayılır. Örneğin yarı-zamanlı 1 kelime, 2026 1 kelime ve 500 1 kelime olarak hesaplanır.',
    },
    {
      question: 'Bir PDF dosyasındaki kelimeleri nasıl sayarım?',
      answer:
        'PDF dosyasını okuyucunuzda açın, metni seçip kopyalayın (Ctrl+C veya Cmd+C) ve yukarıdaki editör kutusuna yapıştırın (Ctrl+V veya Cmd+V). Bu sayfa anında yapıştırılan metinler için tasarlanmıştır ve doğrudan PDF veya belge yüklemesi yapmaz.',
    },
    {
      question: 'Çince veya Japonca metinlerde çalışır mı?',
      answer:
        'Kelime sayımı boşluklara göre böldüğü için boşluksuz Çince veya Japonca metinler Kelime kartında tek tek kelimelere ayrılmaz. Buna karşılık Karakter ve Boşluksuz kartları her karakteri eksiksiz sayar; bu dillerde karakter sayılarını kullanmanız en doğru sonucu verir.',
    },
    {
      question: 'Boşluklar ve noktalama işaretleri karakter olarak sayılır mı?',
      answer:
        'Evet, Karakter kartı her harf, rakam, noktalama işareti, boşluk, sekme ve satır sonunu sayar. Boşluksuz kartı yalnızca boşluk, sekme ve satır sonlarını çıkarır; virgül, nokta ve diğer semboller Boşluksuz toplamında kalır.',
    },
    {
      question: 'Yapıştırabileceğim metin için bir üst sınır var mı?',
      answer:
        'Hayır, varsayılan olarak Sınır yok seçilidir ve editörde sabit bir kelime ya da karakter sınırı yoktur. Pratik üst sınır yalnızca çok uzun taslakları saklarken tarayıcınızın belleğine ve yerel depolama kotasına bağlıdır.',
    },
  ],

  moreToolsTitle: 'Diğer sayma araçları',
}

