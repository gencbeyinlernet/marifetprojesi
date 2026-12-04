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
      'NotebookLM’e ortak klasördeki iki-üç örnek kaynağı yükleyin. Ayarlardan çıktı dilini Türkçe yapın ve “Sesli Özet”i özelleştirin.',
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
      'Önce bir oylama: Sizce e-posta kutunuzdaki spam filtresi nasıl karar veriyor?',
      'Sonuçlara bakalım. Neden yalnız kural yetmiyor? Spamcı “kazandınız” yerine “k@zandınız” yazınca kural boşa çıkıyor; model ise milyonlarca örnekten bu hileleri de öğreniyor.',
      'Bunu modülün örneğiyle deneyelim: Bir kamera atıkları kâğıt, plastik ve metal diye ayıracak. Her biriniz bu ayrımı yapacak kuralları yazın; “parlaksa metaldir” gibi. Bir dakikanız var.',
      '▸ Birkaç kuralı okutun; sonra parlak plastik ambalajı ve boyalı (mat) metal kutuyu gösterin.',
      'Kural “parlaksa metaldir” diyordu; bu parlak ambalaj plastik, bu mat kutu ise metal. Kurallar her durumu kapsayamıyor. Makine öğrenmesinde kuralı biz yazmıyoruz; modele etiketli örnekler gösteriyoruz, kuralı model çıkarıyor. Aynı problemi Teachable Machine dersinde böyle çözeceğiz.'
    ],
    [
      'Programımızdaki konu: Problem türleri ve temel veri ön işleme. Üç kavramla başlayalım: özellik, etiket, model.',
      'Atık Ayrıştırıcı neye bakıyor? Rengine, parlaklığına, şekline, saydamlığına. Bunlar özellik. “Bu atık metal” bilgisi doğru cevap; adı etiket. Yüzlerce etiketli fotoğraftan çıkarılan karar kuralı ise model.',
      'Üç öğrenme türü var. Denetimli: doğru cevapları belli, etiketli örneklerden öğrenir; Atık Ayrıştırıcı ve spam filtresi gibi. Denetimsiz: etiket yok, benzerleri kendisi gruplar; kitapları konu benzerliğine göre ayırmak gibi. Pekiştirmeli: deneme-yanılmayla, ödül ve ceza alarak öğrenir; oyun oynayan programlar gibi.',
      'Problem türlerini üç soruyla hatırlayın. “Hangisi?” sınıflandırma, “Kaç?” regresyon, “Kimler benzer?” kümeleme.',
      '▸ Senaryo kartlarından ilk 6’sını dağıtın; tahtaya 4 sütun çizin.',
      'Kartlarınızı sütunlara yerleştirin: Cevap bir ad mı, bir sayı mı, benzerleri gruplamak mı, yoksa deneyerek öğrenmek mi? Üç dakikanız var.',
      'İşlem basamakları sırayla: problem tanımı, veri toplama, veri ön işleme, eğitim, değerlendirme ve kullanım. Atık Ayrıştırıcıda: hangi kutu sorusu, fotoğraf çekmek, bulanık fotoğrafları ayıklamak, Teachable Machine’de eğitmek, yeni bir atıkla denemek ve sayfaya eklemek.'
    ],
    [
      '▸ “Araç haritası” slaytını yansıtın.',
      'Bu modülde beş araç kullanacağız. Önce ne işe yaradıklarını bilelim, sonra tek tek deneyelim.',
      'GitHub: dosyalarımızı geçmişiyle saklayan çevrim içi bir dosya dolabı. İçindeki GitHub Pages ise o dolaptaki sayfayı herkesin açabileceği bir web adresinde yayımlıyor.',
      'Antigravity: Google’ın yapay zekâ ajanı. Ona ne istediğimizi yazıyoruz; o önce bir plan çıkarıyor, biz onaylayınca dosyaları kendisi yazıyor.',
      'Teachable Machine: kod yazmadan, örnek göstererek model eğitiyoruz. Kaggle: dünyanın her yerinden paylaşılmış açık veri setleri kütüphanesi. Colab: kurulum gerektirmeyen, tarayıcıda çalışan bir Python defteri.',
      'Basamaklara bağlarsak: Kaggle veri toplamada, Colab veri ön işlemede, Teachable Machine eğitim ve değerlendirmede, GitHub kullanımda işe yarıyor. Bugün son basamaktan başlıyoruz: kendi web sayfamızı yayımlayacağız.'
    ],
    [
      '▸ github.com/signup adresini yansıtın.',
      'GitHub’a kayıt olun: e-posta, parola ve kullanıcı adı. Kullanıcı adınız yayın adresinizde görünecek; kısa ve kurumsal bir ad seçin.',
      'E-postanıza bir doğrulama kodu gelecek; onu girin. Hesabı önceden açanlar yanındakilere yardım edebilir.',
      'Şimdi sağ üstteki artı işaretine tıklayın, New repository. Adı ml-sayfam olsun. Public seçili kalsın, README eklemeyi açın ve Create repository deyin.',
      'Public, herkese açık demek. Ücretsiz yayın yalnız böyle çalışıyor; bu yüzden depoya hiçbir zaman öğrenci adı ya da fotoğrafı koymuyoruz.'
    ],
    [
      '▸ Antigravity’yi açıp ekranınızı yansıtın.',
      'Masaüstünde boş bir ml-sayfam klasörü oluşturun. Antigravity’yi açın, Open Folder ile bu klasörü seçin. Onay ayarı Request review olsun: ajan her adımda bize soracak.',
      '“ML ders sayfası” istemini kopyalayıp Agent Manager’a yapıştırın. İstemin sonunda “önce planı göster” diyoruz.',
      '▸ Ajanın planını birlikte okuyun; bir yorum yazıp onaylayın.',
      'Plan geldi. Okuyalım: Bölümler istediğimiz gibi mi? Eksik varsa yorum yazıyoruz, uygunsa onaylıyoruz. Karar sizde.',
      'index.html oluştu. Klasörde çift tıklayıp tarayıcıda açın. Bilgiler doğru mu, yazım temiz mi, mini test çalışıyor mu? Yapay zekâ üretti ama sorumluluk bizde.',
      'Değiştirmek istediğiniz bir şey varsa “Düzeltme” istemiyle ajana söyleyin: Yalnız istediğiniz yeri değiştirmesini, sonra neyi değiştirdiğini listelemesini istiyoruz.',
      'Yayından önce “Sayfayı denetlet” istemiyle ajana ikinci bir göz gibi baktırın: bilgi hatası, yazım, test cevapları, telefon görünümü. Bulduklarını düzeltmeden önce yine onayınızı isteyecek.',
      'Antigravity açılmayan arkadaşlar B planı istemini Gemini ya da ChatGPT’de kullanabilir; kodu Not Defteri’ne yapıştırıp index.html adıyla kaydedin. Ya da örnek sayfayı indirin.'
    ],
    [
      '▸ GitHub’daki deponuzu yansıtın.',
      'Deponuzda Add file, Upload files. index.html dosyasını sürükleyin ve Commit changes deyin. Dosyanın adı mutlaka index.html olmalı.',
      'Settings, sonra soldan Pages. Deploy from a branch seçin, dal olarak main ve kök klasörü seçip Save deyin.',
      'Bir iki dakika bekleyin; sayfanın üstünde adresiniz görünecek: kullanıcı adınız nokta github nokta io eğik çizgi ml-sayfam.',
      '▸ Birkaç kursiyerin sayfasını telefonda açıp herkese gösterin.',
      'Tebrikler, yapay zekâyla ürettiğiniz ve kendiniz kontrol ettiğiniz ilk sayfanız yayında. Adresi Fikir Panosu’na ekleyin. Sonraki derslerde Teachable Machine ile bir model eğitip bu sayfaya ekleyeceğiz.'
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
      'Her kutuya 150 ile 300 arası fotoğraf. Nesneyi döndürün, yaklaştırın, uzaklaştırın. Hep aynı açıdan çekilmiş tek bir şişe gösterirsek model başka şişeleri tanıyamaz; çeşitlilik bu yüzden önemli.',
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
      'Modele 100 kâğıt, 3 plastik fotoğrafı gösterirseniz kararsız kaldığı her atığa “kâğıt” der. Az örnek verdiğimiz plastikte model bu yüzden zorlandı. Gerçek hayatta buna veri önyargısı diyoruz; yüz tanıma sistemlerindeki bazı ünlü hatalar da buradan çıkar.',
      'Projenizi Drive’a kaydedin; sonraki derste test edip dışa aktaracak ve ilk derste yayımladığınız kendi sayfanıza ekleyeceğiz.'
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
      'Modeli eğitmek yetmez, başka yerde de kullanabilmeliyiz. Programdaki adıyla: dışa aktarım. Bugün modelinizi ilk derste yayımladığınız kendi sayfanıza taşıyacağız.',
      '“Export Model”e tıklayın, TensorFlow.js sekmesinde “Download” seçeneğini işaretleyip “Download my model” deyin. İnen zip’in içinde üç dosya var: model.json, metadata.json ve weights.bin.',
      'Masaüstündeki ml-sayfam klasörünüzde “model” adlı bir klasör açın ve bu üç dosyayı içine koyun.',
      '▸ “Modelimi sayfaya ekle” istemini yansıtın.',
      'Antigravity’de ml-sayfam klasörünü açıp istemi yapıştırın. Plan yalnız “Modelim” bölümünü değiştirmeli; uygunsa onaylayın.',
      'GitHub’da Add file, Upload files: yeni index.html ile model klasörünü birlikte sürükleyip Commit changes deyin.',
      'Bir iki dakika sonra sayfanızı telefonda açın ve kamerayla bir atık gösterin. Kamera yalnız https sayfalarda açılır; bu yüzden denemeyi yayından sonra yapıyoruz.',
      'Takılan olursa B planı: Upload my model ile bağlantı alın ve Model Test Sayfası’na yapıştırın. TensorFlow bilgisayarda Python için, TensorFlow Lite telefon ve küçük kartlar için.'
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
