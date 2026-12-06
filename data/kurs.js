/* Kurs genel bilgileri, modüller, hazırlık listesi ve dosyalar */
window.KURS = window.KURS || {};
window.KURS.gunler = window.KURS.gunler || [];

window.KURS.meta = {
  ad: 'Marifet Projesi Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi Kursu',
  kurum: 'MEB · Millî Eğitim Akademisi · Mesleki Gelişim Programı',
  kod: '3.02.03.02.103',
  giris: 'Bu site, 40 ders saatlik kursu <strong>5 gün × 8 ders saati</strong> olarak planlar. Her ders için kazanımlar, dakika dakika akış, kullanılacak araçlar, adım adım uygulama, kopyalanabilir hazır istemler, beklenen ürün, eğitmen notları ve kontrol soruları hazırdır. İlk 24 saat (1–3. gün) yapay zekâ, sonraki 14 saat proje yönetimi ve eğiticilik becerileri, son 2 saat sınavdır.',
  kazanimlar: [
    'Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029) hedeflerini ve eğitim uygulamalarını bilir.',
    'Yapay zekâ okuryazarlığı kazanarak etkili prompt (istem) yazma tekniklerini (5 “S” modeli, rol, ton, kısıtlama, çıktı formatı) uygular.',
    'Büyük dil modelleri (LLM) ile müfredat içerikleri, afiş, kavram kartı, infografik, ders klibi, kısa animasyon, avatar ve sesli anlatım materyalleri üretir.',
    'Farklı yapay zekâ araçlarından alınan çıktıları birleştirip düzenler; içerik doğrulama, telif hakkı, kişisel/öğrenci verisi mahremiyeti ve etik ilkelere uygun hareket eder.',
    'Makine öğrenmesi problem türlerini ve temel işlem basamaklarını kavrar.',
    'Teachable Machine ile örnek bir sınıflandırma modeli eğitir.',
    'Orange yazılımı ile temel veri işleme, görselleştirme ve karar ağacı uygulaması yapar.',
    'Yapay sinir ağlarının temel yapısını ve derin öğrenmenin çalışma mantığını açıklar; STEM odaklı gerçek hayat problemlerine yönelik yapay zekâ çözüm örneklerini kavrar.',
    'Yapay zekâ ajanı, sohbet botu ve otomasyon arasındaki farkları açıklar; görev tanımlama, araç kullanımı, insan onayı ve çıktı doğrulama adımlarını içeren eğitim veya proje yönetimi odaklı basit bir ajan uygulaması geliştirir ve test eder.',
    'Proje hazırlama süreçlerini, Sorun Ağacını, Mantıksal Çerçeve Matrisini (MÇM), faaliyet planlamasını ve bütçelendirmeyi eksiksiz uygular.',
    'Ulusal (TÜBİTAK, TEKNOFEST, Kalkınma Ajansları vb.) ve uluslararası (Erasmus+/AB) fon sağlayan kuruluşların yapısını bilir ve örnek proje teklif dosyası hazırlar.',
    'Proje ekiplerinin yönetimini, iletişim ve görünürlük çalışmalarını, risk yönetimini, izleme-değerlendirme ve etki analizini yürütür.',
    'Yetişkin eğitimi ilkelerini, katılımcı merkezli öğretim tekniklerini (vaka, senaryo, simülasyon), kolaylaştırıcılık/mentorluk becerilerini ve yetişkinlerle etkili iletişim yöntemlerini eğitim oturumlarında uygular.'
  ],
  grupProjesi:
    '<p><strong>Kurs boyunca ayrı bir proje, tema veya ekip çalışması yoktur.</strong> Her derste uygulamalı örnekler vardır; kursiyerler bu örnekleri ders içinde, YZ araçlarıyla kendileri uygular. İsteyen örneği kendi branşına uyarlayabilir.</p>' +
    '<p><strong>Proje yönetimi dersleri (4–5. gün):</strong> sorun ağacı, MÇM, Gantt, bütçe, risk ve izleme-değerlendirme araçları hazır bir örnek proje (“Sıfır Atık Okulum”, Proje Şablonları.xlsx) üzerinde uygulanır.</p>' +
    '<p><strong>Son gün:</strong> her kursiyer kursta öğrendiği bir konudan 3 dakikalık mini eğitim oturumu kesiti sunar (+1 dk soru).</p>',
  kullanim:
    '<ul>' +
    '<li><strong>Gün sayfası:</strong> saat çizelgesi + 8 ders kartı. Kartı açınca akış, adımlar ve istemler görünür.</li>' +
    '<li><strong>📽️ Projeksiyonda göster:</strong> dersin kazanımları, akışı, adımları ve istemleri slayt gibi tam ekranda açılır (←/→ geçiş, A+/A− yazı boyutu, Esc çıkış). Eğitmen notları yansıtılmaz.</li>' +
    '<li><strong>Kopyala / Yansıt:</strong> her istemi tek tıkla panoya alın veya büyük ekranda gösterin. <span class="etiket">[köşeli parantez]</span> kısımlarını değiştirin.</li>' +
    '<li><strong>⏱ Zamanlayıcı:</strong> bireysel uygulamalar için sağ üstte; “Büyük göster” ile projeksiyona yansıtılır.</li>' +
    '<li><strong>Tamamlandı + Notlarım:</strong> ilerleme ve notlar bu tarayıcıda saklanır; Ayarlar’dan notlarınızı indirebilirsiniz.</li>' +
    '<li><strong>🎤 Konuşma metni:</strong> her dersin akışındaki her bölüm için söylenecek cümleler ve ▸ ile yapılacak eylemler (yalnızca bu kılavuzda).</li>' +
    '<li><strong>👥 Katılımcı Sayfası:</strong> kursiyerlerin takip edeceği ayrı bağlantı (yukarıdaki Bağlantılar kartı): akış, istemler, dosyalar ve kendi notları; eğitmen notları, cevaplar ve sınav yoktur.</li>' +
    '<li><strong>⚙️ Ayarlar:</strong> başlangıç saati, ders/teneffüs/öğle süreleri ve katılımcı bağlantısı.</li>' +
    '<li><strong>Arama:</strong> “/” tuşuyla aramaya geçin; ders, istem, araç ve dosyalarda arar.</li>' +
    '</ul>',
  kosullar:
    '<ul>' +
    '<li>Kursiyer sayısı her eğitim ortamı için en fazla <strong>20</strong>; eğitim, kursiyer sayısı kadar internet bağlantılı bilgisayar ve projeksiyon/etkileşimli tahta bulunan bilgisayar laboratuvarında uygulamalı yapılır.</li>' +
    '<li>Yöntemler: aktif öğrenme, problem temelli öğrenme, vaka analizi, grup çalışması, atölye ve senaryo tabanlı öğretim.</li>' +
    '<li>Ölçme: tüm konuları kapsayan <strong>50 soruluk, 5 seçenekli</strong> çoktan seçmeli test; 100 tam puan üzerinden <strong>50 ve üzeri</strong> alanlar başarılıdır ve “Kurs Belgesi” alır.</li>' +
    '<li>MEB hizmet içi eğitimlerinde bir ders saati <strong>50 dakikadır</strong>; mazeretsiz devam zorunludur, mazeretli devamsızlık toplam sürenin beşte birini aşamaz (güncel yönetmeliği kontrol edin).</li>' +
    '</ul>'
};

