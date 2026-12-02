/* Katılımcı sayfasına özel içerik: giriş, hazırlık ve katılımcı adımları.
   dersler[id].adimlar  → eğitmen adımlarının yerine katılımcıya gösterilecek adımlar
   dersler[id].gizliIstem → katılımcıya gösterilmeyecek istemlerin sırası (0'dan başlar)
   dersler[id].ek / urun → katılımcıya özel ek bilgi / ürün metni */
window.KURS = window.KURS || {};
window.KURS.katilimci = {
  giris: 'Bu sayfada eğitimin akışını gün gün takip edebilir, derste kullanacağımız hazır istemleri tek tıkla kopyalayabilir ve dosyaları indirebilirsiniz. Eğitmeninizin yönlendirmesiyle ilerleyin; her dersin sonunda “Tamamladım” kutusunu işaretleyip kendi notlarınızı alabilirsiniz.',
  hazirlik: [
    'Kişisel bir <strong>Google hesabı</strong> (Gemini ve Beceriler, NotebookLM, Google AI Studio, E-Tablolar, Formlar, Sites, Teachable Machine’i Drive’a kaydetme). Okul hesaplarında bazı özellikler kapalı olabilir.',
    'Bir <strong>Microsoft hesabı</strong> (Copilot, Designer, Clipchamp).',
    '<strong>Canva</strong> hesabı (öğretmenseniz Canva Eğitim için önceden başvurun; doğrulama birkaç gün sürebilir).',
    '<strong>ChatGPT</strong> ve <strong>Padlet</strong> hesabı; isteğe bağlı Napkin AI, ElevenLabs, Suno, HeyGen ve Adobe Express (çoğu “Google ile giriş” destekler).',
    'Kendi branşınızdan bir konu/kazanım ve varsa kulaklık getirin.',
    '<strong>Öğrenci adı, numarası, notu veya fotoğrafı içeren hiçbir dosya getirmeyin ve hiçbir yapay zekâ aracına yazmayın.</strong>'
  ],
  dersler: {
    g2s3: {
      adimlar: [
        'Grubunuzla bir bilgisayara “elmayı armuttan ayırmayı” öğretecek kuralları yazın; eğitmenin göstereceği örneklerle kurallarınızı sınayın.',
        '<a href="araclar/kartlar.html#ml" target="_blank" rel="noopener">ML senaryo kartlarını</a> dört sütuna yerleştirin: Sınıflandırma · Regresyon · Kümeleme · Pekiştirmeli öğrenme.',
        'Her kart için “denetimli mi, denetimsiz mi?” sorusunu yanıtlayın.',
        'Sınıf tartışmasında cevaplarınızı karşılaştırın; isterseniz “Cevap anahtarımı kontrol et” istemini kullanın.',
        '<a href="https://quickdraw.withgoogle.com" target="_blank" rel="noopener">Quick, Draw!</a> ile 6 çizim yapın: Model hangisini tanıyamadı, neden olabilir?',
        '<a href="araclar/kartlar.html#mlk" target="_blank" rel="noopener">ML Problem Kanvası</a>’nı grup temanızda doldurun ve fotoğrafını Padlet’e yükleyin.'
      ]
    },
    g2s8: {
      adimlar: [
        '<strong>Nöron hesabı:</strong> Girdiler güneşli (1/0), rüzgârlı (1/0), hafta sonu (1/0); ağırlıklar +2, −3, +2; eşik 2. Dört farklı durum için toplamı hesaplayıp “Git / Gitme” kararını yazın.',
        'Eğitmenin değiştirdiği ağırlıkla hesabı tekrarlayın: Hangi karar değişti?',
        '<a href="https://playground.tensorflow.org" target="_blank" rel="noopener">playground.tensorflow.org</a> → Problem type: Classification.',
        '<strong>Görev 1:</strong> Veri = Gaussian; tüm gizli katmanları silin → ▶. Çözülüyor mu? Neden?',
        '<strong>Görev 2:</strong> Veri = Circle; önce gizli katmansız, sonra 1 gizli katman ve 4 nöronla deneyin. Test kaybı nasıl değişti?',
        '<strong>Görev 3:</strong> Veri = Exclusive or (XOR); en az kaç nöronla çözebildiniz?',
        '<strong>Görev 4:</strong> Veri = Spiral; katman ve nöron ekleyin. Öğrenme oranını 3 ve 0,003 yapın: Her birinde ne gözlediniz?',
        '<strong>Görev 5:</strong> Noise = 50, “Show test data” işaretli, büyük bir ağla uzun süre eğitin. Eğitim ve test kaybı nasıl davranıyor? Regularization = L2 deneyin.',
        'Her görev için bulgunuzu tek cümleyle Padlet’e yazın.'
      ]
    },
    g3s2: {
      adimlar: [
        'Eğitmenin üç demosunu izleyin (sohbet botu, otomasyon, ajan benzeri araştırma). Her biri için not alın: Ne başlattı? Kararı kim verdi? Hangi araç kullanıldı?',
        'İsterseniz “Ajan benzeri araştırma” istemini Gemini veya ChatGPT’nin Derin Araştırma özelliğiyle kendiniz deneyin.',
        '<a href="araclar/kartlar.html#ajan" target="_blank" rel="noopener">Ajan senaryo kartlarını</a> dört gruba ayırın: Sohbet botu · Otomasyon · Ajan · YZ’ye uygun değil.',
        '“Ajan” dediğiniz her kart için yazın: Hangi adımdan önce insan onayı şart?',
        'Grubunuzun temasında bir “ajan fırsatı” belirleyip Padlet’e yazın.'
      ]
    },
    g3s6: {
      adimlar: [
        '“Kişisel veri ön kontrol listesi” istemiyle başlangıç listenizi oluşturun.',
        'Grubunuza verilen iki <a href="araclar/kartlar.html#etik" target="_blank" rel="noopener">etik vaka kartını</a> okuyun. Her vaka için yazın: Sorun ne? Hangi ilke veya mevzuat (KVKK, MEB YZ etik ilkeleri, FSEK)? Doğru davranış ne olmalıydı?',
        'Önce kendi analizinizi yazın; sonra isterseniz “Vaka analizi” istemiyle karşılaştırın.',
        'Vakanızı 2 dakikada sınıfa anlatın.',
        'Kullandığınız bir görsel aracının resmî kullanım koşullarını açın: Çıktı kime ait, ticari kullanım ve atıf koşulları ne?',
        'Sınıfın ortak “Okulumuzda YZ Kullanım Etik Kontrol Listesi”ne Padlet’te en az bir madde ekleyin.'
      ]
    },
    g3s8: {
      adimlar: [
        'Mentimeter sorusunu yanıtlayın: Katıldığınız en iyi ve en kötü hizmet içi eğitim neydi, neden?',
        'Çiftinizle bir konu seçin: kendi branşınızdan bir ders veya ilinizde vereceğiniz 50 dakikalık bir YZ eğitim oturumu.',
        'Öğrencinin/katılımcının YZ kullanım düzeyini AIAS ölçeğinden seçin (1 YZ yok · 2 YZ ile planlama · 3 YZ ile iş birliği · 4 Tam YZ · 5 YZ ile keşif).',
        'Uygun istemle (“Yetişkin eğitimi oturum planı” veya “SAMR + AIAS ile ders”) taslak alın; süreleri ve koşulları kendinize göre düzenleyin. YAZEK etik beyanı gerekir mi, not edin.',
        '“ARCS denetimi” istemiyle planınızı gözden geçirin.',
        'Planınızı başka bir çiftle değiştirip SBI modeliyle (Durum – Davranış – Etki) bir geri bildirim yazın.',
        'Planınızı Padlet’e ekleyin; son gün mini eğitim oturumunuzun temeli olabilir.'
      ]
    },
    g4s1: {
      adimlar: [
        'Eğitmenin okuyacağı 10 işi “proje” veya “rutin iş” olarak oylayın.',
        'Aşağıdaki vakayı okuyun. Sorunları yapışkan notlara yazıp Analiz – Planlama – Uygulama – Değerlendirme tablosuna yerleştirin; her sorun için bir önleyici tedbir yazın.',
        'Analizinizi “Vakayı PDY’ye göre sınıflandır” istemiyle karşılaştırın: YZ neyi farklı gördü?',
        '“Tema → proje fikri” istemiyle 3 fikir üretip birini seçin; Padlet’e çalışma başlığı, hedef kitle ve sorunu yazın.'
      ],
      gizliIstem: [2],
      ek: '<div class="bilgi"><strong>Vaka: Başarısız Okul Projesi</strong><br>“Bir ortaokul, ‘Akıllı Sera’ projesi için kalkınma ajansına başvurdu ve destek aldı. İhtiyaç analizi yapılmamış, öğrencilerin ilgisi ölçülmemişti. Bütçede sera bakımı ve elektrik giderleri yoktu. Faaliyetlerin sorumluları yazılmamıştı. Proje koordinatörü ikinci ayda başka okula atandı ve yerine kimse belirlenmedi. Sensörler üç ay geç geldi; takvimde hiç tampon süre yoktu. Göstergeler ‘farkındalık artacak’ gibi ölçülemez ifadelerdi. Ara rapor yazılmadı. Proje bitince sera kullanılmadı ve bir yıl sonra söküldü.”</div>'
    },
    g4s2: {
      adimlar: [
        'Eğitmenin yönlendirdiği uzman grubuna geçin: TÜBİTAK · TEKNOFEST · Kalkınma Ajansı · Erasmus+.',
        'Kurumunuzun güncel çağrı/rehber PDF’ini NotebookLM’e yükleyin ve “Çağrı analiz kartı” istemini çalıştırın.',
        'Atıflara tıklayarak her bilgiyi belgede doğrulayın ve kartı doldurun: program adı/kodu, amaç, kim başvurabilir, ortaklık şartı, destek türü ve üst limit, süre, son başvuru, değerlendirme ölçütleri, belgeler, başvuru kanalı.',
        'Ana proje grubunuza dönüp kendi fonunuzu 3 dakikada anlatın.',
        'Proje grubu olarak en uygun fonu seçin; “Uygunluk kontrolü” istemiyle kontrol edip kararınızı gerekçesiyle Padlet’e yazın.'
      ]
    },
    g5s3: {
      adimlar: [
        'Eğitmenin başlattığı quiz’e telefonunuzdan katılın.',
        'Mini eğitim oturumunuz için bir teknik seçin: vaka, dallanan senaryo, simülasyon, quiz veya dijital kaçış odası.',
        'Uygun istemi çalıştırıp taslağı kendi konunuza göre düzenleyin.',
        'Quiz seçtiyseniz tabloyu Kahoot (elektronik tablodan içe aktarma) veya Wordwall’a aktarın.',
        'Kolaylaştırma planınızı yazın: Hangi soruları soracaksınız, süreyi nasıl yöneteceksiniz, sessiz katılımcıyı nasıl dahil edeceksiniz?',
        'Grubunuzun etkinliğini 2 dakikada sınıfa anlatın.'
      ]
    },
    g5s5: {
      adimlar: [
        'Sunum sırasını ve süreleri kontrol edin: 8 dk proje teklifi + 10 dk mini eğitim oturumu + 2 dk soru.',
        'Diğer grupların mini eğitim oturumlarına katılımcı olarak katılın.',
        'Her sunumdan sonra QR koddaki akran değerlendirme formunu doldurun.',
        'Gözlem notlarınızı “SBI geri bildirime dönüştür” istemiyle yapıcı bir geri bildirime çevirin.'
      ],
      gizliIstem: [0]
    },
    g5s6: {
      adimlar: [
        'Grup 3 ve Grup 4’ün sunumlarını dinleyin; akran değerlendirme formunu doldurun.',
        '“Eğitici eylem planı” istemiyle ilinizde önümüzdeki 3 ayda vereceğiniz eğitimleri planlayın ve portfolyonuza ekleyin.',
        'Padlet’e “Bu kurstan ilime götüreceğim tek şey…” cümlesini yazın.'
      ]
    },
    g5s7: {
      adimlar: [
        'Sınav 50 sorudan oluşur; sorular 5 seçeneklidir ve her soru 2 puandır. 100 üzerinden 50 ve üzeri alanlar başarılı sayılır ve “Kurs Belgesi” alır.',
        'Sınav kâğıt üzerinde veya eğitmenin paylaşacağı Google Formlar bağlantısıyla yapılır; telefonlar kapalı olur.',
        'Sınavdan sonra anonim kurs değerlendirme anketini doldurun.'
      ],
      gizliIstem: [0, 1],
      urun: 'Sınav ve kurs değerlendirme anketi.'
    }
  }
};
