/* 5. GÜN – Risk, izleme-değerlendirme ve sürdürülebilirlik, eğitici becerileri, sunumlar, sınav */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 5, renk: 'g5', kisa: 'Risk, İ-D, Eğiticilik, Sınav',
  baslik: 'Risk ve İzleme-Değerlendirme · Eğitici Becerileri ve Uygulamalı Proje Sunumları · Ölçme ve Değerlendirme',
  ozet: 'Proje dosyası risk yönetimi, izleme-değerlendirme, etki analizi ve sürdürülebilirlik planıyla tamamlanır. Katılımcı merkezli eğitim teknikleri deneyimlenir; her kursiyer kendi proje teklifini sunar ve mini eğitim oturumundan kısa bir kesiti canlı uygular. Kurs 50 soruluk sınavla kapanır.',
  urunler: ['Risk kaydı ve risk matrisi', 'İzleme-değerlendirme planı, Kirkpatrick ölçme araçları, sürdürülebilirlik planı', 'Katılımcı merkezli etkinlik tasarımı (vaka/senaryo/simülasyon/oyun)', '1 sayfalık proje teklifi özeti + sunum', '10 dakikalık mini eğitim oturumu', 'Kişisel eğitici eylem planı'],
  hazirlik: ['Sunum sırası ve süre kartları (her kursiyere 4 dk: 2 dk teklif + 2 dk mini oturum kesiti)', 'Akran değerlendirme formu (Google Formlar) ve QR kodu', 'Sınav: soru kitapçıkları/optik formlar veya Google Formlar testi hazır, oturma düzeni', 'Kurs değerlendirme anketi bağlantısı'],
  saatler: [
    /* ---------------- 1. DERS ---------------- */
    {
      id: 'g5s1', modul: 'M10', parca: '2/3', kisa: 'Risk yönetimi',
      baslik: 'Risk Yönetimi',
      ozet: '“Pre-mortem” etkinliğiyle projeler “başarısız olmuş” varsayılarak riskler bulunur. Riskler olasılık × etki matrisiyle önceliklendirilir; kaçınma, azaltma, aktarma ve kabul stratejileriyle yanıt ve risk sahibi belirlenir. YZ/KVKK riskleri özellikle ele alınır.',
      kazanimlar: [
        'Risk, sorun ve varsayım kavramlarını ayırt eder.',
        'Riskleri tanımlar ve olasılık × etki matrisiyle önceliklendirir.',
        'Riskler için kaçınma, azaltma, aktarma ve kabul etme stratejilerinden uygun olanı seçer; risk sahibi ve erken uyarı göstergesi belirler.'
      ],
      araclar: ['sheets', 'chatgpt', 'gemini'],
      materyal: ['Proje Şablonları.xlsx → “6 Risk Matrisi” (otomatik skor ve renk)', 'MÇM’deki varsayımlar'],
      akis: [
        ['0–10', 'Pre-mortem', '“Proje bitti ve başarısız oldu. Neden?” Herkes 3 dk sessizce yazar, sonra tahtada birlikte toplanır.'],
        ['10–20', 'Kavramlar', 'Risk (henüz olmamış, olabilir) – sorun (olmuş) – varsayım (dış koşul). Olasılık (1–5) × Etki (1–5); düşük 1–6, orta 8–12, yüksek 15–25. Stratejiler: kaçınma, azaltma, aktarma, kabul.'],
        ['20–40', 'Risk kaydı', 'Şablonda en az 8 risk: insan kaynağı, zaman, bütçe, teknik, yasal/etik (KVKK, YZ kullanımı), paydaş. Skor ve renk otomatik.'],
        ['40–50', 'Kör nokta ve yüksek riskler', 'YZ ile kör nokta analizi; yüksek riskler için somut önlem, sorumlu ve erken uyarı göstergesi.']
      ],
      adimlar: [
        'Pre-mortem: her kursiyer kendi projesi için 3 başarısızlık nedeni yazar; nedenleri kendi risk kaydına taşır.',
        '“6 Risk Matrisi” sayfasına riskleri yazın; Olasılık ve Etki sütunlarına 1–5 arası puan verin. Skor ve düzey otomatik hesaplanır.',
        'Her risk için strateji (kaçınma/azaltma/aktarma/kabul), önlem, risk sahibi ve erken uyarı göstergesi yazın.',
        'MÇM’deki “olası” varsayımları risk kaydına taşıyın.',
        '“Pre-mortem kör nokta” istemiyle listeyi YZ’ye karşılaştırtın; eklenmeye değer olanları ekleyin.',
        '“Risk puanlarını eleştir” istemiyle puanlarınızı tartışın; yüksek riskler için önlemleri somutlaştırın.'
      ],
      istemler: [
        { baslik: 'Pre-mortem kör nokta', arac: 'ChatGPT / Gemini', metin: 'Projemiz: [ÖZET]. Pre-mortem analizi yap: projenin başarısız olduğunu varsay ve en olası 10 nedeni kategorilere göre listele (insan kaynağı, zaman, bütçe, teknik, yasal/etik – KVKK ve YZ kullanımı dahil, paydaş). Bizim risk listemizde olmayanları "YENİ" diye işaretle.\nBizim listemiz: [LİSTE]' },
        { baslik: 'Risk puanlarını eleştir', arac: 'ChatGPT / Gemini', metin: 'Risk kaydımızdaki her risk için olasılık (1–5) ve etki (1–5) puanlarımızı eleştir; tartışmalı olanları gerekçesiyle belirt. Her yüksek risk (skor ≥ 15) için bir somut azaltma önlemi, bir risk sahibi rolü ve bir erken uyarı göstergesi öner.\n[RİSK TABLOSU]' },
        { baslik: 'YZ kullanım riskleri', arac: 'ChatGPT / Gemini', metin: 'Projemizde YZ araçları şu amaçlarla kullanılacak: [AMAÇLAR]. Bu kullanımdan doğabilecek riskleri (kişisel veri, yanlış bilgi, telif, erişim/kota, bağımlılık, eşitsizlik) listele; her biri için MEB YZ etik ilkeleriyle uyumlu bir önlem ve YAZEK etik beyanı gerekip gerekmediğini değerlendirmek için sorulması gereken soruyu yaz.' }
      ],
      urun: 'En az 8 riskten oluşan, skorlanmış ve renklendirilmiş risk kaydı (strateji, önlem, sorumlu, erken uyarı göstergesiyle).',
      notlar: [
        '<strong>Pre-mortem</strong> (Gary Klein): Ekibin, projenin başarısız olduğunu varsayarak nedenleri geriye doğru düşünmesi; iyimserlik yanlılığını kırar.',
        '<strong>Skor bantları</strong> (şablonda): 1–6 düşük (yeşil), 8–12 orta (sarı), 15–25 yüksek (kırmızı). Olası çarpımlar 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 25’tir; bu yüzden bantlar arasında “boşluk” görünür.',
        '<strong>Yanıt stratejileri:</strong> Kaçınma (riski doğuran faaliyeti değiştirmek/çıkarmak) · Azaltma (olasılığı veya etkiyi düşürmek) · Aktarma (sigorta, sözleşme, hizmet alımıyla üçüncü tarafa devretmek) · Kabul (izlemek, gerekirse yedek plan).',
        'Risk ile varsayım ilişkisi: MÇM’deki varsayımın gerçekleşmeme ihtimali bir risktir.',
        'Okul projelerinde en sık riskler: öğretmen tayini/ayrılması, sınav dönemiyle çakışma, tedarik gecikmesi, veli izni alınamaması, kişisel veri ihlali.'
      ],
      sorular: [
        ['Olasılığı 4, etkisi 5 olan riskin skoru ve düzeyi nedir?', '20, yüksek.'],
        ['Riskin sigorta veya sözleşmeyle üçüncü tarafa devredilmesi hangi stratejidir?', 'Aktarma (transfer).'],
        ['Risk ile sorun arasındaki fark nedir?', 'Risk henüz gerçekleşmemiş olası bir olaydır; sorun gerçekleşmiş bir durumdur.']
      ]
    },

    /* ---------------- 2. DERS ---------------- */
    {
      id: 'g5s2', modul: 'M10', parca: '3/3', kisa: 'İzleme-değerlendirme ve etki analizi',
      baslik: 'İzleme-Değerlendirme ve Etki Analizi',
      ozet: 'İzleme ve değerlendirmenin farkı, girdi–çıktı–sonuç–etki zinciri ve değerlendirme ölçütleri işlenir. Her kursiyer kendi MÇM göstergelerinden izleme-değerlendirme planı çıkarır, eğitim faaliyetleri için Kirkpatrick’in dört düzeyinde ölçme araçları tasarlar, sürdürülebilirlik ve yaygınlaştırma planı yazar.',
      kazanimlar: [
        'İzleme ile değerlendirme arasındaki farkı ve girdi–çıktı–sonuç–etki zincirini açıklar.',
        'MÇM göstergelerine dayalı bir izleme-değerlendirme planı hazırlar.',
        'Eğitim faaliyetlerini Kirkpatrick’in dört düzeyinde değerlendirmeyi planlar.',
        'Kurumsal, finansal ve politika boyutlarında sürdürülebilirlik ve yaygınlaştırma stratejileri geliştirir.'
      ],
      araclar: ['sheets', 'forms', 'chatgpt', 'gemini'],
      materyal: ['Proje Şablonları.xlsx → “8 İzleme-Değerlendirme”', 'MÇM göstergeleri'],
      akis: [
        ['0–12', 'Kavramlar', 'İzleme: uygulama boyunca sürekli, “plana göre gidiyor muyuz?”. Değerlendirme: belirli zamanlarda (ara/final), “doğru şeyi doğru yaptık mı, ne değişti?”. Girdi → faaliyet → çıktı → sonuç → etki. OECD-DAC ölçütleri.'],
        ['12–30', 'İ-D planı', 'Şablon: Gösterge | Başlangıç | Hedef | Veri toplama aracı | Sıklık | Sorumlu | Raporlama | Gerçekleşen.'],
        ['30–42', 'Kirkpatrick', 'Projedeki bir eğitim faaliyeti için 4 düzeyde ölçme aracı; tepki anketini Google Formlar’da oluştur.'],
        ['42–50', 'Sürdürülebilirlik ve yaygınlaştırma', '“Proje bittiğinde ne kalacak, kim sahiplenecek, nasıl finanse edilecek?” + 5 yaygınlaştırma faaliyeti.']
      ],
      adimlar: [
        'MÇM’deki göstergeleri “8 İzleme-Değerlendirme” sayfasına kopyalayın.',
        'Her gösterge için veri toplama aracı (ön-son test, gözlem formu, katılım listesi, anket), sıklık ve sorumlu yazın.',
        'Ara değerlendirme (ör. 6. ay) ve final değerlendirme için 3’er değerlendirme sorusu yazın.',
        '“Kirkpatrick ölçme araçları” istemini çalıştırın; tepki anketini Google Formlar’da oluşturun.',
        '“Sürdürülebilirlik ve yaygınlaştırma” istemiyle taslak alın; okulunuzun gerçek olanaklarına göre düzenleyin.',
        'Proje dosyasının tüm bölümlerini kontrol edin; eksikleri sonraki derste tamamlayın.'
      ],
      istemler: [
        { baslik: 'İzleme-değerlendirme planı', arac: 'ChatGPT / Gemini', metin: 'MÇM göstergelerimizden bir izleme-değerlendirme planı oluştur.\nTablo: Gösterge | Başlangıç değeri | Hedef | Veri toplama aracı | Sıklık | Sorumlu rol | Raporlama zamanı.\nArdından ara değerlendirme ve final değerlendirme için ilgililik, etkililik, etkinlik, etki ve sürdürülebilirlik ölçütlerine göre birer değerlendirme sorusu öner.\n[GÖSTERGELER]' },
        { baslik: 'Kirkpatrick ölçme araçları', arac: 'ChatGPT / Gemini', metin: 'Proje kapsamında öğretmenlere vereceğimiz "[eğitimin adı]" için Kirkpatrick’in 4 düzeyinde (1 Tepki, 2 Öğrenme, 3 Davranış, 4 Sonuçlar) birer ölçme aracı tasarla; her düzey için ne zaman, nasıl ve kim tarafından uygulanacağını yaz. Tepki düzeyi için 6 soruluk anonim anket taslağı (5’li Likert + 1 açık uçlu) ekle.' },
        { baslik: 'Sürdürülebilirlik ve yaygınlaştırma', arac: 'ChatGPT / Gemini', metin: 'Proje bittikten sonra çıktılarımızın yaşamaya devam etmesi için kurumsal (sahiplenme, okul planlarına dahil etme), finansal (ek kaynak gerektirmeme, yerel destek) ve politika (okul/ilçe uygulamalarına yansıma) boyutlarında 2’şer öneri ve 5 yaygınlaştırma faaliyeti öner (hedef kitle, kanal ve zamanla).\nProje: [ÖZET]' },
        { baslik: 'Etki hikâyesi', arac: 'ChatGPT / Gemini', metin: 'Projemizin final raporu için "değişimin hikâyesi" bölümünü yazmama yardım et: girdi → faaliyet → çıktı → sonuç → etki zincirini aşağıdaki verilerle 150 kelimede anlat. Veride olmayan hiçbir rakamı ekleme; etki iddialarını kanıtla ilişkilendir.\n[VERİLER]' }
      ],
      urun: 'İzleme-değerlendirme planı, Kirkpatrick ölçme araçları (tepki anketi Google Formlar’da), sürdürülebilirlik ve yaygınlaştırma planı.',
      notlar: [
        '<strong>Sonuç zinciri:</strong> Girdi (kaynaklar) → Faaliyet → Çıktı (doğrudan ürün/hizmet: 6 atölye, 150 katılımcı) → Sonuç (kısa/orta vadeli değişim: bilgi ve davranış) → Etki (uzun vadeli, daha geniş değişim).',
        '<strong>OECD-DAC değerlendirme ölçütleri:</strong> İlgililik, tutarlılık (2019’da eklendi), etkililik, etkinlik, etki, sürdürülebilirlik.',
        '<strong>Kirkpatrick:</strong> 1 Tepki (memnuniyet), 2 Öğrenme (bilgi/beceri kazanımı – ön-son test), 3 Davranış (işe/sınıfa aktarım – gözlem), 4 Sonuçlar (kurumsal/öğrenci düzeyi sonuçlar).',
        'Etki iddiası kanıt ister; “farkındalık arttı” demek yerine ön-son test, gözlem ve kayıtlarla gösterin. Nedensellik iddiasında dikkatli olun (2. gün: korelasyon ≠ nedensellik).',
        'Yaygınlaştırma (dissemination) sonuçları paylaşmak; sürdürülebilirlik ise faydanın proje bittikten sonra devam etmesidir.'
      ],
      sorular: [
        ['İzleme ile değerlendirme arasındaki fark nedir?', 'İzleme uygulama sırasında sürekli ilerlemeyi takip eder; değerlendirme belirli zamanlarda sonuç ve etkileri ölçütlere göre yargılar.'],
        ['Kirkpatrick modelinde öğretmenlerin öğrendiklerini sınıfta uygulayıp uygulamadığı hangi düzeyde ölçülür?', '3. düzey – Davranış.'],
        ['“6 atölye düzenlendi” bir çıktı mı, sonuç mu?', 'Çıktı (doğrudan ürün/hizmet); sonuç, katılımcılardaki değişimdir.']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g5s3', modul: 'M11', parca: '1/4', kisa: 'Katılımcı merkezli proje eğitimi teknikleri',
      baslik: 'Katılımcı Merkezli Proje Eğitimi Teknikleri (Vaka, Senaryo, Simülasyon, Oyunlaştırma)',
      ozet: 'Kursiyerler önce kısa bir oyunlaştırılmış quiz ile katılımcı olarak deneyim yaşar. Vaka, senaryo, simülasyon ve oyunlaştırma karşılaştırılır; kolaylaştırıcılık ve mentorluk becerileri işlenir. Her kursiyer kendi mini eğitim oturumu için YZ yardımıyla bir etkinlik tasarlar.',
      kazanimlar: [
        'Vaka çalışması, senaryo tabanlı öğrenme, simülasyon ve oyunlaştırmanın özelliklerini ve uygun kullanım durumlarını karşılaştırır.',
        'Kolaylaştırıcılık ve mentorluk becerilerini (soru sorma, zaman ve grup dinamiği yönetimi, geri bildirim) uygular.',
        'YZ yardımıyla bir vaka, dallanan senaryo, simülasyon veya oyunlaştırılmış etkinlik tasarlar.'
      ],
      araclar: ['kahoot', 'wordwall', 'wayground', 'genially', 'chatgpt', 'gemini'],
      materyal: ['Eğitmenin hazırladığı 8–10 soruluk kurs tekrar quiz’i (Kahoot/Wordwall)', 'Teknik karşılaştırma tablosu'],
      akis: [
        ['0–10', 'Deneyim: oyunlaştırılmış quiz', 'Eğitmen kurs konularından 8–10 soruluk quiz oynatır (Kahoot/Wordwall/Wayground). Ardından: “Sizi ne motive etti?”'],
        ['10–20', 'Teknikler, kolaylaştırıcılık ve mentorluk', 'Vaka (gerçekçi durum + analiz), senaryo (karar noktaları), simülasyon (rol kartları ile canlandırma), oyunlaştırma (puan, rozet, seviye, meydan okuma). Kolaylaştırıcı: açık uçlu/yansıtıcı sorular, “otopark” panosu, zaman tutucu, sessiz katılımcıyı dahil etme. Mentor: hazır cevap vermek yerine soru sorarak kişinin kendi çözümünü bulmasına rehberlik eder (GROW: Hedef – Gerçeklik – Seçenekler – Yol).'],
        ['20–42', 'Etkinlik tasarımı', 'Herkes kendi mini oturumu için bir teknik seçer ve YZ ile taslak üretip düzenler; araçta (Kahoot/Wordwall/Genially) veya kâğıtta hazırlar.'],
        ['42–50', 'Hızlı paylaşım', 'Herkes etkinliğini Fikir Panosu’na ekler; 3–4 gönüllü 1’er dk anlatır: teknik, amaç, nasıl yürütülecek.']
      ],
      adimlar: [
        'Quiz’i oynatın (ilgili istemle hazırlanmış olabilir); sonuçları kısaca tartışın.',
        'Teknikleri tabloyla karşılaştırın: amaç, süre, hazırlık, grup büyüklüğü, riskler.',
        'Herkes kendi mini eğitim konusunu seçer (kursta öğrendikleri bir YZ veya proje konusu).',
        'Uygun istemi (vaka / senaryo / simülasyon / quiz / kaçış odası) çalıştırıp taslağı kendisi düzenler.',
        'Quiz seçen kursiyer: tabloyu Kahoot (elektronik tablodan içe aktarma) veya Wordwall’a aktarır.',
        'Etkinliğin kolaylaştırma planını yazar: hangi soruları soracak, süre, sessiz katılımcıyı nasıl dahil edecek?'
      ],
      istemler: [
        { baslik: 'Vaka çalışması', arac: 'ChatGPT / Gemini', metin: 'Öğretmenlere yönelik bir "Proje Yönetimi" eğitiminde kullanılacak, gerçekçi ama tamamen kurgusal bir vaka yaz: Bir okulun Erasmus+ KA210 projesinde ortak okulla iletişim sorunları ve bir faaliyette gecikme yaşanıyor. 250 kelime olsun; gerçek kurum/kişi adı kullanma. Sonunda 4 tartışma sorusu yaz (biri etik boyutlu) ve kolaylaştırıcı için kısa cevap ipuçları ekle.' },
        { baslik: 'Dallanan senaryo', arac: 'ChatGPT / Gemini', metin: '"Sınıfta YZ ile hazırlanmış olabilecek bir ödev şüphesi" konusunda öğretmenler için dallanan bir senaryo yaz: başlangıç durumu, 3 karar noktası, her noktada 2 seçenek ve her seçeneğin sonucu. Sonda MEB YZ etik ilkeleriyle (nihai karar öğretmende, YZ dedektörlerine dayanmama, öğrenciyle diyalog, süreç odaklı değerlendirme) uyumlu en iyi yolu açıkla.' },
        { baslik: 'Simülasyon rol kartları', arac: 'ChatGPT / Gemini', metin: 'Bir "Proje Değerlendirme Kurulu" simülasyonu için 5 rol kartı hazırla: kurul başkanı, mali uzman, alan uzmanı, paydaş temsilcisi, gözlemci. Her kart: rolün amacı, gizli önceliği, sunum sırasında sorması gereken 2 soru. Simülasyonun 15 dakikalık akışını ve sonunda yapılacak 3 soruluk değerlendirmeyi ekle.' },
        { baslik: 'Quiz (Kahoot/Wordwall’a aktarılabilir)', arac: 'ChatGPT / Gemini → Kahoot / Wordwall', metin: 'Bu kursun "[Mantıksal Çerçeve Matrisi]" konusundan 10 soruluk, 4 seçenekli bir quiz hazırla. Tablo sütunları: Soru (en fazla 120 karakter) | Cevap 1 | Cevap 2 | Cevap 3 | Cevap 4 | Doğru cevap no | Süre (sn). Çeldiriciler yaygın yanılgılara dayansın.' },
        { baslik: 'Dijital kaçış odası', arac: 'ChatGPT / Gemini → Genially', metin: 'Öğretmenler için "Veri Gizliliği Kaçış Odası" adlı 15 dakikalık dijital kaçış oyunu tasarla: 4 bulmaca; her bulmacanın cevabı bir sonraki kilidin şifresi olsun. Konular: kişisel veri, özel nitelikli veri, güçlü parola, oltalama (phishing). Hikâye girişi, ipuçları ve ayrı bir cevap anahtarı ver.' }
      ],
      urun: 'Her kursiyerin kendi mini oturum etkinliği (vaka/senaryo/simülasyon/quiz/kaçış odası) ve kolaylaştırma planı.',
      notlar: [
        '<strong>Vaka:</strong> gerçekçi bir durum üzerinde analiz ve tartışma; çözüm tek değildir. <strong>Senaryo tabanlı öğrenme:</strong> karar noktalarıyla ilerleyen kurgu; sonuçların görülmesi. <strong>Simülasyon/rol oyunu:</strong> gerçek hayata benzer bir durumu rollerle canlandırma, güvenli ortamda deneme. <strong>Oyunlaştırma:</strong> oyun ögelerini (puan, rozet, seviye, meydan okuma, anlık geri bildirim) öğrenmeye katarak katılım ve motivasyonu artırma.',
        '<strong>Kolaylaştırıcı (fasilitatör)</strong> bilgiyi tek yönlü aktarmak yerine süreci yönetir: amaç ve kuralları netleştirir, açık uçlu sorular sorar, söz hakkını dengeler, zamanı yönetir, özetler. <strong>Mentor</strong>, kursiyerin kendi eğitimlerini tasarlamasında rehberlik eder.',
        'Kahoot ücretsiz planında katılımcı ve soru türü sınırları olabilir; Wordwall ücretsiz planında etkinlik sayısı sınırlıdır; Wayground, Quizizz’in 2025’teki yeni adıdır.',
        'Oyunlaştırmada rekabet bazı yetişkinlerde kaygı yaratabilir; takım modu ve “öğrenme odaklı” geri bildirim tercih edin.'
      ],
      sorular: [
        ['Katılımcıların rol kartlarıyla gerçeğe benzer bir durumu canlandırdığı teknik hangisidir?', 'Simülasyon (rol oyunu).'],
        ['Oyunlaştırmanın temel amacı nedir?', 'Oyun ögelerini öğrenme sürecine katarak katılımı ve motivasyonu artırmak.'],
        ['Kolaylaştırıcının temel görevi nedir?', 'Bilgiyi tek yönlü aktarmak yerine katılımcıların etkileşimini ve öğrenme sürecini yönlendirip desteklemek.']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g5s4', modul: 'M11', parca: '2/4', kisa: 'Teklif / mini oturum hazırlama',
      baslik: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Hazırlama',
      ozet: 'Her kursiyer dört günlük çıktılarını 1 sayfalık proje teklifi özetinde birleştirir; 4 dakikalık sunumunu (2 dk teklif + 2 dk mini oturum kesiti) ve 10 dakikalık mini eğitim oturumu planını hazırlar, zamanlayıcıyla prova eder.',
      kazanimlar: [
        'Kurs boyunca üretilen çıktıları bütünleştirerek proje teklifi özetini hazırlar.',
        '10 dakikalık katılımcı merkezli mini eğitim oturumu planlar (amaç, akış, etkinlik, değerlendirme).',
        'Sunum materyallerini YZ destekli araçlarla hazırlar, içeriğini doğrular ve prova eder.',
        'Akran grubuna mentor rolünde, GROW sorularıyla (Hedef, Gerçeklik, Seçenekler, Yol) rehberlik eder ve mentorluk alır.'
      ],
      araclar: ['canva', 'gamma', 'chatgpt', 'gemini'],
      materyal: ['Kişisel proje dosyası (Proje Şablonları.xlsx + Fikir Panosu portfolyosu)', 'Sunum değerlendirme rubriği (Dosyalar → Kartlar)'],
      akis: [
        ['0–5', 'Yönerge', 'Sunum formatı: her kursiyere 4 dk (kalabalık sınıfta 3 dk): 2 dk proje teklifi + 2 dk mini eğitim oturumundan canlı kesit (diğer kursiyerler katılımcı). Rubrik tanıtımı.'],
        ['5–40', 'Hazırlık', 'Herkes kendisi hazırlar: (A) 1 sayfalık proje teklifi özeti · (B) 4 slaytlık kısa sunum · (C) mini oturum planı ve 2 dakikalık kesitin materyali.'],
        ['40–50', 'Prova ve akran mentorluğu', 'Herkes 4 dk’lık sunumunu yanındaki arkadaşına prova eder; arkadaşı mentor rolünde dinler ve GROW sorularıyla 2 dk mentorluk görüşmesi yapar (çözümü söylemeden soru sorarak). Sonra roller değişir.']
      ],
      adimlar: [
        'Proje dosyasındaki tüm parçaları (sorun ağacı, MÇM, Gantt, bütçe toplamı, riskler, İ-D, sürdürülebilirlik) tek bir belgede toplayın.',
        '“Proje teklifi özeti” istemiyle 1 sayfalık özeti oluşturun; [EKSİK] işaretli yerleri kendi bilgilerinizle doldurun.',
        '“Sunum taslağı” istemiyle 4 slaytlık yapı alın; Canva (Sunum) veya Gamma ile tasarlayın. Görselleri 1. günün ürünlerinden kullanın.',
        '“Mini oturum planı” istemiyle 10 dakikalık oturumu planlayın; önceki derste tasarladığınız etkinliği yerleştirin; sunumda göstereceğiniz 2 dakikalık kesiti işaretleyin.',
        'Teknik kontrol: bağlantılar, videolar, QR kodlar laboratuvar bilgisayarında açılıyor mu?',
        'Sağ üstteki ⏱ zamanlayıcıyla 4 dakikalık prova yapın.',
        '<strong>Akran mentorluğu:</strong> Yanınızdaki arkadaşınızın provasını mentor olarak dinleyin; “Mentorluk soruları (GROW)” istemindeki sorulardan en az dördünü sorun. Çözümü siz söylemeyin, soru sorarak arkadaşınızın kendi iyileştirmesini bulmasını sağlayın. Sonra roller değişir.'
      ],
      istemler: [
        { baslik: 'Proje teklifi özeti', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki proje parçalarımızdan (sorun ağacı, MÇM, faaliyet planı, bütçe, riskler, izleme-değerlendirme) 1 sayfalık bir proje teklifi özeti oluştur.\nBaşlıklar: Proje adı | Sorun ve gerekçe | Genel amaç ve proje amacı | Hedef grup ve nihai yararlanıcılar | Beklenen sonuçlar ve göstergeler | Ana faaliyetler ve süre | Toplam bütçe | Temel riskler ve önlemler | İzleme-değerlendirme | Sürdürülebilirlik | Projede YZ kullanımı ve etik önlemler.\nBizim vermediğimiz hiçbir bilgiyi ekleme; eksikleri [EKSİK] diye işaretle.\n[PROJE PARÇALARI]' },
        { baslik: 'Örnek proje teklif dosyası (tam taslak)', arac: 'ChatGPT / Gemini → Google Dokümanlar', metin: 'Proje parçalarımızdan, seçtiğimiz fon programının ([PROGRAM ADI]) başvuru formu yapısına uygun bir "örnek proje teklif dosyası" taslağı oluştur. Bölümler:\n1) Başvuru sahibi ve ortaklar (yalnızca kurum adları)\n2) Proje özeti (en fazla 250 kelime)\n3) Sorun ve ihtiyaç analizi (sorun ağacı ve kanıtlar)\n4) Hedef grup ve paydaş analizi\n5) Genel amaç, proje amacı ve beklenen sonuçlar\n6) Mantıksal Çerçeve Matrisi (tablo)\n7) Faaliyetler ve uygulama takvimi (Gantt özeti)\n8) Bütçe ve gerekçesi (kategori toplamları)\n9) Proje ekibi ve görev dağılımı (RACI özeti)\n10) Risk yönetimi\n11) İzleme-değerlendirme ve etki\n12) Sürdürülebilirlik ve yaygınlaştırma\n13) İletişim ve görünürlük\n14) Projede YZ kullanımı, KVKK ve etik önlemler.\nYalnızca verdiğim bilgileri kullan; eksik her noktayı [EKSİK] diye işaretle; program rehberinde bölüm adı farklıysa onu kullan.\n[PROJE PARÇALARI]', not: 'Proje Şablonları.xlsx → “10 Teklif Dosyası” sayfası, hangi bölümün hangi şablondan geldiğini ve hazır olup olmadığını gösterir.' },
        { baslik: 'Sunum taslağı', arac: 'ChatGPT / Gemini → Canva / Gamma', metin: 'Bu proje özetinden 2 dakikalık sunum için 4 slaytlık taslak çıkar: her slayt için başlık, en fazla 3 kısa madde ve görsel önerisi. Konuşmacı notlarını ayrı ver (toplam yaklaşık 250 kelime). Son slayt bir harekete çağrı içersin.\n[PROJE ÖZETİ]' },
        { baslik: 'Mini oturum planı', arac: 'ChatGPT / Gemini', metin: 'Kursiyer öğretmenlere "[Teachable Machine ile ilk modelim]" konusunda 10 dakikalık mini eğitim oturumu vereceğim. Dakika dakika plan yap: 1 dk kanca, 2 dk kavram, 5 dk uygulama, 2 dk değerlendirme. Katılımcı merkezli bir teknik kullan, yetişkin öğrenme ilkelerinden birine açıkça dayan ve olası bir teknik sorun için B planı ekle.' },
        { baslik: 'Mentorluk soruları (GROW)', arac: 'ChatGPT / Gemini', metin: 'Bir öğretmen arkadaşıma, hazırladığı mini eğitim oturumu ve proje sunumu provası sonrasında mentorluk yapacağım. GROW modeline göre (Hedef – Gerçeklik – Seçenekler – Yol/İrade) her aşama için 3 açık uçlu mentorluk sorusu yaz. Sorular çözüm dayatmasın, arkadaşımın kendi iyileştirmesini bulmasını sağlasın; yargılayıcı ifade kullanma.' },
        { baslik: 'Prova geri bildirimi', arac: 'ChatGPT / Gemini', metin: 'Sunum metnimi bir proje değerlendirme jürisi üyesi gibi oku. Netlik, mantıksal akış, süre (2 dk ≈ 250 kelime), ikna gücü ve görsel önerileri açısından 5 somut iyileştirme öner. Metni yeniden yazma.\n[SUNUM METNİ]' }
      ],
      urun: 'Kişisel örnek proje teklif dosyası (14 bölüm) ve 1 sayfalık özeti, 4 slaytlık kısa sunum ve 10 dakikalık mini eğitim oturumu planı/materyalleri.',
      notlar: [
        'Sunum sırasını kura ile belirleyin ve 4 tura bölün (her turda yaklaşık 5 kursiyer); sunumları tek bilgisayardan açın, kurulum beklenmesin.',
        'Gamma ve Canva’nın YZ sunum özellikleri hızlıdır ama içerik doğruluğu ve kurumsal üslup insan kontrolü ister; slaytlarda bilgi kalabalığından kaçının.',
        'Mini oturum, kursun bir konusunu <em>öğretmek</em> içindir (ör. 5S istem, Teachable Machine, sorun ağacı); proje sunumunun tekrarı değildir.',
        '<strong>Mentorluk (programın 13. kazanımı):</strong> Mentor, deneyimini paylaşır ama asıl olarak soru sorarak mentinin kendi çözümünü bulmasına rehberlik eder. GROW (Sir John Whitmore’un yaygınlaştırdığı koçluk modeli) mentorluk görüşmesi için kullanışlı bir soru çerçevesidir: Hedef (Ne istiyorsunuz?), Gerçeklik (Şu an durum ne?), Seçenekler (Neler yapabilirsiniz?), Yol/İrade (İlk adımınız ne olacak?). Eğitmen bu görüşmelerden birine katılıp model olabilir.',
        'Rubrik (her ölçüt 1–4): Proje teklifi – sorun-amaç tutarlılığı, MÇM mantığı, bütçe-faaliyet uyumu, risk ve İ-D, YZ kullanımının etik ve gerekçeli olması. Mini oturum – açık hedef, katılımcı merkezli teknik, zaman yönetimi, iletişim ve kolaylaştırma, değerlendirme.'
      ],
      sorular: [
        ['Proje teklifi özetinde “gerekçe” bölümünü güçlendiren kanıtlar nelerdir?', 'İhtiyaç analizi verileri, resmî istatistikler, sorun ağacı ve paydaş görüşleri.'],
        ['Mini eğitim oturumunda kolaylaştırıcının zamanı yönetmek için kullanabileceği iki araç nedir?', 'Zamanlayıcı ve önceden yazılmış dakika dakika akış (ayrıca otopark panosu).']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g5s5', modul: 'M11', parca: '3/4', kisa: 'Teklif / mini oturum sunumu (1/2)',
      baslik: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Sunumu (1/2): Kursiyer Sunumları',
      ozet: 'Kursiyerlerin ilk yarısı kendi proje teklifini sunar ve mini eğitim oturumundan 2 dakikalık bir kesiti diğer kursiyerlere uygular. Kursiyerler rubrikle akran değerlendirmesi yapar ve SBI modeliyle yapıcı geri bildirim verir.',
      kazanimlar: [
        'Proje teklifini yapılandırılmış ve ikna edici biçimde sunar.',
        'Mini eğitim oturumunu katılımcı merkezli tekniklerle, zamanında yürütür.',
        'Akranlarının sunumlarını rubriğe göre değerlendirir ve SBI modeliyle yapıcı geri bildirim verir.'
      ],
      araclar: ['forms', 'chatgpt'],
      materyal: ['Akran değerlendirme formu (Google Formlar) + QR kod', 'Zamanlayıcı (⏱)', 'Sunum rubriği'],
      akis: [
        ['0–3', 'Kurallar', 'Sıra, süreler (her kursiyere 4 dk: 2 + 2), rubrik formu, kayıt izni.'],
        ['3–23', 'Sunumlar · 1. tur', 'Yaklaşık 5 kursiyer, her biri 4 dk: proje teklifi (2 dk) → mini oturumdan canlı kesit (2 dk).'],
        ['23–43', 'Sunumlar · 2. tur', 'Sonraki 5 kursiyer, aynı akış.'],
        ['43–50', 'Geri bildirim', 'Formlar doldurulur; birkaç sunum için 1–2 SBI geri bildirimi sözlü paylaşılır.']
      ],
      adimlar: [
        '“Akran değerlendirme formu” istemiyle formu kurstan önce hazırlayın ve QR kodunu yansıtın.',
        'Zamanlayıcıyı 4 dakikaya kurup “Büyük göster” ile yansıtın; süre bitiminde nazikçe durdurun.',
        'Mini oturum sırasında eğitmen, kolaylaştırma becerilerini gözlem formuna not eder (soru türleri, zaman, katılım).',
        'Soru-cevap tur sonunda toplu yapılır; form her sunumdan hemen sonra 30 saniyede doldurulur.',
        'SBI örneği verin: “Mini oturumun başında (durum) herkese bir görev kartı dağıttığınızda (davranış) sessiz katılımcılar da hemen işe dahil oldu (etki).”'
      ],
      istemler: [
        { baslik: 'Akran değerlendirme formu', arac: 'ChatGPT / Gemini → Google Formlar', metin: 'Proje sunumları için Google Formlar’da kullanılacak akran değerlendirme formu hazırla: 10 ölçüt (5 proje teklifi + 5 mini eğitim oturumu), her biri 1–4 puan; her ölçüt için tek cümlelik açıklama. Ölçütler: sorun-amaç tutarlılığı, MÇM mantığı, bütçe-faaliyet uyumu, risk ve izleme-değerlendirme, YZ kullanımının etik ve gerekçeli olması; açık hedef, katılımcı merkezli teknik, zaman yönetimi, iletişim ve kolaylaştırma, değerlendirme. Sonunda "Güçlü yön" ve "Geliştirilebilir yön" açık uçlu soruları olsun; kişisel bilgi sorma.' },
        { baslik: 'SBI geri bildirime dönüştür', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki gözlem notlarımı SBI (Durum – Davranış – Etki) modeline göre 2 yapıcı geri bildirime dönüştür: biri güçlü yön, biri gelişim önerisi. Yargılayıcı ve genelleyici ifadeleri çıkar.\nNotlarım: [NOTLAR]' }
      ],
      urun: 'İlk iki turdaki kursiyerlerin sunumları, akran değerlendirme form yanıtları ve SBI geri bildirimleri.',
      notlar: [
        'Süreye sıkı uyun; her kursiyere eşit süre kalmalı.',
        'Fotoğraf/video kaydı yapılacaksa kursiyerlerin iznini alın; kayıtlar yalnızca kursiyerlerle paylaşılmalı.',
        'Eğitmen geri bildirimini akranlardan sonra verin; önce güçlü yönler.',
        'Mini oturumlarda eğitmen de katılımcıdır: etkinliğe gerçekten katılın, kolaylaştırıcıyı “kurtarmayın”.'
      ],
      sorular: [
        ['SBI modelinin üç ögesi nedir?', 'Durum (Situation), Davranış (Behavior), Etki (Impact).']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g5s6', modul: 'M11', parca: '4/4', kisa: 'Teklif / mini oturum sunumu (2/2)',
      baslik: 'Örnek Proje Teklifi / Mini Eğitim Oturumu Sunumu (2/2): Kursiyer Sunumları ve Eylem Planı',
      ozet: 'Kalan kursiyerler sunar; akran değerlendirmesi tamamlanır. Kursiyerler ilinde vereceği eğitimler için kişisel eylem planı hazırlar; kurs yansıtmasıyla sınava geçilir.',
      kazanimlar: [
        'Proje teklifini ve mini eğitim oturumunu yürütür; akran geri bildirimi verir.',
        'Kurs boyunca edindiği materyalleri ve etkinlikleri kullanarak ilinde vereceği eğitimler için eylem planı hazırlar.'
      ],
      araclar: ['forms', 'chatgpt'],
      materyal: ['Akran değerlendirme formu', 'Eylem planı şablonu (istemde)'],
      akis: [
        ['0–20', 'Sunumlar · 3. tur', 'Yaklaşık 5 kursiyer, her biri 4 dk (2 + 2).'],
        ['20–40', 'Sunumlar · 4. tur', 'Kalan kursiyerler, aynı akış.'],
        ['40–50', 'Eylem planı ve kapanış', 'Geri bildirimler; kişisel eğitici eylem planı; “Bu kurstan ilime götüreceğim tek şey” (Fikir Panosu).']
      ],
      adimlar: [
        '3. ve 4. tur sunumlarını önceki dersteki düzenle yürütün.',
        'Form sonuçlarını sınıf ortalaması olarak özetleyip ekrana yansıtın (kişi bazında puan yansıtmayın).',
        'Kursiyerler “Eğitici eylem planı” istemiyle ilk 3 ayın planını hazırlar ve kendi portfolyolarına ekler.',
        'Fikir Panosu’na “İlime götüreceğim tek şey” cümlesini yazdırın.',
        'Sınav kurallarını hatırlatın; 10 dakikalık ara verin.'
      ],
      istemler: [
        { baslik: 'Eğitici eylem planı', arac: 'ChatGPT / Gemini', metin: 'Bu kursta ürettiğim çıktıların listesi ve ilimdeki öğretmenlerin ihtiyaçları aşağıda. Önümüzdeki 3 ayda vereceğim eğitimler için bir eylem planı hazırla.\nTablo: Eğitim adı | Hedef kitle | Süre | Kullanacağım kurs modülü/etkinlikleri | Gerekli altyapı ve hesaplar | Başarı ölçütü (Kirkpatrick düzeyiyle) | Tarih.\nGerçekçi ol; ilk eğitim kısa ve uygulamalı olsun.\nÇıktılarım: [LİSTE]\nİhtiyaçlar: [İHTİYAÇLAR]' }
      ],
      urun: 'Tüm kursiyerlerin tamamlanmış sunumları, akran değerlendirme özetleri ve her kursiyerin 3 aylık eğitici eylem planı.',
      notlar: [
        'Eylem planı tablosunda “Gerekli altyapı ve hesaplar” sütunu, kursiyerlerin kendi eğitimlerinde bu sitedeki “Kurs Öncesi Hazırlık” listesini kullanmasını sağlar. Kursiyerlerle bu sitenin bağlantısını <code>?kursiyer=1</code> eki ile paylaşabilirsiniz.',
        'Kurs değerlendirme anketi sınavdan sonra uygulanır (sınav kaygısı yanıtları etkilemesin).'
      ],
      sorular: [
        ['Kendi vereceğiniz bir eğitimin başarısını Kirkpatrick’in hangi düzeylerinde ölçebilirsiniz?', 'Tepki (anket), öğrenme (ön-son test), davranış (sınıfta gözlem/ürün), sonuç (öğrenci/kurum verisi).']
      ]
    },

    /* ---------------- 7–8. DERS ---------------- */
    {
      id: 'g5s7', modul: 'M12', sure: 2, kisa: 'Ölçme ve değerlendirme (sınav)',
      baslik: 'Ölçme ve Değerlendirme (Sınav)',
      ozet: 'Tüm konuları kapsayan 50 soruluk, 5 seçenekli çoktan seçmeli sınav uygulanır; 100 tam puan üzerinden 50 ve üzeri alanlar başarılı sayılır ve “Kurs Belgesi” (sertifika) alır. Sınavın ardından kurs değerlendirme anketi ve kapanış yapılır.',
      kazanimlar: [
        'Kursun tüm modüllerindeki kazanımlara ulaşma düzeyini sınavla gösterir.',
        'Kurs sürecini ve kendi öğrenmesini değerlendirir.'
      ],
      araclar: ['forms'],
      materyal: ['Soru kitapçıkları ve cevap kâğıtları VEYA Google Formlar testi', 'Kurs değerlendirme anketi', 'Bu sitedeki Deneme Sınavı (tekrar ve soru havuzu için)'],
      akis: [
        ['0–10', 'Sınav düzeni', 'Oturma düzeni, telefonlar kapalı, kurallar: 50 soru, 5 seçenek, her soru 2 puan, süre.'],
        ['10–85', 'Sınav (75 dk)', 'Çoktan seçmeli test. Dijital uygulamada Google Formlar test modu.'],
        ['85–95', 'Kurs değerlendirme anketi', 'Anonim anket (Kirkpatrick 1. düzey).'],
        ['95–100', 'Kapanış', 'Teşekkür, belge süreci bilgisi, kursiyer ağının (Fikir Panosu/WhatsApp grubu) devamı.']
      ],
      adimlar: [
        'Sınav sorularını Deneme Sınavı havuzundan <strong>değiştirerek</strong> hazırlayın (site herkese açıktır).',
        'Kâğıt uygulamada: “Soru kitapçığı yazdır (cevapsız)” düğmesi ve cevap anahtarı Deneme Sınavı sayfasındadır.',
        'Dijital uygulamada: Dosyalar → “Deneme Sınavı → Google Form oluşturucu” kodunu script.google.com’da çalıştırın; form test modunda, her soru 2 puan, sorular karışık sırada oluşur. Soruları formda düzenleyin.',
        'Google Formlar ayarlarında: “Test yap” açık, “Notu yayınla: Manuel inceleme sonrası”, giriş gerekli (tek yanıt) seçeneklerini kontrol edin.',
        'Sonuçları 100 üzerinden hesaplayın: doğru sayısı × 2. Başarı sınırı 50 puan (25 doğru); 50 ve üzeri alanlara “Kurs Belgesi” (sertifika) verilir.',
        'Kurs değerlendirme anketini uygulayın ve kursu kapatın.'
      ],
      istemler: [
        { baslik: 'Soru varyantı üretme', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki çoktan seçmeli soruyu aynı kazanımı ölçen, aynı zorlukta ama farklı bağlamda yeni bir soruya dönüştür. 5 seçenekli olsun, tek doğru cevap içersin; çeldiriciler makul olsun ve "hepsi/hiçbiri" seçeneği kullanma. Doğru cevabı ve kısa gerekçesini ayrıca ver.\n[SORU]' },
        { baslik: 'Kurs değerlendirme anketi', arac: 'ChatGPT / Gemini → Google Formlar', metin: 'Bir eğitici eğitimi kursu için anonim kurs değerlendirme anketi hazırla: 10 madde 5’li Likert (içerik, uygulama, materyaller, eğitmen, süre, ortam, araçların kullanışlılığı, kendi öğrenmem, uygulamaya aktarma niyeti, genel memnuniyet) ve 3 açık uçlu soru (en yararlı bölüm, geliştirilmesi gereken bölüm, ek öneri). Kişisel bilgi sorma.' }
      ],
      urun: 'Sınav sonuçları (100 üzerinden) ve kurs değerlendirme anketi yanıtları.',
      notlar: [
        'Resmî ölçüt: 50 soru, 5 seçenekli, tüm konuları kapsayan test; 100 tam puan üzerinden 50 ve üzeri alanlar başarılı sayılır ve “Kurs Belgesi” alır. Programda yanlışların doğruları götüreceğine dair bir hüküm yoktur.',
        'Deneme sınavındaki 50 soru modüllere ders saatiyle orantılı dağıtılmıştır (M1: 2, M2: 4, M3: 6, M4: 6, M5: 3, M6: 5, M7: 4, M8: 4, M9: 6, M10: 5, M11: 5).',
        'Sınav süresi programda belirtilmemiştir; 2 ders saatlik blok içinde 75 dakika öneri olarak verilmiştir.',
        'Sınav öncesi tekrar için Deneme Sınavı’nı “Projeksiyonda sınav modu” ile önceki günlerin son 10 dakikasında birkaç soru olarak kullanabilirsiniz (aynı soruları gerçek sınavda kullanmayın).'
      ],
      sorular: []
    }
  ]
});
