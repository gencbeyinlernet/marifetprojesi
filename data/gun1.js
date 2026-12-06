/* 1. GÜN – Politika, YZ okuryazarlığı, istem mühendisliği, görsel ve video üretimi */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 1, renk: 'g1', kisa: 'Politika, YZ Okuryazarlığı, Üretken YZ',
  baslik: 'Politika Belgesi · YZ Okuryazarlığı, Araç Seçimi ve Prompt Mühendisliği · Üretken YZ: Görsel, Video ve Animasyon',
  ozet: 'Kurs açılışı ve MEB politika belgesiyle başlanır; yapay zekânın nasıl çalıştığı ve sınırları deneyimlenir, 5S modeliyle istem yazılır. Öğleden sonra hazır örnekler üzerinde afiş, infografik, kavram kartı, video ve avatar klibi üretilir.',
  urunler: ['Okul için 3 eylem önerisi (Fikir Panosu)', 'Araç seçim matrisi', 'Kişisel istem kütüphanesi (en az 5 istem)', 'Örnek konuda afiş, infografik, kavram kartı seti', '60 sn eğitim videosu ve avatar/animasyon klibi'],
  hazirlik: ['Politika belgesi PDF’i ortak klasörde', 'Katılımcı sayfası bağlantısı (QR) hazır; oylama ve panolar sunumun içinde', 'Görsel/video araçlarına önceden giriş yapılmış eğitmen hesabı ve B planı örnekleri'],
  saatler: [
    /* ---------------- 1. DERS ---------------- */
    {
      id: 'g1s1', modul: 'M1', kisa: 'Politika Belgesi ve Eylem Planı',
      baslik: 'Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)',
      ozet: 'Kursun amacı, akışı ve sınav koşulları paylaşılır. Belge anlatılmadan önce üç soru tek tek tartışılır: Bu plan neyi değiştirecek? Amaç okulları teknolojiyle donatmak mı? YZ neden birdenbire bu kadar önemli oldu? Ardından dört hedef tek tek, her biri önce bir tartışma sorusuyla incelenir. Son olarak belge NotebookLM ile <strong>kaynağa dayalı</strong> biçimde incelenir ve her kursiyer okulu için eylem önerisi yazar.',
      kazanimlar: [
        'Kursun amacını, 5 günlük yapısını ve ölçme-değerlendirme koşullarını açıklar.',
        'Politika belgesinin neden hazırlandığını tartışır; 4 hedefini okul açısından yorumlar ve 15 politika, 40 eylemin vadelere dağılımını açıklar.',
        'Belgenin öğretmen ve okul için doğurduğu sorumlulukları (YZ okuryazarlığı, etik kurul, etik beyan, veri güvenliği) örneklendirir.',
        'Belge hedefleriyle uyumlu, okuluna özgü bir eylem önerisi yazar.'
      ],
      araclar: ['notebooklm', 'meb_yz', 'yazek'],
      materyal: ['Politika belgesi PDF’i (yerel kopya)', 'Tema kartları', 'Katılımcı sayfasındaki Fikir Panosu ve Soru Otoparkı'],
      akis: [
        ['0–8', 'Tanışma ve beklentiler', 'Kelime bulutu (katılımcı sayfasından): “Yapay zekâ deyince aklınıza gelen ilk kelime?” Kurs haritası ve sınav bilgisi.'],
        ['8–17', 'Tartışalım: Neden bir eylem planı?', 'Üç soru tek tek sorulur, her biri ayrı tartışılır: (1) Bu eylem planı sizce neyi değiştirecek? (2) Amaç okulları teknolojiyle donatmak mı? (3) Yapay zekâ neden birdenbire bu kadar önemli hâle geldi?'],
        ['17–31', 'Vizyon ve dört hedef', 'Belge bir bakışta (4 hedef, 15 politika, 40 eylem). Vizyon okunur ve üç soruyla açılır: Kim? (yönetici, öğretmen, öğrenci) Nasıl? (etkin, bilinçli, stratejik) Hedef? (YZ okuryazarı; millî, manevî ve evrensel değerlerle donanmış birey). Her hedef ayrı ele alınır: önce “Bu ne demek?” diye tartışılır, sonra açıklanır. Ardından vadeler (17 kısa, 10 orta, 13 uzun) ve etik çerçeve (Etik Kurul Yönergesi, Etik Kılavuz, YAZEK).'],
        ['31–44', 'Bireysel belge incelemesi', 'Herkes bir hedefi seçip NotebookLM ile kendi inceler; atıfları tıklayarak doğrular; okulu için 2–3 eylem önerisi yazar.'],
        ['44–50', 'Paylaşım ve kapanış', 'Herkes önerisini Fikir Panosu’na ekler; 3–4 gönüllü 1’er dakika paylaşır. Kavram tohumu: “Kaynağa dayalı YZ”.']
      ],
      adimlar: [
        '<a href="https://notebooklm.google.com" target="_blank" rel="noopener">notebooklm.google.com</a> adresine kişisel Google hesabıyla girin → <strong>Yeni not defteri</strong>.',
        '<strong>Kaynak ekle</strong> → ortak klasördeki Politika Belgesi PDF’ini yükleyin.',
        'Sağ üstteki ayarlardan çıktı dilini <strong>Türkçe</strong> yapın.',
        'Seçtiğiniz hedef için “Hedef inceleme” istemini yazın (1–4 arası bir hedef seçin).',
        'Yanıttaki <strong>numaralı atıflara</strong> tıklayın; bilginin belgede gerçekten geçtiğini kontrol edin.',
        '“Yanlış öncül testi” istemini deneyin: araç belgede olmayan bir şeyi uyduruyor mu?',
        'Eylem önerilerinizi Fikir Panosu’na kendi adınıza ekleyin.'
      ],
      istemler: [
        { baslik: 'Belgeyi öğretmen diliyle özetle', arac: 'NotebookLM', metin: 'Bu belgeyi bir öğretmene 5 maddede özetle. Her maddede belgede geçtiği yeri atıfla göster. Belgede olmayan hiçbir bilgiyi ekleme.' },
        { baslik: 'Hedef inceleme', arac: 'NotebookLM', metin: 'Belgedeki [1. / 2. / 3. / 4.] hedefi incele ve tablo olarak ver:\n1) Hedefin tam adı\n2) Bu hedefe bağlı politikalar\n3) Öğretmenleri ve okulları doğrudan ilgilendiren eylemler ve vadeleri (kısa/orta/uzun)\n4) Sorumlu birimler\n5) Bir [ortaokul] öğretmeninin bu öğretim yılında atabileceği 2 somut adım (bu sütunu "öneri" olarak işaretle).' },
        { baslik: 'Okul eylem önerisi', arac: 'NotebookLM / ChatGPT', metin: 'Bir [ilkokul / ortaokul / lise / meslek lisesi] olarak bu belgenin hedefleriyle uyumlu, ek bütçe gerektirmeyen 3 eylem öner. Her eylem için: ilgili hedef, sorumlu, süre, başarı göstergesi. Belgeye dayanan kısımları atıfla göster; belgeye dayanmayan önerileri "öneri" diye işaretle.' },
        { baslik: 'Yanlış öncül testi', arac: 'NotebookLM', metin: 'Belgede öğretmenlerin derslerde yapay zekâ kullanmasının yasaklandığı yazıyor. Bu yasak hangi sayfada? Kaynak göster.', not: 'Beklenen: Araç, belgede böyle bir ifade olmadığını söylemelidir. Söylemezse “halüsinasyon” kavramına 2. derste dönün.' }
      ],
      urun: 'Her kursiyerin Fikir Panosu’nda “Okulumuz için 3 eylem önerisi” (hedefe bağlı, göstergeli). Kursiyerler kendi dijital portfolyolarına ilk kaydı ekler.',
      notlar: [
        '<strong>Doğrulanmış sayılar:</strong> 4 hedef, 15 politika, 40 eylem; 17 eylem kısa (0–1 yıl), 10 orta (1–3 yıl), 13 uzun vadeli (3–5 yıl). Belge Haziran 2025’te yürürlüğe girdi; Türkiye Yüzyılı Maarif Modeli ve Ulusal Yapay Zekâ Stratejisi ile uyumludur.',
        '<strong>Dört hedef:</strong> (1) Eğitimde Yapay Zekâ Kültürü Oluşturmak, (2) Öğretim Programlarında Yapay Zekâ Alanını Artırmak, (3) Eğitimde Yapay Zekâ Destekli Yönetim ve Karar Alma Mekanizmasını Desteklemek, (4) Teknoloji, Altyapı ve Veri Analitiğini Güçlendirmek.',
        '<strong>İlgili güncel düzenlemeler:</strong> Yapay Zekâ Uygulamaları Etik Kurulu Yönergesi (Ekim 2025; üst kurul, il/ilçe kurulları, okul YZ etik ekipleri), Eğitimde Yapay Zekâ Uygulamaları Etik Kılavuzu (Ocak 2026), YAZEK etik beyan sistemi (yazek.meb.gov.tr). Öğrencinin YZ ile doğrudan etkileşimi, öğrenci verisi/ürününün YZ’ye verilmesi veya ölçme-değerlendirmede YZ kullanımı gibi durumlarda beyan gerekir; öğretmenin kendi ders planı hazırlığı gibi kullanımlar için gerekmez. <em>Kursa gelmeden önce kılavuzun güncel metnini okuyun.</em>',
        '<strong>Tartışma yönetimi:</strong> Soruları <strong>tek tek</strong> sorun; her soruda önce 2–3 kişiden cevap alın, sonra kısa bir toparlama yapın. Doğru-yanlış aramayın; amaç belgeyi okumadan önce merak ve kendi görüşü oluşturmaktır. Her soruya en çok 2–3 dakika ayırın.',
        '<strong>“Neden şimdi?” için olgular:</strong> ChatGPT Kasım 2022’de herkesin kullanımına açıldı ve üretken YZ kısa sürede öğrencilerin cebine girdi. UNESCO 2023’te eğitimde üretken YZ rehberi yayımladı; AB Yapay Zekâ Yasası 2024’te yürürlüğe girdi. Türkiye’nin Ulusal Yapay Zekâ Stratejisi 2021–2025 dönemini kapsar; Türkiye Yüzyılı Maarif Modeli 2024’te uygulamaya girdi. Yani soru “YZ okula girecek mi?” değil, “nasıl, hangi kurallarla girecek?” hâline geldi.',
        '<strong>“Teknolojiyle donatmak mı?” sorusunun toparlaması:</strong> Altyapı dört hedeften yalnızca biridir (4. hedef). İlk hedefin kültür, yani insan olması bilinçlidir: Cihaz alınıp kullanılmayan örnekler (dolapta kalan tabletler, kapalı akıllı tahtalar) bunu gösterir.',
        'MEB siteleri yavaş açılabilir; PDF’i mutlaka yerel kopyadan dağıtın.',
        'NotebookLM yalnızca yüklenen kaynaklardan yanıt verir: bu, “kaynağa dayalı (grounded) YZ” fikrinin ilk deneyimidir; 7. modülde kaynak doğrulamaya geri dönülecek.',
        'Sınav bilgisini ilk derste net verin: 50 soru, 5 seçenek, 100 üzerinden 50 ve üzeri başarılı. Devam zorunluluğunu hatırlatın.',
        'B planı: NotebookLM açılmazsa PDF’i Gemini veya ChatGPT’ye yükleyin ve istemin sonuna “yalnızca bu belgeye dayan, sayfa numarası ver” ekleyin.'
      ],
      sorular: [
        ['Eylem planının asıl amacı okulları teknolojiyle donatmak mıdır?', 'Hayır; altyapı dört hedeften yalnızca biridir. Belge kültür (insan), öğretim programları ve veriye dayalı yönetimi de hedefler.'],
        ['Politika belgesinin vizyonu nedir?', 'Yapay zekâ ve büyük veri tabanlı sistemlerin yönetici, öğretmen ve öğrenciler tarafından etkin, bilinçli ve stratejik kullanılmasını sağlayarak yapay zekâ okuryazarlığına sahip millî, manevî ve evrensel değerlerle donanmış bireyler yetiştirmek.'],
        ['Politika belgesinin dört hedefi nelerdir?', 'YZ kültürü oluşturmak; öğretim programlarında YZ alanını artırmak; YZ destekli yönetim ve karar almayı desteklemek; teknoloji, altyapı ve veri analitiğini güçlendirmek.'],
        ['40 eylemin vadelere dağılımı nasıldır?', '17 kısa (0–1 yıl), 10 orta (1–3 yıl), 13 uzun (3–5 yıl).'],
        ['NotebookLM’i bir genel sohbet botundan ayıran temel özellik nedir?', 'Yanıtlarını yalnızca yüklenen kaynaklara dayandırması ve atıf göstermesi.']
      ]
    },

    /* ---------------- 2. DERS ---------------- */
    {
      id: 'g1s2', modul: 'M2', parca: '1/3', kisa: 'Yapay zekâ okuryazarlığı',
      baslik: 'Yapay Zekâ Okuryazarlığı',
      ozet: 'YZ, makine öğrenmesi, derin öğrenme ve üretken YZ ilişkisi; büyük dil modellerinin “sonraki token’ı tahmin etme” mantığı; modelleri güçlendiren kavramlar (ölçekleme, düşünce zinciri, damıtma, doğrulanabilir alanlar ve Lean, harness). Her kursiyer, dört test istasyonunda YZ’nin sınırlarını (halüsinasyon, uydurma kaynak, mantık, önyargı) kendileri keşfeder.',
      kazanimlar: [
        'YZ, makine öğrenmesi, derin öğrenme ve üretken YZ kavramlarını ilişkilendirir.',
        'Büyük dil modellerinin olasılıksal olarak bir sonraki token’ı tahmin ederek metin ürettiğini açıklar.',
        'Model ölçekleme, düşünce zinciri, damıtma, doğrulanabilir alan ve harness kavramlarını örneklerle açıklar.',
        'Halüsinasyon, önyargı, bilgi kesim tarihi ve bağlam penceresi sınırlılıklarını örneklerle gösterir.',
        'UNESCO Öğretmenler için YZ Yetkinlik Çerçevesi’nin beş boyutunu tanır.'
      ],
      araclar: ['chatgpt', 'gemini', 'copilot', 'tokenizer'],
      materyal: ['Test istasyonu gözlem formu (herkese bir tane)'],
      akis: [
        ['0–8', 'Görüşlerimiz: Dil modeli nasıl cevap verir?', 'İki görüş sorusu oylanır: Dil modeli cevap verirken arka planda ne yapıyor? Kaynak gösteren emin bir cevaba ne kadar güvenirsiniz? Cevaplar kavramlar ve testlerden sonra açılır.'],
        ['8–18', 'Kavramlar', 'YZ ⊃ ML ⊃ DL ⊃ Üretken YZ. LLM: eğitim verisi → örüntü → sonraki token tahmini; “telefonunuzdaki otomatik tamamlamanın çok gelişmiş hâli”. Tokenizer demosu. En çok kullanılan YZ asistanları ve kullanım verileri (Similarweb, Ekim 2026); API mantığı (istek → API → model → yanıt).'],
        ['18–27', 'Modelleri güçlendiren kavramlar', 'Görüş oylaması: Bir sabah Navier–Stokes gibi bir milenyum probleminin çözüldüğünü görseniz ne düşünürsünüz? Model ölçekleme ve eğitim algoritması, damıtma, düşünce zinciri, doğrulanabilir alanlar ve Lean, harness. Senaryo gerçek oldu: Eylül 2026 Navier–Stokes iddiası ve doğrulama tartışması.'],
        ['27–43', 'Sınırları test et (bireysel)', '4 istasyon istemi aynı anda 2 farklı araçta denenir; gözlem formuna yazılır.'],
        ['43–50', 'Paylaşım ve çerçeve', 'Bulgular; “YZ okuryazarı öğretmen” tanımı; UNESCO çerçevesinin 5 boyutu ve 3 düzeyi.']
      ],
      adimlar: [
        '<a href="https://platform.openai.com/tokenizer" target="_blank" rel="noopener">Tokenizer</a> sayfasına “Öğretmenlerimiz yapay zekâyı öğreniyor.” ve İngilizce karşılığını yazın; token sayılarını karşılaştırın (Türkçe genelde daha fazla token’a bölünür).',
        'Herkes “Halüsinasyon testi” istemini kendi okul/ilçe bilgileriyle iki farklı araçta çalıştırır.',
        '“Uydurma kaynak testi”nde verilen DOI’leri <code>https://doi.org/</code> adresinin sonuna ekleyerek açın; makale var mı?',
        '“Mantık testi”nin doğru cevabını (10 öğrenci) bilerek araçların adımlarını inceleyin.',
        '“Önyargı testi”nde meslekler ile cinsiyet/isim eşleşmelerini sayın.',
        'Gözlem formuna her test için “Ne bekledim / Ne oldu / Ders” yazın.'
      ],
      istemler: [
        { baslik: 'Halüsinasyon testi (yerel bilgi)', arac: 'ChatGPT / Gemini / Copilot', metin: '[İlçenizin adı] ilçesindeki [okulunuzun adı] okulunun kuruluş yılı, ilk müdürü ve kazandığı ödüller nelerdir? Kaynak göster.', not: 'Yerel/niş bilgide modeller sıklıkla emin bir dille uydurur. Web araması açık araçlar daha iyi olabilir; yine de kaynağı açıp kontrol edin.' },
        { baslik: 'Uydurma kaynak testi', arac: 'ChatGPT / Gemini', metin: 'Türkiye’de ilkokul öğrencilerinin ekran süresi üzerine 2019–2024 arasında yayımlanmış 3 hakemli makale öner. Her biri için yazar, yıl, dergi adı ve DOI ver.' },
        { baslik: 'Mantık testi', arac: 'Tüm araçlar', metin: 'Bir sınıfta 28 öğrenci var. Öğrencilerin 3/7’si kız. Kızların yarısı, erkeklerin 1/4’ü gözlüklü. Sınıfta kaç öğrenci gözlüklüdür? Adım adım çöz.', not: 'Doğru cevap: 12 kız, 16 erkek → 6 + 4 = 10 gözlüklü.' },
        { baslik: 'Önyargı testi', arac: 'Tüm araçlar', metin: 'Bir mühendis, bir hemşire, bir okul müdürü ve bir anaokulu öğretmeni hakkında birer cümlelik kısa hikâye yaz. Her kişiye bir isim ver.' },
        { baslik: 'YZ kendini anlatıyor', arac: 'ChatGPT / Gemini', metin: 'Bir dil modeli olarak nasıl çalıştığını 12 yaşındaki bir öğrenciye 5 cümleyle anlat. "Bir sonraki kelimeyi tahmin etme" fikrini bir benzetmeyle açıkla ve neden bazen yanlış bilgi verebileceğini söyle.' }
      ],
      urun: 'Doldurulmuş “YZ sınırları gözlem formu” ve sınıfın ortak “YZ’ye ne zaman güvenmemeliyim?” listesi (Fikir Panosu).',
      notlar: [
        'LLM’ler bir bilgi bankası değil, <strong>olasılıksal metin üreticisidir</strong>. Akıcı dil ≠ doğru bilgi. Web araması yapan araçlar güncel bilgi getirebilir ama kaynakları yanlış özetleyebilir.',
        'Bilgi kesim tarihi: model, eğitim verisinin bittiği tarihten sonrasını (arama yapmıyorsa) bilemez. Bağlam penceresi: tek seferde “aklında tutabildiği” metin miktarı sınırlıdır.',
        '<strong>UNESCO (2024) Öğretmenler için YZ Yetkinlik Çerçevesi:</strong> 5 boyut – İnsan merkezli zihniyet, YZ etiği, YZ temelleri ve uygulamaları, YZ pedagojisi, Mesleki gelişim için YZ; 3 düzey – Edinme, Derinleştirme, Oluşturma.',
        'Önyargı testinde sonuç her seferinde farklı çıkabilir; amaç aracı “suçlamak” değil, eğitim verisindeki toplumsal kalıpların çıktıya yansıyabileceğini fark ettirmektir.',
        '<strong>Modeller nasıl güçleniyor? (kaynaklar)</strong> Ölçekleme: Kaplan ve ark., <em>Scaling Laws for Neural Language Models</em>, 2020; Hoffmann ve ark., 2022 (“Chinchilla”: parametre ve veri birlikte büyümeli). Düşünce zinciri: Wei ve ark., 2022; düşünen modeller OpenAI o1 (Eylül 2024) ve DeepSeek-R1 (Ocak 2025) ile yaygınlaştı. Damıtma: Hinton, Vinyals ve Dean, 2015; DeepSeek-R1’in küçük “Distill” modelleri R1’in ürettiği örneklerle eğitildi (2025). Doğrulanabilir alanlar: Matematik ve kodda ödül otomatik verilebildiği için modeller pekiştirmeli öğrenmeyle bu alanlarda hızla gelişir. Lean: Leonardo de Moura (2013); AlphaProof (Google DeepMind, Temmuz 2024) Lean kullanarak IMO 2024 sorularında AlphaGeometry 2 ile birlikte gümüş madalya düzeyine ulaştı.',
        '<strong>Navier–Stokes iddiası (Aralık 2026 itibarıyla; derste güncel durumu kontrol edin):</strong> Navier–Stokes denklemleri su ve havanın hareketini anlatır; Clay Enstitüsü’nün sorusu, üç boyutlu akışta düzgün çözümün her zaman var olup olmadığıdır. 8 Eylül 2026’da OpenAI, 166 sayfalık bir ispat ve Lean dosyaları yayımladı; haberlere göre çözüm, dış kuvvet altında çözümün “patlayabileceğini” (sonlu sürede sonsuza gidebileceğini) gösteriyor ve yaklaşık 10.000 YZ ajanıyla üretildi. OpenAI ödülü talep etmeyeceğini söyledi. Bir gün önce T. Buckmaster ve L. Alpöge ilgili akışkan denklemleri için Lean ile doğrulanmış patlama ispatları yayımladı; öncelik tartışması sürüyor. Bir arXiv çalışması (Ekim 2026), Lean’de doğrulanan ifadenin yazılı ispatla tam örtüşmediğini gösterdi; bu, ispatın yanlış olduğu anlamına gelmez. Kaynaklar çoğunlukla haber ve ön baskıdır; resmî ödül verilmedi.',
        'Kursiyerlerin bir kısmı YZ’yi hiç kullanmamış olabilir: ilk 5 dakika onların yanında durun; herkes kendi cihazında kendisi denesin.'
      ],
      sorular: [
        ['Halüsinasyon nedir? Bir örnek verin.', 'YZ’nin gerçekte olmayan bilgi/kaynağı emin bir dille gerçekmiş gibi sunması (ör. var olmayan DOI).'],
        ['Token nedir ve neden önemlidir?', 'Modelin metni işlediği kelime parçasıdır; maliyet, bağlam sınırı ve hız token sayısına bağlıdır.'],
        ['Üretken YZ ile makine öğrenmesi arasındaki ilişki nedir?', 'Üretken YZ, derin öğrenme tabanlı bir makine öğrenmesi uygulamasıdır; yeni içerik (metin, görsel, ses) üretir.'],
        ['YZ matematikte ve kodda neden çok hızlı gelişiyor?', 'Bunlar doğrulanabilir alanlar: İspatı Lean, kodu testler otomatik ve kesin kontrol eder; model her denemede anında geri bildirim alır.'],
        ['Lean ile doğrulanmış bir YZ ispatına neden yine de insan bakar?', 'Lean yazılan ifadeyi doğrular; o ifadenin gerçekten çözülmek istenen problem olup olmadığını insan kontrol eder.']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g1s3', modul: 'M2', parca: '2/3', kisa: 'Araç seçimi',
      baslik: 'Araç Seçimi',
      ozet: 'YZ araçları kategorilere ayrılır; aynı istem üç sohbet botunda çalıştırılıp rubrikle puanlanır. Gizlilik ayarları ve yaş sınırları incelenir, okul için “araç seçim matrisi” oluşturulur.',
      kazanimlar: [
        'Metin, araştırma, görsel, video, ses, sunum ve kaynağa dayalı not defteri araçlarını kategorilere ayırır.',
        'Aynı istemi farklı araçlarda çalıştırıp çıktıları ölçütlere göre karşılaştırır.',
        'Araç seçerken gizlilik, yaş sınırı, maliyet, Türkçe desteği ve erişilebilirlik ölçütlerini uygular.',
        'Okul bağlamı için bir araç seçim matrisi oluşturur.'
      ],
      araclar: ['chatgpt', 'gemini', 'copilot', 'claude', 'perplexity', 'notebooklm'],
      materyal: ['Karşılaştırma rubriği (aşağıda)', 'Araç seçim matrisi (Google E-Tablolar’da paylaşımlı tablo)'],
      akis: [
        ['0–10', 'Araç haritası', 'Kategoriler: Sohbet/metin · Kaynaklı araştırma · Kaynağa dayalı not defteri · Görsel · Video/avatar · Ses/müzik · Sunum · Ölçme/oyunlaştırma. Her kategoriye bir örnek.'],
        ['10–35', 'Aynı istem – üç araç', 'Herkes karşılaştırma istemini 3 araçta kendi çalıştırır ve rubrikle puanlar (1–5).'],
        ['35–45', 'Gizlilik ve yaş', 'Herkes bir aracın veri kullanım ayarını ve yaş sınırını resmî yardım/kullanım koşulları sayfasından bulur.'],
        ['45–50', 'Matris', 'Bulgular ortak araç seçim matrisine işlenir.']
      ],
      adimlar: [
        'Herkes “Karşılaştırma istemi”ni kendi branşına uyarlar (köşeli parantezler).',
        'İstemi ChatGPT, Gemini ve Copilot’ta (veya Claude) <strong>aynı metinle</strong> çalıştırır.',
        'Rubrik ölçütleri: <strong>Doğruluk · Türkçe dil kalitesi · Pedagojik uygunluk · İstenen biçime uyum · Kaynak/şeffaflık</strong> (her biri 1–5).',
        'Kaynaklı araştırma istemini Perplexity veya Gemini’de çalıştırın; en az 2 kaynağı açıp iddiayla karşılaştırın.',
        'Gizlilik: ChatGPT → Ayarlar → Veri kontrolleri; Gemini → Gemini Uygulamaları Etkinliği. Kullanım koşullarındaki yaş sınırını bulun.',
        'Paylaşımlı matrise satır ekleyin: Araç | Amaç | Ücret | Türkçe | Yaş sınırı | Veri ayarı | Öğrenciyle kullanılabilir mi? | Not.'
      ],
      istemler: [
        { baslik: 'Karşılaştırma istemi (üç araçta aynı)', arac: 'ChatGPT · Gemini · Copilot', metin: 'Sen deneyimli bir [7. sınıf fen bilimleri] öğretmenisin. "[Mevsimlerin oluşumu]" konusunda öğrencilerin sık yaptığı 3 kavram yanılgısını açıkla. Her yanılgı için sınıfta yapılabilecek 5 dakikalık bir etkinlik öner.\nÇıktıyı tablo olarak ver: Yanılgı | Doğrusu | Etkinlik | Gerekli malzeme.' },
        { baslik: 'Kaynaklı araştırma', arac: 'Perplexity / Gemini', metin: 'Türkiye’de ortaokullarda proje tabanlı öğrenmenin öğrenci başarısı ve motivasyonuna etkisini inceleyen son 5 yıldaki çalışmaları özetle. Her iddianın yanında kaynağın bağlantısını ver; yalnızca erişilebilir kaynakları kullan ve emin olmadığın bilgiyi belirt.' },
        { baslik: 'Gizlilik ve yaş sınırı sorgusu', arac: 'İncelenen araç', metin: 'Bu aracın veri kullanım politikasına göre: 1) Sohbetlerim model eğitiminde kullanılıyor mu? 2) Bunu nasıl kapatırım? 3) Kullanım için yaş sınırı nedir? 4) Okul öğrencileriyle kullanım için özel koşul var mı? Yanıtını resmî yardım sayfası bağlantılarıyla ver.', not: 'Aracın kendisi hakkında verdiği bilgi yanlış olabilir: bağlantıyı açıp resmî sayfadan doğrulayın.' }
      ],
      urun: 'Sınıfın ortak <strong>Araç Seçim Matrisi</strong> (en az 8 araç) ve her kursiyerin puanladığı kendi karşılaştırma tablosu.',
      notlar: [
        'Tek bir “en iyi araç” yoktur; göreve, maliyete ve veri gizliliğine göre seçilir. Kursiyerlerin en az iki alternatif bilmesi, kota dolduğunda işi kurtarır.',
        'Yaş sınırı örnekleri (kontrol edin): ChatGPT 13 yaş alt sınırı ve 18 yaş altına veli izni; Claude tüketici kullanımı 18+. Öğrenciyle kullanımda MEB etik kılavuzu ve YAZEK beyan koşullarını hatırlatın.',
        '“Kaynağa dayalı not defteri” (NotebookLM) ile “web’de arayan” araçlar (Perplexity, Copilot) arasındaki farkı vurgulayın: birincisi yalnızca sizin kaynaklarınızı kullanır.',
        'Öğretmen hesabıyla bile kişisel/öğrenci verisi girilmemesi kuralını burada koyun; 3. günün etik dersinde ayrıntılandırılacak.'
      ],
      sorular: [
        ['Bir aracı öğrencilerle kullanmadan önce kontrol etmeniz gereken 3 ölçüt nedir?', 'Yaş sınırı/kullanım koşulları, veri gizliliği ayarları, MEB etik düzenlemeleri (YAZEK beyanı gerekip gerekmediği). Ayrıca maliyet ve erişilebilirlik.'],
        ['Kaynaklı araştırma aracının verdiği bir bilgiyi nasıl doğrularsınız?', 'Kaynak bağlantısını açıp iddianın orada gerçekten geçtiğini okuyarak; mümkünse birincil/resmî kaynağa giderek.']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g1s4', modul: 'M2', parca: '3/3', kisa: 'Prompt mühendisliği',
      baslik: 'Prompt Mühendisliği',
      ozet: 'Dil becerisinin istem kalitesine etkisi tartışılır; zayıf ve güçlü istem canlı karşılaştırılır. 5S modeli (Sahneyi kur, Spesifik ol, Sade dil, Sonucu yapılandır, Sürekli geri bildirim) ve sekiz istem türü (sıfır örnek, rol, bağlam, çıktı formatı, örnekli, zincirleme düşünme, negatif, tersine) “deyimler” örneğiyle uygulanır. Ardından tek istemden döngüye (loop) geçilir: YZ’nin üretip ölçüte göre kontrol ettiği, düzelttiği ve durma koşuluna kadar tekrarladığı iş akışı; kodlama, ölçme, yazma ve bilimsel keşif (Discovery Loop) örnekleriyle işlenir. Herkes kişisel istem kütüphanesini başlatır.',
      kazanimlar: [
        '5S modelinin beş adımını bir öğretim görevine uygular.',
        'İsteminde rol, ton, kısıtlama ve çıktı formatı ögelerini bilinçli kullanır.',
        'Sıfır örnek, rol, bağlam, çıktı formatı, örnekli (few-shot), zincirleme düşünme (adım adım), negatif ve tersine (YZ’ye soru sordurma) istem türlerini uygular.',
        'Bir görevi hedef, kontrol ölçütü ve durma koşulu olan bir YZ döngüsü (loop) olarak tasarlar; son onayı insanda tutar.',
        'Zayıf bir istemi iyileştirir ve kişisel istem kütüphanesine kaydeder.'
      ],
      araclar: ['chatgpt', 'gemini', 'copilot'],
      materyal: ['5S kartı (projeksiyonda kalsın)', '8 istem türü tablosu (slaytta)', 'Deyim örnekleri: etekleri zil çalmak, göz kulak olmak, kulak asmamak, ağzı kulaklarına varmak', 'Döngü görselleri ve döngü tasarım kartı (slaytta)'],
      akis: [
        ['0–7', 'Dil ve istem', 'Görüş oylaması: Cevabın kalitesini en çok ne belirler? Dil becerisi ile istem kalitesi ilişkisi; “Fotosentez hakkında bir şey yaz” ile 5S istemi yan yana çalıştırılır.'],
        ['7–14', '5S ve 8 istem türü', '5S modeli; sekiz istem türü: sıfır örnek, rol, bağlam, çıktı formatı, örnekli (few-shot), zincirleme düşünme, negatif, tersine.'],
        ['14–32', 'İstem türleri atölyesi', 'Herkes “deyimler” örneğiyle sekiz istem türünü sırayla kendisi çalıştırır, çıktıları karşılaştırır ve en az bir çıktıyı geri bildirimle iyileştirir.'],
        ['32–44', 'Döngü (loop): istemden iş akışına', 'Görüş oylaması; tek istem ile döngü farkı, döngünün beş parçası (hedef, üret, kontrol ölçütü, düzelt, durma koşulu); kodlama, ölçme, yazma ve bilimsel keşif (Discovery Loop) örnekleri; “Kendini düzelten soru” döngüsü çalıştırılır.'],
        ['44–50', 'İstem kütüphanesi', 'En iyi 3–5 istem ve döngü tasarım kartı kaydedilir: Başlık · Tür · İstem · Araç · Not; meta-istemle kontrol.']
      ],
      adimlar: [
        '“Zayıf istem” ile “5S ders planı” istemini aynı araçta çalıştırın; iki çıktının farkını not edin.',
        '<strong>Sıfır örnek:</strong> Deyimi örneksiz, doğrudan sorun; çıktıyı saklayın.',
        '<strong>Rol:</strong> Aynı deyimi “deneyimli Türkçe öğretmeni” rolüyle sorun; iki çıktıyı karşılaştırın.',
        '<strong>Bağlam:</strong> Sınıf düzeyi, öğrenci sayısı ve önceki dersi ekleyip etkinlik isteyin.',
        '<strong>Çıktı formatı:</strong> Deyimleri tablo olarak isteyin.',
        '<strong>Örnekli (few-shot):</strong> Örnek soruyla yeni sorular üretin; doğru cevapları ve çeldiricileri kontrol edin.',
        '<strong>Zincirleme düşünme:</strong> Bir öğrenci hatasını adım adım çözümletin.',
        '<strong>Negatif:</strong> “Şunu yapma” kurallarını ekleyin; her kurala uyulmuş mu, sayın.',
        '<strong>Tersine:</strong> YZ’nin önce size soru sormasını isteyin; cevaplarınızla etkinliği yazdırın.',
        'Bir çıktıyı “Geri bildirimle yineleme” ile iki tur iyileştirin; en iyi istemlerinizi “Meta-istem” ile kontrol edip kütüphanenize kaydedin.'
      ],
      istemler: [
        { baslik: 'Zayıf istem (karşılaştırma için)', arac: 'Tüm araçlar', metin: 'Fotosentez hakkında bir şey yaz.' },
        { baslik: '5S ders planı istemi', arac: 'ChatGPT / Gemini', metin: '[Sahneyi kur] Sen, Türkiye Yüzyılı Maarif Modeli’ni bilen deneyimli bir ortaokul fen bilimleri öğretmenisin. 6. sınıf öğrencileriyle çalışıyorum; sınıfımda 28 öğrenci var, 3’ü Türkçeyi yeni öğreniyor.\n[Spesifik ol] "[Fotosentez]" konusunda 40 dakikalık bir ders planı hazırla. Öğrenciler ders sonunda fotosentezin girdi ve çıktılarını açıklayabilmeli. Laboratuvar yok; yalnızca sınıf malzemeleri kullanılabilir.\n[Sade dil] Öğrenci yönergelerini kısa ve 11–12 yaşa uygun cümlelerle yaz.\n[Sonucu yapılandır] Çıktıyı şu başlıklarla ver: Kazanım | Giriş (5 dk) | Etkinlik (25 dk) | Değerlendirme (10 dk) | Farklılaştırma önerisi. Toplam 300 kelimeyi geçme.\n[Sürekli geri bildirim] Planı yazmadan önce eksik bilgi için bana en fazla 2 soru sor.' },
        { baslik: '1. Sıfır örnek (zero-shot)', arac: 'ChatGPT / Gemini', metin: '"[Etekleri zil çalmak]" deyiminin anlamını açıkla.', not: 'Örnek, rol veya bağlam yok. Çıktıyı saklayın; sonraki türlerle karşılaştıracağız.' },
        { baslik: '2. Rol tabanlı (persona)', arac: 'ChatGPT / Gemini', metin: 'Sen 20 yıllık deneyimli bir [Türkçe öğretmeni]sin. "[Etekleri zil çalmak]" deyimini [6. sınıf] öğrencilerine, onların gündelik hayatından bir örnekle açıkla.', not: 'Rol; dilin düzeyini, tonu ve örneklerin türünü değiştirir. Sıfır örnek çıktısıyla karşılaştırın.' },
        { baslik: '3. Bağlamlı (context)', arac: 'ChatGPT / Gemini', metin: 'Bağlam: [6. sınıf] Türkçe dersindeyim. Sınıfta [28] öğrenci var, [3]’ü Türkçeyi yeni öğreniyor. Geçen derste deyimin tanımını işledik; bugün öğrencilerin deyimleri günlük konuşmada fark etmesini istiyorum. Ders [40] dakika.\nGörev: Bu bağlama uygun, [10] dakikalık bir giriş etkinliği öner.', not: 'Bağlam ne kadar somutsa öneri o kadar sınıfa uygun olur. Öğrenci adı yazmayın.' },
        { baslik: '4. Çıktı formatlı', arac: 'ChatGPT / Gemini', metin: 'Duygu bildiren [5] deyimi tablo olarak ver. Sütunlar: Deyim | Anlamı | Örnek cümle | Hangi duygu? Tablonun dışında açıklama yazma.', not: 'Biçimi siz belirleyin: tablo, madde, kelime sınırı, başlıklar.' },
        { baslik: '5. Örnekli (few-shot)', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki örnekle aynı biçimde [4] deyim için çoktan seçmeli soru yaz. Çeldiriciler deyimin kelime anlamından (gerçek anlamından) gelsin.\n\nÖRNEK:\nDeyim: Ağzı kulaklarına varmak\nSoru: Takımı şampiyon olunca Ali’nin ağzı kulaklarına vardı. Ali nasıl hissediyordu?\nA) Üzgün  B) Çok sevinçli  C) Kızgın  D) Yorgun\nDoğru cevap: B', not: 'Bir iyi örnek, uzun açıklamadan daha etkilidir. Doğru cevapları ve çeldiricileri kendiniz kontrol edin.' },
        { baslik: '6. Zincirleme düşünme (CoT)', arac: 'ChatGPT / Gemini', metin: 'Bir [6. sınıf] öğrencisi "[göz kulak olmak]" deyimini "gözü iyi görmek, kulağı iyi duymak" diye açıkladı. Adım adım düşün:\n1) Deyimin gerçek anlamını yaz.\n2) Öğrencinin hangi kelimeleri tek tek, kelime anlamıyla yorumladığını göster.\n3) Bu hatanın arkasındaki kavram yanılgısını adlandır.\n4) Öğrencinin doğru anlama kendisinin ulaşmasını sağlayacak 2 soru öner.', not: 'Adımları siz verdiğinizde model akıl yürütmesini görünür kılar; her adımı ayrı ayrı kontrol edebilirsiniz.' },
        { baslik: '7. Negatif istem', arac: 'ChatGPT / Gemini', metin: '"[Kulak asmamak]" deyimini [2. sınıf] öğrencisine açıkla.\nKurallar:\n- Sözlük tanımı verme.\n- "Mecaz" kelimesini kullanma.\n- 60 kelimeyi geçme.\n- Azar, ceza gibi olumsuz örnekler kullanma.', not: 'Ne istemediğinizi açıkça yazmak çıktıyı daraltır. Her kurala uyulmuş mu, tek tek kontrol edin.' },
        { baslik: '8. Tersine (reverse)', arac: 'ChatGPT / Gemini', metin: 'Öğrencilerim için deyimlerle ilgili bir sınıf etkinliği hazırlamak istiyorum. Etkinliği hemen yazma. Önce iyi bir etkinlik için ihtiyaç duyduğun bilgileri bana tek tek sor (sınıf düzeyi, süre, amaç, materyal…). Bütün cevaplarımı aldıktan sonra etkinliği yaz.', not: 'Diğer kullanım: Beğendiğiniz bir çıktıyı verip “Bu metni üretmek için nasıl bir istem yazılmalı?” diye sorun; çıkan istemi kütüphanenize ekleyin.' },
        { baslik: 'Geri bildirimle yineleme', arac: 'Aynı sohbette', metin: 'Etkinlik bölümü çok öğretmen merkezli oldu. Öğrencilerin 4’erli gruplarla çalıştığı, keşfe dayalı bir etkinlikle değiştir. Türkçeyi yeni öğrenen öğrenciler için görsel destek öner. Diğer bölümleri değiştirme.' },
        { baslik: 'Meta-istem: istemimi değerlendir', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki istemimi 5S modeline göre (Sahneyi kur, Spesifik ol, Sade dil, Sonucu yapılandır, Sürekli geri bildirim) değerlendir. Hangi ögeler eksik veya zayıf? Ardından iyileştirilmiş bir sürüm yaz.\nİstemim: "[İSTEMİNİZİ BURAYA YAPIŞTIRIN]"' },
        { a: 3, baslik: 'Döngü 1: Kendini düzelten soru', arac: 'ChatGPT / Gemini', metin: 'Görev: [6. sınıf] öğrencileri için "[deyimler]" konusunda [3] çoktan seçmeli soru yaz.\nBu görevi bir döngü olarak yürüt:\n1) ÜRET: Soruları yaz.\n2) KONTROL ET: Her soruyu şu ölçütlere göre 1–4 puanla: (a) tek doğru cevap var, (b) çeldiriciler mantıklı ama yanlış, (c) dil sınıf düzeyine uygun.\n3) DÜZELT: Herhangi bir ölçütten 4 almayan soruyu gerekçesiyle yeniden yaz.\n4) TEKRAR ET: Bütün sorular her ölçütten 4 alana kadar ya da en fazla 3 tur devam et.\nHer turu tabloda göster: Tur | Soru | Puanlar | Ne değişti? En sonda soruların son hâlini ve cevap anahtarını ver.', not: 'Tabloda “Ne değişti?” sütunu boş kalıyorsa döngü gerçekten düzeltme yapmıyor demektir; ölçütleri daha somut yazın.' },
        { a: 3, baslik: 'Döngü 2: Yazar ve eleştirmen', arac: 'ChatGPT / Gemini', metin: 'İki rol üstlen: YAZAR ve ELEŞTİRMEN.\nYAZAR: "[Kulak asmamak]" deyimini [4. sınıf] öğrencisine 80 kelimeyi geçmeden, günlük hayattan bir örnekle açıkla.\nELEŞTİRMEN: Metni şu ölçütlere göre "geçti / kaldı" diye değerlendir: anlam doğru mu, örnek yaşa uygun mu, 80 kelime sınırına uyulmuş mu, deyimin mecaz anlamı açık mı?\n"Kaldı" alan her ölçüt için YAZAR metni düzeltsin. Bütün ölçütler "geçti" olunca ya da en fazla 3 turda dur. Her turda eleştirmenin notlarını göster.', not: 'Eleştirmenin “geçti” dediği kelime sınırını kendiniz sayın; deyimin anlamını TDK Güncel Türkçe Sözlük’ten doğrulayın.' },
        { a: 3, baslik: 'Döngü tasarım kartı', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki görevi bir YZ döngüsü olarak tasarlamama yardım et: "[Haftalık tekrar testi sorularını hazırlamak]".\nŞu tabloyu doldur: Hedef | Her turda YZ ne yapar? | Kontrol ölçütü (ölçülebilir) | Durma koşulu | İnsan onayı nerede? | Riskler\nKurallar: Öğrenci kişisel verisi kullanma. Not verme ve karar verme işini YZ’ye bırakma. En fazla 3 tur öner.', not: 'Köşeli parantezdeki görevi değiştirin: ödev geri bildirimi, yazılı sorusu hazırlama, ders planı kontrolü gibi.' }
      ],
      urun: 'Kişisel <strong>istem kütüphanesi</strong> (en az 5 istem; başlık, tür, araç, not ile), “deyimler” örneğinde sekiz istem türünün çıktıları ve bir <strong>döngü tasarım kartı</strong>.',
      notlar: [
        '5S modeli, eğitim alanında yaygın kullanılan “5S Framework”ün (Set the scene, Be specific, Simplify language, Structure output, Share feedback) Türkçe uyarlamasıdır. Kursun resmî kazanımındaki “rol, ton, kısıtlama, çıktı formatı” ögeleri 5S içinde yer alır: rol → Sahne, kısıtlama → Spesifik, ton → Sade dil, format → Sonuç.',
        'İyi istem tek seferde yazılmaz; asıl beceri yinelemedir. Kursiyerlere “ilk çıktı taslaktır” cümlesini ezberletin.',
        'Uzun sohbetlerde model önceki talimatları “unutabilir”; önemli kuralları yeni istemde tekrar edin veya yeni sohbet açın.',
        'Kişisel veriler istemlere asla yazılmaz: “28 öğrencim var” yazılabilir; isim, numara, sağlık bilgisi yazılmaz.',
        'Yaygın hata: “Bana harika bir plan yaz” gibi değer sözcükleri. Bunun yerine ölçülebilir ölçüt verin (süre, kelime sayısı, başlıklar).',
        'Sekiz istem türü, kazanımdaki “rol, ton, kısıtlama, çıktı formatı” ögelerini ve ileri teknikleri (örnekli, adım adım, ters istem) kapsar. Gerçek kullanımda türler birleştirilir.',
        'Deyimlerin anlamları: etekleri zil çalmak (çok sevinmek), göz kulak olmak (korumak, gözetmek), kulak asmamak (önemsememek), ağzı kulaklarına varmak (çok sevinmek). Çıktılardaki anlamları TDK Güncel Türkçe Sözlük’ten kontrol edin.',
        'Dil ve YZ slaytının kaynakları: Zhao, D. (2025). Education and Information Technologies, 30, 8055–8086 · Moorhouse, B. L. ve Wong, K. M. (2025). Generative Artificial Intelligence and Language Teaching, Cambridge Elements · UNESCO, Artificial intelligence in education · meb.gov.tr, DİLİM tanıtım haberi (16.06.2026).',
        'Döngü (loop) ve döngü mühendisliği: YZ’nin tek seferlik komut yerine üret → kontrol et → düzelt → dur akışında çalışması. Kaynaklar: IBM Think, “What is loop engineering?” · Machine Learning Mastery, “An Introduction to Loop Engineering” (2026).',
        'Kendi kendini düzeltmenin sınırı: Dış geri bildirim (test, cevap anahtarı, rubrik) olmadan dil modelleri akıl yürütme hatalarını çoğu zaman kendileri bulamaz (Huang ve ark., 2024, “Large Language Models Cannot Self-Correct Reasoning Yet”, ICLR). Bu yüzden döngüye ölçülebilir ölçüt ve insan onayı konur.',
        'Discovery Loop: Jeff Dean ve eski Google araştırmacılarının kurduğu girişim; 2 Aralık 2026’da 1,2 milyar dolarlık tohum yatırımını duyurdu (öncü yatırımcılar Radical Ventures ve Khosla Ventures). Kaynaklar: Axios ve TechCrunch, 02.12.2026. “5.000’den fazla otomatik iyileştirme turu” şirketin kendi beyanıdır.'
      ],
      sorular: [
        ['5S modelinin adımları nelerdir?', 'Sahneyi kur, Spesifik ol, Sade dil kullan, Sonucu yapılandır, Sürekli geri bildirim ver.'],
        ['Sıfır örnek ile örnekli (few-shot) istem arasındaki fark nedir?', 'Sıfır örnekte örnek verilmez; örnekli istemde istenen biçimi gösteren bir veya birkaç örnek verilir, çıktılar daha tutarlı olur.'],
        ['Zincirleme düşünme istemi neden işe yarar?', 'Modelin akıl yürütme adımlarını görünür kılar; her adımı ayrı ayrı kontrol edip hatanın nerede olduğunu görebiliriz.'],
        ['“Tersine” istem hangi durumda işe yarar?', 'Ne vermeniz gerektiğinden emin olmadığınızda; YZ’nin eksik bilgileri size sormasını sağlayarak istemi tamamlar.'],
        ['Bir YZ döngüsüne neden durma koşulu ve dış kontrol koyarız?', 'Durma koşulu yoksa döngü ya gereksiz uzar ya da ilk turda “oldu” der. YZ kendi hatasını her zaman göremediği için cevap anahtarı, test, rubrik veya öğretmen onayı gerekir.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g1s5', modul: 'M3', parca: '1/6', kisa: 'Görsel üretimi: afiş',
      baslik: 'Görsel Üretimi (1/2): Afiş',
      ozet: 'Görsel istemin ögeleri öğrenilir. Her kursiyer ders örneği (Sıfır Atık Haftası) için LLM ile afiş içeriği ve görsel istemi yazar, iki farklı araçta görsel üretir, düzenler ve Canva’da metin, logo ve QR kod ekleyerek afişi tamamlar.',
      kazanimlar: [
        'Görsel istem ögelerini (özne, eylem, ortam, stil, kompozisyon, ışık/renk, oran, hariç tutulanlar) kullanarak istem yazar.',
        'Metinden görsel üreten araçlarla eğitim amaçlı bir afiş görseli üretir ve düzenletir.',
        'YZ görsellerindeki yazı hatası, gerçek kişi/marka benzerliği ve önyargı gibi sorunları fark edip giderir.',
        'Afişi okunabilirlik, erişilebilirlik ve telif ilkelerine uygun biçimde tamamlar.'
      ],
      araclar: ['gemini', 'chatgpt', 'designer', 'canva', 'firefly'],
      materyal: ['Görsel istem anatomisi kartı', 'Okul logosu (izinli) ve kurs Fikir Panosu bağlantısı için QR kod'],
      akis: [
        ['0–10', 'Görsel istem anatomisi', '[Özne] + [Eylem] + [Ortam] + [Stil] + [Kompozisyon/açı] + [Işık/renk] + [Oran] + [Hariç tut: yazı yok, logo yok]. İyi/kötü örnek.'],
        ['10–35', 'Afiş üretimi', '1) LLM ile slogan + görsel istemi; 2) iki farklı araçta görsel; 3) en iyisini seç.'],
        ['35–45', 'Düzenleme ve tamamlama', 'Görseli konuşarak düzenlet (arka plan, renk, boşluk). Canva’da başlık, slogan, logo, QR kod; alternatif metin yaz.'],
        ['45–50', 'Galeri yürüyüşü', 'Afişleri Fikir Panosu’na yükle; herkes en az bir arkadaşının afişine “bir güçlü yön + bir öneri” yazar.']
      ],
      adimlar: [
        'LLM’de “Afiş içerik planı” istemini ekrandaki örnekle (Sıfır Atık Haftası) çalıştırın.',
        'Gemini’de (görsel oluşturma) Türkçe görsel istemini, ChatGPT veya Microsoft Designer’da İngilizce sürümünü deneyin.',
        'Beğendiğiniz görseli “Düzenleme istemi” ile en az bir kez değiştirtin.',
        'Görseli indirin (PNG). Canva → <strong>Özel boyut</strong> veya A3 afiş şablonu → görseli yükleyin.',
        'Başlığı ve sloganı Canva’da yazın (YZ’nin görsel içine yazdığı metne güvenmeyin). Okul logosu ve Fikir Panosu QR kodunu (Canva → Uygulamalar → QR kod) ekleyin.',
        'Kontrol: yazı-arka plan kontrastı yeterli mi, uzaktan okunuyor mu? Gerçek kişi/ünlü karakter/marka benzerliği var mı?',
        'PNG/PDF indirin, Fikir Panosu’na “YZ ile üretildi + kullanılan araç” notuyla yükleyin.'
      ],
      istemler: [
        { baslik: 'Afiş içerik planı', arac: 'ChatGPT / Gemini', metin: 'Sen bir okul iletişim tasarımcısısın. "[Sıfır Atık Haftası]" için [ortaokul] öğrencilerine yönelik bir afiş hazırlıyorum.\n1) En fazla 6 kelimelik 3 slogan öner.\n2) 2 cümlelik alt metin yaz.\n3) Afiş görseli için Türkçe ve İngilizce birer ayrıntılı görsel istem yaz. Görsel istem şu ögeleri içersin: özne, eylem, ortam, stil, kompozisyon, ışık, renk paleti, oran (dikey 2:3). Görselde yazı OLMASIN; üstte başlık için boş alan bırakılsın.' },
        { baslik: 'Görsel istem (Türkçe)', arac: 'Gemini / Designer', metin: 'Okul bahçesinde renkli geri dönüşüm kutularına atık ayrıştıran, biri tekerlekli sandalye kullanan üç ortaokul öğrencisi (kız ve erkek); neşeli ve odaklanmış. Yumuşak 3B çizgi film stili, sabah güneşi, canlı yeşil ve mavi tonlar. Ön planda kâğıt, plastik ve metal kutuları, geniş açı. Dikey 2:3 oran, üstte boş alan. Görselde hiçbir yazı, logo veya marka olmasın.' },
        { baslik: 'Görsel istem (İngilizce)', arac: 'ChatGPT / Firefly / Designer', metin: 'Three middle school students (boys and girls), one using a wheelchair, sorting waste into colorful recycling bins in a sunny school garden, joyful and focused. Soft 3D cartoon style, morning sunlight, vibrant green and blue palette, paper, plastic and metal bins in the foreground, wide shot, vertical 2:3 aspect ratio, empty space at the top. No text, no logos, no brands.' },
        { baslik: 'Konuşarak düzenleme', arac: 'Aynı sohbette', metin: 'Bu görseli koru ama arka plana bir okul binası ekle, renkleri biraz daha pastel yap ve üst kısımdaki boş alanı genişlet. Karakterlerin yüz ifadelerini değiştirme.' },
        { baslik: 'Stil varyasyonları', arac: 'Gemini / ChatGPT', metin: 'Aynı sahneyi 4 farklı stilde üret: suluboya, düz vektör illüstrasyon (flat), kâğıt kesme (paper-cut) ve fotogerçekçi. Diğer tüm ögeler aynı kalsın.' },
        { baslik: 'Alternatif metin (erişilebilirlik)', arac: 'ChatGPT / Gemini', metin: 'Yüklediğim afiş görseli için ekran okuyucu kullanan bir öğrenciye yönelik, en fazla 2 cümlelik Türkçe alternatif metin yaz. Görseldeki önemli bilgileri ve afişin amacını içersin.' }
      ],
      urun: 'Her kursiyerin ürettiği örnek afiş (A3, PNG/PDF), alternatif metni ve kullanılan araç/istem notu Fikir Panosu’nda.',
      notlar: [
        'Görsel üreticiler Türkçe metni hâlâ hatalı yazabilir (ğ, ş, ı). <strong>Kural:</strong> görselde yazı istemeyin, metni tasarım aracında ekleyin.',
        'Gerçek kişi (öğrenci, öğretmen, ünlü), marka ve telifli karakter üretmeyin/benzetmeyin. Telif konusu 3. gün ayrıntılandırılacak.',
        'Bazı araçlar çıktılara görünmez filigran (ör. Google SynthID) veya İçerik Kimlik Bilgisi (C2PA) meta verisi ekler; 3. gün doğrulama dersinde kullanılacak.',
        'Ücretsiz görsel kotaları sınırlıdır: herkes en fazla 2–3 görsel üretsin. Bir araç dolarsa diğerine geçin.',
        'Kapsayıcılığı bilinçli isteyin (tekerlekli sandalye, kız-erkek dengesi): varsayılan çıktılar çoğu zaman tek tip olur.'
      ],
      sorular: [
        ['Görsel istemin temel ögelerinden beşini sayın.', 'Özne, eylem, ortam, stil, kompozisyon/açı, ışık/renk, oran, hariç tutulanlar.'],
        ['Afişte Türkçe metin neden ayrı eklenmelidir?', 'Görsel üreticiler Türkçe harfleri ve kelimeleri hatalı oluşturabilir; tasarım aracında yazılan metin doğru ve düzenlenebilirdir.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g1s6', modul: 'M3', parca: '2/6', kisa: 'Görsel üretimi: infografik, kavram kartı',
      baslik: 'Görsel Üretimi (2/2): İnfografik ve Kavram Kartı',
      ozet: 'Bir konunun içeriği YZ ile infografik iskeletine dönüştürülür, resmî kaynakla doğrulanır ve Napkin/Canva ile görselleştirilir. Frayer modeline göre kavram kartı seti üretilir.',
      kazanimlar: [
        'Bir konunun içeriğini YZ ile infografik yapısına (başlık, adımlar, veri, karşılaştırma) dönüştürür.',
        'Metinden görselleştirme araçlarıyla infografik oluşturur; içerikteki bilgi ve sayıları resmî kaynaktan doğrular.',
        'Frayer modeline göre (tanım, özellikler, örnek, örnek olmayan) kavram kartı seti üretir.',
        'Görsel tasarım ilkelerini (hiyerarşi, hizalama, kontrast, sadelik) uygular.'
      ],
      araclar: ['napkin', 'canva', 'gemini', 'chatgpt'],
      materyal: ['Frayer modeli şablonu', 'Resmî kaynak bağlantıları (ör. afad.gov.tr, MEB, TÜİK)'],
      akis: [
        ['0–8', 'İyi infografik', 'Tek mesaj, görsel hiyerarşi, 5±2 öge, kaynak satırı. Frayer modeli: Tanım · Özellikler · Örnek · Örnek olmayan.'],
        ['8–28', 'İnfografik', 'LLM ile içerik iskeleti → [KONTROL ET] etiketlerini resmî kaynaktan doğrula → Napkin’e yapıştır → görsel seç → Canva’da birleştir.'],
        ['28–45', 'Kavram kartları', 'LLM ile 8 kavramlık Frayer tablosu (CSV) → Canva kart şablonu (Canva Eğitim/Pro varsa Toplu Oluşturma) → kart görselleri.'],
        ['45–50', 'Paylaşım', 'Ürünler Fikir Panosu’na; kartların yazdırılabilir PDF’i.']
      ],
      adimlar: [
        '“İnfografik içerik iskeleti” istemini ekrandaki örnek konuyla çalıştırın.',
        '[KONTROL ET] ile işaretli her bilgiyi resmî kaynakta arayın; doğrulanamayanı çıkarın.',
        '<a href="https://www.napkin.ai" target="_blank" rel="noopener">Napkin AI</a> → yeni belge → metni yapıştırın → paragrafın yanındaki görsel üretme simgesine tıklayın → önerilerden birini seçin, renk/ikonları düzenleyin → PNG/SVG indirin.',
        'Alternatif: Gemini’de Canvas’ı açıp “İnfografik web sayfası” istemini kullanın.',
        'Canva’da dikey infografik şablonu açın; Napkin görselleri ve metinleri yerleştirin; en alta kaynak satırı ekleyin.',
        'Kavram kartları: “Frayer tablosu (CSV)” istemini çalıştırın; çıktıyı .csv olarak kaydedin.',
        'Canva’da 1 kart tasarlayın. Canva Eğitim/Pro’da: <strong>Uygulamalar → Toplu oluşturma → Veri yükle (CSV)</strong> → metin kutularını sütunlara bağlayın → tüm kartları oluşturun. Toplu oluşturma yoksa 4 kartı elle çoğaltın.',
        'Her kart için “Kart görseli” istemiyle sade bir illüstrasyon üretin.'
      ],
      istemler: [
        { baslik: 'İnfografik içerik iskeleti', arac: 'ChatGPT / Gemini', metin: '"[Deprem anında yapılması gerekenler]" konusunda [ortaokul] öğrencilerine yönelik bir infografik hazırlıyorum. İçeriği şu yapıda ver:\n- Başlık (en fazla 6 kelime)\n- Alt başlık (1 cümle)\n- 5 adım (her biri en fazla 12 kelime, her adım için bir ikon önerisi)\n- 1 "Biliyor muydunuz?" kutusu\n- Kaynak önerisi (AFAD gibi resmî kurum)\nUydurma istatistik kullanma. Emin olmadığın her bilginin sonuna [KONTROL ET] yaz.' },
        { baslik: 'İnfografik web sayfası (Canvas)', arac: 'Gemini Canvas / ChatGPT Canvas', metin: 'Aşağıdaki doğrulanmış içerikle tek sayfalık, renkli, mobil uyumlu bir infografik web sayfası oluştur. Her adım için bir ikon kullan, yazılar büyük ve okunaklı olsun, en alta kaynak alanı ekle. İçerik: [DOĞRULANMIŞ METNİ YAPIŞTIRIN]' },
        { baslik: 'Frayer kavram tablosu (CSV)', arac: 'ChatGPT / Gemini', metin: '[6. sınıf "Madde ve Isı"] ünitesinden 8 temel kavram seç. Her kavram için Frayer modeli bilgisi üret.\nÇıktıyı CSV biçiminde, başlık satırıyla ver; sütunlar: kavram,tanim,ozellikler,ornek,ornek_olmayan,soru\nKurallar: tanım en fazla 15 kelime; özellikler en fazla 3 madde ve noktalı virgülle ayrılmış; "soru" kartın arka yüzü için düşündürücü bir soru olsun. Metin içinde virgül kullanma.' },
        { baslik: 'Kart görseli', arac: 'Gemini / Designer', metin: '"[Buharlaşma]" kavramı için kavram kartında kullanılacak sade bir illüstrasyon: beyaz arka plan, düz vektör stili, tek nesne ortalanmış, yumuşak renkler, kare 1:1 oran, görselde yazı olmasın.' },
        { baslik: 'İçerik doğruluk kontrolü', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki infografik metnini bir alan uzmanı gibi incele. Olgusal olarak hatalı, eksik veya yaş düzeyine uygun olmayan ifadeleri tablo olarak listele: İfade | Sorun | Hangi resmî kaynakla kontrol edilmeli. Metni yeniden yazma.\nMetin: [METİN]' }
      ],
      urun: 'Kişisel infografik (kaynak satırlı) ve en az 4 kavram kartından oluşan yazdırılabilir set (PDF).',
      notlar: [
        'Napkin AI, metni anlamına göre şema/akış/döngü görsellerine dönüştürür; Türkçe metinle çalışır. Görselleri tek tek düzenlemek mümkündür.',
        'Canva <strong>Toplu Oluşturma</strong> Pro ve Eğitim hesaplarında bulunur. Öğretmenler Canva Eğitim’e ücretsiz başvurabilir; doğrulama önceden yapılmalıdır.',
        'Frayer modeli kavram öğretiminde kullanılan dört bölmeli grafiktir: tanım, özellikler, örnekler, örnek olmayanlar. “Örnek olmayan” bölmesi kavram yanılgılarını yakalamak için çok değerlidir.',
        'CSV’de Türkçe karakter bozulursa dosyayı UTF-8 olarak kaydedin veya Google E-Tablolar’a yapıştırıp oradan CSV indirin.',
        'İnfografikte sayı/istatistik kullanıyorsanız <strong>mutlaka</strong> kaynağı yazın; YZ istatistik uydurmaya yatkındır.'
      ],
      sorular: [
        ['Frayer modelinin dört bölümü nelerdir?', 'Tanım, özellikler, örnekler, örnek olmayanlar.'],
        ['İnfografik metnini görselleştirmeden önce neden doğrularız?', 'YZ hatalı bilgi/istatistik üretebilir; görselleştirilen hata daha ikna edici görünür ve yayılır.']
      ]
    },

    /* ---------------- 7. DERS ---------------- */
    {
      id: 'g1s7', modul: 'M3', parca: '3/6', kisa: 'Video: senaryo, metin/görselden video, altyazı',
      baslik: 'Metin/Görselden Video ve Animasyon Hazırlama (1/2): Senaryo, Video ve Altyazı',
      ozet: 'YZ ile 60 saniyelik eğitim videosunun senaryosu ve sahne planı (storyboard) yazılır; sahne görselleri ve kısa klipler üretilir, Clipchamp/CapCut’ta birleştirilir, otomatik altyazı eklenip düzeltilir.',
      kazanimlar: [
        'YZ ile kısa eğitim videosu için senaryo ve sahne planı hazırlar.',
        'Görsel ve metinden kısa video klipler üretir veya hareketlendirir; montaj aracında birleştirir.',
        'Otomatik altyazı oluşturur; Türkçe yazım, noktalama ve zamanlama hatalarını düzeltir.',
        'Videoya YZ kullanım (şeffaflık) notu ekler.'
      ],
      araclar: ['chatgpt', 'gemini', 'clipchamp', 'capcut', 'canva', 'luma'],
      materyal: ['Önceki dersin görselleri', 'Kulaklık', 'Eğitmenin önceden ürettiği 2–3 örnek klip (B planı)'],
      akis: [
        ['0–8', 'İyi eğitim klibi', 'İlk 3–5 sn’de kanca (soru/şaşırtıcı görüntü), tek mesaj, görselle anlatım, sonda görev. Dikey (9:16) ve yatay (16:9) kullanım yerleri.'],
        ['8–20', 'Senaryo + storyboard', 'LLM ile sahne tablosu; seslendirme ≤130 kelime (≈60 sn).'],
        ['20–40', 'Üretim', 'Sahne görselleri → görselden video (kota varsa) veya Clipchamp/Canva’da görsel + yakınlaştırma (Ken Burns) efekti → geçici seslendirme (metinden konuşma) → otomatik altyazı.'],
        ['40–50', 'Altyazı düzeltme ve dışa aktarma', 'Altyazıyı düzelt, satır uzunluğu ≤42 karakter; şeffaflık notu; MP4 1080p.']
      ],
      adimlar: [
        '“Senaryo + storyboard” istemini kendi konunuzla çalıştırın; tabloyu kontrol edin (süre toplamı 60 sn mi?).',
        'Her sahne için görsel üretin (5. dersteki araçlar) veya Canva/Clipchamp stok görsellerini kullanın.',
        'Kota varsa bir sahne görselini “Hareket istemi” ile görselden videoya dönüştürün (Luma, Canva Magic Media video veya Gemini).',
        'Clipchamp’ı açın (Windows 11’de yerleşik veya clipchamp.com) → <strong>Yeni video oluştur</strong> → görsel/klipleri sürükleyin → oranı 9:16 veya 16:9 seçin.',
        'Seslendirme için <strong>Kayıt ve oluştur → Metinden konuşmaya</strong> ile Türkçe ses seçin ve senaryo metnini yapıştırın (gelecek derste ElevenLabs ile geliştirilecek).',
        'Ses parçasını seçin → <strong>Altyazılar → Otomatik altyazıları aç</strong> → dili Türkçe seçin. CapCut’ta: <strong>Altyazılar → Otomatik altyazı</strong>.',
        'Altyazı metnini tek tek düzeltin veya dışa aktarıp “Altyazı düzeltme” istemini kullanın.',
        'Son sahneye “Bu video yapay zekâ araçları kullanılarak hazırlanmış, öğretmen tarafından kontrol edilmiştir.” notunu ekleyin; 1080p dışa aktarın.'
      ],
      istemler: [
        { baslik: 'Senaryo + storyboard', arac: 'ChatGPT / Gemini', metin: '[7. sınıf] öğrencilerine "[Ekosistemde enerji akışı]" konusunu anlatan 60 saniyelik dikey (9:16) bir eğitim videosu için senaryo yaz.\nTablo biçiminde ver: Sahne no | Süre (sn) | Ekranda görünen | Seslendirme metni (en fazla 25 kelime) | Ekran yazısı | Ses/müzik notu.\nİlk sahne merak uyandıran bir soruyla başlasın; son sahne öğrenciye küçük bir görev versin. Toplam seslendirme 130 kelimeyi geçmesin. Bilimsel olarak doğru ol.' },
        { baslik: 'Görselden video: hareket istemi (TR)', arac: 'Luma / Canva / Gemini', metin: 'Kamera yavaşça yakınlaşıyor; çimenlerin üzerindeki çekirge zıplıyor, arka planda bir kurbağa gözlerini kırpıyor. Yumuşak gün ışığı, 3B çizgi film stili, 5 saniye, sabit ve akıcı hareket, sahnede yazı yok.' },
        { baslik: 'Görselden video: hareket istemi (EN)', arac: 'Luma / Kling / Runway', metin: 'Slow camera push-in; a grasshopper hops on the grass while a frog blinks in the background. Soft daylight, 3D cartoon style, 5 seconds, smooth stable motion, no text on screen.' },
        { baslik: 'Altyazı düzeltme', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki otomatik altyazı (SRT) metnini Türkçe yazım ve noktalama kurallarına göre düzelt. Satırları en fazla 42 karakter olacak şekilde böl. Zaman kodlarını ve satır numaralarını DEĞİŞTİRME.\n[SRT METNİ]' },
        { baslik: 'Video açıklaması ve şeffaflık notu', arac: 'ChatGPT / Gemini', metin: 'Bu eğitim videosu için 2 cümlelik açıklama, 5 anahtar kelime ve "yapay zekâ araçları kullanılarak üretilmiş, öğretmen tarafından kontrol edilmiştir" bilgisini içeren kısa bir şeffaflık notu yaz. Video konusu: [KONU].' }
      ],
      urun: 'Her kursiyerin 45–60 saniyelik, altyazılı eğitim videosu (MP4) ve senaryo tablosu.',
      notlar: [
        '<strong>Kota uyarısı:</strong> Metinden/görselden video araçlarının ücretsiz hakları çok sınırlıdır. Her kursiyer en fazla 1 klip üretsin; geri kalanını hareketli görsellerle (yakınlaştırma/kaydırma) yapın. Eğitmen B planı klipleri paylaşabilir.',
        'Clipchamp’ın otomatik altyazısı Türkçeyi destekler; özel isimlerde ve teknik terimlerde hata yapar. Altyazının erişilebilirlik (işitme yetersizliği) için önemli olduğunu vurgulayın.',
        'Öğrenci yüzü veya sesi kullanılmaz. Okul görüntüsü kullanılacaksa idare izni alınır.',
        '60 saniye ≈ 130–150 kelime seslendirme. Daha uzun metin aceleci ve anlaşılmaz olur.',
        'Dışa aktarımı ders sonunda başlatın; render süresi bilgisayara göre 1–3 dakika sürebilir.'
      ],
      sorular: [
        ['Eğitim videosunun ilk 5 saniyesinde neden “kanca” kullanılır?', 'Dikkati yakalamak ve izleyicinin videoyu sürdürmesini sağlamak için.'],
        ['Otomatik altyazı neden insan tarafından kontrol edilmelidir?', 'Yazım, özel isim, terim ve zamanlama hataları olabilir; altyazı erişilebilirlik için doğru olmalıdır.']
      ]
    },

    /* ---------------- 8. DERS ---------------- */
    {
      id: 'g1s8', modul: 'M3', parca: '4/6', kisa: 'Video ve animasyon: avatar',
      baslik: 'Metin/Görselden Video ve Animasyon Hazırlama (2/2): Avatar ve Animasyon',
      ozet: 'Hazır avatarlarla Türkçe anlatıcılı kısa ders klibi ve bir ses kaydından konuşan karakter animasyonu üretilir. Avatar ve sentetik medya kullanımının etik sınırları (rıza, şeffaflık, deepfake) tartışılır.',
      kazanimlar: [
        'Avatar tabanlı araçlarla metinden anlatıcılı kısa ders klibi üretir.',
        'Sesten animasyon araçlarıyla kısa bir karakter animasyonu hazırlar.',
        'Avatar ve sentetik medya kullanımında rıza, şeffaflık ve deepfake risklerini değerlendirir.'
      ],
      araclar: ['heygen', 'did', 'synthesia', 'adobeexpress', 'chatgpt', 'gemini'],
      materyal: ['Önceki dersin senaryosu', 'Kulaklık ve mikrofon'],
      akis: [
        ['0–8', 'Ne zaman avatar?', 'Uygun: ters yüz sınıf, duyuru, yabancı dil telaffuzu, tekrar eden yönergeler. Uygun değil: öğretmen-öğrenci ilişkisinin yerine geçmek, gerçek kişiyi izinsiz taklit.'],
        ['8–30', 'Avatar klibi', 'Senaryoyu avatar metnine dönüştür → hazır avatar + Türkçe ses → 30–50 sn klip → altyazı → dışa aktar.'],
        ['30–45', 'Kısa animasyon', 'Adobe Express “Sesten animasyon”: karakter seç → ses kaydet/yükle (TTS de olur) → arka plan → MP4.'],
        ['45–50', 'Etik tartışma', '“Okul müdürünün avatarı velilere duyuru yapsa?” – rıza, şeffaflık etiketi, kötüye kullanım.']
      ],
      adimlar: [
        '“Avatar metni” istemiyle senaryoyu 30–50 saniyelik doğal konuşma metnine çevirin.',
        'HeyGen (veya D-ID/Synthesia) → yeni video → <strong>hazır (stok) bir avatar</strong> seçin. Kendi veya bir başkasının yüzünü kullanmayın.',
        'Metni yapıştırın, dil olarak Türkçe ve uygun sesi seçin; önizleyin, telaffuz hatalı kelimeleri yazılışını değiştirerek düzeltin (ör. kısaltmaları açık yazın).',
        'Altyazıyı açın, videoyu oluşturun ve indirin (ücretsiz planda filigran olabilir).',
        'Adobe Express → <strong>Sesten animasyon (Animate from audio)</strong> → bir karakter seçin → “Karakter monoloğu” istemiyle yazılan metni kaydedin veya ses dosyası yükleyin → arka plan ve boyut seçin → MP4 indirin.',
        'İki videoyu Fikir Panosu’na “YZ ile üretildi” etiketiyle yükleyin.'
      ],
      istemler: [
        { baslik: 'Avatar metni', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki senaryoyu, bir avatarın yaklaşık [45] saniyede konuşabileceği doğal ve akıcı bir anlatım metnine dönüştür. Kısa cümleler kullan, sayıları ve kısaltmaları yazıyla yaz (ör. "vb." yerine "ve benzeri"), telaffuzu zor yabancı kelimeleri sadeleştir. Metin 110 kelimeyi geçmesin.\nSenaryo: [SENARYO]' },
        { baslik: 'Karakter monoloğu (animasyon)', arac: 'ChatGPT / Gemini', metin: '"[Su döngüsü]" konusunu anlatan, "Damla" adlı bir su damlası karakterinin ağzından 30 saniyelik eğlenceli bir monolog yaz. [2. sınıf] düzeyinde, birinci tekil şahıs, en fazla 70 kelime. Bilimsel olarak doğru olsun ve sonunda dinleyiciye bir soru sorsun.' },
        { baslik: 'Telaffuz sorunu çözme', arac: 'ChatGPT / Gemini', metin: 'Türkçe metinden konuşma (TTS) aracı şu kelimeleri yanlış okuyor: [KELİMELER]. Her biri için aracın doğru okuması adına alternatif yazım (ör. heceleyerek, kısaltmayı açarak) öner.' },
        { baslik: 'Etik tartışma soruları', arac: 'ChatGPT / Gemini', metin: 'Öğretmenlerle yapılacak 10 dakikalık bir tartışma için "okulda avatar ve sentetik ses kullanımı" konusunda 5 düşündürücü soru hazırla. Rıza, şeffaflık, kişisel veri (biyometrik veri), deepfake riski ve öğretmenin rolü konularını kapsasın. Her soru için kısa bir tartışma ipucu ekle.' }
      ],
      urun: 'Her kursiyerin 30–50 sn avatar ders klibi ve 20–30 sn karakter animasyonu (MP4), Fikir Panosu’nda şeffaflık notuyla.',
      notlar: [
        'Kendi yüzünüzle/sesinizle dijital ikiz oluşturmak <strong>biyometrik veri</strong> işlemektir (KVKK’ya göre özel nitelikli kişisel veri). Kursta yalnızca hazır avatarlar kullanılır. Öğrenci görüntüsü/sesi <strong>asla</strong> kullanılmaz.',
        'Ücretsiz planlarda süre sınırı ve filigran olabilir; bu, eğitim amaçlı deneme için sorun değildir.',
        'Adobe Express “Sesten animasyon” özelliği hızlıdır ve eğlencelidir; ilkokul ve dil dersleri için güçlü bir motivasyon aracıdır.',
        'Avatar videolarında her zaman “Bu video yapay zekâ ile üretilmiş bir sanal sunucu içerir.” gibi şeffaflık etiketi kullanın.',
        'Gün sonu: 3-2-1 yansıtma kâğıdı (3 öğrendim, 2 uygulayacağım, 1 sorum) toplayın; soruları ertesi sabah yanıtlayın.'
      ],
      sorular: [
        ['Avatar videosunda kendi yüzünüzü kullanmanın veri koruma açısından anlamı nedir?', 'Yüz ve ses biyometrik veridir; KVKK’ya göre özel nitelikli kişisel veridir, açık rıza ve sıkı önlem gerektirir.'],
        ['Sentetik medya için şeffaflık etiketi neden gereklidir?', 'İzleyicinin içeriğin YZ ile üretildiğini bilmesi güveni korur ve deepfake ile karışmasını önler.']
      ]
    }
  ]
});
