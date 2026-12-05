/* Sunumdaki konu anlatımı slaytları – 2. gün */
window.KURS = window.KURS || {}; window.KURS.icerik = window.KURS.icerik || {};
Object.assign(window.KURS.icerik, {
  g2s1: [
    { a: 0, e: 'NEDEN SES?', b: 'Sesli içerik kimin işine yarar?', g: ['assets/gorsel/ses-erisim.svg', 'Ses kimin işine yarar?'], m: ['<strong>Görme yetersizliği</strong> ya da <strong>okuma güçlüğü</strong> olan öğrenciler.', '<strong>Dil öğrenenler</strong>: doğru telaffuz ve dinleme.', '<strong>Tekrar</strong>: yolda, evde, kulaklıkla.'],
      k: ['AKILDA TUT', 'Ses bir süs değil, bir erişilebilirlik aracıdır.'] },
    { a: 1, e: 'METİNDEN SESE', b: 'Metni seslendirmeye hazırlamak', g: ['assets/gorsel/tts-hazirlik.svg', 'Metni sese hazırlamak'], m: ['Kısaltmaları açın: “MEB” değil, “Millî Eğitim Bakanlığı”.', 'Sayıları yazıyla yazın; uzun cümleleri bölün.', 'Araç: <strong>ElevenLabs</strong> ya da ücretsiz <strong>Clipchamp</strong> → MP3.'],
      k: ['KURAL', 'Kendi sesimizi de, öğrenci sesini de klonlamıyoruz.'] },
    { a: 2, e: 'NOTEBOOKLM', b: 'Kaynaklardan sesli özet', g: ['assets/gorsel/notebooklm-akis.svg', 'Kaynaklardan sesli özet'], m: ['2–3 <strong>güvenilir kaynak</strong> yükleyin.', 'Çıktı dilini <strong>Türkçe</strong> yapın.', '<strong>Sesli Özet → Özelleştir</strong>: kime, nasıl anlatsın yazın.'],
      k: ['KONTROL', 'Dinlerken sorun: Kaynakta olmayan bir şey söylüyor mu?'] },
    { a: 3, e: 'MÜZİK', b: 'Eğitim şarkısı nasıl yapılır?', g: ['assets/gorsel/sarki-akisi.svg', 'Eğitim şarkısı: beş adım'], m: ['Sohbet aracıyla şarkı sözü yazdırın.', 'Her dizeyi kontrol edin: Kafiye uğruna bilgi hatası olabilir.', '<strong>Suno</strong>’da sözleri yapıştırın, stili yazın, iki sürüm üretin.'],
      k: ['YASAK', 'Ünlü bir şarkıcının adı ya da telifli şarkı sözü istemde kullanılmaz.'] },
    { a: 4, e: 'LİSANS', b: 'Ürettiklerimizi nerede kullanabiliriz?', g: ['assets/gorsel/lisans-trafik.svg', 'Kullanmadan önce ışığa bakın'], t: [['Durum', 'Ne yapmalı?'], ['Ücretsiz plan', 'Çoğunlukla yalnız ticari olmayan kullanım'], ['Okul sosyal medyası', 'Önce aracın kullanım koşullarını okuyun'], ['Öğrenci sesi ve görüntüsü', 'Asla kullanılmaz']] }
  ],
  g2s2: [
    { a: 0, e: 'İŞ AKIŞI', b: 'İnsan döngüde', g: ['assets/gorsel/insan-dongude.svg', 'YZ üretir, öğretmen doğrular ve karar verir'], m: ['<strong>Planla</strong> → <strong>Üret</strong> → <strong>Doğrula</strong> → <strong>Düzenle</strong> → <strong>Paylaş</strong>', 'YZ taslağı üretir; doğrulayan ve düzenleyen biziz.', 'Paylaşırken hangi aracı kullandığımızı yazarız.'],
      k: ['TEK CÜMLE', 'Üreten araç, seçen öğretmendir.'] },
    { a: 1, e: 'PORTFOLYO', b: '“Üretim süreci” kartı', t: [['Ürün', 'Araç', 'Ben ne değiştirdim?', 'Nasıl doğruladım?'], ['Afiş', 'Gemini + Canva', 'Slogan ve renk', 'Bilgiyi MEB sayfasından'], ['…', '…', '…', '…']],
      k: ['YZ KULLANIM BEYANI', 'Panonun en üstüne: “Bu ürünler … araçlarıyla üretildi; tarafımdan doğrulanıp düzenlendi.”'] },
    { a: 2, e: 'AKRAN DENETİMİ', b: 'Dört denetim sorusu', g: ['assets/gorsel/akran-kontrol.svg', 'Akran denetimi: dört soru'], m: ['Uydurma bilgi var mı?', 'Sınıf seviyesine uygun mu?', 'Telifli içerik var mı?', 'Kişisel veri sızmış mı?'],
      k: ['İYİ GERİ BİLDİRİM', '“Güzel olmuş” değil; “İnfografikteki sayının kaynağı yok.”'] }
  ],
  g2s3: [
    { a: 0, e: 'YAPAY ZEKÂ', b: 'Yapay zekâ ne yapar?', g: ['assets/gorsel/yz-zaman-cizelgesi.svg', 'Makineler düşünebilir mi?'], t: [['İş', 'Bugün YZ ne yapıyor?'], ['Görme', 'Gülümsediğinizde fotoğrafı kendisi çeker'], ['Anlama', 'Kameraya tutulan tabelayı çevirir'], ['Karar verme', 'Satrançta en iyi hamleyi seçer']],
      k: ['TARTIŞMA', 'YZ örüntüyü çok hızlı bulur; ama ne yaptığını insan gibi anlamaz.'] },
    { a: 1, e: 'MAKİNE ÖĞRENMESİ', b: 'Kural mı yazarız, örnek mi gösteririz?', g: ['assets/gorsel/ml-kural-ornek.svg', 'Kuralı kim yazıyor?'], t: [['Klasik program', 'Makine öğrenmesi'], ['İnsan kuralı yazar: “Parlaksa metaldir.”', 'Modele etiketli atık fotoğrafları gösterilir.'], ['Parlak plastik gelince kural bozulur.', 'Kuralı model örneklerden çıkarır.']],
      k: ['TEK CÜMLE', 'Kural yazmıyoruz, örnek gösteriyoruz.'] },
    { a: 2, e: 'HAYATIMIZDA ML', b: 'Her gün kullandığımız makine öğrenmesi', g: ['assets/gorsel/hayatimizda-ml.svg', 'Her gün kullandığımız ML'], t: [['Uygulama', 'Ne yapar?'], ['Yüz tanıma kilidi', 'Yüzünüzü tanır, telefonu açar'], ['Spam filtresi', 'İstenmeyen e-postayı ayırır'], ['Çeviri', 'Cümleyi başka dile çevirir'], ['Öneriler', 'Beğenebileceğiniz videoyu önerir']],
      k: ['ORTAK NOKTA', 'Hepsi kuralla değil, örneklerden öğrenerek çalışır.'] },
    { a: 2, e: 'HATIRLATMA', b: 'İç içe üç halka', g: ['assets/gorsel/yz-halkalar.svg', 'Her halka bir öncekinin içindedir'], m: ['<strong>Yapay zekâ</strong>: En geniş halka.', '<strong>Makine öğrenmesi</strong>: Örneklerden öğrenen YZ.', '<strong>Derin öğrenme</strong>: Çok katmanlı sinir ağlarıyla öğrenen ML.'],
      k: ['AKILDA TUT', 'Her makine öğrenmesi yapay zekâdır; her yapay zekâ makine öğrenmesi değildir.'] },
    { a: 3, e: 'PROBLEM TÜRLERİ', b: 'Dört soru, dört problem türü', g: ['assets/gorsel/ml-dort-tur.svg', 'Dört problem türü'], t: [['Soru', 'Tür', 'Basit örnek'], ['Hangisi?', 'Sınıflandırma', 'Bu e-posta spam mı?'], ['Kaç?', 'Regresyon', 'Bu ev kaç lira eder?'], ['Kimler benzer?', 'Kümeleme', 'Alışverişi benzer müşteriler'], ['Nasıl sadeleşir?', 'Boyut azaltma', 'Çiçeğin 4 ölçüsünü tek grafikte görmek']],
      k: ['ETİKET', 'İlk ikisinde doğru cevaplar (etiketler) bellidir; son ikisinde etiket yoktur.'] },
    { a: 3, e: 'SINIFLANDIRMA · CLASSIFICATION', b: 'Kategorik tahmin: “Hangisi?”', g: ['assets/gorsel/tur-siniflandirma.svg', 'Sınıflandırma: Hangisi?'], m: ['<strong>Ne yapar?</strong> Cevabı bir sınıftır: evet/hayır, spam/normal, kâğıt/plastik.', '<strong>Nerede?</strong> Spam filtresi · görüntü tanıma (fotoğrafta kedi mi var?) · müşteri kaybı (abone aboneliği bırakır mı?)', '<strong>Algoritmalar:</strong> Karar Ağacı, Rastgele Orman, Gradyan Güçlendirme, KNN (en yakın komşular), SVM, Lojistik Regresyon.'],
      k: ['ATÖLYEDE', 'Teachable Machine’de atığı, Orange’da çiçeği sınıflandıracağız.'] },
    { a: 3, e: 'REGRESYON · REGRESSION', b: 'Sayısal tahmin: “Kaç?”', g: ['assets/gorsel/tur-regresyon.svg', 'Regresyon: Kaç?'], m: ['<strong>Ne yapar?</strong> Cevabı bir sayıdır: fiyat, sıcaklık, adet.', '<strong>Nerede?</strong> Ev fiyatı · hisse senedi fiyatı · talep tahmini (kantin yarın kaç tost satar?)', '<strong>Algoritmalar:</strong> Doğrusal Regresyon, Ridge/Lasso (Sırt/Kement), SVR, Rastgele Orman Regresyonu.'],
      k: ['DOĞRUSAL REGRESYON', 'Noktalara en uygun çizgiyi çeker; yeni değeri bu çizgiden okur.'] },
    { a: 3, e: 'KÜMELEME · CLUSTERING', b: 'Etiketsiz gruplama: “Kimler benzer?”', g: ['assets/gorsel/tur-kumeleme.svg', 'Kümeleme: Kimler benzer?'], m: ['<strong>Ne yapar?</strong> Etiket yoktur; model benzer olanları kendisi gruplar.', '<strong>Nerede?</strong> Müşteri grupları (segmentasyon) · pazar analizi · anomali tespiti (gruba uymayan şüpheli kart harcaması)', '<strong>Algoritmalar:</strong> K-Ortalamalar (K-Means), Hiyerarşik Kümeleme, DBSCAN, Spektral Kümeleme.'],
      k: ['FARKI', 'Sınıflandırmada grupların adı baştan bellidir; kümelemede grupları model bulur, adını insan koyar.'] },
    { a: 3, e: 'BOYUT AZALTMA · DIMENSIONALITY REDUCTION', b: 'Veriyi sadeleştirme ve görselleştirme', g: ['assets/gorsel/tur-boyut-azaltma.svg', 'Boyut azaltma: Nasıl sadeleşir?'], m: ['<strong>Ne yapar?</strong> Çok sütunlu veriyi az sütuna indirir; önemli bilgiyi korur.', '<strong>Nerede?</strong> Veri görselleştirme (iris’in 4 ölçüsü tek grafikte) · özellik çıkarımı · gürültü azaltma (fotoğraftaki karıncalanma)', '<strong>Algoritmalar:</strong> Temel Bileşen Analizi (PCA), <span style="white-space:nowrap">t-SNE</span>, Isomap.'],
      k: ['GÜNLÜK ÖRNEK', 'Karnedeki notlar tek ortalamaya iner: Ayrıntı azalır, genel tablo görünür.'] },
    { a: 3, e: 'VERİ', b: 'Veri olmadan model olmaz', g: ['assets/gorsel/veri-temizleme.svg', 'Kirli veri, temiz veri'], m: ['<strong>Eksik veri</strong>: Boş kalan hücreler.', '<strong>Hatalı veri</strong>: “Günde 30 saat uyku” gibi olamayacak değerler.', '<strong>Ön işleme</strong>: Modeli eğitmeden önce veriyi temizlemek.'],
      k: ['KURAL', 'Çöp veri, çöp model.'] },
    { a: 4, e: 'HTML', b: 'Tek dosyalık ders sayfası: index.html', g: ['assets/gorsel/html-uc-katman.svg', 'Tek dosya, tek sayfa'], m: ['<strong>HTML</strong> web sayfalarının dilidir; tarayıcı bu dosyayı açar.', 'Kod yazmıyoruz: İstediğimizi <strong>Antigravity</strong>’ye anlatıyoruz, dosyayı o yazıyor.', 'Biz içeriği kontrol ediyoruz.'],
      k: ['NEDEN HTML?', 'Kurulum gerekmez; telefonda ve akıllı tahtada açılır.'] },
    { a: 4, e: 'ANTIGRAVITY', b: 'Ajan yazar, siz onaylarsınız', g: ['assets/gorsel/html-yayin-akisi.svg', 'İstemden yayına'], m: ['Masaüstünde boş <code>ml-sayfam</code> klasörü → Antigravity → <strong>Open Folder</strong>.', '“<strong>ML ders sayfası</strong>” istemini yapıştırın.', 'Ajan önce <strong>plan</strong> gösterir: Okuyun, onaylayın.', '<code>index.html</code>’yi tarayıcıda açıp kontrol edin.'],
      k: ['İNSAN DÖNGÜDE', 'Onay ayarı “Request review”: Ajan her adımda size sorar.'] },
    { a: 5, e: 'GITHUB', b: 'Hesap ve depo', g: ['assets/gorsel/github-depo.svg', 'GitHub: hesap ve depo'], m: ['<strong>github.com/signup</strong> → e-posta, parola, kullanıcı adı.', 'Sağ üstte <strong>+ → New repository</strong> → ad: <code>ml-sayfam</code>', '<strong>Public</strong> seçin → <strong>Create repository</strong>.'],
      k: ['PUBLIC = HERKESE AÇIK', 'Depoya öğrenci adı, fotoğraf, not koymayın.'] },
    { a: 5, e: 'GITHUB PAGES', b: 'Sayfanızı yayına alın', g: ['assets/gorsel/github-pages.svg', 'GitHub Pages ile yayın'], m: ['<strong>Add file → Upload files</strong> → <code>index.html</code> → <strong>Commit</strong>.', '<strong>Settings → Pages</strong> → <strong>main</strong> → <strong>Save</strong>.', '1–2 dakika sonra adresiniz görünür; telefonda açın.'],
      k: ['ADRESİNİZ', '<code>kullaniciadi.github.io/ml-sayfam</code>'] }
  ],
  g2s4: [
    { a: 0, e: 'TEACHABLE MACHINE', b: 'Dört adımda model', g: ['assets/gorsel/tm-uc-adim.svg', 'Kod yazmadan model: dört adım'], m: ['<strong>1. Sınıf aç</strong>: Her sınıf bir kutu (Kâğıt, Plastik…).', '<strong>2. Örnek topla</strong>: Kamerayla her kutuya fotoğraf.', '<strong>3. Eğit</strong>: Train Model.', '<strong>4. Dene</strong>: Yeni bir nesne gösterin, tahmini görün.'],
      k: ['ADRES', 'teachablemachine.withgoogle.com · kod yok, kurulum yok.'] },
    { a: 1, e: 'İYİ VERİ', b: 'Zayıf set, iyi set', g: ['assets/gorsel/iyi-veri.svg', 'Dört kutu, çeşitli fotoğraflar'], t: [['Zayıf set', 'İyi set'], ['Hepsi aynı masada çekilmiş', 'Bir kısmı elde, bir kısmı masada'], ['Hep aynı açı ve ışık', 'Farklı açı, uzaklık ve ışık'], ['Bir kutuda 100, ötekinde 5 fotoğraf', 'Her kutuda benzer sayıda fotoğraf']],
      k: ['KURAL', 'Kameraya yüz girmesin; nesneyi elde ya da masada gösterin.'] },
    { a: 2, e: 'MODELİ KIR', b: 'Modelinizi kandırmayı deneyin', g: ['assets/gorsel/tm-deneyler.svg', 'Modeli kır: üç deney'], t: [['Deney', 'Ne yapıyoruz?', 'Ne görüyoruz?'], ['Az örnek', 'Plastikte 20 fotoğraf bırak', 'Model plastiği zor tanır'], ['Zemin', 'Başka renkte zeminde göster', 'Tahmin değişirse model zemine bakıyor'], ['Işık', 'Nesneyi karanlıkta göster', 'Görmediği koşulda yanılır']],
      k: ['AMAÇ', 'Modelin nerede yanıldığını bulmak, iyileştirmenin ilk adımıdır.'] },
    { a: 3, e: 'HATA ANALİZİ', b: 'Model neden yanıldı?', g: ['assets/gorsel/veri-onyargisi.svg', 'Az örnek = önyargı'], m: ['<strong>Eksik örnek</strong>: Karanlıkta fotoğraf yoksa karanlıkta yanılır.', '<strong>Yanlış ipucu</strong>: Hep aynı masada çekildiyse nesneye değil masaya bakar.', '<strong>Dengesiz veri</strong>: 100 kâğıt, 3 plastik görürse kararsız kaldığında “kâğıt” der.'],
      k: ['AYNA', 'Model veriyi yansıtır, gerçeği değil.'] }
  ],
  g2s5: [
    { a: 0, e: 'TEST', b: 'Modele sınav yapalım', g: ['assets/gorsel/model-sinavi.svg', 'Modele sınav'], m: ['Modelin <strong>hiç görmediği</strong> 20 nesne gösterin.', 'Her denemede yazın: <strong>Gerçekte ne?</strong> · <strong>Model ne dedi?</strong>', '<strong>Doğruluk</strong> = doğru ÷ 20. Örnek: 17 doğru → %85.'],
      k: ['SORU', 'Doğruluk neyi gizler? Kaç doğru değil; hangileri yanlış?'] },
    { a: 0, e: 'HANGİLERİ YANLIŞ?', b: 'Yanlışları sayalım', t: [['Gerçekte', 'Model dedi', 'Kaç kez?'], ['Plastik', 'Kâğıt', '2'], ['Kâğıt', 'Plastik', '1']],
      k: ['SONUÇ', 'Model en çok plastiği kâğıtla karıştırdı. İyileştirmeye buradan başlarız.'] },
    { a: 1, e: 'İYİLEŞTİRME', b: 'Eksiği tamamla, tekrar sına', g: ['assets/gorsel/iyilestirme-dongusu.svg', 'Eksiği tamamla, tekrar sına'], m: ['Karışan sınıflara <strong>yeni ve çeşitli</strong> fotoğraf ekleyin.', 'Kutulardaki fotoğraf sayılarını birbirine yaklaştırın.', 'Yeniden eğitin; <strong>aynı 20 soruyu</strong> tekrar sorun.'],
      k: ['BENZETME', 'Öğrencinin eksik konusunu tekrar çalışması gibi.'] },
    { a: 2, e: 'DIŞA AKTARIM', b: 'Modeli dışarı taşımanın iki yolu', t: [['Yol', 'Ne olur?', 'Ne zaman?'], ['Upload (bağlantı al)', 'Model bir bağlantıyla açılır', 'En kolayı; Model Test Sayfası’nda deneyin'], ['Download (indir)', 'Üç dosya bilgisayarınıza iner', 'Kendi sayfanıza eklemek için']],
      k: ['BU DERSTE', 'Modeli indirip ilk derste yayımladığınız sayfaya ekliyoruz.'] },
    { a: 2, e: 'MODELİ SAYFAYA EKLE', b: 'Modeliniz kendi sayfanızda', g: ['assets/gorsel/tm-sayfaya.svg', 'İndir → klasöre koy → ajanla ekle → yayımla'], m: ['Zip’i açın; üç dosyayı <code>ml-sayfam/model</code> klasörüne koyun.', 'Antigravity → “<strong>Modelimi sayfaya ekle</strong>” → planı onaylayın.', 'GitHub’a yükleyin; telefonda açıp kamerayla deneyin.'],
      k: ['NEDEN YAYINDAN SONRA?', 'Kamera yalnız https:// adresli sayfalarda açılır.'] },
    { a: 3, e: 'DOĞRU KULLANIM', b: 'Hangi model sınıfa girer?', g: ['assets/gorsel/dogru-yanlis-kullanim.svg', 'Doğru ve yanlış kullanım'], t: [['Doğru kullanım', 'Yanlış kullanım'], ['Yaprak türlerini tanıyan model', 'Öğrencinin başarısını tahmin eden model'], ['Atıkları ayıran model', 'Öğrencinin davranışını tahmin eden model'], ['Nesne fotoğraflarıyla eğitilen model', 'Öğrenci fotoğraflarıyla eğitilen model']],
      k: ['SINIR', 'Öğrenci verisiyle model eğitilmez; tereddütte kuruma danışın.'] },
    { a: 3, e: 'SINIFTA', b: 'Teachable Machine öğrencilerle', m: ['Modeli <strong>öğrenci kendisi kursun</strong>: nesne seçsin, örnek toplasın.', '<strong>Yanılan modeli tartışın</strong>: “Neden yanıldı?”', 'Öğrenci yüzü ve fotoğrafıyla model eğitmeyin; nesne kullanın.'],
      k: ['SON SÖZ', 'Modeli veri yapar, veriyi öğretmen seçer.'] }
  ],
  g2s6: [
    { a: 0, e: 'ORANGE', b: 'Kutucuklar ve borular', g: ['assets/gorsel/orange-akis.svg', 'Kutucuklar ve borular'], m: ['Kod yazmadan <strong>kutucukları</strong> (widget) borularla bağlarız.', 'Veri, borudan akan su gibi <strong>soldan sağa</strong> akar.', 'Hazır veri: <strong>iris</strong> çiçekleri; 150 çiçek, 3 tür, 4 ölçü.'],
      k: ['SÖZLÜK', 'File: Dosya · Data Table: Tablo · Distributions: Dağılım · Scatter Plot: Saçılım grafiği'] },
    { a: 1, e: 'VERİYE BAK', b: 'Önce tabloya bakalım', g: ['assets/gorsel/iris-olculer.svg', 'Çanak yaprak ve taç yaprak'], t: [['Sütun', 'Anlamı'], ['sepal length / width', 'Çanak yaprağın boyu / eni (cm)'], ['petal length / width', 'Taç yaprağın boyu / eni (cm)'], ['iris', 'Tür: setosa, versicolor, virginica']],
      k: ['KONTROL', 'Feature Statistics: Boş ya da hatalı değer var mı? Bu veri temiz.'] },
    { a: 2, e: 'İKİ GRAFİK', b: 'Hangi grafik hangi soruyu cevaplar?', g: ['assets/gorsel/iris-grafik.svg', 'Taç yaprak boyu ve eni'], t: [['Grafik', 'Sorduğu soru'], ['Distributions (dağılım)', 'Değerler nerede toplanmış?'], ['Scatter Plot (saçılım)', 'İki ölçü birlikte artıyor mu?']],
      k: ['BULGU', 'Setosa’nın taç yaprakları çok küçük; öteki iki tür birbirine yakın.'] },
    { a: 3, e: 'YORUM', b: 'Birlikte artmak, neden olmak değildir', g: ['assets/gorsel/korelasyon-nedensellik.svg', 'Korelasyon ve nedensellik'], m: ['Yazın dondurma satışı da artar, güneş gözlüğü satışı da.', 'Dondurma gözlük sattırmaz; ortak nedeni <strong>sıcak hava</strong>dır.', 'Grafikte birlikte artmak bir <strong>ilişkidir</strong>, neden-sonuç değildir.'],
      k: ['BULGU CÜMLESİ', '“Grafikte … görülüyor; bu bir ilişkidir, neden olduğunu göstermez.”'] }
  ],
  g2s7: [
    { a: 0, e: 'KARAR AĞACI', b: '“Aklımdaki hayvanı bul” oyunu', g: ['assets/gorsel/karar-agaci.svg', 'Kök, dallar ve yapraklar'], m: ['Önce <strong>en çok eleyen</strong> soruyu sorarız: “Uçar mı?”', 'En üstteki soru <strong>kök</strong>, cevaplar <strong>dallar</strong>, en uçtaki kararlar <strong>yapraklar</strong>.', 'Her ipucu işe yaramaz; bazı sütunlar ağaçta hiç yer almaz.'],
      k: ['PİKNİK AĞACI', 'Kök: Hava. Bulutlu → git. Güneşli → nem. Yağmurlu → rüzgâr. Sıcaklık ağaçta yok.'] },
    { a: 2, e: 'İRİS AĞACI', b: 'Orange çiçekleri nasıl ayırdı?', g: ['assets/gorsel/iris-agaci.svg', 'İris karar ağacı'], m: ['File (iris) → <strong>Tree</strong> → <strong>Tree Viewer</strong>.', 'Kök soru: Taç yaprak boyu 1,9 cm’den kısa mı? Evet → setosa.', 'Sonra: Taç yaprak eni 1,7 cm’den dar mı? → versicolor ya da virginica.'],
      k: ['SORU', 'Çanak yaprak ölçüleri neden ağacın üst sıralarında yok?'] },
    { a: 3, e: 'TAHMİN', b: 'Kaç doğru değil; hangileri yanlış?', g: ['assets/gorsel/orange-agac-akisi.svg', 'Orange’da karar ağacı akışı'], m: ['Tree → <strong>Predictions</strong>; File → Predictions.', 'Gerçek tür ile tahmin yan yana: 150 çiçekten 147’si doğru.', 'Yanlışların hepsi versicolor ile virginica arasında; setosa hiç karışmadı.'],
      k: ['NEDEN?', 'Birbirine benzeyen türler karışır; onlar için daha çok ve çeşitli örnek gerekir.'] },
    { a: 4, e: 'ETİK', b: 'Model öğrencileri etiketlerse?', g: ['assets/gorsel/etiket-etkisi.svg', 'Model öğrenciyi etiketlerse'], m: ['Etiketlenen öğrenci kendini o etikete göre görebilir.', 'Yanlış tahminin bedelini gerçek bir öğrenci öder.', '<strong>Karar her zaman öğretmendedir</strong>; model yalnız yardımcıdır.'],
      k: ['SINIR', 'Çiçek türünü ayırmak doğru kullanım; öğrenci başarısını tahmin etmek değil.'] }
  ],
  g2s8: [
    { a: 0, e: 'YAPAY NÖRON', b: 'Bir nöron nasıl karar verir?', g: ['assets/gorsel/noron.svg', 'Girdiler × ağırlıklar → toplam → eşik'], t: [['Girdi (evet = 1, hayır = 0)', 'Ağırlık'], ['Güneşli mi?', '+2'], ['Rüzgârlı mı?', '−3'], ['Hafta sonu mu?', '+2'], ['Toplam 2 ya da daha büyükse', '“Git”']],
      k: ['ÖĞRENME', 'Ağırlıkları azar azar değiştirmek = öğrenmek.'] },
    { a: 1, e: 'KATMANLAR', b: 'Nöronlar bir araya gelince', g: ['assets/gorsel/ysa-ileri-geri.svg', 'Tahmin et, hatana bak, düzelt'], m: ['Nöronlar <strong>katman katman</strong> dizilir: girdi → gizli katmanlar → çıktı.', 'Her bağlantının bir <strong>ağırlığı</strong>, yani önemi vardır.', 'Ağ tahmin eder, hatasına bakar, ağırlıkları biraz düzeltir; bunu binlerce kez tekrarlar.'],
      k: ['YANILGI', 'Yapay nöron beyinden esinlenmiştir; beynin kopyası değildir.'] },
    { a: 2, e: 'TENSORFLOW PLAYGROUND', b: 'Üç görev', g: ['assets/gorsel/playground-veri.svg', 'TensorFlow Playground: üç görev'], t: [['Görev', 'Veri', 'Ne görüyoruz?'], ['1', 'İki ayrı küme', 'Düz bir çizgi yeter'], ['2', 'Daire', 'Gizli katman ekleyince çözülür'], ['3', 'Sarmal', 'Daha çok katman ve nöron gerekir']],
      k: ['TEK CÜMLE', 'Veri zorlaştıkça ağın katmanı ve nöronu artar.'] },
    { a: 3, e: 'SONUÇ', b: '“Derin” öğrenme ne demek?', g: ['assets/gorsel/derin-katmanlar.svg', 'Derin öğrenme katmanları'], m: ['Derin öğrenme = <strong>çok katmanlı</strong> yapay sinir ağı.', 'İlk katmanlar kenarları, sonrakiler şekilleri, en son nesneyi tanır.', 'Yarın: Derin öğrenmeyle çalışan gerçek STEM örnekleri.'],
      k: ['AKILDA TUT', 'Nöron girdileri tartar, toplar, karar verir.'] }
  ]
});