window.KURS.moduller = [
  { id: 'M1', ad: 'Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)', kisa: 'Politika Belgesi', saat: 1 },
  { id: 'M2', ad: 'Yapay Zekâ Okuryazarlığı, Araç Seçimi ve Prompt Mühendisliği', kisa: 'Okuryazarlık & İstem', saat: 3 },
  { id: 'M3', ad: 'Üretken YZ ile Eğitim Materyalleri ve İçerik Üretimi', alt: 'Görsel Üretimi (Afiş, İnfografik, Kavram Kartı) · Metin/Görselden Video ve Animasyon Hazırlama (Avatar, Altyazı, Senaryo) · Metinden Sese Dönüştürme/Müzik Üretimi · Yapay Zekâ Destekli İçerik İş Akışı ve Portfolyo', kisa: 'Üretken YZ', saat: 6 },
  { id: 'M4', ad: 'Makine Öğrenmesi, Veri Analitiği ve Uygulamaları', alt: 'Problem Türleri ve Temel Veri Ön İşleme, Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı, Orange ile Veri Görselleştirme ve Karar Ağacı Uygulaması', kisa: 'Makine Öğrenmesi', saat: 5 },
  { id: 'M5', ad: 'Derin Öğrenme, Yapay Sinir Ağları ve STEM', alt: 'Yapay Sinir Ağlarının Temel Yapısı, Derin Öğrenmenin Çalışma Mantığı ve Gerçek Hayat Problemlerine STEM Odaklı YZ Çözüm Örnekleri', kisa: 'Derin Öğrenme & STEM', saat: 2 },
  { id: 'M6', ad: 'Yapay Zekâ Ajanları ve İnsan Denetimli İş Akışları', alt: 'Ajan, Sohbet Botu ve Otomasyon Ayrımı; Görev Tanımlama, Araç Kullanımı ve İnsan Onayı; Eğitim veya Proje Yönetimine Yönelik Basit Ajan Uygulaması, Çıktı Doğrulama ve Test', kisa: 'YZ Ajanları', saat: 4 },
  { id: 'M7', ad: 'Etik, Veri Güvenliği ve Yetişkin Eğitimi Pedagojisi', alt: 'Kişisel/Öğrenci Verisi Mahremiyeti, Telif Hakları, Yanlış Bilgi ve Kaynak Doğrulama, Yetişkinlerde Öğrenme İlkeleri, İletişim, Motivasyon ve YZ Entegreli Yenilikçi Ders Tasarımı', kisa: 'Etik & Pedagoji', saat: 3 },
  { id: 'M8', ad: 'Proje Temelleri ve PDY Aşamaları', alt: 'Proje Kavramı, Proje Döngüsü Yönetimi (PDY) Aşamaları (Analiz, Planlama, Uygulama, Değerlendirme), Ulusal ve Uluslararası Fon Kuruluşları (TÜBİTAK, Kalkınma Ajansları, Erasmus+)', kisa: 'Proje & PDY', saat: 3 },
  { id: 'M9', ad: 'Mantıksal Çerçeve Yaklaşımı ve Tasarım', alt: 'Sorun Ağacı ve İhtiyaç Analizi, Mantıksal Çerçeve Matrisi (MÇM) Oluşturma, Faaliyet Planlaması ve Bütçe Analizi', kisa: 'MÇY & MÇM', saat: 4 },
  { id: 'M10', ad: 'Proje Ekip Yönetimi, Risk ve Sürdürülebilirlik', alt: 'Proje Ekip Yönetimi, İletişim ve Görünürlük, Risk Yönetimi, İzleme-Değerlendirme ve Etki Analizi', kisa: 'Ekip, Risk, İ-D', saat: 3 },
  { id: 'M11', ad: 'Eğitici Becerileri ve Uygulamalı Proje Sunumları', alt: 'Katılımcı Merkezli Proje Eğitimi Teknikleri (Vaka, Senaryo, Simülasyon, Oyunlaştırma), Örnek Proje Teklifi / Mini Eğitim Oturumu Hazırlama ve Sunumu', kisa: 'Eğiticilik & Sunum', saat: 4 },
  { id: 'M12', ad: 'Ölçme ve Değerlendirme (Sınav)', kisa: 'Sınav', saat: 2 }
];

