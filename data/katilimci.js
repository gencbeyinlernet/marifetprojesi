/* Katılımcı sayfasına özel içerik: giriş, hazırlık ve katılımcı adımları.
   dersler[id].adimlar  → eğitmen adımlarının yerine katılımcıya gösterilecek adımlar
   dersler[id].gizliIstem → katılımcıya gösterilmeyecek istemlerin sırası (0'dan başlar)
   dersler[id].ek / urun → katılımcıya özel ek bilgi / ürün metni */
window.KURS = window.KURS || {};
window.KURS.katilimci = {
  giris: 'Dersleri bu sayfadan canlı takip edersiniz. Eğitmeniniz dersi başlattığında sunum ekranınıza gelir ve tahtayla birlikte ilerler; uygulama adımları, kopyalanabilir istemler, indirilecek dosyalar ve oylamalar sunumun içindedir. Bir dersin içeriği, eğitmen dersi başlatmadan görünmez.',
  /* Kursa Hazırlık sayfası (katilimci.html#/hazirlik). Araçların hangi gün kullanılacağı çizelgeden otomatik hesaplanır.
     hesaplar: hesap → araclar.js'deki 'hesap' alanına uyan araçlar (hesap: düzenli ifade) ve/veya araclar listesi
     kurulum: kendi bilgisayarına kurulacak programlar · getir: yanınızda getirin / dikkat */
  hesaplar: [
    { ad: 'Google hesabı (kişisel)', hesap: '^Google( \\(|$)', araclar: ['teachable'], url: 'https://accounts.google.com/signup', not: 'Kişisel bir Gmail hesabı önerilir: Google Antigravity 18 yaş üstü kişisel hesap ister, okul (kurum) hesaplarında bazı özellikler kapalı olabilir.' },
    { ad: 'Microsoft hesabı', hesap: '^Microsoft$', url: 'https://signup.live.com', not: 'Outlook ya da Hotmail adresiniz varsa o da bir Microsoft hesabıdır.' },
    { ad: 'ChatGPT hesabı', araclar: ['chatgpt', 'codex'], url: 'https://chatgpt.com', not: 'E-posta ya da Google hesabıyla açılır; ücretsiz plan yeterlidir.' },
    { ad: 'Canva hesabı', araclar: ['canva'], url: 'https://www.canva.com/education/', not: 'Öğretmenseniz <strong>Canva Eğitim</strong>’e önceden başvurun; öğretmenlik doğrulaması birkaç gün sürebilir. Beklerken ücretsiz planla çalışabilirsiniz.' },
    { ad: 'GitHub hesabı', araclar: ['github'], url: 'https://github.com/signup', not: 'E-posta doğrulama koduyla açılır. Derste web sayfası yayımlayacağız; hesabınız hazır gelirse zaman kazanırsınız.' }
  ],
  kurulum: [
    { arac: 'antigravity', not: 'Google’ın yapay zekâ ajanlı kod editörü (Windows, macOS, Linux). Kurduktan sonra kişisel Google hesabınızla bir kez giriş yapın.' },
    { arac: 'orange', indir: 'https://orangedatamining.com/download/', not: 'Ücretsiz, açık kaynak veri analizi programı. Kurduktan sonra bir kez açıp kapatın.' },
    { arac: 'spyder', rehber: 'dosyalar/spyder-proje/index.html', not: 'Python kod editörü. Kurulum ilk derste adım adım birlikte yapılır; önceden kurmak isterseniz kılavuzun kurulum bölümünü izleyin.' }
  ],
  getir: [
    'Kendi branşınızdan bir konu ya da kazanım (uygulamalarda kullanacaksınız).',
    'Telefonunuz: Derslere bu sayfadan, tahtadaki QR kodla katılırsınız.',
    'Varsa kulaklık (ses ve video uygulamaları için).',
    '<strong>Öğrenci adı, numarası, notu veya fotoğrafı içeren hiçbir dosya getirmeyin ve hiçbir yapay zekâ aracına yazmayın.</strong>'
  ],
  dersler: {
    x_aj1: {
      adimlar: [
        'Açılış testinde “Hangisi bir ajan işidir?” sorusunu cevaplayın.',
        'Kendi branşınızdan bir işi beş satırla defterinize yazın: <strong>Hedef · Girdi · Çıktı · Sınır · Onay</strong>.',
        'Claude ve ChatGPT araçlarının her biri için tek satır not alın: Okulda hangi işimde kullanırım?',
        'Bu kurs sitesini telefonunuzdan açın: Aynı içerik her cihazda.',
        'Fikir Panosu’na buluta taşımak istediğiniz bir okul projesini yazın.'
      ]
    },
    x_pg: {
      adimlar: [
        '<a href="https://playground.tensorflow.org" target="_blank" rel="noopener">playground.tensorflow.org</a> adresini açın (hesap ve kurulum gerekmez). <strong>DATA</strong> bölümünde <strong>iki kümeden</strong> oluşan veri setini (Gaussian) seçin.',
        '<strong>HIDDEN LAYERS</strong> yanındaki <strong>−</strong> ile gizli katmanların hepsini kaldırın, <strong>▶</strong> ile çalıştırın. Düz bir sınır yetiyor mu?',
        '<strong>Daire</strong> (Circle) veri setini seçin, <strong>↺</strong> ile sıfırlayıp çalıştırın. Sonra <strong>+</strong> ile 1 gizli katman ekleyin, katmanın üstündeki + ile nöronu 4’e çıkarıp yeniden çalıştırın.',
        '<strong>Sarmal</strong> (Spiral) veri setini seçin. Önce 1 katman × 4 nöronla deneyin; sonra <strong>6 katman × 8 nöron</strong> yapın (Tanh, öğrenme oranı 0.03). Sarmal yavaş öğrenir: zemin sarmala oturana kadar çalıştırın; birkaç bin epoch sürebilir.',
        'Ezber testi: <strong>Ratio of training to test data</strong>’yı %10’a indirin, <strong>Noise</strong>’u 25 yapın, ↺ ile sıfırlayıp çalıştırın. <strong>Training loss</strong> ile <strong>Test loss</strong>’u karşılaştırın; <strong>Show test data</strong>’yı işaretleyip yanlış taraftaki test noktalarını bulun.',
        'Sarmalı çözen ayarınızı (katman × nöron, epoch, test kaybı) Fikir Panosu’na yazın.'
      ]
    },
    g2s8: {
      adimlar: [
        '<a href="dosyalar/sinir-agi-egitimi/index.html" target="_blank" rel="noopener">Hata yaparak öğrenme simülasyonu</a> sayfasını açın. Gerçek etiket: <strong>KEDİ</strong>.',
        '<strong>Epoch 0</strong>’da modelin tahminine ve <strong>Loss</strong> değerine bakın: Tahmin doğru mu?',
        '<strong>Modeli eğit (+1 Epoch)</strong> düğmesine 5 kez basın. Her turda dört adımın sırayla yandığını izleyin.',
        'Tahmin hangi turda KEDİ’ye döndü? Loss her turda aynı miktarda mı azalıyor?',
        'Gerçek etiketi <strong>KÖPEK</strong> yapın, modeli yeniden eğitin ve grafiği karşılaştırın.',
        'Gözleminizi tek cümleyle Fikir Panosu’na yazın.'
      ]
    },
    g3s2: {
      adimlar: [
        'Eğitmenin gösterdiği beş gerçek vakayı (Claude’un ücretli ajan araçları) izleyin; <strong>bu bölümde uygulama yok</strong>. Her vaka için üç not alın: Hedef ne? · Hangi araçları kullandı? · İnsan nerede devreye girdi?',
        'Claude Code + Cowork ile ChatGPT Codex karşılaştırmasını izleyin (<strong>uygulama yok</strong>). Projeler, zamanlanmış görevler, site oluşturma ve buluttan çalışma satırlarının her biri için not alın: “Okulda bunu ne için kullanırdım? İnsan onayı nerede olmalı?”',
        '“Ajan nasıl çalışır?” tablosundaki okul örneğine dikkat edin: Bir sonraki derste aynı işi Antigravity’de siz yapacaksınız.',
        '<a href="araclar/kartlar.html#ajan" target="_blank" rel="noopener">Ajan senaryo kartlarını</a> dört kümeye ayırın: Sohbet botu · Otomasyon · Ajan · YZ’ye uygun değil.',
        '“Ajan” dediğiniz her kart için yazın: Hangi adımdan önce insan onayı şart?',
        'Okulunuzda ajana devredilebilecek bir işi ve insan onayı gereken adımı Fikir Panosu’na yazın.',
        'Teneffüste: <strong>Antigravity</strong>’yi açıp kişisel Google hesabınızla giriş yapın ve <a href="dosyalar/marifet-ajan.zip" download>marifet-ajan.zip</a> dosyasını indirip masaüstüne çıkarın. “Hesap uygun değil” uyarısı alırsanız eğitmene söyleyin.'
      ]
    },
    g3s6: {
      adimlar: [
        '“Kişisel veri ön kontrol listesi” istemiyle başlangıç listenizi oluşturun.',
        'Size verilen iki <a href="araclar/kartlar.html#etik" target="_blank" rel="noopener">etik vaka kartını</a> okuyun. Her vaka için yazın: Sorun ne? Hangi ilke veya mevzuat (KVKK, MEB YZ etik ilkeleri, FSEK)? Doğru davranış ne olmalıydı?',
        'Önce kendi analizinizi yazın; sonra isterseniz “Vaka analizi” istemiyle karşılaştırın.',
        'Vakanızı 2 dakikada sınıfa anlatın.',
        'Kullandığınız bir görsel aracının resmî kullanım koşullarını açın: Çıktı kime ait, ticari kullanım ve atıf koşulları ne?',
        'Sınıfın ortak “Okulumuzda YZ Kullanım Etik Kontrol Listesi”ne Fikir Panosu’nda en az bir madde ekleyin.'
      ]
    },
    g3s8: {
      adimlar: [
        'Bu sayfadaki Fikir Panosu sorusunu yanıtlayın: Katıldığınız en iyi ve en kötü hizmet içi eğitim neydi, neden?',
        'Kendinize bir konu seçin: kendi branşınızdan bir ders veya ilinizde vereceğiniz 50 dakikalık bir YZ eğitim oturumu.',
        'Öğrencinin/katılımcının YZ kullanım düzeyini AIAS ölçeğinden seçin (1 YZ yok · 2 YZ ile planlama · 3 YZ ile iş birliği · 4 Tam YZ · 5 YZ ile keşif).',
        'Uygun istemle (“Yetişkin eğitimi oturum planı” veya “SAMR + AIAS ile ders”) taslak alın; süreleri ve koşulları kendinize göre düzenleyin. YAZEK etik beyanı gerekir mi, not edin.',
        '“ARCS denetimi” istemiyle planınızı gözden geçirin.',
        'Planınızı yanınızdaki arkadaşınızın planıyla değiştirip SBI modeliyle (Durum – Davranış – Etki) bir geri bildirim yazın.',
        'Planınızı Fikir Panosu’na ekleyin; son gün mini eğitim oturumunuzun temeli olabilir.'
      ]
    },
    g4s3: {
      adimlar: [
        'Örnek proje (Sıfır Atık Okulum) için uygun görünen bir fon kuruluşu seçin: TÜBİTAK · TEKNOFEST · Kalkınma Ajansı · Erasmus+.',
        'Kurumunuzun güncel çağrı/rehber PDF’ini NotebookLM’e yükleyin ve “Çağrı analiz kartı” istemini çalıştırın.',
        'Atıflara tıklayarak her bilgiyi belgede doğrulayın ve kartı doldurun: program adı/kodu, amaç, kim başvurabilir, ortaklık şartı, destek türü ve üst limit, süre, son başvuru, değerlendirme ölçütleri, belgeler, başvuru kanalı.',
                'Örnek proje için fonu kesinleştirin; “Uygunluk kontrolü” istemiyle kontrol edip kararınızı gerekçesiyle Fikir Panosu’na yazın.'
      ]
    },
    g5s3: {
      adimlar: [
        'Eğitmenin başlattığı quiz’e telefonunuzdan katılın.',
        'Mini eğitim oturumunuz için bir teknik seçin: vaka, dallanan senaryo, simülasyon, quiz veya dijital kaçış odası.',
        'Uygun istemi çalıştırıp taslağı kendi konunuza göre düzenleyin.',
        'Quiz seçtiyseniz tabloyu Kahoot (elektronik tablodan içe aktarma) veya Wordwall’a aktarın.',
        'Kolaylaştırma planınızı yazın: Hangi soruları soracaksınız, süreyi nasıl yöneteceksiniz, sessiz katılımcıyı nasıl dahil edeceksiniz?',
        'Etkinliğinizi Fikir Panosu’na ekleyin; eğitmen 2–3 gönüllüyü dinler.'
      ]
    },
    g5s5: {
      adimlar: [
        'Sunum sıranızı ve sürenizi kontrol edin: 3 dk mini eğitim oturumunuzdan canlı kesit + 1 dk soru.',
        'Diğer kursiyerlerin mini oturum kesitlerine katılımcı olarak katılın.',
        'Her sunumdan sonra QR koddaki akran değerlendirme formunu doldurun.',
        'Gözlem notlarınızı “SBI geri bildirime dönüştür” istemiyle yapıcı bir geri bildirime çevirin.'
      ],
      gizliIstem: [0]
    },
    g5s6: {
      adimlar: [
        '3. ve 4. turdaki sunumları dinleyin; akran değerlendirme formunu doldurun.',
        '“Eğitici eylem planı” istemiyle ilinizde önümüzdeki 3 ayda vereceğiniz eğitimleri planlayın ve portfolyonuza ekleyin.',
        'Fikir Panosu’na “Bu kurstan ilime götüreceğim tek şey…” cümlesini yazın.'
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
