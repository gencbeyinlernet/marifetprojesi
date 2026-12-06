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
      'Şimdi yanınızdaki arkadaşınızın paketini açın. Ekrandaki dört soruyla kendiniz denetleyin: Uydurma bilgi var mı? Sınıf seviyesine uygun mu? Telifli içerik var mı? Kişisel veri sızmış mı?',
      'En az üç somut geri bildirim yazın. “Güzel olmuş” geri bildirim değildir; “infografikteki istatistiğin kaynağı yok” geri bildirimdir.'
    ],
    [
      'Üretken yapay zekâ modülünü bitirdik; altı ders saatiydi. Kısa bir 3-2-1 yapalım: üç öğrendiğiniz, iki ilinizde uygulayacağınız, bir sorunuz.',
      'Sonraki derste yapay zekânın nasıl öğrendiğine, yani makine öğrenmesine geçiyoruz.'
    ]
  ],

  g2s3: [
    [
      'Önce bir oylama: Sizce yapay zekâ gerçekten “akıllı” mı?',
      'Sonuçlara bakalım. Yapay zekâ; görme, anlama ve karar verme gibi işleri yapan sistemlerin genel adı. Telefonunuz gülümsediğinizde fotoğrafı kendisi çekiyor; çeviri uygulaması kameraya tuttuğunuz tabelayı anında çeviriyor; satranç programı en iyi hamleyi seçiyor.',
      'Soru yeni değil. Alan Turing 1950’de “Makineler düşünebilir mi?” diye sordu. Cahit Arf 1959’da Erzurum’da aynı soruyu tartıştı. 1997’de Deep Blue dünya satranç şampiyonu Kasparov’u yendi.',
      'YZ örüntüyü çok hızlı bulur ama ne yaptığını bizim gibi anlamaz. Bugünkü YZ’nin çoğu kuralla değil, örneklerden öğrenerek çalışıyor; buna makine öğrenmesi diyoruz.'
    ],
    [
      'Şimdi bir oylama daha: Sizce e-posta kutunuzdaki spam filtresi nasıl karar veriyor?',
      'Sonuçlara bakalım. Spamcı “kazandınız” yerine “k@zandınız” yazınca kural boşa çıkıyor; model ise milyonlarca örnekten bu hileleri de öğreniyor.',
      'Modülün örneğiyle deneyelim: Bir kamera atıkları kâğıt, plastik ve metal diye ayıracak. Bir kural yazın: “Parlaksa metaldir.” gibi.',
      '▸ Parlak plastik ambalajı ve boyalı (mat) metal kutuyu gösterin.',
      'Kural “parlaksa metaldir” diyordu; bu parlak ambalaj plastik, bu mat kutu metal. Kural bozuldu. Makine öğrenmesinde kural yazmıyoruz, örnek gösteriyoruz; kuralı model çıkarıyor.'
    ],
    [
      'Makine öğrenmesini her gün kullanıyoruz: Telefonu yüzünüzle açıyorsanız, e-postanız spamı ayırıyorsa, çeviri cümlenizi çeviriyorsa, size beğenebileceğiniz bir video öneriliyorsa; arkasında örneklerden öğrenmiş bir model var.',
      'Dün gördüğümüz üç halkayı hatırlayalım: En geniş halka yapay zekâ. İçinde örneklerden öğrenen makine öğrenmesi. En içte çok katmanlı ağlarla öğrenen derin öğrenme.'
    ],
    [
      'Önce bir tahmin: Sizce “Bu ev kaç lira eder?” sorusunun cevabı nasıl bir şeydir?',
      'Sonuçlara bakalım. Cevap bir sayı. Makine öğrenmesi dört tür soruya cevap verir; tahtadaki dört kart bunlar. İlk ikisinde doğru cevabı bilinen, yani etiketli örnekler var; son ikisinde etiket yok.',
      'Birincisi sınıflandırma, İngilizcesi classification: “Hangisi?” sorusu. Cevap bir sınıftır: Bu e-posta spam mı, normal mi? Fotoğrafta kedi mi var? Bu abone aboneliğini bırakacak mı? Karar ağacı, rastgele orman ve en yakın komşular bu işte kullanılan algoritmalardan.',
      'İkincisi regresyon: “Kaç?” sorusu. Cevap bir sayıdır: Bu ev kaç lira eder? Kantin yarın kaç tost satar? En bilineni doğrusal regresyon: Noktalara en uygun çizgiyi çeker, yeni değeri bu çizgiden okur. Grafikte 140 metrekarelik evin fiyatını böyle okuyoruz.',
      'Üçüncüsü kümeleme: “Kimler benzer?” sorusu. Burada etiket yok. Model, alışverişi birbirine benzeyen müşterileri kendisi gruplar; grupların adını sonra insan koyar. Hiçbir gruba uymayan şüpheli bir kart harcaması da böyle fark edilir; buna anomali tespiti denir. En bilinen algoritma K-Means.',
      'Dördüncüsü boyut azaltma: Çok sütunlu veriyi az sütuna indirir. İris çiçeğinin dört ölçüsü var; dört sütunu tek grafikte çizemeyiz. PCA bu dört sütunu iki eksene indiriyor ve üç tür yine ayrı görünüyor. Karnedeki notların tek ortalamaya inmesi de böyle: Ayrıntı azalır, genel tablo görünür.',
      'Algoritma adlarını ezberlemek gerekmiyor; önemli olan sorunun türünü tanımak. Atölyede sınıflandırma yapacağız: Teachable Machine’de elde kaç parmak açık olduğunu tahmin edeceğiz, Orange’da çiçekleri ayıracağız. Sayı tahmini olsa da her sayı bir etiket olduğu için bu da sınıflandırma.',
      'Son kural: Veri olmadan model olmaz. Boş hücreler ya da “günde 30 saat uyku” gibi olamayacak değerler varsa model yanlış öğrenir. Çöp veri, çöp model.',
      'Son bir soru: Kütüphanede etiketsiz binlerce kitap var; model benzer kitapları kendisi gruplayacak. Sizce bu hangi tür?',
      '▸ Cevaplar gelince doğruyu gösterin: Kümeleme; etiket yok, grupları model buluyor.'
    ],
    [
      'Şimdi doğrudan uygulamaya geçiyoruz: Bu öğrendiklerimizi anlatan bir HTML ders sayfası üreteceğiz. HTML web sayfalarının dili; tek bir index.html dosyası telefonda da akıllı tahtada da açılır.',
      'Kod yazmayacağız. Antigravity, Google’ın yapay zekâ ajanı: Ona ne istediğimizi yazıyoruz, o önce bir plan çıkarıyor, biz onaylayınca dosyayı kendisi yazıyor.',
      '▸ Antigravity’yi açıp ekranınızı yansıtın.',
      'Masaüstünde boş bir ml-sayfam klasörü oluşturun. Antigravity’yi açın, Open Folder ile bu klasörü seçin. Onay ayarı Request review olsun: ajan her adımda bize soracak.',
      '“ML ders sayfası” istemini kopyalayıp Agent Manager’a yapıştırın. İstemin sonunda “önce planı göster” diyoruz.',
      '▸ Ajanın planını birlikte okuyun; bir yorum yazıp onaylayın.',
      'Plan geldi. Okuyalım: Bölümler istediğimiz gibi mi? Eksik varsa yorum yazıyoruz, uygunsa onaylıyoruz. Karar sizde.',
      'index.html oluştu. Klasörde çift tıklayıp tarayıcıda açın. Bilgiler doğru mu, yazım temiz mi, mini test çalışıyor mu? Yapay zekâ üretti ama sorumluluk bizde.',
      'Değiştirmek istediğiniz bir şey varsa “Düzeltme” istemiyle ajana söyleyin: Yalnız istediğiniz yeri değiştirmesini, sonra neyi değiştirdiğini listelemesini istiyoruz.',
      'Antigravity açılmayan arkadaşlar B planı istemini Gemini ya da ChatGPT’de kullanabilir; kodu Not Defteri’ne yapıştırıp index.html adıyla kaydedin. Ya da örnek sayfayı indirin.'
    ],
    [
      'Sayfamız hazır; şimdi herkesin açabileceği bir adreste yayımlayacağız. Bunun için GitHub kullanıyoruz: dosyalarımızı geçmişiyle saklayan çevrim içi bir dosya dolabı. İçindeki GitHub Pages, o dolaptaki sayfayı web adresinde yayımlıyor.',
      '▸ github.com/signup adresini yansıtın.',
      'GitHub’a kayıt olun: e-posta, parola ve kullanıcı adı. Kullanıcı adınız yayın adresinizde görünecek; kısa ve kurumsal bir ad seçin. E-postanıza gelen doğrulama kodunu girin.',
      'Sağ üstteki artı işaretine tıklayın, New repository. Adı ml-sayfam olsun. Public seçili kalsın, README eklemeyi açın ve Create repository deyin.',
      'Public, herkese açık demek. Ücretsiz yayın yalnız böyle çalışıyor; bu yüzden depoya hiçbir zaman öğrenci adı ya da fotoğrafı koymuyoruz.',
      'Deponuzda Add file, Upload files. index.html dosyasını sürükleyin ve Commit changes deyin. Dosyanın adı mutlaka index.html olmalı.',
      'Settings, sonra soldan Pages. Deploy from a branch seçin, dal olarak main ve kök klasörü seçip Save deyin. Bir iki dakika bekleyin; sayfanın üstünde adresiniz görünecek: kullanıcı adınız nokta github nokta io eğik çizgi ml-sayfam.',
      '▸ Birkaç kursiyerin sayfasını telefonda açıp herkese gösterin.',
      'Tebrikler, yapay zekâyla ürettiğiniz ve kendiniz kontrol ettiğiniz ilk sayfanız yayında. Adresi Fikir Panosu’na ekleyin. Teachable Machine modelinizi de bu sayfaya ekleyeceğiz.'
    ],
    [
      'Spyder projemizdeki Akıllı Yaya Geçidi açık avuçla yeşil ışık yakıyor. Şimdi bir tahmin: Sizce akilli_trafik.py dosyasını GitHub Pages’e yüklersek ne olur?',
      'Sonuçlara bakalım. Uygulama çalışmaz. GitHub Pages yalnız web sayfası dosyalarını sunar; Python kodunu çalıştırmaz. Spyder sürümü, Python kurulu bilgisayarda kalır.',
      'Bu yüzden uygulamanın bir de web sürümü var: tek bir index.html dosyası. Python kodunu yapay zekâya verdik, tarayıcıda çalışan sürüme dönüştürdü. Akış aynı: açık avuç, talep sesi, 5 saniye kırmızı, 30 saniye yeşil.',
      'Önemli bir nokta: Model tarayıcının içinde çalışıyor. Kamera görüntüsü hiçbir sunucuya gitmiyor, kaydedilmiyor.',
      '▸ Canlı örneği (dosyalar/akilli-yaya-gecidi) yansıtın; açık avuçla ışığı yeşile çevirin.',
      'Önce canlı örneği kendi telefonunuzda ya da bilgisayarınızda açın. Kamerayı Başlat deyin, izin verin, açık avucunuzu gösterin.',
      'Şimdi kendi adresinizi alalım. Az önce yaptığımızın aynısı, dört adım: yeni depo, index.html, Pages ayarı, telefonda açmak. Deponun adı akilli-yaya-gecidi.',
      'Bu kez dosyayı yüklemiyoruz: Add file, Create new file diyoruz, adını index.html yazıyoruz ve katılımcı sayfanızdaki kodu Tamamını kopyala ile alıp yapıştırıyoruz. Sonra Commit.',
      'Settings, Pages, main, Save. Bir iki dakika sonra adresiniz hazır: kullanıcı adınız nokta github nokta io eğik çizgi akilli-yaya-gecidi.',
      '▸ Bir kursiyerin adresini telefonda açıp kamerayla birlikte deneyin.',
      'Telefonda açarken bağlantıyı doğrudan tarayıcıda açın; mesajlaşma uygulamalarının içindeki tarayıcı kamerayı engelleyebilir. Adres https ile başlamalı.',
      'Zamanı kalan, index.html’de proje adını kendi projesinin adıyla değiştirsin. Paint, piyano ya da yüz analizi için “Spyder uygulamasını web’e taşı” istemi hazır: Python kodunu yapıştırıyorsunuz, web sürümü geliyor.',
      'Bu bir eğitim simülasyonu; gerçek trafikte kullanılmaz. Ama engelli bireyler için temassız kullanım fikrini okul projesine, sergiye ya da derse artık tek bir bağlantıyla taşıyabilirsiniz.',
      'Son soru panoda: Spyder projesindeki uygulamalardan hangisini web’e taşıyıp hangi derste ya da projede kullanırdınız?'
    ]
  ],

  g2s4: [
    [
      '▸ Teachable Machine’de canlı olarak 2 sınıflı model eğitin.',
      'Bakın, iki kutu açıyorum: “0”, yani yumruk, ve “5”, yani açık el. Her kutuya kamerayla örnek fotoğraf atıyorum, “Eğit” diyorum. İki dakikada çalışan bir model.',
      'Dört adım: sınıf aç, örnek topla, eğit, dene. Hiç kural yazmadım; yalnızca örnek gösterdim.',
      'Kutunun adı bir etiket. Kutuya attığım her fotoğraf o etiketi alıyor; buna veri etiketleme diyoruz.',
      'Model, etiketli örneklerden hangi görüntünün hangi etikete ait olduğunu çıkarıyor. Yeni bir görüntüde her etiketin olasılığını veriyor; en yüksek olan cevap oluyor.',
      'Model etiketin doğru olduğunu varsayar: Üç parmaklı fotoğraf “4” kutusuna atılırsa model yanlışı öğrenir.'
    ],
    [
      '▸ Herkes A3 kartonu kameranın karşısına koysun; herkes kendi modelini eğitecek.',
      'Göreviniz bir “Parmak Sayacı” eğitmek: Model, elde kaç parmak açık olduğunu tahmin edecek. Altı kutu: 0, 1, 2, 3, 4 ve 5.',
      'Her kutuya en az 30 fotoğraf; düğmeyi basılı tutunca hızla çoğalır, 100 iyi olur. Eli çevirin, avuç içi ve el sırtını gösterin, yaklaştırın, uzaklaştırın. Aynı sayıyı farklı parmaklarla da gösterin.',
      'Dikkat: Bu model sayı tahmin ediyor ama yaptığı iş sınıflandırma. Her sayı bir etiket; model bu altı etiketten birini seçiyor. Öğretmediğimiz 6’yı söyleyemez. Yarın havanın kaç derece olacağını tahmin etmek ise regresyon olurdu; orada cevap sürekli bir sayıdır.',
      'Kameraya yalnızca eliniz girsin, yüzünüz girmesin. Eğitirken tarayıcı sekmesini değiştirmeyin.'
    ],
    [
      'Şimdi modelinizi kandırmayı deneyin; dört deney.',
      'Birinci deney: “4” kutusunda 20 fotoğraf bırakın, gerisini silin, yeniden eğitin. 4 gösterince model ne diyor?',
      'İkinci deney: Diğer elinizi ya da yanınızdakinin elini gösterin. Tahmin bozuluyorsa veri yalnız bir eli temsil ediyordur.',
      'Üçüncü deney: Elinizi kameradan çekin. Model yine bir sayı söylüyor mu? Söylüyorsa “Boş” adlı yedinci bir kutu açın, yalnız kartonu gösterip yeniden eğitin.',
      'Dördüncü deney: İki elle 6 gösterin. Model 6 diyemez; yalnız öğrettiğimiz etiketleri bilir.',
      'Modelin nerede yanıldığını bulmak, iyileştirmenin ilk adımıdır.'
    ],
    [
      'Modeliniz en çok hangi sayıyı hangisiyle karıştırdı? Neden?',
      '▸ 2–3 cevap alın.',
      'Dört neden var. Eksik örnek: “4”te az fotoğraf varsa 4’ü 3 ya da 5 sanır. Dar veri: Hep aynı elle çekildiyse başka elde yanılır. Dengesiz veri: 100 tane “5”, 20 tane “4” görürse kararsız kaldığında “5” der. Öğretilmeyen durum: Boş ekran için etiket yoksa yine de bir sayı seçer.',
      'Model veriyi yansıtır, gerçeği değil. Gerçek hayatta buna veri önyargısı diyoruz.',
      'Projenizi Drive’a kaydedin; Teachable Machine’in ikinci dersinde modele sınav yapıp kendi sayfanıza ekleyeceğiz.'
    ]
  ],

  g2s5: [
    [
      'Teachable Machine’in ilk dersinde Parmak Sayacı’nı eğittiniz; şimdi ona sınav yapacağız. Projenizi Drive’dan açın.',
      'Sınavın kuralı: Sorular, modelin hiç görmediği el hareketleri olacak: başka el, farklı açı, farklı ışık. Her sayıdan üç-dört tane, toplam yirmi deneme yapın; tabloya “Gösterilen sayı” ve “Model ne dedi?” yazın.',
      'Doğruluk basit: doğru sayısı bölü yirmi. On yedi doğru varsa yüzde seksen beş.',
      'Ama doğruluk tek başına yetmez: Kaç doğru değil, hangileri yanlış? Yanlışları sayalım.',
      'Bu örnekte model iki kez 4’e “5”, bir kez 2’ye “3” demiş. En çok 4’ü 5 ile karıştırmış; iyileştirmeye buradan başlıyoruz.'
    ],
    [
      'Modeliniz en çok hangi iki sayıyı karıştırdı? O kutulara yeni fotoğraflar ekleyin: başka el, farklı açı ve uzaklık. Kutulardaki fotoğraf sayılarını birbirine yaklaştırın.',
      'Yeniden eğitin ve aynı yirmi hareketle tekrar sınayın. Not yükseldi mi? Makine öğrenmesinde iyileştirmenin yolu çoğu zaman daha iyi veridir; tıpkı öğrencinin eksik konusunu tekrar çalışması gibi.'
    ],
    [
      'Modeli eğitmek yetmez, başka yerde de kullanabilmeliyiz. Buna dışa aktarım diyoruz. Şimdi modelinizi problem türleri dersinde yayımladığınız kendi sayfanıza taşıyacağız.',
      '“Export Model”e tıklayın, TensorFlow.js sekmesinde “Download” seçeneğini işaretleyip “Download my model” deyin. İnen zip’in içinde üç dosya var: model.json, metadata.json ve weights.bin.',
      'Masaüstündeki ml-sayfam klasörünüzde “model” adlı bir klasör açın ve bu üç dosyayı içine koyun.',
      '▸ “Modelimi sayfaya ekle” istemini yansıtın.',
      'Antigravity’de ml-sayfam klasörünü açıp istemi yapıştırın. Plan yalnız “Modelim” bölümünü değiştirmeli; uygunsa onaylayın.',
      'GitHub’da Add file, Upload files: yeni index.html ile model klasörünü birlikte sürükleyip Commit changes deyin.',
      'Bir iki dakika sonra sayfanızı telefonda açın ve kameraya parmaklarınızla bir sayı gösterin; sayfa tahmini büyük rakamla yazacak. Kamera yalnız https sayfalarda açılır; bu yüzden denemeyi yayından sonra yapıyoruz.',
      'Takılan olursa B planı: Upload my model ile bağlantı alın ve Model Test Sayfası’na yapıştırın.'
    ],
    [
      'Hangi model sınıfa girer? Parmak sayısını tahmin eden, yaprak türünü tanıyan, el ve nesne görüntüleriyle eğitilen model girer.',
      'Öğrencinin başarısını ya da davranışını tahmin eden, öğrenci yüzüyle eğitilen model girmez. Öğrenci verisiyle model eğitilmez; tereddütte kurumunuza danışın.',
      'Teachable Machine’i öğrencilerle kullanırken modeli öğrenci kendisi kursun: sınıfları seçsin, örnek toplasın. Matematikte “iki artı üç kaç?” sorusuna parmakla cevap verip modelin kontrol etmesi güzel bir etkinlik olur. Model yanılınca “Neden yanıldı?” diye tartışın.',
      'Akılda kalacak cümle: Modeli veri yapar, veriyi öğretmen seçer.'
    ]
  ],

  g2s6: [
    [
      '▸ Orange’ı açıp boş kanvası yansıtın.',
      'Orange’da kod yazmıyoruz; kutucukları borularla birbirine bağlıyoruz. Veri, borudan akan su gibi soldan sağa akıyor: önce dosya, sonra tablo, sonra grafik.',
      'Orange’ın içinde hazır gelen bir veri setiyle çalışacağız: iris çiçekleri. 150 çiçek, 3 tür, her çiçekte 4 ölçü.'
    ],
    [
      'File kutucuğunu sürükleyin, çift tıklayın: iris.tab zaten seçili gelir. Sonra Data Table’ı bağlayın.',
      'Sütunlara bakalım: Çanak yaprağın boyu ve eni, taç yaprağın boyu ve eni, santimetre olarak. Son sütun türü söylüyor: setosa, versicolor, virginica.',
      'Feature Statistics’i bağlayın: Boş ya da olamayacak bir değer var mı? Yok; bu veri temiz. Gerçek hayatta önce hep buna bakarız.'
    ],
    [
      'Şimdi verinin resmini çekiyoruz. İki grafik, iki soru.',
      'Birinci grafik, Distributions. Sınıftaki ayakkabı numaralarını düşünün: Çoğu 38 ile 40 arasında toplanır. Burada taç yaprak boyuna bakıyoruz ve türlere göre ayırıyoruz: Değerler nerede toplanmış?',
      'İkinci grafik, Scatter Plot. Her nokta bir çiçek. Yatayda taç yaprak boyu, dikeyde eni; renk türü gösteriyor. Boy arttıkça en de artıyor mu?',
      'Bulgu: Setosa’nın taç yaprakları çok küçük, grafikte ayrı duruyor. Öteki iki tür birbirine yakın.',
      '▸ Sırayla dolaşın; herkese her grafikte bir bulgu cümlesi yazdırın.'
    ],
    [
      'Yazın hem dondurma satışı artar hem güneş gözlüğü satışı. Dondurma güneş gözlüğü mü sattırıyor?',
      '▸ Kısa tartışma.',
      'Hayır; ikisinin ortak nedeni sıcak hava. Grafikte birlikte artmak bir ilişkidir, neden-sonuç değildir.',
      'Bulgu cümlenizi şöyle kurun: “Grafikte … görülüyor; bu bir ilişkidir, neden olduğunu göstermez.”',
      'İş akışınızı kaydedin; bir sonraki derste aynı çiçeklerle karar ağacı kuracağız.'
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
      'Şimdi iris çiçeklerine dönün. File’dan sonra Tree, sonra Tree Viewer ekleyin; ayarlara dokunmayın.',
      'En üstteki soruya bakın: Taç yaprak boyu 1,9 santimetreden kısa mı? Evet ise setosa. Tek soruda 50 çiçek ayrıldı.',
      'İkinci soru: Taç yaprak eni 1,7 santimetreden dar mı? Dar olanların çoğu versicolor, geniş olanların çoğu virginica.',
      'Çanak yaprak ölçüleri neden üstte yok? Çünkü türleri taç yaprak kadar iyi ayırmıyorlar. Her ipucu işe yaramaz.'
    ],
    [
      'Şimdi modelin cevaplarına bakalım. Tree’yi Predictions’a bağlayın, File’ı da Predictions’a bağlayın.',
      'Gerçek tür ile tahmin yan yana duruyor. 150 çiçekten 147’si doğru.',
      'Kaç doğru değil, hangileri yanlış? Üç yanlışın hepsi versicolor ile virginica arasında; setosa hiç karışmadı.',
      'Neden? Birbirine benzeyen türler karışır. Onlar için daha çok ve çeşitli örnek gerekir; Teachable Machine’de gördüğümüzün aynısı.'
    ],
    [
      'Son soru: Böyle bir model okulumuzda öğrencileri etiketlese ne olur?',
      '▸ 2–3 görüş alın.',
      'Etiketlenen öğrenci kendini o etikete göre görebilir. Yanlış tahminin bedelini gerçek bir öğrenci öder.',
      'Çiçek türünü ayırmak doğru kullanım; öğrenci başarısını tahmin etmek değil. Karar her zaman öğretmendedir, model yalnız yardımcıdır.'
    ]
  ],

  g2s8: [
    [
      '▸ Tahmin sorusunu açın; sonuçları yorumlamadan “Üç kavram” görseline geçin.',
      'Üç kavram sık karıştırılıyor. Yapay zekâ en geniş halka: makinelerin zekâ gerektiren görevleri yapması. Kurallarla satranç oynayan bir program da yapay zekâdır.',
      'Makine öğrenmesi bunun içinde: Bilgisayar kuralı bizden almaz, verilerden öğrenir. Derin öğrenme en içte: Çok katmanlı yapay sinir ağlarıyla öğrenme.',
      'Yani yüz tanıma üçüne birden örnektir. Her derin öğrenme uygulaması makine öğrenmesidir; ama her makine öğrenmesi uygulaması derin öğrenme değildir.'
    ],
    [
      '▸ Tahmin sorusunu açın, sonra görsele geçin.',
      'Hiç kedi görmemiş bir çocuk düşünün. Ona farklı kediler gösterip “Bunlar kedi.” diyoruz; sonra köpekleri gösterip “Bunlar köpek.” diyoruz.',
      'Çocuk zamanla sivri kulağı, bıyığı, uzun burnu fark ediyor. Hiç görmediği bir hayvanla karşılaşınca bu özelliklerden tahmin ediyor.',
      'Yapay sinir ağının öğrenmesi buna benzetilebilir: Kimse “kulağı sivriyse kedidir” diye kural yazmaz; ağ etiketli örneklerden öğrenir. Ama unutmayalım: Ağ beyinden esinlenmiştir, beynin kopyası değildir.'
    ],
    [
      'Bir kedi–köpek modelini üç aşamada eğitiriz. Birinci aşama veri toplama: Örneğin 1.000 kedi ve 1.000 köpek fotoğrafı topluyor, her fotoğrafın hangi sınıfa ait olduğunu yazıyoruz.',
      'Fotoğrafların tamamına veri seti, her fotoğrafa yazılan doğru cevaba etiket, kedi ve köpek gruplarına sınıf diyoruz.',
      '▸ “Yapay sinir ağı” görseline geçin.',
      'İkinci aşama ağı kurmak. Girdi katmanı veriyi alır, gizli katmanlar veriyi işler ve özellik öğrenir, çıktı katmanı tahmini üretir. Şekildeki her yuvarlak bir yapay nöron, her çizgi ağırlığı olan bir bağlantı.',
      '▸ “Katmanlar” görseline geçin.',
      'Üçüncü aşamada katmanların ne öğrendiğine bakalım: İlk katmanlar kenar ve çizgileri, ileri katmanlar kulak, göz, bıyık gibi parçaları yakalar; en sonda karar: KEDİ. Bu, sadeleştirilmiş bir gösterim; ileride CNN Explainer ile gerçek katmanlara bakacağız.',
      '▸ Son soruyu açın: Bütün köpekler parkta, bütün kediler evde çekilmişse model neyi öğrenir?'
    ],
    [
      '▸ Tahmin sorusunu açın, sonra “Hata yaparak öğrenme” görseline geçin.',
      'Model ilk turda kedi fotoğrafına “köpek yüzde 75” diyor. Tahmin gerçek etiketle karşılaştırılıyor: kedi. Hata hesaplanıyor: Loss 1,39. Sonra bağlantı ağırlıkları biraz güncelleniyor.',
      'Bir sonraki turda kedi olasılığı yüzde 51’e çıkıyor, hata 0,68’e iniyor. Bu döngünün tur tur tekrarına eğitim diyoruz.',
      '▸ Simülasyon slaytına geçin; katılımcılar sayfayı kendi cihazında açsın. 5 tur eğitip etiketi KÖPEK yaparak yeniden denesinler.',
      'Grafiğe bakın: Hata önce hızlı, sonra yavaş azalıyor. Çünkü düzeltme, hatanın büyüklüğüyle orantılı; hata küçüldükçe adım da küçülüyor.',
      'Bu bir temsilî simülasyon; gerçek eğitimde binlerce fotoğraf birlikte kullanılır.',
      '▸ Panoyu açın; birkaç gözlemi birlikte okuyun.'
    ],
    [
      'Şimdi kavramları tek bir resimde toplayalım. Eğitimden önce veri seti ve etiketler var. Ağ nöronlardan, nöronlar katmanlardan oluşuyor; bağlantıların etkisine ağırlık diyoruz.',
      'Eğitim sırasında model tahmin yapıyor, kayıp hesaplanıyor ve ağırlıklar düzeltiliyor. Düzeltme adımının büyüklüğüne öğrenme hızı, eğitim verilerinden bir tam geçişe epoch diyoruz.',
      'Eğitimden sonra doğruluk, yani doğru tahminlerin oranı ölçülüyor. Eğitilmiş modelin yeni bir fotoğrafı işlemesine de çıkarım diyoruz.',
      '▸ İki tabloyu kısaca gösterin; ezberletmeyin. Ardından son soruyu açın.'
    ],
    [
      '▸ Tahmin sorusunu açın, sonra görsele geçin.',
      '2.000 fotoğrafı üçe ayırıyoruz. Model 1.600 fotoğrafla öğreniyor. 200 fotoğrafla eğitim ayarlarını değerlendiriyoruz. Son 200 fotoğrafı ise bağımsız başarı ölçümü için saklıyoruz.',
      'Tıpkı öğrencinin ders çalışması ve daha önce görmediği sorularla sınava girmesi gibi. Model test fotoğraflarını eğitimde hiç görmüyor.',
      'Eğitimde yüzde 99, testte yüzde 80 başarı varsa model öğrenmemiş, ezberlemiştir.'
    ],
    [
      'Dört cümleyle özetleyelim: Derin öğrenme makine öğrenmesinin, makine öğrenmesi de yapay zekânın alt alanıdır. Model, etiketli örneklerden özellikleri kendisi öğrenir.',
      'Her turda tahmin eder, hatasını ölçer, ağırlıklarını biraz düzeltir. Gerçek başarı, hiç görülmemiş test fotoğraflarıyla ölçülür.',
      'Sonraki derste bir sinir ağını Colab’da kendimiz eğiteceğiz.'
    ]
  ]
});
