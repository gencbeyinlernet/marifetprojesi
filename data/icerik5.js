/* Sunumdaki konu anlatımı slaytları – 5. gün */
window.KURS = window.KURS || {}; window.KURS.icerik = window.KURS.icerik || {};
Object.assign(window.KURS.icerik, {
  g5s1: [
    { a: 0, e: 'PRE-MORTEM', b: '“Proje bitti ve başarısız oldu. Neden?”', m: ['Herkes 3 dakika sessizce örnek proje (Sıfır Atık Okulum) için en az üç neden yazar; sonra tahtada birlikte toplanır.', 'Projeye başlarken hepimiz iyimseriz; bu teknik <strong>iyimserlik yanlılığını</strong> kırar.', 'Ortaya çıkan nedenler, risk listesinin ilk taslağıdır.'],
      k: ['KAYNAK', 'Pre-mortem (ölüm öncesi analiz) tekniği Gary Klein tarafından önerilmiştir.'] },
    { a: 1, e: 'KAVRAMLAR', b: 'Risk, sorun, varsayım', t: [['Kavram', 'Anlamı', 'Örnek'], ['Risk', 'Henüz olmamış ama olabilecek olumsuz durum', 'Koordinatör tayin olabilir'], ['Sorun', 'Olmuş olan durum', 'Koordinatör tayin oldu'], ['Varsayım', 'Projenin dışında, başarı için gereken koşul', 'Veliler izin verir']],
      k: ['BAĞLANTI', 'MÇM’deki bir varsayımın gerçekleşmeme ihtimali bir risktir.'] },
    { a: 1, e: 'RİSK PUANI', b: 'Olasılık × Etki', g: ['assets/gorsel/risk-matrisi.svg', 'Risk puanı = olasılık × etki'], t: [['Skor (1–25)', 'Düzey', 'Ne yaparız?'], ['1–6', 'Düşük (yeşil)', 'İzleriz'], ['8–12', 'Orta (sarı)', 'Önlem planlarız'], ['15–25', 'Yüksek (kırmızı)', 'Somut önlem, sorumlu, erken uyarı göstergesi']],
      n: 'Olasılık ve etki 1–5 arasında puanlanır; çarpım risk skorunu verir.' },
    { a: 1, e: 'YANIT STRATEJİLERİ', b: 'Riske dört yanıt', t: [['Strateji', 'Anlamı', 'Örnek'], ['Kaçınma', 'Riski doğuran faaliyeti değiştirmek veya çıkarmak', 'Sınav haftasındaki etkinliği başka aya almak'], ['Azaltma', 'Olasılığı veya etkiyi düşürmek', 'Yardımcı koordinatör belirlemek'], ['Aktarma', 'Sigorta, sözleşme, hizmet alımıyla devretmek', 'Ulaşımı sözleşmeli firmaya vermek'], ['Kabul', 'İzlemek; gerçekleşirse yönetmek', 'Küçük gecikmeleri kabul etmek']] },
    { a: 2, e: 'RİSK KAYDI', b: 'Okul projelerinde sık görülen riskler', m: ['<strong>İnsan kaynağı</strong>: Koordinatörün tayini veya ayrılması.', '<strong>Zaman</strong>: Sınav dönemleriyle çakışma.', '<strong>Bütçe ve tedarik</strong>: Malzemenin geç gelmesi, fiyat artışı.', '<strong>Yasal/etik</strong>: Veli izninin alınamaması, kişisel veri ihlali, YZ kullanımından doğan riskler.', '<strong>Paydaş</strong>: Okul yönetimi veya ortak kurumun desteğinin azalması.'],
      k: ['İYİ ÖNLEM', '“Dikkat edeceğiz” önlem değildir. “Yardımcı koordinatör belirleyeceğiz ve tüm belgeleri ortak klasörde tutacağız” önlemdir.'] }
  ],
  g5s2: [
    { a: 0, e: 'İZLEME VE DEĞERLENDİRME', b: 'İzleme ile değerlendirme aynı şey değil', t: [['', 'İzleme', 'Değerlendirme'], ['Ne zaman?', 'Uygulama boyunca sürekli', 'Belirli zamanlarda (ara, final)'], ['Soru', 'Plana göre gidiyor muyuz?', 'Doğru şeyi doğru yaptık mı, ne değişti?'], ['Araç', 'İzleme tablosu, toplantı, kayıt', 'Göstergeler, ön-son test, anket, gözlem']] },
    { a: 0, e: 'SONUÇ ZİNCİRİ', b: 'Girdiden etkiye', g: ['assets/gorsel/sonuc-zinciri.svg', 'Sonuç zinciri (örnek: atık ayrıştırma projesi)'], t: [['Basamak', 'Anlamı', 'Örnek'], ['Girdi', 'Kaynaklar', 'Bütçe, öğretmen, malzeme'], ['Faaliyet', 'Yapılan iş', 'Atık ayrıştırma atölyeleri'], ['Çıktı', 'Doğrudan ürün/hizmet', '6 atölye yapıldı, 150 öğrenci katıldı'], ['Sonuç', 'Kısa/orta vadeli değişim', 'Doğru ayrıştırma oranı %40’tan %80’e çıktı'], ['Etki', 'Uzun vadeli, geniş değişim', 'Okulun karışık atığı azaldı']],
      k: ['DİKKAT', 'Etki iddiası kanıt ister. “Farkındalık arttı” yerine ön-son test, gözlem ve kayıtlarla gösterin.'] },
    { a: 1, e: 'İ-D PLANI', b: 'İzleme-değerlendirme planı', t: [['Gösterge', 'Başlangıç', 'Hedef', 'Veri toplama aracı', 'Sıklık', 'Sorumlu', 'Raporlama'], ['Afet bilgi testi ortalaması', '55', '75', 'Ön-son test', 'Proje başı ve sonu', 'İ-D sorumlusu', 'Final raporu'], ['Tatbikata katılım oranı', '%60', '%95', 'Katılım listesi', 'Her tatbikat', 'Koordinatör', 'Ara rapor']],
      k: ['ULUSLARARASI DEĞERLENDİRME ÖLÇÜTLERİ (OECD)', 'İlgililik · Tutarlılık · Etkililik · Etkinlik · Etki · Sürdürülebilirlik'] },
    { a: 2, e: 'KIRKPATRICK', b: 'Bir eğitimi dört düzeyde değerlendirmek', g: ['assets/gorsel/kirkpatrick.svg', 'Kirkpatrick’in dört düzeyi'], t: [['Düzey', 'Soru', 'Ölçme aracı'], ['1. Tepki', 'Katılımcılar memnun kaldı mı?', 'Memnuniyet anketi'], ['2. Öğrenme', 'Bilgi ve beceri kazandılar mı?', 'Ön-son test'], ['3. Davranış', 'Öğrendiklerini sınıfa/işe aktardılar mı?', 'Gözlem, uygulama örnekleri'], ['4. Sonuçlar', 'Kurum ve öğrenci düzeyinde ne değişti?', 'Kurum verileri, öğrenci ürünleri']] },
    { a: 3, e: 'SÜRDÜRÜLEBİLİRLİK', b: 'Proje bittiğinde ne kalacak?', m: ['<strong>Sürdürülebilirlik</strong>: Faydanın proje bittikten sonra da devam etmesi.', 'Kim sahiplenecek? Bütçe gerekecek mi? Okulun yıllık planına girecek mi?', '<strong>Yaygınlaştırma</strong>: Sonuçların başkalarıyla paylaşılması ve başkalarınca kullanılması (ör. diğer okullara kılavuz, ilçe sunumu, açık materyal).', 'Her yaygınlaştırma faaliyetine ölçülebilir bir gösterge yazın.'],
      k: ['FARK', 'Görünürlük projenin ve destekçinin tanınmasıdır; yaygınlaştırma ise sonuçların başkalarınca kullanılmasıdır.'] }
  ],
  g5s3: [
    { a: 0, e: 'OYUNLAŞTIRMA', b: 'Sizi ne motive etti?', m: ['<strong>Puan ve sıralama</strong>: Anlık ilerleme hissi.', '<strong>Takım</strong>: Birlikte başarma.', '<strong>Anlık geri bildirim</strong>: Doğru/yanlışı hemen görme.', '<strong>Süre ve meydan okuma</strong>: Heyecan.'],
      k: ['TANIM', 'Oyunlaştırma: Puan, rozet, seviye, meydan okuma gibi oyun ögelerini öğrenmenin içine katmak.'] },
    { a: 1, e: 'TEKNİKLER', b: 'Katılımcı merkezli dört teknik', t: [['Teknik', 'Nasıl işler?', 'Örnek'], ['Vaka çalışması', 'Gerçekçi bir durum analiz edilir; tek doğru çözüm yoktur', 'Başarısız okul projesi vakası'], ['Senaryo tabanlı öğrenme', 'Karar noktalarıyla ilerleyen kurgu; her kararın sonucu görülür', '“Bütçe kesildi, ne yaparsınız?”'], ['Simülasyon / rol oyunu', 'Gerçeğe benzer bir durum rol kartlarıyla canlandırılır', 'Hakem kurulu, proje toplantısı'], ['Oyunlaştırma', 'Puan, rozet, seviye, meydan okuma', 'Kahoot quiz, dijital kaçış odası']],
      k: ['DİKKAT', 'Rekabet bazı yetişkinleri kaygılandırabilir; takım modunu ve öğrenme odaklı geri bildirimi tercih edin.'] },
    { a: 1, e: 'KOLAYLAŞTIRICILIK', b: 'Eğitici bir kolaylaştırıcıdır', m: ['Amacı ve kuralları netleştirir.', 'Açık uçlu sorular sorar; cevabı hazır vermez.', 'Söz hakkını dengeler; sessiz katılımcıyı dahil eder.', 'Zamanı yönetir ve sonunda özetletir.', 'Cevabı hemen verilemeyen sorular “<strong>otopark</strong>” panosuna yazılır, derste sonra dönülür.'],
      k: ['MENTORLUK', 'Mentor deneyimini paylaşır ama çözümü hazır vermez; soru sorarak karşısındakinin kendi çözümünü bulmasını sağlar.'] },
    { a: 2, e: 'ARAÇLAR', b: 'Etkinliği hangi araçla hazırlarız?', t: [['Teknik', 'Araç'], ['Quiz', 'Kahoot, Wordwall, Wayground (Quizizz’in yeni adı)'], ['Dallanan senaryo', 'Google Formlar (bölümlere git), Genially'], ['Dijital kaçış odası', 'Genially, Google Formlar'], ['Vaka ve simülasyon', 'Kâğıt rol kartları, Fikir Panosu']],
      n: 'Ücretsiz planlarda katılımcı, soru türü veya etkinlik sayısı sınırları olabilir.' }
  ],
  g5s4: [
    { a: 0, e: 'SUNUM FORMATI', b: 'Herkesin 4 dakikası', t: [['Bölüm', 'Süre', 'İçerik'], ['Mini oturumdan kesit', '3 dk', 'Kursta öğrenilen bir konuyu diğer kursiyerlere canlı öğretmek'], ['Soru', '1 dk', 'Dinleyicilerden bir soru veya kısa geri bildirim']],
      k: ['RUBRİK (1–4)', 'Teklif: sorun-amaç tutarlılığı · MÇM mantığı · bütçe-faaliyet uyumu · risk ve İ-D · YZ kullanımının etik ve gerekçeli olması. Mini oturum: açık hedef · katılımcı merkezlilik · süre · materyal · kolaylaştırma.'] },
    { a: 1, e: 'PROJE TEKLİFİ', b: 'Teklif dosyasının bölümleri', t: [['Bölüm', 'Nereden gelir?'], ['Özet, gerekçe, sorun', 'Sorun ağacı ve ihtiyaç analizi'], ['Amaç ve hedefler', 'Amaç ağacı, MÇM'], ['Hedef gruplar ve paydaşlar', 'Paydaş analizi'], ['Faaliyetler ve takvim', 'MÇM faaliyetleri, Gantt'], ['Bütçe', 'Bütçe tablosu'], ['Proje yönetimi ve ekip', 'RACI'], ['Riskler', 'Risk kaydı'], ['İzleme-değerlendirme', 'İ-D planı'], ['Sürdürülebilirlik ve yaygınlaştırma', 'Sürdürülebilirlik planı']],
      k: ['YZ İLE', 'YZ taslak verir; [EKSİK] yazan her yeri kursiyer kendi bilgileriyle doldurur.'] },
    { a: 1, e: 'SUNUM', b: 'İyi bir sunumun kuralları', m: ['Her slaytta <strong>en fazla üç madde</strong>.', 'Görselleri ilk günkü kendi ürünlerinizden kullanın.', 'Gamma/Canva’nın YZ sunum özellikleri hızlıdır ama doğruluk ve kurumsal üslup insan kontrolü ister.', 'Mini oturum kursun bir konusunu öğretir (5S istem, Teachable Machine, sorun ağacı…); proje sunumunun tekrarı değildir.'] },
    { a: 2, e: 'MENTORLUK', b: 'GROW modeliyle mentorluk görüşmesi', g: ['assets/gorsel/grow.svg', 'GROW modeli'], t: [['Aşama', 'Örnek soru'], ['G – Goal (Hedef)', 'Bu sunumda neyi başarmak istiyordunuz?'], ['R – Reality (Gerçeklik)', 'Provada ne oldu? Neler iyi gitti?'], ['O – Options (Seçenekler)', 'Bunu iyileştirmek için hangi seçenekleriniz var?'], ['W – Will (İrade / Eylem)', 'İlk adımınız ne olacak, ne zaman?']],
      k: ['KURAL', 'Mentor çözümü söylemez; soru sorarak arkadaşının kendi çözümünü bulmasını sağlar.'] }
  ],
  g5s5: [
    { a: 0, e: 'KURALLAR', b: 'Sunum kuralları', m: ['Sıra kurayla belirlenir; 4 tur, her turda yaklaşık 5 kursiyer.', 'Süre: 2 dk teklif + 2 dk mini oturum kesiti; sorular tur sonunda. Zamanlayıcı herkes tarafından görülür.', 'Her sunumdan sonra QR koddaki değerlendirme formu doldurulur.', 'Fotoğraf veya video çekmeden önce izin alınır.'] },
    { a: 3, e: 'GERİ BİLDİRİM', b: 'SBI ile geri bildirim', g: ['assets/gorsel/sbi.svg', 'SBI geri bildirimi'], t: [['Öge', 'Anlamı', 'Örnek'], ['S – Durum', 'Ne zaman, nerede?', '“Mini oturumun başında…”'], ['B – Davranış', 'Gözlenen eylem', '“…herkese görev kartı dağıttığınızda…”'], ['I – Etki', 'Sonucu ne oldu?', '“…sessiz katılımcılar da hemen işe dahil oldu.”']],
      k: ['SIRA', 'Önce güçlü yönler, sonra bir gelişim önerisi.'] }
  ],
  g5s6: [
    { a: 2, e: 'EYLEM PLANI', b: 'İlimde önümüzdeki üç ay', t: [['Eğitim', 'Hedef kitle', 'Tarih', 'Süre', 'Kullanacağım araçlar', 'Gerekli altyapı ve hesaplar'], ['YZ ile ölçme soruları atölyesi', 'Ortaokul öğretmenleri', '…', '2 ders saati', 'ChatGPT/Gemini, Wordwall', 'Bilgisayar laboratuvarı, internet'], ['…', '…', '…', '…', '…', '…']],
      k: ['İPUCU', 'İlk eğitiminiz kısa ve uygulamalı olsun. Hazırlık için “Kurs Öncesi Hazırlık” listesini kullanın.'] }
  ],
  g5s7: [
    { a: 0, e: 'ÖLÇME VE DEĞERLENDİRME', b: 'Sınav bilgileri', m: ['<strong>50 soru</strong>, her biri <strong>5 seçenekli</strong>; tüm konuları kapsar.', 'Her soru <strong>2 puan</strong>; 100 tam puan üzerinden <strong>50 ve üzeri</strong> başarılıdır.', 'Başarılı olanlar <strong>Kurs Belgesi</strong> alır.', 'Sınav süresince telefonlar kapalıdır.'] },
    { a: 2, e: 'DEĞERLENDİRME ANKETİ', b: 'Kursu siz değerlendirin', m: ['Anket <strong>anonimdir</strong>; içtenlikle yazın.', 'Bu, Kirkpatrick’in 1. düzeyidir: tepki.', 'Bir sonraki kurs sizin cevaplarınızla geliştirilecek.'] }
  ]
});
