/* 2. GÜN – Ses/müzik, iş akışı-portfolyo, makine öğrenmesi, Teachable Machine, Orange, yapay sinir ağları */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 2, renk: 'g2', kisa: 'Üretken YZ, Makine Öğrenmesi, YSA',
  baslik: 'Metinden Sese, İçerik İş Akışı ve Portfolyo · Makine Öğrenmesi, Veri Analitiği ve Uygulamaları · Yapay Sinir Ağları',
  ozet: 'Sabah üretken YZ modülü ses, müzik ve portfolyo ile tamamlanır. Ardından makine öğrenmesinin mantığı günlük örneklerle kurulur; kursiyerler Antigravity ile ürettikleri HTML ders sayfasını GitHub Pages’te yayımlar, Teachable Machine ile kendi sınıflandırma modelini eğitip bu sayfaya ekler, Orange ile iris çiçekleri üzerinde veri görselleştirme ve karar ağacı uygular. Gün, yapay sinir ağlarının yapısıyla biter.',
  urunler: ['Seslendirme (MP3), sesli özet ve eğitim şarkısı', 'Kişisel dijital portfolyo (Fikir Panosu/Google Sites)', 'GitHub Pages’te yayımlanan HTML ders sayfası (Antigravity ile)', 'Telefonda kamerayla çalışan Akıllı Yaya Geçidi web sürümü (GitHub Pages)', 'Eğitilmiş ve ders sayfasına eklenmiş Teachable Machine modeli', 'Orange iş akışı (.ows): iris ile veri görselleştirme + karar ağacı', 'TensorFlow Playground görev notları'],
  hazirlik: ['Antigravity tüm bilgisayarlarda kurulu (yönetici izni gerekir); kursiyerlerin kişisel Google hesabı (18+) var', 'Kursiyerler GitHub doğrulama kodu için e-postalarına erişebiliyor (hesap 1. gün sonunda açılır)', 'Akıllı Yaya Geçidi web sürümü (dosyalar/akilli-yaya-gecidi) eğitmen telefonunda bir kez açılıp kamerayla denendi', 'Orange tüm bilgisayarlarda kurulu ve açılıyor', 'piknik.csv ortak klasörde (iris veri seti Orange’la birlikte hazır gelir)', 'Teachable Machine için A3 karton (kursiyer başına bir tane) ve “Kural mı, örnek mi?” için bir atık seti (kâğıt, plastik şişe, metal kutu)', 'Web kameraları ve mikrofonlar test edildi'],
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
        'Dört soruluk akran denetimiyle materyalleri denetler.',
        'YZ kullanım beyanı içeren bir dijital portfolyo oluşturur.'
      ],
      araclar: ['googlesites', 'canva', 'chatgpt', 'gemini'],
      materyal: ['Akran denetimi: dört soru (aşağıda)', '3-2-1 yansıtma kâğıtları'],
      akis: [
        ['0–8', 'İş akışı modeli', 'İnsan döngüde (human-in-the-loop): her üretimden sonra insan doğrular ve düzenler. Kim, hangi aracı, hangi amaçla kullandı?'],
        ['8–30', 'Materyal paketi + portfolyo', 'Afiş, infografik, kartlar, video, avatar, ses ve şarkı tek bir Fikir Panosu’nda veya Google Sites sayfasında; her ürün için “Üretim süreci” kartı.'],
        ['30–42', 'Akran denetimi', 'Herkes yanındaki arkadaşının paketini dört soruyla inceler, en az 3 somut geri bildirim yazar.'],
        ['42–50', 'Modül yansıtması', 'Üretken YZ modülü (6 saat) için 3-2-1; en çok işe yarayan araç oylaması.']
      ],
      adimlar: [
        'Her ürünü katılımcı sayfasındaki Fikir Panosu’na ayrı paylaşım olarak ekleyin; ürünün Canva/Drive paylaşım bağlantısını da yazın (isterseniz paketi Google Sites’ta tek sayfada da toplayın: “YZ Destekli Öğrenme Paketi”).',
        'Her ürünü ayrı kart olarak yükleyin; başlık + 1 cümlelik kullanım önerisi yazın.',
        '“Üretim süreci belgesi” istemiyle her ürün için tablo oluşturup panoya ekleyin.',
        '“YZ kullanım beyanı” istemiyle panonun en üstüne şeffaflık notu ekleyin.',
        'Akran denetimi, dört soru: <strong>Uydurma bilgi</strong> var mı? <strong>Sınıf seviyesine</strong> uygun mu? <strong>Telifli içerik</strong> var mı? <strong>Kişisel veri</strong> sızmış mı?',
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
        ['Akran denetiminin dört sorusu nedir?', 'Uydurma bilgi var mı? Sınıf seviyesine uygun mu? Telifli içerik var mı? Kişisel veri sızmış mı?']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g2s3', modul: 'M4', parca: '1/5', kisa: 'ML’ye temel giriş ve HTML ders sayfası',
      baslik: 'Problem Türleri ve Temel Veri Ön İşleme',
      ozet: 'Yapay zekâ günlük örneklerle tanıtılır. Makine öğrenmesi tek fikirle anlatılır: Kural yazmıyoruz, örnek gösteriyoruz. Hayatımızdaki örnekler, iç içe üç halka (yapay zekâ, makine öğrenmesi, derin öğrenme), dört problem türü (sınıflandırma, regresyon, kümeleme, boyut azaltma) ve “Veri olmadan model olmaz” fikri işlenir. Ardından her kursiyer Antigravity’ye “Makine Nasıl Öğrenir?” ders sayfasını (index.html) ürettirir, içeriği kontrol eder ve GitHub Pages’te yayımlar. Son bölümde aynı yolla Spyder’da yapılan Akıllı Yaya Geçidi’nin web sürümü ayrı bir depoda ücretsiz yayımlanır ve telefonda kamerayla denenir: Uygulamalar kurulum gerektirmeden proje adresine dönüşür.',
      kazanimlar: [
        'Yapay zekânın günlük hayattaki kullanımlarını örneklerle açıklar.',
        'Kural yazmak ile örneklerden öğrenmeyi karşılaştırır.',
        'Sınıflandırma, regresyon, kümeleme ve boyut azaltmayı “Hangisi? Kaç? Kimler benzer? Nasıl sadeleşir?” sorularıyla ve günlük örneklerle ayırt eder.',
        'Bir YZ ajanına (Antigravity) HTML ders sayfası ürettirir, içeriği kontrol eder ve GitHub Pages’te yayımlar.',
        'Spyder’da çalışan bir Python uygulamasının web sürümünü GitHub Pages’te ücretsiz yayımlar, telefonda dener ve kendi projesine uyarlar.'
      ],
      araclar: ['antigravity', 'github'],
      materyal: ['Atık örnekleri: kâğıt, plastik, metal; kuralı bozan örnekler için parlak plastik ambalaj ve boyalı (mat) metal kutu', 'Antigravity kurulu bilgisayarlar ve kişisel Google hesabı (18+)', 'Erişilebilir bir e-posta hesabı (GitHub doğrulama kodu için)', 'B planı: <a href="dosyalar/ml-sayfam/index.html" target="_blank" rel="noopener">örnek ders sayfası</a> (Antigravity açılmazsa indirilip kullanılır)', '<a href="dosyalar/akilli-yaya-gecidi/" target="_blank" rel="noopener">Akıllı Yaya Geçidi web sürümü</a> (canlı örnek ve <code>index.html</code> kodu) · kameralı telefon ya da bilgisayar'],
      akis: [
        ['0–2', 'Yapay zekâ nedir?', 'Görüş oylaması: Yapay zekâ gerçekten “akıllı” mı? Günlük örnekler: gülümseyince çeken kamera, tabelayı çeviren kamera, satranç. Kısa tarih: Turing 1950, Cahit Arf 1959, Deep Blue 1997.'],
        ['2–4', 'Kural mı, örnek mi?', 'Görüş oylaması: Spam filtresi nasıl karar verir? “Parlaksa metaldir.” kuralı parlak plastikte bozulur; makine öğrenmesinde kuralı model örneklerden çıkarır.'],
        ['4–6', 'Hayatımızda ML', 'Yüz tanıma kilidi, spam filtresi, çeviri, öneriler. İç içe üç halka: yapay zekâ, makine öğrenmesi, derin öğrenme.'],
        ['6–14', 'Dört problem türü', 'Tahmin: “Bu ev kaç lira eder?” sorusunun cevabı nasıl bir şeydir? Sınıflandırma (Hangisi?), regresyon (Kaç?), kümeleme (Kimler benzer?) ve boyut azaltma (Nasıl sadeleşir?): tanım, günlük örnekler, algoritma adları. Veri olmadan model olmaz.'],
        ['14–30', 'HTML ders sayfası (Antigravity)', 'Masaüstünde boş ml-sayfam klasörü → Antigravity → Open Folder → “ML ders sayfası” istemi → planı oku, onayla → index.html’yi tarayıcıda aç ve içeriği kontrol et → gerekirse “Düzeltme” istemi.'],
        ['30–40', 'GitHub’da yayın', 'github.com/signup ile hesap → New repository: ml-sayfam (Public) → Add file → Upload files → index.html → Commit. Settings → Pages → main → Save → kullaniciadi.github.io/ml-sayfam adresini telefonda aç; Fikir Panosu’na ekle.'],
        ['40–50', 'Spyder uygulamasını yayına al', 'Tahmin: akilli_trafik.py GitHub Pages’e yüklenirse çalışır mı? Pages Python çalıştırmaz; YZ ile dönüştürülmüş web sürümü (index.html) tarayıcıda çalışır. Adım 41–46: canlı örneği dene → yeni depo akilli-yaya-gecidi → index.html’yi yapıştır → Pages → telefonda kamera izniyle aç → proje adını değiştir.']
      ],
      adimlar: [
        'Masaüstünde boş bir <code>ml-sayfam</code> klasörü oluşturun. Antigravity’yi açın (kişisel Google hesabı) → <strong>Open Folder</strong> → bu klasörü seçin. Onay ayarı <strong>Request review</strong> olsun.',
        'Agent Manager’da “<strong>ML ders sayfası</strong>” istemini yapıştırın. Ajan önce <strong>plan</strong> gösterecek: Okuyun, eksik varsa yorum yazın, sonra onaylayın.',
        'Oluşan <code>index.html</code>’yi tarayıcıda açın (klasörde çift tıklayın). Bilgiler doğru mu, Türkçe yazım temiz mi, mini test çalışıyor mu? Hata varsa “<strong>Düzeltme</strong>” istemiyle düzelttirin.',
        '<a href="https://github.com/signup" target="_blank" rel="noopener">github.com/signup</a> → e-posta, parola ve <strong>kullanıcı adı</strong> girin (adres olarak görünecek; kısa ve kurumsal seçin) → e-postanıza gelen kodla doğrulayın.',
        'Sağ üstteki <strong>+</strong> → <strong>New repository</strong> → <em>Repository name</em>: <code>ml-sayfam</code> → <strong>Public</strong> → <strong>README</strong> eklemeyi açın → <strong>Create repository</strong>.',
        'Depoda <strong>Add file → Upload files</strong> → <code>index.html</code>’yi sürükleyin → <strong>Commit changes</strong>.',
        '<strong>Settings → Pages</strong> → <em>Source</em>: <strong>Deploy from a branch</strong> → <em>Branch</em>: <strong>main</strong>, <strong>/(root)</strong> → <strong>Save</strong>. 1–2 dakika sonra sayfanın üstünde adres görünür: <code>https://kullaniciadi.github.io/ml-sayfam/</code>',
        'Adresi telefonunuzda açın ve <strong>Fikir Panosu</strong>’na ekleyin. Teachable Machine modelinizi de bu sayfaya ekleyeceksiniz.',
        'Adım 41–46 · Spyder’daki Akıllı Yaya Geçidi’nin web sürümünü ayrı bir depoda (<code>akilli-yaya-gecidi</code>) yayımlayın; telefonda kamerayla deneyin, proje adını değiştirin.'
      ],
      istemler: [
        { baslik: 'ML ders sayfası', arac: 'Antigravity – Agent Manager (Planning)', metin: 'GÖREV: Bu klasörde öğretmenler için tek dosyalık bir ders sayfası oluştur: index.html (CSS ve JavaScript aynı dosyada).\n\nİÇERİK:\n1) Başlık: "Makine Nasıl Öğrenir?" ve iki cümlelik giriş.\n2) "Kural mı, örnek mi?": Geleneksel programlama ile makine öğrenmesini yan yana iki kartta, atık ayrıştırma örneğiyle karşılaştır (kural: “Parlaksa metaldir.”; bozan örnek: parlak plastik ambalaj).\n3) "Dört soru, dört problem türü": Sınıflandırma (Hangisi?), regresyon (Kaç?), kümeleme (Kimler benzer?) ve boyut azaltma (Nasıl sadeleşir?) için birer kart; her kartta tek cümlelik tanım ve günlük hayattan birer örnek.\n4) 3 soruluk mini test: Seçenek tıklanınca doğru/yanlış geri bildirimi versin.\n5) "Modelim" başlıklı boş bir bölüm bırak; içine yalnızca "Teachable Machine modelim yakında burada." yaz.\n\nKURALLAR:\n- Türkçe yazım kurallarına uy; bilgiler doğru ve sade olsun.\n- Telefonda da düzgün görünsün; dış kütüphane kullanma.\n- Kişisel veri, gerçek öğrenci adı veya fotoğraf kullanma.\n- Altbilgi: "Bu sayfa yapay zekâ desteğiyle hazırlandı ve öğretmen tarafından kontrol edildi."\n\nÖNCE: Uygulama planını göster ve onayımı bekle.' },
        { baslik: 'Düzeltme', arac: 'Antigravity – Agent Manager', metin: 'index.html’de şu değişiklikleri yap: [ör. "Regresyon kartındaki örneği ‘okulun aylık elektrik tüketimi’ yap", "Mini testin 2. sorusunu spam filtresi hakkında yap", "Renkleri daha koyu yap"]. Başka bir şeyi değiştirme; bittiğinde neyi değiştirdiğini maddeler hâlinde yaz.' },
        { baslik: 'Sayfayı denetlet', arac: 'Antigravity – Agent Manager', metin: 'index.html’yi baştan sona oku ve denetle: (1) Bilgi hatası var mı? (2) Türkçe yazım/noktalama hatası var mı? (3) Mini testin doğru cevapları gerçekten doğru mu? (4) Telefon genişliğinde taşan bir öğe var mı? Bulduklarını tablo hâlinde listele; düzeltmeden önce onayımı iste.' },
        { baslik: 'B planı: sohbet botuyla sayfa', arac: 'Gemini / ChatGPT', metin: 'Öğretmenler için tek dosyalık bir HTML ders sayfası yaz (CSS ve JavaScript aynı dosyada, dış kütüphane yok). Başlık "Makine Nasıl Öğrenir?". Bölümler: kural mı örnek mi (atık ayrıştırma örneği), sınıflandırma/regresyon/kümeleme/boyut azaltma kartları, tıklanınca geri bildirim veren 3 soruluk mini test, boş bir "Modelim" bölümü. Türkçe, telefonda düzgün görünsün, kişisel veri olmasın. Yalnızca kodu ver.', not: 'Kodu Not Defteri’ne yapıştırın → Farklı Kaydet → Kayıt türü: Tüm dosyalar → ad: index.html → Kodlama: UTF-8.' },
      { a: 6, adim: 41, baslik: 'Web sürümünü deneyin', yer: 'Tarayıcı (bilgisayar ya da telefon)',
        yap: [
          'Spyder’daki <code>akilli_trafik.py</code> yalnız Python kurulu bilgisayarda çalışır. Web sürümü tek bir <code>index.html</code> dosyasıdır; Python kodu yapay zekâyla dönüştürüldü.',
          '<a href="dosyalar/akilli-yaya-gecidi/" target="_blank" rel="noopener">Canlı örneği açın</a> → <strong>Kamerayı Başlat</strong> → tarayıcı sorunca <strong>İzin ver</strong>.',
          'Açık avucunuzu kameraya gösterip yarım saniye tutun.'
        ],
        sonuc: 'Elde yeşil noktalar ve “Talebiniz alındı” sesi; 5 saniye kırmızı, ardından 30 saniye yeşil ışık ve geri sayım.',
        hata: 'İlk açılışta model birkaç saniyede yüklenir. Kamera açılmıyorsa Spyder’da açık kalan kamera uygulamasını <kbd>Q</kbd> ile kapatın.' },
      { a: 6, adim: 42, baslik: 'Yeni depo açın', yer: 'GitHub (tarayıcı)',
        yap: [
          '<a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> adresini açın (GitHub hesabınızla giriş yapmış olun).',
          '<em>Repository name</em>: <code>akilli-yaya-gecidi</code> · <em>Description</em>: Yapay zekâ destekli erişilebilir yaya geçidi simülasyonu.',
          '<strong>Public</strong> → <strong>Add README</strong> açık → <strong>Create repository</strong>.'
        ],
        sonuc: 'Depo sayfası açılır; dosya listesinde yalnız <code>README.md</code> var.',
        hata: 'Ad kullanılıyorsa sonuna sayı ekleyin (ör. <code>akilli-yaya-gecidi-2</code>); yayın adresi de bu adla oluşur.' },
      { a: 6, adim: 43, baslik: 'index.html dosyasını ekleyin', yer: 'GitHub · depo sayfası', dosya: 'dosyalar/akilli-yaya-gecidi/index.html',
        yap: [
          'Aşağıdaki kodu <strong>Tamamını kopyala</strong> ile alın.',
          'Depoda <strong>Add file → Create new file</strong> → dosya adı: <code>index.html</code> → kodu büyük alana yapıştırın.',
          '<strong>Commit changes…</strong> → <em>Commit directly to the main branch</em> → <strong>Commit changes</strong>.'
        ],
        sonuc: '<strong>Code</strong> sekmesinde iki dosya: <code>README.md</code> ve <code>index.html</code>.',
        hata: '<code>index.html</code> ana klasörde olmalı, adı <code>index.html.txt</code> olmamalı. Kod eksik yapıştıysa <strong>Dosyayı indir</strong> → depoda <strong>Add file → Upload files</strong>.' },
      { a: 6, adim: 44, baslik: 'GitHub Pages’i açın', yer: 'GitHub · Settings → Pages',
        yap: [
          'Depoda <strong>Settings</strong> → sol menüde <strong>Pages</strong>.',
          '<em>Source</em>: <strong>Deploy from a branch</strong> → <em>Branch</em>: <strong>main</strong>, <strong>/(root)</strong> → <strong>Save</strong>.',
          '1–2 dakika bekleyip sayfayı yenileyin.'
        ],
        sonuc: 'Üstte yayın adresi ve <strong>Visit site</strong>: <code>https://kullaniciadi.github.io/akilli-yaya-gecidi/</code>',
        hata: 'Adres görünmüyorsa <strong>Actions</strong> sekmesinde <em>pages build and deployment</em> işinin yeşil tik almasını bekleyin. Kırmızı çarpıda <code>index.html</code>’nin adını ve yerini kontrol edin.' },
      { a: 6, adim: 45, baslik: 'Telefonda açın ve deneyin', yer: 'Telefon ya da bilgisayar tarayıcısı',
        yap: [
          'Adresi <code>https://</code> ile açın; telefonda bağlantıyı doğrudan Chrome ya da Safari’de açın.',
          '<strong>Kamerayı Başlat</strong> → <strong>İzin ver</strong> → açık avuç (yarım saniye).',
          'Süre bitince elinizi indirip yeniden gösterin; <strong>Kamerayı Kapat</strong> ile bitirin.'
        ],
        sonuc: 'Talep sesi → 5 saniye kırmızı → 30 saniye yeşil ve geri sayım → yeniden kırmızı. Aynı adres telefonda da çalışır.',
        hata: 'Kamera açılmıyorsa: Adres <code>https://</code> ile mi başlıyor, site için kamera izni verildi mi? Mesajlaşma uygulamalarının içindeki tarayıcı kamerayı engelleyebilir. Ses yoksa ses düzeyini açın; ışıklar yine çalışır.' },
      { a: 6, adim: 46, baslik: 'Kendi projenize uyarlayın', yer: 'GitHub · index.html → kalem',
        yap: [
          'Depoda <code>index.html</code> → sağ üstte kalem (<strong>Edit this file</strong>).',
          '41. satırdaki <code>Yapay Zekâ Destekli Erişilebilirlik Projesi</code> yazısını kendi proje adınızla değiştirin.',
          '<strong>Commit changes</strong> → 1–2 dakika sonra adresi yenileyin.'
        ],
        sonuc: 'Yayındaki sayfada yeni proje adı görünür.',
        hata: 'Eski hâli görünüyorsa sayfayı yeniden yükleyin. Kişi adı, fotoğraf ya da öğrenci bilgisi yazmayın: Depo herkese açıktır.' },
      { a: 6, baslik: 'Spyder uygulamasını web’e taşı', arac: 'ChatGPT / Gemini', metin: 'Sana verdiğim Python uygulamasını (OpenCV ve MediaPipe ile çalışıyor) tarayıcıda çalışan bir web uygulamasına dönüştür: [UYGULAMA: ör. sanal_paint.py / sanal_piyano.py / yuz_ifade_analizi.py].\n\nİSTEKLER:\n- HTML, CSS ve JavaScript ile tek bir index.html dosyası yaz.\n- El, yüz ya da vücut tanıma için MediaPipe Tasks Vision’ın JavaScript sürümünü kullan; model tarayıcıda çalışsın.\n- Kamera için getUserMedia, çizim için Canvas, ses gerekiyorsa Web Audio ya da SpeechSynthesis kullan.\n- Python sürümündeki işlevleri, süreleri ve eşikleri koru.\n- Kamerayı Başlat / Kapat düğmeleri, Türkçe hata mesajları ve telefonda düzgün görünüm olsun.\n- Kamera görüntüsünü hiçbir sunucuya gönderme, kaydetme. Ücretli API, gizli anahtar ya da sunucu kullanma; GitHub Pages’te çalışsın.\n- Sayfaya “Eğitim amaçlı simülasyondur.” notu ekle.\n\nÇIKTI: Önce index.html’nin tam kodu; sonra Python sürümünden farklı olan noktaları 3 maddede açıkla.\n\n[PYTHON KODUNUN TAMAMI]', not: 'Gelen kodu yeni bir depoda index.html olarak yayımlayın (Adım 42–45). İlk denemede çalışmazsa “Yayın sorununu çöz” istemini kullanın.' },
      { a: 6, baslik: 'Yayın sorununu çöz', arac: 'ChatGPT / Gemini', metin: 'GitHub Pages’te yayımladığım tek dosyalık (index.html) bir kamera uygulaması var.\nSorun: [404 veriyor / kamera açılmıyor / model yüklenmiyor / el algılanmıyor].\nCihaz ve tarayıcı: [ör. Android telefon, Chrome].\nTarayıcı konsolundaki hata (varsa): [HATA METNİ]\n\nOlası nedenleri en olasıdan başlayarak sırala. Her biri için GitHub’da ya da tarayıcıda hangi menüye tıklayacağımı adım adım yaz. Kod değişikliği önerirsen yalnız değişen satırları ver.' }
      ],
      urun: 'GitHub Pages’te yayımlanan, Antigravity ile üretilip kursiyerce kontrol edilmiş “Makine Nasıl Öğrenir?” ders sayfası (kullaniciadi.github.io/ml-sayfam) ve telefonda kamerayla çalışan Akıllı Yaya Geçidi web sürümü (kullaniciadi.github.io/akilli-yaya-gecidi).',
      notlar: [
        '<strong>Çizelgede:</strong> M4’ün ilk bloğu 15 dakikalık bir makine öğrenmesi girişiyle açılır (ML nedir, nasıl öğrenir, hayatımızda ML, YZ–ML–DL, öğrenme biçimleri). Bu dersin ilk 6 dakikası o girişin hatırlatmasıdır: Oylamalarla anlaşıldığını kontrol edip problem türlerine geçin.',
        '<strong>Giriş tarihçesi:</strong> A. M. Turing, “Computing Machinery and Intelligence”, <em>Mind</em>, 1950 (“Makineler düşünebilir mi?”); Cahit Arf, “Makine Düşünebilir mi ve Nasıl Düşünebilir?”, Atatürk Üniversitesi 1958–1959 halk konferansları, Erzurum, 1959; IBM Deep Blue, Garri Kasparov’u Mayıs 1997’deki altı oyunluk maçta 3,5–2,5 yendi.',
        '<strong>Kaynak kitap:</strong> MEB Mesleki ve Teknik Eğitim Genel Müdürlüğü, <em>Yapay Zekâ ve Makine Öğrenmesi 11-12 Ders Materyali</em> (Bilişim Teknolojileri Alanı; yazarlar M. Altun, M. Nacar, O. Çakar; ISBN 978-975-11-7116-0), 2. Öğrenme Birimi. Bu dersteki bazı örnek fikirleri (spam filtresi, öneri sistemleri) bu kitaptan uyarlanmıştır; metin kitaptan alınmamıştır. <a href="https://meslek.meb.gov.tr/upload/dersmateryali/pdf/YAPAY%20ZEK%C3%82%20VE%20MAK%C4%B0NE%20%C3%96%C4%9ERENMES%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf" target="_blank" rel="noopener">PDF (meslek.meb.gov.tr)</a>',
        '<strong>Araçları tek cümleyle anlatın:</strong> <em>GitHub</em> – dosyaların sürüm geçmişiyle saklandığı çevrim içi dosya dolabı; <em>GitHub Pages</em> – o dolaptaki <code>index.html</code>’yi herkesin açabileceği bir web adresinde yayımlar. <em>Antigravity</em> – istediğinizi planlayıp dosyaları kendisi yazan YZ ajanı; siz planı ve sonucu onaylarsınız. <em>HTML</em> – web sayfalarının dili; <code>index.html</code> tek dosyada yazı, biçim (CSS) ve etkileşimi (JavaScript) taşır. Teachable Machine kendi dersinde tanıtılır.',
        '<strong>GitHub:</strong> Ücretsizdir; kullanım koşullarında 13 yaş alt sınırı vardır. Kullanıcı adı yayın adresinde görünür (<code>kullaniciadi.github.io</code>). Hesap güvenliği için GitHub ileride iki adımlı doğrulama (2FA) isteyebilir; telefona bir doğrulama uygulaması kurmak yeterlidir.',
        '<strong>GitHub Pages:</strong> Ücretsiz planda yalnız <strong>Public</strong> depolarda çalışır; yani sayfa ve depodaki tüm dosyalar herkese açıktır. Öğrenci adı, fotoğrafı, not gibi kişisel veri koymayın. Ana dosyanın adı mutlaka <code>index.html</code> olmalıdır. İlk yayın 1–2 dakika sürer; sonraki güncellemeler de birkaç dakikada yansır (sayfayı yenileyin).',
        '<strong>Antigravity hazırlığı:</strong> Kurulum yönetici izni ister; laboratuvar bilgisayarlarına kurstan önce kurulmalı ve kişisel Google hesabıyla (18+) bir kez giriş denenmelidir. Okul/kurum hesaplarında kapalı olabilir. Ayrıntılı ayarlar (onay seçenekleri, Planning modu) 3. gün ajan derslerinde işlenir; bu derste yalnız <strong>Request review</strong> açık olsun.',
        '<strong>B planı:</strong> Antigravity açılmazsa “B planı: sohbet botuyla sayfa” istemini Gemini veya ChatGPT’de kullanın ya da <a href="dosyalar/ml-sayfam/index.html" target="_blank" rel="noopener">örnek ders sayfasını</a> indirip (tarayıcıda Ctrl+S, ad: <code>index.html</code>) GitHub’a yükleyin. Önemli olan yayın akışını yaşamaktır.',
        '<strong>GitHub hesabı derse hazır gelsin:</strong> Bu derste iki yayın var (ders sayfası ve yaya geçidi). 1. gün sonunda kursiyerlerden GitHub hesabını açıp e-postayla doğrulamalarını isteyin; derste yaklaşık 8 dakika kazandırır.',
        '<strong>Spyder’dan web’e:</strong> GitHub Pages yalnız HTML, CSS ve JavaScript dosyalarını sunar; Python kodunu çalıştırmaz. Bu yüzden <code>akilli_trafik.py</code>’nin web sürümü ayrı bir dosyadır (<code>index.html</code>): Kamera tarayıcı izniyle (getUserMedia), el tanıma MediaPipe’ın JavaScript sürümüyle, ışık ve sayaç HTML ile çalışır. Aynı akış korunur: açık avuç yarım saniye → talep sesi → 5 sn kırmızı → 30 sn yeşil. Kod hazır verilir; dönüştürmeyi katılımcı yapmaz. Diğer uygulamalar (Paint, piyano, yüz analizi) “Spyder uygulamasını web’e taşı” istemiyle aynı yoldan geçer.',
        '<strong>Kamera ve gizlilik:</strong> Tarayıcı kamerayı yalnız <code>https://</code> adreslerde açar; GitHub Pages adresi bu yüzden uygundur, dosyaya çift tıklayarak açmak uygun değildir. Model ve kütüphane ilk açılışta internetten (jsDelivr ve Google sunucusu) iner; kamera görüntüsü hiçbir yere gönderilmez ve kaydedilmez. Okul ağı bu adresleri engelliyorsa model yüklenmez: telefonun mobil verisiyle deneyin.',
        '<strong>Sınır:</strong> Eğitim simülasyonudur; gerçek yaya geçidinde ya da güvenlik sisteminde kullanılmaz. Sekme arka plana alınınca tarayıcı zamanlayıcıları yavaşlatabilir. Uygulama, engelli bireyler için temassız kullanım fikrini okul projesine, sergiye ya da derse tek bir bağlantıyla taşımak içindir.',
        '<strong>Zaman:</strong> Yayın adımları (42–45) yaklaşık 6 dakikadır. Süre yetmezse 46. adımı ve diğer uygulamaları dönüştürmeyi ders sonrasına bırakın; canlı örnek (Adım 41) herkesin telefonunda açılsın.',
        '<strong>Doğrulama:</strong> Web sürümü Chromium’da sahte kamerayla denendi: Model yüklendi, “Sistem hazır” mesajı geldi; açık avuç senaryosunda talep, 5 sn kırmızı, 30 sn yeşil ve kırmızıya dönüş sırayla çalıştı; telefon genişliğinde yatay kaydırma yok. Gerçek el, ses ve gerçek bir GitHub Pages yayını cihazda denenmedi; ders öncesi bir kez telefonda deneyin.',
        '<strong>Örnek bankası</strong> (soru sorulursa ya da yeni örnek gerekirse): 1) Spam e-posta → sınıflandırma · 2) Ev fiyatı tahmini → regresyon · 3) Müşterileri alışkanlıklarına göre gruplama → kümeleme · 4) Yaprak fotoğrafından hastalık tespiti → sınıflandırma · 5) Yarınki sıcaklık → regresyon · 6) Kitapları konu benzerliğine göre gruplama → kümeleme · 7) El yazısı rakam tanıma → sınıflandırma · 8) Okulun aylık elektrik tüketimi → regresyon · 9) Gruba uymayan şüpheli kart harcamasını fark etmek → kümeleme (anomali tespiti) · 10) Çiçeğin 4 ölçüsünü tek grafikte görmek → boyut azaltma.',
        '<strong>Algoritmalar tek cümleyle</strong> (sorulursa; ezber beklenmez): <em>Karar ağacı</em> evet/hayır sorularıyla dallanır (Orange dersi). <em>Rastgele Orman</em>: çok sayıda karar ağacı oylar. <em>Gradyan Güçlendirme</em>: ağaçlar sırayla eklenir, her biri öncekinin hatasını düzeltir. <em>KNN</em>: yeni örneğe en çok benzeyen örneklerin çoğunluğuna bakar. <em>SVM</em>: iki sınıf arasına en geniş boşluklu sınırı çizer. <em>Lojistik Regresyon</em>: adına rağmen sınıflandırma yapar; bir sınıfa ait olma olasılığını hesaplar. <em>Doğrusal Regresyon</em>: noktalara en uygun düz çizgiyi çeker; <em>Ridge/Lasso</em> onun katsayıları küçülterek ezberlemeyi azaltan türleridir; <em>SVR</em> SVM’nin sayı tahmin eden türüdür. <em>K-Means</em>: K merkez seçer, her noktayı en yakın merkeze bağlar, merkezleri güncelleyerek tekrarlar. <em>Hiyerarşik kümeleme</em>: en benzer ikiliden başlayıp grupları adım adım birleştirir. <em>DBSCAN</em>: sık noktaları grup sayar, seyrek kalanları aykırı bırakır. <em>Spektral kümeleme</em>: benzerlik ağına bakar; halka gibi iç içe grupları da ayırabilir. <em>PCA</em>: sütunları verinin en çok değiştiği yönlerde birkaç yeni eksende özetler. <em>t-SNE</em> ve <em>Isomap</em>: birbirine yakın örnekleri 2 boyutlu grafikte de yakın tutar.',
        '<strong>2 bloklu şubeler:</strong> Makine öğrenmesine 2 blok verilen şubelerde Spyder’ın 2. dersi (Akıllı Yaya Geçidi) işlenmez. “Spyder uygulamasını yayına al” aşamasında uygulamayı canlı örnekle tanıtın; Spyder sürümü kılavuzun 21–22. adımlarındadır.',
        'Sık yanılgı: “Sınıflandırma ile kümeleme aynı şey.” Fark: sınıflandırmada sınıflar (etiketler) önceden bellidir; kümelemede veri kendi benzerliğine göre gruplanır.'
      ],
      sorular: [
        ['Dört problem türünü hangi sorularla ayırt edersiniz?', '“Hangisi?” sınıflandırma (spam mı?), “Kaç?” regresyon (ev kaç lira?), “Kimler benzer?” kümeleme (benzer müşteriler), “Nasıl sadeleşir?” boyut azaltma (4 ölçüyü tek grafikte görmek).'],
        ['Kümeleme ile sınıflandırmanın farkı nedir?', 'Sınıflandırmada grupların adı (etiket) baştan bellidir; kümelemede etiket yoktur, grupları model bulur.'],
        ['Makine öğrenmesinde kuralı kim çıkarır?', 'Model; kendisine gösterilen etiketli örneklerden çıkarır. İnsan kural yazmaz, iyi örnek seçer.'],
        ['YZ ajanının ürettiği sayfayı yayımlamadan önce neyi kontrol edersiniz?', 'Bilgilerin doğruluğunu, Türkçe yazımı, etkileşimlerin (mini test) çalışmasını ve kişisel veri bulunmadığını; çünkü Pages sayfası herkese açıktır.'],
        ['Spyder’da çalışan akilli_trafik.py neden doğrudan GitHub Pages’te yayımlanamaz?', 'Pages yalnız HTML, CSS ve JavaScript dosyalarını sunar, Python kodunu çalıştırmaz. Uygulamanın tarayıcıda çalışan bir web sürümü (index.html) gerekir.']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g2s4', modul: 'M4', parca: '2/5', kisa: 'Teachable Machine: model eğitimi',
      baslik: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi',
      ozet: 'Teachable Machine’de kod yazmadan, web kamerasıyla bir “Parmak Sayacı” eğitilir: Model, kameraya gösterilen elde kaç parmak açık olduğunu (0–5) tahmin eder. Dört adım: sınıf aç, örnek topla, eğit, dene. Veri etiketleme mantığı işlenir: Sınıf adı (0, 1, 2…) etikettir, her fotoğraf etiketli bir örnektir; model yeni görüntüde her sayının olasılığını verir. Sayı tahmini gibi görünse de bu bir sınıflandırmadır: Her sayı bir etikettir, model öğretilmeyen sayıyı (6) söyleyemez. Ardından model dört deneyle (az örnek, başka el, boş ekran, iki el) “kırılır” ve hatalar veri açısından yorumlanır: Model veriyi yansıtır, gerçeği değil.',
      kazanimlar: [
        'Veri etiketlemeyi (görüntü + sınıf adı) açıklar; modelin etiketli örneklerden nasıl öğrendiğini ve yanlış etiketin etkisini yorumlar.',
        'Teachable Machine’de sınıf tanımlar ve web kamerasıyla örnek veri toplar.',
        'Bu modeldeki sayı tahmininin neden sınıflandırma olduğunu açıklar; sınıflandırma ile regresyonu örnekle ayırt eder.',
        'Veri miktarı ve çeşitliliğinin model başarısına etkisini deneyle gözlemler; hatalı tahminleri veri açısından yorumlar.'
      ],
      araclar: ['teachable', 'chatgpt'],
      materyal: ['Web kameralı bilgisayarlar', 'Düz renkli arka plan (A3 karton; el bu kartonun önünde gösterilir)', 'Deney notu tablosu (sınıf başına örnek sayısı, doğru/yanlış, karışan sayılar)'],
      akis: [
        ['0–8', 'Dört adımda model', 'Eğitmen 2 sınıflı model (“0: yumruk / 5: açık el”) eğitir; 2 dakikada çalışan model. Dört adım: sınıf aç, örnek topla, eğit, dene. Veri etiketleme: Sınıf adı etikettir; kutuya atılan her fotoğraf etiketli örnektir. Model yeni görüntüde her etiketin olasılığını verir. Mesaj: Kural yazmadık, etiketli örnek gösterdik.'],
        ['8–30', 'Parmak Sayacı', '6 sınıf (6 kutu): 0, 1, 2, 3, 4, 5. Her kutuya en az 30, mümkünse 100 fotoğraf; eli çevir (avuç içi/el sırtı), yaklaştır, uzaklaştır; aynı sayıyı farklı parmaklarla göster. Eğit ve dene. Sayı mı, sınıf mı? Model 0–5 arasından birini seçer; 6’yı bilemez.'],
        ['30–42', 'Modeli kır: dört deney', '(a) Az örnek: “4” sınıfında 20 fotoğraf bırak. (b) Başka el: Diğer elini ya da yanındakinin elini göster. (c) Boş ekran: Eli çek; model yine bir sayı söyler → “Boş” sınıfı ekle, yeniden eğit. (d) İki elle 6 göster.'],
        ['42–50', 'Hata analizi', 'Model neden yanıldı? Eksik örnek (4 ↔ 5), dar veri (tek el, tek açı), öğretilmeyen durum (boş ekran, 6). Model veriyi yansıtır, gerçeği değil.']
      ],
      adimlar: [
        '<a href="https://teachablemachine.withgoogle.com/train" target="_blank" rel="noopener">teachablemachine.withgoogle.com</a> → <strong>Get Started</strong> → <strong>Image Project</strong> → <strong>Standard image model</strong>.',
        '“Class 1” adını <strong>0</strong> yapın (yumruk) → <strong>Webcam</strong> → kamera izni verin → elinizi kartonun önünde tutup <strong>Hold to Record</strong> düğmesini basılı tutun; eli çevirip yaklaştırıp uzaklaştırarak en az 30 (mümkünse 100) görüntü toplayın.',
        '“Class 2” → <strong>1</strong>; <strong>Add a class</strong> ile <strong>2</strong>, <strong>3</strong>, <strong>4</strong> ve <strong>5</strong> sınıflarını ekleyip aynı şekilde veri toplayın. Aynı sayıyı farklı parmaklarla da gösterin (2 = işaret + orta ya da başparmak + işaret).',
        '<strong>Train Model</strong>’e basın. Eğitim tarayıcıda yapılır: <strong>sekmeyi değiştirmeyin</strong>.',
        '<strong>Preview</strong> bölümünde 0’dan 5’e parmak gösterin. Çubuklardaki yüzdeler, modelin her sayıdan “ne kadar emin” olduğunu gösterir.',
        '<strong>Deney (a):</strong> “4” sınıfındaki örneklerin çoğunu silin (yaklaşık 20 kalsın) ve yeniden eğitin. Model 4’ü hâlâ tanıyor mu, hangi sayıyla karıştırıyor?',
        '<strong>Deney (b):</strong> Eğitimde kullanmadığınız diğer elinizi ya da yanınızdakinin elini gösterin. Tahmin bozuluyorsa veri yalnız bir eli temsil ediyordur.',
        '<strong>Deney (c):</strong> Elinizi kameradan çekin. Model yine bir sayı söylüyor mu? <strong>Add a class</strong> → <strong>Boş</strong> (yalnızca karton) sınıfını ekleyip yeniden eğitin.',
        '<strong>Deney (d):</strong> İki elle 6 gösterin. Model 6 diyemez; yalnızca öğrettiğiniz etiketlerden birini seçer. Sayı tahmini gibi görünse de bu bir sınıflandırmadır.',
        'Projeyi kaydedin: menü (☰) → <strong>Save project to Drive</strong> veya <strong>Download project as file</strong>. Teachable Machine’in ikinci dersinde (test ve dışa aktarım) kullanılacak.'
      ],
      istemler: [
        { baslik: 'Karışan sınıflar için öneri', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine’de elde kaç parmak açık olduğunu tahmin eden "0, 1, 2, 3, 4, 5, Boş" sınıflı bir görüntü modeli eğittim. 4 ve 5 sık karışıyor. Veri toplama açısından olası 5 nedeni ve her biri için uygulanabilir bir çözüm öner. Kısa ve maddeli yaz.' },
        { baslik: 'Sınıflandırma mı, regresyon mu?', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine’de elde kaç parmak açık olduğunu (0–5) tahmin eden bir model eğittim. Bu model sayı tahmin ettiği hâlde neden regresyon değil sınıflandırmadır? İki cümleyle açıkla; regresyon olan bir sayı tahmini örneği ver.', not: 'Beklenen: Model 0–5 adlı etiketlerden birini seçer, ara değer ya da öğretilmeyen 6 üretemez. Regresyon örneği: geçmiş ölçümlerden yarınki sıcaklığı tahmin etmek.' },
        { baslik: 'Öğrenci etkinliğine dönüştür', arac: 'ChatGPT / Gemini', metin: '[Ortaokul] öğrencileriyle Teachable Machine kullanarak 40 dakikalık bir "[Parmak Sayacı]" etkinliği planla. Model elde kaç parmak açık olduğunu (0–5) tahmin etsin. Öğrenci yüzünün kameraya girmemesi için önlem, veri çeşitliliği deneyi (başka el, boş ekran) ve "model neden yanıldı?" tartışma soruları içersin.' }
      ],
      urun: 'Her kursiyerin kendi eğittiği Parmak Sayacı modeli (Drive’a kaydedilmiş) ve “deney notları”: sınıf başına örnek sayısı, doğru/yanlış, karışan sayılar.',
      notlar: [
        '<strong>Basit benzetmeler:</strong> <em>Sınıf</em> = kutu etiketi (0, 1, 2…); <em>örnek</em> = kutuya atılan fotoğraf. <em>Dengesiz veri</em> = modele 100 tane “5”, 20 tane “4” fotoğrafı göstermek: kararsız kaldığı her ele “5” der. <em>Boş sınıfı</em> = “burada el yok” cevabını da öğretmek.',
        '<strong>Sayı mı, sınıf mı?</strong> Model parmak saymaz; “0”, “1”… adlı kutulardan birini seçer. Bu yüzden öğretilmeyen 6’yı ya da 2,5’i söyleyemez. Sürekli bir sayıyı tahmin etmek (sıcaklık, ev fiyatı) regresyondur; Problem Türleri dersine bağlayın.',
        'Komşu sayılar el şekli olarak da birbirine benzer; en çok 3 ↔ 4 ve 4 ↔ 5 karışır. Bu sınıflara daha çok ve çeşitli örnek ekleyin.',
        'Eğitim ayarlarını (Advanced) değiştirmeye gerek yoktur; varsayılanlar yeterlidir. Eğitim tamamen tarayıcıda yapılır; görüntüler kaydedilmedikçe sunucuya gitmez.',
        '“Boş” sınıfı önemlidir: yoksa model kamerada el yokken bile bir sayı “uydurur”.',
        'Kameraya yalnız el girsin, yüz girmesin (kişisel veri). Eli düz kartonun önünde tutun. <strong>Save project to Drive</strong> örnek fotoğrafları da kaydeder; dışa aktarılan model dosyaları ise fotoğraf içermez.',
        'Dengesiz veri deneyinde model çoğunluk sınıfına kayar; tek elle eğitilen modelin başka elde yanılması da aynı nedendendir. Bu, gerçek hayattaki <strong>veri önyargısının</strong> en somut gösterimidir: Veri, modeli kullanacak herkesi temsil etmelidir.',
        'Kamera yoksa B planı: her sınıf için 30–50 fotoğrafı telefonla çekip <strong>Upload</strong> ile yükleyin.',
        '<strong>Teachable Machine nasıl çalışır?</strong> Görüntü modeli sıfırdan eğitilmez: Görüntüleri tanımayı önceden öğrenmiş bir ağın (MobileNet) üzerine, sizin etiketli örneklerinizle küçük bir sınıflandırıcı eğitilir (transfer öğrenme). Bu yüzden sınıf başına birkaç düzine örnekle ve tarayıcıda kısa sürede eğitilir. Model etiketin doğru olduğunu varsayar; yanlış kutuya atılan fotoğraf modele yanlışı öğretir.',
        'Eğitim yavaşsa: görüntü sayısını sınıf başına 60’a düşürün; eski bilgisayarlarda tarayıcıda başka sekme açık olmasın.'
      ],
      sorular: [
        ['İki elle 6 gösterildiğinde model neden “6” diyemez?', 'Model yalnızca öğretilen etiketlerden (0–5) birini seçer; bu bir sınıflandırmadır. 6 için ayrı bir sınıf ve örnek gerekir.'],
        ['Veri etiketleme nedir; yanlış etiket modeli nasıl etkiler?', 'Her örneğe doğru sınıf adını vermektir (görüntü + etiket). Model etiketin doğru olduğunu varsayar; “4” kutusuna atılan 3 parmaklı fotoğraflar modele 3’ü 4 sanmayı öğretir.'],
        ['“Boş” sınıfı neden eklenir?', 'Kamerada el yokken modelin bir sayı “uydurmaması” için; “burada el yok” cevabını da öğretiriz.'],
        ['Model sizin elinizde doğru, yanınızdakinin elinde yanlış tahmin ediyorsa ne anlarsınız?', 'Veri yalnız bir eli temsil ediyor; farklı ellerden, açılardan ve uzaklıklardan örnek ekleyip yeniden eğitmek gerekir.'],
        ['Dengesiz veri modele nasıl yansır?', 'Model çok örneği olan sınıfa kayar, az örnekli sınıfı zayıf tanır: 100 tane “5”, 20 tane “4” fotoğrafıyla eğitilen model kararsız kaldığı ele “5” der.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g2s5', modul: 'M4', parca: '3/5', kisa: 'Teachable Machine: test ve dışa aktarım',
      baslik: 'Teachable Machine ile Sınıflandırma Modelinin Test Edilmesi ve Dışa Aktarımı',
      ozet: 'Eğitilen Parmak Sayacı’na sınav yapılır: Modelin hiç görmediği 20 el hareketi (başka el, açı, ışık) gösterilir, doğrular sayılır (ör. 17/20 = %85) ve yanlışlar sayılarak en çok karışan sayılar bulunur. Karışan sınıflara yeni örnek eklenip model yeniden eğitilir. Sonra model indirilir, Antigravity ile Problem Türleri dersinde yayımlanan ders sayfasına eklenir ve GitHub Pages’te telefon kamerasıyla denenir: Sayfa, gösterilen parmak sayısını büyük rakamla yazar. Ders, modelin sınıfta doğru ve yanlış kullanımıyla biter.',
      kazanimlar: [
        'Modeli eğitimde kullanılmayan örneklerle test eder; doğruluğu hesaplar ve en çok karışan sınıfları bulur.',
        'Test sonuçlarına göre veriyi iyileştirip modeli yeniden eğitir.',
        'Modeli dışa aktarır; bir YZ ajanıyla kendi web sayfasına ekleyip yayımlar ve çalıştırır.',
        'Görüntü sınıflandırma modelinin sınıftaki doğru ve yanlış kullanımlarını ayırt eder.'
      ],
      araclar: ['teachable', 'antigravity', 'github'],
      materyal: ['Teachable Machine’in ilk dersinde eğitilen Parmak Sayacı (Drive’a kayıtlı proje)', 'Test tablosu (20 deneme: “Gösterilen sayı / Model ne dedi?”)', 'Kursiyerin ml-sayfam klasörü ve GitHub deposu (Problem Türleri dersi)', 'B planı: Model Test Sayfası (Dosyalar)'],
      akis: [
        ['0–12', 'Modele sınav', 'Modelin hiç görmediği 20 el hareketi (her sayıdan 3–4; başka el, farklı açı ve ışık); tabloya “Gösterilen sayı / Model ne dedi?” yazılır → doğruluk = doğru ÷ 20. Yanlışlar sayılır: Hangi sayı hangisiyle karıştı?'],
        ['12–20', 'Eksiği tamamla, tekrar sına', 'En çok karışan sayıya farklı el, açı ve uzaklıkta yeni örnekler; sınıf sayılarını yaklaştır; yeniden eğit, aynı 20 hareketle tekrar sına.'],
        ['20–42', 'Modeli kendi sayfana ekle ve yayımla', 'Export Model → Tensorflow.js → Download my model → zip’i aç (model.json, metadata.json, weights.bin) → ml-sayfam/model klasörüne koy → Antigravity’de “Modelimi sayfaya ekle” (tahmin büyük rakamla) → GitHub’a index.html ve model klasörünü yükle → telefonda kameraya bir sayı göster. B planı: Upload (bağlantı) + Model Test Sayfası.'],
        ['42–50', 'Doğru kullanım ve sınıfta', 'Hangi model sınıfa girer? Parmakla sayma, nesne ve yaprak türü evet; öğrenci yüzü, başarısı ve davranışı hayır. Öğrenciyle: Modeli öğrenci kurar, yanılan model tartışılır.']
      ],
      adimlar: [
        'Drive’a kaydettiğiniz Teachable Machine projesini açın (☰ → <strong>Open project from Drive</strong>) ve modeli yeniden eğitin.',
        '<strong>Modele sınav yapın:</strong> Eğitimde kullanmadığınız 20 el hareketi gösterin (her sayıdan 3–4; başka el, farklı açı ve ışık). Test tablosuna her deneme için “gösterilen sayı” ve “model ne dedi?” yazın.',
        '<strong>Doğruluğu hesaplayın:</strong> doğru tahmin sayısı ÷ 20. Örnek: 17 doğru → 17 ÷ 20 = %85.',
        '<strong>Yanlışları sayın:</strong> Test tablosundaki yanlış tahminleri “Gösterilen → Model dedi” biçiminde yazın (ör. 4 → 5: 2). En çok karışan sayı çiftini bulun.',
        'Karışan sayılar için farklı el, açı ve uzaklıkta yeni örnekler ekleyin; sınıflardaki örnek sayılarını birbirine yaklaştırın; yeniden eğitip <strong>aynı 20 testi</strong> tekrarlayın. Doğruluk değişti mi?',
        '<strong>Export Model</strong> → <strong>Tensorflow.js</strong> sekmesi → <strong>Download</strong> → <strong>Download my model</strong>. İnen zip’i açın: <code>model.json</code>, <code>metadata.json</code>, <code>weights.bin</code>.',
        'Masaüstündeki <code>ml-sayfam</code> klasöründe <code>model</code> adlı bir klasör açın ve bu üç dosyayı içine koyun.',
        'Antigravity’de <code>ml-sayfam</code> klasörünü açın → “<strong>Modelimi sayfaya ekle</strong>” istemini yapıştırın → planı okuyup onaylayın. Ajan yalnız “Modelim” bölümünü değiştirmeli.',
        'GitHub’da <code>ml-sayfam</code> deposu → <strong>Add file → Upload files</strong> → yeni <code>index.html</code>’yi ve <strong>model klasörünü</strong> birlikte sürükleyin → <strong>Commit changes</strong>. 1–2 dakika bekleyin.',
        'Sayfanızı telefonda açın (<code>https://kullaniciadi.github.io/ml-sayfam/</code>) → <strong>Modeli yükle ve kamerayı aç</strong> → kamera izni verin → parmaklarınızla bir sayı gösterin. Sayfa tahmini büyük rakamla yazar; modeliniz artık sizin sayfanızda çalışıyor.',
        '<strong>B planı:</strong> Export Model → Tensorflow.js → <strong>Upload my model</strong> → bağlantıyı kopyalayın → <a href="araclar/tm-test.html" target="_blank" rel="noopener">Model Test Sayfası</a>’na yapıştırın → <strong>Modeli yükle ve kamerayı başlat</strong>.',
        'Tartışın: Bu model sınıfta neyle eğitilir, neyle eğitilmez? El hareketi, nesne ve yaprak fotoğrafı evet; öğrenci yüzü, başarısı ve davranışı hayır.'
      ],
      istemler: [
        { baslik: 'Test sonuçlarını yorumla', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine’de eğittiğim Parmak Sayacı modelinin 20 testlik sonuçları: 0 → 3/3, 1 → 3/3, 2 → 3/4, 3 → 3/3, 4 → 2/4, 5 → 3/3 doğru. Genel doğruluğu hesapla, en zayıf sınıfı belirt ve modeli iyileştirmek için veri toplama açısından 3 öneri ver.', not: 'Doğru cevap: 17/20 = %85; en zayıf sınıf 4 (%50).' },
        { baslik: 'Modelimi sayfaya ekle', arac: 'Antigravity – Agent Manager (Planning)', metin: 'GÖREV: index.html’deki "Modelim" bölümüne Teachable Machine görüntü modelimi ekle. Model, elde kaç parmak açık olduğunu tahmin ediyor.\n\nMODEL: Bu klasördeki model/ klasöründe (model.json, metadata.json, weights.bin). Sınıflar: [0, 1, 2, 3, 4, 5, Boş].\n\nİSTENEN:\n- TensorFlow.js ve @teachablemachine/image kütüphanelerini jsDelivr’den sürüm numarasıyla yükle.\n- "Modeli yükle ve kamerayı aç" düğmesi: Model ./model/ klasöründen yüklensin, web kamerası açılsın.\n- Her karede tahmin yap; en olası sınıfı büyük rakamla ("Gösterilen sayı: 3") ve yüzdesiyle, tüm sınıfları da yüzde çubuklarıyla göster. En olası sınıf "Boş" ise "Kameraya elinizi gösterin" yaz.\n- Model veya kamera açılmazsa Türkçe, anlaşılır bir uyarı göster.\n- Sayfanın geri kalanını değiştirme; telefonda düzgün görünsün.\n\nÖNCE: Planını göster ve onayımı bekle. Bittiğinde neyi değiştirdiğini maddeler hâlinde yaz.', not: 'Örnek sonuç: Dosyalar → ml-sayfam/index.html (Modelim bölümü). Kamera ve model yükleme yalnız https:// adresinde çalışır; denemeyi yayından sonra yapın.' },
        { baslik: 'Sınıfta tartışma soruları', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine ile elde kaç parmak açık olduğunu tahmin eden bir model eğittik. [Ortaokul] öğrencileriyle "Model neden yanıldı?" ve "Bu model nerede kullanılmamalı?" konularında 5 tartışma sorusu yaz. Sorulardan biri öğrenci yüzü ve kişisel veriyle model eğitilmemesi gerektiğini tartıştırsın. Kısa ve sade yaz.' }
      ],
      urun: 'İki turluk test tablosu (iyileştirme öncesi/sonrası doğruluk) ve kursiyerin GitHub Pages’teki ders sayfasında çalışan, gösterilen parmak sayısını yazan kendi modeli.',
      notlar: [
        '<strong>Basit anlatım:</strong> <em>Test</em> = modele sınav; sorular, eğitimde görmediği el hareketleridir. <em>Doğruluk</em> = doğru sayısı ÷ soru sayısı (17/20 = %85). <em>Yanlışları saymak</em> = gösterilen dört “4”ün 2’sine “5” dediyse tabloya “4 → 5: 2” yazılır. <em>İyileştirme</em> = öğrencinin eksik konusunu tekrar çalışması gibi, karışan sınıfa yeni örnek eklemek. <em>Dışa aktarım</em> = modeli Teachable Machine’den alıp başka bir sayfada ya da cihazda kullanmak; bir belgeyi bağlantıyla paylaşmak gibi.',
        'Program bu konuda <strong>tek bir örnek sınıflandırma modelinin eğitimi ve dışa aktarımını</strong> ister; bu yüzden iki ders aynı model üzerinde ilerler (ilk ders veri etiketleme ve eğitim, ikinci ders test-iyileştirme-dışa aktarım).',
        'Bu derste yalnız <strong>Tensorflow.js</strong> sekmesi kullanılır: Upload bağlantı verir, Download dosyaları indirir. Download ile model dosyaları sizde kalır ve kendi sayfanızla birlikte yayımlanır.',
        '<strong>Neden önce yayın, sonra deneme?</strong> Tarayıcılar kamerayı yalnız güvenli (<code>https://</code>) sayfalarda açar ve model dosyaları <code>file://</code> ile çift tıklanarak açılan sayfadan yüklenemez. Bu yüzden deneme GitHub Pages adresinde yapılır. Bilgisayardaki yerel deneme hata verirse bu normaldir.',
        'İndirilen model küçüktür (<code>weights.bin</code> genellikle birkaç MB); GitHub’ın web yüklemesi için uygundur. Klasör adı tam olarak <code>model</code> olmalı ve üç dosya doğrudan içinde durmalıdır. Model dosyaları eğitim fotoğraflarını içermez.',
        'Model Test Sayfası (B planı) yalnızca <strong>görüntü</strong> modelleriyle çalışır. Upload ile model Google sunucusunda barındırılır; bağlantıya sahip herkes kullanabilir.',
        'Eğitim ekranında görülen başarı, gerçek ortamdakinden yüksek olabilir; bu yüzden “hiç görmediği el hareketleriyle sınav” adımı önemlidir.',
        '<strong>Ders fikri:</strong> Sayfaya “2 + 3 = ?” gibi bir soru ekletin; öğrenci cevabı parmaklarıyla gösterir, tahmin doğruysa sayfa “Doğru!” yazar. Bunu Antigravity’ye ikinci bir istemle yaptırabilirsiniz.',
        '<strong>Doğru kullanım:</strong> Parmakla sayma, nesne, yaprak ya da atık türünü ayıran model sınıfa girer. Öğrencinin başarısını ya da davranışını tahmin eden, öğrenci yüzüyle eğitilen model girmez. Tereddütte kurumunuza danışın.'
      ],
      sorular: [
        ['20 testten 17’si doğruysa doğruluk kaçtır?', '%85 (17 ÷ 20).'],
        ['Test tablosunda “4 → 5: 2” ne demektir?', 'Model gösterilen 4’ü iki kez 5 sandı; iyileştirmeye “4” sınıfına yeni ve çeşitli örnekler ekleyerek başlanır.'],
        ['Modeli kendi sayfanıza eklemek için hangi yol seçilir?', 'Export Model → Tensorflow.js → Download. Üç dosya (model.json, metadata.json, weights.bin) sayfayla birlikte yayımlanır.'],
        ['Modeli eklediğiniz sayfayı neden bilgisayarda çift tıklayarak değil, GitHub Pages adresinde denersiniz?', 'Kamera yalnız https:// sayfalarda açılır ve model dosyaları file:// ile açılan sayfadan yüklenemez.'],
        ['Öğrenci yüzüyle model eğitilir mi?', 'Hayır. Yüz kişisel veridir; el hareketi ya da nesne kullanılır ve kameraya yüz girmez.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g2s6', modul: 'M4', parca: '4/5', kisa: 'Orange ile veri görselleştirme',
      baslik: 'Orange ile Veri Görselleştirme',
      ozet: 'Orange, kod yazmadan kutucukları (widget) borularla bağlayarak çalışır: Veri soldan sağa akar. Orange’ın hazır iris veri seti kullanılır: 150 çiçek, 3 tür, 4 ölçü. Önce tabloya bakılır, sonra iki grafikle verinin resmi çekilir: dağılım (değerler nerede toplanmış?) ve saçılım (iki ölçü birlikte artıyor mu?). Ders, “Birlikte artmak, neden olmak değildir” fikriyle biter.',
      kazanimlar: [
        'Orange’da widget’ları bağlayarak hazır bir veri setini yükler ve tabloda inceler.',
        'Feature Statistics ile veride boş ya da hatalı değer olup olmadığını kontrol eder.',
        'Dağılım ve saçılım grafikleriyle verideki örüntüleri görselleştirir ve yorumlar.',
        'Grafik bulgularında ilişki (korelasyon) ile neden-sonucu (nedensellik) ayırt eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['Orange kurulu bilgisayarlar', 'Orange’ın hazır iris veri seti (File widget’ında ilk sırada; indirme gerekmez)'],
      akis: [
        ['0–8', 'Orange’ı tanı', 'Kutucuklar ve borular: Veri soldan sağa akar. Hazır veri: iris – 150 çiçek, 3 tür (setosa, versicolor, virginica), 4 ölçü (çanak ve taç yaprağın boyu ve eni, cm).'],
        ['8–18', 'Veriye bak', 'File (iris) → Data Table → Feature Statistics: Sütunlar ne anlatıyor? Boş ya da hatalı değer var mı? (Yok; bu veri temiz.)'],
        ['18–40', 'İki grafik', 'Distributions: “Taç yaprak boyları nerede toplanmış?” (Split by: iris) · Scatter Plot: “Taç yaprak boyu arttıkça eni de artıyor mu?” (Color: iris)'],
        ['40–50', 'Grafik okuma ve yorum', 'Her grafik için bir bulgu cümlesi. Dondurma–güneş gözlüğü örneği: Birlikte artmak, neden olmak değildir.']
      ],
      adimlar: [
        'Orange’ı açın → <strong>New</strong>. Soldaki <strong>Data</strong> grubundan <strong>File</strong> widget’ını kanvasa sürükleyin ve çift tıklayın. Açılır listede <code>iris.tab</code> seçili olmalı; değilse listeden seçin ya da <strong>Browse documentation datasets</strong> düğmesiyle bulun.',
        'File’a <strong>Data Table</strong> bağlayın: 150 satır, 4 ölçü sütunu ve <code>iris</code> (tür) sütunu. Tür sütunu Orange’da zaten <strong>hedef</strong> (target) olarak işaretlidir.',
        'File’a <strong>Feature Statistics</strong> bağlayın. <strong>Missing</strong> (boş), <strong>Min</strong> (en küçük) ve <strong>Max</strong> (en büyük) sütunlarına bakın: Boş ya da olamayacak bir değer var mı?',
        '<strong>Grafik 1</strong> – File → <strong>Distributions</strong>: değişken <code>petal length</code>, <strong>Split by</strong> = <code>iris</code>. Soru: Hangi türün taç yaprakları ötekilerden belirgin biçimde kısa?',
        '<strong>Grafik 2</strong> – File → <strong>Scatter Plot</strong>: X = <code>petal length</code>, Y = <code>petal width</code>, <strong>Color</strong> = <code>iris</code>. Soru: Noktalar sağa doğru yukarı çıkıyor mu? Hangi iki tür birbirine yakın?',
        'Her grafik için bir bulgu cümlesi yazın; birini “Grafikte … görülüyor; bu bir ilişkidir, neden olduğunu göstermez.” kalıbıyla yazın.',
        'İş akışını kaydedin: <strong>File → Save As</strong> → <code>adiniz.ows</code> (karar ağacı dersinde devam edilecek).'
      ],
      istemler: [
        { baslik: 'Grafiği yorumla', arac: 'ChatGPT / Gemini', metin: 'Orange’da iris veri setiyle bir saçılım grafiği çizdim: X = taç yaprak boyu, Y = taç yaprak eni, renkler türü gösteriyor. Setosa noktaları sol altta ayrı bir grup; versicolor ve virginica sağ üstte birbirine yakın. Bu grafikten çıkarılabilecek 3 bulguyu ve çıkarılamayacak 2 yargıyı yaz; grafiği öğrencilere okuturken sorulacak 3 soru öner.' },
        { baslik: 'Korelasyon mu, nedensellik mi?', arac: 'ChatGPT / Gemini', metin: 'Yazın dondurma ve güneş gözlüğü satışlarının birlikte arttığını gösteren bir grafik var. Bu grafikten hangi sonucu çıkarabilirim, hangisini çıkaramam? İlişki (korelasyon) ile neden-sonuç (nedensellik) farkını öğretmenlere 2 günlük hayat örneğiyle, kısa ve sade açıkla.' },
        { baslik: 'Veri setini öğrencilerle kullan', arac: 'ChatGPT / Gemini', metin: '[Lise] öğrencileriyle Orange kullanarak 2 ders saatlik bir veri görselleştirme etkinliği planla. Kişisel veri içermeyen, açık bir veri seti öner (ör. hava durumu, enerji tüketimi, nüfus) ve öğrencilerin grafiklerle cevaplayacağı 5 araştırma sorusu yaz.' }
      ],
      urun: 'İris veri seti, tablo ve iki grafik içeren Orange iş akışı (.ows) + kendi iki bulgu cümleniz (biri “bu bir ilişkidir” kalıbıyla).',
      notlar: [
        '<strong>Basit örnekler:</strong> <em>Dağılım</em> – sınıftaki ayakkabı numaraları: Çoğu 38–40 arasında toplanır. <em>Saçılım grafiği</em> – her nokta bir çiçek: Taç yaprak uzadıkça genişliyor mu? <em>Korelasyon ≠ nedensellik</em> – yazın hem dondurma hem güneş gözlüğü satışı artar; biri diğerine neden olmaz, ikisinin ortak nedeni sıcak havadır.',
        '<strong>İris veri seti:</strong> İstatistik ve makine öğrenmesi derslerinde en çok kullanılan klasik veri setidir (R. A. Fisher, 1936; ölçümler Edgar Anderson’a aittir). Üç iris türünden 50’şer çiçeğin çanak yaprak (sepal) ve taç yaprak (petal) boyu ve eni santimetre olarak ölçülmüştür. Kişisel veri içermez, boş değer yoktur; bu yüzden temizlemeye gerek kalmadan grafiklere geçilir.',
        '<strong>Beklenen bulgular:</strong> Setosa’nın taç yaprakları çok kısadır (1–1,9 cm) ve grafikte ayrı durur; versicolor ile virginica birbirine yakındır, bir kısmı üst üste biner. Taç yaprak boyu arttıkça eni de artar (güçlü ilişki).',
        'Orange arayüzü İngilizcedir. Widget adlarını tahtaya Türkçe karşılıklarıyla yazın: File (Dosya), Data Table (Veri tablosu), Feature Statistics (Özellik istatistikleri), Distributions (Dağılım), Scatter Plot (Saçılım grafiği).',
        'Hızlı kursiyerler için ek görev: File’daki listeden <code>titanic.tab</code> ya da <code>zoo.tab</code> veri setini açıp aynı iki grafiği çizmek.',
        'Orange açılmazsa B planı: Eğitmen ekranından adımları yansıtın; kursiyerler grafikleri birlikte yorumlar ve bulgu cümlelerini yazar.'
      ],
      sorular: [
        ['Feature Statistics’te neye bakarız?', 'Her sütunun özetine: Boş (Missing) değer var mı, en küçük ve en büyük değerler mantıklı mı?'],
        ['İris saçılım grafiğinde hangi tür ötekilerden ayrı durur?', 'Setosa; taç yaprakları çok küçük olduğu için sol altta ayrı bir grup oluşturur.'],
        ['Yazın dondurma ve güneş gözlüğü satışları birlikte artıyor. Biri diğerine mi neden oluyor?', 'Hayır; bu bir ilişkidir (korelasyon). İkisinin ortak nedeni sıcak havadır.']
      ]
    },

    /* ---------------- 7. DERS ---------------- */
    {
      id: 'g2s7', modul: 'M4', parca: '5/5', kisa: 'Orange ile karar ağacı',
      baslik: 'Orange ile Karar Ağacı Uygulaması',
      ozet: 'Karar ağacı “Aklımdaki hayvanı bul” oyunu gibi çalışır: En çok eleyen soruyu önce sorar, cevaba göre dallanır. Önce kâğıt üzerinde 14 günlük “piknik” tablosuyla elle ağaç kurulur, sonra Orange’da aynı veriyle ve iris çiçekleriyle ağaç eğitilir. Predictions ile gerçek tür ve tahmin yan yana okunur: Kaç doğru değil, hangileri yanlış? Ders, modelin öğrencileri etiketlemesinin neden doğru olmadığı tartışmasıyla biter.',
      kazanimlar: [
        'Karar ağacının “en çok eleyen soruyu önce sorma” mantığını açıklar.',
        'Orange’da Tree widget’ı ile model eğitir ve Tree Viewer ile ağacı yorumlar.',
        'Predictions ile tahminleri gerçek değerlerle karşılaştırır; hangi sınıfların karıştığını bulur.',
        'Sınıflandırma modellerinin okulda doğru ve yanlış kullanımlarını ayırt eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['piknik.csv (Dosyalar) ve önceki dersin .ows dosyası (iris)', 'Piknik veri tablosunun çıktısı (kâğıt)'],
      akis: [
        ['0–10', 'Fişsiz karar ağacı', '“Aklımdaki hayvanı bul” oyunu gibi: Piknik tablosu (14 gün). “Tek soru sorabilsek hangisini sorardık?” Herkes kâğıda kendi ağacını çizer.'],
        ['10–20', 'Orange’da piknik ağacı', 'File (piknik.csv) → Tree → Tree Viewer. Orange’ın ağacı kâğıttakiyle aynı mı? Hangi sütun hiç kullanılmadı?'],
        ['20–35', 'İris ağacı', 'File (iris) → Tree → Tree Viewer. Kök soru: taç yaprak boyu 1,9 cm’den kısa mı? Çanak yaprak ölçüleri neden üstte yok?'],
        ['35–45', 'Tahmin', 'Tree → Predictions; File → Predictions. Gerçek tür ile tahmin yan yana: 150 çiçekten 147’si doğru; yanlışlar versicolor ile virginica arasında.'],
        ['45–50', 'Etik', 'Model öğrencileri etiketlerse ne olur? Çiçek türünü ayırmak doğru kullanım; öğrenci başarısını tahmin etmek değil. Karar her zaman öğretmendedir.']
      ],
      adimlar: [
        '<strong>Piknik:</strong> yeni kanvas → File → <code>piknik.csv</code> → <code>piknik</code> sütununun Role’ü <strong>target</strong> → Apply.',
        'File → <strong>Tree</strong> (Model grubu). Veri çok küçük olduğu için Tree ayarlarında: <strong>Induce binary tree</strong> işaretini kaldırın; <strong>Min. number of instances in leaves</strong> = 1; <strong>Do not split subsets smaller than</strong> = 2 → Apply.',
        'Tree → <strong>Tree Viewer</strong>. En üstteki soru (kök) hangi değişken? Kâğıttaki ağacınızla aynı mı?',
        '<strong>İris:</strong> Önceki dersin .ows dosyasını açın → File (iris) → <strong>Tree</strong> (ayarlara dokunmayın) → <strong>Tree Viewer</strong>.',
        'Tree Viewer’da en üstteki soru (kök) hangi ölçü? İkinci soru hangisi? Çanak yaprak (sepal) ölçüleri ağacın neresinde?',
        '<strong>Predictions:</strong> Tree → <strong>Predictions</strong>; File’ı da Predictions’a bağlayın. Tabloda gerçek tür (<code>iris</code>) ile tahmin yan yana görünür; alttaki <strong>CA</strong> değeri doğru tahmin oranıdır.',
        'Yanlış tahminleri bulun: Sütun başlığına tıklayarak sıralayın. Hangi türler karışmış? Setosa hiç karıştı mı?',
        'Tartışın: Aynı yöntemle öğrencilerin başarısını tahmin eden bir model kurulsa ne olur?'
      ],
      istemler: [
        { baslik: 'Karar ağacını sade dille açıkla', arac: 'ChatGPT / Gemini', metin: 'Orange’da iris veri setiyle bir karar ağacı eğittim. Tree Viewer’da kök soru "petal length ≤ 1.9" (evet → setosa), ikinci soru "petal width ≤ 1.7" (evet → çoğu versicolor, hayır → çoğu virginica). Bu ağacın nasıl karar verdiğini öğretmenlere 5 sade cümleyle açıkla; çanak yaprak ölçülerinin neden üstte olmadığını da yorumla.' },
        { baslik: 'Yanlışları yorumla', arac: 'ChatGPT / Gemini', metin: 'Karar ağacım 150 iris çiçeğinden 147’sini doğru tahmin etti. Yanlışların hepsi versicolor ile virginica arasında; setosa hiç karışmadı. Bunun nedenini sade dille açıkla ve modeli iyileştirmek için veri açısından 2 öneri ver.' },
        { baslik: 'Etik tartışma', arac: 'ChatGPT / Gemini', metin: 'Okulda öğrencilerin çalışma alışkanlıklarından "Destek Gerekli" tahmini yapan bir model kullanılması önerildi. KVKK, MEB YZ etik ilkeleri (insan merkezlilik, şeffaflık, hesap verebilirlik, ayrımcılık yasağı) ve etiketlemenin öğrenci üzerindeki etkisi açısından 3 risk ve her biri için bir önlem yaz. Nihai kararın kimde olması gerektiğini belirt.' }
      ],
      urun: 'Piknik ve iris için karar ağaçları ile Predictions tablosu içeren Orange iş akışı (.ows) + yanlış tahminler üzerine kısa not.',
      notlar: [
        '<strong>Basit örnekler:</strong> <em>Karar ağacı</em> – “Aklımdaki hayvanı bul” oyunu: “Uçar mı?” gibi en çok eleyen soru önce sorulur. <em>Kök, dal, yaprak</em> – ilk soru, cevaplar, son karar.',
        '<strong>Piknik ağacının beklenen yapısı:</strong> Kök = hava. Bulutlu → evet. Güneşli → nem (yüksek → hayır, normal → evet). Yağmurlu → rüzgâr (var → hayır, yok → evet). Sıcaklık sütunu ağaçta yer almaz – “her özellik işe yaramaz” mesajı.',
        'Piknik verisinde Tree ayarları değişir (Induce binary tree kapalı, Min. number of instances in leaves = 1, Do not split subsets smaller than = 2); çünkü varsayılan ayarlar 14 satırlık küçük veride bölme yapmaz. İris için varsayılan ayarlar kullanılır.',
        '<strong>İris ağacı (eğitmen için referans; Orange 3.41, Tree varsayılan ayarları):</strong> Kök <code>petal length ≤ 1.9</code> → 50 setosa. Ardından <code>petal width ≤ 1.7</code>: 54 çiçeğin 49’u versicolor; öteki 46 çiçeğin 45’i virginica. Ağaç birkaç küçük dal daha açar. Predictions’ta 150 çiçekten 147’si doğru (CA ≈ 0,98); 3 yanlışın hepsi versicolor ile virginica arasındadır.',
        'Bu başarı, modelin eğitimde gördüğü çiçeklerle ölçüldü; yeni çiçeklerde biraz düşük olabilir. Teachable Machine dersindeki “hiç görmediği el hareketleriyle sınav” fikrinin aynısıdır.',
        '<strong>Etik:</strong> Çiçek türünü ayırmak doğru kullanımdır; öğrencinin başarısını ya da davranışını tahmin edip etiketlemek değildir. Etiketlenen öğrenci kendini o etikete göre görebilir; yanlış tahminin bedelini gerçek bir öğrenci öder. Karar her zaman öğretmendedir.'
      ],
      sorular: [
        ['Piknik ağacında kök düğüm hangi değişkendir ve neden?', 'Hava; günleri en iyi ayıran, “Aklımdaki hayvanı bul” oyunundaki en akıllı ilk sorudur.'],
        ['İris ağacının kök sorusu nedir?', 'Taç yaprak boyu 1,9 cm’den kısa mı? Evet ise çiçek setosadır.'],
        ['İris modelinde hangi türler karıştı, neden?', 'Versicolor ile virginica; ölçüleri birbirine çok yakındır. Setosa ayrı durduğu için hiç karışmadı.']
      ]
    },

    /* ---------------- 8. DERS ---------------- */
    {
      id: 'g2s8', modul: 'M5', parca: '1/2', kisa: 'Yapay sinir ağlarının temel yapısı',
      baslik: 'Yapay Sinir Ağlarının Temel Yapısı',
      ozet: 'Yapay zekâ, makine öğrenmesi ve derin öğrenme arasındaki ilişkiyle başlanır. Bilgisayarın kediyi köpekten nasıl ayırdığı, bir çocuğun etiketli örneklerden öğrenmesine benzetilerek anlatılır. Model eğitiminin üç aşaması (veri toplama, yapay sinir ağı, katmanların öğrendikleri) hareketli görsellerle izlenir. Herkes temsilî bir simülasyonda modeli tur tur eğitir ve hata değerinin azalmasını gözlemler. Ders, 12 temel kavram ve eğitim–doğrulama–test ayrımıyla tamamlanır.',
      kazanimlar: [
        'Yapay zekâ, makine öğrenmesi ve derin öğrenme arasındaki ilişkiyi bir örnekle açıklar.',
        'Bir görüntü sınıflandırma modelinin eğitim aşamalarını (veri toplama, ağ kurma, katmanlarda özellik öğrenme) sıralar.',
        'Modelin tahmin et, karşılaştır, hatayı hesapla, ağırlıkları güncelle döngüsüyle öğrendiğini simülasyonda gözlemler.',
        'Temel kavramları (veri seti, etiket, epoch, kayıp, doğruluk, çıkarım vb.) eğitim döngüsündeki yerleriyle açıklar.',
        'Eğitim, doğrulama ve test verisinin görevini ayırt eder.'
      ],
      araclar: [],
      materyal: ['Hata yaparak öğrenme simülasyonu (Dosyalar; tarayıcıda açılır, kurulum ve hesap gerekmez)'],
      akis: [
        ['0–5', 'Üç kavram', 'Tahmin: Telefonun fotoğraflardaki yüzleri tanıması hangisine örnektir? Yapay zekâ ⊃ makine öğrenmesi ⊃ derin öğrenme.'],
        ['5–10', 'Kedi mi, köpek mi?', 'Tahmin: Bilgisayar kediyi köpekten nasıl ayırır? Çocuk benzetmesi: etiketli örnekler → özellikler → yeni örnekte tahmin.'],
        ['10–20', 'Model nasıl eğitilir?', 'Üç aşama: veri toplama (veri seti, etiket, sınıf) → yapay sinir ağı (girdi, gizli ve çıktı katmanları) → katmanlar ne öğreniyor (kenar → parça → karar).'],
        ['20–33', 'Hata yaparak öğrenme', 'Tahmin et → karşılaştır → hatayı hesapla → ağırlıkları güncelle. Herkes simülasyonda modeli tur tur eğitir; hata değerinin (loss) düşüşünü izler.'],
        ['33–40', 'Temel kavramlar', '12 kavram tek bir eğitim döngüsü üzerinde: veri seti, etiket, nöron, katman, ağırlık, eğitim, epoch, kayıp, doğruluk, öğrenme hızı, tahmin, çıkarım.'],
        ['40–47', 'Eğitim ve test', '2.000 fotoğraf: %80 eğitim (1.600), %10 doğrulama (200), %10 test (200). Başarı, modelin hiç görmediği fotoğraflarla ölçülür.'],
        ['47–50', 'Toparlama', 'Dört cümlelik özet. Sonraki ders: Bir sinir ağını Colab’da kendimiz eğitiyoruz.']
      ],
      adimlar: [
        '<a href="dosyalar/sinir-agi-egitimi/index.html" target="_blank" rel="noopener">Hata yaparak öğrenme simülasyonu</a> sayfasını açın. Gerçek etiket: <strong>KEDİ</strong>.',
        '<strong>Epoch 0</strong>’da modelin tahminine ve <strong>Loss</strong> değerine bakın: Tahmin doğru mu?',
        '<strong>Modeli eğit (+1 Epoch)</strong> düğmesine 5 kez basın. Her turda dört adımın sırayla yandığını izleyin.',
        'Tahmin hangi turda KEDİ’ye döndü? Loss her turda aynı miktarda mı azalıyor?',
        'Gerçek etiketi <strong>KÖPEK</strong> yapın, modeli yeniden eğitin ve grafiği karşılaştırın.',
        'Gözleminizi tek cümleyle Fikir Panosu’na yazın.'
      ],
      istemler: [
        { a: 4, baslik: 'Kavramları branşına uyarla', arac: 'ChatGPT / Gemini', metin: 'Yapay zekâ, makine öğrenmesi ve derin öğrenme arasındaki farkı [branşınız] dersinden birer örnekle, lise öğrencisinin anlayacağı üç kısa cümleyle açıkla. Derin öğrenme örneğinde veri setinin, etiketin ve modelin tahmininin ne olduğunu da yaz.' }
      ],
      urun: 'Simülasyon gözlemi: Tahminin hangi turda doğruya döndüğü ve hata değerinin nasıl azaldığı (Fikir Panosu).',
      notlar: [
        '<strong>Temel seviye:</strong> Terimleri ezberletmeyin; her birini eğitim döngüsündeki yeriyle tek cümlede açıklayın. Geri yayılım, gradyan, aktivasyon fonksiyonu gibi ayrıntılara girmeyin; “hatasına bakıp ağırlıkları biraz düzeltir” yeterlidir.',
        '<strong>Çocuk benzetmesi</strong> yalnızca başlangıç içindir: Yapay sinir ağı beyinden esinlenmiştir, beynin kopyası değildir. Ağ “anlamaz”; fotoğraftaki örüntüleri sayılarla yakalar.',
        '<strong>Simülasyon temsilîdir:</strong> Tek bir fotoğraf ve önceden belirlenmiş bir kural kullanır; gerçek model eğitimi değildir. Gerçek eğitimde binlerce fotoğraf birlikte kullanılır ve sonuç her çalıştırmada biraz değişir.',
        'Simülasyonda hata değeri önce hızlı, sonra yavaş azalır: Düzeltme hatanın büyüklüğüyle orantılıdır; hata küçüldükçe adım da küçülür. Öğrenme hızı (learning rate) bu adımın büyüklüğünü belirler. Tahmin 1. turda KEDİ’ye döner (%51).',
        '“Katmanlar ne öğreniyor?” görseli evrişimli sinir ağlarının (CNN) sadeleştirilmiş gösterimidir: İlk katmanlar kenar ve çizgileri, ileri katmanlar kulak, göz gibi karmaşık özellikleri yakalar. Gerçek katmanlar ileride CNN Explainer ile incelenecek.',
        '<strong>Veri seti uyarısı:</strong> Fotoğraflar tek tip olursa (ör. bütün köpekler parkta, bütün kediler evde çekilmişse) model hayvanı değil arka planı öğrenebilir. Etiketi yanlış fotoğraf da modele yanlış bilgi öğretir.',
        'Simülasyon tarayıcıda çalışır; hesap ve kurulum gerekmez, telefonda da açılır. Açılmazsa slayttaki simülasyonu eğitmen ekranından birlikte izleyin.'
      ],
      sorular: [
        ['Telefonun fotoğraflardaki yüzleri tanıması neden aynı anda yapay zekâ, makine öğrenmesi ve derin öğrenme örneğidir?', 'Derin öğrenme makine öğrenmesinin, makine öğrenmesi de yapay zekânın alt alanıdır; yüz tanıma çok katmanlı ağlarla verilerden öğrenir.'],
        ['Model bir kedi fotoğrafına “köpek %75” diyor. Eğitimde bundan sonra ne olur?', 'Tahmin gerçek etiketle karşılaştırılır, hata (loss) hesaplanır, ağırlıklar biraz güncellenir; sonraki turda kedi olasılığı artar.'],
        ['Bir model eğitimde %99, testte %80 başarı gösteriyorsa ne olmuştur?', 'Model eğitim fotoğraflarını ezberlemiş; hiç görmediği fotoğraflarda zayıf kalıyor.'],
        ['Başarıyı neden eğitimde kullanılmayan test fotoğraflarıyla ölçeriz?', 'Görülen sorularla yapılan sınav gerçek öğrenmeyi göstermez; hiç görülmemiş fotoğraflar bağımsız bir ölçüm sağlar.']
      ]
    }
  ]
});
