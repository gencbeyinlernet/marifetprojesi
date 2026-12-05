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
    { a: 0, ref: ['g1s2', 5] }, { a: 0, ref: ['g1s2', 6] }, { a: 0, ref: ['g1s2', 7] },
    { a: 1, ref: ['g1s2', 8] }, { a: 1, ref: ['g1s2', 9] }, { a: 1, ref: ['g1s2', 10] }, { a: 1, ref: ['g1s2', 11] }, { a: 1, ref: ['g1s2', 12] }, { a: 1, ref: ['g1s2', 13] },
    { a: 2, ref: ['g1s2', 2] },
    { a: 3, ref: ['g1s3', 0] }, { a: 3, ref: ['g1s3', 1] }, { a: 3, ref: ['g1s3', 3] },
    { a: 4, ref: ['g1s2', 4] }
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
  x_py1: [
    { a: 0, e: 'PROJE', b: 'Kamerayla çalışan iki uygulama', g: ['assets/gorsel/spyder-iki-uygulama.svg', 'Akıllı Yaya Geçidi ve Virtual Paint V2'], m: ['<strong>Akıllı Yaya Geçidi</strong>: Açık avuç görülünce 30 saniye yeşil ışık ve geri sayım.', '<strong>Virtual Paint V2</strong>: İşaret parmağıyla havada çizim; bekleyerek renk ve araç seçimi.', 'El, Google’ın <strong>hazır eğittiği</strong> MediaPipe modeliyle tanınır: Model eğitmiyoruz, kullanıyoruz.', 'Bu ders: kurulum, kamera, el tanıma. Sonraki ders: iki uygulama.'],
      k: ['SİMÜLASYON', 'Gerçek trafik sistemine bağlanmaz; el hareketiyle çalışan bir yaya butonu fikrini sınıfta denemek içindir.'] },
    { a: 1, e: 'KURULUM', b: 'Beş adımda kurulum', g: ['assets/gorsel/spyder-kurulum.svg', 'Kurulum sırası'], m: ['<strong>Spyder 6</strong>: Python kod editörü (editör + konsol).', '<strong>Python 3.12.10</strong>: Eğitimde kullanılan sürüm.', '<strong>.venv</strong>: Projeye ayrılmış Python; kütüphaneler buraya kurulur.', '<strong>opencv-python · mediapipe · numpy</strong>: kamera, model, sayı dizileri; <strong>pygame</strong> sanal piyanonun sesleri için.'] },
    { a: 4, e: 'HAZIR MODEL', b: 'Model eli nasıl tanır?', g: ['assets/gorsel/el-21-nokta.svg', '21 el noktası ve hareket olasılıkları'], m: ['<code>gesture_recognizer.task</code> (≈8 MB): Google’ın eğittiği el hareketi modeli; tek komutla indirilir.', 'Model elin <strong>21 noktasını</strong> bulur: 0 bilek, 4 başparmak ucu, 8 işaret parmağı ucu…', 'Hareketi bir etikete atar: <code>Open_Palm</code>, <code>Closed_Fist</code>, <code>Pointing_Up</code>, <code>Thumb_Up</code>, <code>Thumb_Down</code>, <code>Victory</code>, <code>ILoveYou</code>; tanımazsa <code>None</code>.', '“Bu hangi hareket?” sorusu bir <strong>sınıflandırma</strong> problemidir.'] }
  ],
  x_py2: [
    { a: 0, e: 'YAYA GEÇİDİ', b: 'Akıllı yaya geçidi nasıl karar verir?', g: ['assets/gorsel/yaya-gecidi.svg', 'Trafik lambası ve dört adım'], m: ['El yok ya da başka hareket: <strong>kırmızı</strong>, BEKLEYIN.', '<code>Open_Palm</code> görülünce <code>bitis = simdi + 30</code>.', '30 saniye <strong>yeşil</strong>, GECIS SERBEST ve geri sayım; süre bitince kırmızı.', 'Eli açık tutmak sayacı yenilemez: Yeni geçiş için el iner (<code>hazir</code>).'] },
    { a: 1, e: 'GÜVEN EŞİĞİ', b: 'Işık neden yanmadı?', g: ['assets/gorsel/guven-esigi.svg', 'Güven eşiği karşılaştırması'], m: ['Alt panel: <code>Hareket: Open_Palm</code> · <code>Guven: %55.4</code>', 'İlk sürümdeki koşul: güven <strong>0,75</strong>’ten büyük olmalı → 0,554 &lt; 0,75 → ışık yanmadı.', 'Çalışan sürümde eşik kaldırıldı; etiket yeterli.', 'Eşik yükselirse yanlış alarm azalır, ama doğru hareket de kaçabilir.'] },
    { a: 2, e: 'VIRTUAL PAINT V2', b: 'Bekle, seç, çiz', g: ['assets/gorsel/paint-v2.svg', 'Virtual Paint V2 penceresi'], m: ['Parmağı bir araç üzerinde <strong>0,8 sn</strong> tutun; yeşil çubuk dolunca seçilir (TEMIZLE: 1,5 sn).', '<strong>Yalnız işaret parmağı</strong> açık: çiz (silgi seçiliyse sil).', '<strong>İşaret + orta parmak</strong> açık: çizmeden gez.', 'Alt satır durumu söyler: <code>CIZILIYOR | MOR | FIRCA: 8</code>'] },
    { a: 2, e: 'ARAÇ ÇUBUĞU', b: '13 araç, 5 kısayol', t: [['Araç', 'Ne yapar?'], ['KIRMIZI … SIYAH', 'Altı renk; renk seçince silgi kapanır'], ['SILGI', 'Çizimi siler; arka plan görünür'], ['− / +', 'Fırça 2–50 piksel (4’er adım)'], ['GERI', 'Son işlemi geri alır (20 işlem)'], ['TEMIZLE', 'Hepsini siler (1,5 sn bekleme)'], ['KAYDET', 'Beyaz fonlu PNG → Cizimler klasörü'], ['TUVAL', 'Kamera ↔ beyaz tuval']],
      k: ['KISAYOL', 'Z geri al · S kaydet · C temizle · B tuval · Q / Esc çıkış'] },
    { a: 2, e: 'PARMAK AÇISI', b: 'Çiz mi, gez mi?', g: ['assets/gorsel/parmak-aci.svg', 'Parmak açısıyla karar'], m: ['Model yalnız 21 noktayı verir; çiz/gez kararını <strong>bizim kuralımız</strong> verir.', '<code>parmak_acik()</code>: İşaret (5–6–8) ve orta (9–10–12) parmağın açısı 155°’den büyükse parmak açık.', 'Yalnız işaret açık → <strong>çiz</strong>; işaret + orta açık → <strong>gez</strong>.', 'İlk sürümdeki “parmak sıkıştırma” (pinch) zor olduğu için kaldırıldı.'] },
    { a: 3, e: 'SIK HATALAR', b: 'Belirti → çözüm', t: [['Belirti', 'Çözüm'], ['No module named cv2', '(.venv) etkinken pip install; Spyder yolu .venv mi?'], ['Kernel başlamıyor', 'spyder-kernels 3.1.* → Restart kernel'], ['No module named spyder', 'start.py’yi değil, kendi .py dosyanızı çalıştırın'], ['Kamera False', 'İzin; diğer uygulamaları kapatın; MSMF / kamera 1'], ['El algılanmıyor', 'Önce el_test.py; ışık ve mesafe'], ['Hep BEKLEYIN', 'Alt panelde Open_Palm var mı? Eşiği kaldırın']],
      k: ['AYAR', 'SECIM_SURESI 0.8 → 1.0 yavaş, 0.5 hızlı · açı 155 → 145: parmak daha kolay açık sayılır, istemsiz çizim artar'] },
    { a: 3, e: 'ML NEREDE?', b: 'Bu projede makine öğrenmesi nerede?', t: [['ML kavramı', 'Bu projede'], ['Eğitim verisi', 'Google’ın topladığı el görüntüleri'], ['Model', '<code>gesture_recognizer.task</code>'], ['Problem türü', 'Sınıflandırma: Hangi hareket?'], ['Çıktı', 'Etiket + güven (Open_Palm · %55,4)'], ['Bizim kodumuz', 'Eşik, sayaç, parmak açısı kuralları']],
      k: ['SIRADA', 'Problem türleri ve Teachable Machine’de kendi örneklerimizle kendi sınıflandırma modelimizi eğitmek.'] }
  ],
  x_py3: [
    { a: 0, e: 'ÜÇ MODEL', b: 'Aynı kurulum, üç hazır model', g: ['assets/gorsel/spyder-uc-model.svg', 'Yüz, el ve vücut modelleri'], m: ['<strong>Yüz</strong> (<code>face_landmarker.task</code>): 478 nokta + 52 hareket skoru → yüz ifadesi analizi.', '<strong>El</strong> (<code>gesture_recognizer.task</code>): 21 nokta + hareket etiketi → sanal piyano.', '<strong>Vücut</strong> (<code>pose_landmarker_lite.task</code>): 33 nokta → sanal prova kabini.', 'Yeni paket yok: Yalnız iki model dosyası indirilir.'] },
    { a: 1, e: 'YÜZ ANALİZİ', b: 'Skor yüz hareketidir', g: ['assets/gorsel/yuz-analizi.svg', 'Yüz noktaları ve hareket skorları'], m: ['Model 52 skor verir: <code>mouthSmileLeft</code>, <code>jawOpen</code>, <code>browDownLeft</code>, <code>eyeBlinkLeft</code>…', 'Etiketi <strong>bizim eşiklerimiz</strong> verir: Gülümseme 0,40’ı geçerse GULUMSEME; 0,50’yi geçip çene de açıksa KAHKAHA BENZERI.', 'Yeni etiket için hareket 0,25 sn sürmeli; tek karelik titreme etiketi değiştirmez.', 'Panel altı çubuk gösterir; <kbd>M</kbd> noktalar, <kbd>Q</kbd> çıkış.'],
      k: ['DİKKAT', 'Gülümseme skoru mutluluğu, kaş çatma skoru kızgınlığı kanıtlamaz: Yüz hareketi duygu değildir.'] },
    { a: 1, e: 'ETİK', b: 'Sınıfta yüz analizi', t: [['Soru', 'Yanıt'], ['Ne ölçer?', 'Yüz kaslarının hareketini (0–1 skor)'], ['Ne ölçmez?', 'Duygu, dikkat, ilgi, başarı'], ['Öğrenciye uygulanır mı?', 'Değerlendirme ya da izleme için hayır; yalnız nasıl çalıştığını göstermek için'], ['Mevzuat', 'AB Yapay Zekâ Yasası, eğitim kurumlarında duygu çıkarımını (tıbbi ve güvenlik amaçları dışında) yasaklar'], ['Görüntü kaydı', 'Bu uygulama kaydetmez']] },
    { a: 2, e: 'SANAL PİYANO', b: 'Parmak ucu → tuş → nota', g: ['assets/gorsel/sanal-piyano.svg', 'Sanal piyano ve iki el'], m: ['İşaret parmağı ucu (nokta 8) hangi tuşun içindeyse o tuş seçilir; siyah tuşlar önce denetlenir.', '<strong>Sarı</strong>: bekliyor · <strong>yeşil</strong>: çaldı. <code>BEKLEME_SURESI = .10</code> sn.', 'Aynı notayı yeniden çalmak için parmak tuştan çıkar.', 'Sesler kayıt değil: LA = 440 Hz’den hesaplanan sinüs dalgaları.'],
      k: ['İKİ EL', 'Model iki eli ayrı izler: İki parmakla aynı anda iki nota çalınabilir.'] },
    { a: 3, e: 'PROVA KABİNİ', b: 'Noktalara göre yerleştir', g: ['assets/gorsel/prova-kabini.svg', 'Sanal prova kabini'], m: ['<strong>Gözlük</strong>: iki göz (33, 263) arası × 1,3 genişlik, aynı eğim.', '<strong>Şapka</strong>: alnın (10) üstüne, göz arası × 1,9.', '<strong>Tişört</strong>: omuzlar (11, 12) arası; kalçalar (23, 24) görünürse boy ona göre.', 'Görsel üç noktayla eğilir, şeffaf kısmıyla birleşir: 2B prototip, beden ölçüsü değil.'] },
    { a: 3, e: 'SANAL DOLAP', b: 'Panel ve klasörler', t: [['Ne?', 'Nasıl?'], ['Kategori', 'SAPKA · GOZLUK · TISORT (1 2 3)'], ['Tasarım', '&lt; &gt; (A D) · RASTGELE KOMBIN (R)'], ['Hizalama', 'BUYUT / KUCULT · YUKARI / ASAGI'], ['Kendi görselim', 'EKLE (I) → şeffaf PNG → <code>SanalDolap</code> klasörü'], ['Fotoğraf', 'FOTOGRAF CEK (P) → <code>Kombinler</code> klasörü']],
      k: ['GÖRSEL', 'Önden çekilmiş, şeffaf fonlu PNG en iyi sonucu verir; desenli fonlu görsel reddedilir.'] },
    { a: 4, e: 'ML NEREDE?', b: 'Üç uygulamada makine öğrenmesi', t: [['', 'Model ne verir?', 'Bizim kodumuz ne yapar?'], ['Yüz analizi', '478 nokta + 52 hareket skoru', 'Eşiklerle etiket, çubuklar'], ['Sanal piyano', '21 el noktası (iki el)', 'Tuş eşleme, bekleme süresi, ses'], ['Prova kabini', 'Yüz noktaları + 33 vücut noktası', 'Ölçek, açı, yerleştirme, kayıt']],
      k: ['KİŞİSEL VERİ', 'Yüz ve beden görüntüsü kişisel veridir. Başkasını kaydetmeden önce izin alın; öğrenciyle kullanımda okul kuralları ve veli izni gerekir.'] }
  ],
  x_ml1: [
    { a: 0, e: 'KAGGLE VE COLAB', b: 'Veri nereden gelir, nerede incelenir?', t: [['', 'Kaggle', 'Google Colab'], ['Nedir?', 'Açık veri setleri kütüphanesi ve veri bilimi topluluğu', 'Tarayıcıda çalışan Python defteri (.ipynb)'], ['Ne yaparız?', 'Konumuza uygun veri seti buluruz', 'Hücreleri çalıştırıp veriyi inceler, temizler, model kurarız'], ['Hesap', 'Göz atmak serbest; indirmek için giriş', 'Google hesabı'], ['Kurulum', 'Yok', 'Yok; pandas ve scikit-learn hazır']],
      k: ['KOD YAZMIYORUZ', 'Hazır defterdeki hücreleri sırayla çalıştırıp sonuçları yorumluyoruz: ▶ düğmesi veya Shift+Enter.'] },
    { a: 1, e: 'COLAB DEFTERİ', b: 'Altı hücre, altı soru', g: ['assets/gorsel/colab-hucreler.svg', 'ml-veri-inceleme.ipynb'], m: ['<strong>colab.research.google.com</strong> → <strong>Dosya → Not defteri yükle</strong> (File → Upload notebook) → <code>ml-veri-inceleme.ipynb</code>', 'İlk hücre <strong>Dosya seç</strong> düğmesi açar → CSV dosyasını seçin.', 'Uyarı çıkarsa <strong>Yine de çalıştır</strong> (Run anyway): Defter kurs için hazırlandı.', 'Her hücrenin altındaki sonucu okuyun ve soruyu yanıtlayın.'] },
    { a: 1, e: 'MİNİ ÖRNEK', b: 'Bu tabloda 3 sorun bulun', t: [['Kayıt', 'Çalışma saati', 'Uyku saati', 'Sonuç'], ['1', '2', '8', 'Başarılı'], ['2', '1', '', 'Destek Gerekli'], ['3', '3', '25', 'Başarılı'], ['4', '2', '7', 'başarılı'], ['5', '0,5', '6', 'Destek Gerekli']],
      k: ['İPUCU', 'Bir hücre boş, bir değer olamaz, bir yazım farklı. Hangi satırlarda?'] },
    { a: 1, e: 'VERİ ÖN İŞLEME', b: 'Veriyi temizlemek: sebze ayıklamak gibi', t: [['Sorun', 'Basit örnek', 'Ne yapılır?'], ['Eksik veri', 'Boş bırakılmış uyku saati', 'Satırı çıkar veya ortanca (medyan) ile doldur'], ['Hatalı değer', '25 saat uyku, 0 saat uyku', 'Düzelt veya çıkar'], ['Tutarsız yazım', '“evet”, “Evet”, “EVET”', 'Tek biçime getir'], ['Dengesiz sınıflar', '149 “Başarılı”, 91 “Destek Gerekli”', 'Fark et; gerekirse dengele']],
      k: ['VERİ TEMİZLEME GÜNLÜĞÜ', 'Her kararı tek cümleyle yazın: “Uyku saati 25 olan satırı çıkardım, çünkü bir gün 24 saattir.”'] },
    { a: 2, e: 'EĞİTİM VE TEST', b: 'Veriyi neden ikiye ayırırız?', g: ['assets/gorsel/egitim-test.svg', 'Eğitim ve test verisi'], m: ['Sınavda derste çözülen soruların <strong>aynısı</strong> sorulursa ezberleyen de tam puan alır.', 'Model için de öyle: Verinin <strong>%80’iyle çalışır</strong> (eğitim), <strong>%20’siyle sınava girer</strong> (test).', 'Test verisi, modelin <strong>hiç görmediği</strong> örneklerdir.', 'Colab defterinde: 237 satır → <strong>189 eğitim</strong>, <strong>48 test</strong>; karar ağacının test doğruluğu yaklaşık <strong>%88</strong>.'],
      k: ['ÇÖP GİRERSE ÇÖP ÇIKAR', 'Bozuk malzemeyle iyi yemek olmaz; kirli veriyle iyi model olmaz.'] },
    { a: 3, e: 'KAGGLE’DA SEÇİM', b: 'İyi bir veri setini nasıl seçeriz?', t: [['Bakılacak yer', 'Neden?'], ['License', 'Kullanım izni: CC0 serbest, CC BY atıf ister'], ['Usability', '10 üzerinden belgelenme puanı; 8 ve üstü tercih edin'], ['Data Card', 'Sütunlar ne anlama geliyor, veri nereden toplanmış?'], ['Dosya', 'Tek bir CSV ve birkaç MB: Colab’a kolay yüklenir'], ['Kişisel veri', 'Ad, yüz, adres içeren veri setlerini seçmeyin']],
      k: ['GÜNLÜK', 'Bölüm B hücrelerini kendi veri setinizle çalıştırın; bulduğunuz bir sorunu tek cümleyle Fikir Panosu’na yazın.'] }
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
