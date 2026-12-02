/* Eğitmen konuşma metinleri – 2. gün. "▸ " ile başlayan satırlar eylemdir. */
window.KURS = window.KURS || {}; window.KURS.konusma = window.KURS.konusma || {};
Object.assign(window.KURS.konusma, {
  g2s1: [
    [
      '▸ Önce dünkü 3-2-1 kâğıtlarındaki en sık soruyu yanıtlayın. Sonra bir seslendirme, bir sesli özet ve bir çocuk şarkısı örneği dinletin.',
      'Ses neden önemli? Görme yetersizliği olan, okumakta zorlanan ya da Türkçeyi yeni öğrenen öğrencilerimiz için sesli içerik bir erişilebilirlik aracıdır.'
    ],
    [
      'Dünkü senaryonuzu önce seslendirmeye hazırlayalım: kısaltmaları açın, sayıları yazıyla yazın, uzun cümleleri bölün.',
      'ElevenLabs’e girin, Türkçe konuşabilen bir ses seçin, metni yapıştırın ve oluşturun. Hesap açamayanlar Clipchamp’ın metinden konuşma özelliğini kullansın.',
      'Çıkan MP3’ü dünkü videonuza ekleyin. Fark ettiniz mi, video birden daha profesyonel oldu.',
      'Bir uyarı: Kendi sesinizi klonlamak biyometrik veri işlemek demek; bunu kursta yapmıyoruz. Öğrenci sesi ise asla.'
    ],
    [
      'NotebookLM’de grubunuzun temasıyla ilgili iki-üç güvenilir kaynağı yükleyin. Ayarlardan çıktı dilini Türkçe yapın ve “Sesli Özet”i özelleştirin.',
      'Özelleştirme kutusuna ekrandaki istemi yapıştırın: sekizinci sınıfa göre, günlük hayattan bir örnekle başlasın, sonunda bir soru sorsun.',
      'Üretilmesi birkaç dakika sürüyor; bu arada müziğe geçiyoruz. Dinlerken şuna dikkat edin: Kaynakta olmayan bir şey söylüyor mu?'
    ],
    [
      'Şimdi bir eğitim şarkısı yapıyoruz. Önce sözleri yapay zekâya yazdırın, sonra her dizeyi kontrol edin. Matematik ya da bilgi hatası var mı? Kafiye uğruna “yedi kere sekiz” yanlış hesaplanmış olabilir.',
      'Suno’da “Özel” moda geçin, sözleri yapıştırın, stil alanına “neşeli çocuk şarkısı, ukulele, net Türkçe vokal” yazın ve oluşturun.'
    ],
    [
      'Bu ürünleri nerede kullanabiliriz? Ücretsiz planlarda çoğu zaman yalnızca ticari olmayan kullanıma izin var. Okul sosyal medyasında paylaşmadan önce aracın koşullarını okuyun.',
      'Ünlü bir şarkıcının adını veya telifli bir şarkının sözlerini istemde kullanmıyoruz.'
    ]
  ],

  g2s2: [
    [
      '▸ “Planla → Üret → Doğrula → Düzenle → Paylaş” şemasını çizin.',
      'Dünden beri afiş, infografik, kart, video, avatar, ses, şarkı ürettik. Şimdi bunları tek bir öğrenme paketinde birleştiriyoruz.',
      'Temel ilke “insan döngüde”: Yapay zekâ üretir ama doğrulayan, düzenleyen ve sorumluluğu alan biziz.'
    ],
    [
      'Her grup Padlet’te ya da Google Sites’ta “YZ Destekli Öğrenme Paketi” sayfası açsın. Her ürünü ayrı kart olarak yükleyin ve bir cümleyle derste nasıl kullanılacağını yazın.',
      'Sonra her ürün için “Üretim süreci” tablosunu ekleyin: hangi araç, hangi istem, siz neyi değiştirdiniz, nasıl doğruladınız, lisansı ne?',
      'Panonun en üstüne de kısa bir yapay zekâ kullanım beyanı koyun.'
    ],
    [
      '▸ Grupları eşleştirin (1↔2, 3↔4).',
      'Şimdi gruplar paketleri değiştiriyor. Ekrandaki kontrol listesiyle karşı grubun paketini denetleyin: doğruluk, yaş düzeyi, kapsayıcılık, erişilebilirlik, telif, kişisel veri ve yapay zekâ beyanı.',
      'En az üç somut geri bildirim yazın. “Güzel olmuş” geri bildirim değildir; “infografikteki istatistiğin kaynağı yok” geri bildirimdir.'
    ],
    [
      'Üretken yapay zekâ modülünü bitirdik; altı ders saatiydi. Kısa bir 3-2-1 yapalım: üç öğrendiğiniz, iki ilinizde uygulayacağınız, bir sorunuz.',
      'Sonraki derste yapay zekânın nasıl öğrendiğine, yani makine öğrenmesine geçiyoruz.'
    ]
  ],

  g2s3: [
    [
      '▸ Elma ve armut resimlerini gösterin.',
      'Gruplar, size bir görev: Bir bilgisayara elmayı armuttan ayırmasını öğretecek kuralları yazın. İki dakikanız var.',
      '▸ Kuralları okutun, sonra yeşil elma ve kırmızımsı armut resmini gösterin.',
      'Kural “kırmızıysa elmadır” diyordu. Peki bu yeşil elma? Kurallar her durumu kapsayamıyor. Makine öğrenmesinde kuralları biz yazmıyoruz; makineye yüzlerce örnek gösteriyoruz, kuralı o çıkarıyor.'
    ],
    [
      'Dört kavram: Özellik, modelin baktığı şey, mesela renk ve şekil. Etiket, doğru cevap, yani “elma”. Model, öğrenilmiş kural. Eğitim ve test verisi.',
      'Üç öğrenme türü var: Denetimli öğrenmede etiketli veri var. Denetimsiz öğrenmede etiket yok, makine benzerleri gruplar. Pekiştirmeli öğrenmede ödül ve ceza ile deneme-yanılma var.',
      'Problem türleri: Sınıflandırma kategori tahmin eder, spam mı değil mi. Regresyon sayı tahmin eder, ev fiyatı gibi. Kümeleme etiket olmadan gruplar.'
    ],
    [
      '▸ Senaryo kartlarını dağıtın, tahtaya 4 sütun çizin.',
      'On iki kart var. Her kartı doğru sütuna yerleştirin ve denetimli mi denetimsiz mi olduğunu yazın. Sekiz dakikanız var.',
      '▸ Cevap anahtarıyla karşılaştırın; en çok tartışılan kartı konuşun. Sonra Quick, Draw! açın.',
      'Şimdi Quick, Draw! ile 20 saniyede çizim yapın. Model sizin çizimlerinizi tahmin edecek. Arkasında milyonlarca insanın çizimi var: Veri olmadan model olmaz.'
    ],
    [
      '▸ ML Problem Kanvası’nı dağıtın.',
      'Temanızda makine öğrenmesiyle çözülebilecek bir problem bulun ve kanvası doldurun: girdi ne, çıktı ne, veriyi nereden ve nasıl toplarsınız, başarıyı nasıl ölçersiniz, etik risk ne?',
      'Fikir lazımsa ekrandaki istemi kullanın ama kişisel veri gerektirmeyen bir problem seçin. Bu kanvas sonraki derste Teachable Machine projenizin fikri olabilir.'
    ]
  ],

  g2s4: [
    [
      '▸ Teachable Machine’de canlı olarak 2 sınıflı model eğitin.',
      'Bakın, iki sınıf oluşturuyorum: “el açık” ve “el kapalı”. Her birine 30 saniye kamerayla örnek veriyorum, “Eğit” diyorum. Ve iki dakikada çalışan bir yapay zekâ modelimiz var.',
      'Kod yok, sunucu yok; eğitim tamamen bu tarayıcıda yapıldı.'
    ],
    [
      '▸ Her gruba atık nesneleri setini verin.',
      'Sizin göreviniz bir “Atık Ayrıştırıcı” eğitmek. Dört sınıf: Kâğıt, Plastik, Metal ve Boş. Boş sınıfına yalnızca arka planı gösterin; bunun neden gerekli olduğunu sonra soracağım.',
      'Her sınıfa 150 ile 300 arası görüntü verin. Nesneyi döndürün, yaklaştırın, uzaklaştırın. Çeşitlilik ne kadar fazlaysa model o kadar iyi olur.',
      'Kameraya yüzünüzün girmemesine dikkat edin. Eğitirken tarayıcı sekmesini değiştirmeyin; eğitim yavaşlar.'
    ],
    [
      'Şimdi bilim insanı gibi deney yapıyoruz. Birinci deney: Plastik sınıfındaki örneklerin çoğunu silin, yirmi kadar bıraksanız ne olur? Yeniden eğitin ve görün.',
      'İkinci deney: Arka planı değiştirin. Üçüncü deney: Gelişmiş ayarlardan epoch değerini 10 ve 100 yapın, grafiklere bakın.',
      '“Under the hood” bölümünde sınıf bazında doğruluk ve karışıklık matrisini açın.'
    ],
    [
      'Modeliniz en çok neyi neyle karıştırdı? Neden?',
      '▸ 2–3 cevap alın.',
      'Az örnek verdiğimiz sınıfı model zayıf tanıdı, değil mi? Gerçek hayatta da veri dengesizse model önyargılı olur. Yüz tanıma sistemlerindeki ünlü hatalar tam olarak buradan çıkar.',
      'Projenizi Drive’a kaydedin; sonraki derste dışa aktaracağız.'
    ]
  ],

  g2s5: [
    [
      'Görüntü dışında başka veri türleri de var. Ses projesinde önce arka plan gürültüsünü kaydedin, sonra alkış ve parmak şıklatma. Poz projesinde dik ve kambur oturuşu öğretin.',
      'Bir grubun ses, bir grubun poz denemesi yeterli; sonra birbirinize gösterin.'
    ],
    [
      'Şimdi görüntü modelinize dönün. Eğitimde hiç kullanmadığınız yirmi yeni deneme yapın: farklı açılar, farklı nesneler.',
      'Tabloya gerçek sınıfı ve modelin tahminini yazın. Doğruluk, doğru tahmin sayısının toplam denemeye oranı. Teachable Machine’in söylediği değerle sizin bulduğunuz aynı mı?'
    ],
    [
      'Bir modeli eğitmek yetmez, başka yerde kullanabilmemiz gerekir. “Export Model”e tıklayın, TensorFlow.js sekmesinde “Upload my model” deyin ve paylaşılabilir bağlantıyı kopyalayın.',
      '▸ Model Test Sayfası’nın bağlantısını yansıtın.',
      'Bu sitedeki Model Test Sayfası’na bağlantıyı yapıştırın, kamerayı açın. Modeliniz artık Teachable Machine’in dışında, başka bir web sayfasında çalışıyor. Dışa aktarmak tam olarak bu demek.',
      'TensorFlow Lite seçeneği de var; bu, modeli telefon ya da küçük bir kart üzerinde çalıştırmak için.'
    ],
    [
      'Bu modeli gerçek bir akıllı geri dönüşüm kutusuna dönüştürmek isteseydik neye ihtiyacımız olurdu?',
      '▸ Cevapları tahtaya yazın: kamera, mikrodenetleyici, model, kapağı açan motor, güç.',
      'İşte bu bir STEM projesi. ML kanvasınızı bu fikirle güncelleyin.'
    ]
  ],

  g2s6: [
    [
      '▸ Orange’ı açıp boş kanvası yansıtın.',
      'Orange’da kod yazmıyoruz; widget denen kutucukları birbirine bağlıyoruz. Veri soldan sağa akıyor.',
      'Bugünkü veri setimiz 240 öğrencinin çalışma alışkanlıkları ve sonucu. Bu gerçek veri değil, bu kurs için üretilmiş sentetik bir veri. Gerçek öğrenci verisiyle bunu yapmak izin ve etik süreç gerektirir.'
    ],
    [
      'File widget’ını sürükleyin ve veri setini açın. Data Table ile tabloya bakın, sonra Feature Statistics’i bağlayın.',
      'Hangi sütunlarda eksik değer var? Uyku saatinin en büyük değeri kaç?',
      '▸ Cevapları bekleyin.',
      'Yirmi beş, otuz saat uyku! Bir günde 24 saat var. Bunlar veri girişi hatası. Gerçek hayatta verinin büyük kısmı böyle kirli gelir; önce temizlenir.'
    ],
    [
      'Önce hedefi belirleyin: File penceresinde “sonuc” satırının rolünü target yapın.',
      'Select Rows ile uyku saati 4 ile 12 arasında olan satırları alın; kaç satır kaldı? Sonra Impute ile diğer eksik değerleri ortalamayla doldurun.',
      'Burada bir karar verdik: Hatalı uyku verilerini sildik, diğer eksikleri doldurduk. Veri ön işleme aslında bir dizi kararın adıdır ve bu kararları yazmalıyız.'
    ],
    [
      'Şimdi görselleştirme. Distributions’da çalışma saatini sonuca göre ayırın. Box Plot’ta ekran süresini sonuca göre karşılaştırın. Scatter Plot’ta çalışma saati ile ödev oranını, renk sonuç olacak şekilde çizin.',
      'Her grafik için grubunuzda bir cümle yazın: “Bu grafikte şunu görüyoruz.”'
    ],
    [
      'Ekran süresi yüksek olanların sonucu daha düşük görünüyor. Peki ekran süresi başarıyı düşürüyor mu?',
      '▸ Kısa tartışma.',
      'Bu bir ilişki, yani korelasyon. Neden-sonuç için deney gerekir. Öğrencilerimize de grafikten bu ayrımı yapmayı öğretmeliyiz.'
    ]
  ],

  g2s7: [
    [
      '▸ Piknik tablosunu dağıtın.',
      'On dört gün var; her gün pikniğe gidilip gidilmediği yazıyor. Tek bir soru sorma hakkınız olsa hangi soruyla bu günleri en iyi ayırırsınız? Hava mı, sıcaklık mı, nem mi, rüzgâr mı?',
      'Kâğıda bir ağaç çizin: ilk soru en üstte, cevaplara göre dallar.'
    ],
    [
      'Şimdi aynı veriyi Orange’a verin: File, Tree, Tree Viewer. Küçük veri için Tree ayarlarını ekrandaki gibi değiştirin.',
      'Orange’ın ağacı sizin kâğıttaki ağacınızla aynı mı? Hangi sütun ağaçta hiç yok? Demek ki her özellik işe yaramıyor.'
    ],
    [
      'Öğrenci veri setine dönün. Impute’tan sonra Tree ekleyin, derinliği 3 ile sınırlayın. En üstte hangi değişken var?',
      'Modeli değerlendirmek için Test and Score’u bağlayın. Tree’nin yanına Logistic Regression’ı da ekleyin, on katlı çapraz doğrulama seçin. CA, kesinlik ve duyarlılık değerlerini yazın.',
      'Confusion Matrix’te yanlış tahmin edilen hücreye tıklayın: Model kimleri yanlış sınıfladı?'
    ],
    [
      'Şimdi bir şeyi bozalım. Ağacın derinlik sınırını kaldırın, yapraktaki en az örnek sayısını 1 yapın. Önce “Test on train data”, sonra çapraz doğrulama sonucuna bakın.',
      'Eğitim verisinde neredeyse yüzde yüz, yeni veride daha düşük. Model ezberlemiş. Buna aşırı öğrenme diyoruz; sınavdan önce yalnızca çıkmış soruları ezberleyen öğrenci gibi.'
    ],
    [
      'Son soru: Bu model okulumuzda gerçek öğrencileri “destek gerekli” diye etiketlese ne olur?',
      '▸ 2–3 görüş alın.',
      'Etiketlenen öğrenci, önyargılı öğretmen beklentisi, yanlış tahminin bedeli. Nihai karar her zaman öğretmendedir. Bu konuya yarın etik dersinde döneceğiz.'
    ]
  ],

  g2s8: [
    [
      '▸ Tahtaya üç girdi, ağırlıklar (+2, −3, +2) ve eşik 2 yazın.',
      'Şimdi hepiniz birer nöron oluyorsunuz. Karar: pikniğe gidelim mi? Girdiler: güneşli mi, rüzgârlı mı, hafta sonu mu? Evet 1, hayır 0.',
      'Her girdiyi ağırlığıyla çarpın, toplayın. Toplam 2 veya daha büyükse “git” deyin. Dört durum için hesaplayın.',
      '▸ Sonuçları kontrol edin, sonra bir ağırlığı değiştirin.',
      'Rüzgârın ağırlığını −3’ten −1’e çevirdim. Hangi kararınız değişti? İşte öğrenme bu: ağırlıkları azar azar ayarlamak.'
    ],
    [
      'Gerçek ağlarda bu nöronlar katman katman dizilir: girdi katmanı, gizli katmanlar, çıktı katmanı.',
      'Aktivasyon fonksiyonu nöronun ne zaman ve ne kadar “ateşleyeceğine” karar verir. Model tahmin yapar, hatasını ölçer; buna kayıp denir. Sonra hatayı geriye doğru dağıtarak ağırlıkları düzeltir. Bütün veriden bir kez geçmeye de epoch diyoruz.'
    ],
    [
      '▸ TensorFlow Playground’u yansıtın.',
      'Beş görev var. Birinci görevde iki ayrık küme var; hiç gizli katman olmadan çözebilir misiniz?',
      'İkinci görevde daire şeklinde veri var. Gizli katmansız denediğinizde ne oluyor? Bir gizli katman ve dört nöron ekleyin.',
      'Üçüncü görev XOR, dördüncü görev sarmal. Sarmalda öğrenme oranını 3 yapın; ne oluyor? Sonra 0,003 yapın.',
      'Beşinci görevde gürültüyü artırın ve test verisini gösterin. Eğitim kaybı düşerken test kaybı yükseliyor mu? Bunu nerede görmüştük?',
      '▸ Her görevin sonunda bir grubun bulgusunu alın.'
    ],
    [
      'Derin öğrenmedeki “derin” kelimesi, çok sayıda gizli katman demek. Yarın sabah bu derin ağların bir fotoğrafı nasıl tanıdığını göreceğiz.',
      '3-2-1 kâğıtlarınızı bırakmayı unutmayın.'
    ]
  ]
});
