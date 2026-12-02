# Marifet – Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi · Eğitmen Rehberi

MEB Millî Eğitim Akademisi **3.02.03.02.103 – Marifet Projesi Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi Kursu** (40 ders saati) için gün gün, ders ders hazırlanmış eğitmen web sitesi.

- **5 gün × 8 ders saati** (MEB hizmet içi ders saati: 50 dk). 1–3. gün yapay zekâ (24 saat), 4–5. gün proje yönetimi ve eğiticilik (14 saat) + sınav (2 saat).
- Her ders: kazanımlar, dakika dakika akış, araçlar, adım adım uygulama, kopyalanabilir hazır istemler, ürün, eğitmen notları/B planı, kontrol soruları.
- **Resmî Program ve Eşleştirme** sayfası: programın 8 bölümü birebir; 13 kazanım, konu tablosu ve öğretim yöntemleri ilgili derslere bağlı.
- Projeksiyon modu, etkinlik zamanlayıcısı, ilerleme takibi, eğitmen notları, arama; ayrı **Katılımcı Sayfası** ve QR kodu.
- Her ders için **eğitmen konuşma metni**: akıştaki her bölümde söylenecek cümleler ve yapılacak eylemler.
- Dosyalar: Proje Şablonları (Excel, formüllü), sentetik veri setleri (Orange), Proje Ajanı (Apps Script + Gemini API), Teachable Machine Model Test Sayfası, yazdırılabilir kartlar/kanvaslar, 50 soruluk deneme sınavı ve Google Form oluşturucu.

## İki bağlantı

| Sayfa | Adres | İçerik |
|---|---|---|
| **Eğitmen Kılavuzu** | `https://gencbeyinlernet.github.io/marifetprojesi/` | Akış, her bölüm için söylenecek cümleler (konuşma metni), uygulama adımları, istemler, eğitmen notları/B planı, kontrol cevapları, hazırlık listesi, deneme sınavı, katılımcı bağlantısı ve QR kodu |
| **Katılımcı Sayfası** | `https://gencbeyinlernet.github.io/marifetprojesi/katilimci.html` | Akış (sade), katılımcı adımları, kopyalanabilir istemler, indirilebilir dosyalar, kendi notları ve ilerlemesi; eğitmen notları, cevaplar ve sınav yok |

Eğitmen kılavuzundaki ⚙️ Ayarlar’da saat çizelgesi değiştirilirse katılımcı bağlantısı bu saatleri de taşır (`?bas=09:00&ders=50&ara=10&ogle=60`). Site herkese açıktır; bu ayrım bir erişim kısıtlaması değildir.

## Eğitmen girişi ve eğitmene özel programlar

- Eğitmen Kılavuzu (`index.html`) giriş ister: kullanıcı adı **marifet**, şifre kurs eğitmenlerine ayrıca bildirilir. Şifre kodda düz metin olarak yer almaz (SHA-256 özeti karşılaştırılır).
- **Uyarı:** Statik bir sitede tarayıcı tarafı giriş gerçek bir güvenlik sağlamaz; depo herkese açık olduğundan içerik `data/` dosyalarından okunabilir. Giriş yalnızca sayfanın kazara açılmasını önler. Gizli kalması gereken bilgi eklemeyin.
- Girişten sonra eğitmen adını seçer; **Benim programım** sayfasında çizelgedeki kendi blokları (tarih, saat, şube), her bloğun iki dersi (akış 45 dakikaya ölçeklenmiş, konuşma metni, istemler, notlar), blok bağlamı (önceki/sonraki eğitmen, şubenin açılış/kapanışı) ve hazırlık listesi yer alır.
- **Eğitmen Ders Çizelgesi:** tüm şubelerin haftalık tablosu ve çizelge–resmî program ders saati karşılaştırması.
- **Şube programları:** `katilimci.html?sube=A#/sube/A` bağlantısı kursiyerleri doğrudan şubelerinin programına götürür.

| Dosya | İçerik |
|---|---|
| `data/cizelge.js` | Eğitmen Ders Çizelgesi (76 blok, 9 eğitmen, 4 şube) |
| `data/blokplan.js` | Her bloğa hangi iki dersin konacağı (konunun şubedeki blok sayısına göre) |
| `data/ekdersler.js` | Çizelgeye özel 18 ders (yoğunlaştırılmış `y_…`, derinleştirme `x_…`) |
| `data/konusma-ek.js` | Bu derslerin eğitmen konuşma metinleri |
| `assets/sunum.js`, `assets/sunum.css` | Ders sunumu: slayt üretimi, tahta ve sunucu görünümü, eş zamanlama |
| `assets/logo/` | MARİFET ve MEB Din Öğretimi Genel Müdürlüğü logoları (şablondan, değiştirilmeden) |

## Ders sunumları (tahta + sunucu görünümü)

- Her blok için MARİFET slayt şablonunun (lacivert/turkuaz, Montserrat/Inter, orijinal logolar) birebir HTML karşılığı olan bir sunum otomatik üretilir: kapak, katılımcı QR kodu, gündem, her ders için bölüm sayfası, kazanımlar, ders akışı, aşama slaytları (süre ve plan saatiyle), uygulama adımları, hazır istemler, ders sonu soruları ve kapanış.
- **Sunucu görünümü** (`#/sunucu/<blok>`): eğitmenin ekranı – o anki ve sıradaki slayt, o aşamanın konuşma metni, eğitmen notları, ders sonu cevapları, plan saati ve süre sayacı.
- **Tahta görünümü** (`#/sunum/<blok>`): akıllı tahta/projeksiyon için tam ekran; yalnız katılımcıya uygun içerik. Sunucu görünümündeki **📽️ Tahtayı aç** ikinci pencereyi açar; iki pencere aynı bilgisayarda eş zamanlı ilerler (ok tuşları, sunum kumandası, dokunma/kaydırma; F tam ekran, B siyah ekran).
- Kursiyerler katılımcı sayfasında aynı sunumu açabilir (`katilimci.html#/sunum/<blok>`); istemleri oradan kopyalar.
- Eğitmen profilinden erişim: Sıradaki bloğunuz kartı, Haftalık programınız tablosundaki **🎤 Sunum** sütunu ve her blok kartı.
- 40 saatlik plandaki her dersin de tek başına sunumu vardır (`#/sunum/d/<ders>`).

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
| `dosyalar/` | Excel şablonu, CSV veri setleri, Apps Script dosyaları |
| `araclar/` | Teachable Machine test sayfası, yazdırılabilir kartlar |
| `scripts/sinav-form-uret.js` | `data/sinav.js` değişince Google Form kodunu yeniden üretir: `node scripts/sinav-form-uret.js` |

## İçeriği düzenleme

Ders içerikleri `data/gunN.js` dosyalarındaki düz JavaScript nesneleridir. Bir istemi değiştirmek için ilgili dersin `istemler` dizisindeki `metin` alanını düzenleyin. Ücretsiz plan koşulları, model adları ve çağrı tarihleri sık değiştiği için kurs öncesi **Araç Kütüphanesi** ve **Kurs Öncesi Hazırlık** listelerini gözden geçirin.

## Önemli notlar

- Site herkese açıktır: deneme sınavı sorularını gerçek sınavda değiştirerek kullanın.
- Hiçbir istemde ve dosyada öğrenci/kişisel veri kullanılmaz; veri setleri sentetiktir.
- Bu rehber resmî bir MEB yayını değildir; mevzuat ve çağrılar için daima güncel resmî kaynaklara başvurun.
