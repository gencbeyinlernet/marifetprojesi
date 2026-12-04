/* 4. GÜN – Proje temelleri ve PDY, fon kuruluşları, MÇY: sorun ağacı, MÇM, faaliyet planı ve bütçe, ekip ve iletişim */
window.KURS = window.KURS || {}; window.KURS.gunler = window.KURS.gunler || [];
window.KURS.gunler.push({
  no: 4, renk: 'g4', kisa: 'Proje Temelleri, PDY, MÇY',
  baslik: 'Proje Temelleri ve PDY Aşamaları · Mantıksal Çerçeve Yaklaşımı ve Tasarım · Proje Ekip Yönetimi',
  ozet: 'Proje kavramı, PDY aşamaları (paydaş analiziyle), ulusal ve uluslararası fon kuruluşları, sorun ağacı ve ihtiyaç analizi, Mantıksal Çerçeve Matrisi, faaliyet planlaması ve bütçe işlenir; gün proje ekip yönetimi, iletişim ve görünürlükle biter. Her dersin uygulaması hazır örnekler üzerinde yapılır: Proje Şablonları.xlsx’teki “Sıfır Atık Okulum” örnek projesi ve derse özgü kısa vakalar. Katılımcılar kendi projesini kurmaz, ekip oluşturmaz. YZ her adımda “eleştirel yardımcı” olarak kullanılır.',
  urunler: ['Örnek proje kartı çözümlemesi', 'Vaka analizi; örnek projenin paydaş analizi ve etki–ilgi matrisi', 'Fon karşılaştırma tablosu ve çağrı analiz kartı', 'Sorun ağacı ve amaç ağacı (Mermaid diyagramı)', 'Mantıksal Çerçeve Matrisi (4×4)', 'Gantt şeması ve faaliyet bazlı bütçe (örnek proje)', 'RACI matrisi ve iletişim-görünürlük planı (örnek proje)'],
  hazirlik: ['Proje Şablonları.xlsx ortak klasörde (her kursiyer kendi kopyası)', 'Güncel çağrı/rehber PDF’leri: TÜBİTAK 2204-A/B ve 4006, ilinizdeki kalkınma ajansı, Erasmus+ Program Rehberi', 'Flipchart, 3 renk yapışkan not, kalın kalem', '“Başarısız Okul Projesi” vaka metni yazdırıldı'],
  saatler: [
    /* ---------------- 1. DERS ---------------- */
    {
      id: 'g4s1', modul: 'M8', parca: '1/3', kisa: 'Proje kavramı',
      baslik: 'Proje Kavramı',
      ozet: 'Projenin tanımı ve onu rutin işten ayıran özellikler, üçlü kısıt ve başarılı proje ölçütleri işlenir. Okullarda yürütülen proje türleri örneklerle tanınır; hazır bir örnek proje kartı birlikte çözümlenir.',
      kazanimlar: [
        'Proje kavramını tanımlar; projeyi rutin işten ayıran özellikleri (geçici, özgün, amaç odaklı, sınırlı kaynaklı) açıklar.',
        'Üçlü kısıtı (kapsam–zaman–maliyet) ve kaliteyle ilişkisini örneklendirir.',
        'Okullarda yürütülen proje türlerini (öğrenci araştırma projesi, okul geliştirme, hareketlilik, ortaklık, sosyal sorumluluk) örneklerle tanır.',
        'Verilen bir okul projesi örneğini çalışma başlığı, çözülecek sorun, hedef kitle ve beklenen sonuç açısından çözümler.'
      ],
      araclar: ['chatgpt', 'gemini'],
      materyal: ['“Proje mi, rutin iş mi?” 10 örnek (eğitmen notlarında)', 'Örnek proje kartı: “Sıfır Atık Okulum” (Proje Şablonları.xlsx)'],
      akis: [
        ['0–8', 'Proje mi, rutin iş mi?', 'katılımcı sayfasındaki oylamayla 10 örnek oylanır: okul bahçesine sera kurmak, her sabah yoklama almak, 6 aylık okuma kampanyası, haftalık nöbet, Erasmus+ öğretmen hareketliliği…'],
        ['8–20', 'Proje kavramı ve üçlü kısıt', 'Tanım ve özellikler; kapsam–zaman–maliyet üçgeni ve ortada kalite; başarılı proje ölçütleri (zamanında, bütçesinde, kapsamında, amacına ulaşmış).'],
        ['20–35', 'Okulda proje türleri ve üçlü kısıt senaryosu', 'Öğrenci araştırma projesi, okul geliştirme projesi, öğretmen/öğrenci hareketliliği, eTwinning ortaklığı, sosyal sorumluluk projesi; herkes “bütçe %30 kesildi” senaryosuna kendi kararını yazar.'],
        ['35–50', 'Örnek proje çözümlemesi', 'Hazır “Sıfır Atık Okulum” projesinde dört özellik ve üçlü kısıt nerede? Kartta belirsiz kalan ifadeler birlikte netleştirilir.']
      ],
      adimlar: [
        'Katılımcı sayfasındaki 10 işi “proje” veya “rutin iş” olarak oylayın; tartışmalı olanların gerekçesini söyleyin.',
        'Projenin dört özelliğini (geçici, özgün, amaç odaklı, sınırlı kaynaklı) kendi okulunuzdan bir örnek üzerinde gösterin.',
        '“Üçlü kısıt senaryosu” istemiyle bir vaka üretin ya da eğitmenin verdiği senaryoyu kullanın: Bütçe azalınca kapsam, süre ve kaliteye ne olur? Tercihinizi gerekçelendirin.',
        '“Okulda proje türleri” istemiyle her proje türü için bir örnek inceleyin: amacı, süresi, kaynağı ve çıktısı ne?',
        '“Örnek proje kartını çözümle” istemiyle hazır örneğin çalışma başlığı, sorun, hedef kitle, beklenen sonuç ve süresini çıkarın.',
        'Kartta belirsiz kalan bir ifadeyi (ör. çok geniş hedef kitle, ölçülemeyen beklenen sonuç) daha net yazın ve Fikir Panosu’na ekleyin.'
      ],
      istemler: [
        { baslik: 'Üçlü kısıt senaryosu', arac: 'ChatGPT / Gemini', metin: 'Bir okul projesinde bütçe %30 kesildi ve süre değişmedi. Kapsam ve kalite açısından proje ekibinin seçeneklerini tartışan, öğretmenlere yönelik kısa bir vaka sorusu ve 3 farklı çözüm yaklaşımı yaz. Gerçek kurum adı kullanma.' },
        { baslik: 'Okulda proje türleri', arac: 'ChatGPT / Gemini', metin: 'Okullarda yürütülebilecek 5 proje türü için (öğrenci araştırma projesi, okul geliştirme projesi, öğretmen/öğrenci hareketliliği, okullar arası ortaklık, sosyal sorumluluk projesi) birer kısa örnek ver. Tablo: Proje türü | Örnek | Amaç | Tipik süre | Kaynak türü | Somut çıktı. Gerçek okul/kişi adı kullanma.' },
        { baslik: 'Örnek proje kartını çözümle', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki okul projesi özetini oku: "Bir ortaokulda 7. sınıf öğrencileriyle 12 ay sürecek Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı projesi; atık ayrıştırma atölyeleri, sınıflara ayrıştırma noktaları ve Teachable Machine destekli bir atık tanıma istasyonu içeriyor."\n1) Proje kartını çıkar: çalışma başlığı, çözülecek sorun, hedef kitle, beklenen sonuç, süre.\n2) Bunun neden rutin iş değil proje olduğunu dört özellik (geçici, özgün, amaç odaklı, sınırlı kaynaklı) üzerinden göster.\n3) Kartta belirsiz kalan iki noktayı belirt ve nasıl netleştirileceğini öner.' }
      ],
      urun: 'Örnek proje kartının çözümlemesi (çalışma başlığı, sorun, hedef kitle, beklenen sonuç, süre) ve üçlü kısıt senaryosuna verilen gerekçeli yanıt.',
      notlar: [
        '<strong>Tanım:</strong> Proje, belirli bir amaca ulaşmak için başlangıcı ve bitişi belli, sınırlı kaynaklarla yürütülen ve özgün bir ürün, hizmet ya da sonuç ortaya koyan geçici bir çabadır.',
        '<strong>Proje mi, rutin iş mi?</strong> Sera kurmak, 6 aylık okuma kampanyası, Erasmus+ hareketliliği, bilim fuarı düzenlemek → proje (başlangıcı/bitişi belli, özgün çıktı). Yoklama, nöbet, aylık zümre toplantısı, ders programı hazırlamak → rutin iş.',
        '<strong>Üçlü kısıt:</strong> kapsam, zaman ve maliyet birbirine bağlıdır; biri değişince en az biri daha değişir ya da kalite etkilenir.',
        'Bu ders yalnızca “Proje Kavramı” konusudur; PDY aşamaları bir sonraki derste, fon kuruluşları üçüncü derste işlenir.',
        '4. ve 5. gün uygulamalarında Proje Şablonları.xlsx’teki doldurulmuş örnek (“Sıfır Atık Okulum”) kullanılır. Katılımcılar kendi projesini yazmaz ve ekip kurmaz; her derste örneğin ilgili sayfası üzerinde inceleme, tamamlama ve düzeltme yapılır.'
      ],
      sorular: [
        ['Projeyi rutin işten ayıran iki temel özellik nedir?', 'Belirli bir başlangıç ve bitişinin olması (geçicilik) ve özgün bir amaç/çıktıya yönelmesi.'],
        ['Üçlü kısıtın ögeleri nelerdir?', 'Kapsam, zaman, maliyet (kalite bunların dengesine bağlıdır).'],
        ['Bütçe azalırsa projede hangi seçenekler vardır?', 'Kapsamı daraltmak, süreyi uzatmak veya kaliteden ödün vermek; ek kaynak bulmak.']
      ]
    },

    /* ---------------- 2. DERS ---------------- */
    {
      id: 'g4s2', modul: 'M8', parca: '2/3', kisa: 'PDY aşamaları',
      baslik: 'Proje Döngüsü Yönetimi (PDY) Aşamaları: Analiz, Planlama, Uygulama, Değerlendirme',
      ozet: 'PDY’nin dört aşaması; her aşamanın temel sorusu, araçları ve çıktıları işlenir. “Başarısız Okul Projesi” vakasındaki sorunlar aşamalara göre sınıflandırılır. Analiz aşamasının ilk aracı olan paydaş analizi hazır örnek proje üzerinde uygulanır.',
      kazanimlar: [
        'PDY’nin dört aşamasını (Analiz, Planlama, Uygulama, Değerlendirme) ve her aşamanın temel sorusunu, araçlarını ve çıktılarını açıklar.',
        'Başarısız bir projedeki sorunları PDY aşamalarındaki eksikliklerle ilişkilendirir ve önleyici tedbir önerir.',
        'Analiz aşamasının ilk adımı olarak paydaş analizi yapar ve paydaşları etki–ilgi matrisinde önceliklendirir.'
      ],
      araclar: ['chatgpt', 'gemini', 'sheets'],
      materyal: ['PDY aşama tablosu (aşağıda)', 'Başarısız Okul Projesi vakası (aşağıda)', 'Proje Şablonları.xlsx → “1 Paydaş Analizi”', 'Yapışkan notlar (4 renk)'],
      akis: [
        ['0–12', 'PDY döngüsü', 'Aşama | Temel soru | Araçlar | Çıktı tablosu. Analiz → Planlama → Uygulama → Değerlendirme ve yeniden Analiz.'],
        ['12–30', 'Vaka: Başarısız Okul Projesi', 'Herkes sorunları dört aşamaya kendi yerleştirir ve her biri için önleyici tedbir yazar.'],
        ['30–45', 'Analiz aşaması: paydaş analizi', '“Sıfır Atık Okulum” örneğinin paydaş tablosu incelenir; eksik paydaşlar bulunur ve etki–ilgi matrisine yerleştirilir.'],
        ['45–50', 'Yol haritası', 'Aşamaların kursun kalan dersleriyle eşleşmesi: Analiz (sorun ağacı), Planlama (MÇM, faaliyet, bütçe), Uygulama (ekip, iletişim, risk), Değerlendirme (izleme-değerlendirme, etki).']
      ],
      adimlar: [
        'PDY aşama tablosunu inceleyin; her aşamanın temel sorusunu kendi cümlenizle söyleyin.',
        'Vakayı okuyun. Sorunları yapışkan notlara yazıp Analiz – Planlama – Uygulama – Değerlendirme sütunlarına yapıştırın; her sorun için bir önleyici tedbir yazın.',
        'Analizinizi “Vakayı PDY’ye göre sınıflandır” istemiyle karşılaştırın: YZ neyi farklı gördü?',
        'Örnek projenin paydaş listesini (Proje Şablonları.xlsx → “1 Paydaş Analizi”) okuyun; eksik olabilecek paydaşları yazın (kantin işletmecisi, servis, muhtarlık, belediye temizlik işleri…) ve “Paydaş analizi” istemiyle karşılaştırın.',
        'Bulduğunuz paydaşları aynı sayfaya satır olarak ekleyin: Paydaş | Tür | Beklenti | Etki | İlgi | Katılım stratejisi.',
        'Paydaşları etki–ilgi matrisine yerleştirin: Yakından yönet · Memnun tut · Bilgilendir · İzle.',
        '“PDY yol haritası” istemiyle örnek proje için dört aşamada yapılacak başlıca işleri çıkarın; vakadaki hatalardan hangilerini önlediğini işaretleyip Fikir Panosu’na ekleyin.'
      ],
      ek: '<div class="bilgi"><strong>PDY aşama tablosu</strong><div class="tablo-sar" style="margin-top:8px"><table><thead><tr><th>Aşama</th><th>Temel soru</th><th>Araçlar</th><th>Çıktı</th></tr></thead><tbody>' +
        '<tr><td><strong>Analiz</strong></td><td>Sorun ne, kimin sorunu, neden?</td><td>Paydaş analizi, sorun ağacı, ihtiyaç analizi, amaç ağacı</td><td>Kanıtlanmış sorun ve proje fikri</td></tr>' +
        '<tr><td><strong>Planlama</strong></td><td>Ne yapacağız, nasıl, ne zaman, kaça?</td><td>Mantıksal çerçeve matrisi, faaliyet planı (Gantt), bütçe, risk analizi</td><td>Proje teklifi</td></tr>' +
        '<tr><td><strong>Uygulama</strong></td><td>Plana göre ilerliyor muyuz?</td><td>Ekip yönetimi (RACI), iletişim ve görünürlük, risk yönetimi, izleme</td><td>Faaliyet çıktıları, ara raporlar</td></tr>' +
        '<tr><td><strong>Değerlendirme</strong></td><td>Amaca ulaştık mı, ne değişti?</td><td>Göstergeler, değerlendirme ölçütleri, etki analizi</td><td>Final raporu, öğrenilen dersler, sürdürülebilirlik</td></tr>' +
        '</tbody></table></div></div>' +
        '<div class="bilgi"><strong>Vaka: Başarısız Okul Projesi</strong><br>“Bir ortaokul, ‘Akıllı Sera’ projesi için kalkınma ajansına başvurdu ve destek aldı. İhtiyaç analizi yapılmamış, öğrencilerin ilgisi ölçülmemişti. Bütçede sera bakımı ve elektrik giderleri yoktu. Faaliyetlerin sorumluları yazılmamıştı. Proje koordinatörü ikinci ayda başka okula atandı ve yerine kimse belirlenmedi. Sensörler üç ay geç geldi; takvimde hiç tampon süre yoktu. Göstergeler ‘farkındalık artacak’ gibi ölçülemez ifadelerdi. Ara rapor yazılmadı. Proje bitince sera kullanılmadı ve bir yıl sonra söküldü.”</div>',
      istemler: [
        { baslik: 'Vakayı PDY’ye göre sınıflandır', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki başarısız okul projesi vakasındaki sorunları Proje Döngüsü Yönetimi aşamalarına (Analiz, Planlama, Uygulama, Değerlendirme) göre sınıflandır. Her sorun için o aşamada alınabilecek önleyici bir tedbir yaz.\nTablo: Sorun | PDY aşaması | Önleyici tedbir.\nVaka: [VAKA METNİ]' },
        { baslik: 'Paydaş analizi', arac: 'ChatGPT / Gemini', metin: 'Örnek proje: "Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı" (kurgusal örnek; bir ortaokulda 7. sınıf öğrencileriyle 12 ay). Bu proje için olası paydaşları listele ve tabloya koy: Paydaş | Tür (hedef grup / nihai yararlanıcı / ortak / karar verici / destekleyici / olası engelleyici) | Beklentisi | Projeye etkisi (Yüksek/Orta/Düşük) | İlgisi (Yüksek/Orta/Düşük) | Katılım stratejisi.\nÖrnek listede olmayanları özellikle belirt. Örnek liste: [ÖRNEK PAYDAŞ LİSTESİ]' },
        { baslik: 'PDY yol haritası', arac: 'ChatGPT / Gemini', metin: 'Örnek proje: "Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı" (kurgusal örnek; bir ortaokulda 7. sınıf öğrencileriyle 12 ay). Bu proje için PDY’nin dört aşamasında (Analiz, Planlama, Uygulama, Değerlendirme) yapılacak başlıca işleri, kullanılacak araçları ve her aşamanın çıktısını tablo hâlinde ver. Tarih ve tutar yazma.' }
      ],
      urun: 'Vaka analiz tablosu (sorun–aşama–tedbir), örnek projenin genişletilmiş paydaş analizi ve etki–ilgi matrisi, PDY yol haritası.',
      notlar: [
        'Programdaki aşamalar: <strong>Analiz, Planlama, Uygulama, Değerlendirme</strong>. Avrupa Komisyonu’nun PDY rehberi döngüyü daha ayrıntılı (programlama, tanımlama, formülasyon, finansman, uygulama, değerlendirme-denetim) verir; sınavda programdaki dört aşamayı esas alın.',
        '<strong>Vaka beklenen eşleştirme:</strong> ihtiyaç analizi yok → Analiz · bakım/elektrik bütçesi yok, sorumlular yok, tampon süre yok, ölçülemez göstergeler → Planlama · koordinatörün ayrılması ve tedarik gecikmesinin yönetilememesi → Uygulama (risk yönetimi) · ara rapor yok, sera kullanılmadı → Değerlendirme ve sürdürülebilirlik.',
        '<strong>Paydaş türleri:</strong> AB terminolojisinde hedef gruplar projeden doğrudan ve olumlu etkilenecek gruplar, nihai yararlanıcılar uzun vadede ve daha geniş ölçekte yararlanacak olanlardır. Etki–ilgi matrisi (Mendelow’un güç–ilgi matrisi uyarlaması) iletişim stratejisini belirler.',
        'YZ genellikle “genel” paydaşlar önerir (ör. Bakanlık); kursiyerleri bir okulun gerçek bağlamına (kantin işletmecisi, servis şoförleri, mahalle muhtarı) yönlendirin.'
      ],
      sorular: [
        ['PDY’nin dört aşaması nelerdir?', 'Analiz, Planlama, Uygulama, Değerlendirme.'],
        ['Ölçülemeyen göstergeler PDY’nin hangi aşamasındaki bir eksikliktir?', 'Planlama.'],
        ['Hedef grup ile nihai yararlanıcı arasındaki fark nedir?', 'Hedef grup projeden doğrudan etkilenir; nihai yararlanıcı uzun vadede/daha geniş ölçekte yararlanır.']
      ]
    },

    /* ---------------- 3. DERS ---------------- */
    {
      id: 'g4s3', modul: 'M8', parca: '3/3', kisa: 'Ulusal ve uluslararası fon kuruluşları',
      baslik: 'Ulusal ve Uluslararası Fon Kuruluşları (TÜBİTAK, Kalkınma Ajansları, Erasmus+)',
      ozet: 'Okulların ve öğretmenlerin başvurabileceği başlıca fon ve yarışma programları tanıtılır. Her kursiyer bir kurumun güncel çağrı belgesini NotebookLM ile kaynağa dayalı analiz eder ve “Çağrı Analiz Kartı”nı doldurur; örnek projenin hangi fona uygun olduğu kartlara bakılarak tartışılır.',
      kazanimlar: [
        'TÜBİTAK (2204-A/B, 4006, 4007, 4004, 4005), TEKNOFEST, kalkınma ajansları ve Erasmus+ (KA1, KA2) programlarının amaç ve hedef kitlelerini karşılaştırır.',
        'Bir çağrı/program rehberinden uygunluk ölçütlerini, destek türünü, süreyi, takvimi ve değerlendirme ölçütlerini çıkarır.',
        'Çağrı belgelerini analiz etmek için YZ’yi kaynağa dayalı (atıflı) biçimde kullanır ve bilgileri resmî metinden doğrular.',
        'Verilen bir proje örneği için en uygun fon kaynağını gerekçesiyle seçer.'
      ],
      araclar: ['tubitak', 'teknofest', 'ka', 'ua', 'esep', 'notebooklm'],
      materyal: ['Güncel çağrı/rehber PDF’leri (4 kurum; herkes birini seçer)', 'Çağrı Analiz Kartı (aşağıda)'],
      akis: [
        ['0–15', 'Fon haritası', 'Kurum – program – kim başvurur – ne destekler – başvuru kanalı. Önemli: tarihler ve tutarlar her yıl değişir; daima güncel çağrıya bakılır.'],
        ['15–40', 'Bireysel çağrı analizi', 'Herkes bir kurum seçer: TÜBİTAK · TEKNOFEST · Kalkınma Ajansı · Erasmus+. Rehberi NotebookLM’e yükle → Çağrı Analiz Kartı → Fikir Panosu’na ekle.'],
        ['40–50', 'Fon seçimi', '“Sıfır Atık Okulum” örneği analiz edilen çağrıya uygun mu? Herkes kendi kartına göre karar verir, uygunluk riskini yazar; 2–3 gönüllü paylaşır.']
      ],
      adimlar: [
        'Herkes analiz edeceği bir kurumu seçer (dört kurumun da seçildiğinden emin olun).',
        'Herkes seçtiği kurumun güncel çağrı/rehber PDF’ini NotebookLM’e yükler.',
        '“Çağrı analiz kartı” istemini çalıştırır; atıfları tıklayarak her bilgiyi belgede doğrular.',
        'Kartı doldurur: Program adı/kodu · Amaç · Kim başvurabilir · Ortaklık şartı · Destek türü ve üst limit · Süre · Son başvuru · Değerlendirme ölçütleri · Gerekli belgeler · Başvuru kanalı.',
        'Kartlar Fikir Panosu’na eklenir; herkes diğer kurumların kartlarını panodan okur.',
        'Herkes “Uygunluk kontrolü” istemiyle örnek projenin analiz ettiği fona uygun olup olmadığını kontrol eder ve kararını Fikir Panosu’na yazar.'
      ],
      istemler: [
        { baslik: 'Çağrı analiz kartı', arac: 'NotebookLM', metin: 'Bu çağrı/program rehberinden şu bilgileri tablo hâlinde çıkar: Program adı ve kodu, amaç, kimler başvurabilir, ortaklık şartı, destek türü ve üst limit, proje süresi, son başvuru tarihi, değerlendirme ölçütleri ve puanları, istenen belgeler, başvuru kanalı. Her bilgi için belgede geçtiği yeri atıfla göster. Belgede olmayan bilgi için "belgede yok" yaz; tahmin etme.' },
        { baslik: 'Uygunluk kontrolü', arac: 'NotebookLM', metin: 'Örnek proje: "Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı" (kurgusal örnek; bir ortaokulda 7. sınıf öğrencileriyle 12 ay); başvuru sahibi bir devlet ortaokulu, yaklaşık bütçe [TUTAR]. Bu rehberdeki uygunluk ölçütlerine göre bu proje başvurabilir mi? Uygun olan, uygun olmayan ve belirsiz noktaları ayrı ayrı listele; her biri için rehberdeki ilgili kuralı atıfla göster.' },
        { baslik: 'Hakem gözüyle sık hatalar', arac: 'NotebookLM', metin: 'Bu rehberdeki değerlendirme ölçütlerine göre bir hakem gibi düşün: başvurularda en sık puan kaybettirebilecek 5 hata ne olabilir? Yalnızca rehberdeki ölçütlere dayan ve her hatayı ilgili ölçütle eşleştir.' },
        { baslik: 'Fon karşılaştırma tablosu', arac: 'ChatGPT / Gemini (resmî sitelerden doğrulayın)', metin: 'Okulların ve öğretmenlerin başvurabileceği şu programları karşılaştıran bir tablo hazırla: TÜBİTAK 2204-A, 2204-B, 4006, 4007; TEKNOFEST yarışmaları; kalkınma ajansı mali destek programları; Erasmus+ KA122 ve KA210; eTwinning. Sütunlar: Program | Kurum | Kim başvurur | Ne destekler | Başvuru kanalı | Resmî site. Tarih ve tutar yazma; bunlar için "güncel çağrıya bakınız" yaz.' }
      ],
      urun: 'Çağrı Analiz Kartı ve örnek proje için gerekçeli fon seçimi.',
      notlar: [
        '<strong>TÜBİTAK (Bilim ve Toplum programları):</strong> 2204-A Lise Öğrencileri Araştırma Projeleri Yarışması; 2204-B Ortaokul Öğrencileri Araştırma Projeleri Yarışması (danışman öğretmenle); 2204-C Lise Öğrencileri Kutup Araştırma Projeleri Yarışması; 4006 TÜBİTAK Bilim Fuarları (okullar, öğrenci projelerini sergiler); 4007 Bilim Şenlikleri (kurum/kuruluşlar); 4004 Doğa Eğitimi ve Bilim Okulları; 4005 Yenilikçi Eğitim Uygulamaları (öğretmenlere yönelik eğitim projeleri). Başvurular TÜBİTAK’ın çevrim içi sistemleri üzerinden yapılır.',
        '<strong>TEKNOFEST:</strong> Türkiye Teknoloji Takımı Vakfı (T3 Vakfı) ve Sanayi ve Teknoloji Bakanlığı öncülüğünde düzenlenen teknoloji yarışmaları; ilkokuldan üniversiteye farklı kategoriler. Şartname ve takvim teknofest.org’da.',
        '<strong>Kalkınma ajansları:</strong> Sanayi ve Teknoloji Bakanlığı koordinasyonunda 26 ajans. Mali destek programları (proje teklif çağrısı), teknik destek, fizibilite desteği. Başvurular KAYS (Kalkınma Ajansları Yönetim Sistemi) üzerinden; çoğu programda eş finansman istenir. İlinizin ajansının güncel rehberini kullanın.',
        '<strong>Erasmus+:</strong> AB programı; Türkiye’de Türkiye Ulusal Ajansı (ua.gov.tr) yürütür. Okul eğitimi: KA1 Öğrenme Hareketliliği (KA120 Erasmus akreditasyonu, KA121 akreditasyonlu hareketlilik, KA122 kısa dönem hareketlilik projeleri), KA2 İş Birliği (KA210 küçük ölçekli ortaklıklar, KA220 iş birliği ortaklıkları). Kurum kaydı için EU Login ve OID (Organisation ID) gerekir. eTwinning, Avrupa Okul Eğitimi Platformu (ESEP) üzerinden fon gerektirmeyen okul ortaklıklarıdır. Başvuru tarihleri her yıl Program Rehberi’nde ilan edilir.',
        'Diğer: Gençlik ve Spor Bakanlığı Gençlik Projeleri Destek Programı, AB’nin Türkiye’ye yönelik hibe programları (Merkezi Finans ve İhale Birimi), belediyeler ve sivil toplum/özel sektör destekleri.',
        '<strong>Uyarı:</strong> Rakam ve tarihleri asla YZ’den veya bu siteden almayın; her zaman güncel resmî çağrıdan okuyun. NotebookLM atıfları bu nedenle önemlidir.'
      ],
      sorular: [
        ['Okulların öğrenci projelerini sergilediği TÜBİTAK programı hangisidir?', '4006 TÜBİTAK Bilim Fuarları.'],
        ['Erasmus+’ta KA210 hangi proje türüdür?', 'KA2 kapsamında küçük ölçekli ortaklıklar.'],
        ['Kalkınma ajansı başvuruları hangi sistem üzerinden yapılır?', 'KAYS (Kalkınma Ajansları Yönetim Sistemi).']
      ]
    },

    /* ---------------- 4. DERS ---------------- */
    {
      id: 'g4s4', modul: 'M9', parca: '1/4', kisa: 'Sorun ağacı ve ihtiyaç analizi',
      baslik: 'Sorun Ağacı ve İhtiyaç Analizi',
      ozet: 'Verilen örnek sorun üzerinde yapışkan notlarla sorun ağacı (nedenler–ana sorun–etkiler) kurulur, YZ ile eleştirilir ve Mermaid diyagramına dönüştürülür. Sorun ağacı amaç ağacına çevrilir; ana sorunu kanıtlamak için anonim ihtiyaç analizi anketi hazırlanır.',
      kazanimlar: [
        'İhtiyaç analizi için uygun veri toplama yöntemlerini (anket, görüşme, gözlem, resmî istatistik) seçer.',
        'Ana sorunu, nedenlerini ve etkilerini neden–sonuç ilişkisiyle sorun ağacında gösterir.',
        'Sorun ağacını amaç ağacına dönüştürür (olumsuz durumları olumlu, ulaşılabilir durumlara çevirir).',
        'YZ’yi sorun ağacını eleştirmek ve diyagram olarak görselleştirmek için kullanır.'
      ],
      araclar: ['mermaid', 'miro', 'canva', 'forms', 'chatgpt', 'gemini'],
      materyal: ['Flipchart, 3 renk yapışkan not (neden / sorun / etki)', 'Proje Şablonları.xlsx → “2 Sorun-Amaç Ağacı”'],
      akis: [
        ['0–10', 'Sorun ağacı kuralları', 'Kökler = nedenler, gövde = ana sorun, dallar = etkiler. Her kartta tek sorun; “çözüm yokluğu” değil olumsuz durum yazılır (“bilgisayar yok” yerine “öğrencilerin dijital araçlara erişimi sınırlı”).'],
        ['10–30', 'Sorun ağacı uygulaması', 'Örnek ana sorun: “Okulumuzdaki 7. sınıf öğrencilerinin afet anında doğru davranış bilgisi yetersiz.” Nedenler (en az 2 düzey) → etkiler; yapışkan notlarla veya dijital olarak.'],
        ['30–40', 'YZ ile eleştiri + diyagram + amaç ağacı', 'Ağacı YZ’ye eleştirt; Mermaid koduna çevir ve mermaid.live’da görüntüle; amaç ağacına dönüştür.'],
        ['40–50', 'İhtiyaç analizi', 'Ana sorunun kanıtı: anonim, kişisel veri toplamayan 8 soruluk anket (Google Formlar).']
      ],
      adimlar: [
        'Örnek ana sorunu (“Okulumuzdaki 7. sınıf öğrencilerinin afet anında doğru davranış bilgisi yetersiz”) kâğıdın (A3) ortasına yazın.',
        'Nedenleri altına (kök), etkileri üstüne (dal) yapıştırır; “neden?” sorusunu en az iki kez sorarak kök nedenlere iner.',
        'Ağacı metin olarak yazıp “Sorun ağacını eleştir” istemine verir; geri bildirimlere göre kartları düzenler.',
        '“Mermaid diyagramı” istemiyle kodu alır → <a href="https://mermaid.live" target="_blank" rel="noopener">mermaid.live</a> → sol panele yapıştırır → PNG/SVG indirir.',
        '“Amaç ağacı” istemiyle dönüştürür ve şablondaki tabloya işler.',
        '“İhtiyaç analizi anketi” istemiyle anketi hazırlar; Google Formlar’da oluşturup bağlantıyı Fikir Panosu’na ekler (kursta uygulanmaz; örnek olarak hazırlanır).'
      ],
      istemler: [
        { baslik: 'Sorun ağacını eleştir', arac: 'ChatGPT / Gemini', metin: 'Ana sorunumuz: "[Okulumuzdaki öğrencilerin afet anında doğru davranış bilgisi yetersiz]".\nNedenler: [LİSTE]\nEtkiler: [LİSTE]\nBu sorun ağacını Proje Döngüsü Yönetimi ilkelerine göre eleştir: (1) neden–sonuç mantığı hatalı olanlar, (2) "çözüm yokluğu" biçiminde yazılmış sorunlar, (3) eksik olabilecek kök nedenler, (4) ana sorunun kapsamı çok geniş/dar mı? Önerilerini madde madde yaz; ağacı baştan yazma.' },
        { baslik: 'Mermaid diyagramı', arac: 'ChatGPT / Gemini → mermaid.live', metin: 'Aşağıdaki sorun ağacını Mermaid "flowchart BT" (aşağıdan yukarı) diyagram koduna dönüştür: nedenler altta, ana sorun ortada, etkiler üstte. Okların yönü nedenden soruna, sorundan etkiye olsun. Türkçe karakterleri koru, her düğüm metnini çift tırnak içine al, yalnızca kodu ver.\n[SORUN AĞACI]', not: 'Kod hata verirse YZ’ye mermaid.live’daki hata mesajını yapıştırıp düzeltmesini isteyin.' },
        { baslik: 'Amaç ağacı', arac: 'ChatGPT / Gemini', metin: 'Bu sorun ağacındaki her olumsuz ifadeyi olumlu, gerçekçi ve ulaşılabilir bir duruma çevirerek amaç ağacı oluştur: nedenler → araçlar/sonuçlar, ana sorun → proje amacı, etkiler → genel amaç.\nTablo: Sorun ifadesi | Amaç ifadesi | Ağaçtaki yeri.\n[SORUN AĞACI]' },
        { baslik: 'İhtiyaç analizi anketi', arac: 'ChatGPT / Gemini → Google Formlar', metin: 'Ana sorunumuzu kanıtlamak için [7. sınıf öğrencilerine] uygulanacak, kişisel veri toplamayan, 8 soruluk anonim bir ihtiyaç analizi anketi hazırla: 6 soru 5’li Likert, 1 çoktan seçmeli, 1 açık uçlu. Ad, numara, sınıf şubesi gibi kimlik belirleyici sorular sorma. Başına 2 cümlelik bilgilendirme ve gönüllülük metni ekle. Google Formlar’a kolayca aktarılacak biçimde ver.\nAna sorun: [ANA SORUN]' }
      ],
      ek: '<div class="bilgi"><strong>Örnek Mermaid kodu</strong> (mermaid.live’a yapıştırın):<pre style="margin:.5em 0 0;white-space:pre-wrap">flowchart BT\n  N1["Tatbikatlar yılda bir kez ve göstermelik yapılıyor"] --> A\n  N2["Uygulamalı afet eğitimi programı yok"] --> A\n  N3["Ailelerde afet planı farkındalığı düşük"] --> A\n  A["Öğrencilerin afet anında doğru davranış bilgisi yetersiz"] --> E1["Afet anında panik ve yaralanma riski artıyor"]\n  A --> E2["Tahliye süresi uzuyor"]</pre></div>',
      urun: 'Sorun ağacı (flipchart fotoğrafı + Mermaid PNG), amaç ağacı tablosu ve anonim ihtiyaç analizi anketi (Google Formlar bağlantısı).',
      notlar: [
        'Sorun ağacında en sık hata: “X yok” biçiminde çözümü sorun gibi yazmak. Bu, projeyi baştan belirli bir çözüme kilitler.',
        'Ana sorun projenin yönetebileceği büyüklükte olmalı: “Türkiye’de afet bilinci düşük” çok geniş; “Okulumuzdaki 7. sınıf öğrencilerinin afet anında doğru davranış bilgisi yetersiz” uygundur.',
        'İhtiyaç analizinde veri: anket ve görüşmenin yanında resmî istatistikler (TÜİK, AFAD, MEB istatistikleri) ve okul kayıtları (kişisel veri içermeyen toplu veriler).',
        'Ankette kişisel veri toplanmaz; toplanması gerekiyorsa veli/kişi aydınlatma ve açık rıza süreçleri ile okul yönetimi onayı gerekir (3. gün etik).'
      ],
      sorular: [
        ['Sorun ağacında kökler neyi temsil eder?', 'Ana sorunun nedenlerini.'],
        ['Sorun ağacı amaç ağacına nasıl dönüştürülür?', 'Her olumsuz durum olumlu, ulaşılabilir bir duruma çevrilir; nedenler araçlara, ana sorun proje amacına, etkiler genel amaca dönüşür.']
      ]
    },

    /* ---------------- 5. DERS ---------------- */
    {
      id: 'g4s5', modul: 'M9', parca: '2/4', kisa: 'MÇM oluşturma (1/2)',
      baslik: 'Mantıksal Çerçeve Matrisi (MÇM) Oluşturma (1/2): Yapı ve Müdahale Mantığı',
      ozet: 'MÇM’nin 4×4 yapısı ve dikey/yatay mantığı öğrenilir. Önceki derste örnek sorundan kurulan amaç ağacından genel amaç, proje amacı, beklenen sonuçlar ve faaliyetler türetilir; “eğer–o hâlde” testiyle müdahale mantığı sınanır.',
      kazanimlar: [
        'MÇM’nin satır (genel amaç, proje amacı, sonuçlar, faaliyetler) ve sütun (müdahale mantığı, göstergeler, doğrulama kaynakları, varsayımlar) yapısını açıklar.',
        'Amaç ağacından müdahale mantığı sütununu türetir; sonuçları ve faaliyetleri numaralandırır.',
        'Müdahale mantığını “eğer–o hâlde” ilişkisiyle sınar.'
      ],
      araclar: ['chatgpt', 'gemini', 'sheets'],
      materyal: ['Proje Şablonları.xlsx → “3 MÇM” sayfası (örnek dolu)', 'Önceki dersin amaç ağacı'],
      akis: [
        ['0–15', 'MÇM anatomisi', 'Örnek MÇM’yi yansıtın; dikey mantık (faaliyet → sonuç → proje amacı → genel amaç, her düzeyde varsayımlarla), yatay mantık (her düzeyin göstergesi ve doğrulama kaynağı).'],
        ['15–40', 'Müdahale mantığı yazımı', '1 genel amaç, 1 proje amacı, 3 sonuç, her sonuç için 3–4 faaliyet (S1 → F1.1, F1.2…). Sonuçlar “ulaşılmış durum”, faaliyetler eylem fiiliyle.'],
        ['40–50', '“Eğer–o hâlde” testi', 'Herkes yazdığı müdahale mantığını aşağıdan yukarı okuyarak sınar; YZ ile ikinci kontrol.']
      ],
      adimlar: [
        'Şablondaki örnek MÇM’yi inceleyin; satır ve sütunları birlikte okuyun.',
        'Amaç ağacından: en üstteki olumlu etki → <strong>genel amaç</strong>; merkez → <strong>proje amacı</strong>; ana araç dalları → <strong>sonuçlar</strong>.',
        'Her sonuç için o sonucu üretecek 3–4 faaliyet yazın; F1.1 gibi numaralandırın.',
        'İsterseniz “Müdahale mantığı taslağı” istemiyle taslak alın; ancak amaç ağacına sadık kalın.',
        'Matrisinizi aşağıdan yukarı okuyun: “Eğer F1.1–F1.3 yapılırsa (ve varsayımlar gerçekleşirse), o hâlde S1 elde edilir mi?”',
        '“Eğer–o hâlde denetimi” istemiyle YZ’ye de kontrol ettirin; düzeltmeleri şablona işleyin.'
      ],
      istemler: [
        { baslik: 'Müdahale mantığı taslağı', arac: 'ChatGPT / Gemini', metin: 'Amaç ağacımız aşağıda. Bundan Mantıksal Çerçeve Matrisinin "müdahale mantığı" sütununu oluştur: 1 genel amaç, 1 proje amacı (özel amaç), 3 beklenen sonuç (S1–S3), her sonuç için 3 faaliyet (F1.1 gibi numaralandır). Sonuçları ulaşılmış durum biçiminde ("…artırılmıştır", "…oluşturulmuştur"), faaliyetleri eylem fiiliyle ("…düzenlenmesi") yaz. Amaç ağacında olmayan yeni bir hedef ekleme.\n[AMAÇ AĞACI]' },
        { baslik: '“Eğer–o hâlde” denetimi', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki müdahale mantığını "eğer–o hâlde" mantığıyla aşağıdan yukarı denetle: Faaliyetler sonuçları üretmeye yetiyor mu? Sonuçlar proje amacına ulaşmak için yeterli mi? Proje amacı genel amaca katkı sağlıyor mu? Eksik veya gereksiz halkaları, ve bir sonucu doğrudan üretmeyen faaliyetleri göster.\n[MÜDAHALE MANTIĞI]' }
      ],
      urun: 'MÇM’nin müdahale mantığı sütunu (genel amaç, proje amacı, 3 sonuç, 9–12 faaliyet) – Proje Şablonları.xlsx.',
      notlar: [
        '<strong>MÇM yapısı (AB):</strong> Satırlar – Genel amaç (etki), Proje amacı/özel amaç (sonuç düzeyi), Beklenen sonuçlar (çıktılar), Faaliyetler. Sütunlar – Müdahale mantığı, Objektif olarak doğrulanabilir göstergeler, Doğrulama kaynakları, Varsayımlar. Faaliyetler satırında gösterge yerine <strong>araçlar (girdiler)</strong>, doğrulama kaynağı yerine <strong>maliyetler</strong> yazılır; en alta <strong>ön koşullar</strong> eklenir.',
        'Proje genel amaca tek başına ulaşmaz, <em>katkı</em> sağlar; proje amacına ise proje sonunda ulaşılmış olmalıdır.',
        'Bir proje genellikle <strong>tek</strong> proje amacına sahip olmalıdır; birden çok proje amacı kapsamı dağıtır.',
        'Sık hata: Faaliyetleri sonuç gibi yazmak (“Atölye düzenlendi” bir faaliyettir; “Öğrencilerin atık ayrıştırma becerisi geliştirildi” bir sonuçtur).'
      ],
      sorular: [
        ['MÇM’nin dört sütunu nelerdir?', 'Müdahale mantığı, objektif doğrulanabilir göstergeler, doğrulama kaynakları, varsayımlar.'],
        ['Dikey mantık nasıl okunur?', 'Aşağıdan yukarı: Faaliyetler yapılır ve varsayımlar gerçekleşirse sonuçlar; sonuçlar ve varsayımlar → proje amacı; proje amacı ve varsayımlar → genel amaca katkı.']
      ]
    },

    /* ---------------- 6. DERS ---------------- */
    {
      id: 'g4s6', modul: 'M9', parca: '3/4', kisa: 'MÇM oluşturma (2/2)',
      baslik: 'Mantıksal Çerçeve Matrisi (MÇM) Oluşturma (2/2): Göstergeler, Doğrulama Kaynakları ve Varsayımlar',
      ozet: 'Ölçülemez göstergeler SMART göstergelere dönüştürülür (başlangıç ve hedef değerle). Her gösterge için doğrulama kaynağı seçilir; varsayımlar ve ön koşullar yazılıp “varsayım algoritması” ile sınanır.',
      kazanimlar: [
        'SMART (Özgül, Ölçülebilir, Ulaşılabilir, İlgili, Zamanlı) göstergeler yazar; başlangıç ve hedef değer belirler.',
        'Her gösterge için güvenilir ve uygulanabilir doğrulama kaynağı belirler.',
        'Varsayımları ve ön koşulları tanımlar; varsayım ile risk ilişkisini açıklar.'
      ],
      araclar: ['chatgpt', 'gemini', 'sheets'],
      materyal: ['Proje Şablonları.xlsx → “3 MÇM”', 'Kötü/iyi gösterge örnekleri'],
      akis: [
        ['0–10', 'Kötü vs iyi gösterge', '“Farkındalık artacak” → “Proje sonunda (Haziran 2027) 7. sınıf öğrencilerinin afet bilgi testi ortalaması 55’ten 75’e yükselmiş olacak.”'],
        ['10–35', 'MÇM sütunları', 'Önceki derste yazılan müdahale mantığı için göstergeler, doğrulama kaynakları ve varsayımlar sütunları doldurulur.'],
        ['35–45', 'YZ ile denetim', 'SMART denetimi; varsayım algoritması (önemli mi? → gerçekleşme olasılığı? → yüksekse yaz, orta ise izle, düşükse projeyi yeniden tasarla).'],
        ['45–50', 'Galeri yürüyüşü', 'Herkes Fikir Panosu’ndaki en az bir arkadaşının göstergesine yorum yazar.']
      ],
      adimlar: [
        'Her sonuç ve proje amacı için en az bir gösterge yazın: <strong>ne</strong> ölçülecek, <strong>kimde</strong>, <strong>ne kadar</strong> (başlangıç → hedef), <strong>ne zaman</strong>.',
        'Başlangıç değerini bilmiyorsanız “ihtiyaç analiziyle belirlenecek” yazın ve ilk faaliyetlerden birine ölçümü ekleyin.',
        'Her gösterge için doğrulama kaynağı: ön-son test sonuçları, katılım listeleri, anket raporları, ürün dosyaları, fotoğraf/video kayıtları (izinli), toplantı tutanakları.',
        '“SMART denetimi” istemini çalıştırın; önerilen sayıları gerçekçilik açısından kendiniz değerlendirin.',
        'Varsayımları yazın: “Okul yönetimi faaliyet saatlerini ders programına yerleştirir”, “Veliler etkinliklere katılım izni verir” gibi.',
        '“Varsayım analizi” istemiyle olasılığı düşük varsayımları belirleyin; bunları ya projeye faaliyet olarak alın ya da risk planına (yarın) aktarın.'
      ],
      istemler: [
        { baslik: 'SMART denetimi', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki göstergeleri SMART ölçütlerine (Özgül, Ölçülebilir, Ulaşılabilir, İlgili, Zamanlı) göre değerlendir. Her biri için eksik ögeyi belirt ve başlangıç değeri, hedef değer, hedef kitle ve tarih içeren iyileştirilmiş bir sürüm yaz. Önerdiğin sayısal değerleri [VARSAYIMSAL] diye işaretle.\n[GÖSTERGELER]' },
        { baslik: 'Doğrulama kaynakları', arac: 'ChatGPT / Gemini', metin: 'MÇM’mizdeki her gösterge için en az bir güvenilir ve okulda uygulanabilir doğrulama kaynağı öner (ön-son test, katılım listesi, anket raporu, ürün dosyası vb.). Kişisel veri gerektiren kaynaklar için KVKK uyarısı ve anonimleştirme önerisi ekle.\n[GÖSTERGELER]' },
        { baslik: 'Varsayım analizi', arac: 'ChatGPT / Gemini', metin: 'Proje faaliyetlerimiz ve sonuçlarımız aşağıda. Projenin kontrolü dışında olan ama başarısı için gerçekleşmesi gereken varsayımları MÇM’nin her düzeyi için yaz. Her varsayım için gerçekleşme olasılığını (yüksek/orta/düşük) tahmin et; olasılığı düşük olanlar için projenin nasıl yeniden tasarlanabileceğini öner.\n[FAALİYETLER VE SONUÇLAR]' }
      ],
      urun: 'Tamamlanmış 4×4 Mantıksal Çerçeve Matrisi (göstergeler başlangıç/hedef değerli, doğrulama kaynakları, varsayımlar, ön koşullar).',
      notlar: [
        '<strong>SMART:</strong> Specific (özgül), Measurable (ölçülebilir), Achievable (ulaşılabilir), Relevant (ilgili), Time-bound (zamanlı).',
        'Göstergeler nicel (sayı, yüzde) veya nitel (memnuniyet düzeyi, ürün kalitesi rubrikle) olabilir; her durumda <strong>ölçme aracı</strong> belli olmalıdır.',
        '<strong>Varsayım algoritması (AB PDY):</strong> Dış koşul önemli mi? Hayır → yazma. Evet → gerçekleşme olasılığı? Neredeyse kesin → yazma; olası → varsayım olarak yaz ve izle; olası değil → projeyi yeniden tasarla veya “öldürücü varsayım” olarak değerlendir.',
        'Varsayım projenin kontrolü dışındadır; proje kontrolünde olan bir şey varsayım değil faaliyettir. Varsayımlar risk yönetiminin girdisidir (5. gün).'
      ],
      sorular: [
        ['SMART’ın açılımı nedir?', 'Özgül, Ölçülebilir, Ulaşılabilir, İlgili, Zamanlı.'],
        ['Varsayımlar sütununa ne yazılır?', 'Projenin kontrolü dışında olan ama başarısı için gerçekleşmesi gereken dış koşullar.'],
        ['“Öğrencilerin farkındalığı artacak” göstergesinin eksiği nedir?', 'Ölçülebilir değer, başlangıç–hedef, ölçme aracı ve tarih yok.']
      ]
    },

    /* ---------------- 7. DERS ---------------- */
    {
      id: 'g4s7', modul: 'M9', parca: '4/4', kisa: 'Faaliyet planlaması ve bütçe analizi',
      baslik: 'Faaliyet Planlaması ve Bütçe Analizi',
      ozet: 'MÇM faaliyetleri alt görev, sorumlu, süre ve bağımlılıklarla planlanır; şablonda Gantt şeması otomatik oluşur. Faaliyetlerden yola çıkarak formüllü, kalem kalem bütçe hazırlanır ve faaliyet–bütçe tutarlılığı denetlenir.',
      kazanimlar: [
        'Faaliyetleri alt görevlere ayırır; sorumlu, başlangıç, süre ve bağımlılıkları belirler.',
        'Gantt şemasıyla faaliyet takvimi oluşturur ve kritik/yığılan dönemleri belirler.',
        'Faaliyetlerden yola çıkarak kalem kalem bütçe hazırlar (doğrudan/dolaylı maliyet, birim maliyet, eş finansman).',
        'Bütçenin faaliyetlerle tutarlılığını ve maliyet etkinliğini denetler.'
      ],
      araclar: ['sheets', 'chatgpt', 'gemini'],
      materyal: ['Proje Şablonları.xlsx → “4 Faaliyet Planı (Gantt)” ve “5 Bütçe”', 'Seçilen fonun rehberindeki uygun/uygun olmayan maliyetler listesi'],
      akis: [
        ['0–10', 'Plan ve bütçe ilişkisi', '“Faaliyeti olmayanın bütçesi olmaz.” Bütçe kalemleri: personel, seyahat, ekipman, sarf malzemesi, hizmet alımı, görünürlük, diğer; dolaylı maliyet oranı programa göre.'],
        ['10–28', 'Gantt', 'Şablonda faaliyet, sorumlu, başlangıç ayı ve süreyi girin → şema otomatik dolar. Yığılmaları ve bağımlılıkları kontrol edin; tampon süre ekleyin.'],
        ['28–45', 'Bütçe', 'Her faaliyete bağlı kalemler; birim × miktar formülle; ara toplamlar kategori bazında; dolaylı maliyet oranı hücresi; eş finansman.'],
        ['45–50', 'Tutarlılık denetimi', 'YZ ile “bütçesiz faaliyet / faaliyetsiz bütçe” kontrolü.']
      ],
      adimlar: [
        '“4 Faaliyet Planı (Gantt)” sayfasındaki örnek planı inceleyin; örneğe iki yeni faaliyet ekleyin (ör. veli bilgilendirme toplantısı, yıl sonu sergisi): No | Faaliyet | Sorumlu | Başlangıç ayı (1–12) | Süre (ay).',
        'Ay sütunları otomatik “■” ile dolar ve renklenir. Aynı aya 4’ten fazla faaliyet yığılmışsa yeniden dağıtın.',
        'Bağımlılıkları not sütununa yazın (ör. “F2.1, F1.3 bittikten sonra”); kritik faaliyetlere 1 ay tampon ekleyin.',
        'Eklediğiniz faaliyetler için “5 Bütçe” sayfasına kalem ekleyin ve her kalemi bir faaliyet numarasıyla ilişkilendirin: Kalem | Faaliyet | Kategori | Birim | Miktar | Birim fiyat. Toplam sütunu formülle hesaplanır.',
        'Birim fiyatları YZ’den <strong>almayın</strong>; piyasa araştırması, resmî birim maliyet tabloları veya teklifler kullanın.',
        'Dolaylı maliyet oranını (B2 hücresi) önceki derste incelediğiniz programın rehberine göre ayarlayın.',
        'Plan ve bütçe tablolarını kopyalayıp “Tutarlılık denetimi” istemine verin; bulunan sorunları düzeltin.'
      ],
      istemler: [
        { baslik: 'Faaliyet ayrıntılandırma', arac: 'ChatGPT / Gemini', metin: 'MÇM faaliyetlerimiz aşağıda; proje süresi [12] ay. Her faaliyet için: alt görevler, sorumlu rol, başlangıç ayı, süre (ay), önceki faaliyet bağımlılığı. Tablo biçiminde ver. Aynı aya çok sayıda faaliyet yığılıyorsa uyar ve okul takvimini (sınav dönemleri, yarıyıl tatili, yaz tatili) dikkate al.\n[FAALİYETLER]' },
        { baslik: 'Bütçe kalemleri önerisi', arac: 'ChatGPT / Gemini', metin: 'Aşağıdaki faaliyetler için gerekebilecek bütçe kalemlerini kategori (personel, seyahat, ekipman, sarf, hizmet alımı, görünürlük, diğer) ve birim (adet, kişi, gün, ay) olarak listele. Birim fiyat ve tutar YAZMA; yalnızca kalem, birim ve tahmini miktar öner.\n[FAALİYETLER]' },
        { baslik: 'Tutarlılık denetimi', arac: 'ChatGPT / Gemini', metin: 'Faaliyet planımız ve bütçe tablomuz aşağıda. Tutarlılık denetimi yap: (1) bütçesi olmayan faaliyet, (2) hiçbir faaliyetle ilişkili olmayan bütçe kalemi, (3) gerçekçi olmayan miktar/süre, (4) unutulmuş olabilecek maliyet türü (ulaşım, sarf, görünürlük, bakım). Birim fiyat önermeden yalnızca sorunları tablo hâlinde listele.\n[FAALİYET PLANI]\n[BÜTÇE]' }
      ],
      urun: 'Örnek projenin genişletilmiş Gantt şeması ve faaliyet bazlı, formüllü bütçesi (Proje Şablonları.xlsx).',
      notlar: [
        'Gantt şablonunda formül: bir ay sütunu, başlangıç ayı ile başlangıç + süre − 1 arasındaysa “■” yazar; koşullu biçimlendirme hücreyi renklendirir. Google E-Tablolar’da da çalışır.',
        'Bütçe şablonunda toplam = miktar × birim fiyat; kategori ara toplamları ETOPLA (SUMIF) ile; dolaylı maliyet = doğrudan maliyet × oran. Birçok AB hibesinde dolaylı maliyet doğrudan uygun maliyetlerin %7’si ile sınırlıdır; Erasmus+ gibi programlar ise birim maliyet veya götürü (lump sum) bütçe kullanır. <strong>Her zaman seçilen programın rehberine bakın.</strong>',
        'Kalkınma ajansı programlarında genellikle eş finansman (başvuru sahibinin katkısı) istenir; oranı rehberden alın.',
        'Uygun olmayan maliyetler (ör. bazı programlarda KDV, arsa/bina alımı, geriye dönük harcamalar) programdan programa değişir.',
        'YZ’nin önerdiği fiyatlar güncel değildir ve uydurulabilir; bu ders “YZ’ye hangi işi vermemeliyim?” sorusunun güçlü bir örneğidir.'
      ],
      sorular: [
        ['Bütçe hazırlamanın temel ilkesi nedir?', 'Her bütçe kalemi bir faaliyetle ilişkilendirilmeli ve gerçekçi birim maliyetlere dayanmalıdır.'],
        ['Gantt şeması neyi gösterir?', 'Faaliyetlerin zaman içindeki başlangıç, süre ve çakışmalarını (takvimini).'],
        ['Birim fiyatları neden YZ’den almamalıyız?', 'Güncel olmayabilir, bağlama uymayabilir veya uydurulmuş olabilir; piyasa araştırması/teklif gerekir.']
      ]
    },

    /* ---------------- 8. DERS ---------------- */
    {
      id: 'g4s8', modul: 'M10', parca: '1/3', kisa: 'Ekip yönetimi, iletişim ve görünürlük',
      baslik: 'Proje Ekip Yönetimi, İletişim ve Görünürlük',
      ozet: 'Ekip gelişim aşamaları (Tuckman) ve liderin rolü bir vaka üzerinden işlenir; örnek projenin RACI matrisi incelenip tamamlanır. İç ve dış iletişim, görünürlük kuralları ve sosyal medya içerik takvimi örnek proje için planlanır.',
      kazanimlar: [
        'Ekip gelişim aşamalarını (Tuckman: oluşma, çatışma, normlaşma, işlevsellik, dağılma) ve her aşamada liderin rolünü açıklar.',
        'RACI matrisiyle görev ve sorumlulukları netleştirir.',
        'Hedef kitle, mesaj, kanal, zaman ve sorumlu içeren iletişim ve görünürlük planı hazırlar.',
        'Fon kuruluşlarının görünürlük kurallarını ve KVKK’ya uygun paylaşım ilkelerini uygular.'
      ],
      araclar: ['sheets', 'canva', 'chatgpt', 'gemini'],
      materyal: ['Proje Şablonları.xlsx → “7 RACI” ve “9 İletişim-Görünürlük”', 'Fon kuruluşunun görünürlük rehberi (ör. Erasmus+ logo ve ibare kuralları)'],
      akis: [
        ['0–10', 'Ekip dinamiği', 'Tuckman’ın 5 aşaması; vaka: “Koordinatör her işi kendisi yapıyor, ekip pasifleşti.” Ne yapılmalı?'],
        ['10–25', 'Roller ve RACI', '“Sıfır Atık Okulum” örneğinin rolleri (koordinatör, bütçe, iletişim, izleme-değerlendirme, içerik/YZ, okul müdürü) ve RACI sayfası incelenir; hatalı satır düzeltilir, eksik faaliyetler eklenir; her faaliyette tek “A”.'],
        ['25–42', 'İletişim ve görünürlük', 'İç iletişim (toplantı ritmi, kanal, karar kaydı) ve dış iletişim (veli, paydaş, basın, sosyal medya). YZ ile 12 aylık plan + açılış duyurusu.'],
        ['42–50', 'Gün kapanışı', 'Günün araçları tek tabloda: paydaş analizi, sorun/amaç ağacı, MÇM, Gantt, bütçe, RACI, iletişim planı. Hangisi hangi soruya cevap veriyor?']
      ],
      adimlar: [
        'Vakayı tartışın: koordinatör hangi Tuckman aşamasında nasıl davranmalıydı?',
        'Örnek projenin “7 RACI” sayfasını inceleyin: roller unvanla (isimsiz) yazılmıştır: koordinatör, bütçe sorumlusu, iletişim sorumlusu, izleme-değerlendirme sorumlusu, içerik/YZ sorumlusu, okul müdürü.',
        'Önceki derste eklediğiniz iki faaliyeti “7 RACI” sayfasına ekleyin; her hücreye R, A, C veya I girin.',
        'Kontrol: Her satırda tam bir “A” var mı? Bir kişide çok fazla “R” birikmiş mi?',
        '“İletişim ve görünürlük planı” istemiyle taslak alın; “9 İletişim-Görünürlük” sayfasına uyarlayarak aktarın.',
        'Fon kuruluşunun görünürlük kurallarını okuyun (logo, ibare, yayın sorumluluk reddi) ve plana ekleyin.',
        '“Açılış duyurusu” istemiyle örnek proje için web haberi ve sosyal medya metni üretin; Canva’da görselini hazırlayın.'
      ],
      istemler: [
        { baslik: 'RACI matrisi', arac: 'ChatGPT / Gemini', metin: 'Örnek projenin (Sıfır Atık Okulum) ana faaliyetleri ve rolleri aşağıda. Bir RACI matrisi oluştur (R: Sorumlu/yapan, A: Hesap veren/onaylayan, C: Danışılan, I: Bilgilendirilen). Her faaliyette yalnızca bir "A" olsun. İş yükü dengesizliği varsa uyar.\nFaaliyetler: [LİSTE]\nRoller: [ROLLER]' },
        { baslik: 'İletişim ve görünürlük planı', arac: 'ChatGPT / Gemini', metin: 'Örnek proje "Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı" (kurgusal örnek; bir ortaokulda 7. sınıf öğrencileriyle 12 ay) için 12 aylık iletişim ve görünürlük planı hazırla. Tablo: Hedef kitle | Ana mesaj | Kanal | Sıklık/zaman | Sorumlu rol | Başarı göstergesi. İç iletişim (ekip toplantıları, karar kaydı) ve dış iletişim (veliler, paydaşlar, yerel basın, sosyal medya) ayrı bölümler olsun. Öğrenci fotoğrafı/videosu paylaşımı için veli izni ve KVKK notunu, fon kuruluşunun görünürlük kurallarına uyma notunu ekle.\n' },
        { baslik: 'Açılış duyurusu', arac: 'ChatGPT / Gemini', metin: 'Örnek proje "Sıfır Atık Okulum: YZ Destekli Geri Dönüşüm Farkındalığı" (kurgusal örnek; bir ortaokulda 7. sınıf öğrencileriyle 12 ay) açılışı için (1) okul web sitesi haberi (en fazla 120 kelime) ve (2) sosyal medya gönderisi (en fazla 40 kelime + 5 hashtag) yaz. Fon kuruluşu adı için [FON KURULUŞU] yer tutucusu kullan; öğrenci adı ve kişisel bilgi kullanma.' },
        { baslik: 'Ekip çatışması', arac: 'ChatGPT / Gemini', metin: 'Bir okul proje ekibinde iki öğretmen faaliyet önceliği konusunda anlaşamıyor ve toplantılar gerginleşiyor. Tuckman modeline göre ekibin hangi aşamada olduğunu açıkla ve koordinatör için 5 somut, uygulanabilir adım öner (toplantı kuralları, karar alma yöntemi, rol netliği dahil).' }
      ],
      urun: 'Örnek projenin tamamlanmış RACI matrisi ve 12 aylık iletişim-görünürlük planı; açılış duyurusu metni ve görseli.',
      notlar: [
        '<strong>Tuckman:</strong> Oluşma (forming), Çatışma (storming), Normlaşma (norming), İşlevsellik/performans (performing) ve 1977’de eklenen Dağılma (adjourning). Lider oluşmada yönlendirir, çatışmada arabuluculuk yapar, normlaşmada yetki devreder, işlevsellikte destekler.',
        '<strong>RACI:</strong> Responsible (yapan/sorumlu), Accountable (hesap veren/onaylayan – her faaliyette tek kişi), Consulted (danışılan), Informed (bilgilendirilen).',
        '<strong>Görünürlük:</strong> Erasmus+ projelerinde AB amblemi ve “Avrupa Birliği tarafından finanse edilmektedir / Co-funded by the European Union” ifadesi kullanılır; TÜBİTAK ve kalkınma ajanslarının kendi görünürlük rehberleri vardır. Güncel kuralları ilgili kurumun sitesinden alın.',
        'Öğrenci görüntüsü paylaşımı: veli açık rızası, okul yönetimi onayı ve MEB’in sosyal medya/iletişim düzenlemeleri.',
        'Gün sonu: Günün araçlarından okulunda ilk hangisini kullanacağını herkes Fikir Panosu’na bir cümleyle yazar.'
      ],
      sorular: [
        ['Tuckman modelinde ekip içi çatışmaların yoğunlaştığı aşama hangisidir?', 'Çatışma (storming).'],
        ['RACI’de “A” neyi ifade eder ve kaç kişi olmalıdır?', 'Hesap veren/onaylayan; her faaliyette tek kişi.']
      ]
    }
  ]
});
