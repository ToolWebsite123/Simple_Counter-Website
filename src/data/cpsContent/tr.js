// Turkish content for /tr/cps-test.
// Main search term (verified via Google Autocomplete tr/tr): "cps testi".

export const CPS_TR = {
  intro:
    'Bu ücretsiz online CPS testi ile 1, 5, 10 veya 60 saniye içinde saniye başına tıklama hızınızı doğrudan tarayıcınızda ölçün. Kayıt gerektirmeyen bu tıklama hızı testi, her moddaki en iyi skorunuzu cihazınızda saklar ve ilk ziyaretin ardından çevrimdışı da çalışır.',
  intent:
    'Bir süre seçin ve kutuya tıklayın; sayaç ilk tıklamanızla başlar. Önce [nasıl yapılacağına](#how-to-take-the-cps-test) da göz atabilirsiniz.',

  whatIs: {
    title: 'CPS Testi Nedir?',
    paragraphs: [
      'Saniye başına tıklama (CPS) ölçümü, sabit bir geri sayım boyunca fare düğmesine veya dokunmatik ekrana kaç kez basabildiğinizi belirler. Oyuncular, fare inceleyicileri ve günlük kullanıcılar tıklama hızlarını ölçmek, donanım kıyaslamak ve istikrarlarını takip etmek için CPS sayacı kullanır.',
      'Skor basit bir formülle hesaplanır: {{CPS = tıklama ÷ saniye}}. Örneğin 5 saniyede 33 tıklama `33 ÷ 5 = 6.6 CPS` verir. Dakika başına tıklamaya (CPM) çevirmek için 60 ile çarpmanız yeterlidir (`CPM = CPS × 60`); yani `6.6 CPS`, `396 CPM` eder.',
    ],
  },

  howTo: {
    title: 'CPS Testi Nasıl Yapılır?',
    lead: 'Hızınızı ölçmek için gereken her şey yukarıdaki karttadır ve mod başına en iyi skorunuz tarayıcının {{localStorage}} belleğinde saklanır:',
    steps: [
      '**Test süresini seçin:** Üstte **1 sn Test**, **5 sn Test**, **10 sn Test** veya **60 sn Test** seçeneklerinden birine tıklayın (varsayılan 5 sn) ve sağdan **Ses** veya **Sessiz** ayarını seçin.',
      '**Başlamak için tıklayın:** Geniş alana tıklayın veya dokunun. Geri sayım ilk tıklamanızda başlar ve o basış 1. tıklama olarak sayılır.',
      '**Tıklamaya devam edin:** **Kalan Süre** `0.00 sn` olana kadar hız kesmeden tıklayın. Ses açıksa her tıklamada net bir ses çalar.',
      '**Tıklama ve Skoru inceleyin:** Toplam **Tıklama** sayınızı, son **Skor (CPS)** değerinizi, rütbe rozetinizi ve güncellenen **En İyi** rekorunuzu görün. 700 ms gecikme, bitiş düğmelerine yanlışlıkla basmanızı engeller.',
      '**Sonuç kartını indirin:** 900×500 özet görseli kaydetmek için **Sonuç Kartını İndir (PNG)** düğmesine, yeni tur için **Tekrar Dene** düğmesine tıklayın.',
    ],
  },

  lengths: {
    heading: 'Hangi Test Süresini Seçmelisiniz?',
    lead: 'Her süre, ani patlama hızından uzun süreli dayanıklılığa kadar tıklama temponuzun farklı bir yönünü gösterir.',
    colLength: 'Süre',
    colMeasures: 'Neyi ölçer?',
    colBestFor: 'En uygun alan',
    rows: [
      {
        length: '1 sn Test',
        measures: 'Tek saniyelik en yüksek patlama hızı',
        bestFor: 'Yorgunluk olmadan maksimum parmak tepkisini görmek',
      },
      {
        length: '5 sn Test',
        measures: 'Düzenli ritimli kısa hız patlaması',
        bestFor: 'Standart günlük kıyaslama ve hızlı ölçümler',
      },
      {
        length: '10 sn Test',
        measures: 'El yorulmaya başlarken orta süre istikrarı',
        bestFor: 'Minecraft PvP antrenmanı ve dengeli hız kontrolü',
      },
      {
        length: '60 sn Test',
        measures: 'Tam bir dakikalık tıklama dayanıklılığı ve kontrolü',
        bestFor: 'Dayanıklılık ölçmek ve tempo düşüşünü görmek',
      },
    ],
  },

  goodScore: {
    title: 'İyi Bir CPS Skoru Kaçtır?',
    introParagraphs: [
      'CPS testi skorları tek parmak mı yoksa iki parmak tekniği mi kullandığınıza ve test süresine göre büyük farklılık gösterir. Yayınlanan kıyaslama verilerinde RapidTables çoğu kişinin saniyede 5–7 tıklama yaptığını, MouseAccuracy 5 saniyelik tek parmak testlerinde 4–8 CPS aralığını, CPSTest.app ise modlar genelinde ortalama 6.1–6.8 CPS değerini bildirir.',
      'İnternette paylaşılan dünya rekorları kaynaklar arasında çelişebildiği için tekil rekor iddialarına temkinli yaklaşın ve gelişiminizi kendi kayıtlı **En İyi** skorunuzla ölçün. Aşağıdaki tablo RapidTables ve MouseAccuracy verilerine dayanan yaygın aralıkları özetler:',
    ],
    colCps: 'CPS',
    colRating: 'Değerlendirme',
    rows: [
      { cps: '4 CPS altı', rating: 'Yavaş tempo, günlük gezinme veya rahat dokunuşlar için tipik' },
      { cps: '4–5 CPS', rating: 'Tek parmakla olağan skorların alt ucunda dengeli tempo' },
      { cps: '5–7 CPS', rating: 'Normal tek parmak tıklamada çoğu kişi için ortalama CPS aralığı' },
      { cps: '7–8 CPS', rating: '5 saniyelik turlarda hızlı tek parmak temposu' },
      { cps: '8–10 CPS', rating: 'Çok hızlı normal tıklama veya başlangıç düzeyi jitter clicking' },
      { cps: '10–14 CPS', rating: 'Genellikle antrenmanlı jitter veya butterfly clicking ile ulaşılan ileri hız' },
      { cps: '14+ CPS', rating: 'Hızlı butterfly veya drag clicking ile görülen aşırı tempo' },
    ],
    closing:
      'Ön kol yorgunluğu ilk birkaç saniyeden sonra hızla arttığı için test süresi bu ölçekteki yerinizi etkiler. 1 saniyelik turlar anlık tepki zirvesini yansıtırken, 5 saniyelik turlar RapidTables ve MouseAccuracy standart penceresiyle örtüşür. 10 ve 60 saniyelik turlarda eliniz sürdürülebilir bir tempoya otururken 1 saniyelik zirvenin biraz altına inmeniz normaldir. Dört modda ayrı **En İyi** skorları tutmak patlama hızı ile dayanıklılığı karıştırmadan kıyaslamanızı sağlar.',
  },

  techniques: {
    title: 'Tıklama Teknikleri',
    lead: 'Farklı el hareketleri fare üzerinde çok farklı sonuçlar üretir; rahat günlük tıklamadan klasik 10 saniyelik Kohi formatıyla yaygınlaşan hızlı PvP stillerine kadar uzanır. Bileğinize rahat gelen ve farenizin anahtarlarına uyan yöntemi seçin.',
    items: [
      {
        title: 'Normal Tıklama (Regular Clicking)',
        body: 'Sol fare düğmesinde işaret parmağınızı gevşek bir el ve düzenli ritimle kullanırsınız. Çoğu kişi bu yöntemle 4–8 CPS aralığında kalır ve bilek sabit durduğu için nişan doğruluğu korunur.',
      },
      {
        title: 'Jitter Clicking',
        body: 'Ön kolu ve bileği hafifçe kasarak hızlı mikro titreşimlerle fare düğmesine normalden daha hızlı basma tekniğidir ve pratikle sıklıkla 10 CPS üzerini görür. Bu kasları kasmak bilek veya ön kol zorlanmasına yol açabileceğinden seansları kısa tutun, sık ara verin ve ağrı ya da sertlik hissederseniz hemen bırakın.',
      },
      {
        title: 'Butterfly Clicking',
        body: 'İşaret ve orta parmağınızı sol düğme üzerinde sırayla indirip kaldırarak bir parmak yükselirken diğerinin basmasını sağlar. Geniş ana düğmeli farelerde iki parmağı sırayla kullanmak, jitter tekniğindeki kas gerginliği olmadan 10 CPS üzerine çıkabilir.',
      },
      {
        title: 'Drag Clicking',
        body: 'Parmağınızı tutuşu yüksek bir fare düğmesi boyunca hafifçe kaydırarak yüzey sürtünmesiyle anahtarın hızla sekmesini sağlar. Farenin kaplamasına ve anahtar sekmesine yoğun biçimde bağlıdır; yalnızca uyumlu donanımlarda çalışır ve kaydırırken imleç kontrolünü zorlaştırır.',
      },
    ],
  },

  improve: {
    title: 'Saniye Başına Tıklama Hızınızı Nasıl Artırırsınız?',
    lead: 'Daha temiz ve yüksek CPS elde etmek, eli sıkmaktan çok ergonomi, ritim ve kısa çalışmalara dayanır:',
    items: [
      '**Dengeli bir fare tutuşu kullanın:** Avucunuzu veya parmak uçlarınızı doğal biçimde yerleştirin; parmağınız yalnızca anahtarın sıfırlanacağı kadar kalksın.',
      '**Bileğinizi nötr tutun:** Geri tepmeyi yavaşlatan yukarı bükülme yerine ön kolunuzu masa kenarıyla hizalayın.',
      '**30 saniye ısının:** Zorlamadan önce rahat bir 5 saniyelik tur yaparak parmak eklemlerinizi ve ön kolunuzu açın.',
      '**Kısa tekrarlı turlar yapın:** Art arda 60 saniyelik testler yerine kısa molalarla üç ila beş adet 5 veya 10 saniyelik tur çalışın.',
      '**Farenizi ve yüzeyi kontrol edin:** Net anahtarlı hafif bir fare ve kaymayan düz bir mousepad gövdenin oynamasını önler.',
      '**Tek seferde bir moda odaklanın:** Kayıtlı **En İyi** skorunuzun gerçek teknik gelişimini yansıtması için oturum boyunca aynı sürede kalın.',
    ],
    closing:
      'İstikrar, tek denemede elinizi kasarak zorlamaktan daha önemlidir. Parmakları düğmeye yakın tutmak hareket mesafesini kısaltır, anahtarın tam geri dönmesine izin vermek ise kayıp tıklamaları önler. Bileğinizi yormadan günler içinde hızlanmak için kısa ısınma setlerini 20 saniyelik molalarla birleştirin. 10 saniyelik bir turun ortasında hızınız sert düşüyorsa son saniyeleri sabit tutmak için başlangıç temponuzu biraz yumuşatın.',
  },

  mouseTests: {
    title: 'Fare Tıklama Testleri: Sağ Tık ve Çift Tık',
    paragraphs: [
      'Bu test, alan üzerindeki ana tarayıcı `click` olayını dinlediği için sol fare tıklamalarını ve dokunmatik ekran dokunuşlarını sayar. Sağ tıklama tarayıcı bağlam menüsünü açar ve skora eklenmez, bu nedenle burada sağ tık modu yoktur; fare yerine klavye hızınızı ölçmek için [boşluk tuşu sayacı](tool:spacebar-counter) aracımızı deneyin.',
      'Test sırasında alanda gecikme veya geri sekme filtresi uygulanmaz; her standart `click` olayı toplama bir ekler. Sayfayı gayriresmi bir çift tıklama kontrolü olarak kullanırsanız çift tık iki tıklama yazar ve aşınmış veya seken bir fare anahtarını fark etmenize yardımcı olur.',
      'Dokunmatik yüzeyler ve telefon ekranları fiziksel yaylı mekanik fare anahtarlarından farklı davranır. Telefon ve tabletlerde alan, hızlı dokunuşlarda yakınlaştırmayı engelleyen `touch-manipulation` stilini kullanır. Masaüstü farenizin tek tıkta çift bastığından şüpheleniyorsanız 5 saniyelik sakin bir turda yüksek sesle sayarak tam on kez basın: **Tıklama** sayısı onu geçerse ek program kurmadan anahtar sekmesini anında doğrulamış olursunuz.',
    ],
  },

  vsClickCounter: {
    title: 'CPS Testi ve Tıklama Sayacı Farkı',
    body: 'Süreli hız testi, tıklama hızınızı sabit 1 sn, 5 sn, 10 sn veya 60 sn sayaçla ölçer ve süre bitince rütbe ve indirilebilir kartla sonucu kilitler. Geri sayım olmadan eksiltme, kayıtlı oturumlar ve CSV dışa aktarımıyla serbest sayım yapmak istiyorsanız [online tıklama sayacı](tool:click-counter) sayfamızı kullanın.',
  },

  faqTitle: 'CPS Testi Hakkında Sık Sorulan Sorular',
  faqs: [
    {
      question: 'CPS ne anlama gelir?',
      answer:
        'CPS, saniye başına tıklama (clicks per second) anlamına gelir. Toplam tıklama sayısının test süresindeki saniye sayısına bölünmesiyle hesaplanır ve 1 sn, 5 sn, 10 sn ve 60 sn modları arasında kıyaslanabilir tek bir oran verir.',
    },
    {
      question: 'İyi bir CPS kaçtır?',
      answer:
        'RapidTables ve MouseAccuracy verilerine göre normal tek parmakla 7–8 CPS yapmak zaten hızlıdır. 10 CPS ve üzerine çıkmak ileri düzey sayılır ve genelde jitter, butterfly veya drag clicking pratiği gerektirir.',
    },
    {
      question: 'Ortalama CPS kaçtır?',
      answer:
        'Yayınlanan kıyaslamalar günlük ortalamayı RapidTables verisinde 5–7 CPS, MouseAccuracy 5 saniyelik tek parmak testlerinde 4–8 CPS ve CPSTest.app modları genelinde yaklaşık 6.1–6.8 CPS olarak gösterir. 60 saniyelik dayanıklılık testlerinde skor 1 saniyelik patlamaya göre hafifçe düşer.',
    },
    {
      question: 'Bir insan saniyede kaç kez tıklayabilir?',
      answer:
        'Normal tek parmak tıklamayla çoğu kişi saniyede 4 ile 8 tıklama aralığındadır. Antrenmanlı iki parmak butterfly veya jitter kullanıcıları 10 CPS sınırını aşar; RapidTables hızlı butterfly veya drag clicking hızını 14+ CPS olarak sınıflandırır.',
    },
    {
      question: 'Jitter clicking nedir?',
      answer:
        'Jitter clicking, bilek ve ön kolu hafifçe kasarak hızlı titreşimlerle fare düğmesine art arda basma tekniğidir. Skorunuzu normal tıklamanın üzerine çıkarabilir, ancak düzenli ara vermeli ve bilek yorgunluğu hissederseniz durmalısınız.',
    },
    {
      question: 'CPS testi telefonda çalışır mı?',
      answer:
        'Evet, test alanı hızlı dokunuşlarda çift dokunma yakınlaştırmasını önleyen touch-manipulation desteğiyle telefon ve tabletlerde sorunsuz çalışır. Süre bazlı en iyi skorunuz mobil tarayıcınızda saklanır ve ilk ziyaretten sonra çevrimdışı çalışır.',
    },
    {
      question: 'Bu testte otomatik tıklayıcı (auto clicker) çalışır mı?',
      answer:
        'Test alanı her standart tarayıcı click olayını sayar ve yerleşik hile filtresi çalıştırmaz; bu nedenle otomatik tıklama yazılımları skoru yapay olarak yükseltir. Otomatik tıklayıcı kullanmak gerçek el hızınızı ölçme amacını bozar ve önerilmez.',
    },
  ],

  moreToolsTitle: 'Diğer Sayma Araçları',
}

