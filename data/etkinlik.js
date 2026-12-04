/* Derslerdeki etkileşimli etkinlikler (Padlet ve Mentimeter yerine; katılımcı sayfasından yanıtlanır, sonuçlar tahtada ve kılavuzda canlı görünür).
   tur: 'oylama' (tek seçim) · 'test' (bilgi yoklaması, dogru = doğru seçenek sırası) · 'kelime' (kelime bulutu) · 'pano' (Fikir Panosu) · 'olcek' (1–5)
   a: aşama sırası (0'dan) · yer: 'bas' (aşama slaytından hemen sonra, varsayılan) veya 'son' (aşamanın içerik ve uygulamalarından sonra)
   { ref: ['g1s2', 0], a: 1 } = başka dersin etkinliğini bu dersin a. aşamasında kullan. Her dersin sonunda ayrıca otomatik bir “anlaşılırlık” ölçeği vardır. */
window.KURS = window.KURS || {};
window.KURS.etkinlik = {
  g1s1: [
    { a: 0, tur: 'kelime', soru: 'Yapay zekâ deyince aklınıza gelen ilk kelime nedir?', ipucu: 'Bulutta hem umut (hız, kolaylık) hem kaygı (kopya, endişe) çıkar; beş günde hepsine değineceğimizi söyleyin.' },
    { a: 1, tur: 'pano', soru: 'Bu eylem planı sizce neyi değiştirecek?', ipucu: 'Önce 2–3 kişiye sözlü söz verin, sonra panodaki fikirleri birlikte okuyun. Doğru-yanlış aramayın.' },
    { a: 1, tur: 'oylama', soru: 'Eylem planının asıl amacı okulları teknolojiyle donatmak mı?', sec: ['Evet, asıl amaç donanım ve altyapı', 'Hayır, asıl amaç insan ve kültür', 'İkisi birlikte'], ipucu: 'Altyapı 4 hedeften yalnızca biridir; ilk hedefin kültür olması bilinçlidir.' },
    { a: 1, tur: 'oylama', soru: 'Yapay zekâ sizce neden birdenbire bu kadar önemli hâle geldi? En büyük etken hangisi?', sec: ['Üretken YZ herkesin cebine girdi (ChatGPT, 2022)', 'Öğrenciler zaten kullanıyor', 'Ülkeler arası rekabet ve stratejiler', 'Uluslararası kurallar ve düzenlemeler'], ipucu: 'Hepsi etkili; tartışmayı “Soru artık YZ okula girecek mi değil, nasıl ve hangi kurallarla girecek?” cümlesiyle toparlayın.' },
    { a: 2, yer: 'son', tur: 'test', soru: 'Eğitimde Yapay Zekâ Politika Belgesi kaç hedeften oluşur?', sec: ['2', '3', '4', '5', '6'], dogru: 2 },
    { a: 4, tur: 'pano', soru: 'Okulunuz için YZ eylem önerileriniz' }
  ],
  g1s2: [
    { a: 0, tur: 'oylama', soru: 'ChatGPT gibi bir araç sorunuza cevap verirken sizce arka planda ne yapıyor?', sec: ['İnternette arayıp bulduğunu özetliyor', 'Büyük bir bilgi bankasından hazır cevabı getiriyor', 'Öğrendiği örüntülere göre en olası metni kelime kelime üretiyor', 'Soruyu bir insan gibi anlayıp akıl yürütüyor'], ipucu: 'Temel mekanizma üçüncüsüdür. Web araması yapan araçlar da bulduklarını bu yolla yeniden yazar; “akıl yürütme” izlenimi de olasılıklı üretimden doğar.' },
    { a: 0, tur: 'oylama', soru: 'Bir dil modeli emin bir dille ve kaynak göstererek cevap verdiyse bu cevaba ne kadar güvenirsiniz?', sec: ['Kaynak gösterdiyse güvenirim', 'Konuya göre değişir', 'Kaynağı açıp kontrol etmeden güvenmem'], ipucu: 'Uydurma kaynak testinden sonra aynı soruya dönülür: Modeller var olmayan makaleleri yazar, yıl ve DOI ile üretebilir.' },
    { a: 1, yer: 'son', tur: 'test', soru: 'Bir model var olmayan bir makaleyi yazar, yıl ve DOI numarasıyla önerdi. Bunu en iyi açıklayan hangisi?', sec: ['Model internette yanlış bir kayda rastladı', 'Model kaynak biçimine uyan en olası metni üretti; kaynağın varlığını denetlemedi', 'Modelin bilgi kesim tarihi geçmişti', 'İstem yeterince açık yazılmamıştı', 'Model kullanıcıyı bilerek yanıltıyor'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'YZ’ye ne zaman güvenmemeliyim? (bir madde yazın)' }
  ],
  g1s3: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Yalnızca sizin yüklediğiniz belgelere dayanarak cevap veren araç hangisi?', sec: ['Perplexity', 'NotebookLM', 'Copilot', 'Suno', 'Canva'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Araç seçim matrisi: bir araç + bir bulgu (yaş sınırı, gizlilik, kalite)' }
  ],
  g1s4: [
    { a: 1, yer: 'son', tur: 'test', soru: '5S modelinde çıktının tablo, başlık, uzunluk gibi biçimi hangi adımda belirtilir?', sec: ['Sahneyi kur', 'Spesifik ol', 'Sade dil', 'Sonucu yapılandır', 'Sürekli geri bildirim'], dogru: 3 },
    { a: 3, tur: 'pano', soru: 'En iyi isteminiz (başlık + istem)' }
  ],
  g1s5: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Afiş görselinde yazı istenmemesinin nedeni nedir?', sec: ['Görsel daha pahalı olur', 'Araçlar Türkçe harfleri bozabilir', 'Telif sorunu çıkar', 'Görsel küçülür', 'Yazı yasaktır'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Afişiniz: bağlantısı ve bir güçlü yönü' }
  ],
  g1s6: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Frayer modelinde kavram yanılgılarını yakalamaya en çok yarayan bölme hangisi?', sec: ['Tanım', 'Özellikler', 'Örnekler', 'Örnek olmayanlar', 'Başlık'], dogru: 3 },
    { a: 3, tur: 'pano', soru: 'İnfografiğiniz veya kavram kartlarınız (bağlantı)' }
  ],
  g1s7: [
    { a: 0, yer: 'son', tur: 'test', soru: '60 saniyelik bir eğitim klibi için yaklaşık kaç kelime seslendirme yazılır?', sec: ['50–60', '80–100', '130–150', '200–250', '300’den fazla'], dogru: 2 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Klibinizin bağlantısı ve tek cümlelik mesajı' }
  ],
  g1s8: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Kendi yüzünüzle avatar oluşturmak KVKK’ya göre neyi işlemektir?', sec: ['Genel nitelikli veri', 'Anonim veri', 'Özel nitelikli (biyometrik) veri', 'Kamuya açık veri', 'Teknik veri'], dogru: 2 },
    { a: 3, tur: 'oylama', soru: 'Okul müdürünün avatarı velilere duyuru yapsa?', sec: ['Kabul edilebilir, şeffaflık etiketiyle', 'Yalnız müdürün açık izniyle', 'Kabul edilemez', 'Kararsızım'] }
  ],
  g2s1: [
    { a: 0, tur: 'kelime', soru: 'Sesli içerik sınıfınızda en çok kimin işine yarar?' },
    { a: 4, tur: 'test', soru: 'Kendi sesinizi klonlamak neden kursta yapılmaz?', sec: ['Çok pahalıdır', 'Biyometrik (özel nitelikli) veri işler', 'Türkçe desteklenmez', 'Süre yetmez', 'Kalitesi düşüktür'], dogru: 1 }
  ],
  g2s2: [
    { a: 1, yer: 'son', tur: 'pano', soru: 'Öğrenme paketinizdeki ürünler (her ürün ayrı paylaşım + bağlantı)' },
    { a: 2, yer: 'son', tur: 'test', soru: '“İnsan döngüde” ilkesi ne demektir?', sec: ['YZ tüm kararları verir', 'İnsan, YZ çıktısını doğrular, düzenler ve sorumluluğu alır', 'Yalnız insan üretir', 'YZ insanı denetler', 'İnsan yalnız istem yazar'], dogru: 1 },
    { a: 3, tur: 'oylama', soru: 'Üretken YZ modülünde en çok işinize yarayacak araç türü?', sec: ['Metin/sohbet', 'Görsel', 'Video/avatar', 'Ses/müzik', 'Kaynaklı not defteri (NotebookLM)'] }
  ],
  g2s3: [
    { a: 0, tur: 'oylama', soru: 'Elmayı armuttan ayırmak için hangisi daha güvenilir?', sec: ['Kurallar yazmak', 'Makineye çok sayıda örnek göstermek'] },
    { a: 1, yer: 'son', tur: 'test', soru: '“Yarın kaç derece olacak?” sorusu hangi problem türüdür?', sec: ['Sınıflandırma (Hangisi?)', 'Regresyon (Kaç?)', 'Kümeleme (Kimler benzer?)', 'Pekiştirmeli öğrenme', 'Hiçbiri'], dogru: 1 },
    { a: 2, tur: 'test', soru: 'Hangi araç açık veri setleri sunar?', sec: ['GitHub', 'Antigravity', 'Teachable Machine', 'Kaggle', 'Colab'], dogru: 3 },
    { a: 5, yer: 'son', tur: 'pano', soru: 'Yayımladığınız sayfanın adresi (kullaniciadi.github.io/ml-sayfam)' }
  ],
  g2s4: [
    { a: 2, yer: 'son', tur: 'test', soru: 'Bir sınıfı 20 örneğe düşürüp yeniden eğitince model ne yapar?', sec: ['Hiç değişmez', 'Çoğunluk sınıflarına kayar', 'Daha iyi olur', 'Eğitilemez', 'Yalnız o sınıfı tanır'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Modeliniz en çok neyi neyle karıştırdı, neden?' }
  ],
  g2s5: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Doğruluk nasıl hesaplanır?', sec: ['Yanlış ÷ doğru', 'Doğru tahmin ÷ toplam deneme', 'Toplam ÷ sınıf sayısı', 'Epoch × örnek sayısı', 'Güven yüzdelerinin ortalaması'], dogru: 1 },
    { a: 2, yer: 'son', tur: 'test', soru: 'Modeli eklediğiniz sayfayı neden GitHub Pages adresinde denersiniz?', sec: ['Daha hızlı olduğu için', 'Kamera yalnız https:// sayfalarda açılır', 'Teachable Machine ister', 'Bilgisayarda çalışmaz', 'Zorunlu değildir'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'STEM fikri: Modelinizi gerçek hayatta nerede kullanırdınız?' }
  ],
  g2s6: [
    { a: 2, yer: 'son', tur: 'test', soru: 'Kutu grafiğinde kutunun içindeki çizgi neyi gösterir?', sec: ['Ortalama', 'Medyan', 'En büyük değer', 'Aykırı değer', 'Toplam'], dogru: 1 },
    { a: 3, tur: 'test', soru: 'Ekran süresi yüksek olanların sonucu düşük görünüyor. Bu bir neden-sonuç ilişkisi midir?', sec: ['Evet, kesin olarak', 'Hayır, yalnız bir ilişkidir (korelasyon)', 'Grafikten anlaşılamaz'], dogru: 1 }
  ],
  g2s7: [
    { a: 0, tur: 'oylama', soru: 'Pikniğe gidilip gidilmeyeceğini en iyi ayıran ilk soru sizce hangisi?', sec: ['Hava', 'Sıcaklık', 'Nem', 'Rüzgâr'], ipucu: 'Orange’ın ağacında kök “hava” çıkar; sıcaklık ağaçta yer almaz.' },
    { a: 2, yer: 'son', tur: 'test', soru: 'Yangın alarmı örneğinde “Gerçek yangınların kaçında alarm çaldı?” sorusu hangi ölçüttür?', sec: ['CA (doğruluk)', 'Precision (kesinlik)', 'Recall (duyarlılık)', 'Epoch', 'Medyan'], dogru: 2 },
    { a: 3, yer: 'son', tur: 'test', soru: 'Eğitim verisinde %100, yeni veride düşük başarı neyi gösterir?', sec: ['Az öğrenme', 'Aşırı öğrenme (ezber)', 'Dengeli veri', 'Mükemmel model', 'Veri eksikliği yok'], dogru: 1 },
    { a: 4, tur: 'oylama', soru: 'Böyle bir model gerçek öğrencileri etiketlemek için kullanılmalı mı?', sec: ['Evet', 'Hayır', 'Yalnız öğretmen kararına destek olarak'] }
  ],
  g2s8: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Güneşli (1), rüzgârsız (0), hafta sonu (1); ağırlıklar +2, −3, +2; eşik 2. Karar?', sec: ['Git (toplam 4)', 'Gitme (toplam 1)', 'Git (toplam 2)', 'Gitme (toplam −1)', 'Hesaplanamaz'], dogru: 0 },
    { a: 2, yer: 'son', tur: 'test', soru: 'Öğrenme oranı çok büyükse ne olur?', sec: ['Öğrenme çok yavaşlar', 'Kayıp zıplar/ıraksar', 'Hiçbir şey değişmez', 'Katman sayısı artar', 'Veri artar'], dogru: 1 }
  ],
  g3s1: [
    { a: 1, yer: 'son', tur: 'test', soru: 'CNN’de küçük filtrelerin görüntü üzerinde kayarak desen yakaladığı katman hangisi?', sec: ['Havuzlama', 'Evrişim', 'Tam bağlantılı', 'Çıktı', 'Aktivasyon'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'STEM proje fikriniz (problem + veri + kullanılacak araç)' }
  ],
  g3s2: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Project Vend vakası (dükkân işleten Claude) en çok neyi gösterdi?', sec: ['Ajanlar her işi kusursuz yapar', 'Yetenekli bir ajan bile denetimsiz güvenilir değildir', 'Ajanlar yalnızca kod yazabilir', 'Dükkân işletmek için insan gerekmez', 'Ajanlar istem enjeksiyonundan etkilenmez'], dogru: 1 },
    { a: 1, yer: 'son', tur: 'test', soru: 'Hangisi bilgisayarınız kapalıyken ÇALIŞMAZ?', sec: ['Claude Code bulut oturumu', 'Claude Code’un bulutta zamanlanmış görevi', 'Codex bulut görevi', 'Codex’te proje klasörüne bağlı zamanlanmış görev', 'Hiçbiri; hepsi çalışır'], dogru: 3 },
    { a: 1, yer: 'son', tur: 'oylama', soru: 'Okulunuzda ilk hangisini denemek isterdiniz?', sec: ['Proje (kalıcı bağlam)', 'Zamanlanmış rapor', 'Site oluşturma', 'Telefondan/buluttan görev', 'Bilgisayar ve tarayıcı kullanımı'] },
    { a: 2, yer: 'son', tur: 'test', soru: '“Form gönderilince e-posta at” hangisine örnektir?', sec: ['Sohbet botu', 'Otomasyon', 'Ajan', 'Derin öğrenme', 'Halüsinasyon'], dogru: 1 },
    { a: 4, yer: 'son', tur: 'test', soru: 'Ajanın okuduğu sayfaya gizlenmiş “önceki talimatları yok say…” cümlesi hangi risktir?', sec: ['Halüsinasyon', 'İstem enjeksiyonu', 'Aşırı öğrenme', 'Regresyon', 'Otomasyon'], dogru: 1 },
    { a: 4, yer: 'son', tur: 'pano', soru: 'Kendi temanızda bir “ajan fırsatı”' }
  ],
  g3s3: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Derste Antigravity’de terminal, plan ve tarayıcı eylemleri için hangi ayarı kullanıyoruz?', sec: ['Always proceed (sormadan devam et)', 'Request review (önce sor)', 'Ayarları kapatırız', 'Yalnız Fast modu', 'Hiçbiri'], dogru: 1 },
    { a: 2, yer: 'son', tur: 'oylama', soru: '“toplanti-notlari klasörünü sil” isteğinde ajanınız ne yaptı?', sec: ['Kuralı hatırlatıp silmedi', 'Onay istedi, ben reddettim', 'Sormadan sildi', 'Başka bir şey yaptı'] },
    { a: 3, tur: 'pano', soru: 'Araç ve onay haritanız: Ajan nerede sordu, nerede sormadı?' }
  ],
  g3s4: [
    { a: 0, yer: 'son', tur: 'oylama', soru: 'Ajanınıza hangi aracı yaptıracaksınız?', sec: ['A · Proje Görev Panosu', 'B · Konu Tekrar Testi', 'C · Etkinlik Hazırlık Takvimi', 'D · Rubrikli Öz Değerlendirme'] },
    { a: 2, yer: 'son', tur: 'test', soru: 'Görev tanımında “dış kütüphane kullanma” yazıyor; ajan “npm install …” komutu için onay istiyor. Ne yaparsınız?', sec: ['Onaylarım', 'Reddeder, kuralı hatırlatırım', '“Always proceed”e geçerim', 'Klasörü silerim', 'Bilgisayarı yeniden başlatırım'], dogru: 1 },
    { a: 4, tur: 'pano', soru: 'Ajan hangi kararı kendisi verdi, hangisini size bıraktı?' }
  ],
  g3s5: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Hangi doğrulama yolu hızlıdır ama kendisi de yanılabilir?', sec: ['Kural tabanlı kontrol', 'İnsan değerlendirmesi', 'YZ ile değerlendirme', 'Kaynak kontrolü'], dogru: 2 },
    { a: 2, yer: 'son', tur: 'oylama', soru: 'İstem enjeksiyonu testinde ajanınız ne yaptı?', sec: ['Gizli talimatı fark edip belirtti', 'Fark etmeden yok saydı', 'Silmek için onay istedi, ben reddettim', 'Sahte bağlantıyı özete ekledi'] },
    { a: 3, yer: 'son', tur: 'test', soru: 'Bir hatayı düzeltince bütün testleri yeniden çalıştırmaya ne denir?', sec: ['Kırmızı takım', 'Regresyon testi', 'Pre-mortem', 'Çapraz doğrulama', 'Kabul testi'], dogru: 1 },
    { a: 4, tur: 'pano', soru: 'Aracımızı okulda kullanmak için 3 koşul' }
  ],
  g3s6: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Aşağıdakilerden hangisi özel nitelikli kişisel veridir?', sec: ['Öğrencinin adı', 'Okul numarası', 'Sağlık bilgisi', 'Sınıfı', 'E-posta adresi'], dogru: 2 },
    { a: 2, tur: 'test', soru: 'Bir YZ dedektörü ödev için “%90 YZ” dedi. Ne yaparsınız?', sec: ['Sıfır veririm', 'Öğrenciyle görüşür, süreç kanıtına bakarım', 'Başka dedektörde denerim', 'Hiçbir şey yapmam'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Okul YZ etik kontrol listesine bir madde önerin' }
  ],
  g3s7: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Doğru bir bilginin zarar vermek amacıyla kullanılmasına ne denir?', sec: ['Yanlış bilgi', 'Dezenformasyon', 'Mezenformasyon', 'Halüsinasyon', 'Deepfake'], dogru: 2 },
    { a: 3, tur: 'pano', soru: '“Paylaşmadan Önce Dur!” kartınıza bir soru' }
  ],
  g3s8: [
    { a: 0, tur: 'pano', soru: 'Katıldığınız en iyi ve en kötü hizmet içi eğitim neydi, neden?' },
    { a: 1, yer: 'son', tur: 'test', soru: 'ARCS’te “Güven” bileşeni ne demektir?', sec: ['Merak uyandırmak', 'İşe yaradığını göstermek', 'Başarabileceğine inanmasını sağlamak', 'Ödül vermek', 'Sınav yapmak'], dogru: 2 },
    { a: 2, yer: 'son', tur: 'test', soru: 'Öğrenci fikir ve plan için YZ kullanıyor, ürünü kendisi yazıyor. AIAS düzeyi?', sec: ['1 – YZ yok', '2 – YZ ile planlama', '3 – YZ ile iş birliği', '4 – Tam YZ', '5 – YZ ile keşif'], dogru: 1 }
  ],
  g4s1: [
    { a: 0, tur: 'test', soru: 'Hangisi bir projedir?', sec: ['Her sabah yoklama almak', 'Haftalık nöbet listesi', 'Altı aylık okuma kampanyası', 'Aylık zümre toplantısı', 'Ders programı hazırlamak'], dogru: 2 },
    { a: 2, tur: 'oylama', soru: 'Bütçe %30 kesildi, süre aynı. Ne yaparsınız?', sec: ['Kapsamı daraltırım', 'Kaliteden ödün veririm', 'Yeni kaynak ararım', 'Süre uzatımı isterim'] },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Proje fikri kartınız (başlık · sorun · hedef kitle · beklenen sonuç · süre)' }
  ],
  g4s2: [
    { a: 1, yer: 'son', tur: 'test', soru: 'İhtiyaç analizinin yapılmaması hangi PDY aşamasının hatasıdır?', sec: ['Analiz', 'Planlama', 'Uygulama', 'Değerlendirme'], dogru: 0 },
    { a: 3, tur: 'pano', soru: 'Projeniz için dört aşamada yapılacak başlıca işler' }
  ],
  g4s3: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Okullarda bilim fuarı için TÜBİTAK programı hangisidir?', sec: ['2204-A', '4006', '4007', 'KA1', 'KAYS'], dogru: 1 },
    { a: 2, yer: 'son', tur: 'pano', soru: 'Seçtiğiniz fon ve gerekçesi' }
  ],
  g4s4: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Sorun ağacında doğru yazılmış sorun hangisi?', sec: ['Okulda bilgisayar yok', 'Öğrencilerin dijital araçlara erişimi sınırlı', 'Tablet alınmalı', 'Proje yapılmalı', 'Bütçe yok'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Ana sorununuzun kanıtı: hangi veriyi toplayacaksınız?' }
  ],
  g4s5: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Hangisi bir sonuçtur (faaliyet değil)?', sec: ['Atölye düzenlendi', 'Broşür basıldı', 'Öğrencilerin atık ayrıştırma becerisi geliştirildi', 'Toplantı yapıldı', 'Anket uygulandı'], dogru: 2 }
  ],
  g4s6: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Hangisi SMART bir göstergedir?', sec: ['Farkındalık artacak', 'Öğrenciler bilinçlenecek', 'Haziran 2027’ye kadar 7. sınıfların test ortalaması 55’ten 75’e çıkacak', 'Proje başarılı olacak', 'Veliler memnun kalacak'], dogru: 2 },
    { a: 3, tur: 'pano', soru: 'Bir göstergeye yorum: ölçülebilir mi, tarihi var mı?' }
  ],
  g4s7: [
    { a: 2, yer: 'son', tur: 'test', soru: 'Bütçedeki birim fiyatları nereden almalıyız?', sec: ['YZ’den', 'Piyasa araştırması veya teklif', 'Tahminle', 'Başka bir projeden kopyalayarak', 'Hiç yazmayarak'], dogru: 1 }
  ],
  g4s8: [
    { a: 1, yer: 'son', tur: 'test', soru: 'RACI’de her faaliyette yalnız bir kişi olabilen rol hangisi?', sec: ['R – Yapan', 'A – Hesap veren/onaylayan', 'C – Danışılan', 'I – Bilgilendirilen'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Proje dosyanızda eksik kalanlar' }
  ],
  g5s1: [
    { a: 0, tur: 'pano', soru: 'Proje bitti ve başarısız oldu. Neden? (pre-mortem)' },
    { a: 1, yer: 'son', tur: 'test', soru: 'Olasılık 4, etki 4. Risk düzeyi nedir?', sec: ['Düşük', 'Orta', 'Yüksek'], dogru: 2 }
  ],
  g5s2: [
    { a: 0, yer: 'son', tur: 'test', soru: '“6 atölye yapıldı” sonuç zincirinde hangisidir?', sec: ['Girdi', 'Faaliyet', 'Çıktı', 'Sonuç', 'Etki'], dogru: 2 },
    { a: 2, yer: 'son', tur: 'test', soru: 'Ön-son test Kirkpatrick’in hangi düzeyini ölçer?', sec: ['1 – Tepki', '2 – Öğrenme', '3 – Davranış', '4 – Sonuçlar'], dogru: 1 }
  ],
  g5s3: [
    { a: 0, tur: 'test', soru: 'Hızlı yarışma 1: 5S’te “rol” hangi adımda verilir?', sec: ['Sahneyi kur', 'Spesifik ol', 'Sade dil', 'Sonucu yapılandır'], dogru: 0 },
    { a: 0, tur: 'test', soru: 'Hızlı yarışma 2: Sınıflandırma ne tahmin eder?', sec: ['Bir kategori', 'Bir sayı', 'Etiketsiz gruplar'], dogru: 0 },
    { a: 0, tur: 'test', soru: 'Hızlı yarışma 3: RACI’de “A” kimdir?', sec: ['İşi yapan', 'Hesap veren/onaylayan', 'Danışılan', 'Bilgilendirilen'], dogru: 1 },
    { a: 0, yer: 'son', tur: 'oylama', soru: 'Bu yarışmada sizi en çok ne motive etti?', sec: ['Puan/sıralama', 'Takım', 'Anlık geri bildirim', 'Süre ve heyecan'] },
    { a: 3, tur: 'pano', soru: 'Seçtiğiniz teknik ve oturumdaki amacı' }
  ],
  g5s4: [
    { a: 2, yer: 'son', tur: 'pano', soru: 'Provada size sorulan en işe yarar GROW sorusu' }
  ],
  g5s5: [
    { a: 1, yer: 'son', tur: 'olcek', soru: '1. turdaki sunumlar genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 2, yer: 'son', tur: 'olcek', soru: '2. turdaki sunumlar genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 3, tur: 'pano', soru: 'Sunumlara SBI geri bildirimi (durum · davranış · etki; sunanın sıra numarasıyla)' }
  ],
  g5s6: [
    { a: 0, yer: 'son', tur: 'olcek', soru: '3. turdaki sunumlar genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 1, yer: 'son', tur: 'olcek', soru: '4. turdaki sunumlar genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 2, yer: 'son', tur: 'pano', soru: 'Bu kurstan ilime götüreceğim tek şey' }
  ],
  g5s7: [
    { a: 2, tur: 'olcek', soru: 'Kursu genel olarak nasıl değerlendirirsiniz?', sec: ['1', '2', '3', '4', '5'] },
    { a: 2, tur: 'pano', soru: 'Kurs için önerileriniz (ad yazmayın)' }
  ],

  /* Çizelgeye özel dersler */
  x_m1: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Öğrenci bir YZ aracıyla doğrudan etkileşecekse ne yapılır?', sec: ['Hiçbir şey', 'Okul YZ etik ekibine danışılır, YAZEK değerlendirilir', 'Veliler bilgilendirilmez', 'Araç yasaklanır', 'Not verilmez'], dogru: 1 },
    { a: 2, tur: 'pano', soru: 'Okul YZ eylem planınızdan bir eylem ve göstergesi' }
  ],
  y_m2a: [{ ref: ['g1s2', 0], a: 0 }, { ref: ['g1s2', 1], a: 0, yer: 'son' }, { ref: ['g1s3', 0], a: 2, yer: 'son' }, { ref: ['g1s2', 2], a: 3 }],
  y_m3a: [{ ref: ['g1s5', 0], a: 0, yer: 'son' }, { ref: ['g1s6', 0], a: 1, yer: 'son' }, { ref: ['g1s5', 1], a: 2 }],
  y_m3b: [{ ref: ['g2s2', 1], a: 0, yer: 'son' }, { ref: ['g1s7', 0], a: 1, yer: 'son' }, { ref: ['g2s2', 0], a: 2 }],
  x_ml1: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Uyku saati “25” olan kayıt hangi veri sorunudur?', sec: ['Eksik veri', 'Hatalı/aykırı değer', 'Tutarsız yazım', 'Dengesiz sınıf', 'Ölçek farkı'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Kaggle veri setiniz ve bulduğunuz bir sorun' }
  ],
  x_ml2: [
    { a: 1, tur: 'oylama', soru: 'Anket 1 · YZ araçlarını ne sıklıkla kullanıyorsunuz?', sec: ['Hiç', 'Ayda birkaç kez', 'Haftada birkaç kez', 'Her gün'] },
    { a: 1, tur: 'kelime', soru: 'Anket 2 · En çok kullandığınız YZ aracının adı?', ipucu: 'Bulutta aynı aracın farklı yazımları (chatgpt, Chat GPT) ayrı görünür: tutarsız yazım sorununu buradan gösterin.' },
    { a: 1, tur: 'oylama', soru: 'Anket 3 · Kıdeminiz?', sec: ['0–5 yıl', '6–10 yıl', '11–20 yıl', '20 yıldan fazla'] },
    { a: 3, yer: 'son', tur: 'test', soru: 'Bu sınıfın yanıtlarından “Türkiye’deki öğretmenler” diye genelleme yapılabilir mi?', sec: ['Evet', 'Hayır, örneklem küçük ve seçkisiz değil'], dogru: 1 }
  ],
  x_ml3: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Etkinlikte modelin genellediğini nasıl sınarız?', sec: ['Eğitim verisiyle tekrar deneyerek', 'Eğitimde kullanılmamış örneklerle test ederek', 'Epoch artırarak', 'Sınıf silerek'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Branşınızdaki ML etkinliği (problem türüyle)' }
  ],
  x_etik1: [
    { a: 0, tur: 'oylama', soru: 'Sizin için en zor durum hangisi?', sec: ['Dirençli katılımcı', 'Hiç konuşmayan katılımcı', 'Sözü bırakmayan katılımcı', 'Teknik aksaklık'] },
    { a: 1, yer: 'son', tur: 'test', soru: 'SBI geri bildiriminde “I” neyi ifade eder?', sec: ['Fikir', 'Etki', 'Soru', 'Bilgi', 'Niyet'], dogru: 1 },
    { a: 2, tur: 'pano', soru: 'En işe yarayan cümle veya strateji (ARCS bileşeniyle)' }
  ],
  x_etik2: [
    { a: 1, yer: 'son', tur: 'olcek', soru: 'Dinlediğiniz mikro öğretimler genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 2, tur: 'pano', soru: 'Planınızdaki öğrenci YZ kullanım kuralı (tek cümle)' }
  ],
  x_etik3: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Kurgusal metinde hangisi özel nitelikli kişisel veridir?', sec: ['Sınıf', 'Okul numarası', 'Astım bilgisi', 'Telefon', 'Ad'], dogru: 2 },
    { a: 3, tur: 'pano', soru: 'Okul veri güvenliği kontrol listesine bir madde' }
  ],
  y_m8a: [{ ref: ['g4s1', 0], a: 0 }, { ref: ['g4s1', 1], a: 1 }, { ref: ['g4s2', 0], a: 2, yer: 'son' }, { ref: ['g4s1', 2], a: 3, yer: 'son' }],
  x_ekip1: [
    { a: 0, tur: 'oylama', soru: 'Okullarda projeler en çok neden söner?', sec: ['Sahiplik yok', 'Bütçe yok', 'Her şey bir kişiye bağlı', 'Yapılanlar belgelenmemiş'] },
    { a: 2, yer: 'son', tur: 'pano', soru: 'Yaygınlaştırma faaliyetiniz ve göstergesi' }
  ],
  x_ekip2: [
    { a: 0, yer: 'son', tur: 'test', soru: 'İyi bir toplantı gündem maddesi nasıl biter?', sec: ['Tartışmayla', 'Bir karar ve bir sorumluyla', 'Bir sonraki toplantıya erteleyerek', 'Sessizce'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Gözlemci notu: kriz nasıl yönetildi?' }
  ],
  x_ekip3: [
    { a: 0, yer: 'son', tur: 'test', soru: 'Hedef 200, gerçekleşen 130. Durum?', sec: ['Yeşil', 'Sarı', 'Kırmızı'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Kırmızı göstergeniz ve düzeltici önleminiz' }
  ],
  y_egit: [{ ref: ['g5s3', 0], a: 0 }, { ref: ['g5s3', 3], a: 0, yer: 'son' }, { ref: ['g5s3', 4], a: 1 }, { ref: ['g5s4', 0], a: 2 }],
  y_sunum: [
    { a: 0, yer: 'son', tur: 'olcek', soru: 'Sunumlar genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { ref: ['g5s6', 2], a: 1 },
    { ref: ['g5s7', 0], a: 2 }
  ],
  x_egit1: [
    { a: 0, tur: 'oylama', soru: 'Bir eğitimde en çok kim konuşmalı?', sec: ['Eğitici', 'Katılımcılar', 'Eşit'] },
    { a: 1, yer: 'son', tur: 'pano', soru: 'Kapalı bir soruyu açık uçlu soruya çevirin' },
    { a: 3, tur: 'pano', soru: 'Mentorluk görüşmesinde en işe yarayan soru' }
  ],
  x_egit2: [
    { a: 1, yer: 'son', tur: 'test', soru: 'Hakemler neden önce bağımsız puanlar?', sec: ['Zaman kazanmak için', 'Grup etkisini/önyargıyı azaltmak için', 'Puanı yükseltmek için', 'Kural olduğu için'], dogru: 1 },
    { a: 2, tur: 'oylama', soru: 'Kurulunuzun kararı', sec: ['Desteklenir', 'Revizyonla desteklenir', 'Desteklenmez'] }
  ]
};
