/* 2. GÜN – Ses/müzik, iş akışı-portfolyo, makine öğrenmesi, Teachable Machine, Orange, yapay sinir ağları */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 2, renk: 'g2', kisa: 'Üretken YZ, Makine Öğrenmesi, YSA',
  baslik: 'Metinden Sese, İçerik İş Akışı ve Portfolyo · Makine Öğrenmesi, Veri Analitiği ve Uygulamaları · Yapay Sinir Ağları',
  ozet: 'Sabah üretken YZ modülü ses, müzik ve portfolyo ile tamamlanır. Ardından makine öğrenmesinin mantığı fişsiz etkinliklerle kurulur; kursiyerler Teachable Machine ile kendi sınıflandırma modelini eğitip dışa aktarır, Orange ile veri ön işleme, görselleştirme ve karar ağacı uygular. Gün, yapay sinir ağlarının yapısıyla biter.',
  urunler: ['Seslendirme (MP3), sesli özet ve eğitim şarkısı', 'Kişisel dijital portfolyo (Fikir Panosu/Google Sites)', 'Veri temizleme günlüğü (ön işleme kararları)', 'ML Problem Kanvası', 'Eğitilmiş ve dışa aktarılmış Teachable Machine modeli', 'Orange iş akışı (.ows): veri görselleştirme + karar ağacı', 'TensorFlow Playground deney notları'],
  hazirlik: ['Orange tüm bilgisayarlarda kurulu ve açılıyor', 'Veri setleri (ogrenci_calisma_aliskanliklari.csv, piknik.csv) ortak klasörde', 'Atık nesneleri setleri (kâğıt, plastik şişe, metal kutu; herkesin ulaşabileceği kadar)', 'Web kameraları ve mikrofonlar test edildi', 'Yazdırılmış ML senaryo kartları (Dosyalar → Kartlar)'],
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
      materyal: ['Kulaklıklar', 'Önceki günün video senaryosu', 'Kendi temanızla ilgili 2–3 güvenilir kaynak (PDF/web)'],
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
      id: 'g2s3', modul: 'M4', parca: '1/5', kisa: 'Problem türleri ve temel veri ön işleme',
      baslik: 'Problem Türleri ve Temel Veri Ön İşleme',
      ozet: 'Makine öğrenmesi günlük hayattan basit örneklerle anlatılır: Çocuğa elmayı kural ezberleterek değil, örnek göstererek öğretiriz; makine de öyle öğrenir. Öğrenme ve problem türleri tanıdık örneklerle (spam kutusu, “yarın kaç derece?”, çamaşırı renklerine göre ayırma) eşleştirilir. Ardından önce 5 satırlık mini tabloda, sonra kurgusal bir veri setinde eksik hücre, mantıksız değer (25 saat uyku) ve dengesiz sınıf bulunur; “veriyi temizleme” kararları yazılır.',
      kazanimlar: [
        'Makine öğrenmesinin örneklerden öğrenme mantığını kural tabanlı programlamayla karşılaştırır.',
        'Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi; sınıflandırma, regresyon ve kümeleme problem türlerini örneklerle ayırt eder.',
        'Makine öğrenmesinin temel işlem basamaklarını (problem tanımı → veri toplama → veri ön işleme → eğitim → değerlendirme → kullanım) sıralar.',
        'Bir veri setinde eksik veri, hatalı/aykırı değer ve sınıf dengesizliğini tespit eder; temel ön işleme kararlarını gerekçesiyle yazar.'
      ],
      araclar: ['sheets', 'chatgpt'],
      materyal: ['12 ML senaryo kartı (Dosyalar → Kartlar)', 'ogrenci_calisma_aliskanliklari.csv – sentetik veri seti (Dosyalar)', 'Elma/armut resimleri (yeşil elma ve kırmızımsı armut dahil)'],
      akis: [
        ['0–8', 'Fişsiz: Kural mı, örnek mi?', 'Herkes elmayı armuttan ayıran kuralları kendi yazar; yeşil elma ve kırmızımsı armut kuralları bozar. Çocuğa elmayı kural ezberleterek değil, örnek göstererek öğrettik; makine de öyle öğrenir.'],
        ['8–18', 'Basit örneklerle türler ve basamaklar', 'Özellik = ipucu, etiket = doğru cevap, model = öğrenilmiş kural (karpuz örneği). Denetimli: cevap anahtarıyla çalışmak · Denetimsiz: çamaşırı renklerine göre ayırmak · Pekiştirmeli: bisikleti düşe kalka öğrenmek. Sınıflandırma “Hangisi?”, regresyon “Kaç?”, kümeleme “Kimler benzer?”. Basamaklar bir yemek tarifi gibi.'],
        ['18–28', 'Kart eşleştirme', '12 günlük hayat senaryosu dört sütuna yerleştirilir: Hangisi? (sınıflandırma) · Kaç? (regresyon) · Kimler benzer? (kümeleme) · Deneyerek öğrenme (pekiştirmeli). Tartışmalı kartlar konuşulur.'],
        ['28–46', 'Veriyi temizleme', 'Önce 5 satırlık mini tabloda 3 sorun bulunur; sonra kurgusal veri seti E-Tablolar’da: boş hücreler, mantıksız değerler (25 saat uyku), sınıf sayıları, eğitim/test ayrımı. Kararlar “veri temizleme günlüğü”ne tek cümleyle yazılır.'],
        ['46–50', 'Toparlama', '“Çöp girerse çöp çıkar”: Bozuk malzemeyle iyi yemek olmaz. Bu kararlar Orange dersinde uygulanacak.']
      ],
      adimlar: [
        'Bir bilgisayara elmayı armuttan ayırmayı öğretecek kuralları yazın (ör. “Kırmızıysa elmadır.”). Sonra gösterilen resimlerle sınayın: Hangi resim kuralınızı bozdu?',
        '<a href="araclar/kartlar.html#ml" target="_blank" rel="noopener">ML senaryo kartlarını</a> dört sütuna yerleştirin. Her kartta sorun: Cevap bir <strong>ad</strong> mı (Hangisi? → sınıflandırma), bir <strong>sayı</strong> mı (Kaç? → regresyon), <strong>benzerleri gruplamak</strong> mı (kümeleme), yoksa <strong>deneyerek öğrenmek</strong> mi (pekiştirmeli)? Cevaplar baştan belli mi (denetimli), değil mi (denetimsiz)?',
        'Ekrandaki 5 satırlık <strong>mini tabloda</strong> 3 sorunu bulun: boş hücre, mantıksız değer, farklı yazım.',
        'Veri setini indirin: <a href="dosyalar/ogrenci_calisma_aliskanliklari.csv" download>ogrenci_calisma_aliskanliklari.csv</a> → <a href="https://sheets.new" target="_blank" rel="noopener">sheets.new</a> → <strong>Dosya → İçe aktar → Yükle</strong> → CSV dosyasını seçin.',
        'Sütunlara bakın: Hangisi <strong>ipucu</strong> (özellik), hangisi <strong>doğru cevap</strong> (etiket: <code>sonuc</code>), hangisi yalnızca <strong>sıra numarası</strong> (<code>kayit_no</code>)?',
        '<strong>Boş hücreleri bulun:</strong> <strong>Veri → Filtre oluştur</strong>. <code>uyku_saati</code>, <code>odev_orani</code> ve <code>ekran_suresi</code> sütunlarında <strong>Koşula göre filtrele → Boş</strong> seçin. Her sütunda kaç boş var?',
        '<strong>Mantıksız değerleri bulun:</strong> <code>uyku_saati</code> sütununu büyükten küçüğe, sonra küçükten büyüğe sıralayın. Bir gün 24 saattir: Hangi değerler olamaz?',
        '<strong>Sınıfları sayın:</strong> Boş bir hücreye <code>=EĞERSAY(H:H;"Başarılı")</code>, yanına <code>=EĞERSAY(H:H;"Destek Gerekli")</code> yazın. Sayılar birbirine yakın mı? (İngilizce arayüzde <code>COUNTIF</code> ve virgül kullanılır.)',
        'Kararlarınızı <strong>veri temizleme günlüğü</strong>ne tek cümleyle yazın. Örnek: “Uyku saati 25 olan satırı çıkardım, çünkü bir gün 24 saattir.” · “Boş ödev oranlarını ortalamayla doldurdum.”',
        'Son soru: Sınavda derste çözülen soruların aynısı sorulursa ezberleyen de tam puan alır. Model için de öyle: Verinin yaklaşık <strong>%80’iyle eğitip</strong> kalan <strong>%20’siyle test ederiz</strong>. Neden?'
      ],
      istemler: [
        { baslik: 'Öğrenme türlerini benzetmeyle anlat', arac: 'ChatGPT / Gemini', metin: 'Makine öğrenmesindeki denetimli, denetimsiz ve pekiştirmeli öğrenmeyi bir "okul bahçesi" benzetmesiyle 10 yaşındaki bir çocuğa anlat. Her biri için bir günlük hayat örneği ver ve sonunda 3 soruluk bir mini test ekle (cevap anahtarıyla).' },
        { baslik: 'Kart cevaplarımı kontrol et', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki 12 senaryoyu sınıflandırma, regresyon, kümeleme veya pekiştirmeli öğrenme olarak etiketledim. Etiketlerimi kontrol et; yanlış olanları gerekçesiyle düzelt, tartışmalı olanları belirt.\n[SENARYOLAR VE ETİKETLERİM]' },
        { baslik: 'Veri ön işleme kararları', arac: 'ChatGPT / Gemini', metin: 'Bir veri setinde şu sorunları buldum: [uyku_saati sütununda 8 boş hücre ve 0, 25, 30 değerleri; odev_orani sütununda 10 boş hücre; ekran_suresi sütununda 6 boş hücre; hedef sütunda 149 "Başarılı" ve 91 "Destek Gerekli"]. Her sorun için olası ön işleme seçeneklerini (satırı çıkarma, ortalama/medyan/en sık değerle doldurma, düzeltme, sınıf dengeleme) avantaj ve dezavantajlarıyla tablo hâlinde ver ve hangi kararın neden daha uygun olabileceğini açıkla. Kişisel veri kullanma.' },
        { baslik: 'Temada ML problemi', arac: 'ChatGPT / Gemini', metin: 'Temamız "[Sıfır Atık]". Bu temada makine öğrenmesiyle çözülebilecek, okulda uygulanabilir 3 problem öner. Tablo: Problem | Problem türü (sınıflandırma/regresyon/kümeleme) | Girdi verisi | Çıktı/etiket | Veriyi nasıl toplarız | Hangi ön işleme gerekebilir | Olası etik risk. Kişisel veri gerektirmeyen fikirleri önceliklendir.' },
        { baslik: 'Günlük hayattan 10 örnek', arac: 'ChatGPT / Gemini', metin: 'Makine öğrenmesini hiç bilmeyen öğretmenlere anlatacağım. Sınıflandırma ("Hangisi?"), regresyon ("Kaç?") ve kümeleme ("Kimler benzer?") için okul ve ev hayatından toplam 10 kısa örnek yaz. Her örnekte ipucunu (girdi) ve cevabı (çıktı) tek cümleyle belirt. Teknik terim kullanma.' }
      ],
      urun: 'Eşleştirilmiş senaryo kartları ve kişisel “veri temizleme günlüğü” (eksik/hatalı veri, sınıf dengesi ve eğitim/test ayrımı kararları gerekçeleriyle).',
      notlar: [
        '<strong>Basit örnek bankası (anlatımda kullanın):</strong> <em>Örnekten öğrenme</em> – çocuğa elma kuralı ezberletilmez, birçok elma gösterilir. <em>Özellik / etiket / model</em> – ipucu / doğru cevap / öğrenilmiş kural: karpuzun ağırlığı, rengi, vurunca çıkan ses → “olgun mu?” <em>Denetimli</em> – cevap anahtarıyla test çözen öğrenci. <em>Denetimsiz</em> – çamaşırı renklerine göre ayırmak; grupların adı yoktur. <em>Pekiştirmeli</em> – bisiklet sürmeyi düşe kalka öğrenmek. <em>Sınıflandırma</em> = “Hangisi?” (spam mı?), <em>regresyon</em> = “Kaç?” (yarın kaç derece?), <em>kümeleme</em> = “Kimler benzer?” <em>Veri ön işleme</em> – yemekten önce sebze ayıklamak: çürüğü atarız (hatalı değer), eksiği tamamlarız (eksik veri). <em>Eğitim/test</em> – derste çözülen sorular / sınavdaki yeni sorular.',
        '<strong>Senaryo kartları cevap anahtarı:</strong> 1) Spam e-posta → sınıflandırma (denetimli) · 2) Ev fiyatı tahmini → regresyon · 3) Müşterileri alışkanlıklarına göre gruplama → kümeleme (denetimsiz) · 4) Yaprak fotoğrafından hastalık tespiti → sınıflandırma · 5) Yarınki sıcaklık → regresyon · 6) Robotun deneme-yanılmayla yürümeyi öğrenmesi → pekiştirmeli · 7) Kitapları etiketsiz konu gruplarına ayırma → kümeleme · 8) El yazısı rakam tanıma → sınıflandırma · 9) Okulun aylık elektrik tüketimi tahmini → regresyon · 10) Satranç/oyun oynayan YZ → pekiştirmeli · 11) Sensör verisinde olağandışı durum bulma → denetimsiz (anomali tespiti) · 12) Şarkının türünü belirleme → sınıflandırma.',
        '<strong>Veri setindeki “sorunlar” (bilerek konuldu):</strong> <code>uyku_saati</code> 8 boş hücre ve 3 hatalı değer (0, 25, 30); <code>odev_orani</code> 10 boş; <code>ekran_suresi</code> 6 boş. Ham sınıf dağılımı: 149 Başarılı, 91 Destek Gerekli (yaklaşık %62–%38; hafif dengesiz). Veri <strong>sentetiktir</strong>, gerçek öğrenci verisi değildir.',
        '<strong>Temel veri ön işleme kavramları:</strong> eksik veri (satırı çıkarma / doldurma), hatalı ve aykırı değer (düzeltme / çıkarma), tutarsız yazım (“evet/Evet”), kategorik veriyi sayıya çevirme, ölçekleme (farklı birimdeki sayıları aynı aralığa getirme), sınıf dengesizliği, eğitim/test ayrımı. Her karar yazılmalıdır; çünkü modelin sonucu bu kararlara bağlıdır.',
        'Sık yanılgı: “Sınıflandırma ile kümeleme aynı şey.” Fark: sınıflandırmada sınıflar (etiketler) önceden bellidir; kümelemede veri kendi benzerliğine göre gruplanır.',
        'Türkçe dil ayarlı E-Tablolar’da işlev adları Türkçedir (<code>EĞERSAY</code>) ve bağımsız değişken ayırıcısı noktalı virgüldür; İngilizce ayarda <code>COUNTIF</code> ve virgül kullanılır.',
        'Kartlar için süre kısıtlıysa herkes ilk 6 kartı yapsın; tamamı tahtada birlikte tamamlanır.'
      ],
      sorular: [
        ['Sınıflandırma ile regresyonun farkı nedir?', 'Sınıflandırma “Hangisi?” sorusunu (spam mı, değil mi?), regresyon “Kaç?” sorusunu (yarın kaç derece?) cevaplar.'],
        ['Cevap anahtarıyla, yani etiketli örneklerle öğrenme hangi türdür?', 'Denetimli öğrenme.'],
        ['Uyku saati sütununda 25 değerini gördünüz. Ne yaparsınız?', 'Bir gün 24 saattir; değer hatalıdır. Düzeltilir ya da satır çıkarılır; karar günlüğe yazılır.'],
        ['Model neden eğitimde görmediği verilerle test edilir?', 'Sınavda yeni soru sormak gibi: Ezberlemiş mi, gerçekten öğrenmiş mi anlamak için.']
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
        ['42–50', 'Hata analizi', 'Model en çok neyi karıştırdı, neden? 100 kedi, 3 köpek resmi gören çocuk örneği: az örnek = zayıf tanıma = veri önyargısı.']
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
        { baslik: 'Parametreleri benzetmeyle anlat', arac: 'ChatGPT / Gemini', metin: 'Epoch, batch size (yığın boyutu) ve learning rate (öğrenme oranı) kavramlarını öğretmenlere bir "yemek tarifi öğrenme" benzetmesiyle açıkla. Her biri artırılır veya azaltılırsa ne olur? Tablo olarak göster.' },
        { baslik: 'Öğrenci etkinliğine dönüştür', arac: 'ChatGPT / Gemini', metin: '[Ortaokul] öğrencileriyle Teachable Machine kullanarak 40 dakikalık bir "[Atık Ayrıştırıcı]" etkinliği planla. Öğrenci yüzünün kameraya girmemesi için önlem, veri çeşitliliği deneyi ve "model neden yanıldı?" tartışma soruları içersin.' }
      ],
      urun: 'Her kursiyerin kendi eğittiği Atık Ayrıştırıcı modeli (Drive’a kaydedilmiş) ve “deney notları”: veri sayısı, doğruluk, karışan sınıflar.',
      notlar: [
        '<strong>Basit benzetmeler:</strong> <em>Sınıf</em> = kutu etiketi (Kâğıt, Plastik…); <em>örnek</em> = kutuya atılan fotoğraf. <em>Epoch</em> = ders kitabını baştan sona kaç kez okuduğu (az: öğrenemez, çok fazla: ezberleyebilir). <em>Batch size</em> = bir oturuşta kaç sayfa okuduğu. <em>Learning rate</em> = her hatadan sonra ne kadar büyük düzeltme yaptığı (çok büyük: savrulur, çok küçük: çok yavaş öğrenir). <em>Dengesiz veri</em> = çocuğa 100 kedi, 3 köpek resmi göstermek: her hayvana “kedi” der. <em>Boş sınıfı</em> = “burada bir şey yok” cevabını da öğretmek.',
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
        ['Dengesiz veri modele nasıl yansır?', '100 kedi, 3 köpek resmi gören çocuk gibi: Model çok örneği olan sınıfa kayar, az örnekli sınıfı zayıf tanır.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g2s5', modul: 'M4', parca: '3/5', kisa: 'Teachable Machine: test ve dışa aktarım',
      baslik: 'Teachable Machine ile Sınıflandırma Modelinin Test Edilmesi ve Dışa Aktarımı',
      ozet: 'Eğitilen Atık Ayrıştırıcı’ya sınav yapılır: Modelin hiç görmediği 20 nesne gösterilir, doğrular sayılır (ör. 17/20 = %85) ve “kim kimi karıştırdı?” tablosu (karışıklık matrisi) okunur. Karışan sınıflara yeni örnek eklenip model yeniden eğitilir. Sonra model, bir belgeyi bağlantıyla paylaşır gibi dışa aktarılır ve bu sitedeki Model Test Sayfası’nda çalıştırılır; “göz, beyin, el” benzetmesiyle akıllı geri dönüşüm kutusu fikrine bağlanır.',
      kazanimlar: [
        'Modeli eğitimde kullanılmayan örneklerle test eder; doğruluğu hesaplar ve karışıklık matrisini yorumlar.',
        'Test sonuçlarına göre veriyi iyileştirip (örnek ekleme, sınıfları dengeleme, arka plan çeşitliliği) modeli yeniden eğitir.',
        'Modeli dışa aktarır (TensorFlow.js paylaşılabilir bağlantı / TensorFlow / TensorFlow Lite) ve bir web sayfasında çalıştırır.',
        'Dışa aktarılan modelin gerçek bir STEM ürününe (ör. akıllı geri dönüşüm kutusu) dönüşmesi için gerekenleri açıklar.'
      ],
      araclar: ['teachable', 'chatgpt', 'stretch3'],
      materyal: ['Önceki dersin modeli (Drive’a kayıtlı proje)', 'Eğitimde kullanılmamış yeni atık nesneleri', 'Test tablosu (20 deneme)', 'Model Test Sayfası (Dosyalar)', 'ML Problem Kanvası (Dosyalar → Kartlar)'],
      akis: [
        ['0–15', 'Modele sınav', 'Modelin hiç görmediği 20 nesne/açı; tabloya “gerçekte ne? / model ne dedi?” yazılır → doğruluk = doğru ÷ 20. Karışıklık matrisi: “Kim kimi karıştırdı?” tablosu (mini örnekle).'],
        ['15–25', 'Eksiği tamamla, tekrar sına', 'En çok karışan sınıfa farklı açı ve zeminde yeni örnekler; sınıf sayılarını yaklaştır; yeniden eğit, aynı 20 soruyla tekrar sına.'],
        ['25–42', 'Modeli dışarı taşı', 'Export Model → TensorFlow.js → Upload my model → bağlantıyı kopyala → Model Test Sayfası’nda çalıştır. TensorFlow (bilgisayar) ve TensorFlow Lite (telefon, küçük kart) ne işe yarar; isteğe bağlı Stretch3 + TM2Scratch.'],
        ['42–50', 'STEM bağlantısı', 'Akıllı geri dönüşüm kutusu: göz (kamera) + beyin (model ve mikrodenetleyici) + el (servo motor). ML Problem Kanvası’nı doldur.']
      ],
      adimlar: [
        'Drive’a kaydettiğiniz Teachable Machine projesini açın (☰ → <strong>Open project from Drive</strong>) ve modeli yeniden eğitin.',
        '<strong>Modele sınav yapın:</strong> Eğitimde hiç kullanmadığınız 20 nesne veya açı gösterin. Test tablosuna her deneme için “gerçekte ne?” ve “model ne dedi?” yazın.',
        '<strong>Doğruluğu hesaplayın:</strong> doğru tahmin sayısı ÷ 20. Örnek: 17 doğru → 17 ÷ 20 = %85.',
        '<strong>Training → Advanced → Under the hood</strong> → <strong>Confusion Matrix</strong>: Satırlar “gerçekte ne”, sütunlar “model ne dedi”. Çapraz çizgideki sayılar doğrulardır, dışındakiler karışıklıktır. En çok karışan sınıf çiftini bulun.',
        'Karışan sınıflar için farklı açı, ışık ve zeminde yeni örnekler ekleyin; sınıflardaki örnek sayılarını birbirine yaklaştırın; yeniden eğitip <strong>aynı 20 testi</strong> tekrarlayın. Doğruluk değişti mi?',
        '<strong>Export Model</strong> → <strong>Tensorflow.js</strong> sekmesi → <strong>Upload (shareable link)</strong> → <strong>Upload my model</strong> → çıkan bağlantıyı kopyalayın.',
        'Bu sitenin <a href="araclar/tm-test.html" target="_blank" rel="noopener">Model Test Sayfası</a>’nı açın → bağlantıyı yapıştırın → <strong>Modeli yükle ve kamerayı başlat</strong>. Modeliniz artık Teachable Machine dışında, başka bir web sayfasında çalışıyor.',
        'Diğer iki biçim: <strong>Tensorflow</strong> (bilgisayarda Python ile kullanım) ve <strong>Tensorflow Lite</strong> (telefon ve mikrodenetleyiciler için küçük sürüm).',
        'İsteğe bağlı: <a href="https://stretch3.github.io" target="_blank" rel="noopener">Stretch3</a> → Uzantı ekle → <strong>TM2Scratch</strong> → model bağlantısını girin → “Plastik görüldüğünde ‘Mavi kutuya at’ de” bloğunu kurun.',
        '<a href="araclar/kartlar.html#mlk" target="_blank" rel="noopener">ML Problem Kanvası</a>’nı “akıllı geri dönüşüm kutusu” için doldurun ve Fikir Panosu’na yükleyin.'
      ],
      istemler: [
        { baslik: 'Test sonuçlarını yorumla', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine modelimin 20 testlik sonuçları: Kâğıt 6/7 doğru, Plastik 5/7 doğru, Metal 6/6 doğru. Genel doğruluğu hesapla, en zayıf sınıfı belirt ve modeli iyileştirmek için veri toplama açısından 3 öneri ver.', not: 'Doğru cevap: 17/20 = %85; en zayıf sınıf Plastik (%71).' },
        { baslik: 'Modeli kullanan web sayfası kodu', arac: 'ChatGPT / Gemini / Claude', metin: 'Teachable Machine’den TensorFlow.js ile dışa aktardığım görüntü modelini kullanan basit bir HTML sayfası yaz. Sayfa web kamerasını açsın, her karede tahmin yapsın ve en yüksek olasılıklı sınıfı büyük harflerle, yüzdesiyle göstersin. Model bağlantım: [BAĞLANTI]. Kodu satır satır Türkçe yorumla.' },
        { baslik: 'STEM ürün tasarımı', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine ile eğittiğim atık sınıflandırma modelini okulda kullanılabilecek bir "akıllı geri dönüşüm kutusu" prototipine dönüştürmek istiyorum. Gerekli donanımı, yazılım akışını (kamera → model → karar → motor), tahmini maliyet kalemlerini ([DOĞRULANACAK] işaretli) ve öğrencilerin üstlenebileceği görevleri adım adım yaz.' }
      ],
      urun: 'İki turluk test tablosu (iyileştirme öncesi/sonrası doğruluk), paylaşılabilir model bağlantısı, Model Test Sayfası’nda çalışan canlı demo ve doldurulmuş ML Problem Kanvası.',
      notlar: [
        '<strong>Basit anlatım:</strong> <em>Test</em> = modele sınav; sorular, çalışırken görmediği nesnelerdir. <em>Doğruluk</em> = doğru sayısı ÷ soru sayısı (17/20 = %85). <em>Karışıklık matrisi</em> = “kim kimi karıştırdı?” tablosu: 7 plastikten 2’sine “kâğıt” dediyse Plastik satırındaki Kâğıt sütununa 2 yazılır. <em>İyileştirme</em> = öğrencinin eksik konusunu tekrar çalışması gibi, karışan sınıfa yeni örnek eklemek. <em>Dışa aktarım</em> = modeli Teachable Machine’den alıp başka bir sayfada ya da cihazda kullanmak; bir belgeyi bağlantıyla paylaşmak gibi.',
        'Program bu konuda <strong>tek bir örnek sınıflandırma modelinin eğitimi ve dışa aktarımını</strong> ister; bu yüzden iki ders aynı model üzerinde ilerler (4. ders eğitim, 5. ders test-iyileştirme-dışa aktarım).',
        'Dışa aktarım seçenekleri: <strong>Tensorflow.js</strong> (Upload ile paylaşılabilir bağlantı veya Download), <strong>Tensorflow</strong> (Keras/SavedModel), <strong>Tensorflow Lite</strong> (Floating point, Quantized, Edge TPU). Upload ile modelin kendisi Google sunucusunda barındırılır; bağlantıya sahip herkes kullanabilir.',
        'Model Test Sayfası yalnızca <strong>görüntü</strong> modelleriyle çalışır; HTTPS üzerinden (GitHub Pages) açıldığında kamera izni istenir.',
        'Teachable Machine doğruluğu, kendi ayırdığı test verisiyle hesaplanır; gerçek ortamda başarı daha düşük olabilir. Bu nedenle “yeni örneklerle test” adımı kritik önemdedir.',
        'Süre kalırsa genişletme (programın zorunlu kısmı değildir): Teachable Machine’in ses (Audio) ve poz (Pose) projeleri. Ses projesinde “Background Noise” sınıfı en az 20 örnek ister.',
        'TM2Scratch üçüncü taraf bir uzantıdır; erişilemezse bu adımı atlayın, Model Test Sayfası yeterlidir.'
      ],
      sorular: [
        ['20 testten 17’si doğruysa doğruluk kaçtır?', '%85 (17 ÷ 20).'],
        ['Karışıklık matrisinde çapraz çizginin dışındaki sayılar neyi gösterir?', 'Modelin bir sınıfı başka bir sınıf sandığı (karıştırdığı) örnekleri.'],
        ['Modeli iyileştirmek için veri açısından ne yapılabilir?', 'Karışan sınıflara farklı açı, ışık ve zeminde yeni örnekler eklemek ve sınıfları dengelemek.'],
        ['Teachable Machine modelini bir web sayfasında kullanmak için hangi dışa aktarım seçilir?', 'TensorFlow.js (Upload ile paylaşılabilir bağlantı).'],
        ['Modeli mikrodenetleyici/mobilde çalıştırmak için hangi biçim uygundur?', 'TensorFlow Lite.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g2s6', modul: 'M4', parca: '4/5', kisa: 'Orange ile veri görselleştirme',
      baslik: 'Orange ile Veri Görselleştirme',
      ozet: 'Orange, kod yazmadan kutucukları (widget) birbirine bağlayarak çalışır: Veri, borudan akan su gibi soldan sağa akar. Sabah verilen temizleme kararları uygulanır; ardından üç basit grafikle verinin “resmi” çekilir: dağılım (değerler nerede toplanmış?), kutu grafiği (iki grubun ortası farklı mı?) ve saçılım grafiği (iki şey birlikte artıyor mu?). “Yazın dondurma ve güneş gözlüğü satışı birlikte artar ama biri diğerine neden olmaz” örneğiyle korelasyon–nedensellik farkı tartışılır.',
      kazanimlar: [
        'Orange’da widget’ları bağlayarak veri yükler; özellik (feature), hedef (target) ve meta rollerini belirler.',
        'Önceki derste belirlenen ön işleme kararlarını Orange’da uygular (Feature Statistics, Select Rows, Impute).',
        'Dağılım, kutu ve saçılım grafikleriyle verideki örüntüleri görselleştirir ve yorumlar.',
        'Grafik bulgularında korelasyon ile nedenselliği ayırt eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['ogrenci_calisma_aliskanliklari.csv (Dosyalar)', 'Önceki dersin veri temizleme günlüğü', 'Orange kurulu bilgisayarlar'],
      akis: [
        ['0–8', 'Orange’ı tanı', 'Kutucuklar ve borular: veri soldan sağa akar. Kurgusal veri seti: 240 satır, 8 sütun (<code>kayit_no</code> sıra numarası = meta, 6 ipucu sütunu, <code>sonuc</code> = doğru cevap / hedef).'],
        ['8–18', 'Veriyi yükle ve temizle', 'File → Data Table → Feature Statistics; sabahki kararlar Orange’da: “sonuc” = target, Select Rows (uyku_saati 4–12 → 229 satır), Impute (boşları doldur).'],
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
        'Bu ders programdaki “Orange ile Veri Görselleştirme” konusudur; ön işleme kısmı önceki derste verilen kararların uygulanmasıyla sınırlı tutulur (10 dk), ağırlık görselleştirmededir.',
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