window.KURS.sinavBilgi = 'Resmî programdaki ölçme biçimine uygun hazırlanmış 50 soruluk, 5 seçenekli deneme sınavı. Her soru 2 puandır; 25 doğru = 50 puan (başarı sınırı). Sorular modüllere ders saatiyle orantılı dağıtılmıştır. <strong>Site herkese açık olduğundan gerçek sınavda soruları değiştirerek veya karıştırarak kullanın.</strong> Google Formlar’da otomatik puanlanan test oluşturmak için aşağıdaki Apps Script dosyasını kullanabilirsiniz.';

window.KURS.hazirlik = [
  {
    baslik: '0) Resmî programın uygulama koşulları (Program, 5. bölüm)',
    aciklama: 'Programda yazılı koşullar. Kurs başlamadan hepsi sağlanmış olmalıdır.',
    maddeler: [
      'Eğitim görevlisi: “Eğitimde Yapay Zekâ Kullanımı veya Proje Yönetimi” konusunda uzman akademisyen ya da bu alanda hizmet içi eğitim veren öğretmen/uzman.',
      'Kursiyer sayısı bu eğitim ortamında <strong>20 kişiyi geçmiyor</strong>.',
      'Bilgisayar laboratuvarında <strong>kursiyer sayısı kadar internet bağlantılı bilgisayar</strong> ve projeksiyon cihazı ya da etkileşimli tahta var.',
      'Oturma düzeni <strong>etkin iletişime</strong> uygun (U düzeni; herkesin kendi bilgisayarı var, ekranı ve birbirini görebiliyor).',
      'Kursiyer sayısına uygun <strong>ışık ve ses düzeni</strong> (hoparlör, gerekirse mikrofon; projeksiyon için ışık ayarı) sağlandı.',
      'Eğitim içerikleri <strong>uygun materyallerle</strong> destekleniyor (bu sitedeki dosyalar, yazdırılmış kartlar, örnek ürünler).',
      'Eğitim yüz yüze yapılacak; ölçme için 50 soruluk, 5 seçenekli test hazır (5. gün, son 2 ders saati).'
    ]
  },
  {
    baslik: '1) Kurstan 2–3 hafta önce: laboratuvar ve ağ',
    maddeler: [
      '20 bilgisayar, projeksiyon/etkileşimli tahta, hoparlör; mümkünse her bilgisayarda <strong>web kamerası ve mikrofon</strong> (Teachable Machine, ses kaydı). Kamera yoksa kursiyer telefonunun kamerasıyla çalışır (Teachable Machine telefonda da açılır).',
      'Güncel Chrome veya Edge tarayıcısı; açılır pencere ve kamera/mikrofon izinleri açık.',
      '<strong>Orange Data Mining</strong> tüm bilgisayarlara kurulu (orangedatamining.com/download – yönetici yetkisi gerekir). Açılışta “Datasets” penceresinin çalıştığını deneyin.',
      'Video düzenleme: Windows 11’de yerleşik <strong>Clipchamp</strong> veya CapCut masaüstü uygulaması.',
      '<strong>Google Antigravity</strong> tüm bilgisayarlara kurulu (antigravity.google/download – Windows, macOS, Linux; yönetici yetkisi gerekebilir). Ajanın tarayıcı aracı için <strong>Google Chrome</strong> kurulu. Bir kişisel hesapla açıp 3. günün Örnek 1’ini okul ağında baştan sona deneyin (giriş ve model bağlantıları engellenmemeli).',
      '<strong>Ağ testi:</strong> Araç Kütüphanesi’ndeki tüm adresleri laboratuvar bilgisayarından ve okul ağından açın. Engellenen siteler için il/ilçe BT birimiyle iletişime geçin; gerekirse mobil erişim noktası yedeği hazırlayın.',
      'Okul (Workspace for Education) hesaplarında Gemini, NotebookLM, AI Studio ve Apps Script yönetici tarafından kapatılmış olabilir; kursiyerlerin <strong>kişisel Google hesabı</strong> kullanmasını planlayın.'
    ]
  },
  {
    baslik: '2) Kurstan 1 hafta önce: kursiyer hesapları',
    aciklama: 'Hesap açmayı kursun ilk saatine bırakmayın. Aşağıdaki e-postayı kursiyerlere gönderin.',
    maddeler: [
      '<strong>Google hesabı</strong> (Gemini ve Beceriler, NotebookLM, Google AI Studio, E-Tablolar/Apps Script, Teachable Machine’i Drive’a kaydetme, Formlar, Sites, <strong>Antigravity</strong>). Antigravity 18 yaş üstü <strong>kişisel</strong> hesap ister; mümkünse kursiyerler kurstan önce antigravity.google’dan uygulamayı açıp “hesap uygun değil” uyarısı almadıklarını denesin.',
      '<strong>Microsoft hesabı</strong> (Copilot, Designer, Clipchamp).',
      '<strong>Canva</strong> hesabı (öğretmenler Canva Eğitim için başvurabilir; doğrulama birkaç gün sürebilir).',
      'ChatGPT, Fikir Panosu, Napkin AI, ElevenLabs, Suno, HeyGen ve Adobe Express (isteğe bağlı) için ücretsiz hesap. Google ile giriş seçeneği olanlar hızlıdır.',
      'Kursiyerlerden kendi branşlarından bir konu/kazanım ve bir ders planı örneği getirmelerini isteyin (öğrenci verisi olmadan).'
    ],
    istem: { baslik: 'Kursiyerlere hazırlık e-postası taslağı', arac: 'ChatGPT / Gemini', metin: 'Bir eğitici eğitimi kursuna katılacak öğretmenlere gönderilecek resmî ama sıcak bir hazırlık e-postası yaz. Kurs: "Marifet Projesi Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi", [TARİH] tarihleri arasında, [YER] adresinde, 5 gün; Pazartesi 09.30–17.40 (09.30’da açılış), Salı–Cuma 09.00–16.30.\nE-postada şunlar olsun:\n1) Kurstan önce açılması gereken hesaplar: Google, Microsoft, Canva (öğretmen hesabı), ChatGPT, Fikir Panosu.\n2) Getirilecekler: kendi branşından bir konu/kazanım, varsa kulaklık.\n3) Öğrenci verisi içeren hiçbir dosyanın getirilmemesi gerektiği.\n4) Sınav bilgisi: 50 soru, 5 seçenek, 50 puan ve üzeri başarılı.\nEn fazla 200 kelime, maddeli, konu satırı önerisiyle.' }
  },
  {
    baslik: '3) Materyaller',
    maddeler: [
      'Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029) PDF’i (YEĞİTEK) – yerel kopyası ortak klasörde.',
      'MEB YZ etik belgeleri: Yapay Zekâ Uygulamaları Etik Kurulu Yönergesi, Eğitimde YZ Uygulamaları Etik Kılavuzu, YAZEK bilgilendirmesi (yazek.meb.gov.tr) – güncel sürümler.',
      'Fon rehberleri (güncel): TÜBİTAK 2204-A/B ve 4006 çağrıları, ilinizdeki kalkınma ajansının son program rehberi, Erasmus+ Program Rehberi (Türkiye Ulusal Ajansı).',
      'Teachable Machine için temiz atık nesneleri: kâğıt/karton, plastik şişe, metal kutu (her kursiyere yetecek kadar; 2–3 kişi bir seti sırayla kullanabilir).',
      'Flipchart, yapışkan not (3 renk), kalın kalemler, bant; yazdırılmış kartlar (Dosyalar → Yazdırılabilir Kartlar ve Kanvaslar).',
      'Bu sitedeki dosyalar: veri setleri, Proje Şablonları.xlsx, marifet-ajan.zip (Antigravity örnek klasörü), B planı için Proje Ajanı kodu ve SKILL.md → ortak Drive klasörüne.',
      '3. gün ajan vakaları: Claude vakalarının ve Claude Code + Cowork / ChatGPT Codex karşılaştırmasının kaynak sayfaları (3. gün, 2. ders eğitmen notları) – gösterimden önce açıp rakamları, plan ve özellik adlarını kontrol edin.',
      'Katılımcı sayfası: Her bloğun sunumunda QR kodu hazırdır; oylama, kelime bulutu ve Fikir Panosu bu sayfada çalışır (ek hesap gerekmez).'
    ]
  },
  {
    baslik: '4) Eğitmenin B planı örnekleri (önceden üretin)',
    aciklama: 'Ücretsiz kotalar dolabilir veya site engellenebilir. Her ürün türünden bir örneğiniz hazır olsun.',
    maddeler: [
      'Bir afiş, bir infografik ve 4 kavram kartı',
      '60 saniyelik bir video ve 30 saniyelik avatar klibi; bir seslendirme ve bir şarkı (MP3)',
      'Eğitilmiş bir Teachable Machine modeli (paylaşılabilir bağlantısıyla) ve Drive’a kayıtlı proje dosyası',
      'Orange iş akışı dosyası (.ows) – öğrenci veri setiyle',
      'Antigravity örnekleri: Örnek 1’in çıktıları (ozet.md, gorevler.csv) ve dört araçtan (A–D) en az birinin tamamlanmış klasörü',
      'Antigravity hiç çalışmazsa: Gemini’de “Proje Asistanı” becerisi (Özelleştir → Beceriler) ve kurulmuş, çalışan Proje Ajanı e-tablosu',
      'Örnek proje: Proje Şablonları.xlsx içindeki doldurulmuş örnek'
    ]
  },
  {
    baslik: '5) Her sabah',
    maddeler: [
      'Projeksiyon, ses ve internet testi; günün araçlarına bir kez giriş yapın.',
      'Günün sayfasını açın; “Bu gün için hazırlık” kutusunu kontrol edin.',
      'Zamanlayıcıyı açık tutun; etkinlik sonuçları tahtada ve kılavuzda canlı görünür.',
      'Önceki günün “Soru Otoparkı”ndaki sorulara ilk 5 dakikada yanıt verin.'
    ]
  },
  {
    baslik: '6) Her akşam',
    maddeler: [
      'Tamamlanan dersleri işaretleyin, notlarınızı yazın.',
      'Kursiyerlerin 3-2-1 yansıtmalarını okuyun (3 öğrendiğim, 2 uygulayacağım, 1 sorum).',
      'Ertesi günün kotası sınırlı araçları için yedek hesap/araç belirleyin.'
    ]
  }
];

