/* MARİFET sınıf paylaşım alanı (pano)
   - Her eğitmenin sınıfı için ayrı bir pano vardır: "Bağlantılar ve notlar", "Kodlar" ile "Yorum ve öneriler".
   - Her paylaşım, canlı bağlantı (assets/canli.js) üzerinden kendi "retained" konusunda saklanır (…/p/<kimlik>);
     aynı anda yapılan eklemeler birbirini ezmez. Silme, aynı konuya "silindi" kaydı yazmaktır.
   - Her cihaz panoyu kendinde de saklar; aracıda (sunucuda) bulunmayan kayıtları bağlantı kurulunca geri yükler.
   - Gönderilen veri: bağlantı, not/kod metni, kod adı, zaman, rastgele cihaz kimliği ve "eğitmen ekledi" işareti. Ad istenmez.
   - Not: Bu bir paylaşım kolaylığıdır, gizlilik sağlamaz; kişisel bilgi, şifre ve öğrenci verisi paylaşılmamalıdır. */
(function () {
  'use strict';
  var SINIR = { b: 140, u: 2000, n: 500, k: 20000, y: 1000 };
  var P = { api: null, slug: '', bag: null, h: {}, agda: {}, dinleyici: null, ag: false, geriZ: null, onek: 'marifet:' };

  function depoAnahtar(s) { return P.onek + 'pano:' + s; }
  function depoAl(s) { try { return JSON.parse(localStorage.getItem(depoAnahtar(s)) || '{}') || {}; } catch (e) { return {}; } }
  function depoYaz() { try { localStorage.setItem(depoAnahtar(P.slug), JSON.stringify(P.h)); } catch (e) {} }
  function cihazId() {
    try { var c = localStorage.getItem('marifet-pano-cihaz'); if (!c) { c = Math.random().toString(36).slice(2, 12); localStorage.setItem('marifet-pano-cihaz', c); } return c; }
    catch (e) { return 'gecici'; }
  }
  function str(x, n) { return typeof x === 'string' ? x.slice(0, n) : ''; }
  function urlGecerli(u) { try { var x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:'; } catch (e) { return false; } }
  // Gelen her kaydı doğrula ve sınırla (başkasının gönderdiği veri güvenilmezdir)
  function temizle(o) {
    if (!o || typeof o !== 'object' || typeof o.id !== 'string' || !/^[a-z0-9]{6,24}$/.test(o.id) || typeof o.z !== 'number' || !isFinite(o.z)) return null;
    if (o.sil) return { id: o.id, z: o.z, sil: 1 };
    var r = { id: o.id, z: o.z, tur: o.tur === 'k' || o.tur === 'y' ? o.tur : 'b', c: str(o.c, 16), e: o.e ? 1 : 0 };
    if (r.tur === 'k') { r.b = str(o.b, SINIR.b); r.m = str(o.m, SINIR.k); if (!r.m.trim()) return null; }
    else if (r.tur === 'y') { r.m = str(o.m, SINIR.y); if (!r.m.trim()) return null; }
    else { r.u = str(o.u, SINIR.u); r.m = str(o.m, SINIR.n); if (r.u && !urlGecerli(r.u)) r.u = ''; if (!r.u && !r.m.trim()) return null; }
    return r;
  }
  function haber() { if (P.dinleyici) { try { P.dinleyici(); } catch (e) {} } }
  function mesaj(m, kaynak) {
    if (!m || m.tip !== 'pano' || m.slug !== P.slug) return;
    var o = temizle(m.o); if (!o) return;
    if (kaynak !== 'yerel' && !(P.agda[o.id] >= o.z)) P.agda[o.id] = o.z;
    var e = P.h[o.id];
    if (!e || e.z < o.z) { P.h[o.id] = o; depoYaz(); haber(); }
  }
  function gonder(o) { if (P.bag) P.bag.gonder({ tip: 'pano', slug: P.slug, o: o }, true, 'p/' + o.id); }
  // Aracıda görünmeyen yerel kayıtları sırayla yeniden yayınla (aracı yeniden başlamış ya da kayıt çevrimdışı eklenmiş olabilir)
  function geriYukle() {
    var eksik = Object.keys(P.h).filter(function (id) { return !(P.agda[id] >= P.h[id].z); }), i = 0;
    (function sonraki() {
      if (!P.bag || !P.ag) return;
      while (i < eksik.length && P.agda[eksik[i]] >= P.h[eksik[i]].z) i++;
      if (i >= eksik.length) return;
      var o = P.h[eksik[i++]]; gonder(o); P.agda[o.id] = o.z;
      P.geriZ = setTimeout(sonraki, 400);
    })();
  }

  window.MarifetPano = {
    SINIR: SINIR,
    ac: function (api, slug, dinleyici) {
      P.api = api; P.onek = api.KAT ? 'marifet-k:' : 'marifet:';
      if (P.slug === slug && P.bag) { P.dinleyici = dinleyici; haber(); return; }
      this.kapat();
      P.slug = slug; P.dinleyici = dinleyici; P.h = depoAl(slug); P.agda = {}; P.ag = false;
      if (!window.MarifetCanli) return;
      var oda = api.sha256('pano|marifet|2026-12|' + slug).slice(0, 16);
      P.bag = window.MarifetCanli.baglan(oda, { rol: 'pano', ntfyYedek: true, ntfyKanallar: ['p'], ntfyHepsi: true }, mesaj, function (d) {
        var once = P.ag; P.ag = !!d.ag;
        if (P.ag !== once) haber();
        if (P.ag && !once) { clearTimeout(P.geriZ); P.geriZ = setTimeout(geriYukle, 5000 + Math.random() * 7000); }
      });
    },
    kapat: function () { clearTimeout(P.geriZ); if (P.bag) { P.bag.kapat(); P.bag = null; } P.slug = ''; P.ag = false; P.dinleyici = null; },
    liste: function () {
      return Object.keys(P.h).map(function (id) { return P.h[id]; }).filter(function (o) { return !o.sil; }).sort(function (a, b) { return b.z - a.z; });
    },
    al: function (id) { var o = P.h[id]; return o && !o.sil ? o : null; },
    ekle: function (veri) {
      var z = Date.now();
      var o = temizle({ id: z.toString(36) + Math.random().toString(36).slice(2, 8), z: z, tur: veri.tur, b: veri.b, u: veri.u, m: veri.m, c: cihazId(), e: P.api && !P.api.KAT ? 1 : 0 });
      if (!o || !P.slug) return false;
      P.h[o.id] = o; depoYaz(); haber(); gonder(o); if (P.ag) P.agda[o.id] = o.z;
      return true;
    },
    sil: function (id) {
      var e = P.h[id]; if (!e || e.sil) return;
      var o = { id: id, z: Math.max(Date.now(), e.z + 1), sil: 1 };
      P.h[id] = o; depoYaz(); haber(); gonder(o); if (P.ag) P.agda[id] = o.z;
    },
    // Paylaşımı ekleyen cihaz kendi kaydını, eğitmen (giriş yapmış) tüm kayıtları silebilir
    silebilir: function (o) { return !!(P.api && !P.api.KAT) || (!!o && o.c === cihazId()); },
    bagli: function () { return P.ag; },
    urlGecerli: urlGecerli
  };
})();
