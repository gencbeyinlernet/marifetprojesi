/* MARİFET kurs durumu: hangi şube hangi dersi tamamladı?
   - Eğitmen kılavuzdan (veya eğitmen sayfasından) bir dersi tamamlandı olarak işaretler.
   - İşaret, eğitmen girişinde üretilen anahtarla imzalanır ve canlı bağlantı (assets/canli.js) üzerinden
     tek bir "durum haritası" olarak yayınlanır; tüm eğitmenlerin ve katılımcıların ekranına düşer.
   - Her cihaz haritayı kendinde de saklar; aracıdaki kayıt kaybolursa ilk bağlanan eğitmen cihazı geri yükler.
   - Gönderilen veri: blok kodu, bitler (1. ders tamam = 1, 2. ders tamam = 2, katılımcılara açık = 4), zaman ve imza. Ad gönderilmez.
   - "Açık" biti: eğitmen dersi başlatınca katılımcı sayfasında o bloğun içeriği görünür; öncesinde kilitlidir. */
(function () {
  'use strict';
  var D = { api: null, h: {}, bag: null, dinleyici: [], yayinZ: null, ilkZ: null, onek: 'marifet:' };
  var ODA_METNI = 'kurs-durumu|marifet|2026-12';

  function depoAl() { try { return JSON.parse(localStorage.getItem(D.onek + 'durum') || '{}') || {}; } catch (e) { return {}; } }
  function depoYaz() { try { localStorage.setItem(D.onek + 'durum', JSON.stringify(D.h)); } catch (e) {} }
  function zNum(e) { return e ? parseInt(e[1], 36) || 0 : 0; }
  function anahtar() { return D.api && !D.api.KAT ? D.api.kontrol() : ''; }
  function imza(id, b, z) { var k = anahtar(); return k ? D.api.sha256(k + '|durum|' + id + '|' + b + '|' + z).slice(0, 12) : ''; }
  function gecerli(id, e) {
    if (!Array.isArray(e) || e.length < 3) return false;
    if (!anahtar()) return true; // katılımcı imzayı doğrulayamaz; yalnız gösterir
    return e[2] === imza(id, e[0], e[1]);
  }
  function haber() { D.dinleyici.forEach(function (f) { try { f(); } catch (e) {} }); }
  function birlestir(gelen) {
    var degisti = false, bizdeFazla = false;
    Object.keys(gelen || {}).forEach(function (id) {
      var e = gelen[id];
      if (!gecerli(id, e)) return;
      if (!D.h[id] || zNum(e) > zNum(D.h[id])) { D.h[id] = [e[0] & 7, e[1], e[2]]; degisti = true; }
    });
    Object.keys(D.h).forEach(function (id) { var g = (gelen || {})[id]; if (!g || zNum(D.h[id]) > zNum(g)) bizdeFazla = true; });
    return { degisti: degisti, bizdeFazla: bizdeFazla };
  }
  function yayinla() {
    if (!D.bag || !anahtar()) return;
    D.bag.gonder({ tip: 'durum', h: D.h }, true);
  }
  function yayinPlanla() { clearTimeout(D.yayinZ); D.yayinZ = setTimeout(yayinla, 1500 + Math.random() * 2500); }
  function mesaj(m, kaynak) {
    if (m.tip !== 'durum' || !m.h) return;
    var r = birlestir(m.h);
    if (r.degisti) { depoYaz(); haber(); }
    if (r.bizdeFazla && anahtar()) yayinPlanla(); // eksik kaydı geri yükle
  }

  window.MarifetDurum = {
    baslat: function (api) {
      if (D.api) return;
      D.api = api; D.onek = api.KAT ? 'marifet-k:' : 'marifet:';
      D.h = depoAl();
      if (!window.MarifetCanli) return;
      var oda = api.sha256(ODA_METNI).slice(0, 16);
      // Eğitmen cihazı her aracıya bağlanır; bir aracıya (yeniden) bağlandıktan 6 sn sonra, aracıdaki kaydı aldıktan ve
      // birleştirdikten sonra haritayı yeniden yayınlar: kaydı kaybolmuş ya da eksik aracı da tamamlanır.
      D.bag = window.MarifetCanli.baglan(oda, { rol: api.KAT ? 'canli' : 'durum', ntfyYedek: !!api.KAT, tumAracilar: !api.KAT }, mesaj, function (d) {
        if (d.ag && anahtar() && Object.keys(D.h).length) { clearTimeout(D.ilkZ); D.ilkZ = setTimeout(yayinla, 6000 + Math.random() * 3000); }
      });
    },
    // bitler: 1 = blokun 1. dersi tamam, 2 = 2. dersi tamam, 4 = katılımcılara açık
    al: function (id) { var e = D.h[id]; return e ? e[0] & 7 : 0; },
    zaman: function (id) { var e = D.h[id]; return e && e[0] ? zNum(e) : 0; },
    yaz: function (id, bitler) {
      if (!anahtar()) return false;
      var z = Date.now().toString(36);
      bitler = bitler & 7;
      D.h[id] = [bitler, z, imza(id, bitler, z)];
      depoYaz(); haber(); yayinla();
      return true;
    },
    tum: function () { return D.h; },
    dinle: function (f) { D.dinleyici.push(f); },
    yazabilir: function () { return !!anahtar(); }
  };
})();
