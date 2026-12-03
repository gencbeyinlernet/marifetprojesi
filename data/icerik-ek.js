/* Sunumdaki konu anlatımı slaytları – çizelgeye özel dersler.
   { a, ref: ['g1s2', 0] } = ana plandaki dersin o içerik slaytını bu dersin a. aşamasında kullan. */
window.KURS = window.KURS || {}; window.KURS.icerik = window.KURS.icerik || {};
Object.assign(window.KURS.icerik, {
  x_m1: [
    { a: 0, ref: ['g1s1', 4] },
    { a: 0, e: 'BELGEDEN OKULA', b: 'Belge öğretmenden ve okuldan ne bekliyor?', m: ['<strong>1. hedef (YZ kültürü)</strong>: Öğretmen, öğrenci ve velinin YZ’yi bilinçli, etik ve güvenli kullanması.', 'Öğretmenlere yönelik eylemlerin çoğu <strong>kısa vadelidir</strong> (0–1 yıl): YZ okuryazarlığı eğitimleri, etik kullanım.', 'Okullarda <strong>YZ etik ekipleri</strong> kurulur; öğrencilerle yapılacak YZ uygulamaları için <strong>YAZEK</strong> beyanı değerlendirilir.', 'Okul, belgeyi kendi koşullarına uyarlayan bir <strong>okul YZ eylem planı</strong> hazırlayabilir.'],
      k: ['ZİNCİR', 'Belge → okul eylem planı → sınıf uygulaması'] },
    { a: 1, e: 'OKUL YZ EYLEM PLANI', b: 'Eylem planı tablosu', t: [['Belgedeki hedef', 'Okulda eylem', 'Sorumlu', 'Zaman', 'Başarı göstergesi'], ['YZ kültürü', 'Öğretmenlere 2 saatlik YZ okuryazarlığı atölyesi', 'Okul YZ etik ekibi', 'Kasım–Aralık', 'Haziran’a kadar öğretmenlerin %70’i katılmış olacak'], ['YZ kültürü', 'Velilere güvenli YZ kullanımı bilgilendirmesi', 'Rehberlik servisi', 'Ocak', 'En az 1 toplantı, katılım listesi'], ['…', '…', '…', '…', '…']],
      k: ['İYİ GÖSTERGE', '“Öğretmenler bilinçlenecek” değil; “Haziran sonuna kadar öğretmenlerin %70’i en az bir YZ atölyesine katılmış olacak.”'] },
    { a: 1, e: 'YAZEK', b: 'Bir eylem için etik beyan gerekir mi?', t: [['Soru', 'Cevap “evet” ise'], ['Öğrenci YZ aracıyla doğrudan etkileşiyor mu?', 'Okul YZ etik ekibine danışın; YAZEK değerlendirmesi'], ['Öğrenci verisi veya ürünü YZ’ye veriliyor mu?', 'Kişisel veri ve rıza koşullarını inceleyin'], ['Ölçme-değerlendirmede YZ kullanılıyor mu?', 'Nihai karar öğretmende kalacak biçimde tasarlayın']],
      n: 'Bu bir hukuki hüküm değildir; güncel kuralları yazek.meb.gov.tr’den kontrol edin.' }
  ],
  y_m2a: [
    { a: 0, ref: ['g1s2', 0] }, { a: 0, ref: ['g1s2', 1] },
    { a: 1, ref: ['g1s2', 2] },
    { a: 2, ref: ['g1s3', 0] }, { a: 2, ref: ['g1s3', 1] }, { a: 2, ref: ['g1s3', 3] },
    { a: 3, ref: ['g1s2', 4] }
  ],
  y_m3a: [
    { a: 0, ref: ['g1s5', 0] }, { a: 0, ref: ['g1s5', 1] },
    { a: 1, ref: ['g1s5', 2] }, { a: 1, ref: ['g1s6', 0] }, { a: 1, ref: ['g1s6', 1] }, { a: 1, ref: ['g1s6', 2] },
    { a: 2, ref: ['g1s5', 3] }
  ],
  y_m3b: [
    { a: 0, ref: ['g2s2', 0] },
    { a: 1, ref: ['g1s7', 0] }, { a: 1, ref: ['g1s7', 4] }, { a: 1, ref: ['g1s8', 0] }, { a: 1, ref: ['g1s8', 1] }, { a: 1, ref: ['g2s1', 1] }, { a: 1, ref: ['g2s1', 3] },
    { a: 2, ref: ['g2s2', 1] },
    { a: 3, ref: ['g2s2', 2] }, { a: 3, ref: ['g2s1', 4] }
  ],
  x_ml1: [
    { a: 0, e: 'VERİ TÜRLERİ', b: 'Aynı mantık, farklı veri', t: [['Proje türü', 'Model neye bakar?', 'Örnek kullanım'], ['Görüntü', 'Piksellerdeki desenler', 'Atık türü, yaprak türü'], ['Ses', 'Sesin “resmi” (spektrogram)', 'Çalgı sesi, alkış, kelime'], ['Poz', 'Vücudun eklem noktaları', 'Duruş, hareket, beden eğitimi']] },
    { a: 1, e: 'SES PROJESİ', b: 'Teachable Machine ile ses modeli', m: ['Audio Project’te ilk sınıf hazır gelir: <strong>Background Noise</strong> (arka plan gürültüsü).', 'Önce arka plan sınıfına sessiz ortamda <strong>en az 20 örnek</strong> kaydedin.', 'Diğer sınıflara (ör. alkış, şıklatma) <strong>en az 8’er örnek</strong>.', 'Train Model → Preview’da deneyin.'],
      k: ['NEDEN ARKA PLAN?', 'Ortamda hiçbir sınıf yokken model yine de bir tahmin yapmak zorunda kalır; arka plan sınıfı ona “hiçbiri” deme şansı verir.'] },
    { a: 2, e: 'POZ PROJESİ', b: 'Teachable Machine ile poz modeli', m: ['Pose Project: Kamera vücudun eklem noktalarını çizer.', 'Sınıflar: “Dik oturuş” ve “Kambur oturuş”.', 'Farklı açılardan, farklı kişilerden örnek toplayın.', 'Model nerede yanıldı? Işık mı, açı mı, az örnek mi?'],
      k: ['SINIFTA SORU', '“Model neden yanıldı?” sorusu, öğrencilerle tartışılacak en değerli sorudur.'] },
    { a: 3, e: 'SINIFTA KULLANIM', b: 'Fikirler ve gizlilik önlemleri', t: [['Ders', 'Etkinlik'], ['Müzik', 'Çalgıları sesinden tanıyan model'], ['Beden eğitimi', 'Doğru–yanlış duruş (ör. plank)'], ['Yabancı dil', 'Telaffuz farkını gösterme'], ['Fen', 'Hayvan seslerini sınıflandırma']],
      k: ['KİŞİSEL VERİ', 'Öğrencinin sesi ve görüntüsü kişisel veridir: kayıt yapılmaz, tarayıcıda denenir, gönüllülük esastır, veli bilgilendirilir, YAZEK değerlendirilir.'] }
  ],
  x_ml2: [
    { a: 0, e: 'VERİ ANALİTİĞİ', b: 'Veri analitiği döngüsü', t: [['Adım', 'Bu derste'], ['Soru', 'Öğretmenler YZ’yi nasıl kullanıyor?'], ['Veri toplama', '5 soruluk anonim anket (Google Formlar)'], ['Temizlik / ön işleme', 'Tutarsız yazımlar, boş hücreler'], ['Analiz', 'Pivot tablo'], ['Görselleştirme', 'Grafik'], ['Karar', 'Bulgu cümlesi ve öneri']],
      k: ['ANONİMLİK', 'Ankette ad, okul, e-posta istenmez; e-posta toplama ve oturum açma zorunluluğu kapalıdır.'] },
    { a: 2, e: 'ÖN İŞLEME', b: 'E-Tablolar’da temizlik ve özet', m: ['<strong>Tutarsız yazım</strong>: “chatgpt”, “Chat GPT”, “ChatGPT” bilgisayar için üç ayrı araçtır → <strong>Düzenle → Bul ve değiştir</strong> ile tek biçim.', '<strong>Boş hücreler</strong>: Satırı mı çıkaracağız, “belirtilmemiş” mi yazacağız? Kararı ve gerekçesini yazın.', '<strong>Pivot tablo</strong>: Ekle → Pivot tablo → Satırlar: araç adı · Değerler: yanıt sayısı.', 'Pivot tablodan grafik: Ekle → Grafik.'],
      k: ['AKILDA TUT', 'Kararı belgelemek de ön işlemenin parçasıdır.'] },
    { a: 3, e: 'YORUM', b: 'Ne söyleyebiliriz, ne söyleyemeyiz?', m: ['Her grafik için bir <strong>bulgu cümlesi</strong> yazın.', '20 kişilik bir sınıftan “Türkiye’deki öğretmenler” diye <strong>genelleme yapılamaz</strong>: örneklem küçüktür.', 'Bu veriyle kurulabilecek bir ML problemi: kıdemden kullanım sıklığını tahmin etmek (sınıflandırma).', 'Peki hangi etik risk doğar? (Etiketleme, küçük gruplarda kimliğin anlaşılması)'] }
  ],
  x_ml3: [
    { a: 0, e: 'ÖRNEK ETKİNLİKLER', b: 'Branşta makine öğrenmesi', t: [['Branş', 'Etkinlik', 'Problem türü'], ['Fen bilimleri', 'Yaprak fotoğraflarıyla tür tanıyan model', 'Sınıflandırma'], ['Türkçe', 'Cümle kartlarını olumlu/olumsuz ayırıp “model gibi” kural çıkarmak (bilgisayarsız)', 'Sınıflandırma'], ['Matematik', 'Boy–ayak numarası verisinden tahmin', 'Regresyon'], ['Sosyal bilgiler', 'Şehirleri iklim verisine göre gruplama', 'Kümeleme']] },
    { a: 1, e: 'ML PROBLEM KANVASI', b: 'Etkinliği tasarlarken', t: [['Kutu', 'Soru'], ['Problem', 'Hangi soruya cevap arıyoruz? Hangi problem türü?'], ['Girdi', 'Model neye bakacak?'], ['Çıktı / etiket', 'Ne tahmin edilecek?'], ['Veri kaynağı', 'Veriyi öğrenciler nasıl toplayacak?'], ['Ön işleme', 'Veriyi nasıl temizleyecekler?'], ['Başarı ölçütü', 'Modelin iyi çalıştığını nasıl anlarız?'], ['Etik risk', 'Kişisel veri var mı?']] },
    { a: 2, e: 'KONTROL LİSTESİ', b: 'İyi bir ML etkinliğinin altı ölçütü', m: ['Problem türü doğru adlandırılmış mı?', 'Veriyi öğrenciler topluyor mu, veri çeşitli mi?', 'Ön işleme kararı var mı?', 'Eğitimde kullanılmayan örneklerle <strong>test</strong> var mı?', 'Kişisel veri (yüz, ses, ad) <strong>yok</strong> mu?', 'Öğrencinin öğrendiği kavram açık mı?'] }
  ],
  x_etik1: [
    { a: 0, e: 'ZOR DURUMLAR', b: 'Eğitim oturumlarında dört zor durum', t: [['Durum', 'Önerilen yaklaşım'], ['“YZ gereksiz, işimizi elimizden alacak” diyen katılımcı', 'Tartışmayın; endişeyi yansıtın, kısa bir deneyim yaşatın'], ['Hiç konuşmayan katılımcı', 'Çiftlerde veya yazılı katkı alın; kolay bir görevle başlatın'], ['Sözü bırakmayan katılımcı', 'Teşekkür edip söz hakkını açıkça başkasına verin'], ['İnternet kesintisi', 'B planı: çevrimdışı etkinlik veya hazır örnek çıktılar']] },
    { a: 1, ref: ['g3s8', 2] },
    { a: 2, e: 'MOTİVASYON', b: 'ARCS ile zor durumlara yanıt', t: [['Bileşen', 'Ne yaparız?'], ['Dikkat', 'Merak uyandıran bir soru veya canlı demo'], ['Uygunluk', 'Katılımcının kendi dersine/işine bağlamak'], ['Güven', 'Kısa, başarılabilir ilk görev'], ['Doyum', 'Ürettiğini hemen kullanabilmesi']] }
  ],
  x_etik2: [
    { a: 0, ref: ['g3s8', 3] },
    { a: 1, e: 'MİKRO ÖĞRETİM', b: 'Mikro öğretim rubriği (1–4)', t: [['Ölçüt', 'Neye bakarız?'], ['Öğrenme hedefi', 'Açık ve ölçülebilir mi?'], ['YZ’nin gerekçesi (SAMR)', 'YZ öğrenmeye bir değer katıyor mu?'], ['YZ kullanım kuralı (AIAS)', 'Öğrenci neyi yapıp yapamayacağını biliyor mu?'], ['Öğrenci etkinliği', 'Öğrenci aktif mi, etkileşim var mı?'], ['Değerlendirme ve etik', 'Kişisel veri, doğrulama, süreç kanıtı']],
      k: ['YZ KULLANIM KURALI ÖRNEĞİ', '“Bu görevde YZ’yi yalnızca fikir üretmek için kullanabilirsiniz; son metni kendiniz yazacaksınız.” (AIAS 2. düzey)'] },
    { a: 2, ref: ['g3s8', 4] }
  ],
  x_etik3: [
    { a: 0, e: 'VERİ GÜVENLİĞİ', b: 'Veri güvenliğinin üç ayağı', t: [['İlke', 'Anlamı'], ['Gizlilik', 'Bilgiyi yalnız yetkili kişi görür'], ['Bütünlük', 'Bilgi bozulmaz, izinsiz değiştirilmez'], ['Erişilebilirlik', 'Gerektiğinde bilgiye ulaşılabilir']],
      k: ['EN BÜYÜK İKİ RİSK', 'Oltalama (sahte) e-postalar ve YZ araçlarına farkında olmadan kişisel veri vermek.'] },
    { a: 1, e: 'ANONİMLEŞTİRME', b: 'Metni YZ’ye vermeden önce', m: ['Kişisel verileri bulun: ad-soyad, sınıf, okul numarası, telefon.', '<strong>Özel nitelikli</strong> verileri ayrıca işaretleyin: sağlık bilgisi (ör. astım).', 'Not bilgisi ve aile durumu gibi hassas ayrıntıları da çıkarın.', 'Çıkarın veya genelleştirin: “Bir velimiz, çocuğunun bir sağlık durumu nedeniyle beden eğitiminde zorlandığını belirtti.”'],
      k: ['TAKMA AD ≠ ANONİM', 'Başka bilgilerle birleştirildiğinde kişi yeniden tanınabiliyorsa veri hâlâ kişiseldir.'] },
    { a: 2, e: 'ARAÇ AYARLARI', b: 'YZ araçlarında güvenli ayarlar', t: [['Araç', 'Nereden?', 'Ne yaparız?'], ['ChatGPT', 'Ayarlar → Veri kontrolleri', 'Modeli iyileştirme ayarını kapatın; gerekirse geçici sohbet'], ['Gemini', 'Gemini Uygulamaları Etkinliği', 'Etkinlik kaydını yönetin'], ['Tüm araçlar', 'Paylaşılan bağlantılar', 'Gereksiz paylaşım bağlantılarını silin']],
      n: 'Ayar adları sürüme göre değişebilir; kendi hesabınızda kontrol edin.' },
    { a: 3, e: 'OKUL KONTROL LİSTESİ', b: 'Okulumuzda veri güvenliği (8 madde)', m: ['YZ araçlarına kişisel veri girmiyorum; gerekirse anonimleştiriyorum.', 'Araçların veri kullanım ayarlarını yaptım.', 'Güçlü parola ve <strong>iki adımlı doğrulama</strong> kullanıyorum.', 'Oltalama e-postalarını tanıyorum; bağlantıya tıklamadan önce gönderen adresi kontrol ediyorum.', 'Paylaşım bağlantılarını düzenli temizliyorum.', 'Ortak bilgisayarda oturumu kapatıyorum.', 'Dosya paylaşım izinlerini “yalnız gerekenler” olarak ayarlıyorum.', 'Bir ihlal fark edersem hemen okul yönetimine bildiriyorum.'] }
  ],
  y_m8a: [
    { a: 0, ref: ['g4s1', 0] }, { a: 0, ref: ['g4s1', 1] },
    { a: 1, ref: ['g4s1', 2] },
    { a: 2, ref: ['g4s2', 0] }, { a: 2, ref: ['g4s2', 1] },
    { a: 3, ref: ['g4s1', 4] }
  ],
  x_ekip1: [
    { a: 0, e: 'SÜRDÜRÜLEBİLİRLİK', b: 'Projeler neden biter?', m: ['<strong>Sahiplik yok</strong>: Proje kimsenin işi değildir.', '<strong>Bütçe yok</strong>: Destek bitince harcama yapılamaz.', '<strong>Kişiye bağlı</strong>: Koordinatör gidince her şey durur.', '<strong>Belgelenmemiş</strong>: Ne yapıldığı yazılı değildir.'],
      k: ['TANIM', 'Sürdürülebilirlik, bu nedenlerin her biri için önceden çözüm yazmaktır.'] },
    { a: 1, e: 'SÜRDÜRÜLEBİLİRLİK PLANI', b: 'Dört boyut', t: [['Boyut', 'Soru', 'Örnek'], ['Kurumsal', 'Okul nasıl sahiplenecek?', 'Öğretmenler kurulu kararı, yıllık plana girme'], ['Mali', 'Bütçe gerekirse nereden?', 'Okul aile birliği, yerel paydaşlar, bütçe gerektirmeyen yollar'], ['İnsan kaynağı', 'Bilgi kimde kalacak?', 'Eğitici eğitimi, görev devri'], ['Çıktı', 'Ürünler nasıl yaşayacak?', 'Açık materyal, kılavuz, web sayfası']],
      k: ['FON KURULUŞLARI', 'Sürdürülebilirlik TÜBİTAK, kalkınma ajansları ve Erasmus+ değerlendirmelerinde ayrı bir başlıktır.'] },
    { a: 2, e: 'YAYGINLAŞTIRMA', b: 'Yaygınlaştırma tablosu', t: [['Hedef kitle', 'Faaliyet', 'Araç / kanal', 'Zaman', 'Gösterge'], ['İlçedeki okullar', 'Uygulama kılavuzu paylaşımı', 'E-posta, ilçe toplantısı', 'Proje sonu', '10 okula gönderildi, 5’inde uygulandı'], ['Veliler', 'Proje tanıtımı', 'Okul web sitesi', 'Her dönem', '2 duyuru'], ['…', '…', '…', '…', '…']],
      k: ['FARK', 'Görünürlük projenin ve destekçinin tanınmasıdır; yaygınlaştırma sonuçların başkalarınca kullanılmasıdır.'] }
  ],
  x_ekip2: [
    { a: 0, e: 'PROJE TOPLANTISI', b: 'Etkili bir proje toplantısı', m: ['Önceden paylaşılan <strong>3 maddelik gündem</strong>; her maddeye süre.', 'Roller: koordinatör, bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi, gözlemci.', 'Kural: Her gündem maddesi <strong>bir karar ve bir sorumluyla</strong> biter.', 'Toplantı sonunda tutanak paylaşılır.'],
      k: ['AKILDA TUT', 'Kararsız biten toplantı, toplantı değildir.'] },
    { a: 2, e: 'TUTANAK', b: 'İyi bir toplantı tutanağı', t: [['Bölüm', 'İçerik'], ['Tarih ve katılımcılar', 'Roller (gerçek toplantıda adlar)'], ['Gündem', 'Görüşülen maddeler'], ['Kararlar', 'Her madde için alınan karar'], ['Sorumlu ve son tarih', 'Kim, ne zamana kadar?'], ['Riskler', 'Toplantıda ortaya çıkan yeni riskler']],
      k: ['YZ İLE', 'YZ notları tutanağa çevirebilir ama toplantıda alınmamış karar ekleyebilir: her kararı kontrol edin. Gerçek toplantılarda kişisel ve kurum içi bilgi girmeyin.'] },
    { a: 2, ref: ['g5s1', 3] }
  ],
  x_ekip3: [
    { a: 0, e: 'İZLEME TABLOSU', b: 'Gösterge – hedef – gerçekleşen – oran', t: [['Gösterge', 'Hedef', 'Gerçekleşen', 'Oran', 'Durum'], ['Atölyeye katılan öğrenci', '200', '130', '%65', 'Sarı'], ['Hazırlanan materyal', '12', '12', '%100', 'Yeşil'], ['Veli bilgilendirme toplantısı', '4', '2', '%50', 'Kırmızı']],
      k: ['TRAFİK IŞIĞI', 'Yeşil ≥ %90 · Sarı %60–89 · Kırmızı < %60'] },
    { a: 1, e: 'E-TABLOLAR', b: 'İzleme tablosu nasıl kurulur?', m: ['Sütunlar: Gösterge · Hedef · Gerçekleşen · Oran · Durum · Açıklama.', 'Oran hücresi: <strong>=C2/B2</strong>, yüzde biçimi; aşağı kopyalayın.', 'Hedef boşsa hata vermesin: <strong>=EĞERHATA(C2/B2;"")</strong> (Türkçe ayarda ayırıcı noktalı virgül).', '<strong>Biçim → Koşullu biçimlendirme</strong> ile renkleri verin.'] },
    { a: 2, e: 'ARA RAPOR', b: 'Bir sayfalık ara rapor', m: ['<strong>Genel durum</strong> (2 cümle).', '<strong>Hedefe ulaşan</strong> göstergeler.', '<strong>Sapma</strong> gösteren göstergeler ve olası nedenleri.', '<strong>Düzeltici önlemler</strong> (sorumlu ve tarihle).', '<strong>Sonraki dönem</strong> öncelikleri.'],
      k: ['DİKKAT', 'YZ’nin yazdığı rapordaki her sayıyı tabloyla karşılaştırın; tabloda olmayan sayı uydurulmuş olabilir.'] }
  ],
  y_egit: [
    { a: 0, ref: ['g5s3', 1] }, { a: 0, ref: ['g5s3', 2] },
    { a: 1, ref: ['g5s4', 0] }, { a: 1, ref: ['g5s4', 2] },
    { a: 2, ref: ['g5s4', 3] }
  ],
  y_sunum: [
    { a: 0, ref: ['g5s5', 1] },
    { a: 1, ref: ['g5s6', 0] },
    { a: 2, ref: ['g5s7', 0] }
  ],
  x_egit1: [
    { a: 0, e: 'KOLAYLAŞTIRICI', b: 'Anlatan eğitici, kolaylaştıran eğitici', t: [['Anlatan eğitici', 'Kolaylaştıran eğitici'], ['Çoğunlukla kendisi konuşur', 'Soru sorar, dinler'], ['Bilgiyi aktarır', 'Katılımcının bilgiyi kurmasına yardım eder'], ['Cevabı verir', 'Cevaba götürür'], ['Süreci kendisi yürütür', 'Süreci yönetir, katılımı dengeler, sonucu katılımcılara toparlatır']] },
    { a: 1, e: 'SORU SORMA', b: 'Kapalı sorudan açık uçlu soruya', t: [['Kapalı soru', 'Açık uçlu / derinleştirici soru'], ['Anladınız mı?', 'Bu tekniği kendi sınıfınızda nasıl uygularsınız?'], ['Sorusu olan var mı?', 'Hangi adımda zorlanabilirsiniz?'], ['Beğendiniz mi?', 'En çok hangi kısmı kullanacaksınız, neden?'], ['Bitirdiniz mi?', 'Ürününüzün en güçlü yanı ne?']],
      k: ['SORU BANKASI', 'Açılış · keşif · sessiz katılımcıyı dahil etme · tartışmayı toparlama · yansıtma soruları'] },
    { a: 2, ref: ['g5s4', 3] }
  ],
  x_egit2: [
    { a: 0, e: 'HAKEM GİBİ DÜŞÜNMEK', b: 'Hakem değerlendirme formu (örnek)', t: [['Ölçüt', 'Puan', 'Neye bakılır?'], ['İhtiyaç ve amaç uyumu', '25', 'Sorun kanıtlı mı, amaç soruna cevap veriyor mu?'], ['Yöntem ve faaliyetler', '25', 'Faaliyetler sonuçlara götürüyor mu?'], ['Ekip ve proje yönetimi', '15', 'Roller ve takvim gerçekçi mi?'], ['Yaygın etki ve sürdürülebilirlik', '20', 'Proje bitince ne kalacak?'], ['Bütçe uygunluğu', '15', 'Her kalem bir faaliyete bağlı ve gerekçeli mi?']],
      n: 'Puan ağırlıkları eğitim amaçlı örnektir; gerçek çağrılarda kurumun güncel değerlendirme ölçütleri esas alınır.' },
    { a: 1, e: 'HAKEM KURULU', b: 'Hakemler nasıl çalışır?', m: ['Her hakem önce <strong>tek başına ve konuşmadan</strong> puanlar (bu derste herkes bağımsız hakemdir).', 'Gerçek kurullarda sonra <strong>uzlaşılır</strong>; büyük farklar tartışılır.', 'Her ölçüt için bir <strong>güçlü yön</strong> ve bir <strong>somut öneri</strong> yazılır.', 'Karar: desteklenir / revizyonla desteklenir / desteklenmez.'],
      k: ['SOMUT ÖNERİ', '“Bütçe zayıf” değil; “Eğitim materyali kalemi birim fiyatla gerekçelendirilmeli.”'] }
  ]
});
