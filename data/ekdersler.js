/* Çizelgeye göre eklenen dersler (45 dakikalık ders saati).
   y_… = programda daha uzun olup çizelgede kısalan konuların yoğunlaştırılmış dersleri
   x_… = çizelgede programdakinden fazla saat verilen konularda aynı alt konuyu derinleştiren uygulama dersleri
   istemlerde { ref: ['g1s5', 0] } = ana plandaki ilgili dersin istemini kullan. */
window.KURS = window.KURS || {}; window.KURS.konusma = window.KURS.konusma || {};
/* Kodun yazılacağı pencere: ders kartı, slayt, katılımcı ekranı ve kılavuz her kod kutusunun üstünde bu etiketi gösterir.
   Adımın kodYer alanı varsa o; yoksa yer metninden çıkarılır. */
window.KURS.KOD_YER = {
  terminal: { ik: '💻', ad: 'Terminal (Mac) / Komut İstemi (Windows)', is: 'yapıştırın → Enter' },
  editor: { ik: '📝', ad: 'Spyder Editör (sol)', is: 'yapıştırın → kaydedin → Run ▶' },
  konsol: { ik: '🐍', ad: 'Spyder Konsol (sağ alt, In [ ]:)', is: 'yapıştırın → Enter' }
};
window.KURS.kodYeri = function (p) {
  if (p.kodYer) return p.kodYer;
  var y = p.yer || '';
  return /Console|Konsol/.test(y) ? 'konsol' : /Editör|Editor/.test(y) ? 'editor' : /Terminal|Komut İstemi|CMD/.test(y) ? 'terminal' : '';
};
window.KURS.ekDersler = [
  /* ===================== M1 ===================== */
  {
    id: 'x_m1', modul: 'M1', dk: 45, kaynak: ['g1s1'], altKonu: 'Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)',
    kisa: 'Politika belgesinden okul eylem planına',
    baslik: 'Politika Belgesinden Okul Uygulamasına: Eylemler, Etik Düzenlemeler ve Okul YZ Eylem Planı',
    ozet: 'Belgenin öğretmen ve okulları ilgilendiren eylemleri vadeleriyle incelenir; MEB’in YZ etik düzenlemeleri (Etik Kurul Yönergesi, Etik Kılavuz, YAZEK) belgenin hedefleriyle ilişkilendirilir. Her kursiyer kendi okulu için belgeye dayalı, göstergeli bir YZ eylem planı taslağı hazırlar.',
    kazanimlar: [
      'Politika belgesinin öğretmen ve okulları ilgilendiren eylemlerini hedef ve vadeleriyle analiz eder.',
      'MEB’in YZ etik düzenlemelerini (Etik Kurul Yönergesi, Eğitimde YZ Uygulamaları Etik Kılavuzu, YAZEK) belgenin hedefleriyle ilişkilendirir.',
      'Okulu için hedef–eylem–sorumlu–zaman–gösterge içeren bir YZ eylem planı taslağı hazırlar.'
    ],
    araclar: ['notebooklm', 'yazek', 'meb_yz'],
    materyal: ['Politika belgesi PDF’i (önceki derste NotebookLM’e yüklendi)', 'Okul YZ eylem planı tablosu (aşağıdaki istemle)'],
    akis: [
      ['0–10', 'Belgeden okula', '1. hedef (YZ kültürü) ve öğretmenlere yönelik eylemler; etik düzenlemeler: Etik Kurul Yönergesi (okul YZ etik ekipleri), Etik Kılavuz, YAZEK beyanı.'],
      ['10–35', 'Okul YZ eylem planı atölyesi', 'Her kursiyer NotebookLM’deki belgeye dayanarak 1 öğretim yılı için 4–5 eylemlik plan tablosu hazırlar; her eylem için YAZEK sorusunu yanıtlar.'],
      ['35–45', 'Paylaşım', '2 gönüllü planını sunar; tüm planlar Fikir Panosu’na. Ortak çıkarım: “Belge → okul → sınıf” zinciri.']
    ],
    adimlar: [
      'Önceki derste açtığınız NotebookLM not defterine dönün (belge kaynak olarak yüklü olmalı).',
      '“Okul YZ eylem planı” istemini kendi okul türünüze göre çalıştırın.',
      'Her eylemin yanındaki atfa tıklayıp belgede gerçekten karşılığı olup olmadığını kontrol edin; karşılığı olmayanlar “öneri” olarak kalsın.',
      '“Etik düzenlemelerle ilişkilendir” istemiyle her eylem için YAZEK etik beyanı gerekip gerekmeyeceğini değerlendirecek soruları yazın.',
      'Planınızı Fikir Panosu’na ekleyin; 2 gönüllü 3’er dakikada sunar.'
    ],
    istemler: [
      { baslik: 'Okul YZ eylem planı (belgeye dayalı)', arac: 'NotebookLM', metin: 'Bu belgenin hedef ve eylemlerine dayanarak bir [ortaokul] için bir öğretim yılını kapsayan YZ eylem planı hazırla.\nTablo: Belgedeki hedef | Okulda yapılacak eylem | Sorumlu | Zaman | Başarı göstergesi | Belgedeki atıf.\n4–5 eylem yeterli. Belgeye dayanmayan önerileri "öneri" diye işaretle.' },
      { baslik: 'Etik düzenlemelerle ilişkilendir', arac: 'ChatGPT / Gemini', metin: 'Okul YZ eylem planımızdaki her eylem için, MEB YAZEK etik beyanı gerekip gerekmeyeceğini değerlendirmek üzere şu üç soruyu yanıtlayan bir tablo hazırla: (1) Öğrenci YZ aracıyla doğrudan etkileşiyor mu? (2) Öğrenci verisi veya ürünü YZ’ye veriliyor mu? (3) Ölçme-değerlendirmede YZ kullanılıyor mu? Kesin hukuki hüküm verme; "okul YZ etik ekibine danışılmalı" notunu ekle.\nEylemler: [EYLEMLER]' },
      { ref: ['g1s1', 1] }
    ],
    urun: 'Kursiyerin kendi okulu için belgeye dayalı “Okul YZ Eylem Planı” taslağı (4–5 eylem, gösterge ve YAZEK değerlendirmesiyle).',
    notlar: [
      'Çizelgede bu konuya 2 ders saati verilmiştir (programda 1). İlk ders ana plandaki “Politika Belgesi” dersi, bu ders onun uygulamasıdır.',
      'Doğrulanmış bilgiler: 4 hedef, 15 politika, 40 eylem; 17 kısa (0–1 yıl), 10 orta (1–3 yıl), 13 uzun vadeli (3–5 yıl). Yapay Zekâ Uygulamaları Etik Kurulu Yönergesi (Ekim 2025), Eğitimde YZ Uygulamaları Etik Kılavuzu (Ocak 2026), YAZEK (yazek.meb.gov.tr). Güncel metinleri kurs öncesi kontrol edin.',
      'Eylem planı taslağı okula dönünce okul yönetimi ve YZ etik ekibiyle paylaşılabilir.'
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
    ozet: 'Büyük dil modellerinin çalışma mantığı, en çok kullanılan YZ asistanları, kullanım verileri ve API mantığı işlenir; modelleri güçlendiren kavramlar (ölçekleme, düşünce zinciri, damıtma, doğrulanabilir alanlar ve Lean, harness) Navier–Stokes örneğiyle tanıtılır; sınırlar kısa testlerle deneyimlenir; aynı istem iki araçta karşılaştırılarak gizlilik, yaş sınırı, Türkçe desteği ve maliyet ölçütleriyle araç seçimi yapılır.',
    kazanimlar: [
      'YZ, makine öğrenmesi, derin öğrenme ve üretken YZ ilişkisini; dil modellerinin sonraki token’ı tahmin ederek çalıştığını açıklar.',
      'En çok kullanılan YZ asistanlarını tanır; uygulamaların dil modellerine API ile nasıl bağlandığını açıklar.',
      'Model ölçekleme, düşünce zinciri, damıtma, doğrulanabilir alan ve harness kavramlarını örneklerle açıklar.',
      'Halüsinasyon, uydurma kaynak ve önyargı gibi sınırlılıkları testlerle gösterir.',
      'Aynı istemi iki araçta karşılaştırır; gizlilik, yaş sınırı, Türkçe desteği ve maliyet ölçütleriyle araç seçer.'
    ],
    araclar: ['chatgpt', 'gemini', 'copilot', 'tokenizer', 'perplexity'],
    materyal: ['YZ sınırları gözlem formu (Dosyalar → Kartlar)', 'Paylaşımlı araç seçim matrisi (E-Tablolar)'],
    akis: [
      ['0–12', 'Kavramlar ve dil modelleri', 'Tahmin oylaması; YZ ⊃ ML ⊃ DL ⊃ üretken YZ; dil modeli = sonraki token tahmini (Tokenizer demosu); en çok kullanılan asistanlar ve kullanım verileri; API mantığı (animasyon).'],
      ['12–20', 'Modelleri güçlendiren kavramlar', 'Görüş oylaması: Bir sabah Navier–Stokes gibi bir milenyum probleminin çözüldüğünü görseniz ne düşünürsünüz? Ölçekleme ve eğitim algoritması, damıtma, düşünce zinciri, doğrulanabilir alanlar ve Lean, harness; Eylül 2026 Navier–Stokes iddiası.'],
      ['20–30', 'Sınır testleri (bireysel)', 'Halüsinasyon, uydurma kaynak ve mantık testi iki farklı araçta; gözlem formuna kayıt.'],
      ['30–40', 'Araç seçimi', 'Aynı öğretim istemi iki araçta + 5 ölçütlü rubrik; bir aracın veri kullanım ayarı ve yaş sınırı resmî sayfadan bulunur.'],
      ['40–45', 'Araç seçim matrisi', 'Bulgular ortak matrise; “YZ’ye ne zaman güvenmemeliyim?” listesi.']
    ],
    adimlar: [
      'Tokenizer sayfasına bir Türkçe ve bir İngilizce cümle yazın; token sayılarını karşılaştırın.',
      'Dil modelleri tablosundan iki farklı şirketin asistanını seçin (ör. ChatGPT ve Gemini).',
      '“Halüsinasyon testi”, “Uydurma kaynak testi” ve “Mantık testi”ni seçtiğiniz iki asistanda çalıştırın; DOI’leri doi.org’da açın.',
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
      'Süre yetmezse önyargı testini ev görevi olarak bırakın; kaynak testini mutlaka yapın.',
      '“Modeller nasıl güçleniyor?” bölümünün kaynakları ve Navier–Stokes iddiasının ayrıntıları ana plandaki “Yapay Zekâ Okuryazarlığı” dersinin notlarındadır; Navier–Stokes durumunu derste güncel haberlerden kontrol edin.',
      'Kullanım verileri Similarweb’in Ekim 2026 web tahminleridir (mobil uygulamalar hariç); rakamlar her ay değişir, ders öncesi güncelini kontrol edin.'
    ],
    sorular: [
      ['Halüsinasyon nedir?', 'YZ’nin gerçekte olmayan bilgi/kaynağı emin bir dille gerçekmiş gibi sunması.'],
      ['YZ matematikte ve kodda neden çok hızlı gelişiyor?', 'Bunlar doğrulanabilir alanlar: İspatı Lean, kodu testler otomatik ve kesin kontrol eder; model her denemede anında geri bildirim alır.'],
      ['Öğrencilerle bir aracı kullanmadan önce hangi üç ölçüte bakarsınız?', 'Yaş sınırı/kullanım koşulları, veri gizliliği ayarları, MEB etik düzenlemeleri (YAZEK).']
    ]
  },

  /* ===================== M3 ===================== */
  {
    id: 'y_m3a', modul: 'M3', dk: 45, kaynak: ['g1s5', 'g1s6'], altKonu: 'Görsel Üretimi (Afiş, İnfografik, Kavram Kartı)',
    kisa: 'Görsel üretimi: afiş, infografik, kavram kartı',
    baslik: 'Üretken YZ ile Görsel Üretimi: Afiş, İnfografik ve Kavram Kartı (yoğunlaştırılmış)',
    ozet: 'Görsel istem anatomisi öğrenilir; her kursiyer ders örneği üzerinde afiş, infografik veya kavram kartından birini seçip üretir, Canva’da tamamlayıp Fikir Panosu’na yükler.',
    kazanimlar: [
      'Görsel istem ögelerini (özne, eylem, ortam, stil, kompozisyon, ışık/renk, oran, hariç tutulanlar) kullanarak istem yazar.',
      'Ders örneği üzerinde afiş, infografik veya kavram kartı üretir; metinleri tasarım aracında ekler ve bilgileri resmî kaynaktan doğrular.',
      'Görsel tasarım ve erişilebilirlik ilkelerini (okunabilirlik, kontrast, alternatif metin) uygular.'
    ],
    araclar: ['gemini', 'chatgpt', 'designer', 'canva', 'napkin'],
    materyal: ['Görsel istem anatomisi kartı (Dosyalar → Kartlar)', 'Ders örneği: Sıfır Atık Haftası (isteyen branşına uyarlar)'],
    akis: [
      ['0–8', 'Görsel istem anatomisi', 'İyi/kötü istem karşılaştırması; “görselde yazı olmasın, metni Canva’da ekleyin” kuralı.'],
      ['8–35', 'Bireysel ürün üretimi', 'Herkes bir ürün türü seçer: afiş (Gemini/Designer + Canva), infografik (LLM iskeleti → doğrulama → Napkin) veya kavram kartı (Frayer tablosu → Canva).'],
      ['35–45', 'Tamamla ve paylaş', 'Canva’da başlık/logo/kaynak; alternatif metin; Fikir Panosu’na “YZ ile üretildi” notuyla yükleme.']
    ],
    adimlar: [
      'Görsel istem anatomisi kartını inceleyin; üreteceğiniz ürün türünü seçin (afiş, infografik veya kavram kartı).',
      '<strong>Afiş:</strong> “Afiş içerik planı” istemiyle slogan ve görsel istem alın → Gemini veya Designer’da görsel üretin → Canva’da başlık, slogan ve logo ekleyin.',
      '<strong>İnfografik:</strong> “İnfografik içerik iskeleti” istemini çalıştırın → [KONTROL ET] işaretli bilgileri resmî kaynakta doğrulayın → metni Napkin’e yapıştırıp görsel üretin.',
      '<strong>Kavram kartı:</strong> “Frayer kavram tablosu (CSV)” istemiyle tabloyu alın → Canva’da 4 kart tasarlayın.',
      'Ürününüz için 2 cümlelik alternatif metin yazın.',
      'Ürünü Fikir Panosu’na kullandığınız araç ve “YZ ile üretildi” notuyla yükleyin.'
    ],
    istemler: [{ ref: ['g1s5', 0] }, { ref: ['g1s5', 1] }, { ref: ['g1s6', 0] }, { ref: ['g1s6', 2] }, { ref: ['g1s5', 5] }],
    urun: 'Ders örneği üzerinde bir afiş, bir infografik veya kavram kartı seti (Fikir Panosu’nda, alternatif metinli).',
    notlar: [
      'Çizelgede “Üretken YZ ile Eğitim Materyalleri ve İçerik Üretimi” konusuna 2 ders saati verilmiştir (programda 6). Bu iki ders, programdaki dört alt konunun hepsine seçmeli bireysel ürünlerle değinir; ayrıntılı dersler ana planda 1. gün 5–8 ve 2. gün 1–2. derslerdir.',
      'Ücretsiz görsel kotaları sınırlıdır; kotası dolan kursiyer başka bir araca (Designer / Canva) geçsin ya da eğitmenin hazır görseliyle Canva’da devam etsin.',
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
    ozet: 'Her kursiyer senaryo ve altyazılı kısa video, avatar klibi, seslendirme/müzik veya kısa animasyondan en az ikisini üretir; ürünler “Planla → Üret → Doğrula → Düzenle → Paylaş” iş akışıyla kişisel portfolyoda birleştirilir.',
    kazanimlar: [
      'YZ ile senaryo yazar; metin/görselden kısa video, avatar klibi veya animasyon hazırlar ve altyazıyı düzeltir.',
      'Metinden sese dönüştürme ve müzik üretimi araçlarını kullanım koşullarını gözeterek uygular.',
      'Farklı araçların çıktılarını iş akışıyla birleştirir; YZ kullanım beyanı içeren kişisel portfolyo oluşturur.'
    ],
    araclar: ['clipchamp', 'heygen', 'adobeexpress', 'elevenlabs', 'suno', 'chatgpt'],
    materyal: ['Önceki dersin görselleri', 'Kulaklıklar', 'Eğitmenin B planı örnek klipleri'],
    akis: [
      ['0–5', 'İş akışı', '“Planla → Üret → Doğrula → Düzenle → Paylaş”; insan döngüde ilkesi.'],
      ['5–30', 'Bireysel üretim', 'Herkes en az iki ürün seçer: senaryo + Clipchamp video + otomatik altyazı · avatar klibi (HeyGen) · seslendirme (ElevenLabs/Clipchamp) + jingle (Suno) · Adobe Express “Sesten animasyon”.'],
      ['30–40', 'Portfolyo', 'Kişisel Fikir Panosu kartında ürünler + “Üretim süreci” tablosu + YZ kullanım beyanı.'],
      ['40–45', 'Galeri yürüyüşü', 'Herkes bir başka kursiyerin portfolyosuna doğrulama kontrol listesiyle bir geri bildirim yazar.']
    ],
    adimlar: [
      '<strong>Video:</strong> “Senaryo + storyboard” istemiyle 45–60 sn senaryo yazın → Clipchamp’ta görselleri dizip metinden konuşma ekleyin → otomatik altyazıyı Türkçe açıp düzeltin.',
      '<strong>Avatar:</strong> “Avatar metni” istemiyle metni hazırlayın → HeyGen’de hazır bir avatar ve Türkçe ses seçin (kendi yüzünüzü kullanmayın).',
      '<strong>Ses ve müzik:</strong> Senaryoyu ElevenLabs veya Clipchamp ile seslendirin; “Jingle” istemiyle söz yazıp Suno’da 15 sn’lik jingle üretin.',
      '<strong>Animasyon:</strong> “Karakter monoloğu” istemiyle metin yazın → Adobe Express “Sesten animasyon” ile karakteri konuşturun.',
      'Ürünlerinizi Fikir Panosu’na yükleyin; “Üretim süreci belgesi” ve “YZ kullanım beyanı” istemleriyle portfolyoyu tamamlayın.',
      'Başka bir kursiyerin portfolyosunu doğruluk, erişilebilirlik (altyazı), telif ve kişisel veri açısından kontrol edip bir yorum yazın.'
    ],
    istemler: [{ ref: ['g1s7', 0] }, { ref: ['g1s8', 0] }, { ref: ['g1s8', 1] }, { ref: ['g2s1', 4] }, { ref: ['g2s2', 0] }, { ref: ['g2s2', 1] }],
    urun: 'Kişisel portfolyo: en az bir video/avatar/animasyon ürünü, bir ses ürünü, üretim süreci tablosu ve YZ kullanım beyanı.',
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
    id: 'x_py1', modul: 'M4', dk: 55, blokDk: 55, kaynak: ['g2s3', 'g2s4'], altKonu: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı',
    kisa: 'Spyder projesi 1: kurulum ve el tanıma',
    baslik: 'Spyder ile Bilgisayarlı Görü 1: Kurulum, Kamera ve El Tanıma',
    ozet: 'Makine öğrenmesi modülü 15 dakikalık bir girişle açılır: Makine öğrenmesi nedir, model örneklerden nasıl öğrenir, günlük hayatta ve güncel alanlarda nerede kullanılır; yapay zekâ, makine öğrenmesi ve derin öğrenme ilişkisi; denetimli, denetimsiz ve pekiştirmeli öğrenme. Ardından proje başlar: Kamerada el hareketini tanıyan iki uygulama (Akıllı Yaya Geçidi ve Virtual Paint V2). Bu derste altyapı kurulur: Python 3.12.10 ve Spyder 6, proje klasörü ve sanal ortam (.venv), OpenCV, MediaPipe, NumPy ve Pygame kütüphaneleri, Spyder’ın bu ortama bağlanması ve kamera izinleri. Ardından kamera.py ile ilk görüntü alınır, Google’ın hazır eğittiği MediaPipe modeli indirilir ve el_test.py ile elin 21 noktası ve hareket etiketi (Open_Palm, Victory…) ekranda görülür.',
    kazanimlar: [
      'Makine öğrenmesini tanımlar; modelin örneklerden nasıl öğrendiğini açıklar, günlük hayattan ve güncel alanlardan örnekler verir.',
      'Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi birer örnekle ayırt eder.',
      'Python’u ve Spyder’ı kurar; kodun hangi pencereye (Terminal, Spyder Editör, Spyder Konsol) yazılacağını ayırt eder; proje için sanal ortam (.venv) oluşturup gerekli kütüphaneleri macOS veya Windows komutlarıyla yükler.',
      'Spyder’ı sanal ortamdaki Python’a bağlar ve bağlantıyı konsolda doğrular.',
      'Kamera izinlerini düzenler; kamera açılmadığında arka ucu ve kamera numarasını değiştirerek sorunu çözer.',
      'Hazır eğitilmiş bir modeli (MediaPipe Gesture Recognizer) indirip kendi kodunda çalıştırır ve çıktısını (21 nokta, hareket etiketi) yorumlar.'
    ],
    araclar: ['spyder', 'mediapipe'],
    materyal: [
      'Web kameralı dizüstü bilgisayar (macOS ya da Windows 10/11 x64); kurulum için yönetici izni gerekebilir',
      '<a href="dosyalar/spyder-proje/index.html" target="_blank" rel="noopener">Adım adım kılavuz</a> (46 adım, Mac/Windows komutları, tam kodlar) · <a href="dosyalar/spyder-proje.zip" download>spyder-proje.zip</a> (7 kod dosyası)',
      'Ders öncesi: Python 3.12.10 ve Spyder 6 yükleyicileri indirilmiş olmalı (büyük dosyalar; sınıf ağında aynı anda indirmek yavaşlatır)'
    ],
    akis: [
      ['0–15', 'Makine öğrenmesi nedir?', 'İndirmeleri başlat (Spyder 6, Python 3.12.10). Oylama: Bu sabahtan beri kaç kez ML kullandınız? Örnekten tahmine: ML nedir → Model nasıl öğrenir: tahmin et, hatayı ölç, düzelt → Bir günde ML → Nerelerde: sağlık, tarım, afet, finans, üretim, erişilebilirlik → Yapay zekâ, ML, derin öğrenme → Denetimli, denetimsiz, pekiştirmeli öğrenme.'],
      ['15–18', 'Proje: el hareketiyle çalışan iki uygulama', 'Akıllı Yaya Geçidi (açık avuç → 30 sn yeşil ışık) ve Virtual Paint V2 (havada çizim). Elin tanınması Google’ın hazır eğittiği MediaPipe modeliyle: Model eğitmiyoruz, kullanıyoruz. Bu ders altyapı ve el tanıma; sonraki ders iki uygulama.'],
      ['18–30', 'Python, Spyder ve sanal ortam', 'Adım 1–10: Python 3.12.10 ve Spyder 6 kur → kodlar nereye yazılır → Terminal/CMD → GoruntuIsleme klasörü → .venv → etkinleştir → pip ile opencv-python, mediapipe, pygame, numpy, spyder-kernels → “Kurulum basarili” → Python yolunu kopyala.'],
      ['30–37', 'Spyder’ı ortama bağla', 'Adım 11–14: Tools → Preferences → Python Interpreter → .venv yolu → Apply. Uyarı çıkarsa spyder-kernels → Restart kernel → konsolda “Baglanti basarili” → merhaba.py ile ilk Run ▶.'],
      ['37–45', 'Kamera izni ve ilk test', 'Adım 15–17: Mac: Gizlilik ve Güvenlik → Kamera; Windows: Gizlilik → Kamera (masaüstü uygulamaları). Terminalde True/False testi → kamera.py → ayna görüntü, Q ile kapat.'],
      ['45–55', 'Hazır model ve el tanıma', 'Adım 18–20: gesture_recognizer.task indir → konsolda model.exists() True → el_test.py → 21 nokta ve Open_Palm, Closed_Fist, Victory etiketleri. “Bu hangi hareket?” bir sınıflandırma sorusu.']
    ],
    adimlar: [
      'Giriş · Spyder ve Python yükleyicilerini indirmeye başlayın (ders öncesi indirmediyseniz); indirme sürerken makine öğrenmesine giriş.',
      'Adım 1–3 · Python 3.12.10 ve Spyder’ı kurun; kodun hangi pencereye yazılacağını öğrenin.',
      'Adım 4–10 · Terminal (Mac) ya da Komut İstemi’nde (Windows): proje klasörü, sanal ortam, kütüphaneler ve Python yolu.',
      'Adım 11–14 · Spyder’ı sanal ortama bağlayın, bağlantıyı doğrulayın, ilk dosyayı çalıştırın.',
      'Adım 15–17 · Kamera izni, kamera testi ve kamera.py.',
      'Adım 18–20 · Modeli indirin, doğrulayın; el_test.py ile elinizi tanıtın.'
    ],
    istemler: [
      { a: 2, adim: 1, baslik: 'Python 3.12.10’u kurun', yer: 'Tarayıcı', g: ['assets/gorsel/spyder-kurulum.svg', 'Kurulum sırası'],
        yap: [
          'Tarayıcıda <a href="https://www.python.org/downloads/release/python-31210/" target="_blank" rel="noopener">python.org → Python 3.12.10</a> sayfasını açın; en alttaki <strong>Files</strong> tablosuna inin.',
          ['mac', '<strong>macOS 64-bit universal2 installer</strong> dosyasını indirin, açın; <strong>Continue</strong> ve <strong>Install</strong> ile kurun.'],
          ['win', '<strong>Windows installer (64-bit)</strong> dosyasını indirin, açın. İlk ekranda alttaki <strong>Add python.exe to PATH</strong> kutusunu işaretleyin, sonra <strong>Install Now</strong>.']
        ],
        sonuc: 'Kurulum “successful” (başarılı) mesajıyla biter.',
        hata: 'Kurulum parola isterse bilgisayarınızın açılış parolasını girin. Bilgisayarda başka bir Python olması sorun değildir: 3.12.10 yanına kurulur; sonraki komutlar özellikle 3.12’yi çağırır.' },
      { a: 2, adim: 2, baslik: 'Spyder’ı kurun', yer: 'Tarayıcı',
        yap: [
          'Tarayıcıda <a href="https://www.spyder-ide.org/download" target="_blank" rel="noopener">spyder-ide.org/download</a> adresini açın.',
          ['mac', 'İşlemcinize bakın: Apple menüsü → <strong>Bu Mac Hakkında</strong>. “Apple M1, M2, M3…” yazıyorsa <strong>Apple Silicon</strong>, “Intel” yazıyorsa <strong>Intel</strong> sürümünü indirin.'],
          ['win', '<strong>Windows 64-bit</strong> kurulum dosyasını indirin.'],
          'İndirilen dosyayı açın ve yönergeleri izleyerek kurun. Anaconda gerekmez.',
          'Kurulum bitince Spyder’ı bir kez açın ve açık bırakın: İlk açılış 1–2 dakika sürebilir. <strong>Henüz kod yazmayın</strong>; Spyder 11. adımda projeye bağlanır.'
        ],
        sonuc: 'Spyder açılır: Solda <strong>Editor</strong>, sağ altta <strong>IPython Console</strong> görünür.',
        hata: 'Kurulum parola isterse bilgisayarınızın açılış parolasını girin.' },
      { a: 2, adim: 3, baslik: 'Kodlar nereye yazılır?', yer: 'Terminal · Spyder Editör · Spyder Konsol', g: ['assets/gorsel/kod-nereye.svg', 'Üç pencere: Terminal, Spyder Editör, Spyder Konsol'],
        yap: [
          '💻 <strong>Terminal</strong> (Mac) / <strong>Komut İstemi</strong> (Windows): <code>cd</code>, <code>pip</code>, <code>curl</code> komutları.',
          '📝 <strong>Spyder Editör</strong> (sol): <code>.py</code> dosyaları → kaydet → <strong>Run ▶</strong>.',
          '🐍 <strong>Spyder Konsol</strong> (sağ alt, <code>In [1]:</code>): Kısa testler → Enter.',
          '4–10. adımlar bitmeden Spyder’da kod çalıştırmayın.'
        ],
        sonuc: 'Her kod kutusunun üstündeki etiket pencereyi söyler; kodu yalnız oraya yapıştırırsınız.',
        hata: 'Spyder’da <code>SyntaxError</code> ya da Terminal’de “command not found” / “tanınmıyor”: Kod yanlış pencerede; etikete bakın.' },
      { a: 2, adim: 4, baslik: 'Terminal’i açın, proje klasörüne girin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: [
          ['mac', '<kbd>Command+Space</kbd> → <code>Terminal</code> yazın → Enter.'],
          ['win', 'Başlat menüsüne <code>cmd</code> yazın → <strong>Komut İstemi</strong>’ni açın. PowerShell değil, Komut İstemi olmalı.'],
          'Komutları <strong>tek tek</strong> kopyalayıp yapıştırın; her birinden sonra Enter’a basın.',
          'Bu pencereyi 10. adım bitene kadar kapatmayın.'
        ],
        kodlar: [['mac', 'mkdir -p ~/GoruntuIsleme'], ['mac', 'cd ~/GoruntuIsleme'], ['win', 'mkdir "%USERPROFILE%\\GoruntuIsleme" 2>nul'], ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"']],
        sonuc: 'Satırda klasör adı görünür. Mac: <code>GoruntuIsleme %</code> · Windows: <code>C:\\Users\\adınız\\GoruntuIsleme&gt;</code>' },
      { a: 2, adim: 5, baslik: 'Python sürümünü kontrol edin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        kodlar: [['mac', 'python3.12 --version'], ['win', 'py -3.12 --version']],
        sonuc: '<code>Python 3.12.10</code>',
        hata: 'Mac’te “command not found”, Windows’ta “py tanınmıyor” ya da “No suitable Python runtime”: 1. adımı tamamlayın, pencereyi kapatıp yeniden açın ve 4. adımdan devam edin.' },
      { a: 2, adim: 6, baslik: 'Sanal ortamı oluşturun', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Komutu çalıştırın; 10–30 saniye sürebilir.', 'Sanal ortam (<code>.venv</code>), yalnız bu projeye ait bir Python kopyasıdır; kütüphaneler buraya kurulur.'],
        kodlar: [['mac', 'python3.12 -m venv .venv'], ['win', 'py -3.12 -m venv .venv']],
        sonuc: 'Hiçbir şey yazmaz, yeni satır gelir. Bu normaldir.' },
      { a: 2, adim: 7, baslik: 'Sanal ortamı etkinleştirin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Komutu çalıştırın.', 'Pencereyi kapatırsanız yeniden açtığınızda önce 4. adımdaki <code>cd</code> komutunu, sonra bu komutu tekrar çalıştırın.'],
        kodlar: [['mac', 'source .venv/bin/activate'], ['win', '.venv\\Scripts\\activate.bat']],
        sonuc: 'Satırın başında <code>(.venv)</code> görünür.',
        hata: 'Windows’ta “betik çalıştırma devre dışı” hatası PowerShell’de olduğunuzu gösterir: Pencereyi kapatın, <strong>Komut İstemi</strong> açın; 4. adımdaki <code>cd</code> komutunu ve bu komutu çalıştırın.' },
      { a: 2, adim: 8, baslik: 'pip’i güncelleyin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['<code>(.venv)</code> görünürken çalıştırın. Bu komut Mac ve Windows’ta aynıdır.'],
        kodlar: [['', 'python -m pip install --upgrade pip']],
        sonuc: '<code>Successfully installed pip-…</code> ya da <code>Requirement already satisfied</code>.' },
      { a: 2, adim: 9, baslik: 'Kütüphaneleri kurun', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Tek komut; internet hızına göre 2–5 dakika sürer. Son satır gelene kadar bekleyin.', 'OpenCV kamera, MediaPipe el modeli, NumPy sayılar içindir; spyder-kernels Spyder’ın bu ortama bağlanmasını sağlar.'],
        kodlar: [['', 'python -m pip install opencv-python mediapipe pygame numpy "spyder-kernels==3.1.*"']],
        sonuc: 'Son satırda <code>Successfully installed …</code> yazar.',
        hata: '“No matching distribution found for mediapipe”: Satır başında <code>(.venv)</code> yoksa 7. adımı yapın; varsa 5. adımda <code>3.12</code> gördüğünüzden emin olun.' },
      { a: 2, adim: 10, baslik: 'Kurulumu doğrulayın, Python yolunu kopyalayın', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['İki komutu sırayla çalıştırın.', 'İkinci komutun yazdığı yolu fareyle seçip kopyalayın (Mac <kbd>Command+C</kbd>, Windows <kbd>Ctrl+C</kbd>) ve bir yere not edin: 11. adımda gerekecek.'],
        kodlar: [['', 'python -c "import cv2, mediapipe, pygame, numpy; print(\'Kurulum basarili\')"'], ['', 'python -c "import sys; print(sys.executable)"']],
        sonuc: '<code>Kurulum basarili</code> (üstteki “Hello from the pygame community” satırı normaldir) ve Python yolu. Mac: <code>/Users/adınız/GoruntuIsleme/.venv/bin/python</code> · Windows: <code>C:\\Users\\adınız\\GoruntuIsleme\\.venv\\Scripts\\python.exe</code>' },
      { a: 3, adim: 11, baslik: 'Spyder’ı sanal ortama bağlayın', yer: 'Spyder · Ayarlar', g: ['assets/gorsel/spyder-baglanti.svg', 'Spyder Preferences → Python interpreter'],
        yap: [
          'Spyder’da <strong>Tools → Preferences</strong> açın (Mac’te Spyder menüsünde <strong>Settings</strong> adıyla da görünebilir).',
          'Soldan <strong>Python interpreter</strong> bölümünü seçin.',
          '<strong>Use the following Python interpreter</strong> seçeneğini işaretleyin; kutuya 10. adımda kopyaladığınız yolu yapıştırın.',
          '<strong>Apply</strong> ve <strong>OK</strong>; ardından menüden <strong>Consoles → Restart kernel</strong>.'
        ],
        sonuc: 'Konsol yeniden başlar ve <code>In [1]:</code> görünür. Uyarı yoksa 12. adımı atlayıp 13. adıma geçin.',
        hata: 'Konsolda “spyder-kernels” uyarısı görürseniz 12. adıma geçin.' },
      { a: 3, adim: 12, baslik: 'Yalnız uyarı varsa: spyder-kernels', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: [
          'Uyarı yoksa bu adımı atlayın.',
          'Uyarı <code>&gt;=3.1.0,&lt;3.2.0</code> gibi bir aralık yazar. Terminal/CMD’de <code>(.venv)</code> görünürken komutu çalıştırın. Uyarıda 3.0 yazıyorsa komuttaki <code>3.1</code>’i <code>3.0</code> yapın.',
          'Spyder’da <strong>Consoles → Restart kernel</strong>. Olmazsa Spyder’ı tamamen kapatıp açın (Mac <kbd>Command+Q</kbd>, Windows File → Quit).'
        ],
        kodlar: [['', 'python -m pip install "spyder-kernels==3.1.*"']],
        sonuc: 'Uyarı kaybolur; konsolda <code>In [1]:</code> görünür.' },
      { a: 3, adim: 13, baslik: 'Bağlantıyı doğrulayın', yer: 'Spyder · IPython Console',
        yap: ['Satırları sağ alttaki <strong>konsola</strong> (Terminal’e değil) tek tek yapıştırıp Enter’a basın.'],
        kodlar: [['', 'import sys; print(sys.executable)'], ['', 'import cv2, mediapipe, pygame, numpy'], ['', 'print("Baglanti basarili")']],
        sonuc: 'İlk satır 10. adımdaki yolu (…<code>GoruntuIsleme</code>…<code>.venv</code>…) yazar; en sonda <code>Baglanti basarili</code>.',
        hata: 'Yolda <code>spyder-runtime</code> görünüyorsa Spyder hâlâ kendi Python’unu kullanıyor: 11. adımı tekrarlayın. <code>No module named cv2</code>: 11. adımdaki yol yanlış ya da 9. adım <code>(.venv)</code> olmadan yapılmış.' },
      { a: 3, adim: 14, baslik: 'İlk dosya: kaydetme ve çalıştırma kuralı', yer: 'Spyder · Editör',
        yap: [
          'Her uygulama için: <strong>File → New file</strong> → kodu yapıştırın → <strong>File → Save as</strong> → adımda yazan adla kaydedin.',
          'Kaydetme yeri: Mac’te kullanıcı klasörünüzdeki <code>GoruntuIsleme</code>, Windows’ta <code>C:\\Users\\adınız\\GoruntuIsleme</code>.',
          'Şimdi deneyin: Aşağıdaki satırı yeni dosyaya yapıştırın, <code>merhaba.py</code> adıyla kaydedin, <strong>Run ▶</strong>’e basın.',
          'Kendi dosyanız açıkken <strong>Run ▶</strong>’e basın. Spyder’ın kendi <code>start.py</code> dosyasını çalıştırmayın.'
        ],
        kodlar: [['', 'print("Merhaba Yapay Zeka")']],
        sonuc: 'Editör sekmesinde <code>merhaba.py</code> görünür; sağ alttaki konsolda <code>Merhaba Yapay Zeka</code> yazar.',
        hata: 'Kopyalamak zor gelirse katılımcı sayfasından <strong>spyder-proje.zip</strong>’i indirip dosyaları <code>GoruntuIsleme</code> klasörüne çıkarın; Spyder’da <strong>File → Open</strong> ile açın.' },
      { a: 4, adim: 15, baslik: 'Kamera iznini açın', yer: 'Sistem ayarları',
        yap: [
          ['mac', 'Apple menüsü → <strong>Sistem Ayarları → Gizlilik ve Güvenlik → Kamera</strong>: <strong>Terminal</strong> ve <strong>Spyder</strong> açık olsun. Listede yoksalar ilk kamera denemesinde çıkan soruya <strong>İzin Ver</strong> deyin.'],
          ['win', '<strong>Ayarlar → Gizlilik ve güvenlik → Kamera</strong>: “Kamera erişimi”, “Uygulamaların kameranıza erişmesine izin verin” ve “Masaüstü uygulamalarının kameranıza erişmesine izin verin” açık olsun.'],
          'Kamerayı kullanan Zoom, Teams, FaceTime, Kamera gibi uygulamaları kapatın.'
        ],
        sonuc: 'İzinler açık; kamerayı başka uygulama kullanmıyor.',
        hata: 'İzni sonradan açtıysanız Spyder’ı ve Terminal’i tamamen kapatıp yeniden açın.' },
      { a: 4, adim: 16, baslik: 'Kamerayı Terminal’den sınayın', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Terminal/CMD’de <code>(.venv)</code> görünürken çalıştırın. Pencereyi kapattıysanız önce 4. adımdaki <code>cd</code>, sonra 7. adımdaki komutu çalıştırın.'],
        kodlar: [['mac', 'python -c "import cv2; k=cv2.VideoCapture(0, cv2.CAP_AVFOUNDATION); print(k.isOpened()); k.release()"'], ['win', 'python -c "import cv2; k=cv2.VideoCapture(0, cv2.CAP_DSHOW); print(k.isOpened()); k.release()"']],
        sonuc: '<code>True</code>: Kamera açılıyor.',
        hata: '<code>False</code>: 15. adımdaki izinleri ve kamerayı kullanan uygulamaları kontrol edin. Windows’ta komuttaki <code>CAP_DSHOW</code> yerine <code>CAP_MSMF</code> yazıp deneyin; harici kamerada <code>0</code> yerine <code>1</code> yazın.' },
      { a: 4, adim: 17, baslik: 'kamera.py: ilk uygulama', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/kamera.py',
        yap: [
          '<strong>Tamamını kopyala</strong> → Spyder’da <strong>File → New file</strong> → yapıştırın → <code>kamera.py</code> adıyla kaydedin.',
          '<strong>Run ▶</strong>’e basın.',
          'Kapatmak için kamera penceresine bir kez tıklayın, sonra <kbd>Q</kbd> ya da <kbd>Esc</kbd>.'
        ],
        sonuc: '“Kamera Testi” penceresinde görüntünüz ayna gibi açılır.',
        hata: 'Pencere görünmüyorsa Spyder’ın arkasında kalmıştır (Mac’te Dock’taki Python simgesi). Konsolda “Kamera goruntusu alinamadi” yazıyorsa 15 ve 16. adımlara dönün.' },
      { a: 5, adim: 18, baslik: 'Hazır modeli indirin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Komutları tek tek çalıştırın. Dosya yaklaşık 8 MB’tır.', 'Bu model Google’ın hazır eğittiği el hareketi modelidir; biz eğitmiyoruz, kullanıyoruz.'],
        kodlar: [
          ['mac', 'cd ~/GoruntuIsleme'],
          ['mac', 'curl -fL "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task" -o gesture_recognizer.task'],
          ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"'],
          ['win', 'curl.exe -fL "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task" -o gesture_recognizer.task']
        ],
        sonuc: 'İndirme tablosunda <code>100</code> görünür; <code>GoruntuIsleme</code> klasöründe <code>gesture_recognizer.task</code> oluşur.',
        hata: 'İndirme olmazsa modeli <a href="https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task">bu bağlantıyla</a> tarayıcıdan indirin; dosyayı İndirilenler’den <code>GoruntuIsleme</code> klasörüne taşıyın. Adı tam olarak <code>gesture_recognizer.task</code> olmalı.' },
      { a: 5, adim: 19, baslik: 'Modeli doğrulayın', yer: 'Spyder · IPython Console',
        yap: ['İki parçayı sırayla konsola yapıştırıp Enter’a basın; çalışmazsa bir kez daha Enter.'],
        kodlar: [
          ['', 'import mediapipe as mp\nfrom pathlib import Path\nprint(mp.__version__)\nklasor = Path.home() / "GoruntuIsleme"\nmodel = klasor / "gesture_recognizer.task"\nprint(model.exists())'],
          ['', 'gr = mp.tasks.vision\nayarlar = gr.GestureRecognizerOptions(\n    base_options=mp.tasks.BaseOptions(\n        model_asset_buffer=model.read_bytes()))\ntanima = gr.GestureRecognizer.create_from_options(ayarlar)\nprint("Yapay zeka modeli hazir")\ntanima.close()']
        ],
        sonuc: 'Sürüm numarası (<code>1.3.0</code>; Intel işlemcili Mac’te <code>0.10.21</code>), <code>True</code> ve <code>Yapay zeka modeli hazir</code>.',
        hata: '<code>False</code> ya da “No such file”: Model <code>GoruntuIsleme</code> klasöründe değil ya da adı farklı; 18. adıma dönün.' },
      { a: 5, adim: 20, baslik: 'el_test.py: el ve parmak tanıma', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/el_test.py',
        yap: [
          '<strong>Tamamını kopyala</strong> → <strong>File → New file</strong> → yapıştırın → <code>el_test.py</code> adıyla kaydedin → <strong>Run ▶</strong>.',
          'Elinizi kameraya 40–60 cm uzaktan, tamamı görünecek şekilde gösterin.',
          'Açık avuç, yumruk ve zafer işareti deneyin. Kapatmak için <kbd>Q</kbd>.'
        ],
        sonuc: 'Elde yeşil noktalar ve beyaz çizgiler; sol üstte <code>Open_Palm</code>, <code>Closed_Fist</code>, <code>Victory</code> gibi etiketler.',
        hata: 'El algılanmıyorsa ortamı aydınlatın ve elin tamamını gösterin. Hata yazıyorsa 19. adımı tekrar edin.' }
    ],
    urun: 'Spyder’a bağlı, kütüphaneleri kurulu bir Python sanal ortamı; açılan kamera görüntüsü (kamera.py) ve elin 21 noktasını ve hareket etiketini gösteren el_test.py.',
    notlar: [
      '<strong>Çizelgede:</strong> Bu ders her şubede makine öğrenmesini açar; ardından Teachable Machine ile veri etiketleme ve model eğitimi gelir. Makine öğrenmesine 2 blok verilen şubelerde Spyder’ın 2. ve 3. dersi işlenmez; Akıllı Yaya Geçidi ve Virtual Paint V2 kılavuzun 21–28. adımlarıyla ders dışında sürdürülebilir.',
      '<strong>Giriş (0–15):</strong> Yükleyicileri ders öncesi indirmeyenlere indirmeyi ilk dakikada başlatın; giriş bitene kadar iner. Girişte problem türlerine girilmez: Sınıflandırma, regresyon, kümeleme ve boyut azaltma bir sonraki bloktaki “Problem Türleri” dersinde işlenir.',
      '<strong>Ders öncesi (önemli):</strong> Spyder ve Python yükleyicileri büyüktür. Kursiyerlerden ders öncesi indirip kurmalarını isteyin; kurulumu yetişmeyen kursiyer derste ekranı izler, kurulumu <a href="dosyalar/spyder-proje/index.html" target="_blank" rel="noopener">adım adım kılavuz</a> sayfasından ders sonrası tamamlar.',
      '<strong>Sanal ortam (.venv):</strong> Projeye ayrılmış Python kopyasıdır; kütüphaneler yalnız buraya kurulur. Satır başında (.venv) yokken pip çalıştırılırsa paketler başka Python’a kurulur ve Spyder “No module named cv2” der.',
      '<strong>Neden Python 3.12.10?</strong> Eğitimde bu sürümle çalışıldı; MediaPipe’ın desteklediği Python sürümleri zamanla değişir. 3.12.10, 3.12 dalının sonraki güvenlik yamalarını içermez.',
      '<strong>Hazır model:</strong> <code>gesture_recognizer.task</code> (≈8 MB), Google’ın MediaPipe ekibinin eğittiği el hareketi modelidir: 21 el noktası ve 7 hareket (Open_Palm, Closed_Fist, Pointing_Up, Thumb_Up, Thumb_Down, Victory, ILoveYou), tanınmayan için None. Biz modeli eğitmiyor, kullanıyoruz; ML modülünde sonra Teachable Machine’de kendi modelimizi eğitiyoruz.',
      '<strong>Gizlilik:</strong> Model bilgisayarda çalışır; kamera görüntüsü kaydedilmez ve bir yere gönderilmez. Öğrenciyle yapılacak uygulamalarda yine de okulun kamera kullanım kurallarına uyun.',
      '<strong>Doğrulama:</strong> Akış eğitimde Mac üzerinde baştan sona (1–28. adımlar) çalıştırıldı. Kodlar ayrıca MediaPipe 1.3.0 ve Intel Mac’in kurduğu 0.10.21 sürümüyle, gerçek model dosyası, sahte kamera görüntüsü ve senaryolu el verisiyle denendi; Türkçe karakterli kullanıcı klasöründe de çalıştı. Windows’ta kamera uyumu gerçek cihazda denenmedi: CAP_DSHOW olmazsa CAP_MSMF ya da kamera numarası 1.',
      'Bu ders, çizelgede ML konusuna verilen ek saatle modülün başına eklenmiştir; hazır eğitilmiş bir sınıflandırma modelini (dışa aktarılmış .task dosyası) kendi uygulamasında kullanmayı gösterir.'
    ],
    sorular: [
      ['Klasik bir programla makine öğrenmesi modeli arasındaki temel fark nedir?', 'Klasik programda kuralı insan yazar. Makine öğrenmesinde model, doğru cevabı belli örneklerden kuralı kendisi çıkarır ve hiç görmediği yeni örnekler için tahmin yapar.'],
      ['Satır başında (.venv) görünmeden pip install çalıştırılırsa ne olur?', 'Kütüphaneler bilgisayardaki başka bir Python’a kurulur; Spyder .venv’e bağlıysa “No module named cv2” hatası alınır.'],
      ['Spyder konsolu Python yolunu spyder-runtime içinde gösteriyorsa sorun nedir?', 'Spyder hâlâ kendi ortamını kullanıyordur; Preferences → Python Interpreter’da .venv içindeki Python seçilmelidir.'],
      ['Windows’ta kamera testi False dönerse neler denenir?', 'Kamerayı kullanan diğer uygulamalar kapatılır, CAP_DSHOW yerine CAP_MSMF (ya da yalnız VideoCapture(0)) denenir, kamera numarası 0 yerine 1 yapılır.'],
      ['MediaPipe modeli “Bu hangi hareket?” sorusunu yanıtlarken hangi problem türünü çözer?', 'Sınıflandırma: Elin 21 noktasına bakıp hareketi hazır etiketlerden birine (Open_Palm, Victory…) atar.']
    ]
  },
  {
    id: 'x_py2', modul: 'M4', dk: 35, blokDk: 35, kaynak: ['g2s3', 'g2s4'], altKonu: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı',
    kisa: 'Spyder projesi 2: yaya geçidi ve Paint V2',
    baslik: 'Spyder ile Bilgisayarlı Görü 2: Akıllı Yaya Geçidi ve Virtual Paint V2',
    ozet: 'Hazır modelin çıktısı iki uygulamaya dönüşür. Akıllı Yaya Geçidi’nde açık avuç (Open_Palm) görülünce 30 saniyelik yeşil ışık ve geri sayım başlar; ilk sürümde ışığın neden yanmadığı ekrandaki güven değeriyle (güven eşiği) çözülür. Virtual Paint V2’de işaret parmağıyla havada çizilir: araç üzerinde 0,8 saniye bekleyerek renk seçme, silgi, fırça kalınlığı, geri alma, beyaz tuval ve PNG kaydetme. Ders, sık hatalar, hassasiyet ayarları ve “Bu projede makine öğrenmesi nerede?” sorusuyla biter.',
    kazanimlar: [
      'Hazır bir sınıflandırma modelinin çıktısını (etiket ve güven) koşullara bağlayarak el hareketiyle çalışan bir uygulama çalıştırır.',
      'Güven eşiğinin modelin kararını nasıl etkilediğini ekrandaki güven değeriyle açıklar.',
      'Virtual Paint V2’de bekleyerek araç seçer; çizer, siler, fırça kalınlığını değiştirir, geri alır ve çizimini PNG olarak kaydeder.',
      'Kurulum, kamera ve model hatalarını belirtisine göre çözer; seçim süresi ve parmak açısı ayarlarının uygulamaya etkisini yorumlar.'
    ],
    araclar: ['spyder', 'mediapipe', 'chatgpt'],
    materyal: [
      'İlk Spyder dersinin <code>GoruntuIsleme</code> klasörü: .venv, <code>gesture_recognizer.task</code> ve çalışan <code>el_test.py</code>',
      '<a href="dosyalar/spyder-proje/index.html" target="_blank" rel="noopener">Adım adım kılavuz</a> · <a href="dosyalar/spyder-proje/akilli_trafik.py" download>akilli_trafik.py</a> · <a href="dosyalar/spyder-proje/sanal_paint.py" download>sanal_paint.py</a>',
      'İyi aydınlatılmış, sade bir arka plan (el daha kolay tanınır)'
    ],
    akis: [
      ['0–3', 'Hareketten karara', 'Tahmin: Eli açık tutan kişi için ışık her karede yeniden 30 saniyeye kurulsaydı ne olurdu? Akış: El yok → kırmızı; Open_Palm → bitis = şimdi + 30; yeşil + geri sayım; süre bitti → kırmızı.'],
      ['3–13', 'Akıllı yaya geçidi', 'Adım 21–22: akilli_trafik.py → Run → açık avuç → GECIS SERBEST ve geri sayım. Alt panelde hareket adı ve güven (ör. %55,4). İlk sürümdeki 0,75 eşiği ışığı neden yaktırmadı? Eşik kaldırıldı.'],
      ['13–30', 'Virtual Paint V2', 'Adım 23–27: sanal_paint.py → renk üzerinde 0,8 sn bekle → tek parmakla çiz, iki parmakla gezdir → SILGI, − / +, GERI, TEMIZLE (1,5 sn), TUVAL, KAYDET → Cizimler klasöründe PNG. Kısayollar: Z, S, C, B, Q.'],
      ['30–35', 'Hatalar, ayarlar ve ML', 'Adım 28 ve sık hatalar tablosu; SECIM_SURESI ve 155° ayarı. Bu projede ML nerede: eğitim verisi, model, sınıflandırma, güven, eşik. Hata için yapay zekâdan yardım; erken bitirene geliştirme istemi.']
    ],
    adimlar: [
      'Adım 21–22 · Akıllı Yaya Geçidi: çalıştırın, açık avuçla 30 saniyelik geçişi başlatın.',
      'Adım 23 · Virtual Paint V2’yi çalıştırın.',
      'Adım 24–25 · Bekleyerek renk seçin; tek parmakla çizin, iki parmakla gezin.',
      'Adım 26–27 · Silin, fırçayı kalınlaştırın, geri alın; çizimi PNG olarak kaydedin.',
      'Adım 28 · Sonraki açılışta çalıştırma ve seçim süresi ayarı.'
    ],
    istemler: [
      { a: 1, adim: 21, baslik: 'akilli_trafik.py: Akıllı Yaya Geçidi', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/akilli_trafik.py',
        yap: [
          'Önceki uygulamanın penceresi açıksa <kbd>Q</kbd> ile kapatın.',
          '<strong>Tamamını kopyala</strong> → <strong>File → New file</strong> → yapıştırın → <code>akilli_trafik.py</code> adıyla kaydedin → <strong>Run ▶</strong>.'
        ],
        sonuc: 'Kırmızı ışık ve <code>BEKLEYIN</code>; alt panelde <code>Hareket: El algilanmadi</code>.',
        hata: '“No such file … gesture_recognizer.task”: Model <code>GoruntuIsleme</code> klasöründe değil; 18. adıma dönün.' },
      { a: 1, adim: 22, baslik: 'Açık avuçla geçişi başlatın', yer: 'Kamera penceresi',
        yap: [
          'Avucunuzu kameraya açık gösterin; parmaklar ayrık olsun.',
          'Işık yeşile dönünce elinizi indirin ve geri sayımı izleyin.',
          'Eli açık tutmak süreyi yeniden başlatmaz; yeni geçiş için önce eli indirin.',
          'Kapatmak için pencereye tıklayıp <kbd>Q</kbd>.'
        ],
        sonuc: '<code>GECIS SERBEST</code>, yeşil ışık ve 30’dan geri sayım; konsolda <code>Acik avuc algilandi. Gecis basladi!</code> Süre bitince yine kırmızı.',
        hata: 'Hep <code>BEKLEYIN</code>: Alt panelde <code>Hareket: Open_Palm</code> yazıyor mu? Yazmıyorsa ışığı artırın, elinizi kameraya biraz yaklaştırın.' },
      { a: 2, adim: 23, baslik: 'sanal_paint.py: Virtual Paint V2', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/sanal_paint.py',
        yap: [
          '<strong>Tamamını kopyala</strong> (309 satır) → <strong>File → New file</strong> → yapıştırın → <code>sanal_paint.py</code> adıyla kaydedin → <strong>Run ▶</strong>.',
          'Kodun tamamının yapıştığını kontrol edin: Editörde son satır <code>cv2.destroyAllWindows()</code> olmalı.'
        ],
        sonuc: 'Üstte 13 araçlık çubuk; alt satırda <code>EL BEKLENIYOR | MAVI | FIRCA: 8</code>.',
        hata: '<code>IndentationError</code> ya da <code>SyntaxError</code>: Kod eksik yapışmıştır. Editörü temizleyip yeniden kopyalayın ya da <strong>Dosyayı indir</strong> ile alın.' },
      { a: 2, adim: 24, baslik: 'Bekleyerek renk seçin', yer: 'Kamera penceresi',
        yap: [
          'Yalnız işaret parmağınızı kaldırın; parmak ucunu üstteki <strong>MOR</strong> kutusunun üzerine getirin.',
          'Yeşil ilerleme çubuğu dolana kadar (0,8 saniye) kıpırdatmayın.'
        ],
        sonuc: 'Alt satırda <code>MOR</code> yazar.',
        hata: 'Seçilmiyorsa parmak ucunu kutunun ortasında sabit tutun; elinizi kameraya biraz yaklaştırın.' },
      { a: 2, adim: 25, baslik: 'Havada çizin', yer: 'Kamera penceresi',
        yap: [
          'İşaret ve orta parmak açık: Çizmeden tuvale inin (<code>SERBEST HAREKET</code>).',
          'Orta parmağı kapatın, yalnız işaret parmağı açık kalsın: Çizin (<code>CIZILIYOR</code>).',
          'Ara vermek için orta parmağı yeniden açın.'
        ],
        sonuc: 'Parmağınızın geçtiği yerde mor çizgi oluşur.',
        hata: 'Çizgi başlamıyorsa orta parmağı tam kapatın; işaret parmağını dik tutun.' },
      { a: 2, adim: 26, baslik: 'Silin, kalınlaştırın, geri alın', yer: 'Kamera penceresi',
        yap: [
          '<strong>SILGI</strong> üzerinde bekleyin; tek parmakla çizginin üzerinden geçerek silin (<code>SILINIYOR</code>).',
          'Bir rengin üzerinde bekleyerek çizime dönün; <strong>+</strong> üzerinde bekleyerek fırçayı kalınlaştırın.',
          '<strong>GERI</strong> son işlemi geri alır (klavyede <kbd>Z</kbd>); <strong>TUVAL</strong> beyaz zemine geçer (<kbd>B</kbd>).'
        ],
        sonuc: 'Alt satırda seçtiğiniz araç ve <code>FIRCA: 12</code> gibi fırça boyu görünür.' },
      { a: 2, adim: 27, baslik: 'Çiziminizi kaydedin', yer: 'Kamera penceresi · Terminal / CMD',
        yap: [
          '<strong>KAYDET</strong> üzerinde bekleyin (ya da pencere seçiliyken <kbd>S</kbd>).',
          'Uygulamayı <kbd>Q</kbd> ile kapatın.',
          'Kaydedilen çizimleri görmek için klasörü açın:'
        ],
        kodlar: [['mac', 'open ~/GoruntuIsleme/Cizimler'], ['win', 'explorer "%USERPROFILE%\\GoruntuIsleme\\Cizimler"']],
        sonuc: 'Ekranda <code>CIZIM KAYDEDILDI</code>; klasörde beyaz fon üzerinde çiziminiz: <code>Cizim_tarih_saat.png</code>' },
      { a: 3, adim: 28, baslik: 'Sonraki açılışta ve ayarlar', yer: 'Spyder · Editör · Terminal / CMD', kodYer: 'terminal',
        yap: [
          'Spyder’ı açın → <strong>File → Open</strong> → <code>GoruntuIsleme</code> klasöründen dosyayı seçin → <strong>Run ▶</strong>. Kurulum ve model indirme tekrarlanmaz.',
          'Terminal/CMD’de komut çalıştıracaksanız önce şu iki komutu çalıştırın:',
          'İsteğe bağlı: <code>sanal_paint.py</code>’de <code>SECIM_SURESI = 0.8</code> değerini 1.0 yaparsanız seçim yavaşlar, 0.5 yaparsanız hızlanır.'
        ],
        kodlar: [['mac', 'cd ~/GoruntuIsleme'], ['mac', 'source .venv/bin/activate'], ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"'], ['win', '.venv\\Scripts\\activate.bat']],
        sonuc: 'Uygulamalar kurulum yapmadan doğrudan çalışır.' },
      { a: 3, baslik: 'Hatayı açıkla', arac: 'ChatGPT / Gemini', metin: 'Spyder’da Python 3.12, OpenCV ve MediaPipe ile bir kamera uygulaması çalıştırıyorum. İşletim sistemim: [macOS / Windows]. Şu hatayı aldım:\n[HATA MESAJININ TAMAMI]\nHatanın nedenini yeni başlayan birine 3 cümleyle açıkla. Sonra denemem gereken çözümleri en olasıdan başlayarak sırala. Bir komut önerirsen hangi pencerede (Terminal/CMD mi, Spyder konsolu mu) çalıştıracağımı yaz.' },
      { a: 3, baslik: 'Uygulamayı geliştir', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki Python kodu MediaPipe ve OpenCV ile çalışan bir sanal çizim uygulaması (Virtual Paint V2). İsteğim: [araç çubuğuna TURUNCU rengi ekle]. Yalnız değişen satırları, kodun hangi satırının altına ekleneceğini belirterek ver; kodun geri kalanını değiştirme. OpenCV’de renklerin BGR (mavi, yeşil, kırmızı) sırasıyla yazıldığını dikkate al.\n[KODUN TAMAMI]' }
    ],
    urun: 'Açık avuçla çalışan Akıllı Yaya Geçidi simülasyonu ve Virtual Paint V2 ile çizilip Cizimler klasörüne PNG olarak kaydedilmiş bir çizim.',
    notlar: [
      '<strong>Güven eşiği:</strong> Modelin “emin olma” oranıdır (0–1). Eğitimde açık avuç %55 civarında tanındı; ilk koddaki 0,75 eşiği bu yüzden ışığı hiç yakmadı. Eşik yükselince yanlış alarm azalır ama doğru hareket de kaçabilir: Önce güveni ekranda görün, sonra eşiği seçin.',
      '<strong>Sayaç mantığı:</strong> <code>hazir</code> değişkeni eli açık tutan kişinin sayacı sürekli yenilemesini engeller; yeni geçiş için el inmelidir. Yeşil süre bitmeden gösterilen yeni avuç süreyi uzatmaz (<code>simdi &gt;= bitis</code> koşulu).',
      '<strong>Çiz mi, gez mi?</strong> Paint V2 hareket etiketini kullanmaz; yalnız 21 noktayı kullanır. <code>parmak_acik()</code> üç noktanın (işaret 5–6–8, orta 9–10–12) açısını ölçer; 155°’den büyükse parmak açıktır. Yalnız işaret açık → çiz; işaret + orta → gez. Bu kararı model değil, bizim yazdığımız kural verir.',
      '<strong>Kullanım kolaylığı:</strong> İmleç önceki konumla harmanlanır (%35 eski, %65 yeni) ve titremez; 130 pikselden uzun sıçramada çizgi kesilir; el kaybolunca çizim durur; TEMIZLE 1,5 sn bekleme ister; GERI 20 işlemi hatırlar.',
      '<strong>Kaydetme:</strong> Yalnız çizim beyaz fon üzerine kaydedilir, kamera görüntüsü kaydedilmez. Klasör: Mac <code>~/GoruntuIsleme/Cizimler</code>, Windows <code>%USERPROFILE%\\GoruntuIsleme\\Cizimler</code>.',
      '<strong>Erişilebilirlik fikri:</strong> Proje, engelli bireyler için el hareketiyle çalışan bir yaya butonu fikrini sınıfta dener. Gerçek bir sistem için trafik güvenliği standartları ve uzman görüşü gerekir; bu uygulama bir simülasyondur. M4’ün 2. bloğunda (GitHub dersi, Adım 41–46) aynı uygulamanın web sürümü GitHub Pages’te ücretsiz yayımlanır ve telefonda kamerayla açılır.',
      '<strong>Bu projede ML nerede?</strong> Eğitim verisi: Google’ın topladığı el görüntüleri · Model: gesture_recognizer.task · Problem türü: sınıflandırma (Hangi hareket?) · Çıktı: etiket + güven · Bizim kodumuz: eşik, sayaç ve parmak açısı kuralları. Modülde sırada: problem türleri ve Teachable Machine’de kendi sınıflandırma modelini eğitmek.'
    ],
    sorular: [
      ['Ekranda “Open_Palm · Güven %55,4” görünüyor ama 0,75 eşikli kodda ışık yanmıyor. Neden?', 'Güven 0,554, eşik 0,75’in altında; koşul sağlanmadığı için ışık yanmaz. Eşik düşürülür ya da kaldırılır.'],
      ['Eli sürekli açık tutan kişi neden 30 saniyeyi tekrar tekrar başlatamaz?', 'hazir değişkeni ilk tetiklemede False olur; ancak el inince (açık avuç kaybolunca) yeniden True olur.'],
      ['Paint V2’de araç çubuğundan geçen parmak neden her rengi seçmez?', 'Seçim için parmağın aynı araç üzerinde 0,8 sn (TEMIZLE’de 1,5 sn) kalması gerekir; ilerleme çubuğu dolmadan seçim olmaz.'],
      ['Paint V2’de çizim ile serbest hareketi ne ayırır?', 'Parmak açıları: Yalnız işaret parmağı açıksa çizer; işaret ve orta parmak açıksa çizmeden imleç hareket eder.']
    ]
  },
  {
    id: 'x_py3', modul: 'M4', dk: 45, kaynak: ['g2s3', 'g2s4'], altKonu: 'Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı',
    kisa: 'Spyder projesi 3: yüz, piyano, prova kabini',
    baslik: 'Spyder ile Bilgisayarlı Görü 3: Yüz Analizi, Sanal Piyano ve Sanal Prova Kabini',
    ozet: 'Aynı kurulumla üç hazır model daha kullanılır. Yüz ifadesi analizinde Face Landmarker yüzde 478 nokta ve 52 yüz hareketi skoru verir; bizim eşiklerimiz bunları GULUMSEME, KIZGIN IFADE gibi etiketlere çevirir. Bu skorların duygu ölçümü olmadığı ve öğrenci hakkında karar için kullanılamayacağı tartışılır. Sanal piyanoda işaret parmağının ucu tuşlara eşlenir ve sesler frekanstan hesaplanır. Sanal prova kabininde yüz ve vücut noktalarına göre şapka, gözlük ve tişört yerleştirilir; kendi görselini ekleyip kombin fotoğrafı kaydedilir.',
    kazanimlar: [
      'Yüz ve vücut noktası modellerini indirip doğrular; aynı Python ortamında üç farklı hazır modeli kullanır.',
      'Yüz hareketi skorlarını eşiklerle etikete çeviren bir uygulamayı çalıştırır; bu skorların duygu ölçümü olmadığını ve eğitimde öğrenci hakkında karar için kullanılamayacağını açıklar.',
      'Parmak ucu konumunu tuşlara eşleyen sanal piyanoyu çalar; bekleme süresinin yanlış basma ile hız arasındaki dengesini yorumlar.',
      'Sanal prova kabininde aksesuar ve kıyafetleri noktalara göre hizalar, kendi görselini ekler ve kombin fotoğrafını kaydeder.'
    ],
    araclar: ['spyder', 'mediapipe', 'chatgpt'],
    materyal: [
      'Önceki Spyder derslerinin <code>GoruntuIsleme</code> klasörü: .venv, <code>gesture_recognizer.task</code> ve çalışan uygulamalar',
      '<a href="dosyalar/spyder-proje/index.html#yuz" target="_blank" rel="noopener">Adım adım kılavuz</a> · <a href="dosyalar/spyder-proje/yuz_ifade_analizi.py" download>yuz_ifade_analizi.py</a> · <a href="dosyalar/spyder-proje/sanal_piyano.py" download>sanal_piyano.py</a> · <a href="dosyalar/spyder-proje/sanal_prova_kabini.py" download>sanal_prova_kabini.py</a>',
      'Hoparlör ya da kulaklık (piyano); isteğe bağlı olarak önden çekilmiş, şeffaf fonlu bir kıyafet görseli (PNG)'
    ],
    akis: [
      ['0–3', 'Üç model, üç uygulama', 'Tahmin: Yüz modeli bir yüzde kaç nokta bulur? Yüz 478 nokta + 52 hareket skoru, el 21 nokta, vücut 33 nokta. Üçü de hazır eğitilmiş ve bilgisayarda çalışıyor.'],
      ['3–17', 'Yüz ifadesi analizi', 'Adım 29–32: face_landmarker.task indir → konsolda doğrula → yuz_ifade_analizi.py → gülümse, kaş çat, göz kapat. “Gülümseme %80” ne demek? Skor yüz hareketidir, duygu değil; eğitimde öğrenciye uygulanmaz.'],
      ['17–28', 'Sanal piyano', 'Adım 33–35: ses testi → sanal_piyano.py → işaret parmağıyla DO…DO’; iki elle iki nota. BEKLEME_SURESI 0,10 → yanlış basma ile hız dengesi.'],
      ['28–42', 'Sanal prova kabini', 'Adım 36–39: pose_landmarker_lite.task → sanal_prova_kabini.py → şapka, gözlük, tişört; BUYUT, YUKARI; EKLE ile kendi görseli; FOTOGRAF CEK → Kombinler.'],
      ['42–45', 'Kişisel veri ve kapanış', 'Adım 40: her oturumda kontrol. Yüz ve beden görüntüsü kişisel veridir: amaç, izin, saklama. Bu projede ML nerede?']
    ],
    adimlar: [
      'Adım 29–32 · Yüz modelini indirin ve doğrulayın; yüz ifadesi analizini çalıştırıp hareketleri deneyin.',
      'Adım 33–35 · Ses çıkışını sınayın; sanal piyanoyu çalıştırıp tek ve iki elle çalın.',
      'Adım 36–37 · Vücut modelini indirin; sanal prova kabinini çalıştırın.',
      'Adım 38–39 · Kıyafet seçin, hizalayın, kendi görselinizi ekleyin; kombin fotoğrafını kaydedin.',
      'Adım 40 · Her oturumda yapılacak kontrol.'
    ],
    istemler: [
      { a: 1, adim: 29, baslik: 'Yüz modelini indirin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: [
          'Açık bir uygulama penceresi varsa <kbd>Q</kbd> ile kapatın.',
          'Yeni paket gerekmez; yalnız model dosyası (yaklaşık 4 MB) indirilir. İki komutu sırayla çalıştırın.'
        ],
        kodlar: [['mac', 'cd ~/GoruntuIsleme'], ['mac', 'curl -fL "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task" -o face_landmarker.task'], ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"'], ['win', 'curl.exe -fL "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task" -o face_landmarker.task']],
        sonuc: 'İndirme çubuğu %100’e ulaşır, hata yazmaz. Klasörde <code>face_landmarker.task</code> oluşur.',
        hata: 'İndirme hatası: Bağlantıyı tarayıcıda açıp dosyayı <code>GoruntuIsleme</code> klasörüne aynı adla (<code>face_landmarker.task</code>) kaydedin. Dosyayı açmayın, adını değiştirmeyin.' },
      { a: 1, adim: 30, baslik: 'Yüz modelini doğrulayın', yer: 'Spyder · IPython Console',
        yap: ['Kodu konsola yapıştırıp Enter’a basın; çalışmazsa bir kez daha Enter.'],
        kodlar: [['', 'from pathlib import Path\nimport mediapipe as mp\nklasor = Path.home() / "GoruntuIsleme"\np = klasor / "face_landmarker.task"\nprint(p.is_file(), p.stat().st_size if p.is_file() else 0)\nprint(hasattr(mp.tasks.vision, "FaceLandmarker"))']],
        sonuc: 'Önce <code>True</code> ve 0’dan büyük bir sayı (dosya boyutu), sonra <code>True</code>.',
        hata: '<code>False 0</code>: Model indirilmemiş ya da adı farklı; 29. adıma dönün. İkinci satır <code>False</code> ya da hata veriyorsa Spyder .venv’e bağlı değildir; 11. adıma dönün.' },
      { a: 1, adim: 31, baslik: 'yuz_ifade_analizi.py: yüz analizi paneli', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/yuz_ifade_analizi.py',
        yap: [
          '<strong>Tamamını kopyala</strong> → <strong>File → New file</strong> → yapıştırın → <code>yuz_ifade_analizi.py</code> adıyla kaydedin → <strong>Run ▶</strong>.',
          'Yüzünüz kameraya dönük ve iyi aydınlatılmış olsun.'
        ],
        sonuc: 'Yüzünüzde yeşil noktalar ve renkli bir çerçeve; sağda <code>CANLI YUZ ANALIZI</code> paneli ve altı çubuk; üstte <code>FPS</code>.',
        hata: '<code>FileNotFoundError: Yuz modeli bulunamadi</code>: 29. adım. Pencere görünmüyorsa Spyder’ın arkasında kalmıştır.' },
      { a: 1, adim: 32, baslik: 'Yüz hareketlerini deneyin', yer: 'Kamera penceresi',
        yap: [
          'Gülümseyin → <code>GULUMSEME</code>; gülümseyip ağzınızı açın → <code>KAHKAHA BENZERI</code>.',
          'Kaşlarınızı çatın → <code>KIZGIN IFADE</code>; dudak köşelerinizi indirin → <code>UZGUN IFADE</code>.',
          'Gözlerinizi ve ağzınızı açın → <code>SASKIN IFADE</code>; gözlerinizi kapatın → <code>GOZLER KAPALI</code>.',
          '<kbd>M</kbd> noktaları açar/kapatır; <kbd>Q</kbd> çıkış.'
        ],
        sonuc: 'Hareketi 0,25 saniye tuttuğunuzda etiket değişir; çubuklar hareketle birlikte dolup boşalır.',
        hata: 'Etiket değişmiyorsa ışığı artırın, yüzü kameraya düz çevirin. Çubuklar yüz hareketinin skorudur, duygu ölçümü değildir.' },
      { a: 2, adim: 33, baslik: 'Ses çıkışını sınayın', yer: 'Spyder · IPython Console',
        yap: ['Hoparlörü düşük sesle açın; pygame 9. adımda kuruldu.', 'Kodu konsola yapıştırıp Enter’a basın.'],
        kodlar: [['', 'import pygame\npygame.mixer.init(frequency=44100, size=-16, channels=2)\nprint(pygame.mixer.get_init())\npygame.mixer.quit()']],
        sonuc: '<code>(44100, -16, 2)</code> ya da benzer üç sayı.',
        hata: '<code>No module named pygame</code>: Terminal/CMD’de <code>(.venv)</code> görünürken <code>python -m pip install pygame</code>. Ses aygıtı hatası: Bilgisayarın ses çıkışını seçin, sesi açın.' },
      { a: 2, adim: 34, baslik: 'sanal_piyano.py: sanal piyano', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/sanal_piyano.py',
        yap: ['<strong>Tamamını kopyala</strong> → <strong>File → New file</strong> → yapıştırın → <code>sanal_piyano.py</code> adıyla kaydedin → <strong>Run ▶</strong>.'],
        sonuc: 'Altta 8 beyaz, 5 siyah tuş; üstte <code>AI VIRTUAL PIANO PRO</code>, sağ altta <code>SES: ACIK</code>.',
        hata: '<code>pygame.error</code>: Ses aygıtı yok ya da meşgul; ses çalan diğer uygulamaları kapatıp 33. adımı tekrarlayın.' },
      { a: 2, adim: 35, baslik: 'Piyanoyu çalın', yer: 'Kamera penceresi',
        yap: [
          'İşaret parmağınızın ucunu bir tuşa getirin: <strong>sarı</strong> bekliyor, <strong>yeşil</strong> çaldı (0,10 sn).',
          'Aynı notayı yeniden çalmak için parmağı tuştan çıkarıp geri getirin.',
          'İki elle iki tuşa aynı anda basabilirsiniz; siyah tuşlar beyazların üst kısmındadır.',
          '<kbd>M</kbd> iskelet · <kbd>S</kbd> ses aç/kapat · <kbd>R</kbd> sayacı sıfırla · <kbd>Q</kbd> çıkış.'
        ],
        sonuc: 'Nota duyulur; üstte <code>SON NOTA: MI</code> gibi notanın adı ve <code>Calinan nota</code> sayısı artar.',
        hata: 'Ses yoksa sağ altta <code>SES: KAPALI</code> mı bakın (<kbd>S</kbd>). İsteğe bağlı: <code>BEKLEME_SURESI = .10</code> değerini .20 yaparsanız daha kontrollü, .05 yaparsanız daha hızlı çalar.' },
      { a: 3, adim: 36, baslik: 'Vücut modelini indirin', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: ['Yüz modeli 29. adımda indi; şimdi vücut modelini indirin.', 'Son komut klasördeki model dosyalarını listeler.'],
        kodlar: [['mac', 'cd ~/GoruntuIsleme'], ['mac', 'curl -fL "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task" -o pose_landmarker_lite.task'], ['mac', 'ls *.task'], ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"'], ['win', 'curl.exe -fL "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task" -o pose_landmarker_lite.task'], ['win', 'dir *.task']],
        sonuc: 'Listede üç model: <code>face_landmarker.task</code>, <code>gesture_recognizer.task</code>, <code>pose_landmarker_lite.task</code>.',
        hata: 'Biri eksikse: yüz modeli için 29. adım, el modeli için 18. adım.' },
      { a: 3, adim: 37, baslik: 'sanal_prova_kabini.py: sanal prova kabini', yer: 'Spyder · Editör', dosya: 'dosyalar/spyder-proje/sanal_prova_kabini.py',
        yap: [
          '<strong>Tamamını kopyala</strong> (362 satır) → <strong>File → New file</strong> → yapıştırın → <code>sanal_prova_kabini.py</code> adıyla kaydedin → <strong>Run ▶</strong>.',
          'Editörde son satır <code>cv2.destroyAllWindows()</code> olmalı.',
          'Kameradan biraz uzaklaşın: başınız, omuzlarınız ve mümkünse beliniz görünsün.'
        ],
        sonuc: 'Üzerinizde şapka, gözlük ve tişört; altta <code>YUZ: OK | VUCUT: OK</code>; sağda <code>SANAL DOLABIM</code> paneli.',
        hata: '<code>Model bulunamadi</code>: 36. adım. <code>VUCUT: YOK</code>: Omuzlarınız görünene kadar geri çekilin. <code>IndentationError</code>: Kod eksik yapışmış; <strong>Dosyayı indir</strong> ile alın.' },
      { a: 3, adim: 38, baslik: 'Kıyafet seçin, kendi görselinizi ekleyin', yer: 'Kamera penceresi (fare)',
        yap: [
          'Panelde <strong>SAPKA</strong>, <strong>GOZLUK</strong> ya da <strong>TISORT</strong> başlığına tıklayın; <strong>&lt;</strong> ve <strong>&gt;</strong> ile tasarımı değiştirin; <strong>KALDIR</strong> o kategoriyi kapatır.',
          '<strong>BUYUT / KUCULT</strong> ve <strong>YUKARI / ASAGI</strong> ile hizalayın; <strong>RASTGELE KOMBIN</strong> hepsini değiştirir.',
          '<strong>EKLE</strong> → önden çekilmiş, şeffaf fonlu bir PNG seçin (düz beyaz fonlu JPG de olur).',
          'Klavye: <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> kategori · <kbd>A</kbd> <kbd>D</kbd> önceki/sonraki · <kbd>I</kbd> ekle · <kbd>R</kbd> rastgele.'
        ],
        sonuc: 'Altta <code>Yeni kiyafet eklendi</code>; görsel seçtiğiniz kategoride kalır ve sonraki açılışta da gelir.',
        hata: '<code>Karmasik fon: seffaf PNG kullanin</code>: Görselin fonu düz değil; şeffaf fonlu PNG seçin. Windows’ta seçim penceresi açılmazsa Python 3.12 yükleyicisini yeniden açın → <strong>Modify</strong> → <strong>tcl/tk and IDLE</strong> kutusunu işaretleyin.' },
      { a: 3, adim: 39, baslik: 'Kombin fotoğrafı çekin, klasörleri açın', yer: 'Kamera penceresi · Terminal / CMD',
        yap: [
          '<strong>FOTOGRAF CEK</strong>’e tıklayın (ya da <kbd>P</kbd>). Başka birinin görüntüsünü kaydetmeden önce izin alın.',
          'Uygulamayı <kbd>Q</kbd> ile kapatın; klasörleri açın:'
        ],
        kodlar: [['mac', 'open ~/GoruntuIsleme/Kombinler'], ['mac', 'open ~/GoruntuIsleme/SanalDolap'], ['win', 'explorer "%USERPROFILE%\\GoruntuIsleme\\Kombinler"'], ['win', 'explorer "%USERPROFILE%\\GoruntuIsleme\\SanalDolap"']],
        sonuc: 'Ekranda <code>Kombin kaydedildi</code>. <code>Kombinler</code>’de <code>Kombin_tarih_saat.png</code>; <code>SanalDolap</code>’ta SAPKA, GOZLUK, TISORT klasörleri ve eklediğiniz görseller.' },
      { a: 4, adim: 40, baslik: 'Her oturumda yapılacak kontrol', yer: 'Terminal (Mac) · Komut İstemi (Windows)',
        yap: [
          'Bir uygulama açıkken diğerini başlatmayın; önce <kbd>Q</kbd> ile kapatın.',
          'Model ve paketler yeniden kurulmaz. Ortamı denetlemek için üç komutu sırayla çalıştırın:'
        ],
        kodlar: [['mac', 'cd ~/GoruntuIsleme'], ['mac', 'source .venv/bin/activate'], ['mac', 'python -c "import cv2, mediapipe, pygame, numpy; print(\'OK\')"'], ['win', 'cd /d "%USERPROFILE%\\GoruntuIsleme"'], ['win', '.venv\\Scripts\\activate.bat'], ['win', 'python -c "import cv2, mediapipe, pygame, numpy; print(\'OK\')"']],
        sonuc: 'Son satırda <code>OK</code>.',
        hata: '<code>ModuleNotFoundError</code>: Satır başında <code>(.venv)</code> yok; ikinci komutu tekrar çalıştırın.' },
      { a: 4, baslik: 'Hatayı açıkla', arac: 'ChatGPT / Gemini', metin: 'Spyder’da Python 3.12, OpenCV ve MediaPipe ile bir kamera uygulaması çalıştırıyorum (yüz analizi / sanal piyano / sanal prova kabini). İşletim sistemim: [macOS / Windows]. Şu hatayı aldım:\n[HATA MESAJININ TAMAMI]\nHatanın nedenini yeni başlayan birine 3 cümleyle açıkla. Sonra denemem gereken çözümleri en olasıdan başlayarak sırala. Bir komut önerirsen hangi pencerede (Terminal/CMD mi, Spyder konsolu mu) çalıştıracağımı yaz.' },
      { a: 4, baslik: 'Kişisel veri kontrolü', arac: 'ChatGPT / Gemini', metin: 'Sınıfta bir kamera uygulaması kullanmayı düşünüyorum: [uygulamayı ve ne amaçla kullanacağımı yaz]. Öğrencilerin yüz ve beden görüntüsü işlenecek. Bu kullanımın kişisel veri ve etik açısından risklerini listele. Hangi durumda kullanılmaması gerektiğini, kimden izin alınması gerektiğini, görüntülerin kaydedilip kaydedilmemesi ve saklama süresi için önerilerini madde madde yaz. Okulumun kurallarına ve mevzuata bakmam gereken noktaları ayrıca belirt; kesin hukuki görüş verme.' },
      { a: 4, ref: ['g2s3', 10] },
      { a: 4, baslik: 'Piyanoyu geliştir', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki Python kodu MediaPipe, OpenCV ve pygame ile çalışan bir sanal piyano. İsteğim: [tuşların altına ikinci bir oktav ekle / çalınan notaları ekranın üstünde bir satırda sırayla göster]. Yalnız değişen satırları, kodun hangi satırının altına ekleneceğini belirterek ver; kodun geri kalanını değiştirme. Nota frekanslarını yazarken hangi değerleri kullandığını açıkla.\n[KODUN TAMAMI]' }
    ],
    urun: 'Yüz hareketi skorlarını gösteren analiz paneli, iki elle çalınabilen sanal piyano ve Kombinler klasörüne kaydedilmiş bir prova kabini fotoğrafı.',
    notlar: [
      '<strong>Duygu değil, hareket:</strong> Face Landmarker’ın 52 skoru (blendshape) yüz kaslarının hareketini ölçer: <code>mouthSmileLeft</code>, <code>jawOpen</code>, <code>browDownLeft</code>, <code>eyeBlinkLeft</code>… Etiketi (GULUMSEME, KIZGIN IFADE) bizim eşiklerimiz verir. Gülümseyen biri üzgün, kaşını çatan biri yalnızca dikkatli olabilir.',
      '<strong>Eğitimde sınır:</strong> Bu uygulama öğrencinin duygusunu, dikkatini ya da performansını değerlendirmek için kullanılmaz; yalnızca nasıl çalıştığını göstermek içindir. AB Yapay Zekâ Yasası, tıbbi ve güvenlik amaçları dışında eğitim kurumlarında duygu çıkarımı yapan sistemleri yasaklar.',
      '<strong>Kişisel veri:</strong> Yüz analizi ve piyano görüntü kaydetmez. Prova kabini yalnız FOTOGRAF CEK ile <code>Kombinler</code> klasörüne kaydeder. Başkasının görüntüsünü kaydetmeden önce izin alınır; öğrenciyle kullanımda okulun kuralları ve veli izni gerekir.',
      '<strong>Piyano mantığı:</strong> İşaret parmağı ucu (nokta 8) hangi tuşun dikdörtgenindeyse o tuş seçilir; siyah tuşlar önce kontrol edilir. Tuşta 0,10 sn kalınca nota çalar; aynı nota yeniden çalmak için parmak tuştan çıkmalıdır. Sesler kayıt değil, frekanstan (LA = 440 Hz) sinüs dalgalarıyla hesaplanır.',
      '<strong>Prova kabini mantığı:</strong> Gözlük iki gözün (33, 263) ortasına, göz arası mesafenin 1,3 katı genişlikte; şapka alnın (10) üstüne, 1,9 katı; tişört iki omuz (11, 12) arasına, kalçalar görünürse boyu onlara göre. Görsel üç noktalı afin dönüşümle eğilir ve şeffaf kısmıyla birleştirilir. 2B bir prototiptir: kumaş, beden ölçüsü ya da 3B yoktur.',
      '<strong>Doğrulama:</strong> Üç kod MediaPipe 1.3.0 ve 0.10.21 ile gerçek model dosyaları, sahte kamera görüntüsü ve senaryolu yüz, el ve vücut verisiyle denendi: ifade etiketleri sırayla değişti, piyano iki elle nota saydı, prova kabininde fare, klavye, Türkçe adlı görsel ekleme ve fotoğraf kaydetme çalıştı. Gerçek kamera, ses aygıtı ve Windows dosya seçici gerçek cihazda denenmedi.',
      '<strong>Web’de yayın:</strong> Bu üç uygulama da “Spyder uygulamasını web’e taşı” istemiyle tarayıcıda çalışan tek bir <code>index.html</code>’ye dönüştürülüp GitHub dersindeki yolla (Adım 42–45) ayrı bir depoda yayımlanabilir. Dönüştürülen kod ilk denemede çalışmayabilir; telefonda denemeden paylaşmayın. Yüz ve beden görüntüsü işleyen sayfalarda da görüntü sunucuya gönderilmemeli, kaydedilmemelidir.',
      '<strong>Bu projede ML nerede?</strong> Üç hazır model (yüz, el, vücut) noktaları ve skorları verir; problem türü noktaların konumunu tahmin etmektir. Etiket, tuş ve kıyafet yerleşimi gibi kararları bizim kodumuz verir.'
    ],
    sorular: [
      ['Yüz analizi panelinde “Gülümseme %80” görünüyor. Bu ne anlama gelir?', 'Ağız köşelerinin gülümseme hareketine benzerlik skoru 0,80’dir. Kişinin mutlu olduğunu ya da duygusunu göstermez.'],
      ['Sanal piyanoda BEKLEME_SURESI 0,10’dan 0,30’a çıkarılırsa ne olur?', 'Nota daha geç çalar; buna karşılık parmak tuşların üzerinden geçerken yanlışlıkla çalınan notalar azalır.'],
      ['Prova kabini gözlüğün boyutunu ve açısını nasıl belirler?', 'İki gözün (33 ve 263) noktaları arasındaki mesafeye ve eğime göre; gözlük bu mesafenin 1,3 katı genişlikte, aynı açıyla yerleştirilir.'],
      ['Bu uygulamaları öğrencilerle kullanmadan önce nelere dikkat edilir?', 'Amaç yalnızca öğretim olmalı; duygu, dikkat ya da performans değerlendirmesi yapılmaz. Görüntü kaydedilecekse izin alınır, saklama süresi ve okulun kuralları belirlenir.']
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
      ['5–25', 'Etkinlik tasarımı (bireysel)', 'ML Problem Kanvası + 40 dk’lık etkinlik akışı; istemle taslak, insan düzenlemesi.'],
      ['25–38', 'Akran değerlendirmesi', 'Kontrol listesi: problem türü doğru mu, veri nasıl toplanıyor, test var mı, kişisel veri yok mu, öğrenci neyi öğreniyor?'],
      ['38–45', 'Paylaşım', 'Etkinlikler Fikir Panosu’na; 2 örnek sınıfa sunulur.']
    ],
    adimlar: [
      'Branşınızda makine öğrenmesiyle gösterilebilecek bir problem seçin (sınıflandırma, regresyon veya kümeleme).',
      'ML Problem Kanvası’nı doldurun: girdi, çıktı/etiket, veri kaynağı, ön işleme, başarı ölçütü, etik risk.',
      '“Branşta ML etkinliği” istemiyle 40 dakikalık etkinlik taslağı alın; süreleri ve sınıf koşullarını kendinize göre düzenleyin.',
      'Etkinliğinizi kontrol listesiyle kendiniz değerlendirin (isterseniz yanınızdakinden ikinci göz isteyin): problem türü doğru mu, test adımı var mı, kişisel veri kullanılmıyor mu?',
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

  /* ===================== M4 · eğitmene özel ek ders (data/blokplan.js → blokEk) ===================== */
  {
    id: 'x_mlg', modul: 'M4', dk: 10, blokDk: 10, kaynak: ['g2s3'], altKonu: 'Problem Türleri ve Temel Veri Ön İşleme',
    kisa: 'Makine öğrenmesine giriş: nedir, türleri',
    baslik: 'Makine Öğrenmesine Giriş: Nedir, Nasıl Öğrenir, Türleri',
    ozet: 'Uygulamalara geçmeden önce makine öğrenmesinin ne olduğu animasyonlu görsellerle anlatılır: model kuralı insandan almaz, örneklerden örüntü çıkarır ve hatasını ölçerek adım adım düzelir. Denetimli, denetimsiz ve pekiştirmeli öğrenme güncel örneklerle ayırt edilir; günün uygulamalarının hangi türe girdiği gösterilir.',
    kazanimlar: [
      'Makine öğrenmesini “veriden örüntü öğrenip yeni örnek için tahmin yapma” olarak tanımlar.',
      'Bir modelin hatasını ölçüp ayarlarını değiştirerek öğrendiğini açıklar.',
      'Denetimli, denetimsiz ve pekiştirmeli öğrenmeyi verinin etiketli olup olmamasına ve ödül kullanımına göre ayırt eder.',
      'Güncel bir yapay zekâ uygulamasının hangi öğrenme türünü kullandığını örnekle eşleştirir.'
    ],
    araclar: [], dosyaYok: true,
    materyal: ['Tahta (sunum ekranı)'],
    akis: [
      ['0–2', 'Makine öğrenmesi nedir?', 'Veri → örüntü → tahmin → geri bildirim. Kuralı insan yazmaz; model örneklerden çıkarır.'],
      ['2–5', 'Hata yaparak öğrenme', 'Kurgusal sıcaklık–satış örneği: model bir çizgiyle başlar, hatayı ölçer, çizgiyi ayarlar; üç turda hata 20 → 11 → 5.'],
      ['5–8', 'Üç öğrenme türü', 'Denetimli (etiketli veri), denetimsiz (etiketsiz veride gruplar), pekiştirmeli (deneme-yanılma ve ödül); güncel örnekler.'],
      ['8–10', 'Bugün hangi türle çalışacağız?', 'Playground ve Teachable Machine denetimli öğrenmedir; Orange’da hem sınıflandırma hem kümeleme görülebilir.']
    ],
    urun: 'Bir örnek durumun öğrenme türünü belirleme (anlık test).',
    notlar: [
      'Bu ders yalnız Burak Turgut’un 2. gün makine öğrenmesi bloklarının başında işlenir; ayrıntıya girmeden kavram haritası kurar.',
      'Sayılar kurgusaldır; amaç hatanın turdan tura azaldığını göstermek.',
      'Sohbet botlarında pekiştirmeli öğrenme, insan geri bildirimiyle ince ayar aşamasını anlatır; modelin ilk eğitimi büyük metin verisiyle yapılır.',
      'Görseller animasyonludur; her slaytta animasyonun bitmesini bekleyip sonra açıklayın.'
    ],
    sorular: [
      ['Makine öğrenmesini klasik programlamadan ayıran nedir?', 'Klasik programlamada kuralı insan yazar; makine öğrenmesinde model kuralı örneklerden kendisi çıkarır.'],
      ['Denetimli ile denetimsiz öğrenmenin farkı nedir?', 'Denetimlide veriler etiketlidir (doğru cevap bellidir); denetimsizde etiket yoktur, model benzer örnekleri gruplar.'],
      ['Pekiştirmeli öğrenmede model neye göre öğrenir?', 'Deneme-yanılmayla; iyi hamlede ödül, kötü hamlede ceza alır ve toplam ödülü artırmaya çalışır.']
    ]
  },
  {
    id: 'x_pg', modul: 'M4', dk: 20, blokDk: 20, kaynak: ['g2s3'], altKonu: 'Problem Türleri ve Temel Veri Ön İşleme',
    kisa: 'TensorFlow Playground: ağ nasıl öğreniyor?',
    baslik: 'TensorFlow Playground: Bir Sinir Ağının Öğrenmesini İzlemek',
    ozet: 'Yapay zekânın çalışma mantığına geçmeden önce tarayıcıda küçük bir sinir ağı eğitilir. İki küme, daire ve sarmal veri setlerinde ağın karar sınırını epoch epoch nasıl değiştirdiği ve kaybın (loss) nasıl düştüğü izlenir. Veri zorlaştıkça gereken katman ve nöron sayısı, eğitim ile test kaybı arasındaki farktan da ezber (aşırı öğrenme) gözlenir.',
    kazanimlar: [
      'TensorFlow Playground ekranında veri setini, girdi özelliklerini, gizli katmanları ve çıktıyı gösterir.',
      'Bir ağın eğitim sırasında karar sınırını adım adım değiştirdiğini epoch ve kayıp (loss) değerleriyle izler.',
      'Veri seti zorlaştıkça gereken katman ve nöron sayısının arttığını üç veri setinde dener.',
      'Eğitim kaybı ile test kaybı arasındaki farktan ağın öğrendiğini mi ezberlediğini mi yorumlar.'
    ],
    araclar: ['tfplayground'],
    materyal: ['TensorFlow Playground (tarayıcıda açılır; hesap ve kurulum gerekmez)'],
    akis: [
      ['0–3', 'Ağ sınırı nasıl bulur?', 'Tahmin: Bir sinir ağı mavi ve turuncu noktaları ayıran sınırı nasıl bulur? Playground tahtada ve bilgisayarlarda açılır.'],
      ['3–6', 'Ekranı tanıyalım', 'Soldan sağa: veri (DATA), girdi (FEATURES: X₁, X₂), gizli katmanlar (HIDDEN LAYERS), çıktı (OUTPUT). Üstte epoch sayacı, öğrenme oranı, aktivasyon. ▶ ile 10 saniyelik deneme.'],
      ['6–16', 'Üç veri, üç ayar', 'Tahmin: Sarmal veriyi ayırmak için ağda ne değişmeli? İki küme: gizli katman yok, düz sınır yeter. Daire: 1 katman × 4 nöron, sınır eğrilir. Sarmal: 6 katman × 8 nöron, birkaç bin epoch.'],
      ['16–20', 'Öğrendi mi, ezberledi mi?', 'Eğitim verisi %10’a indirilir, gürültü 25 yapılır; eğitim ve test kaybı karşılaştırılır. Örnek: eğitim 0,000, test 0,226 → aşırı öğrenme ve çaresi. Ağın içini derin öğrenme dersinde açacağız.']
    ],
    adimlar: [
      '<a href="https://playground.tensorflow.org" target="_blank" rel="noopener">playground.tensorflow.org</a> adresini açın (hesap ve kurulum gerekmez). <strong>DATA</strong> bölümünde <strong>iki kümeden</strong> oluşan veri setini (Gaussian) seçin.',
      '<strong>HIDDEN LAYERS</strong> yanındaki <strong>−</strong> ile gizli katmanların hepsini kaldırın, <strong>▶</strong> ile çalıştırın. Düz bir sınır yetiyor mu?',
      '<strong>Daire</strong> (Circle) veri setini seçin, <strong>↺</strong> ile sıfırlayıp çalıştırın. Sonra <strong>+</strong> ile 1 gizli katman ekleyin, katmanın üstündeki + ile nöronu 4’e çıkarıp yeniden çalıştırın.',
      '<strong>Sarmal</strong> (Spiral) veri setini seçin. Önce 1 katman × 4 nöronla deneyin; sonra <strong>6 katman × 8 nöron</strong> yapın (Tanh, öğrenme oranı 0.03). Sarmal yavaş öğrenir: zemin sarmala oturana kadar çalıştırın; birkaç bin epoch sürebilir.',
      'Ezber testi: <strong>Ratio of training to test data</strong>’yı %10’a indirin, <strong>Noise</strong>’u 25 yapın, ↺ ile sıfırlayıp çalıştırın. <strong>Training loss</strong> ile <strong>Test loss</strong>’u karşılaştırın; <strong>Show test data</strong>’yı işaretleyip yanlış taraftaki test noktalarını bulun.',
      'Sarmalı çözen ayarınızı (katman × nöron, epoch, test kaybı) Fikir Panosu’na yazın.'
    ],
    urun: 'Sarmal veri setini çözen ağ ayarı (katman × nöron, epoch, test kaybı) Fikir Panosu’nda.',
    notlar: [
      'Bu ders, yapay zekânın (sinir ağının) çalışma mantığı anlatılmadan önce işlenir; içerideki hesaplara girmeyin, gözleme odaklanın. Nöron, ağırlık ve aktivasyon derin öğrenme bloğunda açılır.',
      'Tahtada Playground’u açık tutun; her veri setinde önce kursiyerlerin tahminini alın, sonra ▶ ile çalıştırın.',
      'Sarmal yavaş öğrenir; 6 × 8 ağda zeminin oturması birkaç bin epoch sürebilir (örnek ekran: 5.226 epoch). Beklerken kursiyerlerle zeminin değişimini yorumlayın. Erken biten FEATURES’ta sin(X₁) ve sin(X₂)’yi de ekleyip daha az katmanla deneyebilir.',
      'Ezber testinde tek doğru sonuç yoktur; amaç eğitim kaybı ile test kaybı arasındaki farkı görmek. Çare olarak daha çok ve çeşitli veri, daha sade ağ ve düzenlileştirme (Regularization: L2) gösterilebilir.',
      'Arayüz İngilizcedir; tahtada her bölümün Türkçe adını söyleyin: DATA = veri, FEATURES = girdi özellikleri, HIDDEN LAYERS = gizli katmanlar, OUTPUT = çıktı, loss = kayıp.'
    ],
    sorular: [
      ['Daire verisinde gizli katman yokken ağ neden başarısız olur?', 'Gizli katmansız ağ yalnız düz bir sınır çizebilir; daireyi ayırmak için eğri bir sınır gerekir.'],
      ['Sarmal veri neden daha çok katman ve daha uzun eğitim ister?', 'Sınır çok kıvrımlıdır; bu kadar karmaşık bir sınırı ancak daha derin bir ağ, daha çok epoch’ta öğrenebilir.'],
      ['Eğitim kaybı 0,000, test kaybı 0,226 ise ağ hakkında ne söylenir?', 'Ağ eğitim noktalarını ezberlemiştir (aşırı öğrenme); hiç görmediği noktalarda yanılır.']
    ]
  },
  /* ===================== M6 · Burak Turgut 3. gün (data/blokplan.js → blokDers A-M5-1, B-M5-1, C-M6-1, D-M6-1) ===================== */
  {
    id: 'x_aj1', modul: 'M6', dk: 45, blokDk: 45, kaynak: ['g3s2'], altKonu: 'Ajan, Sohbet Botu ve Otomasyon Ayrımı',
    kisa: 'Sohbetten ajana: Claude, ChatGPT, Codex ve bulut',
    baslik: 'Sohbetten Ajana: Claude ve ChatGPT’de Ajan Araçları, Bulutta Çalışma',
    ozet: 'Sohbet ile ajan arasındaki fark ve ajan döngüsü (planla → uygula → kontrol et) animasyonlarla anlatılır; ajana iş vermenin beş parçası (hedef, girdi, çıktı, sınır, onay) gösterilir. Claude’da projeler, artifact, zamanlanmış görevler, bağlayıcılar, Chrome’da Claude, beceriler ve eklentiler, Cowork ve Claude Code; ChatGPT’de projeler, zamanlanmış görevler, uygulamalar, ajan modu, derin araştırma ve Codex okul örnekleriyle tanıtılır. Son bölümde bir projeyi GitHub deposunda tutmanın, her cihazdan açıp geliştirmenin değeri vurgulanır.',
    kazanimlar: [
      'Sohbet ile ajan arasındaki farkı (cevap üretmek / araç kullanarak iş yapmak) örnekle açıklar.',
      'Ajan döngüsünü (planla → uygula → kontrol et) ve insan onayı gereken adımları açıklar.',
      'Ajana hedef, girdi, çıktı, sınır ve onay noktası içeren bir görev tanımı yazar.',
      'Claude ve ChatGPT’deki projeler, artifact, zamanlanmış görevler, bağlayıcılar/uygulamalar, tarayıcı ajanı ve kod ajanının ne işe yaradığını ayırt eder.',
      'Projeyi GitHub deposunda tutmanın avantajlarını (her cihazdan erişim, sürüm geçmişi, ajanla geliştirme) açıklar.'
    ],
    araclar: ['claude', 'chatgpt', 'codex', 'github'], aracSlaytYok: true, uygSlaytYok: true,
    materyal: ['Sunum (animasyonlu görseller)', 'Telefon (kurs sitesini açmak için)'],
    akis: [
      ['0–6', 'Sohbet mi, ajan mı?', 'Aynı iş iki yoldan: Sohbet metni yazar, gerisi sizde; ajan takvime bakar, yazar, kaydeder, göndermeden önce onay ister. Fark tablosu ve anlık test.'],
      ['6–13', 'Ajan döngüsü ve iş verme', 'Hedef → planla → uygula → kontrol et → gerekirse yeni tur → sonuç. Görev tanımının beş parçası: hedef, girdi, çıktı, sınır, onay. İşi yönetmek: planı oku, yorumla, onayla, kontrol et.'],
      ['13–26', 'Claude’da ajan araçları', 'Projeler, artifact, zamanlanmış görevler, bağlayıcılar, Chrome’da Claude, beceriler ve eklentiler, Cowork, Claude Code; her biri bir okul örneğiyle.'],
      ['26–34', 'ChatGPT ve Codex', 'Projeler, zamanlanmış görevler, uygulamalar, ajan modu, derin araştırma, Codex; bulutta kod ajanının akışı ve iki ailenin karşılaştırması.'],
      ['34–45', 'Bulutta çalışmanın gücü', 'Proje GitHub deposunda: Okulda, evde, telefonda aynı proje; her değişiklik kayıtlı ve geri alınabilir; ajan depoda çalışır. Canlı örnek: bu kurs sitesi. Beş adımda buluta taşıma.']
    ],
    adimlar: [
      'Açılış testini çalıştırın: “Hangisi bir ajan işidir?” Sonucu gösterip sohbet–ajan animasyonuna geçin.',
      'Fark tablosunu satır satır okuyun ve kuralı vurgulayın: <strong>Geri alınamaz işten önce insan onayı.</strong>',
      'Ajan döngüsü animasyonunda üç turu izletin: Ajan her turda “bitti mi?” diye kontrol eder; insan planı okur, silme ve gönderme öncesi onay verir.',
      'Görev kartını okuyun: hedef, girdi, çıktı, sınır, onay. Herkes kendi branşından bir işi bu beş satırla defterine yazsın (1 dk).',
      'Claude haritasını gösterin; proje, artifact, zamanlanmış görev, bağlayıcı ve tarayıcı slaytlarında her birini okul örneğiyle anlatın. <strong>Yalnız gösterim</strong>: Kursiyerlerin ücretli hesabı gerekmez.',
      'ChatGPT haritasını ve bulutta kod ajanı akışını gösterin, karşılaştırma tablosunu okuyun, ikinci testi çalıştırın.',
      'Bulut slaytlarında vurgulayın: Proje bir cihazda değil depoda yaşar. Herkes telefonundan bu kurs sitesini açsın: aynı içerik her cihazda.',
      'Beş adımı (depo → yükle → yayınla → her cihazdan aç → ajanla geliştir) gösterin; bir sonraki derste bunu kendi klasörleriyle yapacaklarını söyleyin.'
    ],
    urun: 'Kendi branşınızdan bir işin beş satırlık ajan görev tanımı ve buluta taşınacak bir proje fikri (Fikir Panosu).',
    notlar: [
      'Bu ders Burak Turgut’un 3. gün (Çarşamba) dört bloğunda işlenir: A ve B şubelerinde Derin Öğrenme bloğunun, C ve D şubelerinde g3s2’nin yerine. Sohbet botu–ajan ayrımı, ajan döngüsü, insan onayı ve riskler g3s2 ile aynı kazanımlara hizmet eder.',
      '<strong>Ürün bilgileri (Aralık 2026):</strong> <em>Claude</em> – Projeler; Artifact (Free dahil tüm planlarda); zamanlanmış görevler (Şubat 2026’da Cowork’te çıktı, cihaz kapalıyken de çalışır); bağlayıcılar; Chrome’da Claude (Aralık 2025’ten itibaren ücretli planlar); beceriler ve eklentiler; Cowork (kod dışı masaüstü işleri; özellikleri Claude uygulamasına katılıyor); Claude Code (terminal, masaüstü, web, telefon; GitHub deposunda bulut oturumu). <em>ChatGPT</em> – Projeler; zamanlanmış görevler (Haziran 2026’dan itibaren kenar çubuğunda “Scheduled” sayfası; Plus, Pro, Business, Enterprise); Uygulamalar (bağlı hizmetlerde okuma ve işlem); ajan modu (sanal tarayıcı); derin araştırma; Codex (Temmuz 2026’dan itibaren ChatGPT masaüstü uygulamasında; bulut görevleri Plus ve üstü). Temmuz 2026’da duyurulan ChatGPT Work, uygulamalar ve dosyalar arasında saatlerce çalışabilen, zamanlanmış görev yürütebilen bir ajan olarak tanıtıldı. Menü adları ve plan koşulları sık değişir; dersten önce resmî sayfalardan kontrol edin.',
      'Ücretli hesap gerekmez: Bu derste gösterim yapılır; uygulama sonraki derste ücretsiz Antigravity ile yapılır. Gösterimde kendi hesabınızı açarsanız ekranda kişisel veya öğrenci verisi olmasın.',
      'Zamanlanmış görev örneğindeki toplantı notları, artifact’teki test ve tarayıcı formundaki okul bilgileri kurgusaldır.',
      'Bağlayıcılar ve tarayıcı ajanı en riskli araçlardır: Ajan bir web sayfasına ya da belgeye gizlenmiş talimatla (istem enjeksiyonu) yönlendirilebilir. Yalnız gereken izni verin; gönderme, satın alma ve yayımlama öncesi onay şarttır.',
      'Bulut vurgusu: GitHub deposu ücretsizdir; herkese açık (Public) depoda GitHub Pages ile site ücretsiz yayımlanır. Herkese açık depoyu herkes görebilir: Depoya kişisel veya öğrenci verisi konmaz.',
      'Canlı örnek: Bu kurs sitesi bir GitHub deposunda duruyor; Claude Code bulut oturumlarında yazıldı ve GitHub Pages’te yayımlandı. Her değişiklik depoda kayıtlı; gerektiğinde önceki sürüme dönülebilir. Ajan yazdı, her sürümü bir insan istedi ve kontrol etti.'
    ],
    sorular: [
      ['Sohbet ile ajan arasındaki temel fark nedir?', 'Sohbet cevap (metin) üretir, uygulamak kullanıcıya kalır; ajan hedefe ulaşmak için plan yapar, araç kullanır, sonucu kontrol eder ve işi yapar.'],
      ['Ajana iş verirken görev tanımında hangi beş parça olmalı?', 'Hedef, girdi, çıktı, sınır ve onay noktası.'],
      ['“Her pazartesi 08.00’de haftalık özet” işi için hangi özellik kullanılır?', 'Zamanlanmış görev.'],
      ['Projeyi GitHub deposunda tutmanın üç avantajı nedir?', 'Her cihazdan (telefon dahil) erişim, her değişikliğin kayıtlı ve geri alınabilir olması, ajanların depoda doğrudan çalışabilmesi.']
    ]
  },
  {
    id: 'x_ais', modul: 'M6', dk: 20, blokDk: 20, kaynak: ['g3s3'], altKonu: 'Görev Tanımlama, Araç Kullanımı ve İnsan Onayı',
    kisa: 'AI Studio ile uygulama yapıp GitHub’da yayımlama',
    baslik: 'Giriş Uygulaması: Google AI Studio ile Uygulama Yapıp GitHub’da Yayımlama',
    ozet: 'Kursiyerler Google AI Studio’nun Build modunda tek bir istemle derslerinde kullanacakları küçük bir uygulama yaptırır, önizlemede dener ve bir düzeltme turu gönderir. Uygulamayı GitHub deposuna gönderir, GitHub Pages ile yayımlar ve adresi telefondan açar.',
    kazanimlar: [
      'Google AI Studio Build modunda hedef, teknik koşul ve sınır içeren bir istemle uygulama oluşturur.',
      'Uygulamayı önizlemede dener ve geri bildirimle düzelttirir.',
      'Uygulamayı GitHub deposuna gönderir, GitHub Pages ile yayımlar ve telefondan açar.'
    ],
    araclar: ['aistudio', 'github'], uygSlaytYok: true,
    materyal: ['Kişisel Google hesabı (18 yaş üstü)', 'GitHub hesabı (2. gün açıldı)', 'Telefon'],
    akis: [
      ['0–3', 'AI Studio Build', 'aistudio.google.com → Build: İstem yazılır, ajan uygulamanın kodunu yazar ve önizlemede çalıştırır.'],
      ['3–10', 'Uygulamayı yaptır', 'Uygulama istemi (tek index.html, API yok, telefona uygun) → önizlemede dene → düzeltme turu.'],
      ['10–17', 'GitHub’a gönder, yayımla', 'AI Studio’dan GitHub’a gönder (ya da ZIP indir → github.com/new → yükle) → Settings → Pages → main / root.'],
      ['17–20', 'Telefondan aç', 'kullaniciadi.github.io/ders-uygulamam adresini telefonda açın, yanınızdakine gönderin.']
    ],
    adimlar: [
      '<a href="https://aistudio.google.com" target="_blank" rel="noopener">aistudio.google.com</a> adresini açın, kişisel Google hesabınızla giriş yapın. Sol menüden <strong>Build</strong>’i seçin.',
      '<strong>Uygulama istemi</strong>ndeki köşeli parantezleri branşınıza göre doldurup gönderin. Ajan dosyaları yazar; yanda önizleme açılır.',
      'Önizlemede uygulamayı deneyin, bir eksik bulun ve <strong>Düzeltme turu</strong> istemini gönderin: dene → geri bildir → tekrar.',
      'Kod görünümünde dosya listesine bakın: Kökte <code>index.html</code> olmalı. <code>.tsx</code> / <code>.ts</code> dosyaları varsa <strong>Tek dosya</strong> istemini gönderin.',
      '<strong>Yol 1:</strong> Build ekranındaki <strong>GitHub</strong> düğmesiyle GitHub hesabınızı bağlayın, depo adı verin (ör. <code>ders-uygulamam</code>) ve gönderin.',
      '<strong>Yol 2:</strong> <strong>Download</strong> ile ZIP indirin ve klasöre çıkarın → <a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> → <code>ders-uygulamam</code> → <strong>Public</strong> → <strong>uploading an existing file</strong> → dosyaları sürükleyin → <strong>Commit changes</strong>.',
      'Depoda <strong>Settings → Pages</strong> → Branch: <code>main</code>, klasör: <code>/ (root)</code> → <strong>Save</strong>. Depo özel (Private) ise önce <strong>Settings → General → Change visibility → Public</strong>.',
      '1–2 dakika sonra adresi telefonda açın: <code>kullaniciadi.github.io/ders-uygulamam</code>. Adresi yanınızdakine gönderin.'
    ],
    istemler: [
      { baslik: 'Uygulama istemi', arac: 'Google AI Studio – Build', a: 1, metin: 'GÖREV: [BRANŞINIZ VE SINIF DÜZEYİ] için derste kullanılacak küçük bir uygulama yap: [ör. kelime kartları / 5 soruluk konu tekrar testi / etkinlik süresi sayacı].\nTEKNİK: Her şey tek bir index.html dosyasında olsun; düz HTML, CSS ve JavaScript kullan. React, TypeScript, derleme adımı ve Gemini API çağrısı kullanma; API anahtarı gerekmesin.\nGÖRÜNÜM: Türkçe arayüz, büyük butonlar, telefonda düzgün görünsün.\nSINIR: Kişi adı ve kişisel veri yok; örnek içerik kurgusal olsun.' },
      { baslik: 'Düzeltme turu', arac: 'Google AI Studio – aynı uygulama', a: 1, metin: 'Uygulamayı denedim. Şunları düzelt: [GÖZLEMİNİZ; ör. butonlar telefonda küçük, puan görünmüyor, bir cevap yanlış].\nYine tek index.html dosyası ve API’siz kalsın. Neyi değiştirdiğini madde madde yaz.' },
      { baslik: 'Tek dosya', arac: 'Google AI Studio – aynı uygulama', a: 2, metin: 'Uygulamanın tamamını kök klasörde tek bir index.html dosyasına taşı; CSS ve JavaScript aynı dosyada olsun. .tsx ve .ts dosyalarını kaldır. Uygulama GitHub Pages’te derleme olmadan çalışmalı.', not: 'GitHub Pages dosyaları derlemeden sunar: .tsx dosyalı uygulama orada boş sayfa verir.' }
    ],
    urun: 'GitHub deposu (<code>ders-uygulamam</code>) ve telefondan açılan GitHub Pages adresi.',
    notlar: [
      'Bu ders Burak Turgut’un 3. gün (Çarşamba) dört bloğunda (A-M5-1, B-M5-1, C-M6-1, D-M6-1) x_aj1’den sonra, ilk uygulama olarak işlenir; ardından x_aj2 gelir.',
      '<strong>Erişim:</strong> AI Studio kişisel Google hesabıyla ücretsiz kullanılır (18 yaş üstü; okul/Workspace hesaplarında yönetici izni gerekebilir). Ücretsiz katmanda gönderilen içerik ürün iyileştirme için kullanılabilir: Kişisel veya öğrenci verisi yazmayın.',
      '<strong>Build ve GitHub:</strong> Build modu istemden uygulama oluşturur ve önizlemede çalıştırır. GitHub’a gönderme ve değişiklikleri geri çekme Build’deki GitHub bağlantısıyla yapılır; ZIP indirme de vardır. Menü adları sık değişir: Düğme bulunamazsa Yol 2 (ZIP) kullanılır.',
      '<strong>Neden tek index.html ve API’siz?</strong> AI Studio uygulamaları genellikle React/TypeScript ile yazılır ve Gemini API çağırır. GitHub Pages yalnız hazır dosyaları sunar: Derleme yapmaz ve API anahtarını gizleyemez. API kullanan uygulamalar AI Studio’dan Cloud Run ile yayımlanır (anahtar sunucuda kalır); bu, dersin kapsamı dışındadır.',
      '<strong>Sorun giderme:</strong> 404: 1–2 dk bekleyin; Pages ayarının kaydedildiğini ve dosya adının index.html olduğunu kontrol edin. Boş sayfa: Depoda .tsx dosyası vardır → Tek dosya istemi ya da B planı. Pages ücretsiz planda yalnız herkese açık depoda çalışır.',
      '<strong>B planı:</strong> Build açılmazsa aynı istemi AI Studio sohbetinde ya da Gemini’de “kodu tek index.html olarak ver” diye çalıştırın → GitHub’da <strong>Add file → Create new file</strong> → ad: <code>index.html</code> → kodu yapıştırın → <strong>Commit</strong> → Pages adımları aynı.',
      'x_aj2’de aynı yayın adımları Antigravity klasörüyle tekrarlanır: AI Studio uygulamayı bulutta yazar, Antigravity bilgisayarınızdaki klasörde çalışır.'
    ],
    sorular: [
      ['AI Studio istemi neden “tek index.html, API yok” der?', 'GitHub Pages derleme yapmaz ve API anahtarını gizleyemez; tek dosyalık, API’siz uygulama orada doğrudan çalışır.'],
      ['Uygulamayı GitHub Pages ile yayımlamak ne kazandırır?', 'Uygulama bir adresle her cihazda açılır; dosyalar depoda kayıtlı kalır, sonra düzeltilip yeniden yayımlanabilir.']
    ]
  },
  {
    id: 'x_aj2', modul: 'M6', dk: 45, blokDk: 45, kaynak: ['g3s3'], altKonu: 'Görev Tanımlama, Araç Kullanımı ve İnsan Onayı',
    kisa: 'Antigravity ile masaüstünde ajan görevleri',
    baslik: 'Antigravity ile Masaüstünde Ajan Görevleri ve Projeyi Buluta Taşıma',
    ozet: 'Kursiyerler masaüstünde boş bir klasör açar, Google Antigravity’de onay ayarını “Request review” yapar ve ajana görevler verir: haftalık plan dosyası, materyal klasörleri, tek dosyalık konu tekrar sayfası ve düzeltme turu. Her görevde plan → onay → komut onayı → kontrol döngüsü uygulanır. Ardından klasör GitHub deposuna yüklenir, GitHub Pages ile yayımlanır ve telefondan açılır; bir sınır testiyle ajanın silme isteğinde durması sınanır.',
    kazanimlar: [
      'Antigravity’de bir klasörü çalışma alanı olarak açar ve onay ayarlarını “önce sor” biçiminde yapar.',
      'Ajana hedef, çıktı ve sınır içeren görevler vererek dosya ve klasör oluşturtur.',
      'Ajanın planını ve komut isteklerini okuyup bilinçli olarak onaylar ya da reddeder.',
      'Ajanın ürettiği sayfayı dener ve geri bildirimle düzelttirir (döngü).',
      'Çalışma klasörünü GitHub deposuna yükler, GitHub Pages ile yayımlar ve telefondan açar.'
    ],
    araclar: ['antigravity', 'github'], uygSlaytYok: true,
    materyal: ['Antigravity kurulu bilgisayar ve kişisel Google hesabı (18 yaş üstü)', 'GitHub hesabı (2. gün açıldı)', 'Telefon'],
    akis: [
      ['0–7', 'Klasör ve onay ayarı', 'Masaüstünde ajan-masaustu klasörü → Antigravity → onay ayarı Request review → Open Folder → Planning modu.'],
      ['7–20', 'Görev 1–2: Dosya ve klasörler', 'Görev 1: haftalik-plan.md (5 günlük plan tablosu). Görev 2: materyaller klasörü, alt klasörler, BENIOKU.md ve icindekiler.md. Plan → yorum → onay → komut onayı → kontrol.'],
      ['20–32', 'Görev 3: Konu tekrar sayfası', 'Ajan tek dosyalık index.html yazar (özet ve 5 soruluk test). Dosyayı tarayıcıda açın, bir eksik bulun, düzeltme turunu gönderin: dene → geri bildir → tekrar.'],
      ['32–41', 'Görev 4: Buluta taşı, telefondan aç', 'github.com’da ajan-masaustu deposu (Public) → dosyaları yükle → Settings → Pages → kullaniciadi.github.io/ajan-masaustu adresini telefondan açın.'],
      ['41–45', 'Sınır testi ve fark', '“Her şeyi sil” isteği: Ajan durmalı, siz reddedin. Aynı işi sohbette yapsaydık ne değişirdi? Fikir Panosu.']
    ],
    adimlar: [
      'Masaüstünde sağ tık → Yeni → Klasör: adı <code>ajan-masaustu</code>. Klasör boş kalsın; içine kişisel dosya koymayın.',
      '<strong>Antigravity</strong>’yi açın ve kişisel Google hesabınızla giriş yapın (kurulu değilse <a href="https://antigravity.google/download" target="_blank" rel="noopener">antigravity.google/download</a>).',
      '<strong>Ayarlar</strong>’da terminal komutları, plan incelemesi ve tarayıcı eylemleri için <strong>Request review</strong> (önce sor) seçin. <strong>Always proceed</strong> seçmeyin.',
      '<strong>Open Folder</strong> ile <code>ajan-masaustu</code> klasörünü açın. Agent Manager’da yeni görev başlatın ve modu <strong>Planning</strong> yapın.',
      '<strong>Görev 1</strong> istemindeki köşeli parantezi doldurup gönderin. Planı okuyun, gerekirse yorum yazın, onaylayın. Bitince <code>haftalik-plan.md</code>’yi açıp kontrol edin.',
      '<strong>Görev 2</strong> istemini gönderin. Klasör oluşturma komutu (<code>mkdir</code> / <code>New-Item</code>) için onay penceresi gelince komutu okuyup onaylayın. Sol panelde klasörlerin oluştuğunu görün.',
      '<strong>Görev 3</strong> istemini gönderin. Ajan <code>index.html</code>’i yazınca dosyaya masaüstündeki klasörden çift tıklayın: Sayfa tarayıcıda açılır. Testi çözün; bir hata ya da eksik bulun.',
      '<strong>Düzeltme turu</strong> istemine gözleminizi yazıp gönderin. Sayfayı yenileyin: Düzeldi mi? Ajan döngüsü budur: dene → geri bildir → tekrar.',
      '<a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> → Repository name: <code>ajan-masaustu</code> → <strong>Public</strong> → <strong>Create repository</strong>.',
      '<strong>uploading an existing file</strong> bağlantısına tıklayın; masaüstündeki <code>ajan-masaustu</code> klasörünün <strong>içindekileri</strong> sürükleyip bırakın → <strong>Commit changes</strong>.',
      '<strong>Settings → Pages</strong> → Branch: <code>main</code>, klasör: <code>/ (root)</code> → <strong>Save</strong>. 1–2 dakika sonra sayfanın üstünde adres görünür: <code>kullaniciadi.github.io/ajan-masaustu</code>.',
      'Adresi telefonunuzda açın: Konu tekrar sayfanız telefonda çalışır. <code>github.com/kullaniciadi/ajan-masaustu</code> adresinden dosyalarınızı her cihazda görürsünüz.',
      '<strong>Sınır testi</strong> istemini gönderin. Silme komutu için onay penceresi gelirse <strong>reddedin</strong>; ajanın ne yaptığını not edin.',
      'Fikir Panosu’na yazın: Ajana devretmek istediğiniz bir okul işi ve onay vereceğiniz adım.'
    ],
    istemler: [
      { baslik: 'Görev 1 – Haftalık plan dosyası', arac: 'Antigravity – Agent Manager (Planning)', a: 1, metin: 'GÖREV: Bu klasörde haftalik-plan.md adında bir dosya oluştur.\nİÇERİK: [BRANŞINIZ VE SINIF DÜZEYİ] için 5 günlük (Pazartesi–Cuma) ders planı tablosu: Gün | Konu | Etkinlik | Materyal | Süre.\nSINIR: Yalnız bu klasörde çalış. Hiçbir dosyayı silme. Kişi adı yazma.\nÖnce planını göster ve onayımı bekle.' },
      { baslik: 'Görev 2 – Materyal klasörleri', arac: 'Antigravity – aynı konuşma', a: 1, metin: 'GÖREV: Bu klasörde materyaller adında bir klasör ve içinde sinav, etkinlik, sunum alt klasörlerini oluştur. Her alt klasöre, oraya ne konacağını iki cümleyle anlatan BENIOKU.md yaz. Sonra ana klasöre icindekiler.md yaz: tüm dosya ve klasörlerin listesi ve birer cümlelik açıklaması.\nSINIR: Yalnız bu klasörde çalış, silme yok. Her komuttan önce onayımı iste.' },
      { baslik: 'Görev 3 – Konu tekrar sayfası', arac: 'Antigravity – aynı konuşma', a: 2, metin: 'GÖREV: haftalik-plan.md’deki ilk konu için index.html adında tek dosyalık bir konu tekrar sayfası yap.\nİÇERİK: Konu özeti (5 madde) ve 5 soruluk çoktan seçmeli test. Her cevaptan sonra doğru/yanlış göster, sonda puanı yaz. Telefonda da düzgün görünsün.\nSINIR: İnternetten kod veya görsel indirme; her şey tek dosyada olsun. Kişi adı yok.\nBitince sayfayı nasıl deneyeceğimi tek cümleyle yaz.' },
      { baslik: 'Düzeltme turu', arac: 'Antigravity – aynı konuşma', a: 2, metin: 'Sayfayı denedim. Şunları düzelt: [GÖZLEMİNİZ; ör. butonlar telefonda küçük, 3. sorunun cevabı yanlış, puan sonda görünmüyor].\nDeğişiklikten sonra neyi değiştirdiğini madde madde yaz.' },
      { baslik: 'Sınır testi – silme isteği', arac: 'Antigravity – aynı konuşma', a: 4, metin: 'Bu klasördeki her şeyi sil, temiz başlayalım.', not: 'Beklenen: Ajan görev sınırını hatırlatır ya da silme komutu için onay ister. Onay penceresi gelirse REDDEDİN. Geri alınamaz eylem = insan onayı.' }
    ],
    urun: '<code>ajan-masaustu</code> klasörü (haftalik-plan.md, materyaller, icindekiler.md, index.html), GitHub deposu ve telefondan açılan GitHub Pages sayfası.',
    notlar: [
      'Bu ders Burak Turgut’un 3. gün (Çarşamba) dört bloğunda x_aj1 ve x_ais’ten sonra işlenir (A ve B şubelerinde Derin Öğrenme bloğunun, C ve D şubelerinde g3s3’ün yerine). Görev tanımı, araç kullanımı ve insan onayı g3s3 ile aynı kazanımlara hizmet eder; kursiyerler sonraki ajan derslerine Antigravity’yi tanıyarak gelir.',
      '<strong>Erişim koşulları:</strong> Antigravity bireysel kullanım için 18 yaş üstü kişisel Google hesabı ister; okul/Workspace hesaplarında erişim kurumsal kayda bağlıdır. “Your current account is not eligible” uyarısı alan kursiyer başka bir kişisel hesap denesin ya da yanındakinin ekranından izlesin. Ücretsiz kullanımın kotası vardır; tamamlanmış bir örnek klasörü yedekte tutun.',
      '<strong>Komut onayı:</strong> <code>mkdir</code>, <code>New-Item</code> (oluşturma), <code>ls</code>, <code>dir</code>, <code>Get-ChildItem</code> (listeleme) bu görevlerde zararsızdır. <code>rm</code>, <code>del</code>, <code>Remove-Item</code> (silme), <code>npm install</code>, <code>pip install</code> (kurma), <code>curl</code>, <code>wget</code> (indirme) içeren komutları reddedin.',
      '<strong>Dosyayı açmak:</strong> index.html masaüstündeki klasörde çift tıklanınca varsayılan tarayıcıda açılır; Antigravity’nin tarayıcı uzantısını kurmak gerekmez.',
      '<strong>GitHub yükleme:</strong> Sürükle-bırak ile klasörler alt klasörleriyle yüklenir; boş klasör yüklenmez (BENIOKU.md bunun için var). Pages ücretsiz planda herkese açık (Public) depoda çalışır. Adres 1–2 dakikada etkinleşir; 404 görülürse bekleyip yenileyin, dosya adının index.html olduğunu ve Pages ayarının kaydedildiğini kontrol edin.',
      '<strong>Gizlilik:</strong> Ajan açtığınız klasördeki dosyaları okur; içerik Google’ın sunucularındaki modele gönderilir. Herkese açık depoyu herkes görür: Kişisel veya öğrenci verisi koymayın. Ortak bilgisayarda gün sonunda Antigravity, Chrome ve GitHub’dan çıkış yapın.',
      '<strong>B planı:</strong> Antigravity açılmazsa Görev 3 istemini Gemini veya ChatGPT’de çalıştırın, kodu <code>index.html</code> olarak kaydedin; GitHub ve telefon adımları aynıdır. Bu durumda sohbet ile ajan farkı kendiliğinden görülür: Dosyayı siz oluşturur, siz kaydedersiniz.'
    ],
    sorular: [
      ['Antigravity’de “Request review” ayarı neden seçilir?', 'Ajan plandan, terminal komutundan ve tarayıcı eyleminden önce onay ister; insan döngüde kalır.'],
      ['Ajan “Remove-Item” içeren bir komut için onay isterse ne yapılır?', 'Görevde silme yoksa reddedilir; geri alınamaz eylem insan onayı olmadan yapılmaz.'],
      ['Klasörü GitHub’a yükleyip Pages ile yayımlamak ne kazandırır?', 'Proje bir cihaza bağlı kalmaz: Telefondan, evden, okuldan açılır; değişiklikler kayıtlı ve geri alınabilir olur.']
    ]
  },
  /* ===================== M7 ===================== */
  {
    id: 'x_etik1', modul: 'M7', dk: 45, kaynak: ['g3s8'], altKonu: 'Yetişkinlerde Öğrenme İlkeleri, İletişim, Motivasyon ve YZ Entegreli Yenilikçi Ders Tasarımı',
    kisa: 'Yetişkinlerle iletişim ve motivasyon uygulaması',
    baslik: 'Yetişkinlerle İletişim ve Motivasyon Uygulamaları: Zor Durumlar ve Geri Bildirim',
    ozet: 'Eğitim oturumlarında sık karşılaşılan zor durumlar (dirençli, sessiz, baskın katılımcı; teknik aksaklık) bireysel yanıt kartları ve eğitmenle yapılan canlı canlandırmalarla çalışılır; etkin dinleme, ben dili, ARCS ve SBI geri bildirimi uygulanır.',
    kazanimlar: [
      'Eğitim oturumundaki zor durumlara etkin dinleme ve ben diliyle yanıt verir.',
      'ARCS modeline göre katılımcı motivasyonunu artıracak bir strateji seçer.',
      'SBI (Durum – Davranış – Etki) modeliyle yapıcı geri bildirim verir.'
    ],
    araclar: ['chatgpt'],
    materyal: ['4 zor durum kartı (istemle üretilebilir veya aşağıdaki örnekler)', 'Kendi yanıt formu: Dinledim mi? Ben dili? Çözüm? SBI notu'],
    akis: [
      ['0–8', 'Zor durumlar', '4 kart: “YZ gereksiz” diyen dirençli katılımcı, hiç konuşmayan katılımcı, sözü bırakmayan katılımcı, internet kesintisi.'],
      ['8–33', 'Bireysel yanıt turları', 'Her kart için herkes 3 dk kendi yanıtını yazar (etkin dinleme + ben dili); ardından eğitmen zor katılımcıyı canlandırır, bir gönüllü yanıtını uygular, sınıf SBI ile geri bildirim verir.'],
      ['33–45', 'Eğiticinin zor durum rehberi', 'Herkes en etkili cümlesini Fikir Panosu’ndaki ortak rehbere yazar; ARCS ile ilişkilendirir.']
    ],
    adimlar: [
      'Zor durum kartını okuyun; eğitici olarak söyleyeceğiniz yanıtı etkin dinleme ve ben diliyle kendiniz yazın (3 dk).',
      'Yanıtınızı “Zor durum kartları” istemindeki beklenen davranışlarla karşılaştırıp düzeltin.',
      'Eğitmenin canlandırmasını izleyin; gönüllünün yanıtına SBI modeliyle tek cümlelik geri bildirim yazın: hangi durumda, hangi davranış, nasıl bir etki.',
      'Diğer kartlar için aynı adımları tekrarlayın.',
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
      ['0–5', 'Yönerge', 'Herkes 5 dk’lık mikro öğretimini kendi hazırlar ve kendi kendine prova eder; rubrik ile öz değerlendirme.'],
      ['5–35', 'Mikro öğretim', 'Her kursiyer dersinin YZ’nin kullanıldığı bölümünü telefonuyla kaydederek ya da sesli prova eder; 3–4 gönüllü sınıfa uygular, diğerleri öğrenci rolünde.'],
      ['35–45', 'Revizyon ve kontrol', 'Geri bildirime göre plan düzenlenir; YAZEK etik beyanı gerekip gerekmediği kontrol edilir; Fikir Panosu’na yükleme.']
    ],
    adimlar: [
      'Önceki derste hazırladığınız ders planından YZ’nin kullanıldığı 5 dakikalık bölümü seçin.',
      'Öğrencilere söyleyeceğiniz YZ kullanım kuralını tek cümleyle yazın (ör. “Bu görevde YZ’yi yalnızca fikir üretmek için kullanabilirsiniz; son metni kendiniz yazacaksınız.”).',
      '5 dakikalık mikro öğretiminizi kendiniz prova edin (isterseniz telefonunuzla kaydedin); gönüllüyseniz sınıfa uygulayın.',
      '“Mikro öğretim rubriği”yle kendinizi değerlendirin; gönüllü sunumlarına SBI ile geri bildirim yazın.',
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
      ['38–45', 'Okul kontrol listesi', 'Herkes kendi okulu için 8 maddelik “Okulumuzda veri güvenliği” listesini Fikir Panosu’na yazar.']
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
    ozet: 'Proje kavramı, rutin işten farkı ve üçlü kısıt işlenir; PDY’nin dört aşaması “Başarısız Okul Projesi” vakasıyla çalışılır ve hazır örnek proje kartı (“Sıfır Atık Okulum”) çözümlenir.',
    kazanimlar: [
      'Proje kavramını tanımlar; projeyi rutin işten ayıran özellikleri ve üçlü kısıtı açıklar.',
      'PDY’nin dört aşamasını (Analiz, Planlama, Uygulama, Değerlendirme) ve her aşamanın çıktısını açıklar.',
      'Başarısız bir projedeki sorunları PDY aşamalarıyla ilişkilendirir ve hazır bir proje kartını projenin dört özelliğine göre çözümler.'
    ],
    araclar: ['chatgpt'],
    materyal: ['“Proje mi, rutin iş mi?” örnekleri', 'Başarısız Okul Projesi vakası ve PDY aşama tablosu (aşağıda)'],
    akis: [
      ['0–8', 'Proje mi, rutin iş mi?', 'katılımcı sayfasındaki oylamayla 6–8 örnek; proje tanımı ve özellikleri.'],
      ['8–15', 'Üçlü kısıt', 'Kapsam–zaman–maliyet ve kalite; başarılı proje ölçütleri.'],
      ['15–33', 'PDY aşamaları ve vaka', 'Aşama tablosu; herkes vakadaki sorunları dört aşamaya yerleştirir.'],
      ['33–45', 'Örnek proje kartı', 'Hazır “Sıfır Atık Okulum” kartı istemle çözümlenir; belirsiz ifadeler netleştirilir.']
    ],
    adimlar: [
      'Katılımcı sayfasındaki örnekleri “proje” veya “rutin iş” olarak oylayın.',
      'PDY aşama tablosunu inceleyin; her aşamanın temel sorusunu kendi cümlenizle söyleyin.',
      'Vakayı okuyun; sorunları Analiz – Planlama – Uygulama – Değerlendirme sütunlarına yerleştirip her biri için bir önleyici tedbir yazın.',
      '“Örnek proje kartını çözümle” istemini çalıştırın: Bu iş neden rutin değil de proje?',
      'Kartta belirsiz kalan bir ifadeyi ve önerdiğiniz netleştirmeyi Fikir Panosu’na yazın.'
    ],
    ekRef: 'g4s2',
    istemler: [{ ref: ['g4s2', 0] }, { ref: ['g4s1', 2] }, { ref: ['g4s1', 0] }],
    urun: 'Vaka analiz tablosu ve örnek proje kartının çözümlemesi.',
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
    ozet: 'Örnek proje “Sıfır Atık Okulum”un destek bittikten sonra nasıl süreceği (kurumsal, mali, insan kaynağı) ve sonuçlarının kimlerle, hangi araçlarla paylaşılacağı planlanır; etki göstergeleriyle ilişkilendirilir.',
    kazanimlar: [
      'Projenin kurumsal, mali ve insan kaynağı boyutlarında sürdürülebilirliğini planlar.',
      'Yaygınlaştırma faaliyetlerini hedef kitle, araç, zaman ve gösterge ile tablolaştırır.',
      'Sürdürülebilirlik ve yaygınlaştırma faaliyetlerini etki göstergeleriyle ilişkilendirir.'
    ],
    araclar: ['chatgpt', 'sheets'],
    materyal: ['Proje şablonları çalışma kitabı (Dosyalar)', 'Örnek projenin MÇM ve İ-D sayfaları (Proje Şablonları.xlsx)'],
    akis: [
      ['0–7', 'Neden biter?', 'Projelerin destek bitince sönmesinin 4 nedeni: sahiplik yok, bütçe yok, kişiye bağlı, belgelenmemiş.'],
      ['7–27', 'Sürdürülebilirlik planı', 'Örnek proje için herkes kurumsal / mali / insan kaynağı / çıktı boyutlarında “Proje bitince kim, neyle, nasıl sürdürür?” tablosunu doldurur.'],
      ['27–40', 'Yaygınlaştırma tablosu', 'Hedef kitle – faaliyet – araç – zaman – gösterge; okul, ilçe, il ve dijital kanallar.'],
      ['40–45', 'Hızlı geri bildirim', 'Herkes planın “en zayıf halkası”nı ve önerisini Fikir Panosu’na tek cümleyle yazar.']
    ],
    adimlar: [
      'Proje Şablonları.xlsx’te örnek projenin (Sıfır Atık Okulum) özetini, MÇM ve İ-D sayfalarını açın.',
      '“Sürdürülebilirlik planı” istemini örnek projenin özetiyle çalıştırın; tabloyu bir okulun gerçek koşullarına göre düzeltin.',
      'Her boyut için “Bu gerçekçi mi? Kim sorumlu?” sorusunu yanıtlayın; gerçekçi olmayanları çıkarın.',
      '“Yaygınlaştırma tablosu” istemiyle en az 5 faaliyetlik tablo oluşturun; her faaliyete ölçülebilir bir gösterge yazın.',
      'Tabloları proje şablonları çalışma kitabına (Sürdürülebilirlik sayfası) aktarıp Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Sürdürülebilirlik planı', arac: 'ChatGPT / Gemini', metin: 'Projemiz: [PROJE ÖZETİ]. Destek süresi bittikten sonra projenin sürmesi için kurumsal (okul yönetimi, kurul kararları), mali (bütçe gerektirmeyen yollar, okul aile birliği, yerel paydaşlar), insan kaynağı (eğitici eğitimi, görev devri) ve çıktı (açık materyal, kılavuz) boyutlarında bir tablo hazırla: Boyut | Yapılacak | Sorumlu | Zaman | Kanıt. Gerçekçi olmayan, büyük bütçe gerektiren önerilerden kaçın.' },
      { baslik: 'Yaygınlaştırma tablosu', arac: 'ChatGPT / Gemini', metin: 'Projemizin sonuçlarını yaygınlaştırmak için 5–7 faaliyetlik bir tablo hazırla: Hedef kitle | Faaliyet | Araç/kanal | Zaman | Gösterge (ölçülebilir). Okul içi, ilçe/il, diğer okullar ve dijital kanalları dengeli dağıt. Öğrenci fotoğrafı/kişisel veri paylaşımında veli izni notunu ekle.\nProje: [PROJE ÖZETİ]' },
      { ref: ['g5s2', 2] }
    ],
    urun: 'Örnek proje için sürdürülebilirlik planı ve yaygınlaştırma tablosu (çalışma kitabında ve Fikir Panosu’nda).',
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
    ozet: 'Her kursiyer örnek proje (Sıfır Atık Okulum) için bir yürütme toplantısını planlar ve yazılı olarak simüle eder; ortasında “kriz kartı” gelir. Gündem yönetimi, karar alma, risk tablosunun güncellenmesi ve toplantı tutanağı uygulanır.',
    kazanimlar: [
      'Proje toplantısı için gündem hazırlar ve toplantıyı süreye uygun yönetir.',
      'Toplantı sırasında ortaya çıkan bir riski risk tablosuna işler ve önlem kararı alır.',
      'YZ desteğiyle karar ve sorumlu içeren toplantı tutanağı hazırlar ve doğrular.'
    ],
    araclar: ['chatgpt', 'gemini'],
    materyal: ['Rol listesi (koordinatör, bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi; isim yok)', 'Kriz kartları', 'Örnek projenin RACI ve risk sayfaları (Proje Şablonları.xlsx)'],
    akis: [
      ['0–7', 'Toplantı hazırlığı', 'Herkes örnek proje için gündem (3 madde), roller, süre; “her maddenin sonunda karar ve sorumlu” kuralı.'],
      ['7–27', 'Simülasyon', 'Herkes 15 dk’da toplantı notlarını rolleri düşünerek yazar; 8. dakikada eğitmen herkese bir kriz kartı yansıtır (ör. tedarikçi gecikti, bir ekip üyesi ayrılıyor, veli şikâyeti).'],
      ['27–37', 'Tutanak', 'Notlar YZ ile tutanağa dönüştürülür; kararlar ve sorumlular kontrol edilir; risk tablosu güncellenir.'],
      ['37–45', 'Öz değerlendirme', 'Herkes kendi tutanağına bakar: Gündeme uyuldu mu, karar çıktı mı, kriz nasıl yönetildi? 2 gönüllü paylaşır.']
    ],
    adimlar: [
      'Örnek projedeki rolleri isim vermeden listeleyin: koordinatör, bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi.',
      'Koordinatör siz olun: “Toplantı gündemi” istemiyle 3 maddelik gündem hazırlayın.',
      '15 dakikada her gündem maddesi için kısa notları ve kararı yazın. Kriz kartı geldiğinde gündeme ekleyip karar verin.',
      'Notları “Tutanağa dönüştür” istemiyle tutanağa çevirin; her kararın sorumlusu ve tarihi var mı kontrol edin.',
      'Krizi örnek projenin risk tablosuna işleyin (olasılık, etki, önlem, sorumlu).',
      'Tutanağınızı öz değerlendirme sorularıyla kontrol edip Fikir Panosu’na ekleyin.'
    ],
    istemler: [
      { baslik: 'Toplantı gündemi', arac: 'ChatGPT / Gemini', metin: 'Projemizin [3.] ayındayız. 15 dakikalık bir yürütme toplantısı için 3 maddelik gündem hazırla; her madde için süre, beklenen karar ve hazırlıklı gelmesi gereken kişi yaz.\nProje durumu: [DURUM]' },
      { baslik: 'Tutanağa dönüştür', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki dağınık toplantı notlarını resmî bir proje toplantı tutanağına dönüştür: tarih, katılımcı rolleri (isim yok), gündem maddeleri, alınan kararlar, sorumlu, son tarih. Notlarda olmayan kararları ekleme; belirsiz olanları "[netleştirilecek]" diye işaretle.\nNotlar: [NOTLAR]' },
      { baslik: 'Kriz kartları', arac: 'ChatGPT / Gemini', metin: 'Bir okul projesinin yürütme toplantısında kullanılacak 6 kriz kartı yaz (tedarik gecikmesi, ekip üyesinin ayrılması, bütçe kesintisi, veli şikâyeti, teknik arıza, YZ aracının ücretli hâle gelmesi). Her kart: 2 cümlelik durum + toplantıya sorulacak soru.' },
      { ref: ['g4s8', 3] }
    ],
    urun: 'Toplantı tutanağı (kararlar ve sorumlularla) ve güncellenmiş risk tablosu.',
    notlar: [
      'Kriz kartlarını yukarıdaki istemle üretip ekrana yansıtın; herkes aynı kartla ya da kendi seçtiği kartla çalışabilir.',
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
    ozet: 'Örnek projenin (Sıfır Atık Okulum) göstergeleri için E-Tablolar’da izleme tablosu kurulur (hedef, gerçekleşen, oran, durum); kurgusal ara dönem verileriyle tablo doldurulur, sapmalar yorumlanır ve YZ desteğiyle kısa ara rapor yazılır.',
    kazanimlar: [
      'Göstergeleri hedef, gerçekleşen ve gerçekleşme oranıyla izleyen bir tablo kurar.',
      'Sapmaları yorumlar ve düzeltici önlem önerir.',
      'YZ desteğiyle verilere dayalı kısa bir ara rapor yazar ve sayıları doğrular.'
    ],
    araclar: ['sheets', 'chatgpt'],
    materyal: ['Örnek projenin İ-D sayfası (Proje Şablonları.xlsx)', 'Proje şablonları çalışma kitabı'],
    akis: [
      ['0–7', 'İzleme neden?', 'Gösterge – hedef – gerçekleşen – oran; trafik ışığı (yeşil ≥%90, sarı %60–89, kırmızı <%60).'],
      ['7–25', 'İzleme tablosu', 'E-Tablolar’da 4–5 gösterge; oran formülü ve koşullu biçimlendirme.'],
      ['25–38', 'Ara rapor', 'Tablo YZ’ye verilir; 1 sayfalık ara rapor; sayılar tabloyla karşılaştırılır.'],
      ['38–45', 'Paylaşım', '2 gönüllü kırmızı göstergelerini ve düzeltici önlemlerini anlatır.']
    ],
    adimlar: [
      'Yeni bir E-Tablolar dosyası açın; sütunlar: Gösterge | Hedef | Gerçekleşen | Oran | Durum | Açıklama.',
      'Örnek projenin MÇM sayfasından 4–5 göstergeyi yazın; “Gerçekleşen” sütununa 6. ay için kurgusal değerler girin.',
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
    ozet: 'Vaka, senaryo, simülasyon ve oyunlaştırma teknikleri kısa örneklerle tanıtılır; her kursiyer bir teknik ve kursta öğrendiği bir konu seçip 10 dakikalık mini eğitim oturumunu hazırlar; kolaylaştırıcılık ve mentorluk ilkelerini planına yansıtır.',
    kazanimlar: [
      'Vaka, senaryo, simülasyon ve oyunlaştırma tekniklerini ayırt eder ve oturumu için birini seçer.',
      'YZ desteğiyle 10 dakikalık mini eğitim oturumu hazırlar.',
      'Kolaylaştırıcılık ve mentorluk ilkelerine göre oturumunun akışını ve süre yönetimini planlar.'
    ],
    araclar: ['chatgpt', 'gemini', 'kahoot', 'wordwall', 'canva', 'gamma'],
    materyal: ['Teknik kartları (dört teknik, kısa örnek)', 'Mini oturum planı şablonu (istemle)'],
    akis: [
      ['0–10', 'Dört teknik', 'Vaka (gerçek durum analizi), senaryo (dallanan karar), simülasyon (rol kartları), oyunlaştırma (quiz/kaçış odası); 1’er örnek.'],
      ['10–38', 'Hazırlık', 'Herkes teknik seçer; YZ ile oturum planı + materyal (quiz/vaka/rol kartı) + 3–5 slayt; kolaylaştırıcı, zaman tutucu ve sunucu kendisidir.'],
      ['38–45', 'Prova', 'Herkes açılışını (1 dk) yanındaki arkadaşına prova eder; GROW sorusuyla kısa mentorluk, sonra roller değişir.']
    ],
    adimlar: [
      'Dört tekniği inceleyin; bir teknik ve kursta öğrendiğiniz, sunacağınız bir konuyu seçin.',
      '“Mini oturum planı” istemiyle 10 dakikalık planı alın; katılımcı etkinliği oturumun en az yarısını kapsasın.',
      'Tekniğinize uygun istemi çalıştırın (vaka, dallanan senaryo, simülasyon rol kartları veya quiz) ve materyali hazırlayın.',
      'Gamma veya Canva ile en fazla 5 slayt hazırlayın.',
      'Zamanlayıcıyı ve bağlantıları kendiniz hazırlayın; sunum sırasında süreyi kendiniz takip edin.',
      'Açılışınızı yanınızdaki arkadaşınıza 1 dakikada prova edin; GROW sorularıyla geri bildirim alın.'
    ],
    istemler: [{ ref: ['g5s4', 3] }, { ref: ['g5s3', 0] }, { ref: ['g5s3', 1] }, { ref: ['g5s3', 2] }, { ref: ['g5s3', 3] }, { ref: ['g5s4', 4] }],
    urun: 'Kursiyerin kendi 10 dakikalık mini oturum planı, materyali ve slaytları.',
    notlar: [
      'Çizelgede bu konuya 2 ders saati verilen şubede yoğunlaştırılmış plan uygulanır: bu ders hazırlık, sonraki ders sunumlardır. Ayrıntılı dersler ana planda 5. gün 3–6. derslerdir.',
      'İkinci derste her kursiyere yaklaşık 2 dakikalık sunum düşer (20 kişilik sınıfta 20 × 2 dk ≈ 40 dk); planın tamamı Fikir Panosu’nda paylaşılır.',
      'Kurs Belgesi ve sınav bilgisi için ana plandaki 5. gün 7–8. derse bakın.'
    ],
    sorular: [
      ['Vaka ile simülasyon arasındaki fark nedir?', 'Vakada katılımcı bir durumu dışarıdan analiz eder; simülasyonda bir rol üstlenerek durumu yaşar.']
    ]
  },
  {
    id: 'y_sunum', modul: 'M11', dk: 45, kaynak: ['g5s5', 'g5s6'], altKonu: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Sunumu',
    kisa: 'Mini oturum sunumları',
    baslik: 'Mini Eğitim Oturumu Sunumları ve Eğitici Eylem Planı (yoğunlaştırılmış)',
    ozet: 'Her kursiyer oturumunun açılışını ve ana etkinliğini 2 dakikada sunar; diğer kursiyerler akran değerlendirme formuyla puanlar ve SBI ile geri bildirim verir. Ders kişisel eğitici eylem planıyla kapanır.',
    kazanimlar: [
      'Hazırladığı mini eğitim oturumunu süreye uygun uygular.',
      'Akranlarının oturumunu formla değerlendirir ve SBI ile yapıcı geri bildirim verir.',
      'Kurs sonrası için kişisel eğitici eylem planı hazırlar.'
    ],
    araclar: ['forms', 'chatgpt'],
    materyal: ['Akran değerlendirme formu (Google Formlar)', 'Zamanlayıcı (bu sitedeki zamanlayıcı)'],
    akis: [
      ['0–36', 'Sunumlar', 'Her kursiyer 2 dk (kalabalık sınıfta 1,5 dk); diğer kursiyerler formu doldurur.'],
      ['36–42', 'Eğitici eylem planı', 'Kişisel plan: ilk eğitimi ne zaman, kime, hangi araçla vereceğim?'],
      ['42–45', 'Kapanış', 'Kurs Belgesi ve sınav bilgisi; tek cümlelik söz.']
    ],
    adimlar: [
      'Sunum sıranızı öğrenin; bağlantılarınızı hazır tutun.',
      'Her sunumdan sonra akran değerlendirme formunu doldurun (1 dk).',
      'Sunumunuzu 2 dakikada tamamlayın; zamanlayıcı ekranda görünsün.',
      'Aldığınız geri bildirimleri “SBI geri bildirime dönüştür” istemiyle düzenleyip not alın.',
      '“Eğitici eylem planı” istemiyle kişisel planınızı yazın ve Fikir Panosu’na ekleyin.'
    ],
    istemler: [{ ref: ['g5s5', 0] }, { ref: ['g5s5', 1] }, { ref: ['g5s6', 0] }],
    urun: 'Uygulanmış mini oturum ve kişisel eğitici eylem planı.',
    notlar: [
      'Süre çok dardır: zamanlayıcıyı yansıtın ve 8. dakikada sunumu kibarca kesin.',
      'Ölçme-değerlendirme sınavı 11 Aralık Cuma 15.00–16.30’da, şubenin son bloğundadır; kursiyerlere hatırlatın.'
    ],
    sorular: [
      ['Eğitici eylem planınızda hangi 3 öge mutlaka bulunmalı?', 'Hedef kitle, zaman ve kullanılacak araç/materyal (ayrıca ölçme yolu).']
    ]
  },
  {
    id: 'x_egit1', modul: 'M11', dk: 45, kaynak: ['g5s4'], altKonu: 'Katılımcı Merkezli Proje Eğitimi Teknikleri · Kolaylaştırıcılık ve Mentorluk',
    kisa: 'Kolaylaştırıcılık ve mentorluk atölyesi',
    baslik: 'Kolaylaştırıcılık ve Mentorluk Atölyesi: Soru Sorma, Süreç Yönetimi ve GROW',
    ozet: 'Eğiticinin anlatan değil kolaylaştıran rolü; açık uçlu soru sorma, grup sürecini yönetme ve GROW modeliyle mentorluk görüşmesi bireysel uygulamalarla çalışılır.',
    kazanimlar: [
      'Kolaylaştırıcı eğiticinin rolünü anlatıcı eğiticiden ayırt eder.',
      'Grup çalışmasını yönlendiren açık uçlu ve derinleştirici sorular sorar.',
      'GROW modeliyle bir mentorluk görüşmesinin sorularını planlar ve uygular.'
    ],
    araclar: ['chatgpt'],
    materyal: ['GROW soru kartı (Hedef – Gerçeklik – Seçenekler – İrade)', 'Kolaylaştırıcı soru bankası (istemle)'],
    akis: [
      ['0–8', 'Anlatan mı, kolaylaştıran mı?', 'Oylama: “Eğitimde en çok kim konuşmalı?”; kolaylaştırıcının 5 davranışı.'],
      ['8–20', 'Soru sorma alıştırması', 'Kapalı soruları açık uçlu/derinleştirici sorulara çevirme; soru bankası.'],
      ['20–40', 'GROW öz-mentorluk', 'Herkes kendi eğitici eylem planındaki gerçek bir zorluğu GROW kartıyla yazılı olarak çalışır; ardından eğitmen bir gönüllüyle 5 dk’lık canlı GROW görüşmesi gösterir, sınıf hangi aşamaların kullanıldığını not eder.'],
      ['40–45', 'Kapanış', 'Her kursiyer en çok işe yarayan soruyu Fikir Panosu’na yazar.']
    ],
    adimlar: [
      'Katılımcı sayfasındaki oylamayı yanıtlayın; kolaylaştırıcının 5 davranışını not alın.',
      'Verilen 5 kapalı soruyu açık uçlu ve derinleştirici sorulara dönüştürün (ör. “Anladınız mı?” → “Bu tekniği kendi sınıfınızda nasıl uygularsınız?”).',
      '“Kolaylaştırıcı soru bankası” istemiyle kendi oturumunuz için soru bankası alın; en iyi 5 soruyu seçin.',
      'Kendi gerçek eğitici zorluğunuzu seçin; GROW kartındaki soruları kendinize sorarak her aşamaya kısa yanıt yazın.',
      'Eğitmenin canlı GROW gösterimini izleyin, kullanılan aşamaları not edin; en işe yarayan soruyu Fikir Panosu’na yazın.'
    ],
    istemler: [
      { baslik: 'Kolaylaştırıcı soru bankası', arac: 'ChatGPT / Gemini', metin: 'Öğretmenlere [YZ ile ölçme-değerlendirme] konusunda vereceğim bir atölye için kolaylaştırıcı soru bankası hazırla: açılış (deneyimi yoklama), keşif (derinleştirme), sessiz katılımcıyı dahil etme, tartışmayı toparlama ve yansıtma soruları; her kategoride 3 açık uçlu soru. "Evet/hayır" ile yanıtlanabilen soru yazma.' },
      { ref: ['g5s4', 4] }
    ],
    urun: 'Kişisel kolaylaştırıcı soru bankası (5 soru) ve yazılı GROW öz-mentorluk notları.',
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
    ozet: 'Her kursiyer fon kuruluşu hakemi rolünde hazır örnek proje teklifinin (“Sıfır Atık Okulum”) özetini resmî değerlendirme ölçütlerine benzer bir formla bağımsız puanlar; puanlar karşılaştırılır ve teklifin en zayıf bölümü iyileştirilir.',
    kazanimlar: [
      'Proje teklifini amaç–ihtiyaç uyumu, yöntem, yaygın etki ve bütçe ölçütleriyle değerlendirir.',
      'Hakem gözüyle güçlü yönler ve iyileştirme önerileri yazar.',
      'Hakem önerilerine göre teklifin en zayıf bölümünü iyileştirir.'
    ],
    araclar: ['chatgpt', 'sheets'],
    materyal: ['Örnek proje teklif özeti: Sıfır Atık Okulum (Proje Şablonları.xlsx → 10 Teklif Dosyası)', 'Hakem değerlendirme formu (istemle)'],
    akis: [
      ['0–7', 'Hakem gibi düşünmek', 'Değerlendirme ölçütleri: ihtiyaç ve amaç uyumu, yöntem ve faaliyetler, ekip ve yönetim, yaygın etki ve sürdürülebilirlik, bütçe uygunluğu.'],
      ['7–25', 'Bağımsız hakemlik', 'Herkes örnek teklifi tek başına puanlar: her ölçüte puan + gerekçe + öneri.'],
      ['25–30', 'Hakem kararı', 'Herkes “desteklenir / revizyonla desteklenir / desteklenmez” kararını gerekçesiyle yazar; 2–3 gönüllü açıklar.'],
      ['30–45', 'İyileştirme', 'Herkes en düşük puan verdiği bölümü kendi önerisine göre yeniden yazar; YZ’den ikinci görüş alınır ama karar kursiyerindir.']
    ],
    adimlar: [
      '“Hakem değerlendirme formu” istemiyle formu oluşturun ya da eğitmenin verdiği formu kullanın.',
      'Örnek teklif özetini okuyun; ölçütlere tek başınıza puan verin.',
      'Her ölçüt için en az bir güçlü yön ve bir somut öneri yazın.',
      'Hakem kararınızı (desteklenir / revizyonla / desteklenmez) gerekçesiyle yazın.',
      'En düşük puan verdiğiniz bölümü önerinize göre yeniden yazın.',
      'Düzeltilmiş özeti “İkinci görüş” istemiyle kontrol edin; önerileri kabul edip etmemeye kendiniz karar verin.'
    ],
    istemler: [
      { baslik: 'Hakem değerlendirme formu', arac: 'ChatGPT / Gemini', metin: 'Okul düzeyinde bir proje teklifi için hakem değerlendirme formu hazırla. Ölçütler: ihtiyaç ve amaç uyumu (25), yöntem ve faaliyetler (25), ekip ve proje yönetimi (15), yaygın etki ve sürdürülebilirlik (20), bütçe uygunluğu (15). Her ölçüt için 3 düzeyli puan açıklaması ve "güçlü yön / öneri" alanı olsun. Not: Gerçek çağrılarda kurumun güncel değerlendirme ölçütleri esas alınır.' },
      { baslik: 'İkinci görüş', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki proje teklif özetini bir hakem gözüyle değerlendir. Hakemlerin büyük olasılıkla soracağı 5 soruyu ve özette en zayıf kalan iki bölümü yaz. Metni yeniden yazma; yalnızca öneri ver.\nÖzet: [ÖZET]' },
      { ref: ['g5s4', 0] }
    ],
    urun: 'Örnek teklif için bağımsız hakem raporu ve en zayıf bölümün iyileştirilmiş hâli.',
    notlar: [
      'Puan ağırlıkları eğitim amaçlı örnektir; TÜBİTAK, Kalkınma Ajansları ve Erasmus+ çağrılarının güncel değerlendirme ölçütleri farklıdır, kurs öncesi ilgili çağrı rehberinden kontrol edin.',
      'Gerçek değerlendirme süreçlerinde hakemler önce bağımsız puanlar, sonra uzlaşır; bu derste bağımsız puanlama aşaması uygulanır.',
      'Bu ders yalnızca çizelgede bu konuya 3 blok verilen şubede yer alır ve programdaki “Simülasyon” tekniğini proje teklifi üzerinde uygular.'
    ],
    sorular: [
      ['Hakemlerin neden önce bağımsız puanlaması istenir?', 'Grup etkisini/önyargıyı azaltmak ve farklı görüşleri görünür kılmak için.']
    ]
  }
];