window.KURS.dosyalar = [
  { ad: 'Proje Şablonları (Excel)', tur: 'XLSX · 10 sayfa', yol: 'dosyalar/marifet-proje-sablonlari.xlsx', aciklama: 'Paydaş analizi, sorun ağacı, MÇM, faaliyet planı (otomatik Gantt), bütçe (formüllü, dolaylı maliyet oranı ayarlanabilir), risk matrisi (otomatik skor ve renk), RACI, izleme-değerlendirme, iletişim-görünürlük planı ve <strong>proje teklif dosyası kontrol listesi</strong> (programdaki “örnek proje teklif dosyası hazırlar” kazanımı için). Doldurulmuş örnek içerir; Google E-Tablolar’da da açılır.', ilgili: ['g4s1', 'g4s2', 'g4s4', 'g4s5', 'g4s6', 'g4s7', 'g4s8', 'g5s1', 'g5s2', 'g5s4'] },
  { ad: 'Rakam tanıma atölyesi (Colab not defteri)', tur: 'IPYNB · Google Colab', yol: 'dosyalar/derin-ogrenme/tahmin-atolyesi.ipynb', aciklama: 'Derin öğrenme dersi için: Google Colab’a yüklenip hücreleri sırayla çalıştırılır, kod yazmak gerekmez. <strong>1A–1D:</strong> MNIST el yazısı rakamlarıyla sinir ağını eğitme, test etme ve tahmin grafiği; <strong>1E:</strong> kendi yazdığınız rakamı deneme; ek olarak kıyafet tanıma ve sera sıcaklığı (sayı tahmini). Her bölümde “Ne olacak?” açıklaması var.', ilgili: ['g3s1'] },
  { ad: 'Spyder projesi: adım adım kılavuz', tur: 'HTML · macOS + Windows', yol: 'dosyalar/spyder-proje/index.html', ac: true, aciklama: '<strong>46 adım, 7 uygulama</strong> (numaralar slaytlarla aynı; her adımda kopyalanacak komut, doğru sonuç ve olmazsa ne yapılacağı): Spyder ve Python kurulumu, Mac/Windows komutları, sanal ortam, kütüphaneler, Spyder bağlantısı, kamera izinleri, MediaPipe modeli; kamera, el tanıma, <strong>Akıllı Yaya Geçidi</strong>, <strong>Virtual Paint V2</strong>, <strong>yüz ifadesi analizi</strong>, <strong>sanal piyano</strong> ve <strong>sanal prova kabini</strong> tam kodları; yüz ve vücut modelleri, kullanım, hatalar ve resmî kaynaklar; Akıllı Yaya Geçidi’nin <strong>GitHub Pages’te web’de yayımlanması</strong> (Adım 41–46). Her komut ve kod tek tıkla kopyalanır.', ilgili: ['x_py1', 'x_py2', 'x_py3', 'g2s3'] },
  { ad: 'Spyder projesi kodları (ZIP)', tur: 'ZIP · 7 Python dosyası', yol: 'dosyalar/spyder-proje.zip', aciklama: '<code>kamera.py</code> (27), <code>el_test.py</code> (62), <code>akilli_trafik.py</code> (103), <code>sanal_paint.py</code> (309), <code>yuz_ifade_analizi.py</code> (138), <code>sanal_piyano.py</code> (153), <code>sanal_prova_kabini.py</code> (362 satır) ve OKUBENI. <code>GoruntuIsleme</code> klasörüne çıkarın; model dosyaları (<code>gesture_recognizer.task</code>, <code>face_landmarker.task</code>, <code>pose_landmarker_lite.task</code>) Google’ın resmî adresinden ayrıca indirilir.', ilgili: ['x_py1', 'x_py2', 'x_py3'] },
  { ad: 'Kaynak kitap: Yapay Zekâ ve Makine Öğrenmesi 11-12 (MEB)', tur: 'PDF · 210 sayfa · meslek.meb.gov.tr', yol: 'https://meslek.meb.gov.tr/upload/dersmateryali/pdf/YAPAY%20ZEK%C3%82%20VE%20MAK%C4%B0NE%20%C3%96%C4%9ERENMES%C4%B0%2011-12%20(Bili%C5%9Fim%20Teknolojileri).pdf', ac: true, aciklama: 'MEB Mesleki ve Teknik Eğitim Genel Müdürlüğü ders materyali (Bilişim Teknolojileri). 2. Öğrenme Birimi: makine öğrenmesi türleri, temel terimler, süreç, performans ölçümü, regresyon, K-NN, karar ağacı. ML modülündeki temel örnekler bu kitaptan uyarlanmıştır.', ilgili: ['g2s3', 'g2s7'] },
  { ad: 'Örnek ML ders sayfası (GitHub Pages için)', tur: 'HTML · tek dosya', yol: 'dosyalar/ml-sayfam/index.html', ac: true, aciklama: 'Antigravity ile üretilebilecek “Makine Nasıl Öğrenir?” sayfasının örneği: problem türleri, mini test ve Teachable Machine modelini <code>model/</code> klasöründen (ya da bağlantıdan) çalıştıran bölüm. <strong>B planı:</strong> Ctrl+S ile <code>index.html</code> olarak kaydedip GitHub deponuza yükleyin.', ilgili: ['g2s3', 'g2s5'] },
  { ad: 'Akıllı Yaya Geçidi: web sürümü (GitHub Pages için)', tur: 'HTML · tek dosya · kamera', yol: 'dosyalar/akilli-yaya-gecidi/index.html', ac: true, aciklama: 'Spyder’daki <code>akilli_trafik.py</code>’nin tarayıcıda çalışan sürümü: açık avuç → talep sesi → 5 sn kırmızı → 30 sn yeşil. Model tarayıcıda çalışır; kamera görüntüsü gönderilmez, kaydedilmez. Önce canlı örnek olarak açın, sonra <code>index.html</code> adıyla kendi deponuzda yayımlayın (Adım 41–46). Eğitim simülasyonudur.', ilgili: ['g2s3', 'x_py2'] },
  { ad: 'Hata yaparak öğrenme (temsilî simülasyon)', tur: 'HTML · tarayıcıda çalışır', yol: 'dosyalar/sinir-agi-egitimi/index.html', ac: true, aciklama: 'Sinir ağlarına giriş dersi için: Kedi ya da köpek fotoğrafı seçilir, <strong>Modeli eğit (+1 Epoch)</strong> düğmesiyle model tur tur eğitilir; tahmin et → karşılaştır → hatayı hesapla → ağırlıkları güncelle adımları ve hata değerinin (loss) azalması izlenir. Gerçek model eğitimi değildir; değerler örnek olarak belirlenmiştir.', ilgili: ['g2s8'] },
  { ad: 'Veri seti: Piknik kararı', tur: 'CSV · 14 satır', yol: 'dosyalar/piknik.csv', aciklama: 'Karar ağacını elle ve Orange’da kurmak için klasik küçük veri seti (hava, sıcaklık, nem, rüzgâr → piknik).', ilgili: ['g2s7'] },
  { ad: 'Antigravity örnek klasörü: marifet-ajan (ZIP)', tur: 'ZIP · 5 dosya', yol: 'dosyalar/marifet-ajan.zip', aciklama: 'Google Antigravity ile yapılan ajan uygulamaları için çalışma klasörü: 3 kurgusal bilim fuarı toplantı notu (Örnek 1: özet ve görev listesi), istem enjeksiyonu test dosyası ve OKUBENI. Masaüstüne çıkarıp Antigravity’de <strong>Open Folder</strong> ile açın. Bütün içerik kurgusaldır.', ilgili: ['g3s2', 'g3s3', 'g3s4', 'g3s5'] },
  { ad: 'Proje Ajanı (Apps Script kodu)', tur: 'Google Apps Script', yol: 'dosyalar/proje-ajani.gs', aciklama: '<strong>B planı</strong> (Antigravity çalışmazsa): Google E-Tablolar + Gemini API ile insan onaylı basit ajan: kişisel veri filtresi, plan + taslak üretimi, otomatik doğrulama, onay kutusu, Google Doküman oluşturma, günlük kaydı ve test senaryoları.', ilgili: ['g3s4', 'g3s5'] },
  { ad: 'Gemini becerisi: Okul Proje Asistanı (SKILL.md)', tur: 'Markdown · beceri dosyası', yol: 'dosyalar/okul-proje-asistani/SKILL.md', aciklama: '<strong>B planı</strong> (Antigravity çalışmazsa): Gemini → Özelleştir → Beceriler bölümüne yüklenebilen hazır beceri: plan sunup onay bekleyen, kişisel veri ve yetki sınırlarına uyan proje asistanı. Köşeli parantezleri düzenleyip yükleyin.', ilgili: ['g3s3'] },
  { ad: 'Teachable Machine Model Test Sayfası', tur: 'Web sayfası', yol: 'araclar/tm-test.html', ac: true, aciklama: 'Teachable Machine’den “Upload my model” ile aldığınız paylaşılabilir bağlantıyı yapıştırın; web kamerasıyla canlı tahmin yapın. Kendi sayfanıza eklemek mümkün olmazsa B planı olarak kullanılır.', ilgili: ['g2s5'] },
  { ad: 'Yazdırılabilir Kartlar ve Kanvaslar', tur: 'Web sayfası (yazdır)', yol: 'araclar/kartlar.html', ac: true, aciklama: 'ML senaryo kartları, ajan senaryo kartları, STEM vaka kartları, etik vaka kartları, ML Problem Kanvası, Ajan Tasarım Kanvası, sunum değerlendirme rubriği. Tarayıcıdan yazdırın.', ilgili: ['g2s3', 'g2s5', 'g3s1', 'g3s2', 'g3s3', 'g3s6', 'g5s5'] },
  { ad: 'Deneme Sınavı → Google Form oluşturucu', egitmen: true, tur: 'Google Apps Script', yol: 'dosyalar/sinav-google-form.gs', aciklama: 'Deneme sınavındaki 50 soruyu, her biri 2 puanlık, otomatik puanlanan bir Google Formlar testine dönüştürür (soru sırası karıştırılır). script.google.com → Yeni proje → kodu yapıştır → formOlustur’u çalıştır.', ilgili: ['g5s7'] }
];

/* Sınıfla paylaşım düğmesi (sağ alt köşedeki penguen): eğitmen ve katılımcı ekranlarında görünür, ortak pano yeni sekmede açılır.
   Excalidraw ortak odası: uygulama ve hesap gerekmez; telefon tarayıcısından da yazılıp çizilebilir. */
window.KURS.paylasim = {
  ad: 'Lazguen',
  metin: 'Sınıfla paylaş',
  url: 'https://excalidraw.com/#room=456a57736682fab48173,rTWiHNPgnZHXIDH1Ly4eoA'
};
