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
      'NotebookLM’de kendi temanızla ilgili iki-üç güvenilir kaynağı yükleyin. Ayarlardan çıktı dilini Türkçe yapın ve “Sesli Özet”i özelleştirin.',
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
      'Herkes Fikir Panosu’nda ya da Google Sites’ta kendi “YZ Destekli Öğrenme Paketi” sayfasını açsın. Her ürünü ayrı kart olarak yükleyin ve bir cümleyle derste nasıl kullanılacağını yazın.',
      'Sonra her ürün için “Üretim süreci” tablosunu ekleyin: hangi araç, hangi istem, siz neyi değiştirdiniz, nasıl doğruladınız, lisansı ne?',
      'Panonun en üstüne de kısa bir yapay zekâ kullanım beyanı koyun.'
    ],
    [
      '▸ Herkesin yanındaki arkadaşıyla paketlerini değiştirmesini isteyin (inceleme bireysel).',
      'Şimdi yanınızdaki arkadaşınızın paketini açın. Ekrandaki kontrol listesiyle kendiniz denetleyin: doğruluk, yaş düzeyi, kapsayıcılık, erişilebilirlik, telif, kişisel veri ve yapay zekâ beyanı.',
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
      'Küçük bir çocuğa elmayı nasıl öğrettik? “Kırmızı, yuvarlak, saplı meyveye elma denir” diye kural mı ezberlettik? Hayır; ona bir sürü elma gösterdik.',
      'Şimdi tersini deneyelim. Her biriniz bir bilgisayara elmayı armuttan ayırmasını öğretecek kuralları yazın. İki dakikanız var.',
      '▸ Kuralları okutun, sonra yeşil elma ve kırmızımsı armut resmini gösterin.',
      'Kural “kırmızıysa elmadır” diyordu. Peki bu yeşil elma? Kurallar her durumu kapsayamıyor. Makine öğrenmesinde kuralı biz yazmıyoruz; makineye örnek gösteriyoruz, kuralı o çıkarıyor. Tıpkı çocuk gibi.'
    ],
    [
      'Programımızdaki konu: Problem türleri ve temel veri ön işleme. Üç kelimeyle başlayalım: ipucu, cevap, kural.',
      'Karpuz alırken neye bakarsınız? Ağırlığına, kabuğunun rengine, vurunca çıkan sese. Bunlar ipucu; makine öğrenmesinde adı “özellik”. Karpuz olgun mu, değil mi? Bu doğru cevap; adı “etiket”. Yüzlerce karpuzdan çıkarılan “olgun karpuz böyle olur” bilgisi ise “model”.',
      'Üç öğrenme türü var. Denetimli: cevap anahtarıyla test çözen öğrenci gibi; her örneğin doğru cevabı belli. Denetimsiz: çamaşırı renklerine göre ayırmak gibi; kimse grupların adını söylemiyor, benzerler bir araya geliyor. Pekiştirmeli: bisiklet sürmeyi düşe kalka öğrenmek gibi; deniyor, ödül ya da ceza alıyor.',
      'Problem türlerini üç soruyla hatırlayın. “Hangisi?” sorusu sınıflandırma: Bu e-posta spam mı? “Kaç?” sorusu regresyon: Yarın kaç derece olacak? “Kimler benzer?” sorusu kümeleme.',
      '▸ İşlem basamaklarını tahtaya yemek tarifi gibi yazın.',
      'Basamaklar bir yemek tarifine benziyor: Ne pişireceğimize karar veririz, malzeme alırız, ayıklar ve yıkarız, pişiririz, tadına bakarız, sofraya koyarız. Makinedeki adları: problem tanımı, veri toplama, veri ön işleme, eğitim, değerlendirme, kullanım. Bugün “ayıklama ve yıkama” kısmına, yani veri ön işlemeye odaklanacağız.'
    ],
    [
      '▸ Senaryo kartlarını dağıtın; tahtaya 4 sütun çizin: Hangisi? · Kaç? · Kimler benzer? · Deneyerek öğrenme.',
      'On iki kart var. Her kart için kendinize sorun: Cevap bir ad mı, bir sayı mı, yoksa benzerleri gruplamak mı? Bir de denetimli mi, denetimsiz mi olduğunu yazın. Sekiz dakikanız var.',
      '▸ Cevap anahtarıyla karşılaştırın; en çok tartışılan kartı konuşun.',
      'En çok sınıflandırma ile kümelemeyi karıştırıyoruz. Farkı şu: Spam kutusunda grupların adı baştan belli, spam ya da değil. Çamaşır ayırırken ise kimse ad vermiyor; benzerler kendiliğinden bir araya geliyor.'
    ],
    [
      '▸ “Mini örnek” slaytını yansıtın.',
      'Önce küçük bir tabloya bakalım; beş satır var. Bu tabloda üç sorun saklı. Bulabilir misiniz?',
      '▸ Cevapları alın.',
      'İkinci satırda uyku saati boş: eksik veri. Üçüncü satırda 25 saat uyku: Bir gün 24 saat, demek ki hatalı değer. Dördüncü satırda “başarılı” küçük harfle yazılmış: Bilgisayar bunu başka bir cevap sanabilir; buna tutarsız yazım diyoruz.',
      'Şimdi aynı işi büyük tabloda yapalım. Dosyalar bölümünden öğrenci çalışma alışkanlıkları veri setini indirin ve E-Tablolar’a aktarın. Bu veri gerçek değil, kurs için üretilmiş kurgusal bir veri.',
      'Filtre oluşturun ve uyku saati, ödev oranı, ekran süresi sütunlarında boş hücreleri sayın. Sonra uyku saati sütununu sıralayın: Mantıksız değerler var mı?',
      'EĞERSAY ile sınıfları sayın: Kaç başarılı, kaç destek gerekli? Sayılar birbirine yakın mı? Çok farklıysa model kalabalık gruba kayar.',
      'Kararlarınızı veri temizleme günlüğüne tek cümleyle yazın: “Uyku saati 25 olan satırı çıkardım, çünkü bir gün 24 saattir.” Sebze ayıklar gibi: çürüğü atıyoruz, eksiği tamamlıyoruz.',
      'Son bir şey: Sınavda derste çözülen soruların aynısı sorulursa ezberleyen de tam puan alır. Model için de öyle; verinin yüzde sekseniyle çalıştırırız, yüzde yirmisini sınav için ayırırız.'
    ],
    [
      'Bilgisayarcıların bir sözü var: “Çöp girerse çöp çıkar.” Bozuk malzemeyle iyi yemek olmaz; kirli veriyle de iyi model olmaz.',
      'Bugün yazdığınız kararları öğleden sonra Orange’da uygulayacağız. Şimdi Teachable Machine ile kendi modelimizi eğitmeye geçiyoruz.'
    ]
  ],

  g2s4: [
    [
      '▸ Teachable Machine’de canlı olarak 2 sınıflı model eğitin.',
      'Bakın, iki kutu açıyorum: “el açık” ve “el kapalı”. Her kutuya 30 saniye kamerayla örnek fotoğraf atıyorum, “Eğit” diyorum. İki dakikada çalışan bir yapay zekâ modelimiz var.',
      'Hiç kural yazmadım; yalnızca örnek gösterdim. Kod yok, sunucu yok; eğitim bu tarayıcıda yapıldı.'
    ],
    [
      '▸ Atık nesnelerini masalara dağıtın; herkes kendi modelini eğitecek.',
      'Sizin göreviniz bir “Atık Ayrıştırıcı” eğitmek. Dört kutu: Kâğıt, Plastik, Metal ve Boş. Boş kutusuna yalnızca arka planı gösterin; “burada bir şey yok” cevabını da öğretmemiz gerekiyor.',
      'Her kutuya 150 ile 300 arası fotoğraf. Nesneyi döndürün, yaklaştırın, uzaklaştırın. Çocuğa yalnız tek bir elmayı gösterseydik başka elmaları tanıyamazdı; çeşitlilik bu yüzden önemli.',
      'Kameraya yüzünüzün girmemesine dikkat edin. Eğitirken tarayıcı sekmesini değiştirmeyin.'
    ],
    [
      'Şimdi üç basit deney. Birinci deney: Plastik kutusunda yirmi fotoğraf bırakın, gerisini silin, yeniden eğitin. Plastiği hâlâ tanıyor mu?',
      'İkinci deney: Nesneyi başka renkte bir zeminde gösterin. Tahmin değişiyorsa model nesneye değil zemine bakıyordur.',
      'Üçüncü deney: Gelişmiş ayarlardan epoch değerini 10 ve 100 yapın. Epoch, modelin bütün örneklere baştan sona kaç kez baktığı; kitabı kaç kez okuduğu gibi. Az okursa öğrenemez, çok fazla okursa ezberleyebilir.',
      'Yanındaki iki ayar: Batch size, bir oturuşta kaç sayfa okuduğu; learning rate, her hatadan sonra ne kadar büyük düzeltme yaptığı. “Under the hood” bölümünde grafiklere bakın.'
    ],
    [
      'Modeliniz en çok neyi neyle karıştırdı? Neden?',
      '▸ 2–3 cevap alın.',
      'Bir çocuğa 100 kedi, 3 köpek resmi gösterirseniz her hayvana “kedi” der. Az örnek verdiğimiz plastikte model de zorlandı. Gerçek hayatta buna veri önyargısı diyoruz; yüz tanıma sistemlerindeki bazı ünlü hatalar da buradan çıkar.',
      'Projenizi Drive’a kaydedin; sonraki derste test edip dışa aktaracağız.'
    ]
  ],

  g2s5: [
    [
      'Bir önceki derste modelinizi eğittiniz; şimdi ona sınav yapacağız. Projenizi Drive’dan açın.',
      'Sınavın kuralı: Sorular, modelin çalışırken hiç görmediği nesneler ya da açılar olacak. Yirmi deneme yapın; tabloya “gerçekte ne” ve “model ne dedi” yazın.',
      'Doğruluk basit: doğru sayısı bölü yirmi. On yedi doğru varsa yüzde seksen beş.',
      '▸ “Karışıklık matrisini okuyalım” slaytını gösterin.',
      'Karışıklık matrisi aslında “kim kimi karıştırdı” tablosu. Satırlar gerçekte ne olduğunu, sütunlar modelin ne dediğini gösteriyor. Bu örnekte model iki plastiğe “kâğıt” demiş. Çaprazdaki sayılar doğrular: altı artı beş artı altı, on yedi.'
    ],
    [
      'Modeliniz en çok hangi iki kutuyu karıştırdı? O kutulara yeni fotoğraflar ekleyin: farklı açılar, farklı zeminler. Kutulardaki fotoğraf sayılarını birbirine yaklaştırın.',
      'Yeniden eğitin ve aynı yirmi soruyla tekrar sınayın. Not yükseldi mi? Makine öğrenmesinde iyileştirmenin yolu çoğu zaman daha iyi veridir; tıpkı öğrencinin eksik konusunu tekrar çalışması gibi.'
    ],
    [
      'Modeli eğitmek yetmez, başka yerde de kullanabilmeliyiz. Programdaki adıyla: dışa aktarım. Bir belgeyi bağlantıyla paylaşmak gibi düşünün.',
      '“Export Model”e tıklayın, TensorFlow.js sekmesinde “Upload my model” deyin ve bağlantıyı kopyalayın.',
      '▸ Model Test Sayfası’nın bağlantısını yansıtın.',
      'Bu sitedeki Model Test Sayfası’na bağlantıyı yapıştırın, kamerayı açın. Modeliniz artık Teachable Machine’in dışında, başka bir sayfada çalışıyor.',
      'Diğer iki seçenek: TensorFlow, modeli bilgisayarda Python ile kullanmak için; TensorFlow Lite ise telefona ya da küçük bir karta sığacak küçük sürüm.'
    ],
    [
      'Bu modeli gerçek bir akıllı geri dönüşüm kutusuna dönüştürseydik neye ihtiyacımız olurdu? Bir göz, bir beyin, bir el.',
      '▸ Cevapları tahtaya yazın: kamera (göz), model ve mikrodenetleyici (beyin), kapağı çeviren motor (el), güç kaynağı.',
      'İşte bu bir STEM projesi. ML Problem Kanvası’nı bu fikirle doldurun.'
    ]
  ],

  g2s6: [
    [
      '▸ Orange’ı açıp boş kanvası yansıtın.',
      'Programdaki konumuz: Orange ile veri görselleştirme. Orange’da kod yazmıyoruz; kutucukları borularla birbirine bağlıyoruz. Veri, borudan akan su gibi soldan sağa akıyor: önce dosya, sonra temizlik, sonra grafik.',
      'Sabah E-Tablolar’da incelediğimiz kurgusal veri setini kullanacağız.'
    ],
    [
      'File kutucuğunu sürükleyin ve veri setini açın. File penceresinde “sonuc” satırının rolünü target yapın; yani “doğru cevap bu sütun” diyoruz.',
      'Feature Statistics’i bağlayın: Sabah bulduğunuz boş ve hatalı değerler burada da görünüyor mu?',
      'Sabahki kararları uygulayın: Select Rows ile uyku saati 4 ile 12 arasındaki satırları alın; kaç satır kaldı? Sonra Impute ile kalan boşları ortalamayla doldurun.'
    ],
    [
      'Şimdi verinin resmini çekiyoruz. Üç grafik, üç soru.',
      'Birinci grafik, Distributions. Sınıftaki ayakkabı numaralarını düşünün: Çoğu 38 ile 40 arasında toplanır. Burada da soruyoruz: Başarılı grubun çalışma saatleri nerede toplanmış?',
      'İkinci grafik, Box Plot. İki sınıfın boylarını karşılaştırmak gibi. Ortadaki çizgi medyan: Herkesi boyuna göre dizince tam ortadaki kişi. İki grubun ekran süresi medyanı farklı mı?',
      'Üçüncü grafik, Scatter Plot. Her nokta bir kayıt. Sıcaklık arttıkça dondurma satışı artıyor mu diye bakmak gibi; burada çalışma saati arttıkça ödev oranı da artıyor mu? “Find Informative Projections” düğmesine basın: Orange en çok bilgi veren ikiliyi sizin için arıyor.',
      '▸ Sırayla dolaşın; herkese her grafikte bir bulgu cümlesi yazdırın.'
    ],
    [
      'Yazın hem dondurma satışı artar hem güneş gözlüğü satışı. Dondurma güneş gözlüğü mü sattırıyor?',
      '▸ Kısa tartışma.',
      'Hayır; ikisinin ortak nedeni sıcak hava. Birlikte artmak, neden olmak demek değil. Buna korelasyon diyoruz.',
      'Bizim grafikte de ekran süresi yüksek olanların sonucu daha düşük görünüyor. Bu da bir korelasyon; neden-sonuç için deney gerekir, araya uyku düzeni gibi başka bir etken girebilir. Öğrencilerimize grafikten bu ayrımı yapmayı öğretmeliyiz.',
      'İş akışınızı kaydedin; bir sonraki derste aynı veriyle karar ağacı kuracağız.'
    ]
  ],

  g2s7: [
    [
      '▸ Piknik tablosunu dağıtın.',
      '“Aklımdaki hayvanı bul” oyununu bilirsiniz. İlk soruyu akıllıca seçersiniz: “Uçar mı?” Bir soruda hayvanların yarısını elersiniz. Karar ağacı tam olarak böyle çalışır.',
      'On dört gün var; her gün pikniğe gidilip gidilmediği yazıyor. Tek bir soru sorma hakkınız olsa hangisini sorardınız? Hava mı, sıcaklık mı, nem mi, rüzgâr mı?',
      'Kâğıda bir ağaç çizin: ilk soru en üstte, cevaplara göre dallar, en uçta karar.'
    ],
    [
      'Şimdi aynı veriyi Orange’a verin: File, Tree, Tree Viewer. Veri küçük olduğu için Tree ayarlarını ekrandaki gibi değiştirin.',
      'Orange’ın ağacı sizin kâğıttaki ağacınızla aynı mı? Hangi sütun ağaçta hiç yok? Demek ki her ipucu işe yaramıyor.'
    ],
    [
      'Öğrenci veri setine dönün. Impute’tan sonra Tree ekleyin, derinliği 3 ile sınırlayın; yani en fazla üç soru. En üstte hangi soru var?',
      'Modelin karnesine bakalım: Test and Score’u bağlayın, Tree’nin yanına Logistic Regression’ı da ekleyin, on katlı çapraz doğrulama seçin. Çapraz doğrulama, on farklı deneme sınavı yapıp ortalamasını almak gibi.',
      '▸ “Yangın alarmı” slaytını gösterin.',
      'Üç ölçütü yangın alarmıyla düşünelim. CA: Alarm, günlerin kaçında doğru davrandı? Precision: Alarm çaldığında gerçekten yangın var mıydı, yoksa boşuna mı çaldı? Recall: Gerçek yangınların kaçında alarm çaldı? Okulda destek gereken öğrenciyi kaçırmak, yangını kaçırmak gibidir; bu yüzden Recall’a dikkat ediyoruz.',
      'Confusion Matrix’te yanlış tahmin edilen hücreye tıklayın: Model kimleri yanlış sınıfladı?'
    ],
    [
      'Şimdi bir şeyi bozalım. Ağacın derinlik sınırını kaldırın, yapraktaki en az örnek sayısını 1 yapın. Önce “Test on train data”, sonra çapraz doğrulama sonucuna bakın.',
      'Çalıştığı sorularda neredeyse yüzde yüz, yeni sorularda daha düşük. Model ezberlemiş. Buna aşırı öğrenme diyoruz; sınavdan önce yalnızca çıkmış soruları ezberleyen öğrenci gibi.'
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
      '▸ Her görevin sonunda bir gönüllünün bulgusunu alın.'
    ],
    [
      'Derin öğrenmedeki “derin” kelimesi, çok sayıda gizli katman demek. Yarın sabah bu derin ağların bir fotoğrafı nasıl tanıdığını göreceğiz.',
      '3-2-1 kâğıtlarınızı bırakmayı unutmayın.'
    ]
  ]
});
