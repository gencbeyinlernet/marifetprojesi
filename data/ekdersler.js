/* Çizelgeye göre eklenen dersler (45 dakikalık ders saati).
   y_… = programda daha uzun olup çizelgede kısalan konuların yoğunlaştırılmış dersleri
   x_… = çizelgede programdakinden fazla saat verilen konularda aynı alt konuyu derinleştiren uygulama dersleri
   istemlerde { ref: ['g1s5', 0] } = ana plandaki ilgili dersin istemini kullan. */
window.KURS = window.KURS || {}; window.KURS.konusma = window.KURS.konusma || {};
window.KURS.ekDersler = [
  /* ===================== M1 ===================== */
  {
    id: 'x_m1', modul: 'M1', dk: 45, kaynak: ['g1s1'], altKonu: 'Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)',
    kisa: 'Politika belgesinden okul eylem planına',
    baslik: 'Politika Belgesinden Okul Uygulamasına: Eylemler, Etik Düzenlemeler ve Okul YZ Eylem Planı',
    ozet: 'Belgenin öğretmen ve okulları ilgilendiren eylemleri vadeleriyle incelenir; MEB’in YZ etik düzenlemeleri (Etik Kurul Yönergesi, Etik Kılavuz, YAZEK) belgenin hedefleriyle ilişkilendirilir. Gruplar okulları için belgeye dayalı, göstergeli bir YZ eylem planı taslağı hazırlar.',
    kazanimlar: [
      'Politika belgesinin öğretmen ve okulları ilgilendiren eylemlerini hedef ve vadeleriyle analiz eder.',
      'MEB’in YZ etik düzenlemelerini (Etik Kurul Yönergesi, Eğitimde YZ Uygulamaları Etik Kılavuzu, YAZEK) belgenin hedefleriyle ilişkilendirir.',
      'Okulu için hedef–eylem–sorumlu–zaman–gösterge içeren bir YZ eylem planı taslağı hazırlar.'
    ],
    araclar: ['notebooklm', 'yazek', 'meb_yz'],
    materyal: ['Politika belgesi PDF’i (önceki derste NotebookLM’e yüklendi)', 'Okul YZ eylem planı tablosu (aşağıdaki istemle)'],
    akis: [
      ['0–10', 'Belgeden okula', '1. hedef (YZ kültürü) ve öğretmenlere yönelik eylemler; etik düzenlemeler: Etik Kurul Yönergesi (okul YZ etik ekipleri), Etik Kılavuz, YAZEK beyanı.'],
      ['10–35', 'Okul YZ eylem planı atölyesi', 'Gruplar NotebookLM’deki belgeye dayanarak 1 öğretim yılı için 4–5 eylemlik plan tablosu hazırlar; her eylem için YAZEK sorusunu yanıtlar.'],
      ['35–45', 'Paylaşım', 'İki grup planını sunar; tüm planlar Fikir Panosu’na. Ortak çıkarım: “Belge → okul → sınıf” zinciri.']
    ],
    adimlar: [
      'Önceki derste açtığınız NotebookLM not defterine dönün (belge kaynak olarak yüklü olmalı).',
      '“Okul YZ eylem planı” istemini kendi okul türünüze göre çalıştırın.',
      'Her eylemin yanındaki atfa tıklayıp belgede gerçekten karşılığı olup olmadığını kontrol edin; karşılığı olmayanlar “öneri” olarak kalsın.',
      '“Etik düzenlemelerle ilişkilendir” istemiyle her eylem için YAZEK etik beyanı gerekip gerekmeyeceğini değerlendirecek soruları yazın.',
      'Planı Fikir Panosu’ndaki grup sütununa ekleyin; 2 grup 3’er dakikada sunar.'
    ],
    istemler: [
      { baslik: 'Okul YZ eylem planı (belgeye dayalı)', arac: 'NotebookLM', metin: 'Bu belgenin hedef ve eylemlerine dayanarak bir [ortaokul] için bir öğretim yılını kapsayan YZ eylem planı hazırla.\nTablo: Belgedeki hedef | Okulda yapılacak eylem | Sorumlu | Zaman | Başarı göstergesi | Belgedeki atıf.\n4–5 eylem yeterli. Belgeye dayanmayan önerileri "öneri" diye işaretle.' },
      { baslik: 'Etik düzenlemelerle ilişkilendir', arac: 'ChatGPT / Gemini', metin: 'Okul YZ eylem planımızdaki her eylem için, MEB YAZEK etik beyanı gerekip gerekmeyeceğini değerlendirmek üzere şu üç soruyu yanıtlayan bir tablo hazırla: (1) Öğrenci YZ aracıyla doğrudan etkileşiyor mu? (2) Öğrenci verisi veya ürünü YZ’ye veriliyor mu? (3) Ölçme-değerlendirmede YZ kullanılıyor mu? Kesin hukuki hüküm verme; "okul YZ etik ekibine danışılmalı" notunu ekle.\nEylemler: [EYLEMLER]' },
      { ref: ['g1s1', 1] }
    ],
    urun: 'Grubun belgeye dayalı “Okul YZ Eylem Planı” taslağı (4–5 eylem, gösterge ve YAZEK değerlendirmesiyle).',
    notlar: [
      'Çizelgede bu konuya 2 ders saati verilmiştir (programda 1). İlk ders ana plandaki “Politika Belgesi” dersi, bu ders onun uygulamasıdır.',
      'Doğrulanmış bilgiler: 4 hedef, 15 politika, 40 eylem; 17 kısa (0–1 yıl), 10 orta (1–3 yıl), 13 uzun vadeli (3–5 yıl). Yapay Zekâ Uygulamaları Etik Kurulu Yönergesi (Ekim 2025), Eğitimde YZ Uygulamaları Etik Kılavuzu (Ocak 2026), YAZEK (yazek.meb.gov.tr). Güncel metinleri kurs öncesi kontrol edin.',
      'Eylem planı kursun geri kalanında da kullanılabilir: 4–5. günde proje fikri olarak geliştirilebilir.'
    ],
    sorular: [
      ['Okulunuzda YZ etik ekibi hangi düzenlemeye göre kurulur?', 'Yapay Zekâ Uygulamaları Etik Kurulu Yönergesi (Ekim 2025).'],
      ['Bir eylem için YAZEK beyanı gerekip gerekmediğini hangi sorularla değerlendirirsiniz?', 'Öğrenci YZ ile doğrudan etkileşiyor mu, öğrenci verisi/ürünü YZ’ye veriliyor mu, ölçme-değerlendirmede YZ kullanılıyor mu?']
    ]
  },

  /* ===================== M2 ===================== */
  {
    id: 'y_m2a', modul: 'M2', dk: 45, kaynak: ['g1s2', 'g1s3'], altKonu: 'Yapay Zekâ Okuryazarlığı · Araç Seçimi',
    kisa: 'YZ okuryazarlığı ve araç seçimi',
    baslik: 'Yapay Zekâ Okuryazarlığı ve Araç Seçimi (yoğunlaştırılmış)',
    ozet: 'Büyük dil modellerinin çalışma mantığı ve sınırları kısa testlerle deneyimlenir; aynı istem iki araçta karşılaştırılarak gizlilik, yaş sınırı, Türkçe desteği ve maliyet ölçütleriyle araç seçimi yapılır.',
    kazanimlar: [
      'YZ, makine öğrenmesi, derin öğrenme ve üretken YZ ilişkisini; dil modellerinin sonraki token’ı tahmin ederek çalıştığını açıklar.',
      'Halüsinasyon, uydurma kaynak ve önyargı gibi sınırlılıkları testlerle gösterir.',
      'Aynı istemi iki araçta karşılaştırır; gizlilik, yaş sınırı, Türkçe desteği ve maliyet ölçütleriyle araç seçer.'
    ],
    araclar: ['chatgpt', 'gemini', 'copilot', 'tokenizer', 'perplexity'],
    materyal: ['YZ sınırları gözlem formu (Dosyalar → Kartlar)', 'Paylaşımlı araç seçim matrisi (E-Tablolar)'],
    akis: [
      ['0–8', 'Kavramlar', 'YZ ⊃ ML ⊃ DL ⊃ üretken YZ; dil modeli = sonraki token tahmini (Tokenizer demosu); halüsinasyon.'],
      ['8–25', 'Sınır testleri (çiftler)', 'Halüsinasyon, uydurma kaynak ve mantık testi iki farklı araçta; gözlem formuna kayıt.'],
      ['25–38', 'Araç seçimi', 'Aynı öğretim istemi iki araçta + 5 ölçütlü rubrik; bir aracın veri kullanım ayarı ve yaş sınırı resmî sayfadan bulunur.'],
      ['38–45', 'Araç seçim matrisi', 'Bulgular ortak matrise; “YZ’ye ne zaman güvenmemeliyim?” listesi.']
    ],
    adimlar: [
      'Tokenizer sayfasına bir Türkçe ve bir İngilizce cümle yazın; token sayılarını karşılaştırın.',
      'Çiftinizle “Halüsinasyon testi”, “Uydurma kaynak testi” ve “Mantık testi”ni iki farklı araçta çalıştırın; DOI’leri doi.org’da açın.',
      'Gözlem formuna her test için “Ne bekledim / Ne oldu / Ders” yazın.',
      '“Karşılaştırma istemi”ni kendi branşınıza uyarlayıp iki araçta çalıştırın; doğruluk, Türkçe, pedagojik uygunluk, biçim ve kaynak ölçütleriyle 1–5 puan verin.',
      'Kullandığınız bir aracın veri kullanım ayarını ve yaş sınırını resmî yardım sayfasından bulun.',
      'Bulgularınızı paylaşımlı araç seçim matrisine ekleyin.'
    ],
    istemler: [{ ref: ['g1s2', 0] }, { ref: ['g1s2', 1] }, { ref: ['g1s2', 2] }, { ref: ['g1s3', 0] }, { ref: ['g1s3', 2] }],
    urun: 'Doldurulmuş YZ sınırları gözlem formu ve ortak araç seçim matrisine eklenen satırlar.',
    notlar: [
      'Çizelgede bu konuya 2 ders saati verilmiştir (programda 3). Bu ders “YZ Okuryazarlığı” ve “Araç Seçimi” alt konularını birleştirir; ikinci ders ana plandaki “Prompt Mühendisliği” dersidir.',
      'Mantık testinin doğru cevabı: 12 kız, 16 erkek → 6 + 4 = 10 gözlüklü.',
      'Yaş sınırı örnekleri (kontrol edin): ChatGPT 13 yaş alt sınırı ve 18 yaş altına veli izni; Claude tüketici kullanımı 18+.',
      'Süre yetmezse önyargı testini ev görevi olarak bırakın; kaynak testini mutlaka yapın.'
    ],
    sorular: [
      ['Halüsinasyon nedir?', 'YZ’nin gerçekte olmayan bilgi/kaynağı emin bir dille gerçekmiş gibi sunması.'],
      ['Öğrencilerle bir aracı kullanmadan önce hangi üç ölçüte bakarsınız?', 'Yaş sınırı/kullanım koşulları, veri gizliliği ayarları, MEB etik düzenlemeleri (YAZEK).']
    ]
  },

  /* ===================== M3 ===================== */
  {
    id: 'y_m3a', modul: 'M3', dk: 45, kaynak: ['g1s5', 'g1s6'], altKonu: 'Görsel Üretimi (Afiş, İnfografik, Kavram Kartı)',
    kisa: 'Görsel üretimi: afiş, infografik, kavram kartı',
    baslik: 'Üretken YZ ile Görsel Üretimi: Afiş, İnfografik ve Kavram Kartı (yoğunlaştırılmış)',
    ozet: 'Görsel istem anatomisi öğrenilir; gruplar istasyon yöntemiyle aynı temada afiş, infografik ve kavram kartı üretir, Canva’da tamamlayıp Fikir Panosu’na yükler.',
    kazanimlar: [
      'Görsel istem ögelerini (özne, eylem, ortam, stil, kompozisyon, ışık/renk, oran, hariç tutulanlar) kullanarak istem yazar.',
      'Grup temasında afiş, infografik veya kavram kartı üretir; metinleri tasarım aracında ekler ve bilgileri resmî kaynaktan doğrular.',
      'Görsel tasarım ve erişilebilirlik ilkelerini (okunabilirlik, kontrast, alternatif metin) uygular.'
    ],
    araclar: ['gemini', 'chatgpt', 'designer', 'canva', 'napkin'],
    materyal: ['Görsel istem anatomisi kartı (Dosyalar → Kartlar)', 'Grup temaları'],
    akis: [
      ['0–8', 'Görsel istem anatomisi', 'İyi/kötü istem karşılaştırması; “görselde yazı olmasın, metni Canva’da ekleyin” kuralı.'],
      ['8–35', 'Ürün istasyonları', 'Gruplar: 1–2 afiş (Gemini/Designer + Canva), 3 infografik (LLM iskeleti → doğrulama → Napkin), 4 kavram kartı (Frayer tablosu → Canva).'],
      ['35–45', 'Tamamla ve paylaş', 'Canva’da başlık/logo/kaynak; alternatif metin; Fikir Panosu’na “YZ ile üretildi” notuyla yükleme.']
    ],
    adimlar: [
      'Görsel istem anatomisi kartını inceleyin; grubunuzun ürün türünü öğrenin (afiş, infografik veya kavram kartı).',
      '<strong>Afiş:</strong> “Afiş içerik planı” istemiyle slogan ve görsel istem alın → Gemini veya Designer’da görsel üretin → Canva’da başlık, slogan ve logo ekleyin.',
      '<strong>İnfografik:</strong> “İnfografik içerik iskeleti” istemini çalıştırın → [KONTROL ET] işaretli bilgileri resmî kaynakta doğrulayın → metni Napkin’e yapıştırıp görsel üretin.',
      '<strong>Kavram kartı:</strong> “Frayer kavram tablosu (CSV)” istemiyle tabloyu alın → Canva’da 4 kart tasarlayın.',
      'Ürününüz için 2 cümlelik alternatif metin yazın.',
      'Ürünü Fikir Panosu’na kullandığınız araç ve “YZ ile üretildi” notuyla yükleyin.'
    ],
    istemler: [{ ref: ['g1s5', 0] }, { ref: ['g1s5', 1] }, { ref: ['g1s6', 0] }, { ref: ['g1s6', 2] }, { ref: ['g1s5', 5] }],
    urun: 'Grup temasında bir afiş, bir infografik veya kavram kartı seti (Fikir Panosu’nda, alternatif metinli).',
    notlar: [
      'Çizelgede “Üretken YZ ile Eğitim Materyalleri ve İçerik Üretimi” konusuna 2 ders saati verilmiştir (programda 6). Bu iki ders, programdaki dört alt konunun hepsine istasyon yöntemiyle değinir; ayrıntılı dersler ana planda 1. gün 5–8 ve 2. gün 1–2. derslerdir.',
      'Ücretsiz görsel kotaları sınırlıdır; her grupta tek kişi üretim yapsın, diğerleri istem ve Canva’ya odaklansın.',
      'Türkçe metni görselin içine yazdırmayın; tasarım aracında ekleyin.'
    ],
    sorular: [
      ['Görsel istemin temel ögelerinden beşini sayın.', 'Özne, eylem, ortam, stil, kompozisyon/açı, ışık/renk, oran, hariç tutulanlar.'],
      ['İnfografikteki bir istatistiği yayımlamadan önce ne yaparsınız?', 'Resmî/birincil kaynaktan doğrular ve kaynağı yazarım.']
    ]
  },
  {
    id: 'y_m3b', modul: 'M3', dk: 45, kaynak: ['g1s7', 'g1s8', 'g2s1', 'g2s2'], altKonu: 'Metin/Görselden Video ve Animasyon Hazırlama (Avatar, Altyazı, Senaryo) · Metinden Sese Dönüştürme/Müzik Üretimi · Yapay Zekâ Destekli İçerik İş Akışı ve Portfolyo',
    kisa: 'Video, animasyon, ses ve portfolyo',
    baslik: 'Üretken YZ ile Video, Animasyon, Ses ve Portfolyo (yoğunlaştırılmış)',
    ozet: 'Gruplar istasyonlarda senaryo ve altyazılı kısa video, avatar klibi, seslendirme/müzik ve kısa animasyon üretir; ürünler “Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışıyla grup portfolyosunda birleştirilir.',
    kazanimlar: [
      'YZ ile senaryo yazar; metin/görselden kısa video, avatar klibi veya animasyon hazırlar ve altyazıyı düzeltir.',
      'Metinden sese dönüştürme ve müzik üretimi araçlarını kullanım koşullarını gözeterek uygular.',
      'Farklı araçların çıktılarını iş akışıyla birleştirir; YZ kullanım beyanı içeren grup portfolyosu oluşturur.'
    ],
    araclar: ['clipchamp', 'heygen', 'adobeexpress', 'elevenlabs', 'suno', 'chatgpt'],
    materyal: ['Önceki dersin görselleri', 'Kulaklıklar', 'Eğitmenin B planı örnek klipleri'],
    akis: [
      ['0–5', 'İş akışı', '“Planla → Üret → Doğrula → Düzenle → Paylaş”; insan döngüde ilkesi.'],
      ['5–30', 'Üretim istasyonları', 'Grup 1: senaryo + Clipchamp video + otomatik altyazı · Grup 2: avatar klibi (HeyGen) · Grup 3: seslendirme (ElevenLabs/Clipchamp) + jingle (Suno) · Grup 4: Adobe Express “Sesten animasyon”.'],
      ['30–40', 'Portfolyo', 'Grup Fikir Panosu’nda ürünler + “Üretim süreci” tablosu + YZ kullanım beyanı.'],
      ['40–45', 'Galeri yürüyüşü', 'Her grup bir başka grubun portfolyosuna doğrulama kontrol listesiyle bir geri bildirim yazar.']
    ],
    adimlar: [
      '<strong>Video:</strong> “Senaryo + storyboard” istemiyle 45–60 sn senaryo yazın → Clipchamp’ta görselleri dizip metinden konuşma ekleyin → otomatik altyazıyı Türkçe açıp düzeltin.',
      '<strong>Avatar:</strong> “Avatar metni” istemiyle metni hazırlayın → HeyGen’de hazır bir avatar ve Türkçe ses seçin (kendi yüzünüzü kullanmayın).',
      '<strong>Ses ve müzik:</strong> Senaryoyu ElevenLabs veya Clipchamp ile seslendirin; “Jingle” istemiyle söz yazıp Suno’da 15 sn’lik jingle üretin.',
      '<strong>Animasyon:</strong> “Karakter monoloğu” istemiyle metin yazın → Adobe Express “Sesten animasyon” ile karakteri konuşturun.',
      'Ürünleri grup Fikir Panosu’na yükleyin; “Üretim süreci belgesi” ve “YZ kullanım beyanı” istemleriyle portfolyoyu tamamlayın.',
      'Başka bir grubun portfolyosunu doğruluk, erişilebilirlik (altyazı), telif ve kişisel veri açısından kontrol edip bir yorum yazın.'
    ],
    istemler: [{ ref: ['g1s7', 0] }, { ref: ['g1s8', 0] }, { ref: ['g1s8', 1] }, { ref: ['g2s1', 4] }, { ref: ['g2s2', 0] }, { ref: ['g2s2', 1] }],
    urun: 'Grup portfolyosu: en az bir video/avatar/animasyon ürünü, bir ses ürünü, üretim süreci tablosu ve YZ kullanım beyanı.',
    notlar: [
      'Video ve avatar araçlarının ücretsiz kotaları çok sınırlıdır; B planı örnek kliplerinizi hazır tutun.',
      'Ses klonlama ve kendi yüzüyle avatar biyometrik veri işler; kursta yapılmaz. Öğrenci görüntüsü/sesi asla kullanılmaz.',
      'Suno ve ElevenLabs ücretsiz planlarında ticari olmayan kullanım/atıf koşulları vardır.',
      'Ayrıntılı dersler: ana plan 1. gün 7–8. dersler (video, avatar) ve 2. gün 1–2. dersler (ses, portfolyo).'
    ],
    sorular: [
      ['Otomatik altyazı neden insan tarafından kontrol edilmelidir?', 'Yazım, özel isim ve zamanlama hataları olabilir; erişilebilirlik için doğru olmalıdır.'],
      ['“İnsan döngüde” ilkesi içerik üretiminde ne demektir?', 'YZ çıktısının yayımlanmadan önce insan tarafından doğrulanması, düzenlenmesi ve sorumluluğunun üstlenilmesi.']
    ]
  },

  /* ===================== M4 ===================== */
  {
    id: 'x_ml1', modul: 'M4', dk: 45, kaynak: ['g2s4', 'g2s5'], altKonu: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı',
    kisa: 'Teachable Machine: ses ve poz modelleri',
    baslik: 'Teachable Machine ile Ses ve Poz Sınıflandırma Modelleri',
    ozet: 'Görüntüden sonra farklı veri türleriyle sınıflandırma denenir: ses projesinde arka plan gürültüsü sınıfının işlevi, poz projesinde vücut noktalarıyla sınıflandırma öğrenilir; sınıfta kullanım fikirleri ve gizlilik önlemleri tasarlanır.',
    kazanimlar: [
      'Teachable Machine ile ses ve poz verisinden sınıflandırma modeli eğitir.',
      'Ses projesinde “arka plan gürültüsü” sınıfının ve yeterli örnek sayısının önemini açıklar.',
      'Ses/poz modellerinin derste kullanım fikirlerini tasarlar ve kişisel veri risklerini değerlendirir.'
    ],
    araclar: ['teachable', 'chatgpt'],
    materyal: ['Mikrofon/kulaklık', 'Web kamerası', 'Sessiz bir köşe (ses kaydı için)'],
    akis: [
      ['0–5', 'Görüntüden sese ve poza', 'Aynı sınıflandırma mantığı, farklı veri: ses (spektrogram), poz (vücut noktaları).'],
      ['5–22', 'Ses projesi', 'Audio Project: önce Background Noise (en az 20 örnek), sonra iki sınıf (ör. alkış, şıklatma; en az 8’er örnek) → eğit → dene.'],
      ['22–35', 'Poz projesi', 'Pose Project: “dik oturuş / kambur oturuş” → eğit → dene; hatalı tahminlerin nedenleri.'],
      ['35–45', 'Sınıfta kullanım ve gizlilik', 'Branşa göre kullanım fikri; öğrencinin sesi/görüntüsü kişisel veridir: önlemler.']
    ],
    adimlar: [
      '<a href="https://teachablemachine.withgoogle.com/train" target="_blank" rel="noopener">Teachable Machine</a> → <strong>Audio Project</strong>.',
      '<strong>Background Noise</strong> sınıfına sessiz ortamda en az 20 örnek (1’er sn) kaydedin.',
      'İki sınıf ekleyin (ör. “Alkış”, “Şıklatma”) ve her birine en az 8 örnek kaydedin → <strong>Train Model</strong> → Preview’da deneyin.',
      'Arka plan sınıfını silerseniz ya da az örnek verirseniz ne olur? Bir deneme yapın.',
      '<strong>Pose Project</strong> açın → “Dik oturuş” ve “Kambur oturuş” sınıflarına webcam ile örnek toplayın → eğitip deneyin.',
      '“Ses modeli sınıf etkinliği” veya “Poz modeli etkinliği” istemiyle branşınıza uygun bir etkinlik taslağı alın; “Gizlilik kontrolü” istemiyle önlemleri yazın.'
    ],
    istemler: [
      { baslik: 'Ses modeli sınıf etkinliği', arac: 'ChatGPT / Gemini', metin: '[3. sınıf müzik] dersinde ritim aletlerini (davul, zil, marakas) sesinden tanıyan bir Teachable Machine ses modeli etkinliği planla: 40 dk, öğrencilerin veri topladığı, modeli test ettiği ve hatalarını tartıştığı adımlar olsun. Öğrencilerin kendi seslerinin kaydedilmemesi için önlem ekle.' },
      { baslik: 'Poz modeli etkinliği', arac: 'ChatGPT / Gemini', metin: '[Beden eğitimi] dersinde doğru ve yanlış duruşu (ör. plank) ayırt eden bir Teachable Machine poz modeli etkinliği planla. Görüntülerin kaydedilmemesi, yalnızca tarayıcıda işlenmesi ve gönüllülük için önlemleri yaz.' },
      { baslik: 'Gizlilik kontrolü', arac: 'ChatGPT / Gemini', metin: 'Öğrencilerin sesini veya görüntüsünü kullanan bir sınıflandırma etkinliği için KVKK ve MEB YZ etik ilkeleri açısından alınması gereken 6 önlemi madde madde yaz (veri minimizasyonu, kayıt yapmama, veli bilgilendirmesi, YAZEK değerlendirmesi dahil).' }
    ],
    urun: 'Çalışan bir ses ve bir poz modeli denemesi; branşa uygun etkinlik taslağı ve gizlilik önlemleri listesi.',
    notlar: [
      'Ses projesinde “Background Noise” sınıfı zorunludur ve en az 20 örnek ister; diğer sınıflar en az 8 örnek ister. Poz projesi vücut noktalarını kullanır.',
      'Bu ders çizelgede “Makine Öğrenmesi” konusuna programdakinden fazla saat verilmesi nedeniyle eklenmiştir ve programdaki “Teachable Machine ile örnek bir sınıflandırma modeli” alt konusunu derinleştirir.',
      'Kursiyerler yetişkindir ve kendi rızalarıyla deneme yapar; öğrencilerle uygulamada ses/görüntü kişisel veridir.',
      'Bu sitedeki Model Test Sayfası yalnızca görüntü modelleriyle çalışır.'
    ],
    sorular: [
      ['Ses projesinde “Background Noise” sınıfı neden gereklidir?', 'Ortamda sınıflardan hiçbiri yokken modelin yanlış bir sınıf tahmin etmesini önlemek için.'],
      ['Poz modeli görüntüdeki hangi bilgiyi kullanır?', 'Vücudun eklem/nokta konumlarını (poz noktaları).']
    ]
  },
  {
    id: 'x_ml2', modul: 'M4', dk: 45, kaynak: ['g2s3', 'g2s6'], altKonu: 'Problem Türleri ve Temel Veri Ön İşleme',
    kisa: 'Veri analitiği uygulaması',
    baslik: 'Veri Analitiği Uygulaması: Anketle Veri Toplama, Ön İşleme ve Grafik',
    ozet: 'Kursiyerler kendi aralarında anonim bir mini anketle gerçek veri toplar; yanıtları E-Tablolar’da temizler (tutarsız yazım, boş değer), pivot tabloyla özetler ve grafikle bulgu yazar.',
    kazanimlar: [
      'Veri analitiği döngüsünü (soru → veri → temizlik → analiz → görselleştirme → karar) açıklar.',
      'Google Formlar ile kişisel veri toplamayan anonim bir anket tasarlar ve uygular.',
      'Toplanan veriyi E-Tablolar’da temizler, pivot tabloyla özetler ve grafikle yorumlar.'
    ],
    araclar: ['forms', 'sheets', 'chatgpt'],
    materyal: ['Kursiyerlerin telefon veya bilgisayarları', 'Eğitmenin hazırladığı anket bağlantısı (QR)'],
    akis: [
      ['0–8', 'Veri analitiği döngüsü', 'Soru → veri → temizlik → analiz → görselleştirme → karar; anonimlik ilkesi.'],
      ['8–18', 'Veri toplama', 'Kursiyerler 5 soruluk anonim anketi yanıtlar (ör. YZ kullanım sıklığı, en çok kullanılan araç, branş alanı, kıdem aralığı).'],
      ['18–33', 'Ön işleme ve özet', 'Yanıtlar E-Tablolar’a; tutarsız yazımlar (“chatgpt”, “Chat GPT”) birleştirilir, boşlar ele alınır; pivot tablo.'],
      ['33–45', 'Grafik ve yorum', 'Grafik + bulgu cümlesi; “Bu veriyle hangi ML problemi kurulabilir?”']
    ],
    adimlar: [
      'Eğitmenin paylaştığı anonim anketi yanıtlayın (ad, okul, e-posta istenmez).',
      'Yanıtlar e-tablosunu açın (Formlar → Yanıtlar → E-Tablolar’da göster) ve bir kopyasıyla çalışın.',
      '“En çok kullanılan araç” sütununda aynı aracın farklı yazımlarını tek biçime getirin (Düzenle → Bul ve değiştir).',
      'Boş hücreleri sayın ve nasıl ele alacağınıza karar verin; kararı not edin.',
      '<strong>Ekle → Pivot tablo</strong>: satırlara araç adını, değerlere yanıt sayısını koyun.',
      'Pivot tablodan bir grafik oluşturun ve bir bulgu cümlesi yazın; “Bu veriyle hangi ML problemi kurulabilir, hangi etik risk var?” sorusunu yanıtlayın.'
    ],
    istemler: [
      { baslik: 'Anonim anket tasarımı', arac: 'ChatGPT / Gemini → Google Formlar', metin: 'Öğretmenlerin yapay zekâ kullanım alışkanlıklarını anlamak için kişisel veri toplamayan 5 soruluk anonim bir anket hazırla: kullanım sıklığı (çoktan seçmeli), en çok kullanılan araç (kısa yanıt), kullanım amacı (onay kutuları), branş alanı (geniş kategoriler), kıdem aralığı (aralıklar). Ad, okul, e-posta sorma. Google Formlar’a aktarılacak biçimde ver.' },
      { baslik: 'Veri temizleme kuralları', arac: 'ChatGPT / Gemini', metin: 'Bir anketin "en çok kullanılan araç" sütununda şu yanıtlar var: [YANITLAR]. Aynı aracı farklı yazan yanıtları birleştirmek için bir eşleştirme tablosu (yanıt → standart ad) öner; emin olmadığın yanıtları "belirsiz" diye işaretle.' },
      { baslik: 'Grafiği yorumla', arac: 'ChatGPT / Gemini', metin: 'Pivot tablomun özeti: [ÖZET]. Bu tablodan çıkarılabilecek 3 bulguyu ve örneklem küçük olduğu için çıkarılamayacak 2 genellemeyi yaz. Bu veriyle kurulabilecek bir makine öğrenmesi problemi ve olası etik riskini öner.' }
    ],
    urun: 'Temizlenmiş anket verisi, pivot tablo, grafik ve bulgu cümlesi (Fikir Panosu).',
    notlar: [
      'Anketi kurstan önce Google Formlar’da hazırlayın ve QR kodunu yansıtın; yanıt toplamak için oturum açmayı zorunlu tutmayın, e-posta toplamayın.',
      'Az sayıda yanıtla genelleme yapılamayacağını vurgulayın (örneklem büyüklüğü).',
      'Bu ders çizelgede “Makine Öğrenmesi, Veri Analitiği ve Uygulamaları” konusuna 3 blok verilen şubelerde, programdaki “temel veri ön işleme” alt konusunu gerçek veriyle derinleştirir.'
    ],
    sorular: [
      ['Veri analitiği döngüsünün adımları nelerdir?', 'Soru, veri toplama, temizlik/ön işleme, analiz, görselleştirme, karar.'],
      ['Aynı aracın farklı yazılması (ör. “chatgpt”, “Chat GPT”) hangi veri sorunudur?', 'Tutarsız yazım (tutarlılık sorunu); ön işlemede standartlaştırılır.']
    ]
  },
  {
    id: 'x_ml3', modul: 'M4', dk: 45, kaynak: ['g2s3', 'g2s4', 'g2s5'], altKonu: 'Problem Türleri ve Temel Veri Ön İşleme · Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı',
    kisa: 'Branşta ML etkinliği tasarımı',
    baslik: 'Kendi Branşında Makine Öğrenmesi Etkinliği Tasarımı',
    ozet: 'Kursiyerler makine öğrenmesi problem türlerini ve Teachable Machine uygulamasını kendi branşlarında bir öğrenci etkinliğine dönüştürür; etkinliğe veri toplama, ön işleme, eğitim, test ve etik adımlarını yerleştirip akran değerlendirmesiyle iyileştirir.',
    kazanimlar: [
      'ML problem türlerini ve işlem basamaklarını kendi branşında bir öğrenci etkinliğine dönüştürür.',
      'Etkinliğe veri toplama, ön işleme, eğitim, test ve etik (kişisel veri) adımlarını yerleştirir.',
      'Akran değerlendirmesiyle etkinliğini iyileştirir.'
    ],
    araclar: ['teachable', 'chatgpt'],
    materyal: ['ML Problem Kanvası (Dosyalar → Kartlar)', 'Etkinlik kontrol listesi (aşağıda)'],
    akis: [
      ['0–5', 'Örnek etkinlik', 'Bir branş örneği: fen – yaprak türü sınıflandırma; Türkçe – duygu (olumlu/olumsuz) cümle sınıflandırma (fişsiz).'],
      ['5–25', 'Etkinlik tasarımı (çiftler)', 'ML Problem Kanvası + 40 dk’lık etkinlik akışı; istemle taslak, insan düzenlemesi.'],
      ['25–38', 'Akran değerlendirmesi', 'Kontrol listesi: problem türü doğru mu, veri nasıl toplanıyor, test var mı, kişisel veri yok mu, öğrenci neyi öğreniyor?'],
      ['38–45', 'Paylaşım', 'Etkinlikler Fikir Panosu’na; 2 örnek sınıfa sunulur.']
    ],
    adimlar: [
      'Branşınızda makine öğrenmesiyle gösterilebilecek bir problem seçin (sınıflandırma, regresyon veya kümeleme).',
      'ML Problem Kanvası’nı doldurun: girdi, çıktı/etiket, veri kaynağı, ön işleme, başarı ölçütü, etik risk.',
      '“Branşta ML etkinliği” istemiyle 40 dakikalık etkinlik taslağı alın; süreleri ve sınıf koşullarını kendinize göre düzenleyin.',
      'Etkinliğinizi başka bir çiftle değiştirin ve kontrol listesiyle değerlendirin: problem türü doğru mu, test adımı var mı, kişisel veri kullanılmıyor mu?',
      'Geri bildirime göre düzenleyip Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Branşta ML etkinliği', arac: 'ChatGPT / Gemini', metin: '[7. sınıf fen bilimleri] dersinde makine öğrenmesini öğreten 40 dakikalık bir öğrenci etkinliği tasarla. Konu: "[canlıların sınıflandırılması]". Etkinlikte: problem türü (sınıflandırma/regresyon/kümeleme), öğrencilerin veri toplama ve temizleme adımı, Teachable Machine ile model eğitimi, eğitimde kullanılmamış örneklerle test ve "model neden yanıldı?" tartışması olsun. Öğrenci yüzü/sesi ve kişisel veri kullanılmasın. Dakika dakika akış ver.' },
      { baslik: 'Etkinliği farklılaştır', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki ML etkinliği için (1) bilgisayar erişimi olmayan sınıf için fişsiz bir sürüm, (2) hızlı öğrenciler için ek görev, (3) desteğe ihtiyaç duyan öğrenciler için adım adım yönerge kartı öner.\nEtkinlik: [ETKİNLİK]' }
    ],
    urun: 'Branşa özgü, akran değerlendirmesiyle iyileştirilmiş 40 dakikalık ML öğrenci etkinliği (Fikir Panosu).',
    notlar: [
      'Kontrol listesi: (1) Problem türü doğru adlandırılmış mı? (2) Veri öğrenciler tarafından toplanıyor ve çeşitli mi? (3) Ön işleme kararı var mı? (4) Eğitimde kullanılmayan örneklerle test var mı? (5) Kişisel veri (yüz, ses, ad) yok mu? (6) Öğrencinin öğrendiği kavram açık mı?',
      'Bu ders çizelgede bu konuya 3 blok verilen şubelerde son derstir; Orange dersine geçmeden önce ML kavramlarını öğretmen gözüyle pekiştirir.'
    ],
    sorular: [
      ['Etkinliğinizdeki problem hangi türdür, neden?', 'Kendi etkinliğine göre: kategori tahmin ediliyorsa sınıflandırma, sayı tahmin ediliyorsa regresyon, etiketsiz gruplama varsa kümeleme.'],
      ['Etkinliğinizde modelin genelleyip genellemediğini nasıl sınıyorsunuz?', 'Eğitimde kullanılmamış örneklerle test ederek.']
    ]
  },

  /* ===================== M7 ===================== */
  {
    id: 'x_etik1', modul: 'M7', dk: 45, kaynak: ['g3s8'], altKonu: 'Yetişkinlerde Öğrenme İlkeleri, İletişim, Motivasyon ve YZ Entegreli Yenilikçi Ders Tasarımı',
    kisa: 'Yetişkinlerle iletişim ve motivasyon uygulaması',
    baslik: 'Yetişkinlerle İletişim ve Motivasyon Uygulamaları: Zor Durumlar ve Geri Bildirim',
    ozet: 'Eğitim oturumlarında sık karşılaşılan zor durumlar (dirençli, sessiz, baskın katılımcı; teknik aksaklık) üçlü rol oyunlarıyla çalışılır; etkin dinleme, ben dili, ARCS ve SBI geri bildirimi uygulanır.',
    kazanimlar: [
      'Eğitim oturumundaki zor durumlara etkin dinleme ve ben diliyle yanıt verir.',
      'ARCS modeline göre katılımcı motivasyonunu artıracak bir strateji seçer.',
      'Gözlemci olarak SBI (Durum – Davranış – Etki) modeliyle yapıcı geri bildirim verir.'
    ],
    araclar: ['chatgpt'],
    materyal: ['4 zor durum kartı (istemle üretilebilir veya aşağıdaki örnekler)', 'Gözlemci formu: Dinledi mi? Ben dili? Çözüm? SBI notu'],
    akis: [
      ['0–8', 'Zor durumlar', '4 kart: “YZ gereksiz” diyen dirençli katılımcı, hiç konuşmayan katılımcı, sözü bırakmayan katılımcı, internet kesintisi.'],
      ['8–33', 'Üçlü rol oyunları', 'Eğitici – katılımcı – gözlemci; her tur 6 dk canlandırma + 2 dk SBI geri bildirimi; 3 tur, roller döner.'],
      ['33–45', 'Eğiticinin zor durum rehberi', 'Gruplar en etkili cümleleri ve stratejileri Fikir Panosu’nda ortak rehbere yazar; ARCS ile ilişkilendirir.']
    ],
    adimlar: [
      'Üçlü gruplar oluşturun: eğitici, katılımcı, gözlemci.',
      'Bir zor durum kartı seçin; “katılımcı” kartta yazan davranışı canlandırsın, “eğitici” etkin dinleme ve ben diliyle yanıt versin (6 dk).',
      'Gözlemci, SBI modeliyle 2 dakikalık geri bildirim versin: hangi durumda, hangi davranış, nasıl bir etki.',
      'Rolleri değiştirip iki tur daha yapın.',
      'En işe yarayan 3 cümleyi ve stratejiyi Fikir Panosu’ndaki “Eğiticinin zor durum rehberi”ne yazın; her birinin ARCS’in hangi bileşenine (Dikkat, Uygunluk, Güven, Doyum) hizmet ettiğini belirtin.'
    ],
    istemler: [
      { baslik: 'Zor durum kartları', arac: 'ChatGPT / Gemini', metin: 'Öğretmenlere yapay zekâ eğitimi veren bir eğitici için 4 rol oyunu kartı hazırla: (1) "YZ gereksiz, işimizi elimizden alacak" diyen dirençli katılımcı, (2) hiç konuşmayan katılımcı, (3) sözü bırakmayan katılımcı, (4) internet kesildiğinde sabırsızlanan grup. Her kart: durumun kısa tanımı, katılımcı rolündeki kişinin söyleyeceği 2 cümle, eğiticiden beklenen davranışlar (etkin dinleme, ben dili, yönlendirme).' },
      { ref: ['g3s8', 2] },
      { ref: ['g3s8', 4] }
    ],
    urun: 'Sınıfın ortak “Eğiticinin zor durum rehberi” (Fikir Panosu) ve her kursiyer için en az bir SBI geri bildirimi.',
    notlar: [
      'Etkin dinleme: yansıtma (“Şunu söylüyorsunuz…”), özetleme, açık uçlu soru. Ben dili: “Ben … gördüğümde … hissediyorum, çünkü …”.',
      'Dirençli katılımcıyla tartışmaya girmeyin; endişeyi kabul edin, kısa bir deneyim yaşatın (“5 dakikada bir sınav sorusu ürettirelim, sonra değerlendirin”).',
      'Bu ders çizelgede “Etik, Veri Güvenliği ve Yetişkin Eğitimi Pedagojisi” konusuna programdakinden fazla saat verildiği için eklenmiştir ve programdaki “İletişim, Motivasyon” alt konusunu uygulamalı derinleştirir.'
    ],
    sorular: [
      ['Etkin dinlemenin iki tekniğini sayın.', 'Yansıtma, özetleme, açık uçlu soru sorma.'],
      ['SBI geri bildiriminin üç ögesi nedir?', 'Durum, Davranış, Etki.']
    ]
  },
  {
    id: 'x_etik2', modul: 'M7', dk: 45, kaynak: ['g3s8'], altKonu: 'Yetişkinlerde Öğrenme İlkeleri, İletişim, Motivasyon ve YZ Entegreli Yenilikçi Ders Tasarımı',
    kisa: 'YZ entegreli ders tasarımı atölyesi',
    baslik: 'YZ Entegreli Yenilikçi Ders Tasarımı Atölyesi: Mikro Öğretim ve Akran Değerlendirmesi',
    ozet: 'Kursiyerler AIAS ve SAMR ile tasarladıkları YZ entegreli dersin bir bölümünü 5 dakikalık mikro öğretimle uygular; öğrenci YZ kullanım kuralı ve değerlendirme planını netleştirir, rubrikle akran değerlendirmesi yapar.',
    kazanimlar: [
      'YZ entegreli dersinin bir bölümünü 5 dakikalık mikro öğretimle uygular.',
      'Öğrencinin YZ kullanım düzeyini (AIAS) ve kullanım kuralını açıkça ifade eder.',
      'Akranının mikro öğretimini rubrikle değerlendirir ve dersini geri bildirime göre düzenler.'
    ],
    araclar: ['chatgpt', 'gemini'],
    materyal: ['Önceki derste hazırlanan YZ entegreli ders/oturum planı', 'Mikro öğretim rubriği (aşağıdaki istemle)'],
    akis: [
      ['0–5', 'Yönerge', 'Gruplar 4–5 kişi; her kişi 5 dk mikro öğretim + 2 dk geri bildirim; rubrik.'],
      ['5–35', 'Mikro öğretim turları', 'Her kursiyer dersinin YZ’nin kullanıldığı bölümünü uygular; diğerleri öğrenci rolünde.'],
      ['35–45', 'Revizyon ve kontrol', 'Geri bildirime göre plan düzenlenir; YAZEK etik beyanı gerekip gerekmediği kontrol edilir; Fikir Panosu’na yükleme.']
    ],
    adimlar: [
      'Önceki derste hazırladığınız ders planından YZ’nin kullanıldığı 5 dakikalık bölümü seçin.',
      'Öğrencilere söyleyeceğiniz YZ kullanım kuralını tek cümleyle yazın (ör. “Bu görevde YZ’yi yalnızca fikir üretmek için kullanabilirsiniz; son metni kendiniz yazacaksınız.”).',
      'Grubunuzda 5 dakikalık mikro öğretiminizi yapın; diğerleri öğrenci rolünde olsun.',
      'Arkadaşlarınız “Mikro öğretim rubriği”yle değerlendirip SBI ile 2 dakikalık geri bildirim versin.',
      'Planınızı düzenleyin; YAZEK etik beyanı gerekip gerekmediğini not edip Fikir Panosu’na yükleyin.'
    ],
    istemler: [
      { baslik: 'Mikro öğretim rubriği', arac: 'ChatGPT / Gemini', metin: 'YZ entegreli bir dersin 5 dakikalık mikro öğretim uygulaması için 5 ölçütlü bir rubrik hazırla (1–4 puan): öğrenme hedefinin açıklığı, YZ’nin pedagojik gerekçesi (SAMR), öğrencinin YZ kullanım kuralının açıklığı (AIAS düzeyi), öğrenci etkinliği ve etkileşim, değerlendirme ve etik (kişisel veri, doğrulama). Her düzey için gözlenebilir davranış yaz.' },
      { baslik: 'Öğrenci YZ kullanım kuralı', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki görev için AIAS ölçeğinde [3. düzey: YZ ile iş birliği] seçtim. Öğrencilere verilecek, tek cümlelik açık bir YZ kullanım kuralı, öğrencinin YZ kullanımını nasıl beyan edeceğine dair kısa bir şablon ve süreç odaklı değerlendirme için 3 kanıt önerisi yaz.\nGörev: [GÖREV]' },
      { ref: ['g3s8', 1] }
    ],
    urun: 'Mikro öğretimle sınanmış ve geri bildirime göre düzenlenmiş YZ entegreli ders planı (öğrenci YZ kullanım kuralıyla).',
    notlar: [
      'AIAS: 1 YZ yok · 2 YZ ile planlama · 3 YZ ile iş birliği · 4 Tam YZ · 5 YZ ile keşif. SAMR: Yerine koyma, Genişletme, Değiştirme, Yeniden tanımlama.',
      'Mikro öğretimde süreye sıkı uyun; zamanlayıcıyı yansıtın.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır.'
    ],
    sorular: [
      ['Öğrenciye verilen YZ kullanım kuralı neden açık olmalıdır?', 'Akademik dürüstlüğü sağlamak, öğrencinin neyi yapıp yapamayacağını bilmesi ve değerlendirmenin adil olması için.']
    ]
  },
  {
    id: 'x_etik3', modul: 'M7', dk: 45, kaynak: ['g3s6'], altKonu: 'Kişisel/Öğrenci Verisi Mahremiyeti, Telif Hakları',
    kisa: 'Veri güvenliği uygulaması',
    baslik: 'Veri Güvenliği Uygulaması: Anonimleştirme, Güvenli Araç Ayarları ve Okul Kontrol Listesi',
    ozet: 'Kurgusal bir metin üzerinde kişisel veriler bulunup çıkarılır; YZ araçlarının veri ve sohbet geçmişi ayarları yapılandırılır; güçlü parola, iki adımlı doğrulama ve paylaşım bağlantısı riskleri işlenerek okul veri güvenliği kontrol listesi hazırlanır.',
    kazanimlar: [
      'Bir metni YZ aracına vermeden önce kişisel verilerden arındırır; anonimleştirme ile takma ad kullanımını ayırt eder.',
      'Kullandığı YZ araçlarında veri kullanımı, sohbet geçmişi ve paylaşım bağlantısı ayarlarını yapılandırır.',
      'Güçlü parola, iki adımlı doğrulama ve oltalama önlemlerini içeren okul veri güvenliği kontrol listesi hazırlar.'
    ],
    araclar: ['chatgpt', 'gemini'],
    materyal: ['Kurgusal veli mesajı metni (aşağıda; tüm ad ve numaralar uydurmadır)'],
    akis: [
      ['0–8', 'Veri güvenliğinin temelleri', 'Gizlilik, bütünlük, erişilebilirlik; oltalama; iki adımlı doğrulama; anonimleştirme ≠ takma ad.'],
      ['8–25', 'Anonimleştirme alıştırması', 'Kurgusal metindeki kişisel verileri bulun, çıkarın ya da genelleştirin; sonra “Bu metin artık YZ’ye verilebilir mi?”'],
      ['25–38', 'Araç ayarları turu', 'ChatGPT: Veri kontrolleri ve geçici sohbet; Gemini: Uygulama etkinliği; paylaşılan sohbet bağlantılarının yönetimi.'],
      ['38–45', 'Okul kontrol listesi', 'Gruplar 8 maddelik “Okulumuzda veri güvenliği” listesini Fikir Panosu’na yazar.']
    ],
    adimlar: [
      'Aşağıdaki kurgusal metni okuyun ve içindeki tüm kişisel verileri işaretleyin (ad, okul numarası, telefon, sağlık bilgisi…).',
      'Metni kişisel verilerden arındırın: çıkarın veya “Öğrenci-1”, “bir sağlık durumu” gibi genel ifadelerle değiştirin.',
      'Tartışın: Bu hâliyle metin YZ’ye verilebilir mi? Takma adla değiştirmek ile anonimleştirmek arasındaki fark nedir?',
      'Kullandığınız YZ aracında veri ayarlarını açın: ChatGPT → Ayarlar → Veri kontrolleri (modeli iyileştirme ayarı) ve geçici sohbet; Gemini → Gemini Uygulamaları Etkinliği.',
      'Daha önce paylaştığınız sohbet bağlantılarını kontrol edin; gereksiz olanları silin.',
      '“Okul veri güvenliği kontrol listesi” istemiyle başlangıç listesi alın, okulunuza göre düzenleyip Fikir Panosu’na ekleyin.'
    ],
    ek: '<div class="bilgi"><strong>Kurgusal metin (tüm bilgiler uydurmadır):</strong><br>“Merhaba hocam, ben 7/C sınıfından Deniz Yılmaz’ın annesiyim (okul no: 1234). Deniz’in astımı var, beden eğitimi dersinde zorlanıyor. Bana 0555 000 00 00 numarasından ulaşabilirsiniz. Bir de geçen haftaki matematik sınavında 45 aldığını öğrendim, çok üzgün. Evde annesi babası ayrı olduğu için ders çalışma düzeni bozuldu.”</div>',
    istemler: [
      { baslik: 'Okul veri güvenliği kontrol listesi', arac: 'ChatGPT / Gemini', metin: 'Bir okulda öğretmenlerin YZ araçlarını güvenli kullanması için 8 maddelik bir veri güvenliği kontrol listesi hazırla: kişisel veri girmeme ve anonimleştirme, araç veri ayarları, güçlü parola ve iki adımlı doğrulama, oltalama e-postalarını tanıma, paylaşım bağlantıları, ortak bilgisayarda oturum kapatma, dosya paylaşım izinleri, ihlal durumunda bildirim. Her madde evet/hayır sorusu olsun.' },
      { ref: ['g3s6', 0] }
    ],
    urun: 'Anonimleştirilmiş metin, yapılandırılmış araç ayarları ve okulun 8 maddelik veri güvenliği kontrol listesi.',
    notlar: [
      'Kurgusal metinde kişisel veriler: ad-soyad, sınıf, okul numarası, telefon; <strong>özel nitelikli</strong>: sağlık bilgisi (astım); ayrıca not bilgisi ve aile durumu. Anonimleştirilmiş sürüm örneği: “Bir velimiz, çocuğunun bir sağlık durumu nedeniyle beden eğitiminde zorlandığını ve son sınav sonucundan endişe duyduğunu belirtti.”',
      'KVKK’da anonim hâle getirme, verinin başka verilerle eşleştirilse bile kimliği belirlenemez hâle gelmesidir; takma ad kullanmak tek başına anonimleştirme değildir.',
      'Ayar adları sürüme göre değişebilir; kurs öncesi kendi hesabınızda kontrol edin.',
      'Bu ders çizelgede bu konuya 3 blok verilen şubede yer alır ve programdaki “Kişisel/Öğrenci Verisi Mahremiyeti” alt konusunu uygulamalı derinleştirir.'
    ],
    sorular: [
      ['Kurgusal metindeki özel nitelikli kişisel veri hangisidir?', 'Sağlık bilgisi (astım).'],
      ['Takma ad kullanmak neden tek başına anonimleştirme sayılmaz?', 'Başka bilgilerle birleştirildiğinde kişi yeniden tanınabilir.']
    ]
  },

  /* ===================== M8 ===================== */
  {
    id: 'y_m8a', modul: 'M8', dk: 45, kaynak: ['g4s1', 'g4s2'], altKonu: 'Proje Kavramı · Proje Döngüsü Yönetimi (PDY) Aşamaları (Analiz, Planlama, Uygulama, Değerlendirme)',
    kisa: 'Proje kavramı ve PDY aşamaları',
    baslik: 'Proje Kavramı ve Proje Döngüsü Yönetimi (PDY) Aşamaları (yoğunlaştırılmış)',
    ozet: 'Proje kavramı, rutin işten farkı ve üçlü kısıt işlenir; PDY’nin dört aşaması “Başarısız Okul Projesi” vakasıyla çalışılır ve gruplar kurs boyunca geliştirecekleri proje fikrini belirler.',
    kazanimlar: [
      'Proje kavramını tanımlar; projeyi rutin işten ayıran özellikleri ve üçlü kısıtı açıklar.',
      'PDY’nin dört aşamasını (Analiz, Planlama, Uygulama, Değerlendirme) ve her aşamanın çıktısını açıklar.',
      'Başarısız bir projedeki sorunları PDY aşamalarıyla ilişkilendirir ve grup proje fikrini tanımlar.'
    ],
    araclar: ['chatgpt'],
    materyal: ['“Proje mi, rutin iş mi?” örnekleri', 'Başarısız Okul Projesi vakası ve PDY aşama tablosu (aşağıda)'],
    akis: [
      ['0–8', 'Proje mi, rutin iş mi?', 'katılımcı sayfasındaki oylamayla 6–8 örnek; proje tanımı ve özellikleri.'],
      ['8–15', 'Üçlü kısıt', 'Kapsam–zaman–maliyet ve kalite; başarılı proje ölçütleri.'],
      ['15–33', 'PDY aşamaları ve vaka', 'Aşama tablosu; gruplar vakadaki sorunları dört aşamaya yerleştirir.'],
      ['33–45', 'Grup proje fikri', 'Tema → fikir; proje fikri kartı Fikir Panosu’na.']
    ],
    adimlar: [
      'Katılımcı sayfasındaki örnekleri “proje” veya “rutin iş” olarak oylayın.',
      'PDY aşama tablosunu inceleyin; her aşamanın temel sorusunu kendi cümlenizle söyleyin.',
      'Vakayı okuyun; sorunları Analiz – Planlama – Uygulama – Değerlendirme sütunlarına yerleştirip her biri için bir önleyici tedbir yazın.',
      '“Tema → proje fikri” istemiyle fikir üretip birini seçin.',
      'Proje fikri kartını (çalışma başlığı, sorun, hedef kitle, beklenen sonuç, süre) Fikir Panosu’na ekleyin.'
    ],
    ekRef: 'g4s2',
    istemler: [{ ref: ['g4s2', 0] }, { ref: ['g4s1', 2] }, { ref: ['g4s1', 0] }],
    urun: 'Vaka analiz tablosu ve grubun proje fikri kartı.',
    notlar: [
      'Çizelgede “Proje Temelleri ve PDY Aşamaları” konusuna 2 ders saati verilmiştir (programda 3). Bu ders “Proje Kavramı” ve “PDY Aşamaları” alt konularını birleştirir; ikinci ders ana plandaki “Ulusal ve Uluslararası Fon Kuruluşları” dersidir.',
      'Paydaş analizi bu yoğunlaştırılmış planda Mantıksal Çerçeve bloğunun başında (sorun ağacıyla birlikte) kısaca yapılabilir.',
      'Vaka beklenen eşleştirme: ihtiyaç analizi yok → Analiz · bütçe kalemleri, sorumlular, tampon süre, ölçülemez göstergeler → Planlama · koordinatörün ayrılması ve tedarik gecikmesi → Uygulama · ara rapor yok, sera kullanılmadı → Değerlendirme.'
    ],
    sorular: [
      ['PDY’nin dört aşaması nelerdir?', 'Analiz, Planlama, Uygulama, Değerlendirme.'],
      ['Üçlü kısıtın ögeleri nelerdir?', 'Kapsam, zaman, maliyet.']
    ]
  }
  ,
  /* ===================== M10 ===================== */
  {
    id: 'x_ekip1', modul: 'M10', dk: 45, kaynak: ['g5s2'], altKonu: 'İzleme-Değerlendirme ve Etki Analizi',
    kisa: 'Sürdürülebilirlik ve yaygınlaştırma',
    baslik: 'Sürdürülebilirlik ve Yaygınlaştırma Planı: Proje Bittikten Sonra Ne Olacak?',
    ozet: 'Grup projesinin destek bittikten sonra nasıl süreceği (kurumsal, mali, insan kaynağı) ve sonuçlarının kimlerle, hangi araçlarla paylaşılacağı planlanır; etki göstergeleriyle ilişkilendirilir.',
    kazanimlar: [
      'Projenin kurumsal, mali ve insan kaynağı boyutlarında sürdürülebilirliğini planlar.',
      'Yaygınlaştırma faaliyetlerini hedef kitle, araç, zaman ve gösterge ile tablolaştırır.',
      'Sürdürülebilirlik ve yaygınlaştırma faaliyetlerini etki göstergeleriyle ilişkilendirir.'
    ],
    araclar: ['chatgpt', 'sheets'],
    materyal: ['Proje şablonları çalışma kitabı (Dosyalar)', 'Grubun mantıksal çerçeve ve izleme-değerlendirme planı'],
    akis: [
      ['0–7', 'Neden biter?', 'Projelerin destek bitince sönmesinin 4 nedeni: sahiplik yok, bütçe yok, kişiye bağlı, belgelenmemiş.'],
      ['7–27', 'Sürdürülebilirlik planı', 'Gruplar kurumsal / mali / insan kaynağı / çıktı boyutlarında “Proje bitince kim, neyle, nasıl sürdürür?” tablosunu doldurur.'],
      ['27–40', 'Yaygınlaştırma tablosu', 'Hedef kitle – faaliyet – araç – zaman – gösterge; okul, ilçe, il ve dijital kanallar.'],
      ['40–45', 'Hızlı geri bildirim', 'Bir grup başka bir grubun planına “En zayıf halka hangisi?” sorusuyla tek cümle yazar.']
    ],
    adimlar: [
      'Grubunuzun proje özetini, mantıksal çerçevesini ve izleme-değerlendirme planını açın.',
      '“Sürdürülebilirlik planı” istemini proje bilgilerinizle çalıştırın; tabloyu kendi okulunuzun koşullarına göre düzeltin.',
      'Her boyut için “Bu gerçekçi mi? Kim sorumlu?” sorusunu yanıtlayın; gerçekçi olmayanları çıkarın.',
      '“Yaygınlaştırma tablosu” istemiyle en az 5 faaliyetlik tablo oluşturun; her faaliyete ölçülebilir bir gösterge yazın.',
      'Tabloları proje şablonları çalışma kitabına (Sürdürülebilirlik sayfası) aktarıp Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Sürdürülebilirlik planı', arac: 'ChatGPT / Gemini', metin: 'Projemiz: [PROJE ÖZETİ]. Destek süresi bittikten sonra projenin sürmesi için kurumsal (okul yönetimi, kurul kararları), mali (bütçe gerektirmeyen yollar, okul aile birliği, yerel paydaşlar), insan kaynağı (eğitici eğitimi, görev devri) ve çıktı (açık materyal, kılavuz) boyutlarında bir tablo hazırla: Boyut | Yapılacak | Sorumlu | Zaman | Kanıt. Gerçekçi olmayan, büyük bütçe gerektiren önerilerden kaçın.' },
      { baslik: 'Yaygınlaştırma tablosu', arac: 'ChatGPT / Gemini', metin: 'Projemizin sonuçlarını yaygınlaştırmak için 5–7 faaliyetlik bir tablo hazırla: Hedef kitle | Faaliyet | Araç/kanal | Zaman | Gösterge (ölçülebilir). Okul içi, ilçe/il, diğer okullar ve dijital kanalları dengeli dağıt. Öğrenci fotoğrafı/kişisel veri paylaşımında veli izni notunu ekle.\nProje: [PROJE ÖZETİ]' },
      { ref: ['g5s2', 2] }
    ],
    urun: 'Grubun sürdürülebilirlik planı ve yaygınlaştırma tablosu (çalışma kitabında ve Fikir Panosu’nda).',
    notlar: [
      'Sürdürülebilirlik, fon veren kurumların (TÜBİTAK, Kalkınma Ajansları, Erasmus+) değerlendirme ölçütlerinde ayrı bir başlıktır.',
      'Yaygınlaştırma ≠ görünürlük: görünürlük projenin ve destekçinin tanınması, yaygınlaştırma sonuçların başkalarınca kullanılmasıdır.',
      'Bu ders çizelgede “Proje Ekip Yönetimi, İletişim, Risk ve İzleme-Değerlendirme” konusuna programdakinden fazla saat verildiği için eklenmiştir.'
    ],
    sorular: [
      ['Yaygınlaştırma ile görünürlük arasındaki fark nedir?', 'Görünürlük projenin/destekçinin tanınmasıdır; yaygınlaştırma sonuçların ve çıktıların başkalarınca kullanılmasını sağlamaktır.'],
      ['Sürdürülebilirliğin dört boyutunu sayın.', 'Kurumsal, mali, insan kaynağı, çıktı.']
    ]
  },
  {
    id: 'x_ekip2', modul: 'M10', dk: 45, kaynak: ['g4s8', 'g5s1'], altKonu: 'Proje Ekip Yönetimi, İletişim ve Görünürlük · Risk Yönetimi',
    kisa: 'Proje toplantısı simülasyonu',
    baslik: 'Proje Ekip Toplantısı Simülasyonu: Gündem, Karar ve Kriz Yönetimi',
    ozet: 'Gruplar rol kartlarıyla bir proje yürütme toplantısı yapar; toplantının ortasında “kriz kartı” gelir. Gündem yönetimi, karar alma, risk tablosunun güncellenmesi ve toplantı tutanağı uygulanır.',
    kazanimlar: [
      'Proje toplantısı için gündem hazırlar ve toplantıyı süreye uygun yönetir.',
      'Toplantı sırasında ortaya çıkan bir riski risk tablosuna işler ve önlem kararı alır.',
      'YZ desteğiyle karar ve sorumlu içeren toplantı tutanağı hazırlar ve doğrular.'
    ],
    araclar: ['chatgpt', 'gemini'],
    materyal: ['Rol kartları (koordinatör, bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi, gözlemci)', 'Kriz kartları', 'Grubun RACI matrisi ve risk tablosu'],
    akis: [
      ['0–7', 'Toplantı hazırlığı', 'Gündem (3 madde), roller, süre; “her maddenin sonunda karar ve sorumlu” kuralı.'],
      ['7–27', 'Simülasyon', '15 dk toplantı; 8. dakikada eğitmen kriz kartı verir (ör. tedarikçi gecikti, bir ekip üyesi ayrılıyor, veli şikâyeti).'],
      ['27–37', 'Tutanak', 'Notlar YZ ile tutanağa dönüştürülür; kararlar ve sorumlular kontrol edilir; risk tablosu güncellenir.'],
      ['37–45', 'Gözlemci raporu', 'Gözlemciler: Gündeme uyuldu mu, karar çıktı mı, kriz nasıl yönetildi?']
    ],
    adimlar: [
      'Grubunuzda rolleri dağıtın: koordinatör, bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi, gözlemci.',
      'Koordinatör “Toplantı gündemi” istemiyle 3 maddelik gündem hazırlasın; gündemi paylaşın.',
      '15 dakikalık toplantıyı yapın; bir kişi kısa not tutsun. Kriz kartı geldiğinde gündeme ekleyip karar verin.',
      'Notları “Tutanağa dönüştür” istemiyle tutanağa çevirin; her kararın sorumlusu ve tarihi var mı kontrol edin.',
      'Krizi risk tablonuza işleyin (olasılık, etki, önlem, sorumlu).',
      'Gözlemci 2 dakikada raporunu sunsun; tutanağı Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Toplantı gündemi', arac: 'ChatGPT / Gemini', metin: 'Projemizin [3.] ayındayız. 15 dakikalık bir yürütme toplantısı için 3 maddelik gündem hazırla; her madde için süre, beklenen karar ve hazırlıklı gelmesi gereken kişi yaz.\nProje durumu: [DURUM]' },
      { baslik: 'Tutanağa dönüştür', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki dağınık toplantı notlarını resmî bir proje toplantı tutanağına dönüştür: tarih, katılımcı rolleri (isim yok), gündem maddeleri, alınan kararlar, sorumlu, son tarih. Notlarda olmayan kararları ekleme; belirsiz olanları "[netleştirilecek]" diye işaretle.\nNotlar: [NOTLAR]' },
      { baslik: 'Kriz kartları', arac: 'ChatGPT / Gemini', metin: 'Bir okul projesinin yürütme toplantısında kullanılacak 6 kriz kartı yaz (tedarik gecikmesi, ekip üyesinin ayrılması, bütçe kesintisi, veli şikâyeti, teknik arıza, YZ aracının ücretli hâle gelmesi). Her kart: 2 cümlelik durum + toplantıya sorulacak soru.' },
      { ref: ['g4s8', 3] }
    ],
    urun: 'Toplantı tutanağı (kararlar ve sorumlularla) ve güncellenmiş risk tablosu.',
    notlar: [
      'Kriz kartlarını önceden basın ya da yukarıdaki istemle üretin; her gruba farklı bir kart verin.',
      'YZ ile tutanak hazırlanırken gerçek toplantılarda kişisel veri ve kurum içi bilgi girilmemelidir; kursta isimsiz rollerle çalışılır.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır.'
    ],
    sorular: [
      ['İyi bir toplantı tutanağında hangi bilgiler bulunur?', 'Tarih, katılımcılar, gündem, alınan kararlar, sorumlular ve son tarihler.']
    ]
  },
  {
    id: 'x_ekip3', modul: 'M10', dk: 45, kaynak: ['g5s2'], altKonu: 'İzleme-Değerlendirme ve Etki Analizi',
    kisa: 'İzleme tablosu ve ara rapor',
    baslik: 'İzleme Tablosu ve Ara Rapor: Göstergeden Rapora',
    ozet: 'Grup projesinin göstergeleri için E-Tablolar’da izleme tablosu kurulur (hedef, gerçekleşen, oran, durum); kurgusal ara dönem verileriyle tablo doldurulur, sapmalar yorumlanır ve YZ desteğiyle kısa ara rapor yazılır.',
    kazanimlar: [
      'Göstergeleri hedef, gerçekleşen ve gerçekleşme oranıyla izleyen bir tablo kurar.',
      'Sapmaları yorumlar ve düzeltici önlem önerir.',
      'YZ desteğiyle verilere dayalı kısa bir ara rapor yazar ve sayıları doğrular.'
    ],
    araclar: ['sheets', 'chatgpt'],
    materyal: ['Grubun izleme-değerlendirme planı', 'Proje şablonları çalışma kitabı'],
    akis: [
      ['0–7', 'İzleme neden?', 'Gösterge – hedef – gerçekleşen – oran; trafik ışığı (yeşil ≥%90, sarı %60–89, kırmızı <%60).'],
      ['7–25', 'İzleme tablosu', 'E-Tablolar’da 4–5 gösterge; oran formülü ve koşullu biçimlendirme.'],
      ['25–38', 'Ara rapor', 'Tablo YZ’ye verilir; 1 sayfalık ara rapor; sayılar tabloyla karşılaştırılır.'],
      ['38–45', 'Paylaşım', 'İki grup kırmızı göstergeleri ve düzeltici önlemlerini anlatır.']
    ],
    adimlar: [
      'Yeni bir E-Tablolar dosyası açın; sütunlar: Gösterge | Hedef | Gerçekleşen | Oran | Durum | Açıklama.',
      'Mantıksal çerçevenizden 4–5 göstergeyi yazın; “Gerçekleşen” sütununa 6. ay için kurgusal değerler girin.',
      'Oran hücresine <code>=C2/B2</code> yazıp yüzde biçimine çevirin ve aşağı doğru kopyalayın.',
      '<strong>Biçim → Koşullu biçimlendirme</strong> ile oran ≥ %90 yeşil, %60–89 sarı, %60 altı kırmızı olsun.',
      'Tabloyu kopyalayıp “Ara rapor” istemine yapıştırın; çıkan rapordaki her sayıyı tabloyla karşılaştırın.',
      'Raporu ve tabloyu Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Ara rapor', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki izleme tablosuna dayanarak 1 sayfalık proje ara raporu yaz: genel durum (2 cümle), hedefe ulaşan göstergeler, sapma gösteren göstergeler ve olası nedenleri, düzeltici önlemler (sorumlu ve tarihle), sonraki dönem öncelikleri. Tabloda olmayan sayı uydurma; neden tahminlerini "olası neden" diye belirt.\nTablo: [TABLO]' },
      { baslik: 'Sapma analizi', arac: 'ChatGPT / Gemini', metin: 'Şu gösterge hedefin altında kaldı: [GÖSTERGE – hedef – gerçekleşen]. Olası 5 nedeni (ekip, zaman, kaynak, paydaş, tasarım) ve her biri için düşük maliyetli bir düzeltici önlem öner. Hangi verinin nedeni doğrulamak için toplanması gerektiğini de yaz.' },
      { ref: ['g5s2', 0] }
    ],
    urun: 'Koşullu biçimlendirmeli izleme tablosu ve doğrulanmış 1 sayfalık ara rapor.',
    notlar: [
      'Oran formülünde hedef hücresi boşsa #DIV/0! hatası çıkar; <code>=EĞERHATA(C2/B2;"")</code> kullanılabilir (Türkçe arayüzde ayırıcı noktalı virgüldür).',
      'Ara raporun YZ tarafından uydurulan sayılar içerip içermediğini mutlaka kontrol ettirin.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır.'
    ],
    sorular: [
      ['Hedefi 200, gerçekleşeni 130 olan bir göstergenin oranı ve durumu nedir?', '%65; sarı (%60–89).']
    ]
  },

  /* ===================== M11 ===================== */
  {
    id: 'y_egit', modul: 'M11', dk: 45, kaynak: ['g5s3', 'g5s4'], altKonu: 'Katılımcı Merkezli Proje Eğitimi Teknikleri (Vaka, Senaryo, Simülasyon, Oyunlaştırma) · Örnek Proje Teklifi / Mini Eğitim Oturumu Hazırlama',
    kisa: 'Eğitim teknikleri ve mini oturum hazırlığı',
    baslik: 'Katılımcı Merkezli Teknikler ve Mini Eğitim Oturumu Hazırlığı (yoğunlaştırılmış)',
    ozet: 'Vaka, senaryo, simülasyon ve oyunlaştırma teknikleri kısa örneklerle tanıtılır; gruplar bir teknik seçip 10 dakikalık mini eğitim oturumunu veya proje teklif sunumunu hazırlar, kolaylaştırıcılık ve mentorluk ilkelerine göre rol dağıtır.',
    kazanimlar: [
      'Vaka, senaryo, simülasyon ve oyunlaştırma tekniklerini ayırt eder ve oturumu için birini seçer.',
      'YZ desteğiyle 10 dakikalık mini eğitim oturumu veya proje teklif sunumu hazırlar.',
      'Kolaylaştırıcılık ve mentorluk ilkelerine göre grupta görev dağılımı yapar.'
    ],
    araclar: ['chatgpt', 'gemini', 'kahoot', 'wordwall', 'canva', 'gamma'],
    materyal: ['Teknik kartları (dört teknik, kısa örnek)', 'Mini oturum planı şablonu (istemle)'],
    akis: [
      ['0–10', 'Dört teknik', 'Vaka (gerçek durum analizi), senaryo (dallanan karar), simülasyon (rol kartları), oyunlaştırma (quiz/kaçış odası); 1’er örnek.'],
      ['10–38', 'Hazırlık', 'Gruplar teknik seçer; YZ ile oturum planı + materyal (quiz/vaka/rol kartı) + 3–5 slayt; roller: kolaylaştırıcı, zaman tutucu, teknik sorumlu, sunucu.'],
      ['38–45', 'Prova', 'Gruplar açılışlarını (1 dk) birbirine prova eder; GROW sorusuyla kısa mentorluk.']
    ],
    adimlar: [
      'Dört tekniği inceleyin; grubunuz bir teknik ve sunacağı konuyu seçsin (mini eğitim oturumu veya proje teklif sunumu).',
      '“Mini oturum planı” istemiyle 10 dakikalık planı alın; katılımcı etkinliği oturumun en az yarısını kapsasın.',
      'Tekniğinize uygun istemi çalıştırın (vaka, dallanan senaryo, simülasyon rol kartları veya quiz) ve materyali hazırlayın.',
      'Gamma veya Canva ile en fazla 5 slayt hazırlayın.',
      'Rolleri dağıtın: kolaylaştırıcı, zaman tutucu, teknik sorumlu, sunucu.',
      'Açılışınızı başka bir gruba 1 dakikada prova edin; GROW sorularıyla geri bildirim alın.'
    ],
    istemler: [{ ref: ['g5s4', 3] }, { ref: ['g5s3', 0] }, { ref: ['g5s3', 1] }, { ref: ['g5s3', 2] }, { ref: ['g5s3', 3] }, { ref: ['g5s4', 4] }],
    urun: 'Grubun 10 dakikalık mini oturum planı, materyali ve slaytları.',
    notlar: [
      'Çizelgede bu konuya 2 ders saati verilen şubede yoğunlaştırılmış plan uygulanır: bu ders hazırlık, sonraki ders sunumlardır. Ayrıntılı dersler ana planda 5. gün 3–6. derslerdir.',
      'Sunum süresini 10 dakikayla sınırlayın; 4 grup × (10 dk sunum + 2–3 dk geri bildirim) ikinci derse sığar.',
      'Kurs Belgesi ve sınav bilgisi için ana plandaki 5. gün 7–8. derse bakın.'
    ],
    sorular: [
      ['Vaka ile simülasyon arasındaki fark nedir?', 'Vakada katılımcı bir durumu dışarıdan analiz eder; simülasyonda bir rol üstlenerek durumu yaşar.']
    ]
  },
  {
    id: 'y_sunum', modul: 'M11', dk: 45, kaynak: ['g5s5', 'g5s6'], altKonu: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Sunumu',
    kisa: 'Mini oturum sunumları',
    baslik: 'Mini Eğitim Oturumu / Proje Teklifi Sunumları ve Eğitici Eylem Planı (yoğunlaştırılmış)',
    ozet: 'Dört grup 8 dakikalık oturumunu uygular; diğer gruplar akran değerlendirme formuyla puanlar ve SBI ile geri bildirim verir. Ders kişisel eğitici eylem planıyla kapanır.',
    kazanimlar: [
      'Hazırladığı mini eğitim oturumunu veya proje teklif sunumunu süreye uygun uygular.',
      'Akranlarının oturumunu formla değerlendirir ve SBI ile yapıcı geri bildirim verir.',
      'Kurs sonrası için kişisel eğitici eylem planı hazırlar.'
    ],
    araclar: ['forms', 'chatgpt'],
    materyal: ['Akran değerlendirme formu (Google Formlar)', 'Zamanlayıcı (bu sitedeki zamanlayıcı)'],
    akis: [
      ['0–36', 'Sunumlar', '4 grup × (8 dk oturum + 1 dk geri bildirim); diğer gruplar formu doldurur.'],
      ['36–42', 'Eğitici eylem planı', 'Kişisel plan: ilk eğitimi ne zaman, kime, hangi araçla vereceğim?'],
      ['42–45', 'Kapanış', 'Kurs Belgesi ve sınav bilgisi; tek cümlelik söz.']
    ],
    adimlar: [
      'Sunum sıranızı öğrenin; teknik sorumlunuz bağlantıları hazır tutsun.',
      'Her sunumdan sonra akran değerlendirme formunu doldurun (1 dk).',
      'Grubunuzun sunumunu 8 dakikada tamamlayın; zaman tutucu süreyi göstersin.',
      'Aldığınız geri bildirimleri “SBI geri bildirime dönüştür” istemiyle düzenleyip not alın.',
      '“Eğitici eylem planı” istemiyle kişisel planınızı yazın ve Fikir Panosu’na ekleyin.'
    ],
    istemler: [{ ref: ['g5s5', 0] }, { ref: ['g5s5', 1] }, { ref: ['g5s6', 0] }],
    urun: 'Uygulanmış mini oturum ve kişisel eğitici eylem planı.',
    notlar: [
      'Süre çok dardır: zamanlayıcıyı yansıtın ve 8. dakikada sunumu kibarca kesin.',
      'Ölçme-değerlendirme sınavı çizelgede yer almıyor; kurum tarafından belirlenecek zamanı kursiyerlere duyurun.'
    ],
    sorular: [
      ['Eğitici eylem planınızda hangi 3 öge mutlaka bulunmalı?', 'Hedef kitle, zaman ve kullanılacak araç/materyal (ayrıca ölçme yolu).']
    ]
  },
  {
    id: 'x_egit1', modul: 'M11', dk: 45, kaynak: ['g5s4'], altKonu: 'Katılımcı Merkezli Proje Eğitimi Teknikleri · Kolaylaştırıcılık ve Mentorluk',
    kisa: 'Kolaylaştırıcılık ve mentorluk atölyesi',
    baslik: 'Kolaylaştırıcılık ve Mentorluk Atölyesi: Soru Sorma, Süreç Yönetimi ve GROW',
    ozet: 'Eğiticinin anlatan değil kolaylaştıran rolü; açık uçlu soru sorma, grup sürecini yönetme ve GROW modeliyle mentorluk görüşmesi üçlü uygulamalarla çalışılır.',
    kazanimlar: [
      'Kolaylaştırıcı eğiticinin rolünü anlatıcı eğiticiden ayırt eder.',
      'Grup çalışmasını yönlendiren açık uçlu ve derinleştirici sorular sorar.',
      'GROW modeliyle 6 dakikalık bir mentorluk görüşmesi yürütür.'
    ],
    araclar: ['chatgpt'],
    materyal: ['GROW soru kartı (Hedef – Gerçeklik – Seçenekler – İrade)', 'Kolaylaştırıcı soru bankası (istemle)'],
    akis: [
      ['0–8', 'Anlatan mı, kolaylaştıran mı?', 'Oylama: “Eğitimde en çok kim konuşmalı?”; kolaylaştırıcının 5 davranışı.'],
      ['8–20', 'Soru sorma alıştırması', 'Kapalı soruları açık uçlu/derinleştirici sorulara çevirme; soru bankası.'],
      ['20–40', 'GROW mentorluk üçlüleri', 'Mentor – danışan – gözlemci; danışan kendi eğitici eylem planındaki gerçek bir zorluğu getirir; 6 dk görüşme + 1 dk gözlem; roller döner.'],
      ['40–45', 'Kapanış', 'Her kursiyer en çok işe yarayan soruyu Fikir Panosu’na yazar.']
    ],
    adimlar: [
      'Katılımcı sayfasındaki oylamayı yanıtlayın; kolaylaştırıcının 5 davranışını not alın.',
      'Verilen 5 kapalı soruyu açık uçlu ve derinleştirici sorulara dönüştürün (ör. “Anladınız mı?” → “Bu tekniği kendi sınıfınızda nasıl uygularsınız?”).',
      '“Kolaylaştırıcı soru bankası” istemiyle kendi oturumunuz için soru bankası alın; en iyi 5 soruyu seçin.',
      'Üçlü olun: mentor GROW kartındaki sorularla 6 dakikalık görüşme yapsın; danışan gerçek bir eğitici zorluğunu anlatsın; gözlemci hangi aşamaların kullanıldığını not etsin.',
      'Rolleri değiştirip iki tur daha yapın; en işe yarayan soruyu Fikir Panosu’na yazın.'
    ],
    istemler: [
      { baslik: 'Kolaylaştırıcı soru bankası', arac: 'ChatGPT / Gemini', metin: 'Öğretmenlere [YZ ile ölçme-değerlendirme] konusunda vereceğim bir atölye için kolaylaştırıcı soru bankası hazırla: açılış (deneyimi yoklama), keşif (derinleştirme), sessiz katılımcıyı dahil etme, tartışmayı toparlama ve yansıtma soruları; her kategoride 3 açık uçlu soru. "Evet/hayır" ile yanıtlanabilen soru yazma.' },
      { ref: ['g5s4', 4] }
    ],
    urun: 'Kişisel kolaylaştırıcı soru bankası (5 soru) ve GROW görüşmesi gözlem notları.',
    notlar: [
      'GROW: Goal (Hedef) – Reality (Gerçeklik) – Options (Seçenekler) – Will/Way forward (İrade/Eylem). Mentor öneri vermek yerine soru sorar.',
      'Kolaylaştırıcının 5 davranışı: soru sorar, dinler, süreci yönetir (zaman, kurallar), katılımı dengeler, sonuçları katılımcılara toparlatır.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır.'
    ],
    sorular: [
      ['GROW modelinin dört aşaması nelerdir?', 'Hedef, Gerçeklik, Seçenekler, İrade (eylem).']
    ]
  },
  {
    id: 'x_egit2', modul: 'M11', dk: 45, kaynak: ['g5s4'], altKonu: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Hazırlama · Simülasyon',
    kisa: 'Hakem kurulu simülasyonu',
    baslik: 'Hakem Kurulu Simülasyonu: Proje Teklifini Değerlendirme ve İyileştirme',
    ozet: 'Gruplar fon kuruluşu hakemi rolünde başka bir grubun proje teklif özetini resmî değerlendirme ölçütlerine benzer bir formla puanlar; aldıkları geri bildirimle kendi tekliflerini iyileştirir.',
    kazanimlar: [
      'Proje teklifini amaç–ihtiyaç uyumu, yöntem, yaygın etki ve bütçe ölçütleriyle değerlendirir.',
      'Hakem gözüyle güçlü yönler ve iyileştirme önerileri yazar.',
      'Aldığı hakem geri bildirimine göre kendi teklif özetini iyileştirir.'
    ],
    araclar: ['chatgpt', 'sheets'],
    materyal: ['Grupların proje teklif özetleri (5. gün çalışması)', 'Hakem değerlendirme formu (istemle)'],
    akis: [
      ['0–7', 'Hakem gibi düşünmek', 'Değerlendirme ölçütleri: ihtiyaç ve amaç uyumu, yöntem ve faaliyetler, ekip ve yönetim, yaygın etki ve sürdürülebilirlik, bütçe uygunluğu.'],
      ['7–25', 'Hakem kurulu', 'Gruplar teklifleri değiştirir; her ölçüte puan + gerekçe + öneri; bağımsız puanlama sonra uzlaşma.'],
      ['25–30', 'Kurul kararı', 'Her kurul “desteklenir / revizyonla desteklenir / desteklenmez” kararını gerekçesiyle açıklar.'],
      ['30–45', 'İyileştirme', 'Gruplar hakem raporuna göre teklif özetlerini düzeltir; YZ’den ikinci görüş alınır ama karar grubundur.']
    ],
    adimlar: [
      '“Hakem değerlendirme formu” istemiyle formu oluşturun ya da eğitmenin verdiği formu kullanın.',
      'Başka bir grubun teklif özetini okuyun; önce her üye ölçütlere tek başına puan versin, sonra grupça uzlaşın.',
      'Her ölçüt için en az bir güçlü yön ve bir somut öneri yazın.',
      'Kurul kararınızı (desteklenir / revizyonla / desteklenmez) gerekçesiyle 1 dakikada açıklayın.',
      'Kendi teklifinize gelen hakem raporunu okuyun ve teklif özetinizi düzeltin.',
      'Düzeltilmiş özeti “İkinci görüş” istemiyle kontrol edin; önerileri kabul edip etmemeye grupça karar verin.'
    ],
    istemler: [
      { baslik: 'Hakem değerlendirme formu', arac: 'ChatGPT / Gemini', metin: 'Okul düzeyinde bir proje teklifi için hakem değerlendirme formu hazırla. Ölçütler: ihtiyaç ve amaç uyumu (25), yöntem ve faaliyetler (25), ekip ve proje yönetimi (15), yaygın etki ve sürdürülebilirlik (20), bütçe uygunluğu (15). Her ölçüt için 3 düzeyli puan açıklaması ve "güçlü yön / öneri" alanı olsun. Not: Gerçek çağrılarda kurumun güncel değerlendirme ölçütleri esas alınır.' },
      { baslik: 'İkinci görüş', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki proje teklif özetini bir hakem gözüyle değerlendir. Hakemlerin büyük olasılıkla soracağı 5 soruyu ve özette en zayıf kalan iki bölümü yaz. Metni yeniden yazma; yalnızca öneri ver.\nÖzet: [ÖZET]' },
      { ref: ['g5s4', 0] }
    ],
    urun: 'Bir grubun teklifi için hakem raporu ve kendi grubunun hakem geri bildirimiyle düzeltilmiş teklif özeti.',
    notlar: [
      'Puan ağırlıkları eğitim amaçlı örnektir; TÜBİTAK, Kalkınma Ajansları ve Erasmus+ çağrılarının güncel değerlendirme ölçütleri farklıdır, kurs öncesi ilgili çağrı rehberinden kontrol edin.',
      'Hakemlerin önce bağımsız puanlayıp sonra uzlaşması gerçek değerlendirme süreçlerine benzer ve önyargıyı azaltır.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır ve programdaki “Simülasyon” tekniğini proje teklifi üzerinde uygular.'
    ],
    sorular: [
      ['Hakemlerin neden önce bağımsız puanlaması istenir?', 'Grup etkisini/önyargıyı azaltmak ve farklı görüşleri görünür kılmak için.']
    ]
  }
];
