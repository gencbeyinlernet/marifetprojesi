/* Konuya uygun ikon ve illüstrasyon üretimi (slaytlar için).
   İkon çizimleri: assets/vendor/ikonlar.js (Lucide, ISC). Burada yalnız anahtar kelime eşlemesi ve çizim mantığı var. */
(function () {
  'use strict';
  var IK = window.MARIFET_IKON || {};
  // [anahtar parçalar (küçük harf), ikon]: sıra önceliktir (özelden genele)
  var KONU = [[["kelime bulutu"],"cloud"],
    [["oylama","anket","yoklama"],"vote"],
    [["fikir panosu","pano"],"sticky-note"],
    [["qr"],"qr-code"],
    [["notebooklm","not defteri"],"notebook-pen"],
    [["perplexity","kaynaklı araştırma","web’de ara","internette ara"],"globe"],
    [["kişisel veri","gizlilik","mahremiyet","anonim"],"lock-keyhole"],
    [["politika belgesi","politika","eylem planı (2025","belge"],"scroll-text"],
    [["yönerge","kılavuz","mevzuat","yönetmelik","kvkk","kanun"],"book-marked"],
    [["etik kurul","etik beyan","yazek"],"stamp"],
    [["etik","adalet","önyargı","yanlılık"],"scale"],
    [["güvenlik","güvenli","enjeksiyon","koru"],"shield-check"],
    [["telif","lisans","creative commons"],"copyright"],
    [["halüsinasyon","uydurma","yanlış öncül","yanıltıcı","sahte","deepfake","derin sahte"],"triangle-alert"],
    [["doğrula","doğrulama","teyit","kontrol listesi","kontrol et"],"badge-check"],
    [["kaynak","doi","makale","literatür"],"library"],
    [["ajan","otonom"],"bot"],
    [["iş akışı","otomasyon","akış şeması","n8n"],"workflow"],
    [["iletişim"],"megaphone"],
    [["ekip","tuckman"],"users"],
    [["galeri"],"image"],
    [["pdy","döngü"],"refresh-cw"],
    [["canlı demo","gösterim","demo"],"monitor"],
    [["quiz","oyunlaştır"],"gamepad-2"],
    [["motive","motivasyon"],"flame"],
    [["avatar"],"user-round"],
    [["altyazı"],"captions"],
    [["klip"],"clapperboard"],
    [["kavram kartı","kart"],"layout-grid"],
    [["korelasyon","neden olmak","birlikte art"],"chart-scatter"],
    [["fon","hibe"],"hand-coins"],
    [["görünürlük"],"megaphone"],
    [["matris"],"layout-grid"],
    [["istem","prompt","sohbet","chatgpt","gemini","copilot","claude","dil modeli","token"],"message-square-text"],
    [["sinir ağ","nöron","katman","derin öğrenme","cnn","evrişim"],"network"],
    [["makine öğrenme","eğitim verisi","teachable","model eğit","sınıflandır","etiket"],"brain-circuit"],
    [["karar ağacı","karar"],"git-fork"],
    [["kümele","kümeleme"],"boxes"],
    [["regresyon","tahmin"],"trending-up"],
    [["karışıklık matrisi","doğruluk oranı","başarı oranı","metrik","f1"],"grid-3x3"],
    [["aşırı öğrenme","ezber"],"triangle-alert"],
    [["orange","veri analiz","görselleştir","grafik","kutu grafiği","histogram","istatistik","dağılım"],"chart-column"],
    [["veri seti","veri kümesi","csv","tablo","excel","e-tablo"],"sheet"],
    [["veri"],"database"],
    [["el hareketi","el tanıma","kamera","mediapipe","bilgisayarlı görü","yaya geçidi"],"eye"],
    [["python","spyder","sanal ortam","terminal","kod","colab","program yaz","html"],"code-xml"],
    [["görsel üret","görsel","resim","fotoğraf","çizim","afiş","infografik","canva"],"image"],
    [["video","animasyon","film"],"clapperboard"],
    [["müzik","şarkı","beste"],"music"],
    [["ses","podcast","seslendir","konuşma"],"mic"],
    [["sunum","slayt","gamma"],"presentation"],
    [["çeviri","türkçe","dil "],"languages"],
    [["erişilebilir","engelli","özel gereksinim"],"accessibility"],
    [["proje teklifi","teklif","başvuru"],"file-signature"],
    [["erasmus","avrupa","ab "],"euro"],
    [["bütçe","maliyet","harcama","kaynak planı"],"wallet"],
    [["gantt","takvim","zaman çizelge","vade","tarih"],"calendar-range"],
    [["risk"],"shield-alert"],
    [["paydaş"],"users-round"],
    [["sorun ağacı","problem","sorun"],"circle-alert"],
    [["amaç ağacı","hedef","amaç"],"target"],
    [["mantıksal çerçeve","mçm","çerçeve"],"layout-grid"],
    [["izleme","gösterge","izle"],"gauge"],
    [["kirkpatrick","etki analiz","etkisi","sonuç zinciri","çıktı"],"trending-up"],
    [["sürdürülebil"],"recycle"],
    [["sıfır atık","geri dönüşüm","atık"],"recycle"],
    [["afet","deprem"],"siren"],
    [["dijital vatandaş"],"globe-lock"],
    [["okuma"],"book-open-text"],
    [["stem","fen bil","deney seti"],"flask-conical"],
    [["matematik"],"sigma"],
    [["mentor","koçluk","grow","geri bildirim","sbi"],"messages-square"],
    [["yetişkin","andragoji","kolb","deneyim"],"user-round-check"],
    [["oyun","simülasyon","canlandırma"],"gamepad-2"],
    [["vaka","senaryo"],"file-search"],
    [["katılımcı merkezli","etkinlik tasarım","etkinlik"],"puzzle"],
    [["sınav","ölçme","değerlendirme","rubrik","puan"],"clipboard-check"],
    [["soru"],"circle-help"],
    [["samr","tpack","teknoloji entegr"],"layers"],
    [["eylem planı","eylem","plan"],"clipboard-list"],
    [["proje"],"folder-kanban"],
    [["portfolyo","ürün"],"folder-open"],
    [["sertifika","kurs belgesi"],"award"],
    [["okul"],"school"],
    [["veli","aile"],"users"],
    [["öğrenci"],"graduation-cap"],
    [["öğretmen","eğitici","eğitmen"],"presentation"],
    [["sınıf","ders planı","ders"],"book-open"],
    [["tanışma","beklenti"],"hand-heart"],
    [["paylaşım","paylaş","sunar"],"share-2"],
    [["kapanış","özet"],"flag"],
    [["araç seç","araç","uygulama"],"wrench"],
    [["fikir","yaratıcı","beyin fırtınası","tasarım"],"lightbulb"],
    [["araştır","incele","analiz"],"search"],
    [["yapay zekâ","yapay zeka","yz"],"sparkles"]];
  // Uygulama adımlarındaki fiiller
  var EYLEM = [[["yükle","yüklen"],"upload"],
    [["indir"],"download"],
    [["kopyala"],"copy"],
    [["yapıştır"],"clipboard-paste"],
    [["karşılaştır"],"git-compare"],
    [["kaydet"],"save"],
    [["paylaş","gönder"],"send"],
    [["dinle"],"headphones"],
    [["izle","izleyin"],"eye"],
    [["oku"],"book-open-text"],
    [["sor","soru"],"circle-help"],
    [["puan","değerlendir","rubrik"],"clipboard-check"],
    [["düzelt","düzenle","iyileştir","revize"],"pencil"],
    [["ekle"],"circle-plus"],
    [["çalıştır","başlat","oynat"],"play"],
    [["test","dene"],"test-tube"],
    [["seç"],"list-checks"],
    [["oluştur","üret","tasarla"],"wand-sparkles"],
    [["yaz","not al","doldur"],"pen-line"],
    [["ayar","dil"],"settings"],
    [["adres","gir","aç","tıkla","oturum"],"mouse-pointer-click"],
    [["eğit"],"brain-circuit"],
    [["grafik","analiz"],"chart-column"],
    [["sun","anlat"],"presentation"],
    [["kontrol","doğrula"],"badge-check"]];
  function duz(t) { return String(t || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').toLocaleLowerCase('tr'); }
  function svg(ad, sinif) {
    var p = IK[ad] || IK['circle-check'] || '';
    return '<svg class="ik' + (sinif ? ' ' + sinif : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }
  // Metinde geçen tüm eşleşmeler, metindeki konumuna göre sıralı
  function hepsi(metin, tablo) {
    var t = duz(metin), l = [];
    (tablo || KONU).forEach(function (s, sira) {
      var en = -1; s[0].forEach(function (k) { var i = t.indexOf(k); if (i >= 0 && (en < 0 || i < en)) en = i; });
      if (en >= 0 && !l.some(function (x) { return x.ad === s[1]; })) l.push({ ad: s[1], i: en, sira: sira });
    });
    return l.sort(function (a, b) { return a.i - b.i || a.sira - b.sira; }).map(function (x) { return x.ad; });
  }
  // Metinde geçen eşleşmeler, tablo önceliğine göre (özelden genele)
  function oncelik(metin, tablo) {
    var t = duz(metin); return (tablo || KONU).filter(function (s) { return s[0].some(function (k) { return t.indexOf(k) >= 0; }); }).map(function (s) { return s[1]; });
  }
  function bul(metin, yedek, tablo) {
    var t = duz(metin), r = null;
    (tablo || KONU).some(function (s) { if (s[0].some(function (k) { return t.indexOf(k) >= 0; })) { r = s[1]; return true; } return false; });
    return r || yedek || null;
  }
  function eylem(metin, yedek) { return bul(metin, null, EYLEM) || bul(metin, yedek); }
  // Liste için ikonlar: önce vurgulu kısım (<strong>), sonra tüm madde; aynı ikon tekrarlanmaz
  function liste(maddeler, yedekler, tablo) {
    var kul = {}, yd = (yedekler || ['circle-check', 'star', 'lightbulb', 'target', 'compass', 'rocket']).slice();
    return maddeler.map(function (m) {
      var s = String(m || ''), g = (s.match(/<strong>(.*?)<\/strong>/) || [])[1] || '';
      var aday = (g ? oncelik(g, tablo) : []).concat(hepsi(s, tablo)).concat(tablo ? hepsi(s) : []);
      var a = aday.filter(function (x) { return !kul[x]; })[0];
      if (!a) a = yd.filter(function (x) { return !kul[x]; })[0] || 'circle-check';
      kul[a] = 1; return a;
    });
  }
  /* Kahraman illüstrasyon: ortada büyük konu ikonu, çevresinde ilgili ikonlar (yörünge) */
  function kahraman(metinler, secenek) {
    secenek = secenek || {};
    var koyu = !!secenek.koyu, l = [];
    (metinler || []).forEach(function (m) { hepsi(m).forEach(function (a) { if (l.indexOf(a) < 0) l.push(a); }); });
    var bas = secenek.ana || bul((metinler || [])[0]);
    if (bas) { l = l.filter(function (a) { return a !== bas; }); l.unshift(bas); }
    ['sparkles', 'lightbulb', 'graduation-cap', 'users', 'target'].forEach(function (a) { if (l.length < 5 && l.indexOf(a) < 0) l.push(a); });
    var ana = l[0], uydu = l.slice(1, 6), W = 600, M = 300;
    var c1 = koyu ? '#0E8FA2' : '#0E2551', c2 = koyu ? '#13305F' : '#0E8FA2', ring = koyu ? '#2A4F86' : '#C9D3E3';
    var renk = ['#0E8FA2', '#F2B705', '#0E2551', '#E5534B', '#5B8DEF'];
    var id = 'kg' + Math.random().toString(36).slice(2, 8);
    var h = '<svg class="kahraman' + (koyu ? ' koyu' : '') + '" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient></defs>' +
      '<circle cx="' + M + '" cy="' + M + '" r="268" fill="none" stroke="' + ring + '" stroke-width="3" stroke-dasharray="4 14" stroke-linecap="round"/>' +
      '<circle cx="' + M + '" cy="' + M + '" r="196" fill="none" stroke="' + ring + '" stroke-width="2"/>' +
      '<circle cx="' + M + '" cy="' + M + '" r="150" fill="url(#' + id + ')"/>' +
      '<circle cx="' + M + '" cy="' + M + '" r="150" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="10"/>' +
      '<g transform="translate(' + (M - 84) + ' ' + (M - 84) + ') scale(7)" color="#fff">' + svg(ana).replace('<svg class="ik"', '<svg class="ik" width="24" height="24"') + '</g>';
    var n = uydu.length;
    uydu.forEach(function (a, k) {
      var aci = (-90 + 30 + k * (360 / n)) * Math.PI / 180, x = M + 232 * Math.cos(aci), y = M + 232 * Math.sin(aci), r = 50;
      h += '<line x1="' + (M + 150 * Math.cos(aci)) + '" y1="' + (M + 150 * Math.sin(aci)) + '" x2="' + (x - r * Math.cos(aci)) + '" y2="' + (y - r * Math.sin(aci)) + '" stroke="' + ring + '" stroke-width="3"/>' +
        '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (koyu ? '#0B1E43' : '#fff') + '" stroke="' + renk[k % renk.length] + '" stroke-width="5"/>' +
        '<g transform="translate(' + (x - 27) + ' ' + (y - 27) + ') scale(2.25)" color="' + (koyu ? '#fff' : renk[k % renk.length]) + '">' + svg(a).replace('<svg class="ik"', '<svg class="ik" width="24" height="24"') + '</g>';
    });
    [[70, 90, 8, '#F2B705'], [540, 120, 6, '#0E8FA2'], [560, 470, 9, '#F2B705'], [60, 500, 6, '#0E8FA2']].forEach(function (d) { h += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + d[2] + '" fill="' + d[3] + '"/>'; });
    return h + '</svg>';
  }
  window.MarifetIkon = { svg: svg, bul: bul, hepsi: hepsi, eylem: eylem, liste: liste, kahraman: kahraman };
})();
