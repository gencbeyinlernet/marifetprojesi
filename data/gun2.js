/* 2. GÜN – Ses/müzik, iş akışı-portfolyo, makine öğrenmesi, Teachable Machine, Orange, yapay sinir ağları */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 2, renk: 'g2', kisa: 'Üretken YZ, Makine Öğrenmesi, YSA',
  baslik: 'Metinden Sese, İçerik İş Akışı ve Portfolyo · Makine Öğrenmesi, Veri Analitiği ve Uygulamaları · Yapay Sinir Ağları',
  ozet: 'Sabah üretken YZ modülü ses, müzik ve portfolyo ile tamamlanır. Ardından makine öğrenmesinin mantığı fişsiz etkinliklerle kurulur; kursiyerler Antigravity ile ürettikleri HTML ders sayfasını GitHub Pages’te yayımlar, Teachable Machine ile kendi sınıflandırma modelini eğitip bu sayfaya ekler, Kaggle ve Colab ile bir veri setini inceler, Orange ile veri ön işleme, görselleştirme ve karar ağacı uygular. Gün, yapay sinir ağlarının yapısıyla biter.',
  urunler: ['Seslendirme (MP3), sesli özet ve eğitim şarkısı', 'Kişisel dijital portfolyo (Fikir Panosu/Google Sites)', 'GitHub Pages’te yayımlanan HTML ders sayfası (Antigravity ile)', 'Veri temizleme günlüğü (Colab’da ön işleme kararları)', 'ML Problem Kanvası', 'Eğitilmiş ve dışa aktarılmış Teachable Machine modeli', 'Orange iş akışı (.ows): veri görselleştirme + karar ağacı', 'TensorFlow Playground deney notları'],
  hazirlik: ['Antigravity tüm bilgisayarlarda kurulu (yönetici izni gerekir); kursiyerlerin kişisel Google hesabı (18+) var', 'Kursiyerler GitHub doğrulama kodu için e-postalarına erişebiliyor (mümkünse hesap kurstan önce açılır)', 'Orange tüm bilgisayarlarda kurulu ve açılıyor', 'Veri setleri (ogrenci_calisma_aliskanliklari.csv, piknik.csv) ortak klasörde', 'Atık nesneleri setleri (kâğıt, plastik şişe, metal kutu; herkesin ulaşabileceği kadar)', 'Web kameraları ve mikrofonlar test edildi', 'Yazdırılmış ML senaryo kartları (Dosyalar → Kartlar)'],
  saatler: [
    /* ---------------- 1. DERS ---------------- */
    {
      id: 'g2s1', modul: 'M3', parca: '5/6', kisa: 'Metinden sese / müzik üretimi',
      baslik: 'Metinden Sese Dönüştürme / Müzik Üretimi',
      ozet: 'Video senaryosu doğal Türkçe seslendirmeye dönüştürülür; NotebookLM ile kaynaklardan Türkçe sesli özet üretilir; Suno ile eğitim amaçlı kısa bir şarkı/jingle yapılır. Lisans ve ses klonlama riskleri değerlendirilir.',
      kazanimlar: [
        'Metinden sese (TTS) araçlarıyla doğal Türkçe seslendirme üretir; ses, hız ve telaffuzu ayarlar.',
        'Kaynak belgelerden Türkçe sesli özet (podcast) oluşturur ve içeriğini kaynağa göre doğrular.',
        'YZ ile eğitim amaçlı şarkı/jingle üretir; şarkı sözlerinin doğruluğunu ve kullanım lisansını değerlendirir.'
      ],
      araclar: ['elevenlabs', 'clipchamp', 'notebooklm', 'suno', 'chatgpt'],
      materyal: ['Kulaklıklar', 'Önceki günün video senaryosu', 'Ders örneği için 2–3 güvenilir kaynak (PDF/web, ortak klasörde)'],
      akis: [
        ['0–5', 'Neden ses?', 'Erişilebilirlik (görme yetersizliği, okuma güçlüğü), dil öğrenimi, mobil öğrenme. 3 örnek dinletin.'],
        ['5–20', 'Metinden sese', 'Senaryoyu seslendirmeye hazırla → ElevenLabs veya Clipchamp → ses seçimi, hız → MP3 → dünkü videoya ekle.'],
        ['20–32', 'Sesli özet', 'NotebookLM’e kendi kaynaklarını yükle → Çıktı dili Türkçe → Sesli Özet’i özelleştir → dinle, kaynakla karşılaştır.'],
        ['32–45', 'Müzik', 'LLM ile şarkı sözü → doğruluk kontrolü → Suno’da özel (custom) modda söz + stil → 2 sürüm.'],
        ['45–50', 'Lisans tartışması', 'Ücretsiz planlarda ticari olmayan kullanım, atıf; ses klonlamanın biyometrik veri olması.']
      ],
      adimlar: [
        '“Seslendirmeye hazırla” istemiyle dünkü senaryoyu düzenleyin.',
        '<a href="https://elevenlabs.io" target="_blank" rel="noopener">ElevenLabs</a> → Metinden konuşmaya → çok dilli bir model ve Türkçe konuşabilen bir ses seçin → metni yapıştırın → oluşturun → MP3 indirin. (Alternatif: Clipchamp → Kayıt ve oluştur → Metinden konuşmaya → Türkçe ses.)',
        'MP3’ü Clipchamp’taki videonuza ekleyip geçici sesle değiştirin.',
        'NotebookLM → yeni not defteri → 2–3 kaynak ekleyin → <strong>Sesli Özet</strong> → <strong>Özelleştir</strong> → “Sesli özet özelleştirme” istemini yapıştırın → oluşturun.',
        'Sesli özeti 3 dakika dinleyin; kaynakta olmayan bir iddia var mı? Not alın.',
        '“Şarkı sözü” istemini çalıştırın; tüm matematik/bilgi doğruluğunu kontrol edin.',
        '<a href="https://suno.com" target="_blank" rel="noopener">Suno</a> → Oluştur → <strong>Özel (Custom)</strong> mod → sözleri yapıştırın → stil alanına “Suno stil” istemini yazın → oluşturun → en iyi sürümü indirin.'
      ],
      istemler: [
        { baslik: 'Seslendirmeye hazırla', arac: 'ChatGPT / Gemini', metin: 'Bu metni metinden konuşma (TTS) aracı için düzenle: kısaltmaları aç ("vb." → "ve benzeri"), sayıları yazıyla yaz, 20 kelimeden uzun cümleleri böl, doğal duraklama için virgül ekle, anlamı değiştirme.\nMetin: [METİN]' },
        { baslik: 'Sesli özet özelleştirme', arac: 'NotebookLM → Sesli Özet → Özelleştir', metin: 'Bu bölümü [8. sınıf] öğrencilerine yönelik hazırla. Günlük hayattan bir örnekle başla, en önemli 3 kavramı açıkla, sık yapılan bir yanlışı düzelt ve dinleyiciye düşündürücü bir soruyla bitir. Kaynaklarda olmayan bilgi ekleme. Süre kısa olsun.' },
        { baslik: 'Şarkı sözü', arac: 'ChatGPT / Gemini', metin: '[3. sınıf] öğrencileri için "[7’ler çarpım tablosu]"nu öğreten neşeli bir şarkı sözü yaz: 4 dizelik 2 kıta ve tekrar eden 4 dizelik bir nakarat. Dizeler kısa ve ritmik olsun. Tüm matematiksel bilgiler doğru olsun. Sözleri [Kıta 1], [Nakarat], [Kıta 2], [Nakarat] etiketleriyle ver.', not: 'YZ şarkı sözlerinde kafiye için matematiği bozabilir: her çarpımı tek tek kontrol edin.' },
        { baslik: 'Suno stil alanı', arac: 'Suno (Custom → Style)', metin: 'neşeli çocuk şarkısı, ukulele ve el çırpma, 110 BPM, net Türkçe vokal, eğlenceli' },
        { baslik: 'Jingle (okul duyurusu)', arac: 'ChatGPT / Gemini → Suno', metin: 'Okulumuzun "[Sıfır Atık Haftası]" için 15 saniyelik, akılda kalıcı bir jingle sözü yaz: en fazla 4 dize, tekrar eden bir slogan, Türkçe ve kolay telaffuz edilir.' }
      ],
      urun: 'Video için MP3 seslendirme, Türkçe sesli özet ve 1 eğitim şarkısı/jingle; hepsi kullanılan araç ve lisans notuyla Fikir Panosu’nda.',
      notlar: [
        'ElevenLabs’ın ücretsiz planında aylık kredi sınırı ve atıf/ticari kullanım koşulları vardır; güncel koşulları kontrol edin. Clipchamp’ın metinden konuşma özelliği ücretsizdir ve Türkçe sesler içerir.',
        '<strong>Ses klonlama</strong> (kendi sesinizi kopyalamak) biyometrik veri işler; kursta yapılmaz. Öğrenci sesi asla klonlanmaz.',
        'NotebookLM Sesli Özet 2025’ten beri Türkçe dahil 50+ dilde üretilebilir; Ayarlar → Çıktı dili seçilir. Üretim birkaç dakika sürebilir; bu sürede müzik adımına geçin.',
        'Suno ücretsiz planda günlük kredi verir ve ticari olmayan kullanıma izin verir (koşullar değişebilir). Okul sosyal medyasında paylaşmadan önce koşulları okuyun.',
        'Ünlü bir şarkıcının adını/tarzını veya telifli bir şarkının sözlerini istem olarak kullanmayın.'
      ],
      sorular: [
        ['Sesli içerik hangi öğrenci gruplarının erişimini kolaylaştırır?', 'Görme yetersizliği olan, okuma güçlüğü yaşayan, dil öğrenen öğrenciler ve işitsel öğrenmeyi tercih edenler.'],
        ['YZ ile üretilen şarkı sözünde neyi mutlaka kontrol edersiniz?', 'Bilgi/matematik doğruluğunu, yaşa uygunluğu ve telifli içerik içermediğini.']
      ]
    },

    /* ---------------- 2. DERS ---------------- */
    {
      id: 'g2s2', modul: 'M3', parca: '6/6', kisa: 'YZ destekli içerik iş akışı ve portfolyo',
      baslik: 'Yapay Zekâ Destekli İçerik İş Akışı ve Portfolyo',
      ozet: 'Farklı araçlardan gelen çıktılar tek bir öğrenme paketinde birleştirilir. “Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışı belgelenir; akran denetimi yapılır; kişisel dijital portfolyolar YZ kullanım beyanıyla tamamlanır.',
      kazanimlar: [
        'Farklı YZ araçlarının çıktılarını tutarlı bir öğrenme materyali paketinde birleştirir.',
        '“Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışını uygular ve belgeler.',
        'İçerik doğrulama kontrol listesiyle materyalleri denetler.',
        'YZ kullanım beyanı içeren bir dijital portfolyo oluşturur.'
      ],
      araclar: ['googlesites', 'canva', 'chatgpt', 'gemini'],
      materyal: ['İçerik doğrulama kontrol listesi (aşağıda)', '3-2-1 yansıtma kâğıtları'],
      akis: [
        ['0–8', 'İş akışı modeli', 'İnsan döngüde (human-in-the-loop): her üretimden sonra insan doğrular ve düzenler. Kim, hangi aracı, hangi amaçla kullandı?'],
        ['8–30', 'Materyal paketi + portfolyo', 'Afiş, infografik, kartlar, video, avatar, ses ve şarkı tek bir Fikir Panosu’nda veya Google Sites sayfasında; her ürün için “Üretim süreci” kartı.'],
        ['30–42', 'Akran denetimi', 'Herkes yanındaki arkadaşının paketini kontrol listesiyle kendi inceler, en az 3 somut geri bildirim yazar.'],
        ['42–50', 'Modül yansıtması', 'Üretken YZ modülü (6 saat) için 3-2-1; en çok işe yarayan araç oylaması.']
      ],
      adimlar: [
        'Her ürünü katılımcı sayfasındaki Fikir Panosu’na ayrı paylaşım olarak ekleyin; ürünün Canva/Drive paylaşım bağlantısını da yazın (isterseniz paketi Google Sites’ta tek sayfada da toplayın: “[Tema] – YZ Destekli Öğrenme Paketi”).',
        'Her ürünü ayrı kart olarak yükleyin; başlık + 1 cümlelik kullanım önerisi yazın.',
        '“Üretim süreci belgesi” istemiyle her ürün için tablo oluşturup panoya ekleyin.',
        '“YZ kullanım beyanı” istemiyle panonun en üstüne şeffaflık notu ekleyin.',
        'Akran denetimi: aşağıdaki kontrol listesini kullanın – <strong>Doğruluk</strong> (resmî kaynakla karşılaştırıldı mı?), <strong>Düzey</strong> (yaşa uygun mu?), <strong>Kapsayıcılık</strong> (önyargı/kalıp yargı var mı?), <strong>Erişilebilirlik</strong> (altyazı, alt metin, kontrast), <strong>Telif/lisans</strong> (araç koşulları, kaynak gösterimi), <strong>Kişisel veri</strong> (yok mu?), <strong>YZ beyanı</strong> (var mı?).',
        'Geri bildirimleri yorum olarak yazın; herkes kendi paketinde 1 düzeltmeyi hemen yapsın.',
        'Kursiyerler kişisel portfolyolarına (Fikir Panosu/Sites) kendi ürünlerinin bağlantısını ekler.'
      ],
      istemler: [
        { baslik: 'Üretim süreci belgesi', arac: 'ChatGPT / Gemini', metin: 'Aşağıda kullandığım araçları ve adımları not ettim. Bunu bir portfolyo için "Üretim Süreci" tablosuna dönüştür: Ürün | Kullanılan YZ aracı | Kullanılan istem (kısaltılmış) | İnsan katkısı/düzenlemesi | Doğrulama yöntemi | Lisans/kullanım notu. Notlarımda olmayan bilgi ekleme.\nNotlarım: [NOTLAR]' },
        { baslik: 'YZ kullanım beyanı', arac: 'ChatGPT / Gemini', metin: 'Öğretim materyali paketim için en fazla 60 kelimelik bir "Yapay Zekâ Kullanım Beyanı" yaz. İçersin: hangi bölümlerde hangi araçların kullanıldığı ([ARAÇLAR]), içeriğin öğretmen tarafından kontrol edilip düzenlendiği, kişisel veri kullanılmadığı ve materyalin eğitim amaçlı olduğu.' },
        { baslik: 'Uzman gözüyle doğrulama', arac: 'ChatGPT / Gemini', metin: 'Bu materyal metnini bir alan uzmanı ve bir ölçme-değerlendirme uzmanı gözüyle incele. Olgusal hataları, belirsiz ifadeleri, yaş düzeyine uygun olmayan kelimeleri ve kaynak gerektiren iddiaları tablo hâlinde listele: Sorunlu ifade | Sorun türü | Öneri. Metni yeniden yazma.\nMetin: [METİN]' },
        { baslik: 'Materyal paketi kullanım kılavuzu', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki materyallerden oluşan öğrenme paketinin bir derste nasıl kullanılacağını anlatan yarım sayfalık öğretmen kılavuzu yaz: hangi materyal dersin hangi aşamasında (giriş, keşif, açıklama, değerlendirme) ve kaç dakika kullanılır. Materyaller: [LİSTE]' }
      ],
      urun: 'Her kursiyerin kendi “YZ Destekli Öğrenme Paketi” portfolyosu (tüm ürünler + üretim süreci tablosu + YZ beyanı) ve kursiyerlerin kişisel portfolyo bağlantıları.',
      notlar: [
        'Bu ders, üretken YZ modülünün resmî kazanımı olan “farklı araçlardan alınan çıktıları birleştirip düzenler” maddesini karşılar; akran denetimine yeterli süre ayırın.',
        'Fikir Panosu katılımcı sayfasının içindedir, hesap gerektirmez; görsel ve videolar için Canva/Drive paylaşım bağlantısı eklenir. Kalıcı portfolyo için Google Sites kullanılabilir.',
        'Portfolyo bağlantılarını kurs Fikir Panosu’nda toplayın; son gün sunumlarda kullanılacak.',
        'Gözlem: en sık bulunan hata türlerini not edin (ör. kaynak yok, alt metin yok); 3. gün etik derste örnek olarak kullanın.'
      ],
      sorular: [
        ['“İnsan döngüde” ilkesi içerik üretiminde ne anlama gelir?', 'YZ çıktısının yayımlanmadan önce insan tarafından doğrulanması, düzenlenmesi ve sorumluluğunun üstlenilmesi.'],
        ['İçerik doğrulama kontrol listesinin 4 ögesini sayın.', 'Doğruluk, yaş düzeyi, kapsayıcılık, erişilebilirlik, telif/lisans, kişisel veri, YZ beyanı.']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g2s3', modul: 'M4', parca: '1/5', kisa: 'ML’ye temel giriş ve HTML ders sayfası',
      baslik: 'Problem Türleri ve Temel Veri Ön İşleme',
      ozet: 'Önce yapay zekâ günlük örnekler ve kısa bir tarihçeyle (Turing, Cahit Arf, Deep Blue) tanıtılır. Ardından makine öğrenmesi çok temel düzeyde, günlük örneklerle anlatılır: Kural yazmak ile örnekten öğrenmek karşılaştırılır (Atık Ayrıştırıcı, spam filtresi); telefonda yüz tanıma, çeviri, öneri ve harita uygulamaları ile MEB ders materyalindeki örnekler (ikinci el araç fiyatı, öneri sistemleri, labirentteki robot) üzerinden temel terimler, dört öğrenme türü ve üç problem türü (Hangisi? Kaç? Kimler benzer?) gösterilir. Ardından doğrudan HTML tabanlı içeriğe geçilir: Her kursiyer Antigravity’ye “Makine Nasıl Öğrenir?” ders sayfasını (tek dosya, index.html) ürettirir, içeriği kontrol eder ve GitHub Pages’te yayımlar. Veri ön işleme uygulaması modülün Kaggle–Colab ve Orange derslerinde yapılır.',
      kazanimlar: [
        'Yapay zekâyı ve günlük hayattaki makine öğrenmesi uygulamalarını örneklerle açıklar; örneklerden öğrenme mantığını kural tabanlı programlamayla karşılaştırır.',
        'Denetimli, denetimsiz, yarı denetimli ve pekiştirmeli öğrenmeyi; sınıflandırma, regresyon ve kümeleme problem türlerini örneklerle ayırt eder.',
        'Makine öğrenmesinin temel işlem basamaklarını (problem tanımı → veri toplama → veri ön işleme → eğitim → değerlendirme → kullanım) bir örnek üzerinde sıralar.',
        'Bir YZ ajanına (Antigravity) HTML tabanlı bir ders sayfası ürettirir, içeriği doğrular ve GitHub Pages’te yayımlar.'
      ],
      araclar: ['antigravity', 'github'],
      materyal: ['Atık örnekleri: kâğıt, plastik, metal; kuralı bozan örnekler için parlak plastik ambalaj ve boyalı (mat) metal kutu', 'Antigravity kurulu bilgisayarlar ve kişisel Google hesabı (18+)', 'Erişilebilir bir e-posta hesabı (GitHub doğrulama kodu için)', 'B planı: <a href="dosyalar/ml-sayfam/index.html" target="_blank" rel="noopener">örnek ders sayfası</a> (Antigravity açılmazsa indirilip kullanılır)'],
      akis: [
        ['0–4', 'Yapay zekâ nedir?', 'Görüş oylaması: Yapay zekâ gerçekten “akıllı” mı? Günlük örnekler (gülümseyince çeken kamera, kamerayla anlık çeviri, röntgende zatüre tespiti, satranç) ve kısa tarih: Turing 1950, Cahit Arf 1958–59, Deep Blue 1997, derin öğrenme 2012, üretken YZ 2022.'],
        ['4–8', 'Kural mı, örnek mi?', 'Görüş oylaması: Spam filtresi nasıl karar verir? Atık Ayrıştırıcı için yazılan kurallar (“Parlaksa metaldir.”) parlak plastik ambalajda ve mat metal kutuda bozulur; makine öğrenmesinde kuralı model etiketli örneklerden çıkarır.'],
        ['8–14', 'Temel kavramlar ve örnekler', 'Hayatımızdaki makine öğrenmesi: yüz tanıma kilidi, spam filtresi, çeviri, öneri, harita. İkinci el araç örneğiyle özellik, çıktı, algoritma, model; eğitim, doğrulama ve test verisi; dört öğrenme türü; üç problem türü: “Hangisi?” sınıflandırma, “Kaç?” regresyon, “Kimler benzer?” kümeleme.'],
        ['14–36', 'HTML ders sayfası (Antigravity)', 'Masaüstünde boş ml-sayfam klasörü → Antigravity → Open Folder → “ML ders sayfası” istemi → planı oku, düzelt, onayla → index.html’yi tarayıcıda aç ve içeriği kontrol et → gerekirse “Düzeltme” ve “Sayfayı denetlet” istemleri.'],
        ['36–50', 'GitHub’da yayın', 'github.com/signup ile hesap → New repository: ml-sayfam (Public, README) → Add file → Upload files → index.html → Commit. Settings → Pages → main, /(root) → Save → kullaniciadi.github.io/ml-sayfam adresini telefonda aç; Fikir Panosu’na ekle.']
      ],
      adimlar: [
        'Masaüstünde boş bir <code>ml-sayfam</code> klasörü oluşturun. Antigravity’yi açın (kişisel Google hesabı) → <strong>Open Folder</strong> → bu klasörü seçin. Onay ayarı <strong>Request review</strong> olsun.',
        'Agent Manager’da “<strong>ML ders sayfası</strong>” istemini yapıştırın. Ajan önce <strong>plan</strong> gösterecek: Okuyun, eksik varsa yorum yazın, sonra onaylayın.',
        'Oluşan <code>index.html</code>’yi tarayıcıda açın (klasörde çift tıklayın). Bilgiler doğru mu, Türkçe yazım temiz mi, mini test çalışıyor mu? Hata varsa “<strong>Düzeltme</strong>” istemiyle düzelttirin.',
        '<a href="https://github.com/signup" target="_blank" rel="noopener">github.com/signup</a> → e-posta, parola ve <strong>kullanıcı adı</strong> girin (adres olarak görünecek; kısa ve kurumsal seçin) → e-postanıza gelen kodla doğrulayın.',
        'Sağ üstteki <strong>+</strong> → <strong>New repository</strong> → <em>Repository name</em>: <code>ml-sayfam</code> → <strong>Public</strong> → <strong>README</strong> eklemeyi açın → <strong>Create repository</strong>.',
        'Depoda <strong>Add file → Upload files</strong> → <code>index.html</code>’yi sürükleyin → <strong>Commit changes</strong>.',
        '<strong>Settings → Pages</strong> → <em>Source</em>: <strong>Deploy from a branch</strong> → <em>Branch</em>: <strong>main</strong>, <strong>/(root)</strong> → <strong>Save</strong>. 1–2 dakika sonra sayfanın üstünde adres görünür: <code>https://kullaniciadi.github.io/ml-sayfam/</code>',
        'Adresi telefonunuzda açın ve <strong>Fikir Panosu</strong>’na ekleyin. Sonraki derslerde bu sayfaya kendi Teachable Machine modelinizi ekleyeceksiniz.'
      ],
      istemler: [
        { baslik: 'ML ders sayfası', arac: 'Antigravity – Agent Manager (Planning)', metin: 'GÖREV: Bu klasörde öğretmenler için tek dosyalık bir ders sayfası oluştur: index.html (CSS ve JavaScript aynı dosyada).\n\nİÇERİK:\n1) Başlık: "Makine Nasıl Öğrenir?" ve iki cümlelik giriş.\n2) "Kural mı, örnek mi?": Geleneksel programlama ile makine öğrenmesini yan yana iki kartta, atık ayrıştırma örneğiyle karşılaştır (kural: “Parlaksa metaldir.”; bozan örnek: parlak plastik ambalaj).\n3) "Üç soru, üç problem türü": Sınıflandırma (Hangisi?), regresyon (Kaç?), kümeleme (Kimler benzer?) için birer kart ve okul hayatından birer örnek.\n4) 3 soruluk mini test: Seçenek tıklanınca doğru/yanlış geri bildirimi versin.\n5) "Modelim" başlıklı boş bir bölüm bırak; içine yalnızca "Teachable Machine modelim yakında burada." yaz.\n\nKURALLAR:\n- Türkçe yazım kurallarına uy; bilgiler doğru ve sade olsun.\n- Telefonda da düzgün görünsün; dış kütüphane kullanma.\n- Kişisel veri, gerçek öğrenci adı veya fotoğraf kullanma.\n- Altbilgi: "Bu sayfa yapay zekâ desteğiyle hazırlandı ve öğretmen tarafından kontrol edildi."\n\nÖNCE: Uygulama planını göster ve onayımı bekle.' },
        { baslik: 'Düzeltme', arac: 'Antigravity – Agent Manager', metin: 'index.html’de şu değişiklikleri yap: [ör. "Regresyon kartındaki örneği ‘okulun aylık elektrik tüketimi’ yap", "Mini testin 2. sorusunu denetimli öğrenme hakkında yap", "Renkleri daha koyu yap"]. Başka bir şeyi değiştirme; bittiğinde neyi değiştirdiğini maddeler hâlinde yaz.' },
        { baslik: 'Sayfayı denetlet', arac: 'Antigravity – Agent Manager', metin: 'index.html’yi baştan sona oku ve denetle: (1) Bilgi hatası var mı? (2) Türkçe yazım/noktalama hatası var mı? (3) Mini testin doğru cevapları gerçekten doğru mu? (4) Telefon genişliğinde taşan bir öğe var mı? Bulduklarını tablo hâlinde listele; düzeltmeden önce onayımı iste.' },
        { baslik: 'B planı: sohbet botuyla sayfa', arac: 'Gemini / ChatGPT', metin: 'Öğretmenler için tek dosyalık bir HTML ders sayfası yaz (CSS ve JavaScript aynı dosyada, dış kütüphane yok). Başlık "Makine Nasıl Öğrenir?". Bölümler: kural mı örnek mi (atık ayrıştırma örneği), sınıflandırma/regresyon/kümeleme kartları, tıklanınca geri bildirim veren 3 soruluk mini test, boş bir "Modelim" bölümü. Türkçe, telefonda düzgün görünsün, kişisel veri olmasın. Yalnızca kodu ver.', not: 'Kodu Not Defteri’ne yapıştırın → Farklı Kaydet → Kayıt türü: Tüm dosyalar → ad: index.html → Kodlama: UTF-8.' }
      ],
      urun: 'GitHub Pages’te yayımlanan, Antigravity ile üretilip kursiyerce kontrol edilmiş “Makine Nasıl Öğrenir?” ders sayfası (kullaniciadi.github.io/ml-sayfam).',
      notlar: [
        '<strong>Giriş tarihçesi:</strong> A. M. Turing, “Computing Machinery and Intelligence”, <em>Mind</em>, 1950 (“Makineler düşünebilir mi?”); Cahit Arf, “Makine Düşünebilir mi ve Nasıl Düşünebilir?”, Atatürk Üniversitesi 1958–1959 halk konferansları, Erzurum, 1959; IBM Deep Blue, Garri Kasparov’u Mayıs 1997’deki altı oyunluk maçta 3,5–2,5 yendi.',
        '<strong>Kaynak kitap:</strong> MEB Mesleki ve Teknik Eğitim Genel Müdürlüğü, <em>Yapay Zekâ ve Makine Öğrenmesi 11-12 Ders Materyali</em> (Bilişim Teknolojileri Alanı; yazarlar M. Altun, M. Nacar, O. Çakar; ISBN 978-975-11-7116-0), 2. Öğrenme Birimi. Bu dersteki örnek fikirleri (spam filtresi, ikinci el araç fiyatı, öneri sistemleri ve market sepeti, labirentteki robot, eğitim-doğrulama-test ayrımı) bu kitaptan uyarlanmıştır; metin kitaptan alınmamıştır. <a href="https://meslek.meb.gov.tr/upload/dersmateryali/pdf/YAPAY%20ZEK%C3%82%20VE%20MAK%C4%B0NE%20%C3%96%C4%9ERENMES%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf" target="_blank" rel="noopener">PDF (meslek.meb.gov.tr)</a>',
        '<strong>Yarı denetimli öğrenme:</strong> Etiketlemek zahmetli olduğunda az sayıda etiketli veriyle çok sayıda etiketsiz veri birlikte kullanılır; önce etiketsiz veri kümelenir, kümeler etiketli örneklerle adlandırılır, model yeniden eğitilir. Bilgisayarlı görü ve doğal dil işlemede yaygındır.',
        '<strong>Eğitim, doğrulama, test:</strong> Eğitim verisiyle model kurulur, doğrulama verisiyle ayarları yapılır, test verisiyle son kez sınanır (yaygın oran %60 / %20 / %20). Model, eğitimde gördüğü veriyle test edilirse başarısı olduğundan yüksek görünür.',
        '<strong>Araçları tek cümleyle anlatın:</strong> <em>GitHub</em> – dosyaların sürüm geçmişiyle saklandığı çevrim içi dosya dolabı; <em>GitHub Pages</em> – o dolaptaki <code>index.html</code>’yi herkesin açabileceği bir web adresinde yayımlar. <em>Antigravity</em> – istediğinizi planlayıp dosyaları kendisi yazan YZ ajanı; siz planı ve sonucu onaylarsınız. <em>HTML</em> – web sayfalarının dili; <code>index.html</code> tek dosyada yazı, biçim (CSS) ve etkileşimi (JavaScript) taşır. Teachable Machine, Kaggle ve Colab kendi derslerinde tanıtılır.',
        '<strong>GitHub:</strong> Ücretsizdir; kullanım koşullarında 13 yaş alt sınırı vardır. Kullanıcı adı yayın adresinde görünür (<code>kullaniciadi.github.io</code>). Hesap güvenliği için GitHub ileride iki adımlı doğrulama (2FA) isteyebilir; telefona bir doğrulama uygulaması kurmak yeterlidir.',
        '<strong>GitHub Pages:</strong> Ücretsiz planda yalnız <strong>Public</strong> depolarda çalışır; yani sayfa ve depodaki tüm dosyalar herkese açıktır. Öğrenci adı, fotoğrafı, not gibi kişisel veri koymayın. Ana dosyanın adı mutlaka <code>index.html</code> olmalıdır. İlk yayın 1–2 dakika sürer; sonraki güncellemeler de birkaç dakikada yansır (sayfayı yenileyin).',
        '<strong>Antigravity hazırlığı:</strong> Kurulum yönetici izni ister; laboratuvar bilgisayarlarına kurstan önce kurulmalı ve kişisel Google hesabıyla (18+) bir kez giriş denenmelidir. Okul/kurum hesaplarında kapalı olabilir. Ayrıntılı ayarlar (onay seçenekleri, Planning modu) 3. gün ajan derslerinde işlenir; bu derste yalnız <strong>Request review</strong> açık olsun.',
        '<strong>B planı:</strong> Antigravity açılmazsa “B planı: sohbet botuyla sayfa” istemini Gemini veya ChatGPT’de kullanın ya da <a href="dosyalar/ml-sayfam/index.html" target="_blank" rel="noopener">örnek ders sayfasını</a> indirip (tarayıcıda Ctrl+S, ad: <code>index.html</code>) GitHub’a yükleyin. Önemli olan yayın akışını yaşamaktır.',
        'Kurstan önce kursiyerlerden GitHub hesabını açmalarını istemek bu derste yaklaşık 8 dakika kazandırır.',
        '<strong>Veri ön işleme</strong> (eksik veri, hatalı değer, sınıf dengesizliği, eğitim/test ayrımı) bu modülün <strong>Kaggle ve Colab</strong> dersinde uygulanır; Orange dersinde aynı kararlar görsel olarak tekrar edilir.',
        '<strong>Örnek bankası (Atık Ayrıştırıcı):</strong> <em>Özellik</em> – renk, parlaklık, şekil, saydamlık; <em>etiket</em> – kâğıt / plastik / metal; <em>model</em> – yüzlerce etiketli fotoğraftan çıkarılan karar kuralı. <em>Denetimli</em> – etiketli atık fotoğraflarıyla eğitilen Teachable Machine modeli, spam filtresi. <em>Denetimsiz</em> – kütüphanedeki kitapları etiket vermeden konu benzerliğine göre gruplamak. <em>Pekiştirmeli</em> – oyun oynayan program, deneme-yanılmayla yürümeyi öğrenen robot.',
        '<strong>Ek örnek bankası</strong> (soru sorulursa ya da yeni örnek gerekirse): 1) Spam e-posta → sınıflandırma (denetimli) · 2) Ev fiyatı tahmini → regresyon · 3) Müşterileri alışkanlıklarına göre gruplama → kümeleme (denetimsiz) · 4) Yaprak fotoğrafından hastalık tespiti → sınıflandırma · 5) Yarınki sıcaklık → regresyon · 6) Robotun deneme-yanılmayla yürümeyi öğrenmesi → pekiştirmeli · 7) Kitapları etiketsiz konu gruplarına ayırma → kümeleme · 8) El yazısı rakam tanıma → sınıflandırma · 9) Okulun aylık elektrik tüketimi tahmini → regresyon · 10) Satranç/oyun oynayan YZ → pekiştirmeli · 11) Sensör verisinde olağandışı durum bulma → denetimsiz (anomali tespiti) · 12) Şarkının türünü belirleme → sınıflandırma.',
        'Sık yanılgı: “Sınıflandırma ile kümeleme aynı şey.” Fark: sınıflandırmada sınıflar (etiketler) önceden bellidir; kümelemede veri kendi benzerliğine göre gruplanır.'
      ],
      sorular: [
        ['Sınıflandırma ile regresyonun farkı nedir?', 'Sınıflandırma “Hangisi?” sorusunu (spam mı, değil mi?), regresyon “Kaç?” sorusunu (yarın kaç derece?) cevaplar.'],
        ['Cevap anahtarıyla, yani etiketli örneklerle öğrenme hangi türdür?', 'Denetimli öğrenme.'],
        ['GitHub Pages ne işe yarar?', 'GitHub deposundaki index.html dosyasını herkesin açabileceği bir web adresinde (kullaniciadi.github.io/depo-adi) ücretsiz yayımlar.'],
        ['YZ ajanının ürettiği sayfayı yayımlamadan önce neyi kontrol edersiniz?', 'Bilgilerin doğruluğunu, Türkçe yazımı, etkileşimlerin (mini test) çalışmasını ve kişisel veri bulunmadığını; çünkü Pages sayfası herkese açıktır.']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g2s4', modul: 'M4', parca: '2/5', kisa: 'Teachable Machine: model eğitimi',
      baslik: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi',
      ozet: 'Teachable Machine’de kod yazmadan, web kamerasıyla bir “Atık Ayrıştırıcı” (Kâğıt, Plastik, Metal, Boş) eğitilir. Temel fikir basittir: Makine, gösterdiğimiz örnek kadar öğrenir. Az, tek tip ya da dengesiz örnek verince ne olduğu üç basit deneyle görülür; epoch, batch ve öğrenme oranı “kitabı kaç kez okumak, bir oturuşta kaç sayfa, her hatada ne kadar düzeltme” benzetmeleriyle anlatılır.',
      kazanimlar: [
        'Teachable Machine’de sınıf tanımlar ve web kamerasıyla örnek veri toplar.',
        'Veri miktarı, çeşitliliği ve dengesinin model başarısına etkisini deneyle gözlemler.',
        'Eğitim parametrelerini (epoch, batch boyutu, öğrenme oranı) açıklar ve değiştirir.',
        'Modeli canlı test eder; hatalı tahminlerin nedenlerini veri açısından yorumlar.'
      ],
      araclar: ['teachable', 'chatgpt'],
      materyal: ['Web kameralı bilgisayarlar', 'Kâğıt/karton, plastik şişe, metal kutu (temiz; herkesin ulaşabileceği kadar)', 'Düz renkli arka plan (A3 karton)'],
      akis: [
        ['0–8', 'Canlı demo', 'Eğitmen 2 sınıflı model (“el açık / el kapalı”) eğitir; 2 dakikada çalışan model. Mesaj: Kural yazmadık, örnek gösterdik.'],
        ['8–30', 'Atık Ayrıştırıcı', '4 sınıf (4 kutu): Kâğıt, Plastik, Metal, Boş (yalnız arka plan). Her kutuya 150–300 görüntü; nesneyi çevir, yaklaştır, uzaklaştır. Eğit ve dene.'],
        ['30–42', 'Üç basit deney', '(a) Bir sınıfa az örnek ver → tanıyor mu? (b) Zemini değiştir → model nesneye mi, zemine mi bakıyor? (c) Epoch 50 → 10 → 100: kitabı 10 kez mi, 100 kez mi okumalı?'],
        ['42–50', 'Hata analizi', 'Model en çok neyi karıştırdı, neden? 100 kâğıt, 3 plastik fotoğrafıyla eğitilen model: az örnek = zayıf tanıma = veri önyargısı.']
      ],
      adimlar: [
        '<a href="https://teachablemachine.withgoogle.com/train" target="_blank" rel="noopener">teachablemachine.withgoogle.com</a> → <strong>Get Started</strong> → <strong>Image Project</strong> → <strong>Standard image model</strong>.',
        '“Class 1” adını <strong>Kâğıt</strong> yapın → <strong>Webcam</strong> → kamera izni verin → <strong>Hold to Record</strong> düğmesini basılı tutarak nesneyi döndürüp yaklaştırarak ~200 görüntü toplayın.',
        '“Class 2” → <strong>Plastik</strong>; <strong>Add a class</strong> ile <strong>Metal</strong> ve <strong>Boş</strong> (yalnızca arka plan) sınıflarını ekleyip aynı şekilde veri toplayın.',
        '<strong>Train Model</strong>’e basın. Eğitim tarayıcıda yapılır: <strong>sekmeyi değiştirmeyin</strong>.',
        '<strong>Preview</strong> bölümünde nesneleri gösterin. Çubuklardaki yüzdeler, modelin her sınıftan “ne kadar emin” olduğunu gösterir.',
        '<strong>Deney (a):</strong> Plastik sınıfındaki örneklerin çoğunu silin (yaklaşık 20 kalsın) ve yeniden eğitin. Plastiği hâlâ tanıyor mu?',
        '<strong>Deney (b):</strong> Nesneyi farklı renkte bir zeminde gösterin. Tahmin değişiyorsa model nesneye değil zemine bakıyordur.',
        '<strong>Deney (c):</strong> Training → <strong>Advanced</strong> → Epochs değerini 10, sonra 100 yapıp yeniden eğitin. (<em>Epoch</em>: örneklere baştan sona kaç kez baktığı · <em>Batch size</em>: bir seferde kaç örneğe baktığı · <em>Learning rate</em>: her hatada ne kadar büyük düzeltme yaptığı.)',
        'Advanced → <strong>Under the hood</strong>: “Accuracy per class” (her sınıfın başarısı) ve “Confusion Matrix” (hangi sınıf neyle karıştı) tablolarına bakın; test verisini Teachable Machine kendisi ayırır.',
        'Projeyi kaydedin: menü (☰) → <strong>Save project to Drive</strong> veya <strong>Download project as file</strong>. Sonraki derste kullanılacak.'
      ],
      istemler: [
        { baslik: 'Karışan sınıflar için öneri', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine’de "Kâğıt, Plastik, Metal, Boş" sınıflı bir görüntü modeli eğittim. Kâğıt ve plastik sık karışıyor. Veri toplama açısından olası 5 nedeni ve her biri için uygulanabilir bir çözüm öner. Kısa ve maddeli yaz.' },
        { baslik: 'Parametreleri benzetmeyle anlat', arac: 'ChatGPT / Gemini', metin: 'Epoch, batch size (yığın boyutu) ve learning rate (öğrenme oranı) kavramlarını öğretmenlere bir "sınava ders kitabından çalışma" benzetmesiyle açıkla. Her biri artırılır veya azaltılırsa ne olur? Tablo olarak göster.' },
        { baslik: 'Öğrenci etkinliğine dönüştür', arac: 'ChatGPT / Gemini', metin: '[Ortaokul] öğrencileriyle Teachable Machine kullanarak 40 dakikalık bir "[Atık Ayrıştırıcı]" etkinliği planla. Öğrenci yüzünün kameraya girmemesi için önlem, veri çeşitliliği deneyi ve "model neden yanıldı?" tartışma soruları içersin.' }
      ],
      urun: 'Her kursiyerin kendi eğittiği Atık Ayrıştırıcı modeli (Drive’a kaydedilmiş) ve “deney notları”: veri sayısı, doğruluk, karışan sınıflar.',
      notlar: [
        '<strong>Basit benzetmeler:</strong> <em>Sınıf</em> = kutu etiketi (Kâğıt, Plastik…); <em>örnek</em> = kutuya atılan fotoğraf. <em>Epoch</em> = ders kitabını baştan sona kaç kez okuduğu (az: öğrenemez, çok fazla: ezberleyebilir). <em>Batch size</em> = bir oturuşta kaç sayfa okuduğu. <em>Learning rate</em> = her hatadan sonra ne kadar büyük düzeltme yaptığı (çok büyük: savrulur, çok küçük: çok yavaş öğrenir). <em>Dengesiz veri</em> = modele 100 kâğıt, 3 plastik fotoğrafı göstermek: kararsız kaldığı her atığa “kâğıt” der. <em>Boş sınıfı</em> = “burada bir şey yok” cevabını da öğretmek.',
        'Teachable Machine varsayılan eğitim ayarları: <strong>Epochs 50, Batch Size 16, Learning Rate 0.001</strong>. Eğitim tamamen tarayıcıda yapılır; görüntüler kaydetmedikçe sunucuya gitmez.',
        '“Boş” (arka plan) sınıfı önemlidir: yoksa model kamerada hiçbir şey yokken bile bir atık türü “uydurur”.',
        'Kameraya yüz girmemesine dikkat edin (kişisel veri). Nesneyi düz kartonun önünde tutun.',
        'Dengesiz veri deneyinde model çoğunluk sınıfına kayar; bu, gerçek hayattaki <strong>veri önyargısının</strong> en somut gösterimidir.',
        'Kamera yoksa B planı: her sınıf için 30–50 fotoğrafı telefonla çekip <strong>Upload</strong> ile yükleyin.',
        'Eğitim yavaşsa: görüntü sayısını sınıf başına 100’e düşürün; eski bilgisayarlarda tarayıcıda başka sekme açık olmasın.'
      ],
      sorular: [
        ['Epoch nedir?', 'Modelin bütün örneklere baştan sona bir kez bakması; kitabı bir kez baştan sona okumak gibi.'],
        ['“Boş/arka plan” sınıfı neden eklenir?', 'Kamerada nesne yokken modelin bir atık türü “uydurmaması” için; “burada bir şey yok” cevabını da öğretiriz.'],
        ['Dengesiz veri modele nasıl yansır?', 'Model çok örneği olan sınıfa kayar, az örnekli sınıfı zayıf tanır: 100 kâğıt, 3 plastik fotoğrafıyla eğitilen model kararsız kaldığı atığa “kâğıt” der.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g2s5', modul: 'M4', parca: '3/5', kisa: 'Teachable Machine: test ve dışa aktarım',
      baslik: 'Teachable Machine ile Sınıflandırma Modelinin Test Edilmesi ve Dışa Aktarımı',
      ozet: 'Eğitilen Atık Ayrıştırıcı’ya sınav yapılır: Modelin hiç görmediği 20 nesne gösterilir, doğrular sayılır (ör. 17/20 = %85) ve “kim kimi karıştırdı?” tablosu (karışıklık matrisi) okunur. Karışan sınıflara yeni örnek eklenip model yeniden eğitilir. Sonra model dışa aktarılıp indirilir, Antigravity ile kursiyerin 1. derste yayımladığı ders sayfasına eklenir ve GitHub Pages’te güncellenir; telefon kamerasıyla denenir. Ders “göz, beyin, el” benzetmesiyle akıllı geri dönüşüm kutusu fikrine bağlanır.',
      kazanimlar: [
        'Modeli eğitimde kullanılmayan örneklerle test eder; doğruluğu hesaplar ve karışıklık matrisini yorumlar.',
        'Test sonuçlarına göre veriyi iyileştirip (örnek ekleme, sınıfları dengeleme, arka plan çeşitliliği) modeli yeniden eğitir.',
        'Modeli dışa aktarır (TensorFlow.js / TensorFlow / TensorFlow Lite); bir YZ ajanıyla kendi web sayfasına ekleyip yayımlar ve çalıştırır.',
        'Dışa aktarılan modelin gerçek bir STEM ürününe (ör. akıllı geri dönüşüm kutusu) dönüşmesi için gerekenleri açıklar.'
      ],
      araclar: ['teachable', 'antigravity', 'github', 'stretch3'],
      materyal: ['Önceki dersin modeli (Drive’a kayıtlı proje)', 'Eğitimde kullanılmamış yeni atık nesneleri', 'Test tablosu (20 deneme)', 'Kursiyerin ml-sayfam klasörü ve GitHub deposu (1. ML dersi)', 'B planı: Model Test Sayfası (Dosyalar)', 'ML Problem Kanvası (Dosyalar → Kartlar)'],
      akis: [
        ['0–12', 'Modele sınav', 'Modelin hiç görmediği 20 nesne/açı; tabloya “gerçekte ne? / model ne dedi?” yazılır → doğruluk = doğru ÷ 20. Karışıklık matrisi: “Kim kimi karıştırdı?” tablosu (mini örnekle).'],
        ['12–20', 'Eksiği tamamla, tekrar sına', 'En çok karışan sınıfa farklı açı ve zeminde yeni örnekler; sınıf sayılarını yaklaştır; yeniden eğit, aynı 20 soruyla tekrar sına.'],
        ['20–42', 'Modeli kendi sayfana ekle ve yayımla', 'Export Model → Tensorflow.js → Download my model → zip’i aç (model.json, metadata.json, weights.bin) → ml-sayfam/model klasörüne koy → Antigravity’de “Modelimi sayfaya ekle” → GitHub’a index.html ve model klasörünü yükle → telefonda HTTPS adresinden kamerayla dene. B planı: Upload (paylaşılabilir bağlantı) + Model Test Sayfası.'],
        ['42–50', 'STEM bağlantısı', 'Akıllı geri dönüşüm kutusu: göz (kamera) + beyin (model ve mikrodenetleyici) + el (servo motor). ML Problem Kanvası’nı doldur.']
      ],
      adimlar: [
        'Drive’a kaydettiğiniz Teachable Machine projesini açın (☰ → <strong>Open project from Drive</strong>) ve modeli yeniden eğitin.',
        '<strong>Modele sınav yapın:</strong> Eğitimde hiç kullanmadığınız 20 nesne veya açı gösterin. Test tablosuna her deneme için “gerçekte ne?” ve “model ne dedi?” yazın.',
        '<strong>Doğruluğu hesaplayın:</strong> doğru tahmin sayısı ÷ 20. Örnek: 17 doğru → 17 ÷ 20 = %85.',
        '<strong>Training → Advanced → Under the hood</strong> → <strong>Confusion Matrix</strong>: Satırlar “gerçekte ne”, sütunlar “model ne dedi”. Çapraz çizgideki sayılar doğrulardır, dışındakiler karışıklıktır. En çok karışan sınıf çiftini bulun.',
        'Karışan sınıflar için farklı açı, ışık ve zeminde yeni örnekler ekleyin; sınıflardaki örnek sayılarını birbirine yaklaştırın; yeniden eğitip <strong>aynı 20 testi</strong> tekrarlayın. Doğruluk değişti mi?',
        '<strong>Export Model</strong> → <strong>Tensorflow.js</strong> sekmesi → <strong>Download</strong> → <strong>Download my model</strong>. İnen zip’i açın: <code>model.json</code>, <code>metadata.json</code>, <code>weights.bin</code>.',
        'Masaüstündeki <code>ml-sayfam</code> klasöründe <code>model</code> adlı bir klasör açın ve bu üç dosyayı içine koyun.',
        'Antigravity’de <code>ml-sayfam</code> klasörünü açın → “<strong>Modelimi sayfaya ekle</strong>” istemini yapıştırın → planı okuyup onaylayın. Ajan yalnız “Modelim” bölümünü değiştirmeli.',
        'GitHub’da <code>ml-sayfam</code> deposu → <strong>Add file → Upload files</strong> → yeni <code>index.html</code>’yi ve <strong>model klasörünü</strong> birlikte sürükleyin → <strong>Commit changes</strong>. 1–2 dakika bekleyin.',
        'Sayfanızı telefonda açın (<code>https://kullaniciadi.github.io/ml-sayfam/</code>) → <strong>Modeli yükle ve kamerayı aç</strong> → kamera izni verin → bir atığı gösterin. Modeliniz artık sizin sayfanızda çalışıyor.',
        '<strong>B planı:</strong> Export Model → Tensorflow.js → <strong>Upload my model</strong> → bağlantıyı kopyalayın → <a href="araclar/tm-test.html" target="_blank" rel="noopener">Model Test Sayfası</a>’na yapıştırın → <strong>Modeli yükle ve kamerayı başlat</strong>.',
        'Diğer iki biçim: <strong>Tensorflow</strong> (bilgisayarda Python ile kullanım) ve <strong>Tensorflow Lite</strong> (telefon ve mikrodenetleyiciler için küçük sürüm).',
        'İsteğe bağlı: <a href="https://stretch3.github.io" target="_blank" rel="noopener">Stretch3</a> → Uzantı ekle → <strong>TM2Scratch</strong> → model bağlantısını girin → “Plastik görüldüğünde ‘Mavi kutuya at’ de” bloğunu kurun.',
        '<a href="araclar/kartlar.html#mlk" target="_blank" rel="noopener">ML Problem Kanvası</a>’nı “akıllı geri dönüşüm kutusu” için doldurun ve Fikir Panosu’na yükleyin.'
      ],
      istemler: [
        { baslik: 'Test sonuçlarını yorumla', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine modelimin 20 testlik sonuçları: Kâğıt 6/7 doğru, Plastik 5/7 doğru, Metal 6/6 doğru. Genel doğruluğu hesapla, en zayıf sınıfı belirt ve modeli iyileştirmek için veri toplama açısından 3 öneri ver.', not: 'Doğru cevap: 17/20 = %85; en zayıf sınıf Plastik (%71).' },
        { baslik: 'Modelimi sayfaya ekle', arac: 'Antigravity – Agent Manager (Planning)', metin: 'GÖREV: index.html’deki "Modelim" bölümüne Teachable Machine görüntü modelimi ekle.\n\nMODEL: Bu klasördeki model/ klasöründe (model.json, metadata.json, weights.bin). Sınıflar: [Kâğıt, Plastik, Metal, Boş].\n\nİSTENEN:\n- TensorFlow.js ve @teachablemachine/image kütüphanelerini jsDelivr’den sürüm numarasıyla yükle.\n- "Modeli yükle ve kamerayı aç" düğmesi: Model ./model/ klasöründen yüklensin, web kamerası açılsın.\n- Her karede tahmin yap; en olası sınıfı büyük harfle ve yüzdesiyle, tüm sınıfları da yüzde çubuklarıyla göster.\n- Model veya kamera açılmazsa Türkçe, anlaşılır bir uyarı göster.\n- Sayfanın geri kalanını değiştirme; telefonda düzgün görünsün.\n\nÖNCE: Planını göster ve onayımı bekle. Bittiğinde neyi değiştirdiğini maddeler hâlinde yaz.', not: 'Örnek sonuç: Dosyalar → ml-sayfam/index.html (Modelim bölümü). Kamera ve model yükleme yalnız https:// adresinde çalışır; denemeyi yayından sonra yapın.' },
        { baslik: 'STEM ürün tasarımı', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine ile eğittiğim atık sınıflandırma modelini okulda kullanılabilecek bir "akıllı geri dönüşüm kutusu" prototipine dönüştürmek istiyorum. Gerekli donanımı, yazılım akışını (kamera → model → karar → motor), tahmini maliyet kalemlerini ([DOĞRULANACAK] işaretli) ve öğrencilerin üstlenebileceği görevleri adım adım yaz.' }
      ],
      urun: 'İki turluk test tablosu (iyileştirme öncesi/sonrası doğruluk), kursiyerin GitHub Pages’teki ders sayfasında çalışan kendi modeli ve doldurulmuş ML Problem Kanvası.',
      notlar: [
        '<strong>Basit anlatım:</strong> <em>Test</em> = modele sınav; sorular, çalışırken görmediği nesnelerdir. <em>Doğruluk</em> = doğru sayısı ÷ soru sayısı (17/20 = %85). <em>Karışıklık matrisi</em> = “kim kimi karıştırdı?” tablosu: 7 plastikten 2’sine “kâğıt” dediyse Plastik satırındaki Kâğıt sütununa 2 yazılır. <em>İyileştirme</em> = öğrencinin eksik konusunu tekrar çalışması gibi, karışan sınıfa yeni örnek eklemek. <em>Dışa aktarım</em> = modeli Teachable Machine’den alıp başka bir sayfada ya da cihazda kullanmak; bir belgeyi bağlantıyla paylaşmak gibi.',
        'Program bu konuda <strong>tek bir örnek sınıflandırma modelinin eğitimi ve dışa aktarımını</strong> ister; bu yüzden iki ders aynı model üzerinde ilerler (4. ders eğitim, 5. ders test-iyileştirme-dışa aktarım).',
        'Dışa aktarım seçenekleri: <strong>Tensorflow.js</strong> (Upload ile paylaşılabilir bağlantı veya Download), <strong>Tensorflow</strong> (Keras/SavedModel), <strong>Tensorflow Lite</strong> (Floating point, Quantized, Edge TPU). Download ile model dosyaları sizde kalır ve kendi sayfanızla birlikte yayımlanır.',
        '<strong>Neden önce yayın, sonra deneme?</strong> Tarayıcılar kamerayı yalnız güvenli (<code>https://</code>) sayfalarda açar ve model dosyaları <code>file://</code> ile çift tıklanarak açılan sayfadan yüklenemez. Bu yüzden deneme GitHub Pages adresinde yapılır. Bilgisayardaki yerel deneme hata verirse bu normaldir.',
        'İndirilen model küçüktür (<code>weights.bin</code> genellikle birkaç MB); GitHub’ın web yüklemesi için uygundur. Klasör adı tam olarak <code>model</code> olmalı ve üç dosya doğrudan içinde durmalıdır.',
        'Model Test Sayfası (B planı) yalnızca <strong>görüntü</strong> modelleriyle çalışır. Upload ile model Google sunucusunda barındırılır; bağlantıya sahip herkes kullanabilir.',
        'Teachable Machine doğruluğu, kendi ayırdığı test verisiyle hesaplanır; gerçek ortamda başarı daha düşük olabilir. Bu nedenle “yeni örneklerle test” adımı kritik önemdedir.',
        'Süre kalırsa genişletme (programın zorunlu kısmı değildir): Teachable Machine’in ses (Audio) ve poz (Pose) projeleri. Ses projesinde “Background Noise” sınıfı en az 20 örnek ister.',
        'TM2Scratch üçüncü taraf bir uzantıdır; erişilemezse bu adımı atlayın, Model Test Sayfası yeterlidir.'
      ],
      sorular: [
        ['20 testten 17’si doğruysa doğruluk kaçtır?', '%85 (17 ÷ 20).'],
        ['Karışıklık matrisinde çapraz çizginin dışındaki sayılar neyi gösterir?', 'Modelin bir sınıfı başka bir sınıf sandığı (karıştırdığı) örnekleri.'],
        ['Modeli iyileştirmek için veri açısından ne yapılabilir?', 'Karışan sınıflara farklı açı, ışık ve zeminde yeni örnekler eklemek ve sınıfları dengelemek.'],
        ['Teachable Machine modelini bir web sayfasında kullanmak için hangi dışa aktarım seçilir?', 'TensorFlow.js (Download ile sayfayla birlikte yayımlanır; Upload ile bağlantı alınır). Mobil ve mikrodenetleyici için TensorFlow Lite.'],
        ['Modeli eklediğiniz sayfayı neden bilgisayarda çift tıklayarak değil, GitHub Pages adresinde denersiniz?', 'Kamera yalnız https:// sayfalarda açılır ve model dosyaları file:// ile açılan sayfadan yüklenemez.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g2s6', modul: 'M4', parca: '4/5', kisa: 'Orange ile veri görselleştirme',
      baslik: 'Orange ile Veri Görselleştirme',
      ozet: 'Orange, kod yazmadan kutucukları (widget) birbirine bağlayarak çalışır: Veri, borudan akan su gibi soldan sağa akar. Veri temizleme kararları (eksik ve hatalı değerler) uygulanır; ardından üç basit grafikle verinin “resmi” çekilir: dağılım (değerler nerede toplanmış?), kutu grafiği (iki grubun ortası farklı mı?) ve saçılım grafiği (iki şey birlikte artıyor mu?). “Yazın dondurma ve güneş gözlüğü satışı birlikte artar ama biri diğerine neden olmaz” örneğiyle korelasyon–nedensellik farkı tartışılır.',
      kazanimlar: [
        'Orange’da widget’ları bağlayarak veri yükler; özellik (feature), hedef (target) ve meta rollerini belirler.',
        'Önceki derste belirlenen ön işleme kararlarını Orange’da uygular (Feature Statistics, Select Rows, Impute).',
        'Dağılım, kutu ve saçılım grafikleriyle verideki örüntüleri görselleştirir ve yorumlar.',
        'Grafik bulgularında korelasyon ile nedenselliği ayırt eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['ogrenci_calisma_aliskanliklari.csv (Dosyalar)', 'Veri temizleme günlüğü (Kaggle–Colab dersinde yazıldıysa)', 'Orange kurulu bilgisayarlar'],
      akis: [
        ['0–8', 'Orange’ı tanı', 'Kutucuklar ve borular: veri soldan sağa akar. Kurgusal veri seti: 240 satır, 8 sütun (<code>kayit_no</code> sıra numarası = meta, 6 ipucu sütunu, <code>sonuc</code> = doğru cevap / hedef).'],
        ['8–18', 'Veriyi yükle ve temizle', 'File → Data Table → Feature Statistics; temizleme kararları Orange’da: “sonuc” = target, Select Rows (uyku_saati 4–12 → 229 satır), Impute (boşları doldur).'],
        ['18–40', 'Üç grafik, üç soru', 'Distributions: “Çalışma saatleri nerede toplanmış?” · Box Plot: “İki grubun ekran süresi ortası farklı mı?” · Scatter Plot: “Çalışma saati arttıkça ödev oranı da artıyor mu?”'],
        ['40–50', 'Grafik okuma ve yorum', 'Her grafik için bir bulgu cümlesi. Dondurma–güneş gözlüğü örneği: Birlikte artmak, neden olmak demek değildir.']
      ],
      adimlar: [
        'Orange’ı açın → <strong>New</strong>. Soldaki <strong>Data</strong> grubundan <strong>File</strong> widget’ını kanvasa sürükleyin; çift tıklayın → klasör simgesi → <code>ogrenci_calisma_aliskanliklari.csv</code>.',
        'File penceresindeki sütun listesinde <strong>sonuc</strong> satırının <strong>Role</strong> değerini <strong>target</strong> yapın → <strong>Apply</strong>. (Böylece “doğru cevap bu sütun” demiş olursunuz.)',
        'File’a <strong>Data Table</strong> (tabloyu gösterir) ve <strong>Feature Statistics</strong> (her sütunun özetini gösterir) bağlayın. <strong>Missing</strong> (boş), <strong>Min</strong> (en küçük) ve <strong>Max</strong> (en büyük) değerlerinde sabah bulduğunuz sorunları görün.',
        'File’a <strong>Select Rows</strong> bağlayın → koşul: <code>uyku_saati</code> <strong>is between</strong> <code>4</code> ve <code>12</code>. Böylece hatalı kayıtlar (0, 25, 30) ve uyku değeri boş 8 satır ayrılır: <strong>Matching Data</strong> çıkışında <strong>229</strong> satır kalmalıdır.',
        'Select Rows → <strong>Impute</strong> (Transform grubu) → <strong>Average/Most frequent</strong>: Kalan boşlar ortalamayla doldurulur. Impute’a yeni bir <strong>Data Table</strong> bağlayın; boş hücre kaldı mı?',
        '<strong>Grafik 1</strong> – Impute → <strong>Distributions</strong>: değişken <code>calisma_saati</code>, <strong>Split by</strong> = <code>sonuc</code>. Soru: Başarılı grubun çalışma saatleri nerede toplanmış?',
        '<strong>Grafik 2</strong> – Impute → <strong>Box Plot</strong>: değişken <code>ekran_suresi</code>, <strong>Subgroups</strong> = <code>sonuc</code>. Soru: İki kutunun ortasındaki çizgi (medyan) farklı mı?',
        '<strong>Grafik 3</strong> – Impute → <strong>Scatter Plot</strong>: X = <code>calisma_saati</code>, Y = <code>odev_orani</code>, <strong>Color</strong> = <code>sonuc</code>. Soru: Noktalar sağa doğru yukarı mı çıkıyor? <strong>Find Informative Projections</strong> düğmesini deneyin.',
        'Her grafik için bir bulgu cümlesi yazın; birini “Bu bir korelasyondur çünkü…” diye başlatın.',
        'İş akışını kaydedin: <strong>File → Save As</strong> → <code>adiniz.ows</code> (karar ağacı dersinde devam edilecek).'
      ],
      istemler: [
        { baslik: 'Grafiği yorumla', arac: 'ChatGPT / Gemini', metin: 'Orange’da çizdiğim grafiğin açıklaması: [ör. Box Plot – ekran_suresi, "Başarılı" grubunun medyanı yaklaşık 3, "Destek Gerekli" grubunun medyanı yaklaşık 4,5 saat]. Bu grafikten çıkarılabilecek 3 bulguyu ve çıkarılamayacak 2 yargıyı yaz; grafiği öğrencilere okuturken sorulacak 3 soru öner.' },
        { baslik: 'Korelasyon mu, nedensellik mi?', arac: 'ChatGPT / Gemini', metin: 'Box Plot’ta "Destek Gerekli" grubundaki öğrencilerin ekran süresi medyanı "Başarılı" gruptan daha yüksek çıktı. Bu bulgudan hangi sonuçları çıkarabilirim, hangilerini çıkaramam? Korelasyon ile nedensellik farkını ve olası karıştırıcı değişkenleri öğretmenlere örnekle açıkla.' },
        { baslik: 'Veri setini öğrencilerle kullan', arac: 'ChatGPT / Gemini', metin: '[Lise] öğrencileriyle Orange kullanarak 2 ders saatlik bir veri görselleştirme etkinliği planla. Kişisel veri içermeyen, açık bir veri seti öner (ör. hava durumu, enerji tüketimi, nüfus) ve öğrencilerin grafiklerle cevaplayacağı 5 araştırma sorusu yaz.' }
      ],
      urun: 'Ön işlenmiş veri ve 3 grafik içeren Orange iş akışı (.ows) + kendi 3 bulgu cümleniz (biri “Bu bir korelasyondur çünkü…” ile başlayan).',
      notlar: [
        '<strong>Basit örnekler:</strong> <em>Dağılım (histogram)</em> – sınıftaki ayakkabı numaraları: çoğu 38–40 arasında toplanır. <em>Kutu grafiği</em> – iki sınıfın boy uzunluklarını karşılaştırmak; ortadaki çizgi, herkes boyuna göre dizilince tam ortadaki kişinin boyudur (medyan). <em>Saçılım grafiği</em> – her nokta bir gün: sıcaklık arttıkça dondurma satışı da artıyor mu? <em>Korelasyon ≠ nedensellik</em> – yazın hem dondurma hem güneş gözlüğü satışı artar; biri diğerine neden olmaz, ikisinin ortak nedeni sıcak havadır.',
        'Veri seti <strong>sentetiktir</strong>: bilerek eksik değerler (uyku_saati 8, odev_orani 10, ekran_suresi 6 hücre) ve 3 hatalı kayıt (uyku_saati = 25, 30, 0) içerir. <code>kayit_no</code> metin olduğu için Orange onu otomatik olarak <strong>meta</strong> rolüne atar; <code>sonuc</code> sütununu ise elle <strong>target</strong> yapmak gerekir (Orange hedefi kendiliğinden seçmez). Gerçek öğrenci verisiyle böyle bir analiz KVKK ve MEB etik düzenlemeleri açısından izin ve önlem gerektirir; 3. gün etik derste dönülecek.',
        'Bu ders programdaki “Orange ile Veri Görselleştirme” konusudur; ön işleme kısmı temel temizleme kararlarının (Kaggle–Colab dersinde ayrıntılı işlenir) uygulanmasıyla sınırlı tutulur (10 dk), ağırlık görselleştirmededir.',
        'Orange arayüzü İngilizcedir. Widget adlarını tahtaya Türkçe karşılıklarıyla yazın: File (Dosya), Data Table (Veri tablosu), Feature Statistics (Özellik istatistikleri), Select Rows (Satır seç), Impute (Eksik doldur), Distributions (Dağılımlar), Box Plot (Kutu grafiği), Scatter Plot (Saçılım grafiği).',
        'Hızlı kursiyerler için ek görev: <strong>Data → Datasets</strong> widget’ından “Titanic” veya “Heart disease” veri setini açıp aynı grafikleri çizmek.',
        'Orange açılmazsa B planı: Google E-Tablolar’da <strong>Ekle → Grafik</strong> ile histogram ve dağılım grafiği çizip aynı soruları yanıtlayın.'
      ],
      sorular: [
        ['Hedef (target) değişken nedir?', 'Modelin tahmin etmeye çalıştığı doğru cevap sütunu (burada “sonuc”).'],
        ['Kutu grafiğinde ortadaki çizgi neyi gösterir?', 'Medyanı: değerler sıraya dizildiğinde tam ortadaki değer.'],
        ['Yazın dondurma ve güneş gözlüğü satışları birlikte artıyor. Biri diğerine mi neden oluyor?', 'Hayır; bu bir korelasyondur. İkisinin ortak nedeni sıcak havadır.'],
        ['“Ekran süresi yüksek olanların başarısı düşük” bulgusu ekran süresinin başarıyı düşürdüğünü kanıtlar mı?', 'Hayır; bu bir korelasyondur, nedensellik için deney gerekir; başka etkenler (ör. uyku düzeni) rol oynayabilir.']
      ]
    },

    /* ---------------- 7. DERS ---------------- */
    {
      id: 'g2s7', modul: 'M4', parca: '5/5', kisa: 'Orange ile karar ağacı',
      baslik: 'Orange ile Karar Ağacı Uygulaması',
      ozet: 'Karar ağacı “Aklımdaki hayvanı bul” oyunu gibi çalışır: En çok eleyen soruyu önce sorar, cevaba göre dallanır. Önce kâğıt üzerinde 14 günlük “piknik” tablosuyla elle ağaç kurulur, sonra Orange’da aynı veri ve kurgusal öğrenci verisiyle model eğitilir. Başarı, yangın alarmı örneğiyle okunur (alarm çaldığında gerçekten yangın var mıydı? gerçek yangınların kaçında çaldı?); ezberleyen model “çıkmış soruları ezberleyen öğrenci” benzetmesiyle gösterilir; etik kullanım tartışılır.',
      kazanimlar: [
        'Karar ağacının “en ayırt edici soruyu sorarak bölme” mantığını açıklar.',
        'Orange’da Tree widget’ı ile model eğitir ve Tree Viewer ile ağacı yorumlar.',
        'Test and Score ile çapraz doğrulama yapar; doğruluk (CA), kesinlik (Precision) ve duyarlılık (Recall) ölçütlerini yorumlar.',
        'Confusion Matrix ve Predictions ile hataları analiz eder; aşırı öğrenmeyi (overfitting) fark eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['piknik.csv ve önceki dersin .ows dosyası', 'Piknik veri tablosunun çıktısı (kâğıt)'],
      akis: [
        ['0–10', 'Fişsiz karar ağacı', '“Aklımdaki hayvanı bul” oyunu gibi: Piknik tablosu (14 gün). “Tek soru sorabilsek hangisini sorardık?” Herkes kâğıda kendi ağacını çizer.'],
        ['10–22', 'Orange’da piknik ağacı', 'File (piknik.csv) → Tree → Tree Viewer. Orange’ın ağacı kâğıttakiyle aynı mı? Hangi sütun hiç kullanılmadı?'],
        ['22–38', 'Öğrenci verisi + değerlendirme', 'Impute → Tree (derinlik 3) → Tree Viewer; Test and Score (Tree + Logistic Regression, 10 katlı çapraz doğrulama) → Confusion Matrix. CA, Precision, Recall yangın alarmı örneğiyle okunur.'],
        ['38–45', 'Ezber (aşırı öğrenme) deneyi', 'Ağacın sınırını kaldır; “Test on train data” (çalıştığı sorular) ile “Cross validation” (yeni sorular) sonucunu karşılaştır.'],
        ['45–50', 'Tahmin ve etik', 'Predictions ile hayalî profiller; “Bu model gerçek öğrencileri etiketlerse ne olur?”']
      ],
      adimlar: [
        '<strong>Piknik:</strong> yeni kanvas → File → <code>piknik.csv</code> → <code>piknik</code> sütununun Role’ü <strong>target</strong> → Apply.',
        'File → <strong>Tree</strong> (Model grubu). Veri çok küçük olduğu için Tree ayarlarında: <strong>Induce binary tree</strong> işaretini kaldırın; <strong>Min. number of instances in leaves</strong> = 1; <strong>Do not split subsets smaller than</strong> = 2 → Apply.',
        'Tree → <strong>Tree Viewer</strong>. En üstteki soru (kök) hangi değişken? Kâğıttaki ağacınızla aynı mı?',
        '<strong>Öğrenci verisi:</strong> önceki .ows dosyasını açın → Impute → <strong>Tree</strong> (Limit the maximal tree depth = 3, yani en fazla 3 soru) → Tree Viewer. Hangi değişkenler üstte?',
        'Impute → <strong>Test and Score</strong>; Tree ve <strong>Logistic Regression</strong> widget’larını da Test and Score’a bağlayın → <strong>Cross validation, Number of folds: 10</strong>. <strong>CA</strong> (doğru tahmin oranı), <strong>Precision</strong> (“destek gerekli” dediklerinin ne kadarı doğru) ve <strong>Recall</strong> (gerçekten destek gerekenlerin ne kadarını yakaladı) değerlerini not edin.',
        'Test and Score → <strong>Confusion Matrix</strong>. Yanlış sınıflanan hücreye tıklayın → çıkışa <strong>Data Table</strong> bağlayıp bu kayıtların özelliklerine bakın.',
        '<strong>Ezber deneyi:</strong> Tree’de derinlik sınırını kaldırın, Min. instances in leaves = 1 yapın; Test and Score’da önce <strong>Test on train data</strong>, sonra <strong>Cross validation</strong> sonucunu karşılaştırın. Çıkmış soruları ezberleyen öğrenci gibi mi?',
        '<strong>Predictions:</strong> Tree → Predictions; veri girişi olarak elle oluşturduğunuz 3 hayalî profili (Data → <strong>Create Table</strong> ile) bağlayın ve tahminleri yorumlayın.'
      ],
      istemler: [
        { baslik: 'Karar ağacını sade dille açıkla', arac: 'ChatGPT / Gemini', metin: 'Orange’da bir karar ağacı eğittim. Tree Viewer’da kök düğüm "[calisma_saati ≤ 1.6]", ikinci düzeyde "[odev_orani]" var. Bu ağacın nasıl karar verdiğini öğretmenlere 5 cümlede açıkla ve ağacın bu yapısının veri hakkında ne söylediğini, neyi söylemediğini belirt.' },
        { baslik: 'Değerlendirme ölçütlerini yorumla', arac: 'ChatGPT / Gemini', metin: 'Test and Score sonuçlarım: Tree → CA [0.85], Precision [0.85], Recall [0.85]; Logistic Regression → CA [0.91], Precision [0.91], Recall [0.91]. Karışıklık matrisinde gerçekte "Destek Gerekli" olan [22] öğrenci "Başarılı" tahmin edilmiş. Bu sonuçları yorumla: hangi hata türü bu bağlamda daha risklidir ve neden?' },
        { baslik: 'Etik tartışma', arac: 'ChatGPT / Gemini', metin: 'Okulda öğrencilerin çalışma alışkanlıklarından "Destek Gerekli" tahmini yapan bir model kullanılması önerildi. KVKK, MEB YZ etik ilkeleri (insan merkezlilik, şeffaflık, hesap verebilirlik, ayrımcılık yasağı) ve etiketlemenin öğrenci üzerindeki etkisi açısından 3 risk ve her biri için bir önlem yaz. Nihai kararın kimde olması gerektiğini belirt.' }
      ],
      urun: 'Piknik ve öğrenci veri setleri için karar ağaçları, Test and Score tablosu, karışıklık matrisi yorumu ve aşırı öğrenme deney notu (.ows dosyası).',
      notlar: [
        '<strong>Doğruluk tek başına yanıltabilir</strong> (MEB Yapay Zekâ ve Makine Öğrenmesi 11-12 ders materyali, 2.1.5’ten uyarlanmıştır): 1.000 kişiden 10’unda görülen bir durumda herkese “yok” diyen model %99 doğru görünür ama tek vakayı bile yakalamaz. Bu yüzden kaçırmanın pahalı olduğu durumlarda duyarlılığa (recall) bakılır.',
        '<strong>Basit örnekler:</strong> <em>Karar ağacı</em> – “Aklımdaki hayvanı bul” oyunu: “Uçar mı?” gibi en çok eleyen soru önce sorulur. <em>Kök, dal, yaprak</em> – ilk soru, cevaplar, son karar. <em>CA</em> – 10 sorudan 8’ini doğru bilmek: %80. <em>Precision ve Recall</em> – yangın alarmı: Precision “Alarm çaldığında gerçekten yangın var mıydı?” (boşuna çalıyor mu?); Recall “Gerçek yangınların kaçında alarm çaldı?” (yangını kaçırıyor mu?). Okulda destek gereken öğrenciyi kaçırmak, yangını kaçırmak gibidir. <em>Çapraz doğrulama</em> – 10 farklı deneme sınavı yapıp ortalamasını almak. <em>Aşırı öğrenme</em> – çıkmış soruları ezberleyen öğrenci.',
        '<strong>Piknik ağacının beklenen yapısı:</strong> Kök = hava. Bulutlu → evet. Güneşli → nem (yüksek → hayır, normal → evet). Yağmurlu → rüzgâr (var → hayır, yok → evet). Sıcaklık sütunu ağaçta yer almaz – “her özellik işe yaramaz” mesajı.',
        'Tree widget’ının varsayılanı ikili (binary) ağaçtır ve küçük alt kümeleri bölmez; 14 satırlık piknik verisinde bu nedenle ayarları değiştirmek gerekir.',
        'Ölçütler: <strong>CA</strong> (sınıflandırma doğruluğu) = doğru tahmin oranı; <strong>Precision</strong> (kesinlik) = “Destek gerekli” dediklerimizin ne kadarı gerçekten öyle; <strong>Recall</strong> (duyarlılık) = gerçekten destek gerekenlerin ne kadarını yakaladık. Eğitimde “destek gereken öğrenciyi kaçırmak” genellikle daha risklidir.',
        'Aşırı öğrenme: “Test on train data” neredeyse %100 verirken çapraz doğrulama daha düşük kalır → model ezberlemiştir.',
        'Bu sentetik veride çalışma saati ve ödev tamamlama oranı en güçlü belirleyicilerdir (veri bu şekilde üretildi); gerçek hayatta durum çok daha karmaşıktır.',
        '<strong>Eğitmen için referans sonuçlar</strong> (Orange kütüphanesiyle doğrulandı; 229 satır, Impute sonrası, 10 katlı çapraz doğrulama): Tree (derinlik 3) CA ≈ 0,85; Logistic Regression CA ≈ 0,91; sınırsız ağaç CA ≈ 0,82 iken aynı ağacın “Test on train data” sonucu ≈ 0,99 → aşırı öğrenme. Derinlik 3 ağacında kök <code>calisma_saati ≤ 1.6</code>, ikinci düzey <code>odev_orani</code>. Rastgele bölmeler nedeniyle sizin değerleriniz birkaç puan farklı çıkabilir.'
      ],
      sorular: [
        ['Piknik ağacında kök düğüm hangi değişkendir ve neden?', 'Hava; günleri en iyi ayıran, “Aklımdaki hayvanı bul” oyunundaki en akıllı ilk sorudur (bilgi kazancı en yüksek).'],
        ['“Test on train data” yüksek, çapraz doğrulama düşükse ne düşünürsünüz?', 'Model ezberlemiştir (aşırı öğrenme): Çıkmış soruları ezberleyen öğrenci gibi yeni soruda zorlanır.'],
        ['Recall (duyarlılık) neyi ölçer?', 'Gerçekten pozitif olanların ne kadarının yakalandığını; yangın alarmı örneğinde gerçek yangınların kaçında alarmın çaldığını.'],
        ['Precision (kesinlik) neyi ölçer?', 'Modelin “evet” dediklerinin ne kadarının gerçekten “evet” olduğunu; alarm çaldığında gerçekten yangın olup olmadığını.']
      ]
    },

    /* ---------------- 8. DERS ---------------- */
    {
      id: 'g2s8', modul: 'M5', parca: '1/2', kisa: 'Yapay sinir ağlarının temel yapısı',
      baslik: 'Yapay Sinir Ağlarının Temel Yapısı',
      ozet: '“İnsan sinir ağı” etkinliğiyle yapay nöronun girdi–ağırlık–toplam–aktivasyon mantığı kâğıt üzerinde hesaplanır. TensorFlow Playground’da katman, nöron, öğrenme oranı ve aktivasyonun öğrenmeye etkisi görev kartlarıyla keşfedilir.',
      kazanimlar: [
        'Yapay nöronun girdi, ağırlık, toplama, eşik/aktivasyon ve çıktı bileşenlerini açıklar.',
        'Girdi, gizli ve çıktı katmanlarından oluşan ağ yapısını çizer.',
        'TensorFlow Playground’da katman/nöron sayısı, öğrenme oranı ve aktivasyon fonksiyonunun öğrenmeye etkisini deneyimler.',
        'Kayıp (loss), epoch ve aşırı öğrenme kavramlarını ilişkilendirir.'
      ],
      araclar: ['tfplayground', 'chatgpt'],
      materyal: ['Nöron hesap kartları (girdi değerleri, ağırlıklar)', 'Playground görev kartı (aşağıdaki adımlar)'],
      akis: [
        ['0–12', 'İnsan nöron', 'Piknik kararı: x1 güneşli (1/0), x2 rüzgârlı (1/0), x3 hafta sonu (1/0); ağırlıklar w1=+2, w2=−3, w3=+2; eşik 2. Toplam ≥ 2 → “Git”. Herkes 4 durumu kendi hesaplar; sonra ağırlıkları değiştirerek “öğrenme”yi simüle eder.'],
        ['12–20', 'Kavramlar', 'Katmanlar, aktivasyon (ReLU, sigmoid, tanh), ileri yayılım, kayıp, geri yayılım (sezgisel: hatayı geriye doğru dağıtıp ağırlıkları azar azar düzeltme), epoch.'],
        ['20–42', 'Playground görevleri', '5 görev: Gaussian → Circle → XOR → Spiral → Gürültü ve aşırı öğrenme.'],
        ['42–50', 'Toparlama', '“Derin” öğrenme = çok sayıda gizli katman. Yarın: CNN ve STEM uygulamaları.']
      ],
      adimlar: [
        'Nöron hesabı: Güneşli + rüzgârsız + hafta sonu → 2 + 0 + 2 = 4 ≥ 2 → <strong>Git</strong>. Güneşli + rüzgârlı + hafta içi → 2 − 3 + 0 = −1 → <strong>Gitme</strong>. Diğer 2 durumu herkes kendi hesaplar.',
        '<a href="https://playground.tensorflow.org" target="_blank" rel="noopener">playground.tensorflow.org</a> → Problem type: Classification.',
        '<strong>Görev 1:</strong> Veri = Gaussian (iki ayrık küme); tüm gizli katmanları silin (0 katman) → ▶. Çözülüyor mu? (Evet – doğrusal ayrılabilir.)',
        '<strong>Görev 2:</strong> Veri = Circle; 0 katmanla deneyin (çözülmez) → 1 gizli katman, 4 nöron ekleyin → ▶. Test loss ne oldu?',
        '<strong>Görev 3:</strong> Veri = Exclusive or (XOR); en az kaç nöronla çözebiliyorsunuz? Alternatif: girdi olarak x1x2 özelliğini işaretleyin.',
        '<strong>Görev 4:</strong> Veri = Spiral; 2–3 gizli katman, 6–8 nöron, isterseniz sin(x1), sin(x2) özellikleri. Learning rate’i 0.03 → 3 yapın: ne oluyor? (Kayıp zıplar/patlar.) 0.003: yavaş öğrenir.',
        '<strong>Görev 5:</strong> Noise = 50, “Show test data” işaretli, çok katmanlı büyük ağ → uzun süre eğitin: training loss düşerken test loss artıyor mu? Regularization = L2 deneyin.',
        'Her görev için bulguyu tek cümleyle not edin.'
      ],
      istemler: [
        { baslik: 'Nöronu sayısal örnekle açıkla', arac: 'ChatGPT / Gemini', metin: 'Bir yapay nöronun nasıl çalıştığını "pikniğe gidelim mi?" örneğiyle açıkla: 3 girdi (güneşli, rüzgârlı, hafta sonu – 1/0), ağırlıklar (+2, −3, +2) ve eşik 2. Dört farklı durum için hesabı tablo olarak göster. Ardından ağırlıklar değişince kararın nasıl değiştiğini gösteren 2 örnek ver ve bunun "öğrenme" ile ilişkisini açıkla.' },
        { baslik: 'Playground sorun giderme', arac: 'ChatGPT / Gemini', metin: 'TensorFlow Playground’da spiral veri setinde test kaybım 0.45 civarında takıldı. Ayarlarım: [1 gizli katman, 2 nöron, öğrenme oranı 0.03, aktivasyon tanh, yalnızca x1 ve x2 özellikleri]. Kaybı düşürmek için deneyebileceğim değişiklikleri öncelik sırasıyla öner ve her birinin nedenini tek cümleyle açıkla.' },
        { baslik: 'Öğrenciler için fişsiz etkinlik', arac: 'ChatGPT / Gemini', metin: '[Ortaokul] öğrencileriyle bilgisayarsız yapılabilecek, öğrencilerin "nöron" rolüne girdiği 20 dakikalık bir yapay sinir ağı etkinliği tasarla. Malzeme listesi, roller, adımlar ve etkinlik sonunda sorulacak 3 soru olsun.' }
      ],
      urun: 'Nöron hesap tablosu ve 5 Playground görevinin tek cümlelik bulguları (Fikir Panosu).',
      notlar: [
        '<strong>Kaynak:</strong> Biyolojik–yapay nöron karşılıkları ve yapay sinir ağlarının kullanım alanları (tahmin, sınıflandırma, veri filtreleme, veri yorumlama, ilişkilendirme) MEB <em>Yapay Zekâ ve Makine Öğrenmesi 11-12</em> ders materyalinin 3. öğrenme biriminden uyarlanmıştır; metin kitaptan alınmamıştır.',
        'Yapay nöron biyolojik nörondan <strong>esinlenmiştir</strong>, onun kopyası değildir; “YZ beyin gibi düşünür” yanılgısını düzeltin.',
        'Aktivasyon fonksiyonu doğrusal olmayanlığı sağlar; aktivasyon olmasaydı çok katmanlı ağ da tek katmanlı doğrusal bir model gibi davranırdı.',
        'Öğrenme oranı çok büyükse kayıp zıplar/ıraksar, çok küçükse öğrenme çok yavaşlar – Playground’da bunu gözle görmek kalıcı öğrenme sağlar.',
        'Playground tamamen tarayıcıda çalışır; kurulum ve hesap gerekmez. Bağlantı açılmazsa CNN Explainer’a (yarın) geçebilirsiniz.',
        'Gün sonu 3-2-1 yansıtmasını toplayın. Yarın sabah ilk 5 dakikada en çok sorulan soruyu yanıtlayın.'
      ],
      sorular: [
        ['Yapay nöronun bileşenleri nelerdir?', 'Girdiler, ağırlıklar, toplama (ve sapma/bias), aktivasyon fonksiyonu, çıktı.'],
        ['Spiral veri seti neden gizli katmansız ağla sınıflandırılamaz?', 'Veri doğrusal olarak ayrılabilir değildir; doğrusal olmayan karar sınırı için gizli katman/özellik gerekir.'],
        ['Öğrenme oranı çok büyük seçilirse ne olur?', 'Kayıp kararsızlaşır, zıplar veya ıraksar; model iyi bir çözüme yerleşemez.']
      ]
    }
  ]
});
