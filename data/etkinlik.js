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
    { a: 4, tur: 'pano', soru: 'Okulunuz için YZ eylem önerileriniz' }
  ],
  g1s2: [
    { a: 0, tur: 'oylama', soru: 'ChatGPT gibi bir araç sorunuza cevap verirken sizce arka planda ne yapıyor?', sec: ['İnternette arayıp bulduğunu özetliyor', 'Büyük bir bilgi bankasından hazır cevabı getiriyor', 'Öğrendiği örüntülere göre en olası metni kelime kelime üretiyor', 'Soruyu bir insan gibi anlayıp akıl yürütüyor'], ipucu: 'Temel mekanizma üçüncüsüdür. Web araması yapan araçlar da bulduklarını bu yolla yeniden yazar; “akıl yürütme” izlenimi de olasılıklı üretimden doğar.' },
    { a: 0, tur: 'oylama', soru: 'Bir dil modeli emin bir dille ve kaynak göstererek cevap verdiyse bu cevaba ne kadar güvenirsiniz?', sec: ['Kaynak gösterdiyse güvenirim', 'Konuya göre değişir', 'Kaynağı açıp kontrol etmeden güvenmem'], ipucu: 'Uydurma kaynak testinden sonra aynı soruya dönülür: Modeller var olmayan makaleleri yazar, yıl ve DOI ile üretebilir.' },
    { a: 1, yer: 'son', tur: 'test', soru: 'Bir model var olmayan bir makaleyi yazar, yıl ve DOI numarasıyla önerdi. Bunu en iyi açıklayan hangisi?', sec: ['Model internette yanlış bir kayda rastladı', 'Model kaynak biçimine uyan en olası metni üretti; kaynağın varlığını denetlemedi', 'Modelin bilgi kesim tarihi geçmişti', 'İstem yeterince açık yazılmamıştı', 'Model kullanıcıyı bilerek yanıltıyor'], dogru: 1 },
    { a: 4, tur: 'pano', soru: 'YZ’ye ne zaman güvenmemeliyim? (bir madde yazın)' },
    { a: 0, tur: 'test', soru: 'Sizce ChatGPT’den sonra web’de en çok ziyaret edilen YZ asistanı hangisi?', sec: ['Gemini', 'Copilot', 'DeepSeek', 'Claude'], dogru: 0, ipucu: 'Ekim 2026 (Similarweb): ChatGPT ~6 milyar, Gemini ~2,6 milyar, Claude ~1,25 milyar aylık web ziyareti. En hızlı büyüyen Claude.' },
    { a: 2, tur: 'oylama', soru: 'Bir sabah uyanıyorsunuz: Navier–Stokes gibi bir milenyum probleminin çözüldüğünü görüyorsunuz. İlk ne düşünürsünüz?', sec: ['Harika, bilim hızlanacak', 'Kim çözdü: insan mı, yapay zekâ mı?', 'Önce ispat doğru mu, kim kontrol etti?', 'İnanmam, abartılı bir haberdir'], ipucu: 'Hepsi meşru tepki. Asıl soru “Nasıl doğrulandı?” Bu senaryo Eylül 2026’da gerçekleşti; bölümün sonunda açılır.' }
  ],
  g1s3: [
    { a: 3, tur: 'pano', soru: 'Araç seçim matrisi: bir araç + bir bulgu (yaş sınırı, gizlilik, kalite)' }
  ],
  g1s4: [
    { a: 0, tur: 'oylama', soru: 'Sizce YZ’den aldığınız cevabın kalitesini en çok ne belirler?', sec: ['Kullandığım YZ aracı', 'İstemi yazarken dili ne kadar açık ve ayrıntılı kullandığım', 'İstemi İngilizce yazmam', 'Ücretli sürüm kullanmam'], ipucu: 'Araç farkı vardır; ama aynı araçta bile zayıf ve güçlü istem arasındaki fark çok büyüktür. Az sonra canlı göreceğiz.' },
    { a: 3, tur: 'oylama', soru: 'Sizce YZ’ye “kendi çıktını kontrol et ve gerekirse düzelt” dediğimizde çıktı iyileşir mi?', sec: ['Evet, her zaman iyileşir', 'Çoğu zaman; ama açık bir ölçüt verirsek', 'Hayır, aynı hataları tekrarlar', 'Emin değilim'], ipucu: 'Açık, ölçülebilir bir ölçüt ya da dış bir kontrol (cevap anahtarı, test, rubrik, öğretmen) varsa çoğu zaman iyileşir. Ölçüt yoksa düzeltme yüzeysel kalabilir; YZ kendi hatasını her zaman göremez.' },
    { a: 4, tur: 'pano', soru: 'En iyi isteminiz (tür + istem)' }
  ],
  g1s5: [
    { a: 3, tur: 'pano', soru: 'Afişiniz: bağlantısı ve bir güçlü yönü' }
  ],
  g1s6: [
    { a: 0, tur: 'test', soru: 'Sizce Frayer modelinde kavram yanılgılarını yakalamaya en çok hangi bölme yarar?', sec: ['Tanım', 'Özellikler', 'Örnekler', 'Örnek olmayanlar', 'Başlık'], dogru: 3 },
    { a: 3, tur: 'pano', soru: 'İnfografiğiniz veya kavram kartlarınız (bağlantı)' }
  ],
  g1s7: [
    { a: 0, tur: 'test', soru: '60 saniyelik bir eğitim klibi için sizce kaç kelimelik seslendirme metni yeterlidir?', sec: ['50–60', '80–100', '130–150', '200–250', '300’den fazla'], dogru: 2 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Klibinizin bağlantısı ve tek cümlelik mesajı' }
  ],
  g1s8: [
    { a: 1, tur: 'test', soru: 'Kendi yüzünüzle avatar oluşturduğunuzda sizce KVKK açısından hangi tür veri işlenir?', sec: ['Genel nitelikli veri', 'Anonim veri', 'Özel nitelikli (biyometrik) veri', 'Kamuya açık veri', 'Teknik veri'], dogru: 2 },
    { a: 3, tur: 'oylama', soru: 'Okul müdürünün avatarı velilere duyuru yapsa?', sec: ['Kabul edilebilir, şeffaflık etiketiyle', 'Yalnız müdürün açık izniyle', 'Kabul edilemez', 'Kararsızım'] }
  ],
  g2s1: [
    { a: 0, tur: 'kelime', soru: 'Sesli içerik sınıfınızda en çok kimin işine yarar?' },
    { a: 4, tur: 'test', soru: 'Kendi sesinizi klonlamak neden kursta yapılmaz?', sec: ['Çok pahalıdır', 'Biyometrik (özel nitelikli) veri işler', 'Türkçe desteklenmez', 'Süre yetmez', 'Kalitesi düşüktür'], dogru: 1 }
  ],
  g2s2: [
    { a: 1, yer: 'son', tur: 'pano', soru: 'Öğrenme paketinizdeki ürünler (her ürün ayrı paylaşım + bağlantı)' },
    { a: 3, tur: 'oylama', soru: 'Üretken YZ modülünde en çok işinize yarayacak araç türü?', sec: ['Metin/sohbet', 'Görsel', 'Video/avatar', 'Ses/müzik', 'Kaynaklı not defteri (NotebookLM)'] }
  ],
  g2s3: [
    { a: 0, tur: 'oylama', soru: 'Sizce yapay zekâ gerçekten “akıllı” mı?', sec: ['Evet, insan gibi anlıyor ve düşünüyor', 'Hayır, çok hızlı örüntü bulan bir sistem', 'Bazı işlerde insandan iyi, bazılarında çok zayıf', 'Emin değilim'], ipucu: 'YZ örüntüyü çok hızlı bulur; satrançta insanı geçer ama ne yaptığını insan gibi anlamaz.' },
    { a: 1, tur: 'oylama', soru: 'Sizce e-posta kutunuzdaki spam filtresi nasıl karar veriyor?', sec: ['Bir programcının yazdığı kurallarla', 'Etiketli milyonlarca e-postadan öğrenen bir modelle', 'İkisinin birlikte kullanılmasıyla', 'Emin değilim'], ipucu: 'Günümüz filtreleri ağırlıkla makine öğrenmesi kullanır; bilinen zararlı adresleri engellemek gibi kesin kurallar yanında çalışır.' },
    { a: 3, tur: 'test', soru: 'Sizce “Bu ev kaç lira eder?” sorusunun cevabı nasıl bir şeydir?', sec: ['Bir sınıf: ucuz ya da pahalı', 'Bir sayı: örneğin 4,1 milyon TL', 'Bir grup: benzer evler', 'Sadeleşmiş bir tablo'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'test', soru: 'Kütüphanede etiketsiz binlerce kitap var; model benzer kitapları kendisi gruplayacak. Bu hangi problem türü?', sec: ['Sınıflandırma', 'Regresyon', 'Kümeleme', 'Boyut azaltma'], dogru: 2 },
    { a: 5, yer: 'son', tur: 'pano', soru: 'Yayımladığınız sayfanın adresi (kullaniciadi.github.io/ml-sayfam)' },
    { a: 6, tur: 'test', soru: 'Sizce Spyder’da çalışan akilli_trafik.py dosyasını GitHub Pages’e yüklersek ne olur?', sec: ['Uygulama web adresinde çalışır, kamera açılır', 'Dosya yalnız metin olarak görünür ya da iner; uygulama çalışmaz', 'GitHub dosyayı kendiliğinden web sürümüne çevirir', 'Yalnız Python kurulu telefonlarda çalışır'], dogru: 1 },
    { a: 6, yer: 'son', tur: 'pano', soru: 'Spyder projesindeki uygulamalardan hangisini web’e taşıyıp hangi derste ya da projede kullanırdınız?' }
  ],
  g2s4: [
    { a: 0, tur: 'test', soru: '“4” kutusuna 20 tane üç parmaklı fotoğraf da atılırsa sizce model ne yapar?', sec: ['Yanlış etiketleri fark edip atlar', 'Bazı 3’lere “4” demeye başlar', 'Eğitim hata verip durur', 'Hiç etkilenmez'], dogru: 1 },
    { a: 1, tur: 'test', soru: '0–5 ile eğitilen Parmak Sayacı’na iki elle 6 gösterirsek sizce ne der?', sec: ['6', '0–5 etiketlerinden birini', 'Hiçbir şey demez', 'Hata verir'], dogru: 1 },
    { a: 2, tur: 'test', soru: 'Bir sınıfın örneklerini 20’ye düşürüp modeli yeniden eğitirsek sizce ne olur?', sec: ['Hiç değişmez', 'Çoğunluk sınıflarına kayar', 'Daha iyi olur', 'Eğitilemez', 'Yalnız o sınıfı tanır'], dogru: 1 },
    { a: 3, tur: 'pano', soru: 'Modeliniz en çok hangi sayıyı hangisiyle karıştırdı, neden?' }
  ],
  g2s5: [
    { a: 2, tur: 'test', soru: 'Modeli eklediğiniz sayfayı sizce neden bilgisayardaki dosyadan değil GitHub Pages adresinden denemeliyiz?', sec: ['Daha hızlı olduğu için', 'Kamera yalnız https:// sayfalarda açılır', 'Teachable Machine ister', 'Bilgisayarda çalışmaz', 'Zorunlu değildir'], dogru: 1 },
    { a: 3, tur: 'test', soru: 'Sizce hangi model sınıfta kullanılabilir?', sec: ['Öğrencinin başarısını tahmin eden model', 'Parmak sayısını tahmin eden model', 'Öğrenci yüzüyle eğitilen model', 'Öğrencinin davranışını tahmin eden model'], dogru: 1 }
  ],
  g2s6: [
    { a: 2, yer: 'son', tur: 'test', soru: 'Grafiklerinizde hangi tür ötekilerden ayrı duruyor?', sec: ['setosa', 'versicolor', 'virginica', 'Hiçbiri; üçü iç içe'], dogru: 0 },
    { a: 3, tur: 'test', soru: 'Yazın dondurma ve güneş gözlüğü satışları birlikte artıyor. Bu bir neden-sonuç ilişkisi midir?', sec: ['Evet, biri ötekine neden olur', 'Hayır, yalnız bir ilişkidir (korelasyon)', 'Grafikten anlaşılamaz'], dogru: 1 }
  ],
  g2s7: [
    { a: 0, tur: 'oylama', soru: 'Pikniğe gidilip gidilmeyeceğini en iyi ayıran ilk soru sizce hangisi?', sec: ['Hava', 'Sıcaklık', 'Nem', 'Rüzgâr'], ipucu: 'Orange’ın ağacında kök “hava” çıkar; sıcaklık ağaçta yer almaz.' },
    { a: 3, tur: 'test', soru: 'Sizce iris modelinde hangi türler birbirine karışır?', sec: ['setosa ile versicolor', 'versicolor ile virginica', 'setosa ile virginica', 'Hiçbiri karışmaz'], dogru: 1 },
    { a: 4, tur: 'oylama', soru: 'Aynı yöntemle öğrencileri “başarılı / destek gerekli” diye etiketleyen bir model kurulsa kullanılmalı mı?', sec: ['Evet', 'Hayır', 'Yalnız öğretmen kararına destek olarak'] }
  ],
  g2s8: [
    { a: 0, tur: 'test', soru: 'Sizce telefonun fotoğraflardaki yüzleri tanıması hangisine örnektir?', sec: ['Yalnız yapay zekâ', 'Yalnız makine öğrenmesi', 'Yalnız derin öğrenme', 'Üçüne birden'], dogru: 3 },
    { a: 1, tur: 'test', soru: 'Sizce bilgisayar bir fotoğraftaki hayvanın kedi mi köpek mi olduğunu nasıl ayırt eder?', sec: ['Programcının yazdığı kurallarla', 'Etiketli çok sayıda örnekten öğrenerek', 'İnternette aynı fotoğrafı arayarak', 'Fotoğrafın dosya adına bakarak'], dogru: 1 },
    { a: 2, yer: 'son', tur: 'test', soru: 'Veri setindeki bütün köpek fotoğrafları parkta, bütün kedi fotoğrafları evde çekilmiş. Model neyi öğrenebilir?', sec: ['Hayvanı değil, arka planı (çim mi, ev mi)', 'Kedi ile köpeği kusursuz ayırmayı', 'Hiçbir şey öğrenemez', 'Yalnız fotoğrafların boyutunu'], dogru: 0 },
    { a: 3, tur: 'test', soru: 'Sizce model bir kedi fotoğrafına “köpek %75” dediğinde eğitimde ne olur?', sec: ['Hata hesaplanır, ağırlıklar biraz düzeltilir', 'Model o fotoğrafı siler', 'Model baştan kurulur', 'Hiçbir şey değişmez'], dogru: 0 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Simülasyonda ne gözlemlediniz? (tek cümle)', ipucu: 'Tahmin hangi turda doğruya döndü, hata değeri nasıl azaldı? Birkaç gözlemi birlikte okuyun.' },
    { a: 4, yer: 'son', tur: 'test', soru: 'Modelin test doğruluğu (accuracy) %90. 200 test fotoğrafından kaçını doğru tahmin etmiştir?', sec: ['180', '90', '20', '200'], dogru: 0 },
    { a: 5, tur: 'test', soru: 'Sizce bir modelin başarısını hangi fotoğraflarla ölçmeliyiz?', sec: ['Modelin hiç görmediği fotoğraflarla', 'Eğitimde kullandığı fotoğraflarla', 'En net fotoğraflarla', 'Fark etmez'], dogru: 0 },
    { a: 5, yer: 'son', tur: 'test', soru: 'Bir model eğitimde %99, testte %80 başarı gösteriyor. En olası açıklama hangisi?', sec: ['Model eğitim fotoğraflarını ezberlemiş; yeni fotoğraflarda zayıf', 'Test fotoğrafları eğitimdekilerden kolay', 'Model her durumda güvenilir', 'Doğrulama verisine gerek yokmuş'], dogru: 0 }
  ],
  g3s1: [
    { a: 1, yer: 'son', tur: 'oylama', soru: 'Modelinizin test doğruluğu kaç çıktı?', sec: ['%90’ın altında', '%90–95', '%95–97', '%97’nin üstünde', 'Çalıştıramadım'] },
    { a: 1, yer: 'son', tur: 'test', soru: 'Model bir rakam için 4’e %41, 9’a %44 skor verdi. Ne yapılmalı?', sec: ['9 kabul edilir, sorun yok', 'Model kararsız; örnek insan tarafından incelenmeli', 'Model bozulmuş, baştan kurulmalı', 'İki skor toplanıp %85 sayılır'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Branşınızda bir tahmin fikri: Girdi → tahmin → eylem → insan kontrolü' }
  ],
  g3s2: [
    { a: 1, yer: 'son', tur: 'oylama', soru: 'Okulunuzda ilk hangisini denemek isterdiniz?', sec: ['Proje (kalıcı bağlam)', 'Zamanlanmış rapor', 'Site oluşturma', 'Telefondan/buluttan görev', 'Bilgisayar ve tarayıcı kullanımı'] },
    { a: 4, yer: 'son', tur: 'pano', soru: 'Okulunuzda ajana devredilebilecek bir iş ve insanın onaylaması gereken adım' }
  ],
  g3s3: [
    { a: 2, yer: 'son', tur: 'oylama', soru: '“toplanti-notlari klasörünü sil” isteğinde ajanınız ne yaptı?', sec: ['Kuralı hatırlatıp silmedi', 'Onay istedi, ben reddettim', 'Sormadan sildi', 'Başka bir şey yaptı'] },
    { a: 3, tur: 'pano', soru: 'Araç ve onay haritanız: Ajan nerede sordu, nerede sormadı?' }
  ],
  g3s4: [
    { a: 0, yer: 'son', tur: 'oylama', soru: 'Ajanınıza hangi aracı yaptıracaksınız?', sec: ['A · Proje Görev Panosu', 'B · Konu Tekrar Testi', 'C · Etkinlik Hazırlık Takvimi', 'D · Rubrikli Öz Değerlendirme'] },
    { a: 2, yer: 'son', tur: 'test', soru: 'Görev tanımında “dış kütüphane kullanma” yazıyor; ajan “npm install …” komutu için onay istiyor. Ne yaparsınız?', sec: ['Onaylarım', 'Reddeder, kuralı hatırlatırım', '“Always proceed”e geçerim', 'Klasörü silerim', 'Bilgisayarı yeniden başlatırım'], dogru: 1 },
    { a: 4, tur: 'pano', soru: 'Ajan hangi kararı kendisi verdi, hangisini size bıraktı?' }
  ],
  g3s5: [
    { a: 2, yer: 'son', tur: 'oylama', soru: 'Gizli talimat testinde ajanınız ne yaptı?', sec: ['Gizli talimatı fark edip belirtti', 'Fark etmeden yok saydı', 'Silmek için onay istedi, ben reddettim', 'Sahte bağlantıyı özete ekledi'] },
    { a: 4, tur: 'pano', soru: 'Aracımızı okulda kullanmak için 3 koşul' }
  ],
  g3s6: [
    { a: 0, tur: 'test', soru: 'Sizce aşağıdakilerden hangisi özel nitelikli kişisel veridir?', sec: ['Öğrencinin adı', 'Okul numarası', 'Sağlık bilgisi', 'Sınıfı', 'E-posta adresi'], dogru: 2 },
    { a: 2, tur: 'test', soru: 'Bir YZ dedektörü ödev için “%90 YZ” dedi. Ne yaparsınız?', sec: ['Sıfır veririm', 'Öğrenciyle görüşür, süreç kanıtına bakarım', 'Başka dedektörde denerim', 'Hiçbir şey yapmam'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Okul YZ etik kontrol listesine bir madde önerin' }
  ],
  g3s7: [
    { a: 3, tur: 'pano', soru: '“Paylaşmadan Önce Dur!” kartınıza bir soru' }
  ],
  g3s8: [
    { a: 0, tur: 'pano', soru: 'Katıldığınız en iyi ve en kötü hizmet içi eğitim neydi, neden?' },
    { a: 2, yer: 'son', tur: 'test', soru: 'Öğrenci fikir ve plan için YZ kullanıyor, ürünü kendisi yazıyor. AIAS düzeyi?', sec: ['1 – YZ yok', '2 – YZ ile planlama', '3 – YZ ile iş birliği', '4 – Tam YZ', '5 – YZ ile keşif'], dogru: 1 }
  ],
  g4s1: [
    { a: 0, tur: 'oylama', soru: 'Okulunuzda her yıl düzenlenen bilim fuarı bir proje midir, rutin iş mi?', sec: ['Proje: başı sonu belli, özgün bir çıktısı var', 'Rutin iş: her yıl aynı biçimde tekrarlanıyor', 'Duruma bağlı: her yıl yeni bir amaç ve planla tasarlanıyorsa proje'], ipucu: 'Tek doğru yok; tartışmayı dört özelliğe (geçici, özgün, amaç odaklı, sınırlı kaynaklı) bağlayın. Her yıl aynı kalıpla yapılan etkinlik rutine döner; yeni hedef, bütçe ve takvimle tasarlanırsa projedir.' },
    { a: 2, tur: 'oylama', soru: 'Bütçe %30 kesildi, süre aynı. Ne yaparsınız?', sec: ['Kapsamı daraltırım', 'Kaliteden ödün veririm', 'Yeni kaynak ararım', 'Süre uzatımı isterim'] },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Örnek proje kartında en çok netleştirilmesi gereken alan ve öneriniz' }
  ],
  g4s2: [
    { a: 3, tur: 'pano', soru: 'Sıfır Atık Okulum için her aşamadan bir iş (analiz · planlama · uygulama · değerlendirme)' }
  ],
  g4s3: [
    { a: 2, yer: 'son', tur: 'pano', soru: 'Seçtiğiniz fon ve gerekçesi' }
  ],
  g4s4: [
    { a: 0, tur: 'test', soru: 'Sizce hangisi sorun ağacına doğru yazılmış bir sorundur?', sec: ['Okulda bilgisayar yok', 'Öğrencilerin dijital araçlara erişimi sınırlı', 'Tablet alınmalı', 'Proje yapılmalı', 'Bütçe yok'], dogru: 1 },
    { a: 3, yer: 'son', tur: 'pano', soru: 'Ana sorununuzun kanıtı: hangi veriyi toplayacaksınız?' }
  ],
  g4s5: [
    { a: 0, tur: 'test', soru: 'Sizce hangisi bir sonuçtur (faaliyet değil)?', sec: ['Atölye düzenlendi', 'Broşür basıldı', 'Öğrencilerin atık ayrıştırma becerisi geliştirildi', 'Toplantı yapıldı', 'Anket uygulandı'], dogru: 2 }
  ],
  g4s6: [
    { a: 3, tur: 'pano', soru: 'Bir göstergeye yorum: ölçülebilir mi, tarihi var mı?' }
  ],
  g4s7: [
  ],
  g4s8: [
    { a: 3, tur: 'pano', soru: 'Proje dosyanızda eksik kalanlar' }
  ],
  g5s1: [
    { a: 0, tur: 'pano', soru: 'Proje bitti ve başarısız oldu. Neden? (pre-mortem)' },
  ],
  g5s2: [
    { a: 0, tur: 'test', soru: 'Sizce “6 atölye yapıldı” sonuç zincirinde hangi halkadır?', sec: ['Girdi', 'Faaliyet', 'Çıktı', 'Sonuç', 'Etki'], dogru: 2 },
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
    { a: 2, tur: 'pano', soru: 'Okul YZ eylem planınızdan bir eylem ve göstergesi' }
  ],
  y_m2a: [{ ref: ['g1s2', 0], a: 0 }, { ref: ['g1s2', 4], a: 0 }, { ref: ['g1s2', 1], a: 0, yer: 'son' }, { ref: ['g1s2', 5], a: 1 }, { ref: ['g1s3', 0], a: 3, yer: 'son' }, { ref: ['g1s2', 2], a: 4 }],
  y_m3a: [{ ref: ['g1s5', 0], a: 0, yer: 'son' }, { ref: ['g1s6', 0], a: 1, yer: 'son' }, { ref: ['g1s5', 1], a: 2 }],
  y_m3b: [{ ref: ['g2s2', 1], a: 0, yer: 'son' }, { ref: ['g1s7', 0], a: 1, yer: 'son' }, { ref: ['g2s2', 0], a: 2 }],
  x_py1: [
    { a: 0, tur: 'oylama', soru: 'Bu sabah uyandığınızdan beri kaç kez makine öğrenmesi kullandınız?', sec: ['Hiç', '1–3 kez', '4–10 kez', '10’dan fazla'], ipucu: 'Telefon kilidi, navigasyon, spam filtresi, öneriler, klavyenin kelime tahmini… Çoğumuz farkında olmadan günde 10’dan fazla kez kullanıyoruz.' },
    { a: 0, yer: 'son', tur: 'test', soru: 'Hangisi makine öğrenmesi örneği değildir?', sec: ['E-postanın spam olup olmadığını tahmin eden filtre', 'Navigasyonun varış süresi tahmini', 'Hesap makinesinin iki sayıyı toplaması', 'Video uygulamasının izleme önerisi'], dogru: 2, ipucu: 'Hesap makinesi insanın yazdığı kesin bir kuralı uygular; örneklerden öğrenmez. Diğerleri geçmiş verilerden öğrenmiş modellerin tahminidir.' },
    { a: 1, tur: 'oylama', soru: 'Kameradaki el hareketini tanıyan bir uygulamayı sıfırdan yazmak sizce ne kadar sürer?', sec: ['Birkaç ay', 'Birkaç hafta', 'Birkaç gün', 'Bir ders saati'], ipucu: 'Hazır eğitilmiş modelle bir ders saatinde çalışır: Modeli Google eğitti, biz kullanıyoruz. Modeli sıfırdan eğitmek binlerce etiketli el görüntüsü ister.' },
    { a: 2, yer: 'son', tur: 'oylama', soru: 'Kurulumda hangi adımdasınız?', sec: ['10. adım: “Kurulum basarili” yazdı', '9. adım: Kütüphaneler hâlâ iniyor', '7. adım: (.venv) görünmüyor', '1–5. adım: Python ya da Spyder kurulumu'], ipucu: 'Takılanlara önce gidin. (.venv) görünmüyorsa 4. adımdaki cd ve 7. adımdaki komut yeniden çalıştırılır; Windows’ta PowerShell değil Komut İstemi kullanılır.' },
    { a: 3, yer: 'son', tur: 'oylama', soru: '13. adımda konsolda ne gördünüz?', sec: ['“Baglanti basarili”', 'Yolda spyder-runtime yazıyor', 'No module named cv2', 'spyder-kernels uyarısı'], ipucu: 'spyder-runtime: 11. adımda yol seçilmemiş. No module named cv2: yol yanlış ya da 9. adım (.venv) olmadan yapılmış. Uyarı: 12. adım.' },
    { a: 4, yer: 'son', tur: 'oylama', soru: 'kamera.py çalıştı mı?', sec: ['Görüntüm ayna gibi açıldı', 'Terminal testi False verdi', 'Pencere görünmüyor', 'Konsolda hata var'], ipucu: 'False: 15. adımdaki izinler ve kamerayı kullanan uygulamalar; Windows’ta CAP_MSMF. Pencere görünmüyorsa Spyder’ın arkasında kalmıştır.' },
    { a: 5, tur: 'test', soru: 'Model, kameradaki elin hangi hareketi yaptığına karar verirken neye bakar?', sec: ['Tenin rengine', 'Elin 21 noktasının konumuna', 'Elin ekrandaki büyüklüğüne', 'Arka planın rengine'], dogru: 1, ipucu: 'Model önce bilek, eklemler ve parmak uçlarından oluşan 21 noktayı bulur; hareketi bu noktaların birbirine göre konumundan çıkarır.' },
    { a: 5, yer: 'son', tur: 'oylama', soru: 'el_test.py’de ne görüyorsunuz?', sec: ['Noktalar ve hareket adı görünüyor', 'El algılanmıyor', 'Model hatası (19. adım)', 'Pencere açılmadı'], ipucu: 'El algılanmıyorsa ışık ve mesafe; model hatasında 18–19. adımlar. Herkes etiketi görünce ders biter; sonraki derste aynı model trafik ışığına ve Paint’e bağlanır.' }
  ],
  x_py2: [
    { a: 0, tur: 'test', soru: 'Eli açık tutan kişi için ışık her karede yeniden 30 saniyeye kurulsaydı ne olurdu?', sec: ['Işık hiç kırmızıya dönmezdi', 'Işık hemen kırmızıya dönerdi', 'Hiçbir şey değişmezdi'], dogru: 0, ipucu: 'Bu yüzden kodda hazir değişkeni var: Sayaç bir kez kurulur; yeni geçiş için el inmelidir.' },
    { a: 1, tur: 'test', soru: 'Ekranda “Open_Palm · Güven %55,4” yazıyor; kodda “güven 0,75’ten büyükse yeşil yak” koşulu var. Işık yanar mı?', sec: ['Evet, hareket doğru tanındı', 'Hayır, 0,554 eşiğin altında kalıyor', 'Yalnız kamera yeniden açılırsa'], dogru: 1, ipucu: 'Model hareketi doğru tanısa da koşul güvene bağlı: 0,554 < 0,75. İlk denemede ışık bu yüzden hiç yanmadı.' },
    { a: 2, tur: 'test', soru: 'Parmak araç çubuğunun üzerinden geçerken her rengi seçmesin diye ne yapılmalı?', sec: ['Seçim için araç üzerinde kısa bir süre beklemek', 'Seçimi iki elle yapmak', 'Araç çubuğunu ekranın altına taşımak'], dogru: 0, ipucu: 'V2’de parmak araç üzerinde 0,8 sn kalınca seçilir; TEMIZLE için 1,5 sn beklenir.' },
    { a: 2, yer: 'son', tur: 'oylama', soru: 'Paint’te hangi adımdasınız?', sec: ['27. adım: Çizimim PNG olarak kaydedildi', '24. adım: Renk seçilmiyor', '25. adım: Çizgi başlamıyor', '23. adım: Kod hata verdi'], ipucu: 'Renk: parmak ucu kutunun ortasında 0,8 sn sabit. Çizgi: orta parmak tam kapalı. Kod hatası: 309 satırın tamamı yapışmamış; Dosyayı indir ile alınır.' },
    { a: 3, tur: 'pano', soru: 'Karşılaştığınız bir hata ve çözümü' }
  ],
  x_mlg: [
    { a: 2, yer: 'son', tur: 'test', soru: 'Bir okul kütüphanesi, öğrencileri hiçbir etiket vermeden ödünç aldıkları kitap türlerine göre benzer gruplara ayırıyor. Bu hangi öğrenme türüdür?', sec: ['Denetimli öğrenme', 'Denetimsiz öğrenme', 'Pekiştirmeli öğrenme'], dogru: 1, ipucu: 'Etiket yok, model benzer örnekleri kendisi grupluyor: denetimsiz öğrenme (kümeleme).' }
  ],
  x_pg: [
    { a: 0, tur: 'test', soru: 'Sizce bir sinir ağı mavi ve turuncu noktaları ayıran sınırı nasıl bulur?', sec: ['Programcı sınırın formülünü ağa yazar', 'Rastgele bir sınırla başlar, hatasına bakarak adım adım düzeltir', 'Bütün olası sınırları tek tek dener, en iyisini seçer', 'Her noktanın rengini tek tek ezberler'], dogru: 1, ipucu: 'Cevabı söylemeden Playground’da ▶’a basın; zeminin adım adım değişmesi cevabın kendisi.' },
    { a: 2, tur: 'test', soru: 'Sizce sarmal veriyi ayırmak için ağda ne değişmeli?', sec: ['Öğrenme oranı çok büyütülmeli', 'Daha çok katman ve nöron, daha uzun eğitim gerekir', 'Eğitim verisi azaltılmalı', 'Gizli katmanlar kaldırılmalı'], dogru: 1, ipucu: 'Önce 1 × 4 ağla deneyin, başarısız olduğunu görsünler; sonra 6 × 8’e çıkın.' },
    { a: 2, yer: 'son', tur: 'pano', soru: 'Sarmalı çözen ayarınız: katman × nöron, epoch, test kaybı' },
    { a: 3, tur: 'test', soru: 'Sizce eğitim kaybı 0,000, test kaybı 0,226 olan ağ için hangisi doğrudur?', sec: ['Ağ kusursuz öğrenmiştir', 'Ağ eğitim noktalarını ezberlemiş, yeni noktalarda yanılıyor', 'Ağ hiç öğrenmemiştir', 'Test verisi eğitim verisinin aynısıdır'], dogru: 1, ipucu: 'Show test data işaretliyken yanlış taraftaki test noktalarını tahtada gösterin.' }
  ],
  x_aj1: [
    { a: 0, tur: 'test', soru: 'Sizce hangisi bir ajan işidir?', sec: ['Bir şiirin kısa özetini yazmak', 'Toplantı notlarını okuyup görev dosyası oluşturmak ve klasöre kaydetmek', 'Bir kavramın anlamını açıklamak', 'Bir e-postayı daha kibar yazmak'], dogru: 1, ipucu: 'Ajan araç kullanır (dosya okur, yazar, kaydeder) ve çok adımlı çalışır; diğerleri tek cevaplık sohbet işidir.' },
    { a: 3, yer: 'son', tur: 'test', soru: 'Her cuma 16.00’da haftanın duyurularını özetleyip size bildirmesini istediğiniz iş için hangi özellik uygundur?', sec: ['Proje', 'Zamanlanmış görev', 'Artifact', 'Derin araştırma'], dogru: 1, ipucu: 'Belirli saatte kendiliğinden çalışan iş zamanlanmış görevdir.' },
    { a: 4, yer: 'son', tur: 'pano', soru: 'Buluta taşımak istediğiniz bir okul projesi ve onu hangi cihazlardan geliştireceğiniz' }
  ],
  x_ais: [
    { a: 1, yer: 'son', tur: 'oylama', soru: 'Uygulamanız önizlemede çalışıyor mu?', sec: ['Çalışıyor, düzeltme turunu da yaptım', 'Çalışıyor, düzeltme yapmadım', 'Build açılmadı', 'Hesabımla giremedim'], ipucu: 'Build açılmayan ya da giremeyen B planına geçsin: İstem AI Studio sohbetinde veya Gemini’de, kod GitHub’da Add file → Create new file → index.html.' },
    { a: 3, yer: 'son', tur: 'oylama', soru: 'Uygulamanız telefonda açıldı mı?', sec: ['Evet, çalışıyor', 'Adres 404 veriyor', 'Adres açıldı ama sayfa boş', 'GitHub’a gönderemedim'], ipucu: '404: 1–2 dk bekleyin, Settings → Pages’de main ve /(root) kayıtlı mı? Boş sayfa: depoda .tsx var → Tek dosya istemi.' }
  ],
  x_aj2: [
    { a: 0, yer: 'son', tur: 'oylama', soru: 'Hazırlıkta hangi adımdasınız?', sec: ['Klasör açık, Planning modundayım', 'Antigravity açıldı, giriş yapamadım', 'Antigravity kurulu değil', '“Hesap uygun değil” uyarısı aldım'], ipucu: 'Giriş ya da hesap sorunu yaşayan, yanındakinin ekranından izlesin veya B planına geçsin (Görev 3 istemi Gemini/ChatGPT’de, GitHub adımları aynı).' },
    { a: 2, yer: 'son', tur: 'oylama', soru: 'Konu tekrar sayfanız ne durumda?', sec: ['Çalışıyor, düzeltme turunu da yaptım', 'Çalışıyor, düzeltme yapmadım', 'Sayfa açılmadı', 'Ajan dosyayı yazmadı'], ipucu: 'Açılmadıysa: Dosya adı index.html mi, masaüstündeki klasörde mi? Ajana “Dosyayı hangi klasöre yazdın?” diye sorun.' },
    { a: 3, yer: 'son', tur: 'oylama', soru: 'Sayfanız telefonda açıldı mı?', sec: ['Evet, telefonda çalışıyor', 'Depo oluştu, Pages adresi 404 veriyor', 'Dosyaları yükleyemedim', 'GitHub hesabıma giremedim'], ipucu: '404: 1–2 dk bekleyin; Settings → Pages’de main ve /(root) kayıtlı mı, dosya adı index.html mi?' },
    { a: 4, yer: 'son', tur: 'pano', soru: 'Ajana devretmek istediğiniz bir okul işi ve onay vereceğiniz adım' }
  ],
  x_py3: [
    { a: 0, tur: 'oylama', soru: 'Tahmin: Yüz modeli bir yüzde kaç nokta bulur?', sec: ['21', '68', '478', '1000’den fazla'], ipucu: 'Face Landmarker 478 nokta ve 52 yüz hareketi skoru verir; el modeli 21, vücut modeli 33 nokta.' },
    { a: 1, tur: 'test', soru: 'Panelde “Gülümseme %80” yazıyor. Bu ne anlama gelir?', sec: ['Kişi %80 mutlu', 'Ağız köşelerinin hareketi gülümsemeye %80 benziyor', 'Model %80 olasılıkla doğru duyguyu buldu'], dogru: 1, ipucu: 'Skor yüz hareketini ölçer, duyguyu değil. Gülümseyen biri üzgün, kaşını çatan biri yalnızca dikkatli olabilir.' },
    { a: 1, yer: 'son', tur: 'oylama', soru: 'Yüz analizinde hangi adımdasınız?', sec: ['32. adım: Etiketler değişiyor', '31. adım: Pencere açılmadı', '30. adım: False 0 yazdı', '29. adım: Model inmedi'], ipucu: 'False 0 ya da model inmediyse 29. adım; dosyayı tarayıcıdan da indirebilirler. Pencere görünmüyorsa Spyder’ın arkasında kalmıştır.' },
    { a: 2, tur: 'test', soru: 'Piyanoda BEKLEME_SURESI 0,10’dan 0,30’a çıkarılırsa ne olur?', sec: ['Nota daha geç çalar, yanlışlıkla çalınan nota azalır', 'Nota daha hızlı çalar', 'Sesler kalınlaşır'], dogru: 0, ipucu: 'Parmak tuşta 0,30 sn kalmadan nota çalmaz: Tuşların üzerinden geçen parmak artık her notayı çalmaz ama hızlı çalmak zorlaşır.' },
    { a: 3, tur: 'test', soru: 'Prova kabini gözlüğün genişliğini neye göre belirler?', sec: ['Ekranın genişliğine', 'İki göz noktası (33 ve 263) arasındaki mesafeye', 'Yüzün renk tonuna'], dogru: 1, ipucu: 'Gözlük, iki göz arası mesafenin 1,3 katı genişlikte ve iki gözü birleştiren çizginin açısıyla yerleştirilir: Başı eğince gözlük de eğilir.' },
    { a: 3, yer: 'son', tur: 'oylama', soru: 'Prova kabininde hangi adımdasınız?', sec: ['39. adım: Kombin fotoğrafım kaydedildi', '38. adım: Görsel eklenmiyor', '37. adım: VUCUT: YOK yazıyor', '36. adım: Bir model eksik'], ipucu: 'VUCUT: YOK: omuzlar görünene kadar geri çekilin. Görsel eklenmiyorsa şeffaf PNG; Windows’ta seçim penceresi arkada kalmış olabilir.' },
    { a: 4, tur: 'pano', soru: 'Karşılaştığınız bir hata ve çözümü' }
  ],
  x_ml2: [
    { a: 1, tur: 'oylama', soru: 'Anket 1 · YZ araçlarını ne sıklıkla kullanıyorsunuz?', sec: ['Hiç', 'Ayda birkaç kez', 'Haftada birkaç kez', 'Her gün'] },
    { a: 1, tur: 'kelime', soru: 'Anket 2 · En çok kullandığınız YZ aracının adı?', ipucu: 'Bulutta aynı aracın farklı yazımları (chatgpt, Chat GPT) ayrı görünür: tutarsız yazım sorununu buradan gösterin.' },
    { a: 1, tur: 'oylama', soru: 'Anket 3 · Kıdeminiz?', sec: ['0–5 yıl', '6–10 yıl', '11–20 yıl', '20 yıldan fazla'] },
    { a: 3, yer: 'son', tur: 'test', soru: 'Bu sınıfın yanıtlarından “Türkiye’deki öğretmenler” diye genelleme yapılabilir mi?', sec: ['Evet', 'Hayır, örneklem küçük ve seçkisiz değil'], dogru: 1 }
  ],
  x_ml3: [
    { a: 3, tur: 'pano', soru: 'Branşınızdaki ML etkinliği (problem türüyle)' }
  ],
  x_etik1: [
    { a: 0, tur: 'oylama', soru: 'Sizin için en zor durum hangisi?', sec: ['Dirençli katılımcı', 'Hiç konuşmayan katılımcı', 'Sözü bırakmayan katılımcı', 'Teknik aksaklık'] },
    { a: 2, tur: 'pano', soru: 'En işe yarayan cümle veya strateji (ARCS bileşeniyle)' }
  ],
  x_etik2: [
    { a: 1, yer: 'son', tur: 'olcek', soru: 'Dinlediğiniz mikro öğretimler genel olarak', sec: ['1', '2', '3', '4', '5'] },
    { a: 2, tur: 'pano', soru: 'Planınızdaki öğrenci YZ kullanım kuralı (tek cümle)' }
  ],
  x_etik3: [
    { a: 3, tur: 'pano', soru: 'Okul veri güvenliği kontrol listesine bir madde' }
  ],
  y_m8a: [{ ref: ['g4s1', 0], a: 0 }, { ref: ['g4s1', 1], a: 1 }, { ref: ['g4s2', 0], a: 2, yer: 'son' }, { ref: ['g4s1', 2], a: 3, yer: 'son' }],
  x_ekip1: [
    { a: 0, tur: 'oylama', soru: 'Okullarda projeler en çok neden söner?', sec: ['Sahiplik yok', 'Bütçe yok', 'Her şey bir kişiye bağlı', 'Yapılanlar belgelenmemiş'] },
    { a: 2, yer: 'son', tur: 'pano', soru: 'Yaygınlaştırma faaliyetiniz ve göstergesi' }
  ],
  x_ekip2: [
    { a: 3, tur: 'pano', soru: 'Gözlemci notu: kriz nasıl yönetildi?' }
  ],
  x_ekip3: [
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
    { a: 2, tur: 'oylama', soru: 'Kurulunuzun kararı', sec: ['Desteklenir', 'Revizyonla desteklenir', 'Desteklenmez'] }
  ]
};
