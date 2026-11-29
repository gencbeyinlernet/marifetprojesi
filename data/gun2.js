/* 2. GÜN – Ses/müzik, iş akışı-portfolyo, makine öğrenmesi, Teachable Machine, Orange, yapay sinir ağları */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 2, renk: 'g2', kisa: 'Ses, Portfolyo, Makine Öğrenmesi',
  baslik: 'Ses ve Portfolyo, Makine Öğrenmesi (Teachable Machine, Orange) ve Yapay Sinir Ağları',
  ozet: 'Sabah üretken YZ modülü ses, müzik ve portfolyo ile tamamlanır. Ardından makine öğrenmesinin mantığı fişsiz etkinliklerle kurulur; kursiyerler Teachable Machine ile kendi sınıflandırma modelini eğitip dışa aktarır, Orange ile veri ön işleme, görselleştirme ve karar ağacı uygular. Gün, yapay sinir ağlarının yapısıyla biter.',
  urunler: ['Seslendirme (MP3), sesli özet ve eğitim şarkısı', 'Grup dijital portfolyosu (Padlet/Google Sites)', 'ML Problem Kanvası', 'Eğitilmiş ve dışa aktarılmış Teachable Machine modeli', 'Orange iş akışı (.ows): ön işleme + görselleştirme + karar ağacı', 'TensorFlow Playground deney notları'],
  hazirlik: ['Orange tüm bilgisayarlarda kurulu ve açılıyor', 'Veri setleri (ogrenci_calisma_aliskanliklari.csv, piknik.csv) ortak klasörde', 'Her grup için atık nesneleri seti (kâğıt, plastik şişe, metal kutu)', 'Web kameraları ve mikrofonlar test edildi', 'Yazdırılmış ML senaryo kartları (Dosyalar → Kartlar)'],
  saatler: [
    /* ---------------- 1. DERS ---------------- */
    {
      id: 'g2s1', modul: 'M3', parca: '5/6', kisa: 'Ses: TTS, sesli özet, müzik',
      baslik: 'Ses: Metinden Sese, Sesli Özet (Podcast) ve Müzik Üretimi',
      ozet: 'Video senaryosu doğal Türkçe seslendirmeye dönüştürülür; NotebookLM ile kaynaklardan Türkçe sesli özet üretilir; Suno ile eğitim amaçlı kısa bir şarkı/jingle yapılır. Lisans ve ses klonlama riskleri değerlendirilir.',
      kazanimlar: [
        'Metinden sese (TTS) araçlarıyla doğal Türkçe seslendirme üretir; ses, hız ve telaffuzu ayarlar.',
        'Kaynak belgelerden Türkçe sesli özet (podcast) oluşturur ve içeriğini kaynağa göre doğrular.',
        'YZ ile eğitim amaçlı şarkı/jingle üretir; şarkı sözlerinin doğruluğunu ve kullanım lisansını değerlendirir.'
      ],
      araclar: ['elevenlabs', 'clipchamp', 'notebooklm', 'suno', 'chatgpt'],
      materyal: ['Kulaklıklar', 'Önceki günün video senaryosu', 'Grup temasıyla ilgili 2–3 güvenilir kaynak (PDF/web)'],
      akis: [
        ['0–5', 'Neden ses?', 'Erişilebilirlik (görme yetersizliği, okuma güçlüğü), dil öğrenimi, mobil öğrenme. 3 örnek dinletin.'],
        ['5–20', 'Metinden sese', 'Senaryoyu seslendirmeye hazırla → ElevenLabs veya Clipchamp → ses seçimi, hız → MP3 → dünkü videoya ekle.'],
        ['20–32', 'Sesli özet', 'NotebookLM’e grup kaynaklarını yükle → Çıktı dili Türkçe → Sesli Özet’i özelleştir → dinle, kaynakla karşılaştır.'],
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
      urun: 'Video için MP3 seslendirme, Türkçe sesli özet ve 1 eğitim şarkısı/jingle; hepsi kullanılan araç ve lisans notuyla grup Padlet’inde.',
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
      id: 'g2s2', modul: 'M3', parca: '6/6', kisa: 'İçerik iş akışı + portfolyo',
      baslik: 'YZ Destekli İçerik İş Akışı ve Dijital Portfolyo',
      ozet: 'Farklı araçlardan gelen çıktılar tek bir öğrenme paketinde birleştirilir. “Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışı belgelenir; akran denetimi yapılır; grup ve kişisel dijital portfolyolar YZ kullanım beyanıyla tamamlanır.',
      kazanimlar: [
        'Farklı YZ araçlarının çıktılarını tutarlı bir öğrenme materyali paketinde birleştirir.',
        '“Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışını uygular ve belgeler.',
        'İçerik doğrulama kontrol listesiyle materyalleri denetler.',
        'YZ kullanım beyanı içeren bir dijital portfolyo oluşturur.'
      ],
      araclar: ['padlet', 'googlesites', 'canva', 'chatgpt', 'gemini'],
      materyal: ['İçerik doğrulama kontrol listesi (aşağıda)', '3-2-1 yansıtma kâğıtları'],
      akis: [
        ['0–8', 'İş akışı modeli', 'İnsan döngüde (human-in-the-loop): her üretimden sonra insan doğrular ve düzenler. Kim, hangi aracı, hangi amaçla kullandı?'],
        ['8–30', 'Materyal paketi + portfolyo', 'Afiş, infografik, kartlar, video, avatar, ses ve şarkı tek bir Padlet panosunda veya Google Sites sayfasında; her ürün için “Üretim süreci” kartı.'],
        ['30–42', 'Akran denetimi', 'Gruplar başka bir grubun paketini kontrol listesiyle inceler, en az 3 somut geri bildirim yazar.'],
        ['42–50', 'Modül yansıtması', 'Üretken YZ modülü (6 saat) için 3-2-1; en çok işe yarayan araç oylaması.']
      ],
      adimlar: [
        'Grup için Padlet’te <strong>Izgara</strong> veya <strong>Raf</strong> düzeninde yeni pano (ya da Google Sites’ta tek sayfa) açın: “[Tema] – YZ Destekli Öğrenme Paketi”.',
        'Her ürünü ayrı kart olarak yükleyin; başlık + 1 cümlelik kullanım önerisi yazın.',
        '“Üretim süreci belgesi” istemiyle her ürün için tablo oluşturup panoya ekleyin.',
        '“YZ kullanım beyanı” istemiyle panonun en üstüne şeffaflık notu ekleyin.',
        'Akran denetimi: aşağıdaki kontrol listesini kullanın – <strong>Doğruluk</strong> (resmî kaynakla karşılaştırıldı mı?), <strong>Düzey</strong> (yaşa uygun mu?), <strong>Kapsayıcılık</strong> (önyargı/kalıp yargı var mı?), <strong>Erişilebilirlik</strong> (altyazı, alt metin, kontrast), <strong>Telif/lisans</strong> (araç koşulları, kaynak gösterimi), <strong>Kişisel veri</strong> (yok mu?), <strong>YZ beyanı</strong> (var mı?).',
        'Geri bildirimleri yorum olarak yazın; grup 1 düzeltmeyi hemen yapsın.',
        'Kursiyerler kişisel portfolyolarına (Padlet/Sites) kendi ürünlerinin bağlantısını ekler.'
      ],
      istemler: [
        { baslik: 'Üretim süreci belgesi', arac: 'ChatGPT / Gemini', metin: 'Aşağıda kullandığım araçları ve adımları not ettim. Bunu bir portfolyo için "Üretim Süreci" tablosuna dönüştür: Ürün | Kullanılan YZ aracı | Kullanılan istem (kısaltılmış) | İnsan katkısı/düzenlemesi | Doğrulama yöntemi | Lisans/kullanım notu. Notlarımda olmayan bilgi ekleme.\nNotlarım: [NOTLAR]' },
        { baslik: 'YZ kullanım beyanı', arac: 'ChatGPT / Gemini', metin: 'Öğretim materyali paketim için en fazla 60 kelimelik bir "Yapay Zekâ Kullanım Beyanı" yaz. İçersin: hangi bölümlerde hangi araçların kullanıldığı ([ARAÇLAR]), içeriğin öğretmen tarafından kontrol edilip düzenlendiği, kişisel veri kullanılmadığı ve materyalin eğitim amaçlı olduğu.' },
        { baslik: 'Uzman gözüyle doğrulama', arac: 'ChatGPT / Gemini', metin: 'Bu materyal metnini bir alan uzmanı ve bir ölçme-değerlendirme uzmanı gözüyle incele. Olgusal hataları, belirsiz ifadeleri, yaş düzeyine uygun olmayan kelimeleri ve kaynak gerektiren iddiaları tablo hâlinde listele: Sorunlu ifade | Sorun türü | Öneri. Metni yeniden yazma.\nMetin: [METİN]' },
        { baslik: 'Materyal paketi kullanım kılavuzu', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki materyallerden oluşan öğrenme paketinin bir derste nasıl kullanılacağını anlatan yarım sayfalık öğretmen kılavuzu yaz: hangi materyal dersin hangi aşamasında (giriş, keşif, açıklama, değerlendirme) ve kaç dakika kullanılır. Materyaller: [LİSTE]' }
      ],
      urun: 'Grubun “YZ Destekli Öğrenme Paketi” portfolyosu (tüm ürünler + üretim süreci tablosu + YZ beyanı) ve kursiyerlerin kişisel portfolyo bağlantıları.',
      notlar: [
        'Bu ders, üretken YZ modülünün resmî kazanımı olan “farklı araçlardan alınan çıktıları birleştirip düzenler” maddesini karşılar; akran denetimine yeterli süre ayırın.',
        'Padlet ücretsiz planında pano sayısı sınırlıdır; grup başına 1 pano yeterlidir. Alternatif: Google Sites (sınırsız, ücretsiz).',
        'Portfolyo bağlantılarını kurs Padlet’inde toplayın; son gün sunumlarda kullanılacak.',
        'Gözlem: en sık bulunan hata türlerini not edin (ör. kaynak yok, alt metin yok); 3. gün etik derste örnek olarak kullanın.'
      ],
      sorular: [
        ['“İnsan döngüde” ilkesi içerik üretiminde ne anlama gelir?', 'YZ çıktısının yayımlanmadan önce insan tarafından doğrulanması, düzenlenmesi ve sorumluluğunun üstlenilmesi.'],
        ['İçerik doğrulama kontrol listesinin 4 ögesini sayın.', 'Doğruluk, yaş düzeyi, kapsayıcılık, erişilebilirlik, telif/lisans, kişisel veri, YZ beyanı.']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g2s3', modul: 'M4', parca: '1/5', kisa: 'ML’ye giriş: problem türleri',
      baslik: 'Makine Öğrenmesine Giriş: Öğrenme ve Problem Türleri, ML Süreci',
      ozet: 'Fişsiz “kural mı, örnek mi?” etkinliğiyle makine öğrenmesinin mantığı kurulur. Denetimli/denetimsiz/pekiştirmeli öğrenme ile sınıflandırma, regresyon ve kümeleme kartlarla eşleştirilir; gruplar temalarında bir ML problemi tanımlar.',
      kazanimlar: [
        'YZ, makine öğrenmesi ve derin öğrenme arasındaki ilişkiyi açıklar; kural tabanlı programlama ile öğrenmeyi karşılaştırır.',
        'Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi örneklerle ayırt eder.',
        'Sınıflandırma, regresyon ve kümeleme problem türlerini gerçek hayat örnekleriyle eşleştirir.',
        'ML sürecini (problem tanımı → veri toplama → ön işleme → eğitim → değerlendirme → kullanım/izleme) sıralar.'
      ],
      araclar: ['quickdraw', 'autodraw', 'wordwall', 'chatgpt'],
      materyal: ['12 ML senaryo kartı (Dosyalar → Kartlar)', 'ML Problem Kanvası (yazdırılmış)', 'Meyve resimli kartlar veya gerçek meyveler (isteğe bağlı)'],
      akis: [
        ['0–10', 'Fişsiz: Kural mı, örnek mi?', 'Gruplar “elmayı armuttan ayıran kuralları” yazar; sonra eğitmen 10 resim gösterip “örneklerden öğrenin” der. Kuralların kırıldığı örnekler (yeşil elma, kırmızı armut) → ML’nin gerekçesi.'],
        ['10–22', 'Kavramlar', 'Özellik (girdi), etiket (çıktı), model, eğitim/test verisi. Denetimli (etiketli), denetimsiz (etiketsiz), pekiştirmeli (ödül/ceza). Sınıflandırma (kategori), regresyon (sayı), kümeleme (benzerlik grubu).'],
        ['22–38', 'Kart eşleştirme + demo', 'Gruplar 12 senaryo kartını problem ve öğrenme türüne göre sıralar; cevaplar tartışılır. Quick, Draw! ile 6 çizim: model nasıl tanıyor?'],
        ['38–50', 'ML Problem Kanvası', 'Her grup temasında bir ML problemi tanımlar: Girdi, Çıktı/etiket, Veri kaynağı, Etiketleme, Başarı ölçütü, Etik risk.']
      ],
      adimlar: [
        'Gruplara senaryo kartlarını dağıtın; tahtaya 4 sütun çizin: Sınıflandırma · Regresyon · Kümeleme · Pekiştirmeli.',
        'Gruplar kartları yerleştirir ve her kart için “denetimli mi, denetimsiz mi?” sorusunu yanıtlar.',
        'Cevap anahtarıyla (eğitmen notları) karşılaştırın; tartışmalı kartları konuşun.',
        '<a href="https://quickdraw.withgoogle.com" target="_blank" rel="noopener">Quick, Draw!</a> oynayın; model hangi çizimi tanıyamadı, neden?',
        'ML Problem Kanvası’nı grup temasında doldurun; isterseniz “Temada ML problemi” istemiyle fikir alın.',
        'Kanvasın fotoğrafını Padlet’e yükleyin (yarınki Teachable Machine projesinin fikri olabilir).'
      ],
      istemler: [
        { baslik: 'Öğrenme türlerini benzetmeyle anlat', arac: 'ChatGPT / Gemini', metin: 'Makine öğrenmesindeki denetimli, denetimsiz ve pekiştirmeli öğrenmeyi bir "okul bahçesi" benzetmesiyle 10 yaşındaki bir çocuğa anlat. Her biri için bir günlük hayat örneği ver ve sonunda 3 soruluk bir mini test ekle (cevap anahtarıyla).' },
        { baslik: 'Temada ML problemi', arac: 'ChatGPT / Gemini', metin: 'Temamız "[Sıfır Atık]". Bu temada makine öğrenmesiyle çözülebilecek, okulda uygulanabilir 3 problem öner. Tablo: Problem | Problem türü (sınıflandırma/regresyon/kümeleme) | Girdi verisi | Çıktı/etiket | Veriyi nasıl toplarız | Olası etik risk. Kişisel veri gerektirmeyen fikirleri önceliklendir.' },
        { baslik: 'Cevap anahtarımı kontrol et', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki 12 senaryoyu sınıflandırma, regresyon, kümeleme veya pekiştirmeli öğrenme olarak etiketledim. Etiketlerimi kontrol et; yanlış olanları gerekçesiyle düzelt, tartışmalı olanları belirt.\n[SENARYOLAR VE ETİKETLERİM]' }
      ],
      urun: 'Doldurulmuş ML Problem Kanvası (grup başına 1) ve eşleştirilmiş senaryo kartları.',
      notlar: [
        '<strong>Senaryo kartları cevap anahtarı:</strong> 1) Spam e-posta → sınıflandırma (denetimli) · 2) Ev fiyatı tahmini → regresyon · 3) Müşterileri alışkanlıklarına göre gruplama → kümeleme (denetimsiz) · 4) Yaprak fotoğrafından hastalık tespiti → sınıflandırma · 5) Yarınki sıcaklık → regresyon · 6) Robotun deneme-yanılmayla yürümeyi öğrenmesi → pekiştirmeli · 7) Kitapları etiketsiz konu gruplarına ayırma → kümeleme · 8) El yazısı rakam tanıma → sınıflandırma · 9) Okulun aylık elektrik tüketimi tahmini → regresyon · 10) Satranç/oyun oynayan YZ → pekiştirmeli · 11) Sensör verisinde olağandışı durum bulma → denetimsiz (anomali tespiti) · 12) Şarkının türünü belirleme → sınıflandırma.',
        'Sık yanılgı: “Sınıflandırma ile kümeleme aynı şey.” Fark: sınıflandırmada sınıflar (etiketler) önceden bellidir; kümelemede veri kendi benzerliğine göre gruplanır.',
        'Quick, Draw! arkasında milyonlarca çizimden oluşan açık bir veri seti vardır; “veri olmadan model olmaz” mesajını verin.',
        'ML süreci aşamalarını tahtada sürekli görünür tutun; sonraki 4 derste her etkinliği bu aşamalardan birine bağlayın.'
      ],
      sorular: [
        ['Sınıflandırma ile regresyonun farkı nedir?', 'Sınıflandırma kategori (ör. spam/değil), regresyon sayısal değer (ör. fiyat) tahmin eder.'],
        ['Etiketli veri hangi öğrenme türünde gereklidir?', 'Denetimli öğrenmede.'],
        ['Pekiştirmeli öğrenmede model nasıl öğrenir?', 'Bir ortamda eylemler yapıp ödül/ceza alarak, toplam ödülü artıran davranışı deneme-yanılmayla öğrenir.']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g2s4', modul: 'M4', parca: '2/5', kisa: 'Teachable Machine I: model eğitimi',
      baslik: 'Teachable Machine I: Görüntü Sınıflandırma Modeli Eğitimi',
      ozet: 'Gruplar web kamerasıyla “Atık Ayrıştırıcı” görüntü modelini (Kâğıt, Plastik, Metal, Boş) eğitir. Veri miktarı, çeşitliliği ve dengesinin etkisi deneylerle gözlenir; epoch, batch ve öğrenme oranı değiştirilerek sonuçlar yorumlanır.',
      kazanimlar: [
        'Teachable Machine’de sınıf tanımlar ve web kamerasıyla örnek veri toplar.',
        'Veri miktarı, çeşitliliği ve dengesinin model başarısına etkisini deneyle gözlemler.',
        'Eğitim parametrelerini (epoch, batch boyutu, öğrenme oranı) açıklar ve değiştirir.',
        'Modeli canlı test eder; hatalı tahminlerin nedenlerini veri açısından yorumlar.'
      ],
      araclar: ['teachable', 'chatgpt'],
      materyal: ['Web kameralı bilgisayarlar', 'Her grup için: kâğıt/karton, plastik şişe, metal kutu (temiz)', 'Düz renkli arka plan (A3 karton)'],
      akis: [
        ['0–8', 'Canlı demo', 'Eğitmen 2 sınıflı model (“el açık / el kapalı”) eğitir; 2 dakikada çalışan model.'],
        ['8–30', 'Atık Ayrıştırıcı', '4 sınıf: Kâğıt, Plastik, Metal, Boş (yalnız arka plan). Her sınıfa 150–300 görüntü; farklı açı, mesafe, ışık. Eğit.'],
        ['30–42', 'Deneyler', '(a) Dengesiz veri: bir sınıfı 20 örneğe düşür; (b) arka plan değiştir; (c) Gelişmiş: epoch 50 → 10 → 100. Under the hood grafikleri.'],
        ['42–50', 'Hata analizi', 'Model en çok neyi karıştırdı, neden? Veri önyargısı tartışması.']
      ],
      adimlar: [
        '<a href="https://teachablemachine.withgoogle.com/train" target="_blank" rel="noopener">teachablemachine.withgoogle.com</a> → <strong>Get Started</strong> → <strong>Image Project</strong> → <strong>Standard image model</strong>.',
        '“Class 1” adını <strong>Kâğıt</strong> yapın → <strong>Webcam</strong> → kamera izni verin → <strong>Hold to Record</strong> düğmesini basılı tutarak nesneyi döndürüp yaklaştırarak ~200 görüntü toplayın.',
        '“Class 2” → <strong>Plastik</strong>; <strong>Add a class</strong> ile <strong>Metal</strong> ve <strong>Boş</strong> (yalnızca arka plan) sınıflarını ekleyip aynı şekilde veri toplayın.',
        '<strong>Train Model</strong>’e basın. Eğitim tarayıcıda yapılır: <strong>sekmeyi değiştirmeyin</strong>.',
        '<strong>Preview</strong> bölümünde nesneleri gösterin; sınıf yüzdelerini izleyin.',
        'Training → <strong>Advanced</strong> → <strong>Under the hood</strong>: “Accuracy per class” ve “Confusion Matrix”i inceleyin (test verisi otomatik ayrılır).',
        'Deney (a): Plastik sınıfındaki örneklerin çoğunu silin (yaklaşık 20 kalsın) ve yeniden eğitin – ne değişti?',
        'Deney (c): Epochs değerini 10 ve 100 yapın; “Accuracy/Loss per epoch” grafiklerini karşılaştırın.',
        'Projeyi kaydedin: menü (☰) → <strong>Save project to Drive</strong> veya <strong>Download project as file</strong>. Sonraki derste kullanılacak.'
      ],
      istemler: [
        { baslik: 'Karışan sınıflar için öneri', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine’de "Kâğıt, Plastik, Metal, Boş" sınıflı bir görüntü modeli eğittim. Kâğıt ve plastik sık karışıyor. Veri toplama açısından olası 5 nedeni ve her biri için uygulanabilir bir çözüm öner. Kısa ve maddeli yaz.' },
        { baslik: 'Parametreleri benzetmeyle anlat', arac: 'ChatGPT / Gemini', metin: 'Epoch, batch size (yığın boyutu) ve learning rate (öğrenme oranı) kavramlarını öğretmenlere bir "yemek tarifi öğrenme" benzetmesiyle açıkla. Her biri artırılır veya azaltılırsa ne olur? Tablo olarak göster.' },
        { baslik: 'Öğrenci etkinliğine dönüştür', arac: 'ChatGPT / Gemini', metin: '[Ortaokul] öğrencileriyle Teachable Machine kullanarak 40 dakikalık bir "[Atık Ayrıştırıcı]" etkinliği planla. Öğrenci yüzünün kameraya girmemesi için önlem, veri çeşitliliği deneyi ve "model neden yanıldı?" tartışma soruları içersin.' }
      ],
      urun: 'Her grubun eğitilmiş Atık Ayrıştırıcı modeli (Drive’a kaydedilmiş) ve “deney notları”: veri sayısı, doğruluk, karışan sınıflar.',
      notlar: [
        'Teachable Machine varsayılan eğitim ayarları: <strong>Epochs 50, Batch Size 16, Learning Rate 0.001</strong>. Eğitim tamamen tarayıcıda yapılır; görüntüler kaydetmedikçe sunucuya gitmez.',
        '“Boş” (arka plan) sınıfı önemlidir: yoksa model kamerada hiçbir şey yokken bile bir atık türü “uydurur”.',
        'Kameraya yüz girmemesine dikkat edin (kişisel veri). Nesneyi düz kartonun önünde tutun.',
        'Dengesiz veri deneyinde model çoğunluk sınıfına kayar; bu, gerçek hayattaki <strong>veri önyargısının</strong> en somut gösterimidir.',
        'Kamera yoksa B planı: her sınıf için 30–50 fotoğrafı telefonla çekip <strong>Upload</strong> ile yükleyin.',
        'Eğitim yavaşsa: görüntü sayısını sınıf başına 100’e düşürün; eski bilgisayarlarda tarayıcıda başka sekme açık olmasın.'
      ],
      sorular: [
        ['Epoch nedir?', 'Tüm eğitim verisinin modelden bir kez tam olarak geçirilmesi.'],
        ['“Boş/arka plan” sınıfı neden eklenir?', 'Kamerada nesne yokken modelin yanlış bir sınıf tahmin etmesini önlemek için.'],
        ['Dengesiz veri modele nasıl yansır?', 'Model çok örneği olan sınıfa yanlı tahmin yapar; az örnekli sınıfı zayıf tanır.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g2s5', modul: 'M4', parca: '3/5', kisa: 'Teachable Machine II: test + dışa aktarım',
      baslik: 'Teachable Machine II: Ses/Poz Modeli, Test ve Dışa Aktarım',
      ozet: 'Model yeni örneklerle sistematik test edilir, doğruluk hesaplanır. Bir ses veya poz modeli denenir. Model paylaşılabilir bağlantı olarak dışa aktarılıp bu sitedeki Model Test Sayfası’nda (ve isteğe bağlı Scratch’te) çalıştırılır.',
      kazanimlar: [
        'Ses veya poz projesiyle farklı veri türlerinde sınıflandırma yapar.',
        'Modeli eğitimde kullanılmayan test örnekleriyle değerlendirir; doğruluğu hesaplar ve karışıklık matrisini yorumlar.',
        'Modeli dışa aktarır (TensorFlow.js paylaşılabilir bağlantı / TensorFlow / TensorFlow Lite) ve bir web sayfasında çalıştırır.',
        'Modelin gerçek bir STEM ürününe (ör. akıllı geri dönüşüm kutusu) dönüşmesi için gerekenleri tartışır.'
      ],
      araclar: ['teachable', 'stretch3', 'chatgpt'],
      materyal: ['Önceki dersin modeli', 'Mikrofon/kulaklık (ses projesi)', 'Test tablosu (20 deneme)', 'Model Test Sayfası (Dosyalar)'],
      akis: [
        ['0–15', 'Ses VEYA poz projesi', 'Ses: “Arka plan gürültüsü” + “Alkış” + “Şıklatma” (Audio Project). Poz: “Dik oturuş / Kambur oturuş” (Pose Project).'],
        ['15–25', 'Sistematik test', 'Görüntü modeline eğitimde kullanılmamış 20 yeni nesne/açı; doğru/yanlış tablosu → doğruluk %; karışıklık matrisi.'],
        ['25–40', 'Dışa aktarım', 'Export Model → TensorFlow.js → Upload my model → bağlantıyı kopyala → Model Test Sayfası’nda çalıştır. İsteğe bağlı: Stretch3 + TM2Scratch.'],
        ['40–50', 'STEM bağlantısı', 'Akıllı geri dönüşüm kutusu için ne gerekir? (kamera, mikrodenetleyici, TensorFlow Lite, servo motor). ML kanvasını güncelle.']
      ],
      adimlar: [
        '<strong>Ses projesi:</strong> Audio Project → önce <strong>Background Noise</strong> sınıfına en az 20 örnek (her biri 1 sn) kaydedin → “Alkış” ve “Şıklatma” sınıflarına en az 8’er örnek → Train.',
        '<strong>Poz projesi (alternatif):</strong> Pose Project → “Dik” ve “Kambur” sınıflarına webcam ile örnek → Train. (Yetişkin kursiyer kendi rızasıyla; görüntü tarayıcıda işlenir.)',
        'Görüntü modeline dönün: eğitimde kullanmadığınız 20 nesne/açıyla deneyin; test tablosuna “gerçek sınıf / tahmin” yazın.',
        'Doğruluk = doğru tahmin sayısı ÷ toplam deneme. En çok karışan sınıf çiftini belirleyin.',
        '<strong>Export Model</strong> → <strong>Tensorflow.js</strong> sekmesi → <strong>Upload (shareable link)</strong> → <strong>Upload my model</strong> → çıkan bağlantıyı kopyalayın.',
        'Bu sitenin <a href="araclar/tm-test.html" target="_blank" rel="noopener">Model Test Sayfası</a>’nı açın → bağlantıyı yapıştırın → <strong>Modeli yükle ve başlat</strong> → kamerayı izinleyin.',
        'İsteğe bağlı: <a href="https://stretch3.github.io" target="_blank" rel="noopener">Stretch3</a> → Uzantı ekle → <strong>TM2Scratch</strong> → görüntü sınıflandırma modeli URL’sini girin → “Plastik görüldüğünde ‘Mavi kutuya at’ de” bloğunu kurun.',
        'Diğer dışa aktarım seçeneklerini gösterin: <strong>Tensorflow</strong> (Keras) ve <strong>Tensorflow Lite</strong> (mobil/mikrodenetleyici için).'
      ],
      istemler: [
        { baslik: 'Test sonuçlarını yorumla', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine modelimin 20 testlik sonuçları: Kâğıt 6/7 doğru, Plastik 5/7 doğru, Metal 6/6 doğru. Genel doğruluğu hesapla, en zayıf sınıfı belirt ve modeli iyileştirmek için veri toplama açısından 3 öneri ver.', not: 'Doğru cevap: 17/20 = %85; en zayıf sınıf Plastik (%71).' },
        { baslik: 'Modeli kullanan web sayfası kodu', arac: 'ChatGPT / Gemini / Claude', metin: 'Teachable Machine’den TensorFlow.js ile dışa aktardığım görüntü modelini kullanan basit bir HTML sayfası yaz. Sayfa web kamerasını açsın, her karede tahmin yapsın ve en yüksek olasılıklı sınıfı büyük harflerle, yüzdesiyle göstersin. Model bağlantım: [BAĞLANTI]. Kodu satır satır Türkçe yorumla.' },
        { baslik: 'STEM ürün tasarımı', arac: 'ChatGPT / Gemini', metin: 'Teachable Machine ile eğittiğim atık sınıflandırma modelini okulda kullanılabilecek bir "akıllı geri dönüşüm kutusu" prototipine dönüştürmek istiyorum. Gerekli donanımı, yazılım akışını (kamera → model → karar → motor), tahmini maliyet kalemlerini ([DOĞRULANACAK] işaretli) ve öğrencilerin üstlenebileceği görevleri adım adım yaz.' }
      ],
      urun: 'Doldurulmuş test tablosu (doğruluk %), paylaşılabilir model bağlantısı ve Model Test Sayfası’nda çalışan canlı demo; isteğe bağlı Scratch projesi.',
      notlar: [
        'Dışa aktarım seçenekleri: <strong>Tensorflow.js</strong> (Upload ile paylaşılabilir bağlantı veya Download), <strong>Tensorflow</strong> (Keras/SavedModel), <strong>Tensorflow Lite</strong> (Floating point, Quantized, Edge TPU). Upload ile modelin kendisi Google sunucusunda barındırılır; bağlantıya sahip herkes kullanabilir.',
        'Ses projesinde “Background Noise” sınıfı zorunludur ve en az 20 örnek ister; diğer sınıflar en az 8 örnek ister.',
        'Model Test Sayfası yalnızca <strong>görüntü</strong> modelleriyle çalışır; HTTPS üzerinden (GitHub Pages) açıldığında kamera izni istenir.',
        'Teachable Machine doğruluğu, kendi ayırdığı test verisiyle hesaplanır; gerçek ortamda başarı daha düşük olabilir. Bu nedenle “yeni örneklerle test” adımı kritik önemdedir.',
        'TM2Scratch üçüncü taraf bir uzantıdır; erişilemezse bu adımı atlayın, Model Test Sayfası yeterlidir.'
      ],
      sorular: [
        ['20 testten 17’si doğruysa doğruluk kaçtır?', '%85.'],
        ['Teachable Machine modelini bir web sayfasında kullanmak için hangi dışa aktarım seçilir?', 'TensorFlow.js (Upload ile paylaşılabilir bağlantı).'],
        ['Modeli mikrodenetleyici/mobilde çalıştırmak için hangi biçim uygundur?', 'TensorFlow Lite.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g2s6', modul: 'M4', parca: '4/5', kisa: 'Orange I: ön işleme + görselleştirme',
      baslik: 'Orange I: Veri Yükleme, Ön İşleme ve Görselleştirme',
      ozet: 'Orange’ın widget mantığı tanıtılır. Sentetik öğrenci veri setindeki eksik değerler ve hatalı kayıtlar bulunup düzeltilir; dağılım, kutu ve saçılım grafikleriyle örüntüler incelenir; korelasyon–nedensellik farkı tartışılır.',
      kazanimlar: [
        'Orange’da widget’ları bağlayarak veri yükler ve tabloyu inceler.',
        'Eksik değer, aykırı/hatalı değer ve yanlış rol gibi veri sorunlarını tespit edip giderir (Feature Statistics, Select Rows, Impute).',
        'Özellik (feature), hedef (target) ve meta değişken rollerini belirler.',
        'Dağılım, kutu ve saçılım grafikleriyle verideki örüntüleri yorumlar; korelasyon ile nedenselliği ayırt eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['ogrenci_calisma_aliskanliklari.csv (Dosyalar)', 'Orange kurulu bilgisayarlar'],
      akis: [
        ['0–8', 'Orange arayüzü', 'Kanvas, widget, bağlantı (veri akışı soldan sağa). Veri setinin <strong>sentetik</strong> olduğunu vurgulayın: 240 satır, 8 sütun (kayit_no kimlik/meta, 6 özellik, sonuc hedef).'],
        ['8–20', 'Veriyi tanı', 'File → Data Table → Feature Statistics: eksik değerleri ve 25–30 saat uyku gibi hatalı kayıtları bul.'],
        ['20–35', 'Ön işleme', 'File’da “sonuc” = target. Select Rows (uyku_saati 4–12 arası → 229 satır) → Impute (ortalama/en sık değer) → Data Table ile karşılaştır.'],
        ['35–48', 'Görselleştirme', 'Distributions (calisma_saati, renk = sonuc), Box Plot (ekran_suresi, alt gruplar = sonuc), Scatter Plot (calisma_saati × odev_orani, renk = sonuc).'],
        ['48–50', 'Yorum', '“Hangi değişkenler sonuçla ilişkili görünüyor? İlişki neden-sonuç mudur?”']
      ],
      adimlar: [
        'Orange’ı açın → <strong>New</strong>. Soldaki <strong>Data</strong> grubundan <strong>File</strong> widget’ını kanvasa sürükleyin; çift tıklayın → klasör simgesi → <code>ogrenci_calisma_aliskanliklari.csv</code>.',
        'File penceresindeki sütun listesinde <strong>sonuc</strong> satırının <strong>Role</strong> değerini <strong>target</strong> yapın → <strong>Apply</strong>.',
        'File’ın sağ kenarından sürükleyerek <strong>Data Table</strong> ve <strong>Feature Statistics</strong> widget’larını bağlayın. Feature Statistics’te <strong>Missing</strong> ve <strong>Max</strong> sütunlarına bakın: eksik değerler hangi sütunlarda? <code>uyku_saati</code> en büyük değeri kaç?',
        'File’a <strong>Select Rows</strong> bağlayın → koşul: <code>uyku_saati</code> <strong>is between</strong> <code>4</code> ve <code>12</code>. Bu koşul hem hatalı kayıtları (0, 25, 30) hem de uyku değeri eksik 8 satırı ayırır: <strong>Matching Data</strong> çıkışında <strong>229</strong> satır kalmalıdır. (Karar: uyku verisi eksik/hatalı satırları çıkarıyoruz; diğer sütunlardaki eksikleri dolduracağız.)',
        'Select Rows → <strong>Impute</strong> (Transform grubu) → varsayılan yöntem <strong>Average/Most frequent</strong> → Impute’a yeni bir <strong>Data Table</strong> bağlayın; eksik hücre kaldı mı?',
        'Impute → <strong>Distributions</strong>: değişken <code>calisma_saati</code>, <strong>Split by</strong> = <code>sonuc</code>.',
        'Impute → <strong>Box Plot</strong>: değişken <code>ekran_suresi</code>, <strong>Subgroups</strong> = <code>sonuc</code>. Medyanları karşılaştırın.',
        'Impute → <strong>Scatter Plot</strong>: X = <code>calisma_saati</code>, Y = <code>odev_orani</code>, <strong>Color</strong> = <code>sonuc</code>. İsterseniz <strong>Find Informative Projections</strong> düğmesini deneyin.',
        'İş akışını kaydedin: <strong>File → Save As</strong> → <code>grup-adi.ows</code> (bir sonraki derste devam edilecek).'
      ],
      istemler: [
        { baslik: 'Veri kalitesi sorunlarını yorumla', arac: 'ChatGPT / Gemini', metin: 'Orange’da bir veri setinin Feature Statistics çıktısı aşağıda. Hangi sütunlarda veri kalitesi sorunu var (eksik değer, mantıksız değer, aykırı değer)? Her sorun için Orange’da hangi widget ile nasıl çözebileceğimi adım adım yaz.\n[ÇIKTIYI YAPIŞTIRIN veya ÖZETLEYİN]' },
        { baslik: 'Korelasyon mu, nedensellik mi?', arac: 'ChatGPT / Gemini', metin: 'Box Plot’ta "Destek Gerekli" grubundaki öğrencilerin ekran süresi medyanı "Başarılı" gruptan daha yüksek çıktı. Bu bulgudan hangi sonuçları çıkarabilirim, hangilerini çıkaramam? Korelasyon ile nedensellik farkını ve olası karıştırıcı değişkenleri öğretmenlere örnekle açıkla.' },
        { baslik: 'Veri setini öğrencilerle kullan', arac: 'ChatGPT / Gemini', metin: '[Lise] öğrencileriyle Orange kullanarak 2 ders saatlik bir veri okuryazarlığı etkinliği planla. Kişisel veri içermeyen, açık bir veri seti öner (ör. hava durumu, enerji tüketimi, nüfus) ve öğrencilerin cevaplayacağı 5 araştırma sorusu yaz.' }
      ],
      urun: 'Ön işlenmiş veri ve 3 grafik içeren Orange iş akışı (.ows) + grubun 3 bulgu cümlesi (biri “bu bir korelasyondur çünkü…” ile başlayan).',
      notlar: [
        'Veri seti <strong>sentetiktir</strong>: bilerek eksik değerler (uyku_saati 8, odev_orani 10, ekran_suresi 6 hücre) ve 3 hatalı kayıt (uyku_saati = 25, 30, 0) içerir. <code>kayit_no</code> metin olduğu için Orange onu otomatik olarak <strong>meta</strong> rolüne atar; <code>sonuc</code> sütununu ise elle <strong>target</strong> yapmak gerekir (Orange hedefi kendiliğinden seçmez). Gerçek öğrenci verisiyle böyle bir analiz KVKK ve MEB etik düzenlemeleri açısından ciddi izin ve önlem gerektirir; 3. gün etik derste dönülecek.',
        'Orange arayüzü İngilizcedir. Widget adlarını tahtaya Türkçe karşılıklarıyla yazın: File (Dosya), Data Table (Veri tablosu), Feature Statistics (Özellik istatistikleri), Select Rows (Satır seç), Impute (Eksik doldur), Distributions (Dağılımlar), Box Plot (Kutu grafiği), Scatter Plot (Saçılım grafiği).',
        'Orange’da widget’lar arasındaki çizgiye çift tıklayarak hangi çıkışın hangi girişe gittiğini değiştirebilirsiniz.',
        'Hızlı kursiyerler için ek görev: <strong>Data → Datasets</strong> widget’ından “Titanic” veya “Heart disease” veri setini açıp aynı adımları uygulamak.',
        'Orange açılmazsa B planı: veri setini Google E-Tablolar’a aktarıp filtre, ortalama ve grafik özellikleriyle aynı soruları yanıtlayın.'
      ],
      sorular: [
        ['Eksik değerleri doldurmak için Orange’da hangi widget kullanılır?', 'Impute.'],
        ['Hedef (target) değişken nedir?', 'Modelin tahmin etmeye çalıştığı sütun (burada “sonuc”).'],
        ['“Ekran süresi yüksek olanların başarısı düşük” bulgusu ekran süresinin başarıyı düşürdüğünü kanıtlar mı?', 'Hayır; bu bir korelasyondur, nedensellik için deneysel tasarım gerekir; başka değişkenler etkili olabilir.']
      ]
    },

    /* ---------------- 7. DERS ---------------- */
    {
      id: 'g2s7', modul: 'M4', parca: '5/5', kisa: 'Orange II: karar ağacı + değerlendirme',
      baslik: 'Orange II: Karar Ağacı Modeli, Test ve Değerlendirme',
      ozet: 'Karar ağacı önce kâğıt üzerinde “piknik” verisiyle elle kurulur, sonra Orange’da hem piknik hem öğrenci veri setiyle eğitilir. Çapraz doğrulama, karışıklık matrisi ve aşırı öğrenme deneyi yapılır; modelin etik kullanımı tartışılır.',
      kazanimlar: [
        'Karar ağacının “en ayırt edici soruyu sorarak bölme” mantığını açıklar.',
        'Orange’da Tree widget’ı ile model eğitir ve Tree Viewer ile ağacı yorumlar.',
        'Test and Score ile çapraz doğrulama yapar; doğruluk (CA), kesinlik (Precision) ve duyarlılık (Recall) ölçütlerini yorumlar.',
        'Confusion Matrix ve Predictions ile hataları analiz eder; aşırı öğrenmeyi (overfitting) fark eder.'
      ],
      araclar: ['orange', 'chatgpt'],
      materyal: ['piknik.csv ve önceki dersin .ows dosyası', 'Piknik veri tablosunun çıktısı (kâğıt)'],
      akis: [
        ['0–10', 'Fişsiz karar ağacı', 'Piknik tablosu (14 gün): “İlk hangi soruyu sorarsak grupları en iyi ayırırız?” Gruplar kâğıda ağaç çizer.'],
        ['10–22', 'Orange’da piknik ağacı', 'File (piknik.csv) → Tree → Tree Viewer. Kâğıttaki ağaçla karşılaştır.'],
        ['22–38', 'Öğrenci verisi + değerlendirme', 'Impute → Tree (derinlik 3) → Tree Viewer; Test and Score (Tree + Logistic Regression, 10 katlı çapraz doğrulama) → Confusion Matrix.'],
        ['38–45', 'Aşırı öğrenme deneyi', 'Derinlik sınırını kaldır; “Test on train data” ile “Cross validation” sonuçlarını karşılaştır.'],
        ['45–50', 'Tahmin ve etik', 'Predictions ile hayalî profiller; “Bu model gerçek öğrencileri etiketlerse ne olur?”']
      ],
      adimlar: [
        '<strong>Piknik:</strong> yeni kanvas → File → <code>piknik.csv</code> → <code>piknik</code> sütununun Role’ü <strong>target</strong> → Apply.',
        'File → <strong>Tree</strong> (Model grubu). Tree ayarlarında küçük veri için: <strong>Induce binary tree</strong> işaretini kaldırın; <strong>Min. number of instances in leaves</strong> = 1; <strong>Do not split subsets smaller than</strong> = 2 → Apply.',
        'Tree → <strong>Tree Viewer</strong>. Kök düğüm hangi değişken? Kâğıttaki ağacınızla aynı mı?',
        '<strong>Öğrenci verisi:</strong> önceki .ows dosyasını açın → Impute → <strong>Tree</strong> (Limit the maximal tree depth = 3) → Tree Viewer. Hangi değişkenler üst düğümlerde?',
        'Impute → <strong>Test and Score</strong>; Tree ve <strong>Logistic Regression</strong> widget’larını da Test and Score’a bağlayın → <strong>Cross validation, Number of folds: 10</strong>. CA, Precision, Recall değerlerini not edin.',
        'Test and Score → <strong>Confusion Matrix</strong>. Yanlış sınıflanan hücreye tıklayın → çıkışa <strong>Data Table</strong> bağlayıp bu öğrencilerin özelliklerine bakın.',
        'Aşırı öğrenme: Tree’de derinlik sınırını kaldırın, Min. instances in leaves = 1 yapın; Test and Score’da önce <strong>Test on train data</strong>, sonra <strong>Cross validation</strong> sonucunu karşılaştırın.',
        '<strong>Predictions:</strong> Tree → Predictions; veri girişi olarak elle oluşturduğunuz 3 hayalî profili (Data → <strong>Create Table</strong> ile) bağlayın ve tahminleri yorumlayın.'
      ],
      istemler: [
        { baslik: 'Karar ağacını sade dille açıkla', arac: 'ChatGPT / Gemini', metin: 'Orange’da bir karar ağacı eğittim. Tree Viewer’da kök düğüm "[calisma_saati ≤ 1.6]", ikinci düzeyde "[odev_orani]" var. Bu ağacın nasıl karar verdiğini öğretmenlere 5 cümlede açıkla ve ağacın bu yapısının veri hakkında ne söylediğini, neyi söylemediğini belirt.' },
        { baslik: 'Değerlendirme ölçütlerini yorumla', arac: 'ChatGPT / Gemini', metin: 'Test and Score sonuçlarım: Tree → CA [0.85], Precision [0.85], Recall [0.85]; Logistic Regression → CA [0.91], Precision [0.91], Recall [0.91]. Karışıklık matrisinde gerçekte "Destek Gerekli" olan [22] öğrenci "Başarılı" tahmin edilmiş. Bu sonuçları yorumla: hangi hata türü bu bağlamda daha risklidir ve neden?' },
        { baslik: 'Etik tartışma', arac: 'ChatGPT / Gemini', metin: 'Okulda öğrencilerin çalışma alışkanlıklarından "Destek Gerekli" tahmini yapan bir model kullanılması önerildi. KVKK, MEB YZ etik ilkeleri (insan merkezlilik, şeffaflık, hesap verebilirlik, ayrımcılık yasağı) ve etiketlemenin öğrenci üzerindeki etkisi açısından 3 risk ve her biri için bir önlem yaz. Nihai kararın kimde olması gerektiğini belirt.' }
      ],
      urun: 'Piknik ve öğrenci veri setleri için karar ağaçları, Test and Score tablosu, karışıklık matrisi yorumu ve aşırı öğrenme deney notu (.ows dosyası).',
      notlar: [
        '<strong>Piknik ağacının beklenen yapısı:</strong> Kök = hava. Bulutlu → evet. Güneşli → nem (yüksek → hayır, normal → evet). Yağmurlu → rüzgâr (var → hayır, yok → evet). Sıcaklık sütunu ağaçta yer almaz – “her özellik işe yaramaz” mesajı.',
        'Tree widget’ının varsayılanı ikili (binary) ağaçtır ve küçük alt kümeleri bölmez; 14 satırlık piknik verisinde bu nedenle ayarları değiştirmek gerekir.',
        'Ölçütler: <strong>CA</strong> (sınıflandırma doğruluğu) = doğru tahmin oranı; <strong>Precision</strong> (kesinlik) = “Destek gerekli” dediklerimizin ne kadarı gerçekten öyle; <strong>Recall</strong> (duyarlılık) = gerçekten destek gerekenlerin ne kadarını yakaladık. Eğitimde “destek gereken öğrenciyi kaçırmak” genellikle daha risklidir.',
        'Aşırı öğrenme: “Test on train data” neredeyse %100 verirken çapraz doğrulama daha düşük kalır → model ezberlemiştir.',
        'Bu sentetik veride çalışma saati ve ödev tamamlama oranı en güçlü belirleyicilerdir (veri bu şekilde üretildi); gerçek hayatta durum çok daha karmaşıktır.',
        '<strong>Eğitmen için referans sonuçlar</strong> (Orange kütüphanesiyle doğrulandı; 229 satır, Impute sonrası, 10 katlı çapraz doğrulama): Tree (derinlik 3) CA ≈ 0,85; Logistic Regression CA ≈ 0,91; sınırsız ağaç CA ≈ 0,82 iken aynı ağacın “Test on train data” sonucu ≈ 0,99 → aşırı öğrenme. Derinlik 3 ağacında kök <code>calisma_saati ≤ 1.6</code>, ikinci düzey <code>odev_orani</code>. Rastgele bölmeler nedeniyle sizin değerleriniz birkaç puan farklı çıkabilir.'
      ],
      sorular: [
        ['Piknik ağacında kök düğüm hangi değişkendir ve neden?', 'Hava; grupları en saf biçimde ayıran (bilgi kazancı en yüksek) özelliktir.'],
        ['“Test on train data” yüksek, çapraz doğrulama düşükse ne düşünürsünüz?', 'Aşırı öğrenme (overfitting): model eğitim verisini ezberlemiş, genelleyemiyor.'],
        ['Recall (duyarlılık) neyi ölçer?', 'Gerçekte pozitif olan örneklerin ne kadarının model tarafından yakalandığını.']
      ]
    },

    /* ---------------- 8. DERS ---------------- */
    {
      id: 'g2s8', modul: 'M5', parca: '1/2', kisa: 'Yapay sinir ağları',
      baslik: 'Yapay Sinir Ağları: Nöron, Katman, Ağırlık ve Öğrenme',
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
        ['0–12', 'İnsan nöron', 'Piknik kararı: x1 güneşli (1/0), x2 rüzgârlı (1/0), x3 hafta sonu (1/0); ağırlıklar w1=+2, w2=−3, w3=+2; eşik 2. Toplam ≥ 2 → “Git”. Gruplar 4 durumu hesaplar; sonra ağırlıkları değiştirerek “öğrenme”yi simüle eder.'],
        ['12–20', 'Kavramlar', 'Katmanlar, aktivasyon (ReLU, sigmoid, tanh), ileri yayılım, kayıp, geri yayılım (sezgisel: hatayı geriye doğru dağıtıp ağırlıkları azar azar düzeltme), epoch.'],
        ['20–42', 'Playground görevleri', '5 görev: Gaussian → Circle → XOR → Spiral → Gürültü ve aşırı öğrenme.'],
        ['42–50', 'Toparlama', '“Derin” öğrenme = çok sayıda gizli katman. Yarın: CNN ve STEM uygulamaları.']
      ],
      adimlar: [
        'Nöron hesabı: Güneşli + rüzgârsız + hafta sonu → 2 + 0 + 2 = 4 ≥ 2 → <strong>Git</strong>. Güneşli + rüzgârlı + hafta içi → 2 − 3 + 0 = −1 → <strong>Gitme</strong>. Diğer 2 durumu gruplar hesaplar.',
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
      urun: 'Nöron hesap tablosu ve 5 Playground görevinin tek cümlelik bulguları (grup Padlet’i).',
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
