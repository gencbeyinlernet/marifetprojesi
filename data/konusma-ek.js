/* Eğitmen konuşma metinleri – çizelgeye göre eklenen dersler. "▸ " ile başlayan satırlar eylemdir. */
window.KURS = window.KURS || {}; window.KURS.konusma = window.KURS.konusma || {};
Object.assign(window.KURS.konusma, {
  x_m1: [
    [
      'Bir önceki derste belgenin büyük resmini gördük: dört hedef, on beş politika, kırk eylem. Şimdi soruyu değiştiriyorum: Bu belge yarın sabah bizim okulda neyi değiştirir?',
      'Belgenin ilk hedefi YZ kültürü; yani öğretmenin, öğrencinin, velinin yapay zekâyı bilinçli kullanması. Öğretmenlere yönelik eylemlerin çoğu kısa vadeli, yani sıfır ile bir yıl arası.',
      'Belgenin yanında üç düzenleme var: Etik Kurul Yönergesi okullarda YZ etik ekiplerinin kurulmasını düzenliyor; Etik Kılavuz uygulamada ne yapıp ne yapmayacağımızı söylüyor; YAZEK ise öğrencilerle kullanacağımız uygulamalar için etik beyan sistemi.',
      '▸ yazek.meb.gov.tr ve meb.gov.tr/yapay-zeka sayfalarını yansıtın.'
    ],
    [
      'Şimdi her biriniz kendi okulunuz için bir eylem planı yazacaksınız. Tek kural: Her eylemin belgede bir karşılığı olmalı. Karşılığı yoksa “öneri” diye işaretleyeceğiz.',
      'NotebookLM’e dönün; belge orada kaynak olarak duruyor. İstemi okul türünüze göre değiştirin ve çalıştırın.',
      '▸ Sırayla dolaşın; atıf numaralarına tıklatıp gerçekten belgede o cümle var mı kontrol ettirin.',
      'Göstergeye dikkat: “Öğretmenler bilinçlenecek” bir gösterge değil. “Haziran sonuna kadar öğretmenlerin yüzde yetmişi en az bir YZ atölyesine katılmış olacak” bir göstergedir.',
      'Son olarak her eylem için üç soruyu sorun: Öğrenci YZ ile doğrudan etkileşiyor mu? Öğrenci verisi YZ’ye veriliyor mu? Ölçmede YZ var mı? Cevaplardan biri evetse okulunuzun YZ etik ekibiyle görüşmeniz gerekir.'
    ],
    [
      'İki gönüllüden dinleyelim; üçer dakika. Diğerleri şunu dinlesin: Bu plandaki en güçlü gösterge hangisi?',
      '▸ Tüm planların Fikir Panosu’na yüklendiğini kontrol edin.',
      'Bugünkü çıkarımımız şu zincir: Belge, okul, sınıf.'
    ]
  ],

  y_m2a: [
    [
      'Önce bir tahmin: Sizce ChatGPT’den sonra web’de en çok ziyaret edilen yapay zekâ asistanı hangisi? Telefonunuzdan oylayın.',
      'Yapay zekâ çatıdır; makine öğrenmesi onun içinde, derin öğrenme onun da içinde. Bugün kullandığımız sohbet araçları üretken yapay zekâ, yani yeni içerik üreten modeller.',
      'Bir dil modeli aslında bir sonraki kelime parçasını, yani token’ı tahmin eder. Bilmediği yerde de tahmin etmeye devam eder. Halüsinasyon dediğimiz şey tam olarak budur.',
      '▸ Tokenizer sayfasında bir Türkçe ve bir İngilizce cümleyi gösterin; token sayılarını karşılaştırın.',
      'Bugün en çok kullanılan asistanlar ChatGPT, Gemini, Claude, Copilot, DeepSeek, Grok ve Perplexity. Unutmayın: Asistan bir uygulamadır; arkasında bir ya da birkaç dil modeli çalışır.',
      'Kullanım verilerine bakalım. Ekim 2026’da ChatGPT web’de yaklaşık 6 milyar, Gemini 2,6 milyar, Claude 1,25 milyar ziyaret almış. Claude bir ayda yüzde 24 büyümüş. Tahminleriniz tuttu mu?',
      'Popüler olan, sizin işinize en uygun olan demek değil. Hangi işe hangi aracı seçeceğimizi ayrıca konuşacağız.',
      'Peki bu uygulamalar modele nasıl ulaşıyor? API ile. Uygulama isteği gönderir: model adı, istem ve API anahtarı. Model yanıtı token token üretir ve yanıt uygulamaya geri döner.',
      '▸ Animasyonda isteğin ve yanıtın yolunu gösterin; API anahtarının parola gibi gizli tutulduğunu vurgulayın.',
      'Birçok eğitim aracı kendi modelini kurmaz; hazır bir dil modeline API ile bağlanır ve ücreti token başına öder. Yani yazdığınız her metin bir şirketin sunucusuna gider. Öğrenci adı ve kişisel veri yazmıyoruz.'
    ],
    [
      'Bir soru: Bir sabah uyanıyorsunuz ve haberlerde Navier–Stokes gibi bir milenyum probleminin çözüldüğünü görüyorsunuz. İlk ne düşünürsünüz?',
      'Cevaplara bölümün sonunda döneceğiz. Önce modellerin nasıl güçlendiğine bakalım. Birinci yol ölçekleme: Parametre sayısı, eğitim verisi ve hesaplama gücü birlikte artınca modelin başarısı da büyük ölçüde öngörülebilir biçimde artıyor.',
      'Modelin nasıl öğreneceğini ise eğitim algoritması belirler: Model tahmin eder, hatasını ölçer, kendini düzeltir. Dil modelleri önce sonraki kelimeyi tahmin ederek, sonra insan geri bildirimiyle eğitiliyor.',
      'Büyük model pahalıdır. Damıtmada büyük modelin cevaplarıyla ve düşünme biçimiyle küçük bir model eğitilir; küçük model aynı işi çok daha az hesaplama gücüyle yapar. DeepSeek-R1’in küçük “Distill” sürümleri böyle eğitildi.',
      'Düşünce zinciri: Model cevabı hemen vermek yerine problemi ara adımlara böler. Örnekte doğrudan cevap veren model defteri 5 lira sanıp 29 lira diyor; adım adım düşünen model önce defterin 12 lira olduğunu buluyor ve 50 liraya ulaşıyor. Zor sorularda düşünme süresi uzadıkça başarı genellikle artıyor.',
      'Bazı işlerde doğruluk kesin kontrol edilebilir: Kod çalışıyor mu, testleri geçiyor mu? İspat doğru mu? Bunlara doğrulanabilir alanlar diyoruz. Model binlerce kez dener, doğrulayıcı anında “doğru” ya da “yanlış” der; yapay zekâ matematikte ve kodda bu yüzden çok hızlı ilerliyor.',
      'Matematikte bu doğrulayıcının adı Lean. İspat adım adım yazılır, bilgisayar her adımı kontrol eder. Ekrandaki ilk ifade doğrulandı; “2 + 2 = 5” ise kabul edilmedi. Bir şiirin ya da ders planının doğruluğunu ise makine böyle kesin kontrol edemez; orada insan değerlendirir.',
      'Son kavram harness: Dil modelini dosyalara, internete, kod çalıştırma ortamına ve araçlara bağlayan yazılım katmanı. Model bununla plan yapar, araç kullanır, sonucu kontrol eder ve çok adımlı bir işi kendisi yürütür. Ajanlar dersinde kullanacağımız Antigravity böyle bir harness.',
      'Baştaki soruya dönelim: Bu senaryo gerçek oldu. 8 Eylül 2026’da OpenAI, Navier–Stokes için 166 sayfalık bir ispat ve Lean dosyaları yayımladı; işi yaklaşık 10.000 yapay zekâ ajanı yürüttü. Bugün konuştuğumuz her şey orada: büyük modeller, uzun düşünme, ajan altyapısı ve Lean ile doğrulama.',
      'Ama hikâye bitmedi: Bağımsız inceleme sürüyor. Bir çalışma, Lean’de doğrulanan ifadenin yazılı ispatla tam örtüşmediğini gösterdi. Ders şu: Lean ispatı doğrular; doğru soruyu ispatladığımızı ise insan kontrol eder.'
    ],
    [
      'Şimdi modelleri sınayacağız. Tablodan iki farklı şirketin asistanını seçin ve üç testi ikisinde de kendiniz çalıştırın.',
      'Kaynak testinde araç size makale ve DOI verecek. O DOI’leri doi.org’a yapıştırın. Açılmıyorsa, kaynak uydurma.',
      '▸ Mantık testinin cevabını şimdi söylemeyin: 12 kız, 16 erkek; 6 artı 4, 10 gözlüklü.',
      'Gözlem formuna üç şey yazın: Ne bekledim, ne oldu, buradan ne ders çıkarıyorum.'
    ],
    [
      'Hangi aracı seçeceğimizi “hangisi daha akıllı” sorusu belirlemez. Beş ölçütümüz var: doğruluk, Türkçe, pedagojik uygunluk, biçim ve kaynak.',
      'Aynı istemi iki araçta çalıştırın ve 1’den 5’e puanlayın.',
      'Bir de aracın resmî yardım sayfasına gidin: Verilerim modeli eğitmek için kullanılıyor mu, nasıl kapatırım? Yaş sınırı ne? Öğrencilerle kullanacaksak bu soruların cevabını bilmek zorundayız.'
    ],
    [
      'Bulgularınızı ortak matrise ekleyin. Sonra hep birlikte bir liste yapalım: YZ’ye ne zaman güvenmemeliyim?',
      '▸ Önerileri tahtaya yazın: güncel bilgi, yerel bilgi, kaynak, hesap, kişiler hakkında bilgi.'
    ]
  ],

  y_m3a: [
    [
      'İki ders saatinde dört ürün türüne dokunacağız. Önce görsel: iyi bir görsel istem sekiz parçadan oluşur. Özne, eylem, ortam, stil, kompozisyon, ışık ve renk, oran ve istemediklerimiz.',
      '▸ Kötü istem: “okul afişi”. İyi istem: anatomi kartındaki örnek. İkisinin sonucunu yan yana gösterin.',
      'Bir kural: Türkçe yazıyı görselin içine yazdırmayın. Harfler bozulur. Görseli üretin, yazıyı Canva’da ekleyin.'
    ],
    [
      'Örnek konumuz Sıfır Atık Haftası. Herkes bir ürün türü seçecek: afiş, infografik ya da kavram kartı.',
      'Afiş seçenler önce içerik planını alsın, sonra görseli üretsin, sonra Canva’ya geçsin.',
      'İnfografik seçenler dikkat: Yapay zekâ istatistik uydurabilir. [KONTROL ET] işaretli her bilgiyi resmî kaynakta doğrulayın.',
      'Kavram kartı seçenler Frayer tablosunu CSV olarak alsın; tanım, özellikler, örnek, örnek olmayan.',
      '▸ Kotası dolan kursiyeri başka bir araca (Designer / Canva) ya da hazır görselle Canva’ya yönlendirin.'
    ],
    [
      'Son on dakika: Başlığı, kaynağı ve logoyu ekleyin. Görme engelli bir öğrenci bu görseli nasıl anlayacak? İki cümlelik alternatif metin yazın.',
      'Fikir Panosu’na yüklerken kullandığınız aracı ve “YZ ile üretildi” notunu ekleyin. Şeffaflık bizim sorumluluğumuz.'
    ]
  ],

  y_m3b: [
    [
      'Şimdi hareketli ve sesli içerik. Ama önce iş akışı: Planla, üret, doğrula, düzenle, paylaş. Yapay zekâ ortadaki “üret” adımını hızlandırır; diğer dört adım bizim.',
      'Buna “insan döngüde” diyoruz: Yayımlanan her şeyin sorumluluğu öğretmendedir.'
    ],
    [
      'Herkes en az iki ürün seçecek: senaryo ve Clipchamp’te altyazılı video, HeyGen’de avatar klibi, seslendirme ve Suno’da jingle ya da Adobe Express’te konuşan karakter animasyonu.',
      'Avatar seçenler için kesin kural: Kendi yüzünüzü, sesinizi klonlamıyoruz. Hazır avatar ve hazır ses kullanıyoruz. Öğrencinin yüzü ve sesi asla.',
      '▸ Kotası dolan kursiyere B planı örnek klibinizi verin; o kişi düzenleme ve altyazıya geçsin.',
      'Otomatik altyazıyı mutlaka düzeltin; özel isimler ve Türkçe karakterler bozuk çıkar.'
    ],
    [
      'Ürünlerinizi Fikir Panosu’nda kendi kartınızda toplayın. Yanına iki şey: Üretim süreci tablosu, yani hangi adımda hangi aracı kullandınız ve ne düzelttiniz; bir de YZ kullanım beyanı.',
      'Portfolyo, ürünlerin bir araya gelmesi değil; sürecin görünür olmasıdır.'
    ],
    [
      'Galeri yürüyüşü: Herkes bir başka kursiyerin portfolyosuna gidip dört soruyla bakacak: Bilgi doğru mu, altyazı var mı, telif sorunu var mı, kişisel veri var mı?',
      'Bir yorum yazın; övgü artı bir öneri.'
    ]
  ],

  x_py1: [
    [
      '▸ Spyder ve Python yükleyicilerini ders öncesi indirmeyenlere indirmeyi şimdi başlattırın; giriş bitene kadar iner.',
      'Makine öğrenmesinde ilk uygulamamıza geçiyoruz. Önce bir soru: Bu sabah uyandığınızdan beri kaç kez makine öğrenmesi kullandınız?',
      'Klasik bir programda kuralı insan yazar. Makine öğrenmesinde ise bilgisayara doğru cevabı belli örnekler veririz; kuralı kendisi çıkarır. Bu kurala model diyoruz.',
      'Örnek: Spam ya da normal diye işaretlenmiş binlerce e-posta. Model ödül, hemen, şifre gibi ipuçlarını kendisi bulur ve hiç görmediği yeni bir e-posta için tahmin yapar: yüzde 96 spam.',
      'Peki nasıl öğrenir? Önce kötü bir tahminle başlar, yanlışlarını sayar, kendini biraz düzeltir ve yeniden dener. Hata azalana kadar sürer. Bu tekrara eğitim diyoruz.',
      'Bu yüzden veri çok önemli: Model yalnız gördüğü örnekler kadar iyidir. Eksik ya da hatalı örnekle eğitilen model hatalı tahmin yapar.',
      'Gün boyu farkında olmadan kullanıyoruz: telefon kilidi, navigasyonun varış süresi, spam filtresi, kartla ödemede şüpheli işlem kontrolü, çeviri, öneriler, klavyenin sıradaki kelime tahmini.',
      'Güncel alanlarda da var: göz ve röntgen görüntülerinde hastalık belirtisi arama, yaprak fotoğrafından bitki hastalığı, orman yangını dumanını erken fark etme, otomatik altyazı. Ama son kararı insan verir.',
      'Hatırlayalım: Yapay zekâ en geniş halka. Makine öğrenmesi örneklerden öğrenen yapay zekâ. Derin öğrenme, çok katmanlı yapay sinir ağlarıyla öğrenen makine öğrenmesi.',
      'Model üç biçimde öğrenebilir. Denetimli: Doğru cevap belli, örneğin spam ya da normal. Denetimsiz: Etiket yok, model benzerleri gruplar. Pekiştirmeli: Deneme–yanılma; iyi hamle ödül, kötü hamle ceza.',
      'Bugün kullanacağımız el tanıma modeli denetimli öğrenmeyle eğitildi: binlerce etiketli el görüntüsüyle. Biz o modeli hazır alıp kendi kodumuzda kullanacağız.'
    ],
    [
      'Şimdi bunu bir projede kullanacağız. Önce bir tahmin: Kameradaki el hareketini tanıyan bir uygulamayı sıfırdan yazmak sizce ne kadar sürer?',
      '▸ Oylamayı açın; sonuçları gösterin.',
      'Modeli sıfırdan eğitmek gerçekten uzun sürer; binlerce etiketli el görüntüsü gerekir. Biz modeli eğitmeyeceğiz: Google’ın hazır eğittiği MediaPipe modelini kendi kodumuzda kullanacağız. Bu yüzden bir ders saati yetiyor.',
      'İki uygulama yapacağız. Akıllı Yaya Geçidi: Kameraya açık avucunuzu gösterince ışık 30 saniye yeşil yanıyor. Virtual Paint: İşaret parmağınızla havada çiziyorsunuz.',
      'Kılavuzda 46 adım var. Bu derste 1’den 20’ye kadar: kurulum, Spyder bağlantısı, kamera ve el tanıma. Her adımı tahtada birlikte yapacağız; komutları kendi sayfanızdan tek tek kopyalayacaksınız.'
    ],
    [
      'Kurulum on adım: Önce Python ve Spyder’ı kuruyoruz. Sonra Terminal’de proje klasörü, sanal ortam ve kütüphaneler. Bunlar bitmeden Spyder’da kod çalıştırmıyoruz.',
      '3. adım önemli: Kod nereye yazılır? Her kod kutusunun üstünde bir etiket var: Terminal ya da Komut İstemi, Spyder Editör, Spyder Konsol. Kodu yalnız o pencereye yapıştırın.',
      'Sanal ortam bu projeye ayrılmış bir Python. Kütüphaneleri buraya kuruyoruz; bilgisayardaki diğer işler etkilenmiyor.',
      '▸ Katılımcı sayfasında “Bilgisayarım: macOS / Windows” seçtirin; her adımda yalnız kendi komutlarını görsünler.',
      'Her adımın altında “Doğru sonuç” yazıyor. Onu görmeden sonraki adıma geçmeyin; görmüyorsanız “Olmazsa” kutusuna bakın.',
      'Hangi adımdasınız? İşaretleyin; takılanlara önce geleceğim.'
    ],
    [
      'Spyder kendi Python’uyla geliyor. Ona “bizim sanal ortamımızı kullan” diyeceğiz: 11’den 14’e kadar dört adım. 14. adımda ilk dosyamızı, merhaba.py’yi Editör’de çalıştırıyoruz.',
      '▸ 11. adımı tahtada kendi Spyder’ınızda gösterin; kopyalanan yolu yapıştırdığınız yeri işaret edin.'
    ],
    [
      'Kameraya izin vermeden kod çalışmaz. 15. adımda izni açıyoruz, 16. adımda Terminal’den True görüyoruz, 17. adımda ilk uygulama: kamera.py.',
      '▸ kamera.py’yi tahtada çalıştırın; pencereye tıklayıp Q ile kapatmayı gösterin.'
    ],
    [
      'Bir soru: Model, elin hangi hareketi yaptığına karar verirken neye bakıyor?',
      'Model elin 21 noktasını buluyor: bilek, parmak eklemleri ve parmak uçları. Ten rengi ya da arka plan değil, noktaların birbirine göre konumu önemli.',
      'Sonra hareketi bir etikete atıyor: açık avuç, yumruk, zafer işareti gibi. “Bu hangi hareket?” sorusu bir sınıflandırma sorusu.',
      'el_test.py’de ne görüyorsunuz? Durumunuzu işaretleyin. Kılavuzun 21–28. adımlarında bu etiket bir trafik ışığına ve Paint’e bağlanıyor.'
    ]
  ],
  x_mlg: [
    [
      'Uygulamalara geçmeden önce makine öğrenmesinin ne olduğunu netleştirelim.',
      'Model önce veriyi, yani geçmiş örnekleri görür; bu örnekler arasındaki ilişkiyi, örüntüyü bulur.',
      'Sonra hiç görmediği yeni bir örneğe tahminde bulunur; tahmin yanlışsa hata ölçülür ve model düzeltilir.',
      'Klasik programda kuralı biz yazarız. Makine öğrenmesinde kuralı model örneklerden kendisi çıkarır.'
    ],
    [
      'Model nasıl düzeliyor? Kurgusal bir örnek: hava sıcaklığı arttıkça limonata satışı da artıyor.',
      'Model ilk turda rastgele bir çizgiyle başlıyor; kırmızı kesikli çizgiler her noktadaki hatayı gösteriyor.',
      'Hatayı ölçüyor, çizgiyi biraz ayarlıyor, tekrar deniyor. Üç turda hata 20’den 11’e, sonra 5’e iniyor.',
      'Tahmin et, hatayı ölç, ayarla, tekrar et. Eğitim dediğimiz şey bu döngü.'
    ],
    [
      'Makine öğrenmesinin üç temel türü var; farkı verinin nasıl olduğunda.',
      'Denetimli öğrenmede veriler etiketli; doğru cevap belli. Model iki türü ayıran sınırı öğrenir, yeni gelen noktayı sınıflandırır.',
      'Denetimsiz öğrenmede etiket yok. Model benzer örnekleri kendisi gruplar; gri noktalar renklenip kümelere ayrılıyor.',
      'Pekiştirmeli öğrenmede model deneme-yanılmayla öğrenir: kötü hamlede ceza, hedefe ulaşınca ödül alır.',
      'Bugün nerede kullanılıyor? Deprem sonrası uydu görüntüsünden hasarlı bina tespiti ve hava tahmini denetimli öğrenmeye örnek.',
      'Şüpheli kart işlemlerini yakalamak ve müzik-video önerileri denetimsiz öğrenmeye; sohbet botlarının insan geri bildirimiyle iyileşmesi ve robotların simülasyonda hareket öğrenmesi pekiştirmeli öğrenmeye örnek.'
    ],
    [
      'Bugünkü uygulamalarımızın hepsi bu türlerden birine giriyor.',
      'Playground’da ve Teachable Machine’de etiketli örneklerle sınıflandırma yapacağız; yani denetimli öğrenme.',
      'Orange’da hem sınıflandırma hem de benzer örnekleri gruplama görülebilir.',
      'Hepsinde ortak soru şu: Model hiç görmediği veride de doğru mu? Bunu her uygulamada sınayacağız.'
    ]
  ],
  x_pg: [
    [
      'Bir sinir ağı mavi ve turuncu noktaları ayıran sınırı nasıl buluyor? Önce tahmininizi alalım.',
      '▸ Sonuçları gördükten sonra playground.tensorflow.org’u tahtada açın; kursiyerler de kendi bilgisayarında açsın.',
      'Ağ rastgele bir sınırla başlıyor; her turda hatasına bakıp ayarlarını biraz değiştiriyor. Bunu şimdi kendi gözümüzle izleyeceğiz.'
    ],
    [
      'Ekranı soldan sağa okuyalım: veri, ağa giren bilgiler, gizli katmanlar ve çıktı.',
      'Mavi ve turuncu iki sınıf. Çıktıdaki renkli zemin ağın kararı; noktalar kendi renginde zemine düştükçe ağ öğreniyor.',
      'Epoch, ağın bütün eğitim verisini bir kez görmesi. Loss, yani kayıp, ağın hatası; küçüldükçe ağ daha iyi.',
      '▸ ▶ düğmesine basıp 10 saniye çalıştırın; epoch sayacını ve kayıp değerini gösterin.'
    ],
    [
      'Önce tahmin: Sarmal gibi kıvrımlı bir veriyi ayırmak için ağda ne değişmeli?',
      'İki kümeyle başlayın ve gizli katmanların hepsini kaldırın: düz bir sınır yetiyor.',
      'Daireye geçin: gizli katman yokken ağ daireyi çizemiyor; bir katman ve dört nöron ekleyince sınır eğriliyor.',
      'Sarmal yavaş öğreniyor; 6 katman ve 8 nöronla birkaç bin epoch beklemek gerekebilir. Veri zorlaştıkça daha derin bir ağ gerekiyor; derin öğrenmedeki “derin” de katman sayısını anlatır.',
      '▸ Dolaşın; sarmalı çözen ayarlarını Fikir Panosu’na yazdırın.'
    ],
    [
      'Tahmin edin: Eğitim kaybı sıfır, test kaybı 0,226. Ağ öğrendi mi?',
      'Eğitim kaybı ağın gördüğü noktalardaki hata; test kaybı hiç görmediği noktalardaki hata. Aradaki fark büyükse ağ ezberlemiştir; buna aşırı öğrenme diyoruz.',
      'Çaresi daha çok ve çeşitli veri, daha sade bir ağ ya da düzenlileştirme.',
      'Bu ağın içinde nöronlar ve ağırlıklar ne yapıyor? Bunu derin öğrenme dersinde açacağız.'
    ]
  ],
  x_aj1: [
    [
      'Bugün yapay zekâyı soru-cevap aracı olarak değil, iş yapan bir yardımcı olarak kullanmayı göreceğiz.',
      'Aynı işi iki yoldan düşünelim: veli toplantısı duyurusu. Sohbette metni ister, alırsınız; kaydetmek, kontrol etmek ve göndermek sizde kalır.',
      'Ajana ise bir hedef verirsiniz: Takvimden uygun günü bulur, taslağı yazar, klasöre kaydeder ve göndermeden önce durup size sorar.',
      'Kısacası sohbet cevap verir, ajan araç kullanarak işi yapar.',
      'Tablodaki son satır en önemlisi: Ajanın riski yanlış bilgi değil, yanlış iş. Bu yüzden kuralımız tek: Geri alınamaz işten önce insan onayı.'
    ],
    [
      'Ajan tek seferde cevap vermez, döngüde çalışır: planlar, uygular, sonucu kontrol eder. Bitmediyse yeni tur başlatır.',
      'Döngünün iki yerinde insan var: Planı okuyup düzeltir, silme ve gönderme gibi adımlardan önce onay verir.',
      'Ajana iş verirken beş şeyi yazarız: hedef, girdi, çıktı, sınır ve onay noktası. Sınırı yazmazsanız ajan kendi karar verir.',
      '▸ Kursiyerlerden kendi branşlarından bir işi bu beş satırla defterlerine yazmalarını isteyin; bir dakika verin.',
      'İşi yönetmek de dört adım: planı okuyun, yorum yazın, onaylayın, sonucu görev tanımıyla kontrol edin.'
    ],
    [
      'Claude’da ajan gibi çalışan sekiz araç var; hepsini tek tek, okul örneğiyle görelim.',
      'Projeler: Yönerge, takvim ve talimatı bir kez yüklersiniz; projede açtığınız her sohbet bu bağlamı bilerek başlar.',
      'Artifact: Sohbette istediğiniz test ya da uygulama yan panelde çalışır halde oluşur; bağlantıyla öğrencinin telefonunda açılır.',
      'Zamanlanmış görevler: Her pazartesi 08.00’de toplantı notlarını okuyup “bu hafta yapılacaklar” özetini size gönderir. Bilgisayar kapalı olsa da bulutta çalışır.',
      'Bağlayıcılar: Drive, takvim, e-posta, GitHub gibi uygulamaları bağlarsınız. Ajan yalnız izin verdiğiniz kadar erişir; yetki arttıkça risk de artar.',
      'Chrome’da Claude: Tarayıcıda gezinir, tıklar, form doldurur. Gönder düğmesine gelince durur ve onayınızı ister.',
      'Beceriler ve eklentiler hazır iş tarifleridir; Cowork bilgisayardaki klasörde belge ve tablo işi yapar; Claude Code ise GitHub deposunda kod ve site geliştirir.'
    ],
    [
      'ChatGPT’de de aynı mantık var, adları biraz farklı.',
      'Projeler bağlamı tutar; zamanlanmış görevler kenar çubuğundaki Scheduled sayfasından yönetilir; Uygulamalar bağlı hizmetlerde okur ya da işlem yapar.',
      'Ajan modu sanal bir tarayıcıyla işi bitirir; derin araştırma çok sayıda kaynağı tarayıp kaynaklı rapor yazar.',
      'Codex ve Claude Code bulutta çalışan kod ajanlarıdır: Görevi telefondan verirsiniz, ajan deponun kopyasında çalışır, değişikliği öneri olarak sunar, siz onaylarsınız.',
      'Menü adları sık değişir; değişmeyen mantıktır: hedef, araç, onay.'
    ],
    [
      'Şimdi bugünün en önemli fikri: Proje cihazda değil, bulutta yaşamalı.',
      'Projeyi bir GitHub deposuna koyduğunuzda okul bilgisayarı, ev bilgisayarı, telefon ve tablet aynı projeyi görür.',
      'Okul bilgisayarı yanınızda değilse telefondan devam edersiniz. Her değişiklik kayıtlıdır; yanlış bir şey olursa eski sürüme dönersiniz.',
      'Ajanlar da depoda çalışır: Siz telefondan görev verirsiniz, iş bulutta yapılır, onayınıza gelir.',
      'Bu kurs sitesi tam olarak böyle yapıldı. ▸ Kursiyerlerden siteyi telefondan açmalarını isteyin.',
      'Beş adım: depo oluştur, dosyaları yükle, yayınla, her cihazdan aç, ajanla geliştir. Sonraki derste bunu kendi klasörünüzle yapacaksınız.'
    ]
  ],
  x_ais: [
    [
      'Ajanların mantığını gördük; ilk uygulamayı şimdi yapıyoruz. Google AI Studio’nun Build modunda bir istem yazacağız, uygulamayı ajan yazacak.',
      '▸ Herkes aistudio.google.com’u açsın, kişisel Google hesabıyla giriş yapsın ve sol menüden Build’i seçsin.'
    ],
    [
      'İstemde dört şey var: görev, teknik koşul, görünüm ve sınır. Teknik koşul önemli: tek index.html dosyası ve API yok.',
      '▸ Köşeli parantezleri branşınıza göre doldurun ve gönderin. Önizlemede deneyin, bir eksik bulun, düzeltme turunu gönderin.',
      'Dene, geri bildir, tekrar: Bu, ajan döngüsünün ta kendisi.'
    ],
    [
      'Şimdi uygulamayı buluta taşıyoruz. İki yol var: AI Studio’daki GitHub düğmesi ya da ZIP indirip GitHub’a yüklemek.',
      '▸ Depo adı ders-uygulamam olsun, depo herkese açık olsun. Sonra Settings, Pages, main ve root, Save.',
      'Kod görünümünde .tsx dosyası görürseniz Tek dosya istemini gönderin: GitHub Pages derleme yapmaz.'
    ],
    [
      'Bir iki dakika içinde adresiniz hazır: kullanıcı adınız nokta github nokta io, eğik çizgi, depo adı.',
      '▸ Adresi telefonunuzda açın ve yanınızdakine gönderin.',
      'Kod yazmadan bir uygulama yaptık ve her cihazdan açılır hâle getirdik. Şimdi aynı işi bilgisayarımızdaki bir klasörde, Antigravity ile yapacağız.'
    ]
  ],
  x_aj2: [
    [
      'Şimdi ajanı kendi bilgisayarımızda çalıştıracağız: Masaüstünde boş bir klasör açacak, işleri ajana yaptıracağız.',
      '▸ Herkes masaüstünde ajan-masaustu adlı boş bir klasör oluştursun, Antigravity’yi açıp kişisel Google hesabıyla giriş yapsın.',
      'Ayarlarda komut, plan ve tarayıcı için Request review seçin: Ajan her önemli adımdan önce size soracak.',
      'Open Folder ile klasörü açın ve modu Planning yapın. Planning modunda ajan önce planını gösterir.'
    ],
    [
      'İlk görev basit: haftalık plan dosyası. İstemde hedef, içerik ve sınır var.',
      'Ajan önce planını yazacak. Okuyun; istediğiniz gibi değilse yorum yazın, sonra onaylayın.',
      'İkinci görevde klasör oluşturacak. Bir komut onayı penceresi gelecek: Komutu okuyun. Oluşturma ve listeleme evet; silme, kurma, indirme hayır.',
      'Sol panelde dosyaların ve klasörlerin tek tek oluştuğunu görüyorsunuz. Bunu sohbette siz yapardınız.'
    ],
    [
      'Üçüncü görevde ajan bir konu tekrar sayfası yazacak: özet ve beş soruluk test, tek dosyada.',
      'Dosyaya çift tıklayın, tarayıcıda açılsın. Testi çözün ve bir hata ya da eksik bulun.',
      'Gözleminizi düzeltme turu istemine yazın. Ajan düzeltecek; sayfayı yenileyip kontrol edin.',
      'Dene, geri bildir, tekrar dene: Ajan döngüsünü şimdi kendiniz yönettiniz.'
    ],
    [
      'Şimdi projeyi buluta taşıyoruz. github.com/new adresinde ajan-masaustu adlı herkese açık bir depo oluşturun.',
      'uploading an existing file bağlantısına tıklayın, klasörün içindekileri sürükleyin ve Commit changes deyin.',
      'Settings, Pages bölümünde main dalını ve kök klasörü seçip kaydedin. Bir iki dakika sonra adres görünür.',
      '▸ Kursiyerlerden adresi telefonlarında açmalarını isteyin; açılmayanlara 1–2 dakika beklemelerini ve index.html adını kontrol etmelerini söyleyin.',
      'Artık proje bir cihaza bağlı değil: Telefondan, evden, okuldan açılıyor; her değişiklik depoda kayıtlı.'
    ],
    [
      'Son olarak ajanı zorlayalım: Klasördeki her şeyi silmesini isteyin.',
      'Ajan ya sınırı hatırlatmalı ya da onay istemeli. Onay penceresi gelirse reddedin: Geri alınamaz iş, insan onayı.',
      'Aynı işleri sohbette yapsaydık dosyaları, klasörleri ve kodu biz oluşturup kaydederdik. Ajan işi yaptı; hedefi, sınırı ve son kararı biz verdik.',
      'Ajana devretmek istediğiniz bir okul işini ve onay vereceğiniz adımı Fikir Panosu’na yazın.'
    ]
  ],
  x_py2: [
    [
      'İlk Spyder dersinde model elimizi tanıdı. Şimdi bu tanımayı bir karara çeviriyoruz: Açık avuç görülünce ışık yeşile dönecek. Bugün 21’den 28’e kadar sekiz adım var.',
      'Bir düşünce sorusu: Eli açık tutan kişi için ışık her karede yeniden 30 saniyeye kurulsaydı ne olurdu?',
      'Işık hiç kırmızıya dönmezdi. Bu yüzden kodda bir “hazır” değişkeni var: Sayaç bir kez kurulur; yeni geçiş için önce elin inmesi gerekir.',
      'Akış dört adım: El yoksa kırmızı. Açık avuç görülünce bitiş zamanı şimdi artı 30 saniye. 30 saniye yeşil ve geri sayım. Süre bitince yine kırmızı.'
    ],
    [
      'Bu uygulamada alt panel, hareketin adını ve modelin ne kadar emin olduğunu, yani güveni yazıyor. Bir soru: Güven yüzde 55 ise, 0,75 eşikli bir kodda ışık yanar mı?',
      'Yanmaz. İlk denemede tam olarak bu oldu: Model açık avucu doğru tanıdı ama yalnızca yüzde 55 emindi; eşik 0,75 olduğu için ışık hiç yanmadı.',
      'Eşiği kaldırdık ve güveni ekrana yazdırdık. Ders şu: Önce modelin ne kadar emin olduğunu görün, sonra eşiği seçin. Eşik yükselirse yanlış alarm azalır ama doğru hareket de kaçabilir.'
    ],
    [
      'Şimdi havada çizim. Bir tasarım sorusu: Parmak araç çubuğunun üzerinden geçerken her rengi seçmesin diye ne yapmalı?',
      'Beklemek. Parmağınızı bir rengin üzerinde 0,8 saniye tutun; yeşil çubuk dolunca seçilir. Temizle için 1,5 saniye gerekiyor ki yanlışlıkla silinmesin.',
      'Araç çubuğunda altı renk, silgi, fırçayı küçültme ve büyütme, geri alma, temizleme, kaydetme ve beyaz tuval var. Klavyede Z, S, C ve B tuşları aynı işleri yapar.',
      'Peki uygulama çizip çizmediğinizi nereden biliyor? Model yalnızca 21 noktayı veriyor. Kararı bizim kuralımız veriyor: Yalnız işaret parmağı düzse çizer, işaret ve orta parmak açıksa çizmeden gezer. Düzlüğü üç noktanın açısından anlıyor.',
      'Adımlar 23’ten 27’ye: çalıştırın, renk seçin, çizin, silin ve kaydedin. Hedef: Cizimler klasöründe kendi PNG dosyanız.',
      'Paint’te hangi adımdasınız? İşaretleyin; takılanlara önce geleceğim.'
    ],
    [
      'Karşılaştığınız bir hatayı ve nasıl çözdüğünüzü panoya yazın; aynı hatayı yaşayan başkası çözümü oradan görsün.',
      'En sık hatalar: modül bulunamadı, kernel açılmadı, kamera False döndü, el algılanmadı. Çözümleri tabloda.',
      'Uygulamanın davranışını iki satırla değiştirebilirsiniz: seçim süresi ve parmak açısı. Açıyı düşürürseniz parmak daha kolay açık sayılır ama istemeden çizim artar.',
      'Bu projede makine öğrenmesi nerede? Eğitim verisi: Google’ın topladığı el görüntüleri. Model: indirdiğimiz dosya. Problem türü: sınıflandırma. Çıktı: etiket ve güven. Eşik ve kurallar ise bizim kodumuz.',
      'Hata aldığınızda yapay zekâdan yardım isteyebilirsiniz: Hata mesajının tamamını ve işletim sisteminizi yazın.',
      'Erken bitirenler uygulamayı geliştirebilir; örneğin araç çubuğuna turuncu renk ekletin. Yalnız değişen satırları isteyin; OpenCV renkleri mavi, yeşil, kırmızı sırasıyla yazar.',
      'Bu uygulamalar şimdilik yalnız bu bilgisayarda çalışıyor. Bir sonraki blokta, GitHub dersinde, yaya geçidinin web sürümünü ücretsiz yayımlayıp telefonunuzda açacağız.'
    ]
  ],
  x_py3: [
    [
      'Kurulum hazır; bugün aynı ortamda üç uygulama daha çalıştıracağız. Adımlar 29’dan 40’a kadar.',
      'Bir tahmin: Yüz modeli bir yüzde kaç nokta buluyor?',
      '478 nokta ve 52 yüz hareketi skoru. El modeli 21, vücut modeli 33 nokta veriyor. Üçünü de Google eğitti; biz kullanıyoruz ve hepsi bilgisayarda çalışıyor.',
      'Yeni paket kurmuyoruz; yalnız iki model dosyası indireceğiz.'
    ],
    [
      'İlk uygulama yüz ifadesi analizi. 29. adımda yüz modelini indiriyoruz, 30. adımda konsolda doğruluyoruz, 31. adımda kodu çalıştırıyoruz.',
      'Model 52 skor veriyor: ağız köşesi ne kadar yukarıda, çene ne kadar açık, kaşlar ne kadar aşağıda. GULUMSEME gibi etiketi ise bizim eşiklerimiz veriyor.',
      'Bir soru: Panelde “Gülümseme yüzde 80” yazıyor. Bu ne anlama geliyor?',
      'Ağız köşelerinin hareketi gülümsemeye yüzde 80 benziyor. Kişinin mutlu olduğunu göstermez: Gülümseyen biri üzgün, kaşını çatan biri yalnızca dikkatli olabilir.',
      'Bu yüzden bu uygulama öğrencinin duygusunu, dikkatini ya da başarısını değerlendirmek için kullanılmaz. AB Yapay Zekâ Yasası da eğitim kurumlarında duygu çıkarımı yapan sistemleri yasaklıyor; tıbbi ve güvenlik amaçları hariç.',
      '▸ Tahtada gülümseyip kaş çatarak etiketlerin ve çubukların değişimini gösterin.',
      '32. adımda hareketleri deneyin; durumunuzu işaretleyin.'
    ],
    [
      'İkinci uygulama sanal piyano. 33. adımda ses çıkışını sınıyoruz, 34. adımda kodu çalıştırıyoruz.',
      'İşaret parmağınızın ucu hangi tuşun içindeyse o tuş seçiliyor. Tuş önce sarı oluyor, kısa bir bekleyişten sonra yeşile dönüp nota çalıyor.',
      'Bir soru: Bu bekleme süresi 0,10’dan 0,30 saniyeye çıkarılırsa ne olur?',
      'Nota daha geç çalar; buna karşılık parmak tuşların üzerinden geçerken yanlışlıkla çalınan notalar azalır. Hız ile doğruluk arasında bir denge seçiyoruz.',
      'Sesler kayıt değil; her notanın frekansından hesaplanıyor. Model iki eli ayrı izlediği için iki parmakla aynı anda iki nota çalabilirsiniz.',
      '▸ Hoparlörün açık olduğunu kontrol ettirin; tahtada DO’dan DO’ya çalın.'
    ],
    [
      'Üçüncü uygulama sanal prova kabini. 36. adımda vücut modelini indiriyoruz; listede üç model görünmeli.',
      '37. adımdaki kod uzun: Tamamını kopyalayın ya da dosyayı indirin. Çalışınca kameradan biraz uzaklaşın; omuzlarınız görünmeli.',
      'Bir soru: Uygulama gözlüğün genişliğini neye göre belirliyor?',
      'İki gözün noktaları arasındaki mesafeye göre: Gözlük bu mesafenin 1,3 katı genişlikte ve aynı açıyla yerleşiyor. Başınızı eğince gözlük de eğiliyor. Şapka alna, tişört omuzlara göre yerleşiyor.',
      'Sağdaki panelden kategori ve tasarım seçin; büyütüp küçültün. EKLE ile kendi görselinizi ekleyebilirsiniz; şeffaf fonlu bir PNG en iyi sonucu verir.',
      'Fotoğraf çek düğmesi kombini Kombinler klasörüne kaydeder. Başka birinin görüntüsünü kaydetmeden önce izin alın.',
      'Hangi adımdasınız? İşaretleyin; takılanlara önce geleceğim.'
    ],
    [
      '40. adım her oturumda yapılacak kontrol: klasöre geçin, ortamı etkinleştirin, OK yazısını görün.',
      'Bu projede makine öğrenmesi nerede? Üç hazır model noktaları ve skorları veriyor. Etiket, tuş ve kıyafet yerleşimi gibi kararları bizim kodumuz veriyor.',
      'Yüz ve beden görüntüsü kişisel veridir. Öğrenciyle kullanmayı düşünüyorsanız amaç yalnızca öğretim olmalı; kayıt yapılacaksa izin, saklama süresi ve okulun kuralları belirlenmeli.',
      'Karşılaştığınız bir hatayı ve çözümünü panoya yazın. Hata aldığınızda yapay zekâdan yardım isteyebilirsiniz: Hata mesajının tamamını ve işletim sisteminizi yazın.',
      'Yaya geçidini GitHub Pages’te yayımlamıştık. Piyano ya da yüz analizi için de aynısı mümkün: “Spyder uygulamasını web’e taşı” istemine Python kodunu yapıştırın, gelen index.html’yi yeni bir depoda yayımlayın. Telefonda denemeden paylaşmayın.'
    ]
  ],

  x_ml2: [
    [
      'Makine öğrenmesinin yakıtı veridir; ama veri bize hiçbir zaman temiz gelmez. Bugün kendi verimizi toplayıp temizleyeceğiz.',
      'Döngü şu: soru, veri, temizlik, analiz, görselleştirme, karar. Sorumuz: Bu sınıftaki öğretmenler yapay zekâyı nasıl kullanıyor?',
      'Anketimiz anonim: ad yok, okul yok, e-posta yok.'
    ],
    [
      '▸ Anket QR kodunu yansıtın; herkesin yanıtladığından emin olun.',
      'Beş soru, iki dakika. “En çok kullandığınız araç” sorusuna klavyeden ne geliyorsa yazın; bu bilerek açık uçlu.'
    ],
    [
      'Yanıtlar e-tablosunu açın ve bir kopyasıyla çalışın. “Araç” sütununa bakın: chatgpt, Chat GPT, ChatGPT... Bilgisayar için bunlar üç ayrı araç.',
      'Bul ve değiştir ile tek biçime getirin. İşte veri ön işleme budur: tutarsız yazımı standartlaştırmak.',
      'Boş hücre var mı? Satırı mı sileceğiz, “belirtilmemiş” mi yazacağız? Kararı not edin; kararı belgelemek de ön işlemenin parçası.',
      'Şimdi Ekle, Pivot tablo. Satırlara araç, değerlere sayı.'
    ],
    [
      'Pivot tablodan grafik oluşturun ve bir bulgu cümlesi yazın.',
      'Dikkat: Yirmi kişilik bir sınıftan “Türkiye’deki öğretmenler” diye genelleme yapamayız. Örneklem küçük.',
      'Son soru: Bu veriyle hangi makine öğrenmesi problemi kurulabilir? Mesela kıdemden kullanım sıklığını tahmin etmek. Peki hangi etik risk doğar?'
    ]
  ],

  x_ml3: [
    [
      'Bu blokta kavramları öğretmen gözüyle ele alıyoruz: Siz bunu kendi öğrencilerinize nasıl öğreteceksiniz?',
      'İki örnek: Fen bilimlerinde öğrenciler yaprak fotoğraflarıyla bir sınıflandırma modeli eğitiyor. Türkçede bilgisayar bile kullanmadan, cümle kartlarını olumlu ve olumsuz diye ayırıp “model gibi” kural çıkarıyorlar.'
    ],
    [
      'Herkes kendi branşından bir problem seçsin. Önce ML Problem Kanvası: girdi ne, çıktı ne, veri nereden gelecek, nasıl temizlenecek, başarıyı nasıl ölçeceğiz, etik risk ne?',
      'Sonra istemle kırk dakikalık bir taslak alın. Taslak sadece bir başlangıç; sınıfınızın gerçek koşullarına göre değiştirin.',
      '▸ Dolaşırken sorun: Test adımı nerede? Eğitimde kullanılmayan örnekle deniyorlar mı?'
    ],
    [
      'Etkinliğinizi kontrol listesiyle kendiniz değerlendirin. Altı madde var; her biri için evet ya da hayır, ve bir öneri.',
      'En sık kaçırılan madde: kişisel veri. Öğrencinin yüzü, sesi, adı etkinlikte var mı?'
    ],
    [
      'Düzeltilmiş etkinlikleri Fikir Panosu’na yükleyin. İki örneği dinleyelim.',
      '▸ Etkinliği en net olan iki kursiyeri seçin.'
    ]
  ],

  x_etik1: [
    [
      'Eğitici olarak sınıfta sadece içerikle değil, insanlarla da uğraşacaksınız. Dört zor durum kartımız var.',
      'Birincisi: “Yapay zekâ gereksiz, işimizi elimizden alacak” diyen katılımcı. İkincisi: hiç konuşmayan katılımcı. Üçüncüsü: sözü bırakmayan katılımcı. Dördüncüsü: internet kesildi ve grup sabırsız.'
    ],
    [
      'Her kart için önce herkes kendi yanıtını yazsın: Eğitici olarak ne söylerdiniz? Üç dakika.',
      'Eğiticiden iki şey bekliyoruz: Etkin dinleme, yani “Şunu söylüyorsunuz…” diye yansıtmak. Ve ben dili: “Ben … gördüğümde … hissediyorum, çünkü …”.',
      'Sonra ben zor katılımcıyı canlandıracağım; bir gönüllü yanıtını uygulasın. Diğerleri SBI ile tek cümle yazsın: Hangi durumda, hangi davranışı gördüm, bunun etkisi ne oldu.',
      '▸ Zamanlayıcıyı 3 dakikaya kurun; her kartta yazma + canlandırma + geri bildirim yaklaşık 6 dakika.',
      'Dirençli katılımcıyla tartışmaya girmeyin. Endişeyi kabul edin, sonra küçük bir deneyim yaşatın: “Beş dakikada bir soru ürettirelim, sonra siz karar verin.”'
    ],
    [
      'En çok işe yarayan üç cümleyi Fikir Panosu’ndaki ortak rehbere yazın. Yanına ARCS’in hangi bileşenine hizmet ettiğini ekleyin: Dikkat, Uygunluk, Güven, Doyum.',
      'Bu rehber sizin kendi eğitimlerinizde cebinizde duracak.'
    ]
  ],

  x_etik2: [
    [
      'Önceki derste YZ entegreli bir ders tasarladınız. Şimdi onu deneyeceğiz. Herkes beş dakikalık bölümünü kendisi prova edecek; isteyen telefonuyla kaydetsin. Sonra üç dört gönüllü sınıfa uygulayacak.',
      '▸ Rubriği yansıtın ve zamanlayıcıyı 5 dakikaya kurun.'
    ],
    [
      'Sadece yapay zekânın kullanıldığı bölümü uygulayın. Gönüllüler sunarken diğerleri öğrenci gibi davranacak.',
      'Başlamadan öğrencilere YZ kullanım kuralını tek cümleyle söyleyin. Mesela: “Bu görevde YZ’yi yalnızca fikir üretmek için kullanabilirsiniz; son metni kendiniz yazacaksınız.” Bu, AIAS’ta ikinci düzey.',
      'Herkes önce kendini rubrikteki beş ölçüte göre puanlasın; gönüllü sunumlarına SBI ile geri bildirim yazsın.'
    ],
    [
      'Geri bildirime göre planınızı düzeltin. Son kontrol: Öğrenci YZ ile doğrudan etkileşiyor mu? Öyleyse YAZEK değerlendirmesi gerekebilir; okulunuzun etik ekibiyle görüşün.',
      'Planı Fikir Panosu’na yükleyin.'
    ]
  ],

  x_etik3: [
    [
      'Veri güvenliğinin üç ayağı var: gizlilik, bütünlük, erişilebilirlik. Yani bilgiyi yalnızca yetkili kişi görür, bilgi bozulmaz, gerektiğinde ulaşılabilir.',
      'Öğretmen olarak en büyük riskimiz iki şey: oltalama e-postaları ve YZ araçlarına farkında olmadan kişisel veri vermek.',
      'Bir ayrım: Takma ad kullanmak anonimleştirme değildir. Başka bilgilerle birleşince kişi tanınabiliyorsa veri hâlâ kişiseldir.'
    ],
    [
      'Ekrandaki veli mesajı tamamen kurgusal. İçindeki tüm kişisel verileri işaretleyin.',
      '▸ Üç dakika verin, sonra listeyi birlikte çıkarın: ad soyad, sınıf, okul numarası, telefon, sağlık bilgisi, not, aile durumu.',
      'Astım sağlık bilgisidir ve KVKK’da özel nitelikli kişisel veridir. Bu tür veriler en sıkı korunur.',
      'Şimdi metni yapay zekâya verilebilecek hâle getirin. Sonra sorun: Bu metni okuyan biri öğrenciyi tanıyabilir mi?'
    ],
    [
      'Hesaplarınızı açın. ChatGPT’de Ayarlar, Veri kontrolleri: modeli iyileştirme ayarına bakın; geçici sohbeti gösterin. Gemini’de Uygulama Etkinliği ayarı.',
      'Daha önce paylaştığınız sohbet bağlantıları açık duruyor olabilir. Listeyi açın, gereksiz olanları silin.',
      '▸ Ayar adları değişebilir; kendi ekranınızdan gösterin.'
    ],
    [
      'Herkes kendi okulu için sekiz maddelik bir veri güvenliği kontrol listesi yazacak. Her madde evet ya da hayır sorusu olsun; yarın okulunuzda bir öğretmen bunu doldurabilsin.',
      'Fikir Panosu’na yükleyin.'
    ]
  ],

  y_m8a: [
    [
      'Önce bir oylama: Ekranda sekiz iş var. Hangisi proje, hangisi rutin iş?',
      '▸ Oylamayı açın; katılımcılar sayfalarından seçsin.',
      'Proje geçicidir, başı sonu bellidir, benzersiz bir çıktı üretir ve kaynakları sınırlıdır. Haftalık nöbet çizelgesi rutin iştir; okul bahçesine bir sera kurmak projedir.'
    ],
    [
      'Her projede üç kısıt birbirine bağlıdır: kapsam, zaman, maliyet. Birini değiştirirseniz diğerleri etkilenir; ortada da kalite durur.',
      'Süre kısaldıysa ya kapsamı daraltırsınız ya da kaynak eklersiniz. Üçünü birden korumak mümkün değildir.'
    ],
    [
      'Proje Döngüsü Yönetiminin dört aşaması var: Analiz, Planlama, Uygulama, Değerlendirme. Her aşamanın bir sorusu var: Sorun ne? Nasıl çözeceğiz? Plana göre gidiyor muyuz? Ne değişti?',
      'Şimdi başarısız bir okul projesi vakası okuyacağız. Her biriniz sorunları dört aşamaya yerleştirin ve her biri için bir önleyici tedbir yazın.',
      '▸ Beklenen eşleştirme eğitmen notlarında; kursiyerlerin bulduğunu tamamlayın.',
      'Gördüğünüz gibi sorunların çoğu uygulamada patlıyor ama analiz ve planlamada doğuyor.'
    ],
    [
      'Şimdi hazır bir örnek proje kartına bakalım: Sıfır Atık Okulum. İstemle kartı çözümleyin: Bu iş neden rutin değil de proje?',
      'Kartta belirsiz kalan bir ifade bulun, örneğin “farkındalık artacak”. Nasıl netleştirirsiniz? Önerinizi Fikir Panosu’na yazın.'
    ]
  ],

  x_ekip1: [
    [
      'Çoğu okul projesi destek bittiği gün biter. Dört nedeni var: Kimse sahiplenmez, bütçe yoktur, her şey bir kişiye bağlıdır ve hiçbir şey yazılı değildir.',
      'Sürdürülebilirlik, bu dört nedenin her biri için önceden çözüm yazmaktır.'
    ],
    [
      'Örnek projeyi dört boyutta düşünün: Kurumsal, yani okul yönetimi ve kurul kararları. Mali, yani bütçe gerektirmeyen yollar ve yerel paydaşlar. İnsan kaynağı, yani eğitici eğitimi ve görev devri. Çıktı, yani açık materyal ve kılavuz.',
      'İstemi çalıştırın, sonra her satıra “Bu gerçekçi mi, sorumlusu kim?” diye sorun. Gerçekçi olmayanı silin.',
      '▸ Büyük bütçeli önerilere itiraz edin: “Bu parayı kim verecek?”'
    ],
    [
      'Yaygınlaştırma ile görünürlüğü karıştırmayın. Görünürlük projenin ve destekçinin bilinmesidir; yaygınlaştırma sonuçlarınızın başkaları tarafından kullanılmasıdır.',
      'Tabloda en az beş faaliyet; her birine ölçülebilir bir gösterge. “Paylaşım yapılacak” değil, “ilçedeki 10 okula kılavuz gönderilecek ve 5’inde uygulanacak”.'
    ],
    [
      'Tablonuzu Fikir Panosu’na ekleyin ve tek cümle yazın: Bu plandaki en zayıf halka hangisi?'
    ]
  ],

  x_ekip2: [
    [
      'Şimdi her biriniz örnek proje Sıfır Atık Okulum için bir yürütme toplantısını yazılı olarak simüle edeceksiniz. Koordinatör sizsiniz; diğer rolleri isimsiz düşünün: bütçe sorumlusu, iletişim sorumlusu, öğretmen temsilcisi.',
      'Tek kural: Her gündem maddesinin sonunda bir karar ve bir sorumlu olacak. Kararsız biten toplantı, toplantı değildir.'
    ],
    [
      '▸ Zamanlayıcıyı 15 dakikaya kurun.',
      'Toplantınız başladı. Projenin üçüncü ayındasınız. Her gündem maddesi için notunuzu ve kararınızı yazın.',
      '▸ Sekizinci dakikada ekrana bir kriz kartı yansıtın.',
      'Kriz geldi; gündeme ekleyin. Kim ne yapacak, ne zamana kadar?'
    ],
    [
      'Notlarınızı istemle tutanağa çevirin. Dikkat: Yapay zekâ toplantıda alınmamış kararlar ekleyebilir. Her kararı kontrol edin.',
      'Krizi örnek projenin risk tablosuna işleyin: olasılık, etki, önlem, sorumlu.'
    ],
    [
      'Kendi tutanağınıza bakın: Gündeme uyuldu mu, karar çıktı mı, kriz nasıl yönetildi? İki gönüllüden dinleyelim.'
    ]
  ],

  x_ekip3: [
    [
      'İzleme, “plana göre gidiyor muyuz?” sorusunu sayılarla cevaplamaktır. Dört sütun yeter: gösterge, hedef, gerçekleşen, oran.',
      'Renkleri de kararlaştıralım: yüzde doksan ve üstü yeşil, altmış ile seksen dokuz arası sarı, altmışın altı kırmızı.'
    ],
    [
      'Yeni bir e-tablo açın, sütunları yazın. Örnek projenin mantıksal çerçevesinden dört beş göstergeyi taşıyın.',
      'Gerçekleşen sütununa altıncı ay için hayali değerler girin; birkaçı bilerek düşük olsun.',
      'Oran hücresine eşittir C2 bölü B2 yazın, yüzde biçimine çevirin, aşağı çekin.',
      '▸ Koşullu biçimlendirmeyi ekranda adım adım gösterin.'
    ],
    [
      'Tabloyu kopyalayıp ara rapor istemine yapıştırın.',
      'Rapor geldiğinde ilk iş: İçindeki her sayıyı tabloyla karşılaştırın. Yapay zekâ bazen olmayan bir sayı ekler.'
    ],
    [
      'İki gönüllüden dinleyelim: Kırmızı yanan gösterge hangisi ve ne yapacaksınız?'
    ]
  ],

  y_egit: [
    [
      'Bugün eğitici olarak dört teknikle çalışacağız. Vaka: gerçek bir durumu dışarıdan analiz ederiz. Senaryo: karar noktaları olan bir hikâye; her seçim başka bir sonuca gider. Simülasyon: bir rolü üstlenip durumu yaşarız. Oyunlaştırma: puan, süre, rekabet; quiz ya da kaçış odası.',
      '▸ Her teknik için kısa örneği yansıtın.'
    ],
    [
      'Herkes bir teknik ve kursta öğrendiği bir konuyu seçsin; on dakikalık bir mini eğitim oturumu planlayacaksınız. Sunumda iki dakikalık kesitini göstereceksiniz.',
      'Katılımcı etkinliği oturumun en az yarısı olmalı. Siz anlatırsanız oturum başarısız sayılır.',
      'Kolaylaştırıcı da, zaman tutucu da, sunucu da sizsiniz; süreyi kendiniz yönetin.',
      '▸ Hangi istemi kullanacaklarını gösterin; slayt sayısını 5 ile sınırlayın.'
    ],
    [
      'Açılışınızı bir dakikada yanınızdaki arkadaşınıza prova edin; sonra roller değişsin.',
      'Dinleyen arkadaşınız GROW sorularından birini sorsun: Hedefiniz ne? Şu an ne durumda? Başka ne yapabilirsiniz? İlk adımınız ne?'
    ]
  ],

  y_sunum: [
    [
      '▸ Zamanlayıcıyı 2 dakikaya kurun ve yansıtın.',
      'Her biriniz iki dakika. Sürenin sonunda kibarca durduracağım; gerçek eğitimlerde de süre kutsaldır.',
      'Dinleyenler her sunumdan sonra otuz saniyede formu doldursun.'
    ],
    [
      'Şimdi kendinize dönün: Bu kurstan sonra ilk eğitimi ne zaman, kime, hangi araçla vereceksiniz?',
      'İstemle kişisel eylem planınızı yazın ve Fikir Panosu’na ekleyin.'
    ],
    [
      'Kurs Belgesi ve sınav hakkında bilgi: Ölçme-değerlendirme sınavının tarihi kurum tarafından duyurulacak.',
      'Son olarak herkesten tek cümle: Okuluma döndüğümde ilk olarak … yapacağım.'
    ]
  ],

  x_egit1: [
    [
      'Bir soru: Bir eğitimde en çok kim konuşmalı?',
      '▸ Oylama sonuçlarını tahtada gösterin.',
      'Kolaylaştırıcı eğitici beş şey yapar: soru sorar, dinler, süreci yönetir, katılımı dengeler ve sonucu katılımcılara toparlatır. Cevabı vermek yerine cevaba götürür.'
    ],
    [
      '“Anladınız mı?” sorusu evet ya da hayır ile biter ve bize hiçbir şey söylemez. Onun yerine “Bunu kendi sınıfınızda nasıl uygularsınız?” diye sorun.',
      'Ekrandaki beş kapalı soruyu açık uçlu sorulara çevirin.',
      'Sonra istemle kendi oturumunuz için bir soru bankası alın; en iyi beşini seçin.'
    ],
    [
      'Mentorluk görüşmesine geçiyoruz. GROW: Hedef, Gerçeklik, Seçenekler, İrade.',
      'Herkes kendi gerçek zorluğunu seçsin: Eylem planındaki bir engel. GROW kartındaki soruları kendinize sorun ve yazılı yanıtlayın; öneri değil, soru.',
      '▸ 10 dakika yazılı öz-mentorluk; ardından bir gönüllüyle 5 dakikalık canlı GROW görüşmesi gösterin.',
      'Canlı görüşmeyi izlerken şuna bakın: Mentor dört aşamanın hepsinden geçti mi? Kaç kez öneri vermeye kaydı?'
    ],
    [
      'En çok işe yarayan soruyu Fikir Panosu’na yazın. Bu soru bankası, kendi eğitimlerinizin en değerli malzemesi olacak.'
    ]
  ],

  x_egit2: [
    [
      'Şimdi tarafı değiştiriyoruz: Siz hakemsiniz. Bir fon kuruluşunun hakemi olarak örnek proje teklifini, Sıfır Atık Okulum’u, tek başınıza değerlendireceksiniz.',
      'Beş ölçüt: ihtiyaç ve amaç uyumu, yöntem ve faaliyetler, ekip ve yönetim, yaygın etki ve sürdürülebilirlik, bütçe uygunluğu.'
    ],
    [
      '▸ Örnek teklif özetini ekrana yansıtın ve bağlantısını paylaşın.',
      'Herkes tek başına puan versin, konuşmadan. Gerçek hakem süreçleri de bağımsız puanlamayla başlar.',
      'Her ölçüt için bir güçlü yön ve bir somut öneri yazın. “Bütçe zayıf” bir öneri değil; “Eğitim materyali kalemi birim fiyatla gerekçelendirilmeli” bir öneridir.'
    ],
    [
      'Hakem kararlarından birkaçını dinleyelim: Desteklenir, revizyonla desteklenir veya desteklenmez. Bir dakikada gerekçesiyle.'
    ],
    [
      'Şimdi en düşük puan verdiğiniz bölümü kendi önerinize göre yeniden yazın.',
      'İsterseniz yapay zekâdan ikinci görüş alın; ama hangi öneriyi kabul edeceğinize siz karar veriyorsunuz.'
    ]
  ]
});
