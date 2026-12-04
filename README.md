# Marifet – Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi · Eğitmen Rehberi

MEB Millî Eğitim Akademisi **3.02.03.02.103 – Marifet Projesi Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi Kursu** (40 ders saati) için gün gün, ders ders hazırlanmış eğitmen web sitesi.

- **5 gün × 8 ders saati** (MEB hizmet içi ders saati: 50 dk). 1–3. gün yapay zekâ (24 saat), 4–5. gün proje yönetimi ve eğiticilik (14 saat) + sınav (2 saat).
- Her ders: kazanımlar, dakika dakika akış, araçlar, adım adım uygulama, kopyalanabilir hazır istemler, ürün, eğitmen notları/B planı, kontrol soruları.
- **Resmî Program ve Eşleştirme** sayfası: programın 8 bölümü birebir; 13 kazanım, konu tablosu ve öğretim yöntemleri ilgili derslere bağlı.
- Projeksiyon modu, etkinlik zamanlayıcısı, ilerleme takibi, eğitmen notları, arama; ayrı **Katılımcı Sayfası** ve QR kodu.
- **Bütün uygulamalar bireyseldir:** gruplara ayrılma yoktur; her kursiyer kendi temasında kendi ürününü yapar, kendi proje teklifini yazar ve 5. gün kendi sunumunu yapar (4 dk: 2 dk teklif + 2 dk mini oturum kesiti). Paylaşım gönüllülerle ve Fikir Panosu üzerinden yapılır.
- **Görseller:** Her slayt türü konuya uygun ikon ve illüstrasyonla desteklenir (`assets/ikon.js` anahtar kelimeden ikon seçer). İkon çizimleri [Lucide](https://lucide.dev) setindendir (ISC lisansı, `assets/vendor/ikonlar.js`); şemalar `assets/gorsel/` klasöründedir.
- Her ders için **eğitmen konuşma metni**: akıştaki her bölümde söylenecek cümleler ve yapılacak eylemler.
- YZ ajanları modülü (M6): önce Claude’un ücretli ajan araçlarıyla yapılmış belgelenmiş vakalar ve Claude Code + Cowork / ChatGPT Codex karşılaştırması (projeler, zamanlanmış görevler, site oluşturma, buluttan çalışma; yalnız gösterim), sonra ajan döngüsü örnekleri, ardından Google Antigravity ile somut uygulamalar (görev tanımı ve onay ayarları, toplantı notlarından görev listesi, dört araç seçeneği, tarayıcıda test ve istem enjeksiyonu testi).
- Dosyalar: Proje Şablonları (Excel, formüllü), sentetik veri setleri (Colab/Orange), Colab defteri (ml-veri-inceleme.ipynb), örnek ML ders sayfası (GitHub Pages için), Antigravity örnek klasörü (marifet-ajan.zip, kurgusal), B planı için Proje Ajanı (Apps Script + Gemini API) ve Gemini becerisi, Teachable Machine Model Test Sayfası, yazdırılabilir kartlar/kanvaslar, 50 soruluk deneme sınavı ve Google Form oluşturucu.

## İki bağlantı

| Sayfa | Adres | İçerik |
|---|---|---|
| **Eğitmen Paneli** | `https://gencbeyinlernet.github.io/marifetprojesi/` | Derste iki ekran: **📱 Kılavuz** (yalnız eğitmen) ve **📽️ Sunum** (akıllı tahta). Ayrıca **🗂️ Hazırlık ve program**: çizelge, ders içerikleri, konuşma metinleri, hazırlık listesi, deneme sınavı |
| **Katılımcı Sayfası** | `https://gencbeyinlernet.github.io/marifetprojesi/katilimci.html` | Canlı ders ekranı (sunumla eş zamanlı), kopyalanabilir istemler, indirilebilir dosyalar, oylamalar. **Bir dersin içeriği, eğitmen dersi başlatana kadar kilitlidir.** Eğitmen notları, cevaplar ve sınav yok |

Eğitmen kılavuzundaki ⚙️ Ayarlar’da saat çizelgesi değiştirilirse katılımcı bağlantısı bu saatleri de taşır (`?bas=09:00&ders=50&ara=10&ogle=60`). Site herkese açıktır; bu ayrım bir erişim kısıtlaması değildir.

## Eğitmen girişi ve eğitmene özel programlar

- Eğitmen Paneli (`index.html`) giriş ister: kullanıcı adı **marifet**, şifre kurs eğitmenlerine ayrıca bildirilir. Şifre kodda düz metin olarak yer almaz (SHA-256 özeti karşılaştırılır).
- **Uyarı:** Statik bir sitede tarayıcı tarafı giriş gerçek bir güvenlik sağlamaz; depo herkese açık olduğundan içerik `data/` dosyalarından okunabilir. Giriş yalnızca sayfanın kazara açılmasını önler. Gizli kalması gereken bilgi eklemeyin.
- Girişten sonra eğitmen adını seçer; **🗂️ Hazırlık ve program** sayfasında (derste kullanılmaz) çizelgedeki kendi blokları (tarih, saat, şube), her bloğun iki dersi (akış 45 dakikaya ölçeklenmiş, konuşma metni, istemler, notlar), blok bağlamı (önceki/sonraki eğitmen, şubenin açılış/kapanışı) ve hazırlık listesi yer alır.
- **Eğitmen Ders Çizelgesi:** tüm şubelerin haftalık tablosu ve çizelge–resmî program ders saati karşılaştırması.
- **Şube programları:** `katilimci.html?sube=A#/sube/A` bağlantısı kursiyerleri doğrudan şubelerinin programına götürür.

| Dosya | İçerik |
|---|---|
| `data/cizelge.js` | Eğitmen Ders Çizelgesi (76 blok, 9 eğitmen, 4 şube) |
| `data/blokplan.js` | Her bloğa hangi iki dersin konacağı (konunun şubedeki blok sayısına göre) |
| `data/ekdersler.js` | Çizelgeye özel 18 ders (yoğunlaştırılmış `y_…`, derinleştirme `x_…`) |
| `data/konusma-ek.js` | Bu derslerin eğitmen konuşma metinleri |
| `assets/sunum.js`, `assets/sunum.css` | Canlı ders: deste üretimi; tahta, ders yönetimi (telefon) ve katılımcı görünümleri |
| `data/icerik1.js` … `icerik5.js`, `data/icerik-ek.js` | Sunumdaki konu anlatımı slaytları (tanımlar, tablolar, örnekler); her ders ve aşama için. Tahtada ve katılımcı ekranında görünür |
| `data/etkinlik.js` | Derslerdeki etkileşimli etkinlikler: oylama, bilgi yoklaması, kelime bulutu, Fikir Panosu, ölçek (Padlet ve Mentimeter yerine) |
| `assets/durum.js` | Ortak kurs durumu: eğitmenlerin “tamamlandı” işaretleri ve “ders başladı / katılımcılara açık” işareti (imzalı), tüm cihazlarda canlı; cihazlarda saklanır, aracı kaydı kaybolursa geri yüklenir |
| `assets/canli.js` | Cihazlar arası canlı bağlantı (MQTT/WebSocket, ntfy yedeği, aynı cihaz) |
| `assets/logo/` | MARİFET ve MEB Din Öğretimi Genel Müdürlüğü logoları (şablondan, değiştirilmeden) |

## Canlı ders: tahta + eğitmen telefonu + katılımcı ekranı

**İki ekran:** 📱 **Kılavuz** eğitmenin telefonunda veya kendi bilgisayarındadır; dersin akışı, söylenecek cümleler, örnekler, ara sorular ve beklenen cevaplar buradadır ve yalnız eğitmen görür. 📽️ **Sunum** akıllı tahtadadır; dersin tüm içeriği (önce kazanımlar, sonra konu anlatımı ve uygulama adımları, istemler, dosyalar, oylamalar) buradadır. Katılımcı slaytlar arasında **kendisi geçer** (eğitmen ilerleyince katılımcının ekranı kendiliğinden değişmez); sayfayı açtığında eğitmenin o anki slaytından başlar, istediğinde “● Eğitmenin slaytına git” düğmesiyle eğitmenin olduğu yere atlar.

**Ders kilidi:** Katılımcı sayfasında bir bloğun içeriği (canlı ekran, ders kartları, istemler, dosyalar, arama sonuçları) eğitmen dersi başlatana kadar görünmez; yalnız gün, saat, konu adı ve eğitmen görünür. Eğitmen kılavuzun üstündeki **▶ Dersi başlat · katılımcılara aç** düğmesine basar (tahtadaki denetim çubuğunda **🔒 Katılımcılara aç**, hazırlık sayfasındaki blok kartında **Katılımcılara açık** kutusu da aynı işi görür). Ders gününde ve saatinde (başlangıçtan 30 dk önce – bitişten 30 dk sonra) sunum açılınca veya ilerletilince ders kendiliğinden açılır. Katılımcı ekranı kilitliyken bekler ve ders açılınca yenilemeden açılır. İşlenmiş (tamamlandı işaretli) dersler açık kalır. Not: Bu bir görünürlük düzenidir; içerik herkese açık site dosyalarında durduğu için gerçek bir gizlilik sağlamaz.

**Etkinlikler (Padlet ve Mentimeter yerine):** Derslerin içinde oylama, bilgi yoklaması (doğru cevap eğitmen açınca görünür), kelime bulutu, Fikir Panosu (gruba göre fikir/ürün bağlantısı) ve 1–5 ölçek slaytları vardır; her dersin sonunda “ne kadar anladınız” ölçeği otomatik eklenir. Katılımcılar yanıtı katılımcı sayfasından verir; sonuçlar tahtada (çubuk grafik, kelime bulutu, fikir kartları) ve eğitmenin kılavuzunda canlı görünür. Kılavuzdan doğru cevap gösterilir, uygunsuz paylaşım gizlenir, etkinlik sıfırlanır. Katılımcı sayfasında şubenin dersi sürerken her sayfada “Şu an dersiniz var · Derse katıl” şeridi çıkar.

**Kurs ilerlemesi (ortak):** Eğitmen kılavuzda her dersin sonunda “✅ … dersi tamamladım” (kapanışta “Bloğu tamamla”) düğmesine ya da başlıktaki “1. ders / 2. ders” çiplerine basar; eğitmen sayfasındaki blok kartında da “1. ders / 2. ders” kutuları vardır. İşaret tüm eğitmenlerin ve katılımcıların ekranına düşer: çizelgede ✓/◐, şube sayfalarında ilerleme çubuğu, sıradaki eğitmenin blok kartında “önceki ders tamamlandı”, **📊 Kurs ilerlemesi** sayfasında (`#/ilerleme`) konu × şube tablosu ve son işaretlenenler.

**Cihaza göre açılış:** Eğitmen girişinde kullanıcı adı ve şifrenin yanında eğitmen adı ve “Bu cihazda ne açılsın?” seçilir (cihazda hatırlanır):
- **📱 Kılavuz** (telefonda varsayılan) → `#/kilavuz`: sıradaki ders ve “Kılavuzu aç ve dersi yönet”. Kılavuzda her slayt tek sayfalık bir karttır: **🎯 AMAÇ** (bu slaytın amacı, bölüm ve süre; konu slaytlarında ana mesaj), ardından **SIRAYLA** numaralı **SÖYLEYİN** (cümleler), **YAPIN** (eylem ve etkinlikler), **SORUN** (beklenen cevaplarla). Aşamanın konuşma metni o aşamanın slaytlarına sırası bozulmadan dağıtılır (her slaytta yalnız o slaytta söylenecekler; tekrar yok). Uzun eğitmen notları bölüm slaytında katlanır kutudadır. Tahtadaki aşama slaytları “Bu bölümde” listesi ve aşama yol çubuğu gösterir. Kılavuz içeriği katılımcı sayfasına hiç yüklenmez.
- **📽️ Sunum** (büyük ekranda varsayılan) → `#/tahta`: şablonun kapak tasarımında sıradaki ders ve büyük “Sunumu başlat”; telefondan kılavuzu açmak için QR kodu.
- **🗂️ Hazırlık ve program** → derse hazırlık: çizelge, ders içerikleri, hazırlık listesi (derste kullanılmaz).

Her blok (ve 40 saatlik plandaki her ders) için MARİFET slayt şablonunda bir deste otomatik üretilir; aynı deste üç görünümde, aynı slayt numarasıyla açılır:

| Görünüm | Adres | Kim | Ne görür |
|---|---|---|---|
| **Tahta** | `index.html#/sunum/<blok>` | Tahtadaki bilgisayar (eğitmen girişi) | Şablondaki slaytlar (1600×900, ekrana ölçeklenir); F tam ekran, B siyah ekran, kumanda/ok tuşları, dokunma/kaydırma |
| **Ders yönetimi** | `index.html#/yonet/<blok>` | Eğitmenin telefonu (yalnız eğitmen) | Tahtadaki slayt, o an **söyleyeceği** ve **yapacağı**, eğitmen notları, ders sonu cevapları, plan saati (geride/zamanında), süre, sıradaki slayt, slayt listesi; büyük İleri/Geri |
| **Canlı ders** | `katilimci.html#/canli/<blok>` | Kursiyerler (QR ile) | O anki slaytın telefona uygun hâli: **İstemi kopyala**, **kodu kopyala/indir**, **dosyaları indir**, araç bağlantıları; kursiyer slaytlar arasında kendisi geçer; “● Eğitmenin slaytına git” ile eğitmenin olduğu slayta atlar |

Deste içeriği: kapak, katılımcı QR’ı, gündem, her ders için bölüm sayfası, kazanımlar, ders akışı, her aşama (süre ve saatiyle) ve o aşamanın **konu anlatımı** (tanım, açıklama, tablo, örnek), araçlar ve dosyalar, uygulama adımları, çalışma metni, hazır istemler, kodlar, ders sonu soruları, kapanış.

**Eşleme:** Cihazlar aynı bloğu açınca aynı “oda”da buluşur; ek bir kod gerekmez (`assets/canli.js`). Mesajlar hesapsız, herkese açık MQTT aracıları (WebSocket) üzerinden, bunlar engelliyse 443 portundan ntfy.sh üzerinden iletilir; aynı bilgisayardaki pencereler arasında ağ gerekmez. Yalnız slayt numarası, zaman ve imza gönderilir. Tahtayı yönetme komutları eğitmen girişinde üretilen anahtarla imzalanır; katılımcılar tahtayı yönetemez. **Aynı anda birden çok eğitmen:** Her blok kendi şubesinin odasıdır (blok kodu şubeyi içerir: `A-M1-1`, `B-M1-1`…); aynı saatte farklı şubelerde ders anlatan eğitmenlerin tahtaları, telefonları ve katılımcı ekranları birbirine karışmaz. Tek ders sunumunda (`#/sunum/d/<ders>`) oda eğitmene özeldir. Başka eğitmenin bloğu açılırsa cihaz **önizleme**dedir: bağlanmaz, o şubenin tahtasını ve katılımcılarını etkilemez, dersi açıp kapatamaz; yerine derse giren eğitmen “Bu dersi ben yürütüyorum” onayıyla yönetimi alır. Hazırlık sayfasında başka eğitmenin bloğunu işaretlemeden önce onay istenir. Tahta ana ekranında eğitmenin adı büyük yazar (“Siz değil misiniz? Eğitmen değiştir”). 6 eğitmenle eşzamanlı test: 6 tahta + 6 katılımcı aynı anda, önizleme, tek ders ve aynı anda ders başlatma. Kurumun kendi aracısı kullanılacaksa adresler `window.MARIFET_CANLI = { mqtt: ['wss://…'], ntfy: 'https://…' }` ile değiştirilebilir. Ağ yoksa tahta kendi başına çalışır.

## GitHub Pages ile yayımlama

1. GitHub’da depo → **Settings → Pages**.
2. **Source: Deploy from a branch** → Branch olarak bu dosyaların bulunduğu dalı ve **/ (root)** klasörünü seçin → **Save**.
3. 1–2 dakika sonra site `https://<kullanıcı-adı>.github.io/<depo-adı>/` adresinde yayında olur.

> Site tamamen statiktir (HTML/CSS/JS); derleme adımı gerekmez. `.nojekyll` dosyası Jekyll işlemesini kapatır.

## Yerelde açma

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın. (Dosyaya çift tıklayarak açmak da çalışır; yalnızca kod dosyalarının istem kutusuna otomatik yüklenmesi ve kamera sunucu gerektirir.)

## Klasör yapısı

| Yol | İçerik |
|---|---|
| `index.html`, `assets/` | Uygulama (arayüz, stil, yönlendirme) |
| `data/kurs.js` | Kurs bilgileri, modüller, hazırlık listesi, dosyalar |
| `data/program.js` | Resmî program metni, kazanım–ders ve yöntem–ders eşleştirmeleri |
| `data/konusma1.js` … `data/konusma5.js` | Eğitmen konuşma metinleri (her dersin akış satırlarıyla aynı sırada) |
| `data/katilimci.js` | Katılımcı sayfasına özel giriş, hazırlık, adımlar ve gizlenen istemler |
| `katilimci.html` | Katılımcı sayfası (aynı uygulama, katılımcı modu) |
| `data/gun1.js` … `data/gun5.js` | Günlük ders içerikleri ve istemler |
| `data/araclar.js` | Araç kütüphanesi |
| `data/sinav.js` | 50 soruluk deneme sınavı |
| `dosyalar/` | Excel şablonu, CSV veri setleri, Antigravity örnek klasörü (`marifet-ajan/` ve zip’i), Apps Script dosyaları |
| `araclar/` | Teachable Machine test sayfası, yazdırılabilir kartlar |
| `scripts/sinav-form-uret.js` | `data/sinav.js` değişince Google Form kodunu yeniden üretir: `node scripts/sinav-form-uret.js` |

## İçeriği düzenleme

Ders içerikleri `data/gunN.js` dosyalarındaki düz JavaScript nesneleridir. Bir istemi değiştirmek için ilgili dersin `istemler` dizisindeki `metin` alanını düzenleyin. Ücretsiz plan koşulları, model adları ve çağrı tarihleri sık değiştiği için kurs öncesi **Araç Kütüphanesi** ve **Kurs Öncesi Hazırlık** listelerini gözden geçirin.

## Önemli notlar

- Site herkese açıktır: deneme sınavı sorularını gerçek sınavda değiştirerek kullanın.
- Hiçbir istemde ve dosyada öğrenci/kişisel veri kullanılmaz; veri setleri sentetiktir.
- Bu rehber resmî bir MEB yayını değildir; mevzuat ve çağrılar için daima güncel resmî kaynaklara başvurun.
