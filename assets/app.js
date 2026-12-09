/* Marifet Eğitmen Rehberi – uygulama */
(function () {
  'use strict';

  var K = window.KURS;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- Mod: eğitmen kılavuzu (index.html) veya katılımcı sayfası (katilimci.html) ---------- */
  var KAT = window.MARIFET_MOD === 'katilimci';
  var ONEK = KAT ? 'marifet-k:' : 'marifet:';
  var KK = K.katilimci || { dersler: {}, hazirlik: [] };
  var TOPLU_ZIP = 'dosyalar/marifet-kurs-dosyalari.zip';
  var KONUSMA = K.konusma || {};

  /* ---------- Kalıcı depolama (try/catch ile güvenli) ---------- */
  var depo = {
    al: function (k, v) { try { var x = localStorage.getItem(ONEK + k); return x === null ? v : JSON.parse(x); } catch (e) { return v; } },
    yaz: function (k, v) { try { localStorage.setItem(ONEK + k, JSON.stringify(v)); } catch (e) {} },
    sil: function (k) { try { localStorage.removeItem(ONEK + k); } catch (e) {} }
  };

  var VARSAYILAN_AYAR = { baslangic: '08:30', ders: 50, ara: 10, ogle: 60 };
  var ayar = Object.assign({}, VARSAYILAN_AYAR, depo.al('ayar', {}));
  var ilerleme = depo.al('ilerleme', {});
  if (!KAT) depo.sil('kursiyer'); // eski "kursiyer modu" kaldırıldı

  /* ---------- Yardımcılar ---------- */
  function normal(s) {
    return String(s || '').toLocaleLowerCase('tr')
      .replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[ıİI]/g, 'i').replace(/[öÖ]/g, 'o')
      .replace(/[şŞ]/g, 's').replace(/[üÜ]/g, 'u').replace(/[âÂ]/g, 'a').replace(/[îÎ]/g, 'i').replace(/[ûÛ]/g, 'u');
  }
  function duzMetin(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; }
  function bildir(m) {
    var b = $('#bildirim'); b.textContent = m; b.classList.add('goster');
    clearTimeout(bildir._t); bildir._t = setTimeout(function () { b.classList.remove('goster'); }, 1800);
  }
  function kopyala(metin) {
    function eski() {
      var t = document.createElement('textarea'); t.value = metin; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); bildir('Panoya kopyalandı'); } catch (e) { bildir('Kopyalanamadı'); }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(metin).then(function () { bildir('Panoya kopyalandı'); }, eski);
    } else { eski(); }
  }
  function yerTutucu(metin) {
    return esc(metin).replace(/\[([^\]\n]{1,90})\]/g, '<span class="yer-tutucu">[$1]</span>');
  }
  function dkToSaat(dk) { var h = Math.floor(dk / 60) % 24, m = dk % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
  function slotBaslangic(i) {
    var p = String(ayar.baslangic || '08:30').split(':');
    var t = (+p[0]) * 60 + (+p[1] || 0), d = +ayar.ders, a = +ayar.ara, o = +ayar.ogle;
    return i < 4 ? t + i * (d + a) : t + i * d + (i - 1) * a + o;
  }
  function saatAraligi(slot, sure) {
    return dkToSaat(slotBaslangic(slot)) + '–' + dkToSaat(slotBaslangic(slot + (sure || 1) - 1) + (+ayar.ders));
  }

  /* ---------- Veri hazırlığı ---------- */
  var MOD = {}; K.moduller.forEach(function (m) { MOD[m.id] = m; });
  var TUM_SAATLER = [];
  // Adım istemleri: kopyalama ve arama için düz metin
  function adimMetni(p) { if (p.adim && p.metin == null) p.metin = p.kodlar ? p.kodlar.map(function (k) { return k[1]; }).join('\n\n') : p.dosya ? '# ' + p.dosya.split('/').pop() + ' yükleniyor…' : ''; }
  K.gunler.sort(function (a, b) { return a.no - b.no; });
  K.gunler.forEach(function (g) {
    var slot = 0;
    g.saatler.forEach(function (s) {
      s.gun = g.no; s.slot = slot; s.sure = s.sure || 1; slot += s.sure;
      (s.istemler || []).forEach(adimMetni);
      TUM_SAATLER.push(s);
    });
  });
  var TOPLAM_SAAT = TUM_SAATLER.reduce(function (t, s) { return t + s.sure; }, 0);
  function saatBul(id) { for (var i = 0; i < TUM_SAATLER.length; i++) if (TUM_SAATLER[i].id === id) return TUM_SAATLER[i]; return null; }
  function dersNo(s) { return s.sure > 1 ? (s.slot + 1) + '–' + (s.slot + s.sure) : String(s.slot + 1); }
  function tamamlananSaat() { return TUM_SAATLER.reduce(function (t, s) { return t + (ilerleme[s.id] ? s.sure : 0); }, 0); }
  function gunTamam(g) { var t = 0, n = 0; g.saatler.forEach(function (s) { n += s.sure; if (ilerleme[s.id]) t += s.sure; }); return [t, n]; }
  /* Katılımcı görünümünde ders içeriği: adımlar, istemler, ek ve ürün katılımcıya göre */
  function kd(s) { return (KAT && KK.dersler && KK.dersler[s.id]) || {}; }
  function gAdimlar(s) { return kd(s).adimlar || s.adimlar || []; }
  function gIstemler(s) {
    var gizli = kd(s).gizliIstem || [];
    return (s.istemler || []).filter(function (p, i) { return gizli.indexOf(i) < 0; });
  }
  function gUrun(s) { return kd(s).urun || s.urun; }
  var TUM_ISTEMLER = [];
  TUM_SAATLER.forEach(function (s) {
    gIstemler(s).forEach(function (p, i) { TUM_ISTEMLER.push({ p: p, s: s, i: i }); });
  });
  function katilimciUrl(sube) {
    var u = new URL('katilimci.html', location.href);
    if (sube) { u.searchParams.set('sube', sube); u.hash = '#/sube/' + sube; }
    return u.href;
  }
  function qrSvg(metin) {
    if (typeof window.qrcode !== 'function') return '';
    try { var q = window.qrcode(0, 'M'); q.addData(metin); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); } catch (e) { return ''; }
  }
  var PR = K.program || { kazanimDers: [], dersYontem: {}, yontemler: [] };
  var DERS_KAZANIM = {};
  (PR.kazanimDers || []).forEach(function (liste, i) { liste.forEach(function (id) { (DERS_KAZANIM[id] = DERS_KAZANIM[id] || []).push(i + 1); }); });
  var DERS_ALTKONU = {};
  Object.keys(PR.altKonular || {}).forEach(function (mid) { PR.altKonular[mid].forEach(function (a) { a[1].forEach(function (id) { DERS_ALTKONU[id] = { m: mid, ad: a[0] }; }); }); });
  function dersLink(id) {
    var s = saatBul(id); if (!s) return '';
    if (KAT && !dersGorunur(id)) return '<span class="ders-kilitli" title="' + esc(s.baslik) + ' · eğitmen başlatınca açılır">G' + s.gun + '·' + dersNo(s) + '</span>';
    return '<a href="#/gun/' + s.gun + '/' + s.id + '" title="' + esc(s.baslik) + '">G' + s.gun + '·' + dersNo(s) + '</a>';
  }
  var ARAC_KULLANIM = {};
  TUM_SAATLER.forEach(function (s) {
    (s.araclar || []).forEach(function (a) { (ARAC_KULLANIM[a] = ARAC_KULLANIM[a] || []).push(s); });
  });

  /* ---------- Çizelgeye göre eklenen dersler ---------- */
  var EK = {};
  (K.ekDersler || []).forEach(function (d) {
    d.ekDers = true; d.sure = 1;
    d.istemler = (d.istemler || []).map(function (p) {
      if (!p.ref) return p;
      var kay = saatBul(p.ref[0]); return kay && kay.istemler[p.ref[1]] ? kay.istemler[p.ref[1]] : null;
    }).filter(Boolean);
    d.istemler.forEach(adimMetni);
    if (d.ekRef && !d.ek) { var er = saatBul(d.ekRef); if (er) d.ek = er.ek; }
    var kz = [], yn = [];
    (d.kaynak || []).forEach(function (id) {
      (DERS_KAZANIM[id] || []).forEach(function (n) { if (kz.indexOf(n) < 0) kz.push(n); });
      ((PR.dersYontem || {})[id] || []).forEach(function (y) { if (yn.indexOf(y) < 0) yn.push(y); });
    });
    if (kz.length) DERS_KAZANIM[d.id] = kz.sort(function (a, b) { return a - b; });
    if (yn.length && PR.dersYontem) PR.dersYontem[d.id] = yn;
    EK[d.id] = d;
  });
  function dersAl(id) { return saatBul(id) || EK[id] || null; }
  function dersGun(s) { // ders kartının renk ve gün bilgisi
    if (s.gun) return K.gunler.filter(function (g) { return g.no === s.gun; })[0];
    var k = saatBul((s.kaynak || [])[0]); return k ? dersGun(k) : K.gunler[0];
  }

  /* ---------- Eğitmen ders çizelgesi (çizelgedeki 90 dakikalık bloklar) ---------- */
  var CZ = K.cizelge || { kurs: {}, egitmenler: [], bloklar: [] };
  var BPLAN = K.blokPlan || {};
  /* Eğitmene özel ek ders (data/blokplan.js → blokEk): ör. Burak Turgut'un bloklarının başına TensorFlow Playground.
     Eşleşme: e.blok (blok kodu) ya da eğitmen + modül; e.haric'teki bloklar atlanır.
     Ek ders kendi süresini alır; bloğun öteki dersleri kalan süreye orantılı sığdırılır (b.dk). */
  function blokEkUygula(b) {
    (K.blokEk || []).forEach(function (e) {
      if (e.egitmen !== b.egitmen || (e.blok ? e.blok !== b.id : e.modul !== b.modul) || (e.haric || []).indexOf(b.id) > -1) return;
      if (b.dersler.indexOf(e.ders) > -1 || !EK[e.ders]) return;
      var ek = EK[e.ders], top = sDk(b.bit) - sDk(b.bas), ekDk = ek.blokDk || ek.dk || 20;
      var eski = b.dersler.map(function (id) { var x = dersAl(id); return (x && x.blokDk) || 45; });
      var esk = eski.reduce(function (t, x) { return t + x; }, 0), kalan = top - ekDk, dk = {}, birik = 0;
      b.dersler.forEach(function (id, i) { var d = i === b.dersler.length - 1 ? kalan - birik : Math.round(eski[i] * kalan / esk); dk[id] = d; birik += d; });
      dk[e.ders] = ekDk;
      b.dersler.unshift(e.ders); b.dk = dk; b.ek = e.ders;
    });
  }
  /* Bloktaki derslerin süreleri toplamı blok süresini tutmuyorsa (ör. 55 + 45 dk) dersler orantılı sığdırılır (b.dk). */
  function blokSureSigdir(b) {
    if (b.dk || !b.dersler.length) return;
    var top = sDk(b.bit) - sDk(b.bas);
    var eski = b.dersler.map(function (id) { var x = dersAl(id); return (x && x.blokDk) || 45; });
    var esk = eski.reduce(function (t, x) { return t + x; }, 0), dk = {}, birik = 0;
    if (esk === top) return;
    b.dersler.forEach(function (id, i) { var d = i === b.dersler.length - 1 ? top - birik : Math.round(eski[i] * top / esk); dk[id] = d; birik += d; });
    b.dk = dk;
  }
  var EGT = {}; CZ.egitmenler.forEach(function (e) { EGT[e.slug] = e; });
  function sDk(t) { var p = String(t).split(/[.:]/); return (+p[0]) * 60 + (+p[1] || 0); }
  function dkYaz(dk) { var h = Math.floor(dk / 60), m = dk % 60; return (h < 10 ? '0' : '') + h + '.' + (m < 10 ? '0' : '') + m; }
  var BLOKLAR = CZ.bloklar.slice().sort(function (a, b) { return a.tarih === b.tarih ? sDk(a.bas) - sDk(b.bas) : (a.tarih < b.tarih ? -1 : 1); });
  var SUBELER = [];
  BLOKLAR.forEach(function (b) { if (SUBELER.indexOf(b.sube) < 0) SUBELER.push(b.sube); });
  SUBELER.sort();
  var GUNLER_CZ = [];
  BLOKLAR.forEach(function (b) { if (!GUNLER_CZ.some(function (g) { return g.tarih === b.tarih; })) GUNLER_CZ.push({ tarih: b.tarih, gun: b.gun }); });
  (function () {
    var grup = {};
    BLOKLAR.forEach(function (b) { var k = b.sube + '|' + b.modul; (grup[k] = grup[k] || []).push(b); });
    Object.keys(grup).forEach(function (k) {
      var l = grup[k];
      l.forEach(function (b, i) {
        b.sira = i + 1; b.toplam = l.length; b.id = b.sube + '-' + b.modul + '-' + (i + 1);
        b.onceki = l[i - 1] || null; b.sonraki = l[i + 1] || null;
        var plan = (BPLAN[b.modul] || {})[l.length], ozel = (K.blokDers || {})[b.id];
        b.dersler = ozel ? ozel.slice() : plan && plan[i] ? plan[i].slice() : [];
        blokEkUygula(b);
        var bdk = (K.blokDk || {})[b.id];
        if (bdk && b.dersler.every(function (id) { return bdk[id] > 0; }) && b.dersler.reduce(function (t, id) { return t + bdk[id]; }, 0) === sDk(b.bit) - sDk(b.bas)) { b.dk = {}; b.dersler.forEach(function (id) { b.dk[id] = bdk[id]; }); }
        blokSureSigdir(b);
        var bb = (K.blokBaslik || {})[b.id];
        if (bb) { b.konuCizelge = b.konu; b.konu = bb.konu; b.kisaBaslik = bb.kisa; b.modulGoster = bb.modul; }
      });
    });
    SUBELER.forEach(function (sb) {
      var l = BLOKLAR.filter(function (b) { return b.sube === sb; });
      l.forEach(function (b, i) { b.subeSira = i + 1; b.subeOnceki = l[i - 1] || null; b.subeSonraki = l[i + 1] || null; });
      if (l.length) { l[0].ilk = true; l[l.length - 1].son = true; }
    });
  })();
  var BLOK = {}; BLOKLAR.forEach(function (b) { BLOK[b.id] = b; });
  function tarihYaz(t) {
    var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var p = String(t).split('-'); return (+p[2]) + ' ' + AY[(+p[1]) - 1];
  }
  function egtAd(slug) { return EGT[slug] ? EGT[slug].ad : slug; }
  function blokEtiket(b) { return b.gun + ' ' + tarihYaz(b.tarih) + ' · ' + b.bas + '–' + b.bit; }
  /* Ortak kurs durumu (assets/durum.js): her bloğun 1. ve 2. dersi tamamlandı mı, ders katılımcılara açıldı mı?
     Bitler: 1 = 1. ders tamam, 2 = 2. ders tamam, 4 = eğitmen dersi başlattı (katılımcılara açık). Tüm cihazlarda görünür. */
  var blokTamam = {};
  function durumHam(id) { return window.MarifetDurum ? window.MarifetDurum.al(id) : (blokTamam[id] ? 3 : 0); }
  function durumBit(id) { return durumHam(id) & 3; }
  /* Katılımcı bir bloğun içeriğini yalnız eğitmen dersi başlattıktan (veya ders işlendikten) sonra görür */
  function acikMi(id) { return !!durumHam(id); }
  function acikYaz(id, ac) {
    var yeni = ac ? (durumHam(id) | 4) : (durumHam(id) & 3);
    if (!window.MarifetDurum || !window.MarifetDurum.yaz(id, yeni)) { bildir('Dersi açmak için eğitmen girişi gerekir'); return false; }
    durumdanTamam(); ARAMA_DIZIN = null; return true;
  }
  /* Başka eğitmenin bloğunu (başka şube) işaretlemeden önce onay: aynı anda çalışan eğitmenler birbirinin dersini yanlışlıkla açıp kapatmasın */
  function sahipOnay(id) {
    var b = BLOK[id]; if (!b || (secEgitmen && b.egitmen === secEgitmen)) return true;
    return confirm('Bu blok ' + egtAd(b.egitmen) + ' eğitmeninin (' + b.sube + ' Şubesi).\nDeğişiklik ' + b.sube + ' Şubesinin katılımcılarını etkiler. Yerine derse giriyorsanız Tamam’a basın.');
  }
  function durumdanTamam() { blokTamam = {}; BLOKLAR.forEach(function (b) { if (durumBit(b.id) === 3) blokTamam[b.id] = true; }); }
  function durumIsaret(id) { var bt = durumBit(id); return bt === 3 ? '<span class="durum-rozet tamam" title="Tamamlandı">✓</span>' : bt ? '<span class="durum-rozet yarim" title="' + (bt === 1 ? '1. ders' : '2. ders') + ' tamamlandı">◐</span>' : ''; }
  function durumYaz(id, bit) {
    if (!window.MarifetDurum || !window.MarifetDurum.yaz(id, (bit & 3) | (durumHam(id) & 4))) { bildir('Tamamlama işareti için eğitmen girişi gerekir'); return false; }
    durumdanTamam(); return true;
  }
  function simdiDk() { var d = new Date(); return { t: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), dk: d.getHours() * 60 + d.getMinutes() }; }
  function siradakiBlok(liste) {
    var n = simdiDk();
    return liste.filter(function (b) { return !blokTamam[b.id] && (b.tarih > n.t || (b.tarih === n.t && sDk(b.bit) > n.dk)); })[0] || liste.filter(function (b) { return !blokTamam[b.id]; })[0] || null;
  }
  var secEgitmen = depo.al('egitmen', '');
  if (secEgitmen && !EGT[secEgitmen]) secEgitmen = '';
  var secSube = depo.al('sube', '');
  (function () { var q; try { q = new URLSearchParams(location.search); } catch (e) { return; } var s = (q.get('sube') || '').toUpperCase(); if (SUBELER.indexOf(s) > -1) { secSube = s; depo.yaz('sube', s); } })();
  /* ---------- Katılımcı: yalnız eğitmenin başlattığı derslerin içeriği görünür ----------
     Not: Bu bir görünürlük düzenidir, gizlilik değildir; içerik herkese açık site dosyalarında durur. */
  function katAcikBloklar() { return secSube ? BLOKLAR.filter(function (b) { return b.sube === secSube && acikMi(b.id); }) : []; }
  function katAcikDersler() {
    var l = [];
    katAcikBloklar().forEach(function (b) { b.dersler.forEach(function (id) { if (l.indexOf(id) < 0) l.push(id); }); });
    return l;
  }
  function dersGorunur(id) { return !KAT || katAcikDersler().indexOf(id) > -1; }
  function katIstemler() {
    var l = [];
    katAcikDersler().forEach(function (id) { var s = dersAl(id); if (s) gIstemler(s).forEach(function (p, i) { l.push({ p: p, s: s, i: i }); }); });
    return l;
  }
  function katDosyalar() {
    var ids = [];
    katAcikDersler().forEach(function (id) { var s = dersAl(id); ids.push(id); if (s && s.kaynak) ids = ids.concat(s.kaynak); });
    return K.dosyalar.filter(function (d) { return !d.egitmen && (!d.ilgili || !d.ilgili.length || d.ilgili.some(function (x) { return ids.indexOf(x) > -1; })); });
  }
  function kilitMesaji(baslik) {
    return '<div class="kart kilit-kart"><div class="kilit-ikon" aria-hidden="true">🔒</div><h2>' + esc(baslik || 'Bu ders henüz açılmadı') + '</h2>' +
      '<p>Dersler, eğitmeniniz dersi başlattığında bu sayfada açılır. ' + (secSube ? 'Açılan dersleriniz başlangıç sayfasında listelenir.' : 'Önce şubenizi seçin.') + '</p>' +
      '<div class="btn-satir"><a class="btn birincil" href="#/">Başlangıç</a>' + (secSube ? '<a class="btn" href="#/sube/' + secSube + '">' + secSube + ' Şubesi programı</a>' : '<a class="btn" href="#/sube">Şubemi seç</a>') + '</div></div>';
  }

  /* ---------- Eğitmen girişi (yalnızca eğitmen kılavuzu) ----------
     Not: Statik bir sitede tarayıcı tarafı giriş gerçek bir güvenlik sağlamaz; amaç sayfayı yetkisiz
     kişilerin kazara açmasını önlemektir. Şifre düz metin olarak tutulmaz, SHA-256 özeti karşılaştırılır. */
  var GIRIS_OZET = '3943b2149642caf2208071a30983d8de0d9a3f89078e77fad6e047eba384ba2a';
  function sha256(ascii) {
    function rr(v, n) { return (v >>> n) | (v << (32 - n)); }
    var bytes = unescape(encodeURIComponent(ascii)), i, j, words = [], hash = [], k = [], isP = {}, c = 0;
    for (var cand = 2; c < 64; cand++) {
      if (!isP[cand]) {
        for (i = 0; i < 313; i += cand) isP[i] = cand;
        hash[c] = (Math.pow(cand, .5) * 4294967296) | 0; k[c++] = (Math.pow(cand, 1 / 3) * 4294967296) | 0;
      }
    }
    hash = hash.slice(0, 8);
    var bl = bytes.length * 8; bytes += '\x80';
    while (bytes.length % 64 - 56) bytes += '\x00';
    for (i = 0; i < bytes.length; i++) { j = bytes.charCodeAt(i); words[i >> 2] |= j << ((3 - i) % 4) * 8; }
    words[words.length] = (bl / 4294967296) | 0; words[words.length] = bl;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), old = hash; hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
        var t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash); hash[4] = (hash[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (hash[i] >> (j * 8)) & 255; out += (b < 16 ? '0' : '') + b.toString(16); }
    return out;
  }
  function girisVar() { return KAT || (depo.al('oturum', '') === GIRIS_OZET && !!depo.al('kontrol', '')); }
  /* Bu cihaz ne için kullanılıyor: telefon → kılavuz, büyük ekran / akıllı tahta → sunum (cihazda hatırlanır) */
  function cihazRol() {
    var c = depo.al('cihaz', '');
    if (c) return c;
    var kucuk = false; try { kucuk = matchMedia('(max-width: 900px)').matches; } catch (e) {}
    return kucuk ? 'kilavuz' : 'tahta';
  }
  function girisEkrani() {
    document.body.classList.add('kilitli');
    $('#icerik').innerHTML = '<div class="giris-kapak"><div class="giris-sol"><div class="giris-no"><b>00</b><span>EĞİTMEN</span></div>' +
      '<h1>Eğitmen Girişi</h1><p>Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi Kursu</p><p><small>Bu sayfa yalnızca kursun eğitmenleri içindir.</small></p><div class="giris-cizgi"></div>' +
      '<form id="girisForm" autocomplete="on"><label>Kullanıcı adı<input name="kullanici" autocomplete="username" required></label>' +
      '<label>Şifre<input name="sifre" type="password" autocomplete="current-password" inputmode="numeric" required></label>' +
      '<label>Eğitmen<select name="egitmen" required><option value="">Adınızı seçin</option>' + CZ.egitmenler.map(function (e) { return '<option value="' + e.slug + '"' + (e.slug === secEgitmen ? ' selected' : '') + '>' + esc(e.ad) + '</option>'; }).join('') + '</select></label>' +
      '<fieldset class="giris-cihaz"><legend>Bu cihazda ne açılsın?</legend>' +
      [['kilavuz', '📱', 'Kılavuz', 'Telefon / kendi bilgisayarınız: dersin akışı, söyleyecekleriniz, sorular. Yalnız siz görürsünüz.'], ['tahta', '📽️', 'Sunum', 'Akıllı tahta: dersin tüm içeriği. Katılımcı ekranları bununla eş zamanlı ilerler.'], ['sayfa', '🗂️', 'Hazırlık ve program', 'Derste kullanılmaz: çizelge, ders içerikleri, hazırlık listesi.']].map(function (c) {
        return '<label class="cihaz-sec' + (c[0] === 'sayfa' ? ' ikincil' : '') + '"><input type="radio" name="cihaz" value="' + c[0] + '"' + (cihazRol() === c[0] ? ' checked' : '') + '><span><b>' + c[1] + ' ' + c[2] + '</b><small>' + c[3] + '</small></span></label>';
      }).join('') + '</fieldset>' +
      '<p class="giris-hata" id="girisHata" role="alert" hidden>Kullanıcı adı veya şifre hatalı.</p>' +
      '<button class="btn birincil" type="submit">Giriş yap</button></form>' +
      '<p class="giris-alt">Kursiyer misiniz? <a href="katilimci.html">Katılımcı Sayfası →</a></p></div>' +
      '<div class="giris-sag"><img class="g-marifet" src="assets/logo/marifet.png" alt="MARİFET"><img class="g-meb" src="assets/logo/meb-dogm.png" alt="T.C. Millî Eğitim Bakanlığı Din Öğretimi Genel Müdürlüğü"></div></div>';
    $('#yanMenu').innerHTML = '';
    document.title = 'Eğitmen Girişi · Marifet';
    var f = $('#girisForm'); f.kullanici.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ka = f.kullanici.value.trim().toLocaleLowerCase('tr'), si = f.sifre.value.trim();
      if (sha256(ka + ':' + si) === GIRIS_OZET) {
        depo.yaz('oturum', GIRIS_OZET); depo.yaz('kontrol', sha256('kontrol|' + ka + '|' + si)); document.body.classList.remove('kilitli');
        if (f.egitmen.value) { secEgitmen = f.egitmen.value; depo.yaz('egitmen', secEgitmen); }
        var cr = (f.querySelector('input[name="cihaz"]:checked') || {}).value || cihazRol(); depo.yaz('cihaz', cr);
        var hedef = !secEgitmen ? '#/egitmen-sec' : cr === 'kilavuz' ? '#/kilavuz' : cr === 'tahta' ? '#/tahta' : '#/benim';
        if (location.hash === hedef) yonlendir(); else location.hash = hedef;
      } else { $('#girisHata').hidden = false; f.sifre.value = ''; f.sifre.focus(); }
    });
  }

  /* ---------- Yan menü ---------- */
  function yanMenu(aktif) {
    var gunAktif = aktif.gun;
    var h = '';
    var t = tamamlananSaat();
    var bl = !KAT && secEgitmen ? egitmenBloklari(secEgitmen) : (KAT && secSube ? BLOKLAR.filter(function (b) { return b.sube === secSube; }) : null);
    if (bl && bl.length) {
      var bt = bl.filter(function (b) { return blokTamam[b.id]; }).length;
      h += '<div class="ilerleme-mini"><div class="ilerleme" aria-hidden="true"><i style="width:' + (bt / bl.length * 100) + '%"></i></div>' +
        '<div class="ilerleme-yazi">' + (KAT ? secSube + ' Şubesi: ' : 'Programınız: ') + bt + ' / ' + bl.length + ' blok tamamlandı</div></div>';
    } else {
      h += '<div class="ilerleme-mini"><div class="ilerleme" aria-hidden="true"><i style="width:' + (t / TOPLAM_SAAT * 100) + '%"></i></div>' +
        '<div class="ilerleme-yazi">' + t + ' / ' + TOPLAM_SAAT + ' ders saati tamamlandı</div></div>';
    }
    if (!KAT) {
      h += '<h5>Derste</h5><a href="#/kilavuz" class="menu-vurgu">📱 Kılavuz <small class="menu-alt">dersi yönetirsiniz · yalnız siz görürsünüz</small></a>' +
        '<a href="#/tahta" class="menu-vurgu">📽️ Sunum <small class="menu-alt">akıllı tahta + katılımcı ekranları</small></a><h5>Hazırlık</h5>';
      h += '<a href="#/benim" class="' + (aktif.sayfa === 'benim' || (aktif.sayfa === 'egitmen' && aktif.slug === secEgitmen) ? 'aktif' : '') + '">🗂️ ' + (secEgitmen ? 'Hazırlık ve programım' : 'Eğitmen seçin') +
        (secEgitmen ? '<small class="menu-alt">' + esc(egtAd(secEgitmen)) + '</small>' : '') + '</a>';
      h += '<a href="#/cizelge" class="' + (aktif.sayfa === 'cizelge' || aktif.sayfa === 'egitmen-sec' ? 'aktif' : '') + '">🗓️ Eğitmen Ders Çizelgesi</a>';
      h += '<a href="#/ilerleme" class="' + (aktif.sayfa === 'ilerleme' ? 'aktif' : '') + '">📊 Kurs ilerlemesi</a>';
    }
    if (SUBELER.length) h += '<a href="#/sube' + (secSube ? '/' + secSube : '') + '" class="' + (aktif.sayfa === 'sube' || aktif.sayfa === 'blok' ? 'aktif' : '') + '">🏫 ' + (KAT ? 'Şube programım' + (secSube ? ' (' + secSube + ')' : '') : 'Şube programları') + '</a>';
    h += '<a href="#/' + (KAT ? '' : 'genel') + '" class="' + (aktif.sayfa === 'ana' ? 'aktif' : '') + '">🏠 ' + (KAT ? 'Başlangıç' : 'Genel Bakış (40 saatlik plan)') + '</a>';
    h += '<a href="#/program" class="' + (aktif.sayfa === 'program' ? 'aktif' : '') + '">📄 ' + (KAT ? 'Kurs Programı' : 'Resmî Program ve Eşleştirme') + '</a>';
    h += '<a href="#/hazirlik" class="' + (aktif.sayfa === 'hazirlik' ? 'aktif' : '') + '">🧰 ' + (KAT ? 'Kursa Hazırlık' : 'Kurs Öncesi Hazırlık') + '</a>';
    if (!KAT) h += '<h5>Gün gün program (40 saatlik plan)</h5>';
    if (!KAT) K.gunler.forEach(function (g) {
      var gt = gunTamam(g);
      h += '<a class="gun-link ' + (gunAktif === g.no && !aktif.saat ? 'aktif' : '') + '" href="#/gun/' + g.no + '"><span class="gun-nokta" style="background:var(--' + g.renk + ')"></span>' +
        g.no + '. Gün · ' + esc(g.kisa) + '<small style="margin-left:auto;color:var(--muted);font-weight:500">' + gt[0] + '/' + gt[1] + '</small></a>';
      if (gunAktif === g.no) {
        h += '<div class="gun-alt">';
        g.saatler.forEach(function (s) {
          h += '<a href="#/gun/' + g.no + '/' + s.id + '" class="' + (ilerleme[s.id] ? 'bitti ' : '') + (aktif.saat === s.id ? 'aktif' : '') + '">' + dersNo(s) + '. ' + esc(s.kisa || s.baslik) + '</a>';
        });
        h += '</div>';
      }
    });
    h += '<h5>Kaynaklar</h5>';
    h += '<a href="#/pano" class="' + (aktif.sayfa === 'pano' ? 'aktif' : '') + '">🤝 Paylaşım Alanı</a>';
    h += '<a href="#/istemler" class="' + (aktif.sayfa === 'istemler' ? 'aktif' : '') + '">💬 ' + (KAT ? 'Derslerin istemleri' : 'İstem Kütüphanesi') + ' <small style="margin-left:auto;color:var(--muted)">' + (KAT ? katIstemler().length : TUM_ISTEMLER.length) + '</small></a>';
    h += '<a href="#/araclar" class="' + (aktif.sayfa === 'araclar' ? 'aktif' : '') + '">🛠️ Araç Kütüphanesi <small style="margin-left:auto;color:var(--muted)">' + Object.keys(K.araclar).length + '</small></a>';
    h += '<a href="#/dosyalar" class="' + (aktif.sayfa === 'dosyalar' ? 'aktif' : '') + '">📁 Dosyalar' + (KAT ? '' : ' ve Şablonlar') + '</a>';
    if (!KAT) {
      h += '<a href="#/sinav" class="' + (aktif.sayfa === 'sinav' ? 'aktif' : '') + '">📝 Deneme Sınavı (50 soru)</a>';
      h += '<h5>Bağlantılar</h5><a href="' + esc(katilimciUrl()) + '" target="_blank" rel="noopener">👥 Katılımcı Sayfası ↗</a>';
      h += '<a href="#/" data-cikis>🔒 Çıkış yap</a>';
    }
    $('#yanMenu').innerHTML = h;
  }

  /* ---------- Ana sayfa ---------- */
  function sonrakiDers() { for (var i = 0; i < TUM_SAATLER.length; i++) if (!ilerleme[TUM_SAATLER[i].id]) return TUM_SAATLER[i]; return null; }
  function gunKartlari() {
    var h = '<h2 style="margin-top:28px">Beş günlük program</h2><div class="izgara uc">';
    K.gunler.forEach(function (g) {
      var gt = gunTamam(g);
      h += '<a class="kart gun-kart" style="--gc:var(--' + g.renk + ')" href="#/gun/' + g.no + '"><span class="gun-no">' + g.no + '. Gün</span><h3>' + esc(g.baslik) + '</h3><ol>';
      g.saatler.forEach(function (s) { h += '<li>' + esc(s.kisa || s.baslik) + (s.sure > 1 ? ' (' + s.sure + ' saat)' : '') + '</li>'; });
      h += '</ol><div class="ilerleme"><i style="width:' + (gt[0] / gt[1] * 100) + '%;background:var(--' + g.renk + ')"></i></div></a>';
    });
    return h + '</div>';
  }
  function kaldigimYer(t) {
    var sonraki = sonrakiDers();
    return '<div class="kart"><h2>Kaldığınız yer</h2><div class="ilerleme"><i style="width:' + (t / TOPLAM_SAAT * 100) + '%"></i></div>' +
      '<p class="ilerleme-yazi">' + t + ' / ' + TOPLAM_SAAT + ' ders saati tamamlandı olarak işaretlendi.</p>' +
      (sonraki ? '<a class="btn birincil" href="#/gun/' + sonraki.gun + '/' + sonraki.id + '">Sıradaki ders: ' + sonraki.gun + '. Gün, ' + dersNo(sonraki) + '. ders – ' + esc(sonraki.baslik) + ' →</a>'
        : '<p><strong>Tebrikler, tüm dersler tamamlandı.</strong></p>') + '</div>';
  }
  function katilimciAnaSayfa() {
    var m = K.meta;
    var h = '<div class="ust-baslik"><span class="ust-etiket">Katılımcı Sayfası · Kod ' + esc(m.kod) + '</span>' +
      '<h1>' + esc(m.ad) + '</h1><p>' + KK.giris + '</p></div>';
    var acikB = katAcikBloklar();
    h += '<div class="sayi-kutu">' +
      '<div><b>' + TOPLAM_SAAT + '</b><span>ders saati</span></div>' +
      '<div><b>' + K.gunler.length + ' gün</b><span>günde 8 ders saati</span></div>' +
      '<div><b>' + acikB.length + '</b><span>açılan ders bloğu</span></div>' +
      '<div><b>' + katIstemler().length + '</b><span>açılan istem</span></div></div>';
    if (SUBELER.length) {
      var sec = '<div class="btn-satir">' + SUBELER.map(function (s) { return '<a class="btn' + (s === secSube ? ' birincil' : '') + '" href="#/sube/' + s + '">' + s + ' Şubesi' + (s === secSube ? ' (benim)' : '') + '</a>'; }).join('') + '</div>';
      if (!secSube) {
        h += '<div class="kart sube-kart"><h2>🏫 Önce şubenizi seçin</h2><p>Kurs ' + esc(CZ.kurs.yer || '') + '’nde ' + esc(CZ.kurs.tarih || '') + ' tarihlerinde şubeler hâlinde yapılır. Şubenizi seçin; derslerinizi eğitmeniniz başlattığında buradan takip edersiniz.</p>' + sec + '</div>';
      } else {
        var l = BLOKLAR.filter(function (b) { return b.sube === secSube; });
        var simdiB = l.filter(function (b) { var n = simdiDk(); return b.tarih === n.t && n.dk >= sDk(b.bas) - 15 && n.dk <= sDk(b.bit) + 10; })[0];
        var sira = simdiB || siradakiBlok(l);
        h += '<div class="kart sube-kart"><h2>🏫 ' + secSube + ' Şubesi</h2>';
        if (sira) h += '<p class="siradaki-zaman">' + (simdiB ? '<strong>Şu an dersiniz var:</strong> ' : 'Sıradaki dersiniz: ') + '<strong>' + esc(blokKisa(sira)) + '</strong> · ' + esc(blokEtiket(sira)) + ' · ' + esc(egtAd(sira.egitmen)) + (acikMi(sira.id) ? ' <span class="acik-rozet">● Açık</span>' : ' <span class="kilit-rozet">🔒 Eğitmen başlatınca açılır</span>') + '</p>' +
          '<p><a class="btn birincil" href="#/canli/' + sira.id + '">🔴 Canlı derse katıl</a></p>';
        h += '<details class="sube-degis"><summary>Şubeyi değiştir</summary>' + sec + '</details></div>';
        h += '<div class="kart"><h2>📂 Açılan dersler</h2>' + (acikB.length ? '<ul class="acik-liste">' + acikB.slice().reverse().map(function (b) {
          return '<li><div><strong>' + esc(blokKisa(b)) + (b.toplam > 1 ? ' <small>' + b.sira + '/' + b.toplam + '</small>' : '') + '</strong><small>' + esc(blokEtiket(b)) + ' · ' + esc(egtAd(b.egitmen)) + (durumBit(b.id) === 3 ? ' · ✓ işlendi' : '') + '</small>' +
            '<span class="acik-dersler">' + b.dersler.map(function (id) { var s = dersAl(id); return s ? esc(s.baslik) : ''; }).filter(Boolean).join(' · ') + '</span></div>' +
            '<div class="btn-satir"><a class="btn birincil kucuk" href="#/canli/' + b.id + '">📽️ Sunum</a><a class="btn kucuk" href="#/sube/' + b.sube + '/' + b.id + '">İstemler ve dosyalar</a></div></li>';
        }).join('') + '</ul>' : '<p class="ipucu">Henüz açılan ders yok. Eğitmeniniz dersi başlattığında burada görünür; sayfayı yenilemeniz gerekmez.</p>') + '</div>';
        var yak = l.filter(function (b) { return !acikMi(b.id); }).slice(0, 4);
        if (yak.length) h += '<div class="kart"><h2>🔒 Yaklaşan dersler</h2><ul class="kilit-liste">' + yak.map(function (b) { return '<li><span>' + esc(blokEtiket(b)) + '</span><strong>' + esc(blokKisa(b)) + '</strong><small>' + esc(egtAd(b.egitmen)) + '</small></li>'; }).join('') + '</ul><p class="ipucu">İçerik, eğitmen dersi başlattığında açılır.</p></div>';
      }
    }
    h += '<div class="kart"><h2>Bu sayfa nasıl çalışır?</h2><ol><li>Derse girince <strong>🔴 Canlı derse katıl</strong>’a dokunun veya tahtadaki QR kodu okutun.</li><li>Eğitmen dersi başlatınca sunum ekranınıza gelir; eğitmen ilerledikçe sizinki de ilerler.</li><li>Uygulama adımları, kopyalanabilir istemler, indirilecek dosyalar ve oylamalar sunumun içindedir.</li><li>Ders içerikleri, eğitmen başlatmadan görünmez.</li></ol></div>';
    h += '<div class="izgara iki"><div class="kart"><h2>🧰 Kursa gelmeden önce</h2><p>Açmanız gereken hesaplar, kendi bilgisayarınıza kurabileceğiniz programlar, derslerde kullanılacak siteler ve indireceğiniz dosyalar tek sayfada.</p>' +
      '<div class="btn-satir"><a class="btn birincil" href="#/hazirlik' + (secSube ? '/' + secSube : '') + '">Kursa Hazırlık sayfasını aç</a><a class="btn" href="' + TOPLU_ZIP + '" download>📦 Tüm dosyalar (ZIP) ⬇</a></div></div>';
    h += '<div class="kart"><h2>Uygulamalar nasıl yapılır?</h2>' + m.grupProjesi + '</div></div>';
    h += '<div class="kart"><h2>Kursun kazanımları</h2><ol>' + m.kazanimlar.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ol></div>';
    h += '<div class="kart"><h2>Ölçme ve değerlendirme</h2>' + liste(PR.olcme ? PR.olcme.map(esc) : []) + (function () { var sb = BLOKLAR.filter(function (b) { return b.modul === 'M12' && (!secSube || b.sube === secSube); })[0]; return sb ? '<p>Sınav: <strong>' + esc(blokEtiket(sb)) + '</strong>' + (secSube ? '' : ' (tüm şubeler)') + '.</p>' : '<p>Sınavın tarih ve saati kurs yönetimince duyurulur.</p>'; })() + '</div>';
    return h;
  }
  function baglantiKarti() {
    var u = katilimciUrl(), e = new URL('index.html', location.href).href;
    return '<div class="kart baglanti-kart"><h2>Bağlantılar</h2><div class="baglanti-izgara"><div>' +
      '<p><strong>🧑‍🏫 Eğitmen Paneli (bu site):</strong> 📱 Kılavuz, 📽️ Sunum, hazırlık sayfaları ve deneme sınavı. Kursiyerlerle paylaşmayın.</p>' +
      '<p class="baglanti-url"><code>' + esc(e) + '</code></p>' +
      '<p><strong>👥 Katılımcı Sayfası:</strong> kursiyerlerin derse canlı katıldığı sayfa. Bir dersin içeriği, istemleri ve dosyaları ancak siz dersi başlattığınızda açılır. Eğitmen notları, cevaplar ve sınav yoktur.' +
      (u.indexOf('?') > -1 ? ' Bağlantı, ⚙️ Ayarlar’daki saat çizelgenizi de taşır.' : '') + '</p>' +
      '<p class="baglanti-url"><code id="katUrl">' + esc(u) + '</code></p>' +
      '<div class="btn-satir"><button class="btn birincil kucuk" data-kopyala-metin="' + esc(u) + '">Bağlantıyı kopyala</button>' +
      '<button class="btn kucuk" data-qr-yansit>📽️ QR kodu yansıt</button><a class="btn kucuk" href="' + esc(u) + '" target="_blank" rel="noopener">Katılımcı sayfasını aç ↗</a></div>' +
      '</div><div class="qr-kutu" aria-label="Katılımcı sayfası QR kodu">' + qrSvg(u) + '</div></div></div>';
  }
  function anaSayfa() {
    if (KAT) return katilimciAnaSayfa();
    var m = K.meta;
    var t = tamamlananSaat();
    var sonraki = sonrakiDers();
    var h = '<div class="ust-baslik"><span class="ust-etiket">Eğitmen Paneli · ' + esc(m.kurum) + ' · Kod ' + esc(m.kod) + '</span>' +
      '<h1>' + esc(m.ad) + '</h1><p>' + m.giris + '</p></div>';
    h += '<div class="kart sube-kart"><h2>👤 Eğitmene özel programlar</h2><p>Bu sayfa resmî programın 40 saatlik tam planıdır. Eğitmen Ders Çizelgesi’ne göre her eğitmenin kendi blokları, saatleri, şubeleri ve blok içerikleri kişisel sayfasında yer alır.</p><div class="btn-satir">' +
      (secEgitmen ? '<a class="btn birincil" href="#/benim">Benim programım (' + esc(egtAd(secEgitmen)) + ')</a>' : '<a class="btn birincil" href="#/egitmen-sec">Eğitmen seçin</a>') +
      '<a class="btn" href="#/cizelge">Haftalık çizelge</a><a class="btn" href="#/sube">Şube programları</a></div></div>';
    h += baglantiKarti();
    h += '<div class="sayi-kutu">' +
      '<div><b>' + TOPLAM_SAAT + '</b><span>ders saati (50 dk)</span></div>' +
      '<div><b>' + K.gunler.length + ' gün</b><span>günde 8 ders saati</span></div>' +
      '<div><b>24</b><span>saat yapay zekâ (1–3. gün)</span></div>' +
      '<div><b>14 + 2</b><span>saat proje/eğiticilik + sınav</span></div>' +
      '<div><b>' + TUM_ISTEMLER.length + '</b><span>hazır istem</span></div>' +
      '<div><b>' + Object.keys(K.araclar).length + '</b><span>araç ve kaynak</span></div></div>';

    h += kaldigimYer(t);
    h += gunKartlari();

    h += '<div class="kart"><h2>Konuların dağılımı (resmî program) ve ilgili dersler</h2><div class="tablo-sar"><table><thead><tr><th>Modül</th><th>Konu</th><th>Süre</th><th>Bu rehberdeki dersler</th></tr></thead><tbody>';
    K.moduller.forEach(function (md) {
      var dersler = TUM_SAATLER.filter(function (s) { return s.modul === md.id; });
      h += '<tr><td><span class="etiket">' + md.id + '</span></td><td><strong>' + esc(md.ad) + '</strong>' + (md.alt ? '<br><small style="color:var(--muted)">' + esc(md.alt) + '</small>' : '') + '</td><td>' + md.saat + ' saat</td><td>' +
        dersler.map(function (s) { return '<a href="#/gun/' + s.gun + '/' + s.id + '">G' + s.gun + '·' + dersNo(s) + '</a>'; }).join(', ') + '</td></tr>';
    });
    h += '<tr><td></td><td><strong>Toplam</strong></td><td><strong>' + K.moduller.reduce(function (a, b) { return a + b.saat; }, 0) + ' saat</strong></td><td></td></tr></tbody></table></div></div>';

    h += '<div class="izgara iki"><div class="kart"><h2>Kursun kazanımları</h2><ol>' + m.kazanimlar.map(function (k, i) {
      return '<li>' + esc(k) + ' <small style="color:var(--muted)">→ ' + (PR.kazanimDers[i] || []).map(dersLink).join(', ') + '</small></li>';
    }).join('') + '</ol><a class="btn kucuk" href="#/program">Resmî program ve tam eşleştirme →</a></div>';
    h += '<div><div class="kart"><h2>Uygulamalar nasıl yapılır?</h2>' + m.grupProjesi + '</div>';
    h += '<div class="kart"><h2>Rehber nasıl kullanılır?</h2>' + m.kullanim + '</div></div></div>';
    h += '<div class="kart"><h2>Uygulama koşulları ve ölçme-değerlendirme</h2>' + m.kosullar + '</div>';
    return h;
  }

  /* ---------- Ders kartı ---------- */
  // Adım adım uygulama kutusu: nerede, ne yapılır, tek tek kopyalanan komutlar, doğru sonuç, olmazsa
  var OS_AD = { mac: 'macOS', win: 'Windows' };
  function adimKutusu(p) {
    var osVar = (p.kodlar || []).some(function (k) { return k[0]; }) || (p.yap || []).some(function (y) { return Array.isArray(y) && y[0]; });
    var h = '<div class="istem kod istem-adim os-filtre"><div class="istem-bas"><b class="adim-no">' + p.adim + '</b><strong>' + esc(p.baslik) + '</strong><span class="istem-arac">📍 ' + esc(p.yer || '') + '</span></div><div class="adim-ic">';
    if (osVar) h += '<div class="os-sec" role="group" aria-label="İşletim sistemi"><span>Bilgisayarım:</span><button type="button" data-kos-sec="mac">macOS</button><button type="button" data-kos-sec="win">Windows</button></div>';
    if ((p.yap || []).length) h += '<ol class="adim-yap">' + p.yap.map(function (y) { var os = Array.isArray(y) ? y[0] : '', t = Array.isArray(y) ? y[1] : y; return '<li' + (os ? ' data-os="' + os + '"' : '') + '>' + (os ? '<em class="os-rozet ' + os + '">' + OS_AD[os] + '</em> ' : '') + t + '</li>'; }).join('') + '</ol>';
    var son = null, ky = K.kodYeri ? K.kodYeri(p) : '', kyH = ky && K.KOD_YER[ky] ? '<div class="kod-yer kod-yer-' + ky + '"><b>' + K.KOD_YER[ky].ik + ' ' + esc(K.KOD_YER[ky].ad) + '</b><span>' + esc(K.KOD_YER[ky].is) + '</span></div>' : '';
    if ((p.kodlar || []).length || p.dosya) h += kyH;
    (p.kodlar || []).forEach(function (k) {
      if (k[0] !== son) { if (son !== null) h += '</div>'; h += '<div class="adim-grup"' + (k[0] ? ' data-os="' + k[0] + '"' : '') + '>' + (k[0] ? '<div class="adim-grup-ad">' + OS_AD[k[0]] + '</div>' : ''); son = k[0]; }
      h += '<div class="adim-komut"><pre' + (k[1].indexOf('\n') >= 0 ? ' class="cok"' : '') + '>' + esc(k[1]) + '</pre><button class="btn kucuk" data-kopyala-metin="' + esc(k[1]) + '">Kopyala</button></div>';
    });
    if (son !== null) h += '</div>';
    if (p.dosya) h += '<div class="adim-dosya"><div class="btn-satir"><button class="btn birincil kucuk" data-kopyala>📋 Tamamını kopyala</button><a class="btn kucuk" href="' + esc(p.dosya) + '" download>⬇ Dosyayı indir</a></div><pre data-dosya="' + esc(p.dosya) + '">' + esc(p.metin) + '</pre></div>';
    h += '<p class="adim-sonuc"><b>✓ Doğru sonuç:</b> ' + (p.sonuc || '') + '</p>' + (p.hata ? '<p class="adim-hata"><b>Olmazsa:</b> ' + p.hata + '</p>' : '');
    return h + '</div></div>';
  }
  function istemKutusu(p, kaynak) {
    if (p.adim) return adimKutusu(p);
    var sinif = 'istem' + (p.kod ? ' kod' : '');
    var h = '<div class="' + sinif + '"><div class="istem-bas"><strong>' + esc(p.baslik) + '</strong>' +
      (p.arac ? '<span class="istem-arac">' + esc(p.arac) + '</span>' : '') +
      (kaynak ? '<a class="istem-arac" href="#/gun/' + kaynak.gun + '/' + kaynak.id + '">G' + kaynak.gun + ' · ' + dersNo(kaynak) + '. ders</a>' : '') +
      '<button class="btn kucuk" data-kopyala>Kopyala</button>' +
      (p.kod ? '' : '<button class="btn kucuk" data-yansit-istem>Yansıt</button>') + '</div>' +
      '<pre' + (p.dosya ? ' data-dosya="' + esc(p.dosya) + '"' : '') + '>' + (p.kod ? esc(p.metin) : yerTutucu(p.metin)) + '</pre>' +
      (p.dosya ? '<p class="istem-not"><a href="' + esc(p.dosya) + '" download>⬇ Dosya olarak indir</a></p>' : '') +
      (p.not && !KAT ? '<p class="istem-not">💡 ' + p.not + '</p>' : '') + '</div>';
    return h;
  }
  function konusmaBolumu(s, o) {
    var k = KONUSMA[s.id];
    if (KAT || !k || !k.length) return '';
    var h = '<section class="bolum konusma egitmen-ozel"><h4><span class="b-ikon">🎤</span> Eğitmen konuşma metni (söylenecekler ve yapılacaklar)</h4>' +
      '<p class="konusma-ipucu">Tırnak içindeki metin olduğu gibi okunabilir; ▸ ile başlayan satırlar sizin yapacağınız eylemlerdir.</p>';
    k.forEach(function (satirlar, i) {
      var r = s.akis && s.akis[i];
      h += '<div class="konusma-blok"><div class="konusma-bas">' + (r ? '<span>' + esc(dkOlcek(r[0], o)) + ' dk</span> ' + r[1] : '') + '</div>' +
        satirlar.map(function (x) {
          return /^▸/.test(x) ? '<p class="konusma-eylem">' + esc(x) + '</p>' : '<p class="konusma-soz">“' + esc(x) + '”</p>';
        }).join('') + '</div>';
    });
    return h + '</section>';
  }
  function dersDosyalari(s) {
    var d = K.dosyalar.filter(function (x) { return !x.egitmen && (x.ilgili || []).indexOf(s.id) > -1; });
    if (!d.length) return '';
    return '<section class="bolum"><h4><span class="b-ikon">📁</span> Bu derste kullanacağınız dosyalar</h4><div class="btn-satir">' +
      d.map(function (x) { return '<a class="btn kucuk" href="' + esc(x.yol) + '"' + (x.ac ? ' target="_blank" rel="noopener"' : ' download') + '>' + (x.ac ? '↗ ' : '⬇ ') + esc(x.ad) + '</a>'; }).join('') + '</div></section>';
  }
  function liste(arr, sinif) { return '<ul' + (sinif ? ' class="' + sinif + '"' : '') + '>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function aracCipleri(keys) {
    return (keys || []).map(function (k) {
      var a = K.araclar[k]; if (!a) return '<span class="cip">' + esc(k) + '</span>';
      return '<a class="cip" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.ad) + ' <small>↗</small></a>';
    }).join('');
  }
  /* Blok içinde 50 dk'lık ders akışını 45 dk'lık ders saatine ölçekler: "8–25" → "7–23" (+ blok içi kayma) */
  function dkOlcek(aralik, o) {
    if (!o || (o.olcek === 1 && !o.kayma)) return aralik;
    return String(aralik).replace(/\d+/g, function (n) { return String(Math.round(+n * o.olcek) + (o.kayma || 0)); });
  }
  function dersSuresi(s, o) { return o ? (o.dk || 45) : (s.dk || s.sure * 50); }
  function dersKarti(s, g, acik, o) {
    var md = MOD[s.modul] || { id: s.modul, kisa: '' };
    g = g || dersGun(s);
    var dom = o && o.dom ? o.dom : s.id;
    var tamam = o ? !!o.tamam : !!ilerleme[s.id];
    var noYaz = o ? o.no : (s.ekDers ? '+' : dersNo(s));
    var saatYaz = o ? o.saat : (s.ekDers ? (s.dk || 45) + ' dk' : saatAraligi(s.slot, s.sure));
    var h = '<article class="saat' + (tamam ? ' tamamlandi' : '') + '" id="' + dom + '" style="--gc:var(--' + g.renk + ')">';
    h += '<div class="saat-bas"><button class="saat-ac" aria-expanded="' + (acik ? 'true' : 'false') + '" aria-controls="' + dom + '-g">' +
      '<span class="saat-no">' + noYaz + '<small>DERS</small></span>' +
      '<span class="saat-baslik">' + esc(s.baslik) + '</span>' +
      '<span class="saat-alt"><span>🕘 ' + saatYaz + '</span><span class="etiket">' + md.id + ' · ' + esc(md.kisa) + (s.parca ? ' (' + s.parca + ')' : '') + '</span>' + (s.sure > 1 ? '<span class="etiket">' + s.sure + ' ders saati</span>' : '') +
      (s.ekDers && !KAT ? '<span class="etiket ek-etiket">çizelgeye özel ders</span>' : '') + '</span>' +
      '<svg class="saat-ok" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button>' +
      (o || s.ekDers || KAT ? '' : '<label class="tamam"><input type="checkbox" data-tamam="' + s.id + '"' + (tamam ? ' checked' : '') + '> Tamamlandı</label>') + '</div>';
    h += '<div class="saat-govde" id="' + dom + '-g"' + (acik ? '' : ' hidden') + '>';
    var ak = DERS_ALTKONU[s.id] || (s.altKonu ? { m: s.modul, ad: s.altKonu } : null);
    if (ak && MOD[ak.m]) h += '<p class="resmi-konu">📌 <strong>Programdaki konu:</strong> ' + esc(MOD[ak.m].ad) + (MOD[ak.m].ad !== ak.ad ? ' → <strong>' + esc(ak.ad) + '</strong>' : '') + '</p>';
    if (s.ekDers && !KAT && (s.kaynak || []).length) h += '<p class="resmi-konu">🔗 <strong>40 saatlik plandaki ilgili ders(ler):</strong> ' + s.kaynak.map(dersLink).join(', ') + '</p>';
    if (!KAT) h += '<p class="saat-ozet">' + s.ozet + '</p>'; // özet eğitmene yöneliktir; katılımcı kazanımları görür
    var snYol = o && o.blok ? o.blok + '/' + s.id : 'd/' + s.id;
    h += '<div class="saat-eylem">' + (KAT ? '<a class="btn birincil kucuk" href="#/canli/' + snYol + '">🔴 Canlı sunumu aç</a>'
      : '<a class="btn birincil kucuk" href="#/yonet/' + snYol + '">📱 Dersi yönet</a><a class="btn kucuk" href="#/sunum/' + snYol + '">📽️ Tahtada sun</a>') +
      '<button class="btn kucuk" data-yazdir-ders="' + dom + '">🖨️ Bu dersi yazdır</button></div>';

    h += '<section class="bolum"><h4><span class="b-ikon">🎯</span> ' + (KAT ? 'Bu derste neler öğreneceğiz?' : 'Kazanımlar') + '</h4>' + liste(s.kazanimlar, 'kazanim') +
      (!KAT && ((DERS_KAZANIM[s.id] || []).length || (PR.dersYontem[s.id] || []).length) ? '<div class="program-bag">' +
        ((DERS_KAZANIM[s.id] || []).length ? '<span><strong>Resmî program kazanımı:</strong> ' + DERS_KAZANIM[s.id].map(function (n) { return '<a class="etiket" href="#/program" title="' + esc(K.meta.kazanimlar[n - 1]) + '">K' + n + '</a>'; }).join(' ') + '</span>' : '') +
        ((PR.dersYontem[s.id] || []).length ? '<span><strong>Yöntem/teknik:</strong> ' + PR.dersYontem[s.id].map(function (y) { return '<span class="etiket">' + esc(y) + '</span>'; }).join(' ') + '</span>' : '') +
      '</div>' : '') + '</section>';
    if ((s.araclar && s.araclar.length) || (!KAT && s.materyal && s.materyal.length)) {
      h += '<section class="bolum"><h4><span class="b-ikon">🧰</span> ' + (KAT ? 'Kullanacağımız araçlar' : 'Araçlar ve materyal') + '</h4><div class="saat-araclar">' + aracCipleri(s.araclar) + '</div>' +
        (!KAT && s.materyal && s.materyal.length ? liste(s.materyal) : '') + '</section>';
    }
    if (KAT) h += dersDosyalari(s);
    if (s.akis && s.akis.length) {
      if (KAT) {
        h += '<section class="bolum"><h4><span class="b-ikon">⏱️</span> Dersin akışı (' + dersSuresi(s, o) + ' dk)</h4><ul class="akis-sade">' +
          s.akis.map(function (r) { return '<li><span>' + esc(dkOlcek(r[0], o)) + ' dk</span>' + r[1] + '</li>'; }).join('') + '</ul></section>';
      } else {
        h += '<section class="bolum"><h4><span class="b-ikon">⏱️</span> Ders akışı (' + dersSuresi(s, o) + ' dk' + (o && o.olcek !== 1 ? ', ' + (s.dk || 50) + ' dakikalık plan ' + dersSuresi(s, o) + ' dakikaya ölçeklendi' : '') + (o && o.kayma ? '; dakikalar blok başından itibaren' : '') + ')</h4><div class="tablo-sar"><table class="akis"><thead><tr><th>Dakika</th><th>Etkinlik</th><th>Ne yapılır?</th></tr></thead><tbody>' +
          s.akis.map(function (r) { return '<tr><td>' + esc(dkOlcek(r[0], o)) + '</td><td>' + r[1] + '</td><td>' + (r[2] || '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
      }
    }
    h += konusmaBolumu(s, o);
    var adm = gAdimlar(s);
    if (adm.length) {
      h += '<section class="bolum"><h4><span class="b-ikon">🛠️</span> ' + (KAT ? 'Yapacaklarımız' : 'Uygulama adımları') + '</h4><ol class="adimlar">' + adm.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ol></section>';
    }
    if (kd(s).ek) h += '<section class="bolum">' + kd(s).ek + '</section>';
    if (s.ek) h += '<section class="bolum">' + s.ek + '</section>';
    var ist = gIstemler(s), adimI = ist.filter(function (p) { return p.adim; });
    ist = ist.filter(function (p) { return !p.adim; });
    if (adimI.length) h += '<section class="bolum"><h4><span class="b-ikon">👣</span> Adım adım uygulama (komutları tek tek kopyalayın)</h4>' + adimI.map(adimKutusu).join('') + '</section>';
    if (ist.length) {
      h += '<section class="bolum"><h4><span class="b-ikon">💬</span> Hazır istemler (köşeli parantezleri kendi bilgilerinizle değiştirin)</h4>' +
        ist.map(function (p) { return istemKutusu(p); }).join('') + '</section>';
    }
    if (gUrun(s)) h += '<section class="bolum urun"><h4><span class="b-ikon">📦</span> ' + (KAT ? 'Bu dersin sonunda ürününüz' : 'Ürün / çıktı') + '</h4><p>' + gUrun(s) + '</p></section>';
    if (!KAT && s.notlar && s.notlar.length) h += '<section class="bolum egitmen egitmen-ozel"><h4><span class="b-ikon">🧑‍🏫</span> Eğitmen notları, ipuçları ve B planı</h4>' + liste(s.notlar) + '</section>';
    if (s.sorular && s.sorular.length) {
      h += '<section class="bolum sorular"><h4><span class="b-ikon">✅</span> ' + (KAT ? 'Kendinizi yoklayın' : 'Kontrol soruları (ders sonu)') + '</h4><ol>' +
        s.sorular.map(function (q) { return '<li>' + q[0] + (q[1] && !KAT ? ' <details class="egitmen-ozel"><summary>cevap</summary><span class="cevap">' + q[1] + '</span></details>' : '') + '</li>'; }).join('') + '</ol></section>';
    }
    h += '<section class="bolum notlarim"><h4><span class="b-ikon">📝</span> Notlarım (bu tarayıcıda saklanır)</h4><textarea data-not="' + s.id + '" placeholder="' + (KAT ? 'Bu dersle ilgili notlarınız, denediğiniz istemler, bağlantılarınız…' : 'Bu ders için kendi notlarınız, grup gözlemleri, değişiklikler…') + '">' + esc(depo.al('not:' + s.id, '')) + '</textarea></section>';
    h += '</div></article>';
    return h;
  }

  /* ---------- Eğitmen ve şube programları (çizelge) ---------- */
  function blokKisa(b) { return b.kisaBaslik ? b.kisaBaslik : b.modul === 'M4O' ? 'Orange ile Veri Analizi' : (MOD[b.modul] ? MOD[b.modul].kisa : b.konu); }
  function blokRenk(b) { var s = dersAl(b.dersler[0]); return s ? dersGun(s).renk : 'g1'; }
  /* Blokta her ders 45 dk sayılır; ders verisinde blokDk varsa o süre kullanılır (toplam yine blok süresi). */
  function blokDk(s, b) { return (b && b.dk && s && b.dk[s.id]) || (s && s.blokDk) || 45; }
  function blokBaslar(b) { var t = sDk(b.bas), r = []; b.dersler.forEach(function (id) { r.push(t); t += blokDk(dersAl(id), b); }); return r; }
  /* Bloğun tamamlama bitleri ders saatine göredir (1. ders = 1, 2. ders = 2). Ek dersli blokta ek ders ile ilk ders 1. ders saatini oluşturur. */
  function dersSaatGrubu(b, i) { var n = b.dersler.length; return n < 2 ? 2 : (i === n - 1 ? 2 : 1); }
  function blokDersSaat(b, i) { var r = blokBaslar(b); return dkYaz(r[i]) + '–' + (i === r.length - 1 ? b.bit : dkYaz(r[i + 1])); }
  function blokBaglam(b) {
    var h = '';
    if (b.ilk) h += '<li class="baglam-onemli">🚪 <strong>Bu, ' + b.sube + ' şubesinin kurstaki ilk dersi.</strong> ' + (CZ.kurs.acilis ? 'Açılış ' + CZ.kurs.acilis.bas + '–' + CZ.kurs.acilis.bit + ' arasındadır; ders ondan sonra başlar. ' : '') + 'Kendinizi tanıtın, kursun amacını ve 40 saatlik programı kısaca anlatın, kursiyerlere ' + b.sube + ' şubesinin Katılımcı Sayfası bağlantısını QR koduyla verin. <button class="btn kucuk" data-qr-yansit="' + b.sube + '">📽️ ' + b.sube + ' şubesi QR kodunu yansıt</button></li>';
    if (b.subeOnceki) h += '<li>⬅️ Bu şubede sizden önceki ders' + (durumBit(b.subeOnceki.id) === 3 ? ' <span class="durum-rozet tamam">✓ tamamlandı</span>' : durumBit(b.subeOnceki.id) ? ' <span class="durum-rozet yarim">◐ yarım</span>' : ' <span class="durum-rozet bekliyor">henüz işaretlenmedi</span>') + ': <a href="#/blok/' + b.subeOnceki.id + '">' + esc(blokKisa(b.subeOnceki)) + '</a> – ' + esc(egtAd(b.subeOnceki.egitmen)) + ' <small>(' + esc(blokEtiket(b.subeOnceki)) + ')</small></li>';
    if (b.onceki) h += '<li>🔁 Bu konunun önceki bloğu bu şubede ' + (b.onceki.egitmen === b.egitmen ? 'yine sizde' : esc(egtAd(b.onceki.egitmen)) + ' tarafından işlendi') + ': <a href="#/blok/' + b.onceki.id + '">' + esc(blokEtiket(b.onceki)) + '</a>. Kursiyerlerin ürünlerine kısaca bakarak başlayın.</li>';
    if (b.sonraki) h += '<li>➡️ Bu konu bu şubede <a href="#/blok/' + b.sonraki.id + '">' + esc(blokEtiket(b.sonraki)) + '</a> bloğunda ' + (b.sonraki.egitmen === b.egitmen ? 'sizinle' : esc(egtAd(b.sonraki.egitmen)) + ' ile') + ' devam edecek; ürünlerin Fikir Panosu’nda kaldığından emin olun.</li>';
    if (!b.sonraki && b.subeSonraki) h += '<li>⏭️ Sizden sonra bu şubede: <a href="#/blok/' + b.subeSonraki.id + '">' + esc(blokKisa(b.subeSonraki)) + '</a> – ' + esc(egtAd(b.subeSonraki.egitmen)) + ' <small>(' + esc(blokEtiket(b.subeSonraki)) + ')</small></li>';
    if (b.son) h += '<li class="baglam-onemli">🏁 <strong>Bu, ' + b.sube + ' şubesinin son bloğu.</strong> ' + (b.modul === 'M12' ? 'Ölçme-değerlendirme sınavı, kurs değerlendirme anketi ve kapanış bu blokta yapılır; Kurs Belgesi sürecini anlatın.' : 'Kapanışta kursiyerlerin eğitici eylem planlarını toplayın; Kurs Belgesi hakkında bilgi verin.') + '</li>';
    else if (b.subeSonraki && b.subeSonraki.modul === 'M12') h += '<li class="baglam-onemli">📝 Bu şubede sizden sonraki blok <strong>ölçme-değerlendirme sınavı</strong> (' + esc(blokEtiket(b.subeSonraki)) + '). Kapanışta kursiyerlerin eğitici eylem planlarını toplayın.</li>';
    var ms = MOD[b.modul === 'M4O' ? 'M4' : b.modul];
    if (b.toplam && ms) {
      var ayni = BLOKLAR.filter(function (x) { return x.sube === b.sube && (x.modul === b.modul || (b.modul.indexOf('M4') === 0 && x.modul.indexOf('M4') === 0)); }).length;
      if (ayni * 2 !== ms.saat) h += '<li>⏳ Resmî programda bu konu ' + ms.saat + ' ders saati; çizelgede bu şubeye ' + (ayni * 2) + ' ders saati verilmiş. Bloğun içeriği buna göre ' + (ayni * 2 < ms.saat ? 'yoğunlaştırıldı' : 'uygulamalı derslerle genişletildi') + '.</li>';
    }
    return h ? '<ul class="blok-baglam">' + h + '</ul>' : '';
  }
  function blokKarti(b, acik) {
    var tamam = !!blokTamam[b.id];
    if (KAT && !acikMi(b.id)) {
      var n = simdiDk(), bugun = b.tarih === n.t;
      return '<article class="blok kilitli-blok" id="blk-' + b.id + '" style="--gc:var(--' + blokRenk(b) + ')"><div class="blok-bas"><div class="blok-zaman"><b>' + esc(b.gun) + '</b><span>' + tarihYaz(b.tarih) + '</span><strong>' + esc(b.bas) + '–' + esc(b.bit) + '</strong></div>' +
        '<div class="blok-bilgi"><div class="blok-etiketler"><span class="etiket sube-etiket">' + esc(b.sube) + ' Şubesi</span><span class="etiket">2 ders saati</span></div><h3>' + esc(blokKisa(b)) + '</h3><small>👤 ' + esc(egtAd(b.egitmen)) + '</small></div>' +
        '<span class="kilit-rozet">🔒 Eğitmen başlatınca açılır</span></div>' +
        (bugun ? '<div class="saat-eylem blok-eylem"><a class="btn birincil kucuk" href="#/canli/' + b.id + '">🔴 Canlı derse katıl</a></div>' : '') + '</article>';
    }
    var h = '<article class="blok' + (tamam ? ' tamamlandi' : '') + '" id="blk-' + b.id + '" style="--gc:var(--' + blokRenk(b) + ')">';
    h += '<div class="blok-bas"><div class="blok-zaman"><b>' + esc(b.gun) + '</b><span>' + tarihYaz(b.tarih) + '</span><strong>' + esc(b.bas) + '–' + esc(b.bit) + '</strong></div>' +
      '<div class="blok-bilgi"><div class="blok-etiketler"><span class="etiket sube-etiket">' + esc(b.sube) + ' Şubesi</span><span class="etiket">' + (b.modulGoster || (b.modul === 'M4O' ? 'M4' : b.modul)) + '</span>' +
      (b.toplam > 1 ? '<span class="etiket">' + b.sira + '. blok / ' + b.toplam + '</span>' : '') + '<span class="etiket">2 ders saati</span></div>' +
      '<h3><a href="#/blok/' + b.id + '">' + esc(b.konu) + '</a></h3><small>👤 ' + esc(egtAd(b.egitmen)) + '</small></div>' +
      (KAT ? (durumBit(b.id) ? '<span class="tamam durum-yazi">' + durumIsaret(b.id) + (tamam ? ' Tamamlandı' : ' Devam ediyor') + '</span>' : '') + '</div>'
        : '<div class="tamam tamam-cift"><label><input type="checkbox" data-ders-tamam="' + b.id + ':1"' + (durumBit(b.id) & 1 ? ' checked' : '') + '> 1. ders</label>' +
          '<label><input type="checkbox" data-ders-tamam="' + b.id + ':2"' + (durumBit(b.id) & 2 ? ' checked' : '') + '> 2. ders</label>' +
          '<label class="acik-sec" title="Katılımcı sayfasında bu bloğun içeriği görünsün"><input type="checkbox" data-blok-acik="' + b.id + '"' + (acikMi(b.id) ? ' checked' : '') + (durumBit(b.id) ? ' disabled' : '') + '> Katılımcılara açık</label></div></div>');
    if (!KAT) h += blokBaglam(b);
    h += '<div class="saat-eylem blok-eylem">' + (KAT ? '<a class="btn birincil kucuk" href="#/canli/' + b.id + '">🔴 Canlı derse katıl</a>'
      : '<a class="btn birincil kucuk" href="#/yonet/' + b.id + '">📱 Dersi yönet (telefon)</a><a class="btn kucuk" href="#/sunum/' + b.id + '">📽️ Tahtada sun</a>') +
      '<button class="btn kucuk" data-yazdir-ders="blk-' + b.id + '">🖨️ Bloğu yazdır</button><button class="btn kucuk" data-blok-ac="' + b.id + '">Dersleri aç/kapat</button></div>';
    h += '<div class="blok-dersler">';
    b.dersler.forEach(function (id, i) {
      var s = dersAl(id); if (!s) return;
      h += dersKarti(s, dersGun(s), !!acik, { blok: b.id, dom: b.id + '_' + id, olcek: blokDk(s, b) / (s.dk || 50), dk: blokDk(s, b), no: (i + 1) + '/' + b.dersler.length, saat: blokDersSaat(b, i), tamam: tamam });
    });
    return h + '</div></article>';
  }
  function gunGrupla(liste, fn) {
    var h = '', son = '';
    liste.forEach(function (b) {
      if (b.tarih !== son) { h += '<h2 class="blok-gun">' + esc(b.gun) + ' · ' + tarihYaz(b.tarih) + '</h2>'; son = b.tarih; }
      h += fn(b);
    });
    return h;
  }
  function egitmenBloklari(slug) { return BLOKLAR.filter(function (b) { return b.egitmen === slug; }); }
  function egitmenSecSayfasi() {
    var h = '<div class="ust-baslik"><span class="ust-etiket">Eğitmen Programları · ' + esc(CZ.kurs.yer || '') + ' · ' + esc(CZ.kurs.tarih || '') + '</span>' +
      '<h1>Hangi eğitmensiniz?</h1><p>Adınızı seçin; size yalnızca kendi bloklarınızı, saatlerinizi, şubelerinizi ve her blokta anlatacağınız derslerin tam eğitmen içeriğini (akış, konuşma metni, istemler, notlar) gösteren kişisel sayfanız açılır. Seçiminiz bu tarayıcıda hatırlanır; menüden değiştirebilirsiniz.</p></div>';
    h += '<div class="izgara uc egitmen-izgara">';
    CZ.egitmenler.forEach(function (e) {
      var l = egitmenBloklari(e.slug), konular = [], subeler = [];
      l.forEach(function (b) { var k = blokKisa(b); if (konular.indexOf(k) < 0) konular.push(k); if (subeler.indexOf(b.sube) < 0) subeler.push(b.sube); });
      h += '<button class="kart egitmen-kart' + (e.slug === secEgitmen ? ' secili' : '') + '" data-egitmen-sec="' + e.slug + '"><span class="egitmen-avatar" aria-hidden="true">' + esc(e.ad.replace(/^(Prof\. Dr\.|Doç\. Dr\.|Dr\.)\s*/, '').split(' ').map(function (x) { return x.charAt(0); }).slice(0, 2).join('')) + '</span>' +
        '<strong>' + esc(e.ad) + '</strong><span class="egitmen-ozet">' + l.length + ' blok · ' + (l.length * 2) + ' ders saati · Şube ' + subeler.sort().join(', ') + '</span>' +
        '<span class="egitmen-konu">' + konular.map(esc).join(' · ') + '</span></button>';
    });
    return h + '</div><p class="ipucu">Tüm şubelerin haftalık tablosu için <a href="#/cizelge">Eğitmen Ders Çizelgesi</a> sayfasına bakın.</p>';
  }
  function egitmenSayfasi(slug) {
    var e = EGT[slug];
    if (!e) return egitmenSecSayfasi();
    var l = egitmenBloklari(slug), konular = [], subeler = [], araclar = [], materyal = [], dersIds = [];
    l.forEach(function (b) {
      var k = blokKisa(b); if (konular.indexOf(k) < 0) konular.push(k);
      if (subeler.indexOf(b.sube) < 0) subeler.push(b.sube);
      b.dersler.forEach(function (id) {
        if (dersIds.indexOf(id) < 0) dersIds.push(id);
        var s = dersAl(id); if (!s) return;
        (s.araclar || []).forEach(function (a) { if (araclar.indexOf(a) < 0) araclar.push(a); });
        (s.materyal || []).forEach(function (m) { if (materyal.indexOf(m) < 0) materyal.push(m); });
      });
    });
    subeler.sort();
    var tamamS = l.filter(function (b) { return blokTamam[b.id]; }).length;
    var h = '<div class="ust-baslik"><span class="ust-etiket">Hazırlık ve program · ' + esc(CZ.kurs.yer || '') + ' · ' + esc(CZ.kurs.tarih || '') + '</span>' +
      '<h1>' + esc(e.ad) + '</h1><p>' + (slug === secEgitmen ? 'Hoş geldiniz. ' : '') + 'Bu sayfada çizelgedeki <strong>' + l.length + ' bloğunuz</strong> (her biri 90 dakika = 2 ders saati) yer alır. Bloklarda çoğunlukla 45’er dakikalık iki ders vardır; derslerin süresi blok kartında yazılıdır. Ders kartlarını açarak akışı, söyleyeceğiniz cümleleri, hazır istemleri ve eğitmen notlarını görebilirsiniz.</p>' +
      (slug !== secEgitmen ? '<button class="btn birincil kucuk" data-egitmen-sec="' + slug + '">Bu benim – programım olarak ayarla</button>' : '<a class="btn kucuk" href="#/egitmen-sec">Eğitmen değiştir</a>') + '</div>';
    h += '<div class="kart iki-ekran"><h2>Derste yalnız iki ekran kullanırsınız</h2><div class="izgara iki">' +
      '<div class="ie-kutu"><b>📱 Kılavuz</b><p>Telefonunuzda veya kendi bilgisayarınızda. Dersin tüm akışı: söyleyeceğiniz cümleler, örnekler, ara sorular ve beklenen cevaplar, etkinlik sonuçları. <strong>Yalnız siz görürsünüz.</strong> Dersi buradan <strong>▶ başlatırsınız</strong>; katılımcılar dersi ancak o zaman görür.</p><a class="btn birincil kucuk" href="#/kilavuz">📱 Kılavuzu aç</a></div>' +
      '<div class="ie-kutu"><b>📽️ Sunum</b><p>Akıllı tahtada. Dersin tüm içeriği: önce kazanımlar, sonra konu anlatımı ve uygulama adımları, istemler, dosyalar, oylamalar. Katılımcıların ekranı bununla <strong>eş zamanlı</strong> ilerler.</p><a class="btn kucuk" href="#/tahta">📽️ Sunum ekranını aç</a></div></div>' +
      '<p class="ipucu">Bu sayfa (🗂️ Hazırlık ve program) derse hazırlanmanız içindir: çizelgeniz, derslerin ayrıntılı metinleri, araçlar ve materyaller.</p></div>';
    h += '<div class="sayi-kutu"><div><b>' + l.length + '</b><span>blok (90 dk)</span></div><div><b>' + (l.length * 2) + '</b><span>ders saati</span></div>' +
      '<div><b>' + subeler.join(', ') + '</b><span>şube</span></div><div><b>' + konular.length + '</b><span>konu</span></div><div><b>' + tamamS + ' / ' + l.length + '</b><span>blok tamamlandı</span></div></div>';
    var sr = siradakiBlok(l);
    if (sr) h += '<div class="kart siradaki"><h2>Sıradaki bloğunuz</h2><p class="siradaki-zaman">' + esc(blokEtiket(sr)) + ' · <strong>' + esc(sr.sube) + ' Şubesi</strong></p><p><strong>' + esc(sr.konu) + '</strong>' + (sr.toplam > 1 ? ' (' + sr.sira + '. blok / ' + sr.toplam + ')' : '') + '</p>' +
      '<ol>' + sr.dersler.map(function (id, i) { var s = dersAl(id); return s ? '<li>' + blokDersSaat(sr, i) + ' · ' + esc(s.baslik) + '</li>' : ''; }).join('') + '</ol>' +
      '<div class="btn-satir"><a class="btn birincil" href="#/yonet/' + sr.id + '">📱 Dersi yönet</a><a class="btn" href="#/sunum/' + sr.id + '">📽️ Tahtada sun</a><a class="btn" href="#/' + (slug === secEgitmen ? 'benim' : 'egitmen/' + slug) + '/' + sr.id + '">Ayrıntılı kılavuz →</a></div></div>';
    else if (l.length) h += '<div class="kart siradaki"><h2>Tüm bloklarınız tamamlandı 🎉</h2></div>';
    h += ilerlemeOzeti(false);
    h += '<div class="kart sunum-bilgi"><h2>📱 Dersi telefonunuzdan yönetin</h2><p>Her bloğun MARİFET şablonunda hazır bir sunumu vardır: kapak, katılımcı QR kodu, gündem, ders akışı ve aşamalar, araçlar ve dosyalar, uygulama adımları, hazır istemler ve kodlar, ders sonu soruları, kapanış.</p>' +
      '<ol><li><strong>Tahtadaki bilgisayarda</strong> giriş yapıp bloğun <strong>📽️ Tahtada sun</strong> düğmesine basın; sunum tam ekran açılır.</li>' +
      '<li><strong>Telefonunuzda</strong> aynı bloğun <strong>📱 Dersi yönet</strong> düğmesine basın. İki cihaz kendiliğinden eşleşir (üstte <em>Tahta bağlı</em>). Telefonda <strong>İleri / Geri</strong>’ye bastıkça tahta ilerler; ekranınızda o an <strong>ne söyleyeceğiniz</strong>, <strong>ne yapacağınız</strong>, plan saati, sıradaki slayt ve cevaplar görünür. Kılavuzu yalnız siz görürsünüz.</li>' +
      '<li><strong>Kursiyerler</strong> ilk slayttaki QR kodla katılımcı sayfasını açar. Ders, siz kılavuzdan <strong>▶ Dersi başlat</strong>’a basana kadar onlara kilitlidir (ders günü ve saatinde sunumu ilerlettiğinizde kendiliğinden açılır). Açıldıktan sonra ekranları tahtayı canlı izler; istemleri kopyalar, dosyaları indirir, oylamalara katılırlar.</li></ol>' +
      '<p class="ipucu">İnternet kesilirse tahta kendi başına da çalışır (sunum kumandası, ok tuşları, dokunma). Canlı eşleme için herkese açık ücretsiz mesaj aracıları kullanılır; yalnız slayt numarası gönderilir.</p></div>';

    h += '<div class="kart"><h2>Haftalık programınız</h2><div class="tablo-sar"><table class="haftalik egt"><thead><tr><th>Gün</th><th>Saat</th><th>Şube</th><th>Konu</th><th>Dersler</th><th>Sunum</th><th></th></tr></thead><tbody>' +
      l.map(function (b) {
        return '<tr class="' + (blokTamam[b.id] ? 'bitti' : '') + '"><td>' + esc(b.gun) + '<br><small>' + tarihYaz(b.tarih) + '</small></td><td>' + esc(b.bas) + '–' + esc(b.bit) + '</td><td><span class="etiket sube-etiket">' + esc(b.sube) + '</span></td>' +
          '<td><a href="#/' + (slug === secEgitmen ? 'benim' : 'egitmen/' + slug) + '/' + b.id + '">' + esc(blokKisa(b)) + '</a>' + (b.toplam > 1 ? ' <small>(' + b.sira + '/' + b.toplam + ')</small>' : '') + '</td>' +
          '<td><small>' + b.dersler.map(function (id) { var s = dersAl(id); return s ? esc(s.kisa || s.baslik) : id; }).join(' · ') + '</small></td><td class="sunum-hucre"><a class="btn kucuk birincil" href="#/yonet/' + b.id + '" title="Dersi telefondan yönet">📱 Yönet</a> <a class="btn kucuk" href="#/sunum/' + b.id + '" title="Tahtada sun">📽️ Tahta</a></td><td>' + (blokTamam[b.id] ? '✓' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
    h += '<div class="izgara iki"><div class="kart"><h2>Hazırlık: kullanacağınız araçlar</h2><p class="ipucu">Kurstan önce bu araçlarda oturum açıp birer deneme yapın.</p><div class="saat-araclar">' + aracCipleri(araclar) + '</div></div>' +
      '<div class="kart"><h2>Hazırlık: materyaller</h2>' + liste(materyal.length ? materyal : ['—']) + '<p class="ipucu">Genel hazırlık listesi: <a href="#/hazirlik">Kurs Öncesi Hazırlık</a>.</p></div></div>';
    h += '<div class="btn-satir" style="margin:8px 0 4px"><button class="btn kucuk" data-hepsini="ac">Tüm dersleri aç</button><button class="btn kucuk" data-hepsini="kapat">Tümünü kapat</button><button class="btn kucuk" data-yazdir-gun>🖨️ Programımın tamamını yazdır</button></div>';
    h += gunGrupla(l, function (b) { return blokKarti(b, false); });
    return h;
  }
  function saatDilimleri() {
    var d = [];
    BLOKLAR.forEach(function (b) { var k = b.tarih + '|' + b.bas; if (!d.some(function (x) { return x.k === k; })) d.push({ k: k, tarih: b.tarih, gun: b.gun, bas: b.bas, bit: b.bit }); });
    return d;
  }
  function saatKarsilastirma() {
    var h = '<div class="tablo-sar"><table class="karsilastirma"><thead><tr><th>Konu (resmî program)</th><th>Programda</th>' + SUBELER.map(function (s) { return '<th>' + s + ' Şubesi</th>'; }).join('') + '</tr></thead><tbody>';
    var top = {}; SUBELER.forEach(function (s) { top[s] = 0; });
    K.moduller.forEach(function (m) {
      h += '<tr><td><span class="etiket">' + m.id + '</span> ' + esc(m.kisa) + '</td><td>' + m.saat + '</td>' + SUBELER.map(function (s) {
        var n = BLOKLAR.filter(function (b) { return b.sube === s && (K.blokModulProgram || {})[b.modul] === m.id; }).length * 2;
        top[s] += n;
        return '<td class="' + (n > m.saat ? 'fazla' : n < m.saat ? 'eksik' : '') + '">' + n + '</td>';
      }).join('') + '</tr>';
    });
    h += '<tr class="toplam"><td><strong>Toplam</strong></td><td><strong>40</strong></td>' + SUBELER.map(function (s) { return '<td><strong>' + top[s] + '</strong></td>'; }).join('') + '</tr></tbody></table></div>';
    return h + '<p class="ipucu"><span class="renk-ornek fazla"></span> programdan fazla · <span class="renk-ornek eksik"></span> programdan az. Fazla saat verilen konularda bloklara aynı alt konuyu derinleştiren uygulama dersleri, az saat verilenlerde yoğunlaştırılmış dersler konmuştur.</p>';
  }
  /* Katılımcı: şubenin dersi şu an sürüyorsa her sayfanın üstünde “Derse katıl” şeridi */
  function canliSerit() {
    if (!secSube) return SUBELER.length ? '<a class="canli-serit secim" href="#/sube">🏫 Dersleri canlı izlemek için önce şubenizi seçin →</a>' : '';
    var n = simdiDk();
    var b = BLOKLAR.filter(function (x) { return x.sube === secSube && x.tarih === n.t && n.dk >= sDk(x.bas) - 15 && n.dk <= sDk(x.bit) + 10; })[0];
    if (!b) return '';
    return '<a class="canli-serit" href="#/canli/' + b.id + '"><span class="canli-nokta"></span><span><strong>Şu an dersiniz var:</strong> ' + esc(blokKisa(b)) + ' · ' + esc(egtAd(b.egitmen)) + ' · ' + esc(b.bas) + '–' + esc(b.bit) + '</span><b>Derse katıl →</b></a>';
  }
  /* ---------- Kurs ilerlemesi (ortak durum) ---------- */
  function subeIlerleme(s, ayrinti) {
    var l = BLOKLAR.filter(function (b) { return b.sube === s; });
    var tam = l.filter(function (b) { return durumBit(b.id) === 3; }).length;
    var yarim = l.filter(function (b) { var x = durumBit(b.id); return x && x !== 3; }).length;
    var son = l.filter(function (b) { return durumBit(b.id); }).sort(function (a, b) { return window.MarifetDurum ? window.MarifetDurum.zaman(b.id) - window.MarifetDurum.zaman(a.id) : 0; })[0];
    var sira = l.filter(function (b) { return durumBit(b.id) !== 3; })[0];
    var y = l.length ? Math.round((tam + yarim / 2) / l.length * 100) : 0;
    return '<div class="ilerleme-sube' + (ayrinti ? ' kart' : '') + '"><div class="is-bas"><strong>' + s + ' Şubesi</strong><span>' + tam + ' / ' + l.length + ' blok' + (yarim ? ' · ' + yarim + ' yarım' : '') + '</span></div>' +
      '<div class="ilerleme"><i style="width:' + y + '%"></i></div>' +
      '<div class="is-satir">' + (son ? '<span>✓ Son: <a href="#/blok/' + son.id + '">' + esc(blokKisa(son)) + '</a> · ' + esc(egtAd(son.egitmen)) + '</span>' : '<span>Henüz tamamlanan ders yok</span>') +
      (sira ? '<span>▶ Sıradaki: <a href="#/blok/' + sira.id + '">' + esc(blokKisa(sira)) + '</a> · ' + esc(egtAd(sira.egitmen)) + ' <small>(' + esc(blokEtiket(sira)) + ')</small></span>' : '<span>🎉 Şube tüm derslerini tamamladı</span>') + '</div></div>';
  }
  function ilerlemeOzeti(baglanti) {
    return '<div class="kart ilerleme-kart"><div class="ik-bas"><h2>📊 Kurs ilerlemesi</h2>' + (baglanti ? '' : '<a class="btn kucuk" href="#/ilerleme">Ayrıntılı tablo →</a>') + '</div>' +
      '<p class="ipucu">Eğitmenler dersleri kılavuzdan veya blok kartından “tamamlandı” olarak işaretledikçe burası herkeste güncellenir.</p>' +
      '<div class="izgara iki ilerleme-izgara">' + SUBELER.map(function (s) { return subeIlerleme(s, false); }).join('') + '</div></div>';
  }
  function ilerlemeSayfasi() {
    var h = '<div class="ust-baslik"><span class="ust-etiket">Kurs ilerlemesi · ' + esc(CZ.kurs.yer || '') + ' · ' + esc(CZ.kurs.tarih || '') + '</span><h1>Hangi şube hangi dersi aldı?</h1>' +
      '<p>Eğitmenlerin işaretlerine göre canlı tablo. ✓ blok tamamlandı · ◐ bloğun bir dersi tamamlandı · ○ henüz işaretlenmedi.</p></div>';
    h += ilerlemeOzeti(true);
    // Konu × şube matrisi
    var konular = [];
    BLOKLAR.forEach(function (b) { var k = b.modul === 'M4O' ? 'M4O' : b.modul; if (konular.indexOf(k) < 0) konular.push(k); });
    var sira = ['M1', 'M2', 'M3', 'M4', 'M4O', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
    konular.sort(function (a, b) { return sira.indexOf(a) - sira.indexOf(b); });
    h += '<div class="kart"><h2>Konu × şube</h2><div class="tablo-sar"><table class="ilerleme-matris"><thead><tr><th>Konu</th>' + SUBELER.map(function (s) { return '<th>' + s + '</th>'; }).join('') + '</tr></thead><tbody>' +
      konular.map(function (k) {
        var ornek = BLOKLAR.filter(function (b) { return b.modul === k; })[0];
        return '<tr><td><strong>' + esc(blokKisa(ornek)) + '</strong></td>' + SUBELER.map(function (s) {
          var bl = BLOKLAR.filter(function (b) { return b.sube === s && b.modul === k; });
          return '<td>' + bl.map(function (b) { var x = durumBit(b.id); return '<a class="im-blok ' + (x === 3 ? 'tamam' : x ? 'yarim' : 'bos') + '" href="#/blok/' + b.id + '" title="' + esc(blokEtiket(b) + ' · ' + egtAd(b.egitmen)) + '">' + (x === 3 ? '✓' : x ? '◐' : '○') + '</a>'; }).join('') + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div></div>';
    // Son tamamlananlar
    var son = BLOKLAR.filter(function (b) { return durumBit(b.id); }).sort(function (a, b) { return window.MarifetDurum.zaman(b.id) - window.MarifetDurum.zaman(a.id); }).slice(0, 20);
    h += '<div class="kart"><h2>Son işaretlenenler</h2>' + (son.length ? '<ul class="son-liste">' + son.map(function (b) {
      var z = new Date(window.MarifetDurum.zaman(b.id)), x = durumBit(b.id);
      return '<li>' + durumIsaret(b.id) + '<span class="sl-zaman">' + ('0' + z.getDate()).slice(-2) + '.' + ('0' + (z.getMonth() + 1)).slice(-2) + ' ' + ('0' + z.getHours()).slice(-2) + ':' + ('0' + z.getMinutes()).slice(-2) + '</span><strong>' + esc(b.sube) + ' Şubesi</strong> · <a href="#/blok/' + b.id + '">' + esc(blokKisa(b)) + '</a>' + (b.toplam > 1 ? ' (' + b.sira + '/' + b.toplam + ')' : '') + ' · ' + esc(egtAd(b.egitmen)) + (x !== 3 ? ' <small>(' + (x === 1 ? '1. ders' : '2. ders') + ')</small>' : '') + '</li>';
    }).join('') + '</ul>' : '<p class="ipucu">Henüz işaretlenen ders yok.</p>') + '</div>';
    return h;
  }
  function cizelgeSayfasi() {
    var h = '<div class="ust-baslik"><span class="ust-etiket">Eğitmen Ders Çizelgesi · ' + esc(CZ.kurs.yer || '') + '</span><h1>Haftalık çizelge: ' + esc(CZ.kurs.tarih || '') + '</h1>' +
      '<p>' + SUBELER.length + ' şube, ' + CZ.egitmenler.length + ' eğitmen, ' + BLOKLAR.length + ' blok. Her blok 90 dakika (2 ders saati). ' + (secEgitmen ? '<span class="benim-ornek">Vurgulu</span> hücreler sizin bloklarınızdır.' : '') + ' Bir hücreye tıklayarak bloğun içeriğini açın.</p></div>';
    h += ilerlemeOzeti(true);
    h += '<div class="tablo-sar cz-masa"><table class="cizelge"><thead><tr><th>Gün</th><th>Saat</th>' + SUBELER.map(function (s) { return '<th><a href="#/sube/' + s + '">' + s + ' Şubesi</a></th>'; }).join('') + '</tr></thead><tbody>';
    var sonT = '';
    saatDilimleri().forEach(function (d) {
      h += '<tr class="' + (d.tarih !== sonT ? 'gun-ilk' : '') + '"><td>' + (d.tarih !== sonT ? '<strong>' + esc(d.gun) + '</strong><br><small>' + tarihYaz(d.tarih) + '</small>' : '') + '</td><td class="saat-hucre">' + esc(d.bas) + '–' + esc(d.bit) + '</td>';
      sonT = d.tarih;
      SUBELER.forEach(function (s) {
        var b = BLOKLAR.filter(function (x) { return x.sube === s && x.tarih === d.tarih && x.bas === d.bas; })[0];
        h += b ? '<td class="cz-hucre' + (b.egitmen === secEgitmen ? ' benim' : '') + (blokTamam[b.id] ? ' bitti' : '') + '" style="--gc:var(--' + blokRenk(b) + ')"><a href="#/blok/' + b.id + '">' + durumIsaret(b.id) + '<strong>' + esc(blokKisa(b)) + '</strong>' + (b.toplam > 1 ? ' <small>' + b.sira + '/' + b.toplam + '</small>' : '') + '<span>' + esc(egtAd(b.egitmen)) + '</span></a></td>' : '<td></td>';
      });
      h += '</tr>';
    });
    h += '</tbody></table></div>';
    // Telefon görünümü: her saat dilimi için şubeler 2×2 kart
    h += '<div class="cz-mobil">';
    var sonM = '';
    saatDilimleri().forEach(function (d) {
      if (d.tarih !== sonM) { h += '<h2 class="blok-gun">' + esc(d.gun) + ' · ' + tarihYaz(d.tarih) + '</h2>'; sonM = d.tarih; }
      h += '<div class="czm-dilim"><div class="czm-saat">' + esc(d.bas) + '–' + esc(d.bit) + '</div><div class="czm-izgara">';
      SUBELER.forEach(function (s) {
        var b = BLOKLAR.filter(function (x) { return x.sube === s && x.tarih === d.tarih && x.bas === d.bas; })[0];
        h += b ? '<a class="czm-hucre' + (b.egitmen === secEgitmen ? ' benim' : '') + (blokTamam[b.id] ? ' bitti' : '') + '" style="--gc:var(--' + blokRenk(b) + ')" href="#/blok/' + b.id + '"><span class="czm-sube">' + s + '</span>' + durumIsaret(b.id) + '<strong>' + esc(blokKisa(b)) + (b.toplam > 1 ? ' <small>' + b.sira + '/' + b.toplam + '</small>' : '') + '</strong><span>' + esc(egtAd(b.egitmen)) + '</span></a>' : '<span class="czm-hucre bos">' + s + ' –</span>';
      });
      h += '</div></div>';
    });
    h += '</div>';
    h += '<div class="kart"><h2>Eğitmenler</h2><div class="btn-satir">' + CZ.egitmenler.map(function (e) { return '<a class="btn kucuk' + (e.slug === secEgitmen ? ' birincil' : '') + '" href="#/egitmen/' + e.slug + '">' + esc(e.ad) + ' <small>(' + egitmenBloklari(e.slug).length + ')</small></a>'; }).join('') + '</div></div>';
    h += '<div class="kart"><h2>Çizelge ve resmî program: ders saati karşılaştırması</h2>' + saatKarsilastirma() + '</div>';
    return h;
  }
  function subeSayfasi(sube) {
    if (SUBELER.indexOf(sube) < 0) sube = '';
    var h = '<div class="ust-baslik"><span class="ust-etiket">' + (KAT ? 'Katılımcı Sayfası' : 'Şube programları') + ' · ' + esc(CZ.kurs.yer || '') + ' · ' + esc(CZ.kurs.tarih || '') + '</span>' +
      '<h1>' + (sube ? sube + ' Şubesi programı' : (KAT ? 'Şubenizi seçin' : 'Şube programları')) + '</h1>' +
      '<p>' + (KAT ? 'Şubenizin haftalık programı: her dersin günü, saati ve eğitmeni. Bir dersin içeriği, istemleri ve dosyaları eğitmeniniz dersi başlattığında açılır. Seçiminiz bu tarayıcıda hatırlanır.' : 'Her şubenin dersleri çizelgedeki sırayla; blokların içinde anlatılacak dersler ve eğitmenleriyle.') + '</p>' +
      '<div class="btn-satir sube-sec">' + SUBELER.map(function (s) { return '<a class="btn' + (s === sube ? ' birincil' : '') + '" href="#/sube/' + s + '">' + s + ' Şubesi</a>'; }).join('') + '</div></div>';
    if (!sube) return h;
    var l = BLOKLAR.filter(function (b) { return b.sube === sube; });
    h += subeIlerleme(sube, true);
    if (KAT) {
      var cb = siradakiBlok(l);
      if (cb) h += '<div class="kart canli-kart"><div><span class="canli-rozet">● CANLI DERS</span><h2>' + esc(blokKisa(cb)) + '</h2><p>' + esc(blokEtiket(cb)) + ' · ' + esc(egtAd(cb.egitmen)) + '</p></div><a class="btn birincil" href="#/canli/' + cb.id + '">🔴 Derse katıl</a></div>';
    }
    if (!KAT) {
      var u = katilimciUrl(sube);
      h += '<div class="kart baglanti-kart"><h2>' + sube + ' şubesinin Katılımcı Sayfası</h2><div class="baglanti-izgara"><div><p>Bu bağlantı kursiyerleri doğrudan ' + sube + ' şubesinin programına götürür.</p><p class="baglanti-url"><code>' + esc(u) + '</code></p>' +
        '<div class="btn-satir"><button class="btn birincil kucuk" data-kopyala-metin="' + esc(u) + '">Bağlantıyı kopyala</button><button class="btn kucuk" data-qr-yansit="' + sube + '">📽️ QR kodu yansıt</button></div></div><div class="qr-kutu">' + qrSvg(u) + '</div></div></div>';
    }
    h += '<div class="kart"><h2>Haftalık program</h2><div class="tablo-sar"><table class="haftalik"><thead><tr><th>Gün</th><th>Saat</th><th>Konu</th><th>Eğitmen</th></tr></thead><tbody>' +
      l.map(function (b) { return '<tr><td>' + esc(b.gun) + ' <small>' + tarihYaz(b.tarih) + '</small></td><td>' + esc(b.bas) + '–' + esc(b.bit) + '</td><td><a href="#/sube/' + sube + '/' + b.id + '">' + esc(blokKisa(b)) + '</a></td><td>' + esc(egtAd(b.egitmen)) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    h += gunGrupla(l, function (b) { return blokKarti(b, false); });
    return h;
  }
  function blokSayfasi(id) {
    var b = BLOK[id];
    if (!b) return '<div class="kart"><h2>Blok bulunamadı</h2><a href="#/">Ana sayfaya dön</a></div>';
    if (KAT) { secSube = b.sube; depo.yaz('sube', b.sube); ARAMA_DIZIN = null; }
    var h = '<p class="geri-bag"><a href="#/sube/' + b.sube + '">← ' + b.sube + ' Şubesi programı</a>' + (KAT ? '' : ' · <a href="#/egitmen/' + b.egitmen + '">' + esc(egtAd(b.egitmen)) + ' programı</a>') + '</p>';
    return h + '<h1 class="gizli-baslik">' + esc(b.konu) + '</h1>' + blokKarti(b, true);
  }
  function dersSayfasi(id) {
    var s = dersAl(id);
    if (!s) return '<div class="kart"><h2>Ders bulunamadı</h2><a href="#/">Ana sayfaya dön</a></div>';
    if (KAT) {
      if (!dersGorunur(id)) return kilitMesaji();
      var kb = katAcikBloklar().filter(function (b) { return b.dersler.indexOf(id) > -1; })[0];
      var ki = kb ? kb.dersler.indexOf(id) : -1;
      var ko = kb ? { blok: kb.id, dom: kb.id + '_' + id, olcek: blokDk(s, kb) / (s.dk || 50), dk: blokDk(s, kb), no: (ki + 1) + '/' + kb.dersler.length, saat: blokDersSaat(kb, ki), tamam: !!blokTamam[kb.id] } : { dom: s.id, no: '', saat: '' };
      return (kb ? '<p class="geri-bag"><a href="#/sube/' + kb.sube + '/' + kb.id + '">← ' + esc(blokKisa(kb)) + ' · ' + esc(blokEtiket(kb)) + '</a></p>' : '') + '<h1 class="gizli-baslik">' + esc(s.baslik) + '</h1>' + dersKarti(s, dersGun(s), true, ko);
    }
    if (s.gun) { location.replace('#/gun/' + s.gun + '/' + s.id); return ''; }
    var kul = BLOKLAR.filter(function (b) { return b.dersler.indexOf(id) > -1; });
    return '<h1 class="gizli-baslik">' + esc(s.baslik) + '</h1>' + (kul.length && !KAT ? '<p class="ipucu">Bu ders şu bloklarda anlatılır: ' + kul.map(function (b) { return '<a href="#/blok/' + b.id + '">' + b.sube + ' · ' + esc(blokEtiket(b)) + '</a>'; }).join(', ') + '</p>' : '') + dersKarti(s, dersGun(s), true);
  }

  /* ---------- Gün sayfası ---------- */
  function gunSayfasi(no) {
    var g = K.gunler.filter(function (x) { return x.no === no; })[0];
    if (!g) return '<div class="kart"><h2>Gün bulunamadı</h2><a href="#/">Ana sayfaya dön</a></div>';
    var h = '<div class="kart gun-bas" style="--gc:var(--' + g.renk + ')"><span class="ust-etiket" style="color:var(--' + g.renk + ');font-weight:800;font-size:.78rem;letter-spacing:.06em;text-transform:uppercase">' + g.no + '. Gün</span>' +
      '<h1>' + esc(g.baslik) + '</h1><p>' + g.ozet + '</p><div class="zaman-cizelge">';
    g.saatler.forEach(function (s, i) {
      if (s.slot === 4 || (s.slot < 4 && s.slot + s.sure > 4)) h += '<div class="ogle">🍽️ Öğle arası<br>' + dkToSaat(slotBaslangic(3) + (+ayar.ders)) + '–' + dkToSaat(slotBaslangic(4)) + '</div>';
      h += '<a href="#/gun/' + g.no + '/' + s.id + '" class="' + (ilerleme[s.id] ? 'bitti' : '') + '"><b>' + dersNo(s) + '. ders · ' + saatAraligi(s.slot, s.sure) + '</b>' + esc(s.kisa || s.baslik) + '</a>';
    });
    h += '</div>';
    if (g.urunler) h += '<h4 style="margin-top:16px">Günün ürünleri</h4>' + liste(g.urunler);
    if (g.hazirlik && !KAT) h += '<div class="bilgi uyari egitmen-ozel"><strong>Bu gün için hazırlık:</strong>' + liste(g.hazirlik) + '</div>';
    h += '<div class="btn-satir"><button class="btn kucuk" data-hepsini="ac">Tüm dersleri aç</button><button class="btn kucuk" data-hepsini="kapat">Tümünü kapat</button><button class="btn kucuk" data-yazdir-gun>🖨️ Günü yazdır</button></div></div>';
    g.saatler.forEach(function (s) { h += dersKarti(s, g, false); });
    var onceki = K.gunler.filter(function (x) { return x.no === no - 1; })[0];
    var sonraki = K.gunler.filter(function (x) { return x.no === no + 1; })[0];
    h += '<div class="gun-gecis">' + (onceki ? '<a class="btn" href="#/gun/' + onceki.no + '">← ' + onceki.no + '. Gün</a>' : '<span></span>') +
      (sonraki ? '<a class="btn birincil" href="#/gun/' + sonraki.no + '">' + sonraki.no + '. Gün →</a>' : (KAT ? '<span></span>' : '<a class="btn birincil" href="#/sinav">Deneme sınavı →</a>')) + '</div>';
    return h;
  }

  /* ---------- Resmî program ---------- */
  function programSayfasi() {
    var m = K.meta;
    var h = '<div class="ust-baslik"><span class="ust-etiket">Resmî program · ' + esc(m.kurum) + '</span><h1>' + esc(m.ad) + '</h1>' +
      '<p>' + (KAT ? 'Kursun resmî programı ve her bölümün işlendiği dersler.' : 'Programın 8 bölümü ve bu rehberdeki karşılıkları. Kazanım, içerik, yöntem ve ölçme bölümlerinin her biri ilgili derslere bağlanmıştır.') + '</p></div>';
    h += '<div class="kart"><div class="tablo-sar"><table><tbody>' + PR.kimlik.map(function (r) { return '<tr><th style="width:30%">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table></div></div>';
    h += '<div class="kart"><h2>1. Etkinliğin adı</h2><p>' + esc(m.ad) + '</p>';
    h += '<h2>2. Etkinliğin amaçları</h2><p>' + esc(PR.amac) + '</p><p>Bu kursu başarı ile tamamlayan her kursiyer:</p>';
    h += '<div class="tablo-sar"><table><thead><tr><th>No</th><th>Kazanım (programdaki ifade)</th><th>Karşılayan dersler</th></tr></thead><tbody>' +
      m.kazanimlar.map(function (k, i) { return '<tr><td><span class="etiket">K' + (i + 1) + '</span></td><td>' + esc(k) + '</td><td style="white-space:nowrap">' + (PR.kazanimDers[i] || []).map(dersLink).join('<br>') + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    h += '<div class="kart"><h2>3. Etkinliğin süresi</h2><p>Faaliyetin süresi 40 ders saatidir. Rehberde: 5 gün × 8 ders saati (ders saati 50 dk; saatleri ⚙️ Ayarlar’dan değiştirebilirsiniz).</p>';
    h += '<h2>4. Etkinliğin hedef kitlesi</h2><p>' + esc(PR.hedefKitle) + '</p></div>';
    h += '<div class="kart"><h2>5. Uygulama ile ilgili açıklamalar</h2><ul>' + PR.uygulama.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' +
      (KAT ? '' : '<p>Bu koşulların her biri <a href="#/hazirlik">Kurs Öncesi Hazırlık</a> sayfasında kontrol maddesi olarak yer alır.</p>') + '</div>';
    h += '<div class="kart"><h2>6. Etkinliğin içeriği – konuların dağılım tablosu</h2><p>Her ana konu ve programda sayılan alt konuları; ' + (KAT ? 'her alt konunun işlendiği dersler.' : 'rehberdeki ders başlıkları bu alt konu adlarıyla aynıdır.') + '</p><div class="tablo-sar"><table><thead><tr><th>Konular (programdaki ifade)</th><th>Süre</th><th>Dersler</th></tr></thead><tbody>';
    K.moduller.forEach(function (md) {
      var alt = (PR.altKonular || {})[md.id] || [];
      var tek = alt.length === 1 && alt[0][0] === md.ad;
      h += '<tr class="modul-satir"><td><strong>' + esc(md.ad) + '</strong></td><td style="white-space:nowrap"><strong>' + md.saat + ' saat</strong></td><td>' + (tek ? alt[0][1].map(dersLink).join(', ') : '') + '</td></tr>';
      if (!tek) alt.forEach(function (a) {
        h += '<tr><td style="padding-left:1.6em">• ' + esc(a[0]) + '</td><td></td><td>' + a[1].map(dersLink).join(', ') + '</td></tr>';
      });
    });
    h += '<tr><td><strong>Toplam</strong></td><td><strong>' + K.moduller.reduce(function (a, b) { return a + b.saat; }, 0) + ' saat</strong></td><td>' + TOPLAM_SAAT + ' ders saati planlandı</td></tr></tbody></table></div></div>';
    h += '<div class="kart"><h2>7. Öğretim yöntem, teknik ve stratejileri</h2><ul>' + PR.yontemMetni.map(function (y) { return '<li>' + esc(y) + '</li>'; }).join('') + '</ul>';
    h += '<div class="tablo-sar"><table><thead><tr><th>Yöntem / teknik</th><th>Ders sayısı</th><th>Kullanıldığı dersler</th></tr></thead><tbody>' +
      PR.yontemler.map(function (y) {
        var ids = Object.keys(PR.dersYontem).filter(function (id) { return PR.dersYontem[id].indexOf(y) > -1; });
        return '<tr><td>' + esc(y) + '</td><td>' + ids.length + '</td><td>' + ids.map(dersLink).join(', ') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
    var say = {}; (K.sinav || []).forEach(function (q) { say[q.m] = (say[q.m] || 0) + 1; });
    h += '<div class="kart"><h2>8. Ölçme ve değerlendirme</h2><ul>' + PR.olcme.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
      '<p>Sınav 5. günün son 2 ders saatindedir (' + dersLink('g5s7') + ').' + (KAT ? '' : ' Tüm konuları kapsayan 50 soruluk <a href="#/sinav">deneme sınavı</a> modüllere ders saatiyle orantılı dağıtılmıştır: ' +
      K.moduller.filter(function (md) { return say[md.id]; }).map(function (md) { return md.id + ': ' + say[md.id]; }).join(' · ') + '.') + '</p></div>';
    return h;
  }

  /* ---------- İstem kütüphanesi ---------- */
  function istemSayfasi() {
    var L = KAT ? katIstemler() : TUM_ISTEMLER;
    if (KAT && !L.length) return '<div class="ust-baslik"><span class="ust-etiket">Kaynak</span><h1>Derslerin istemleri</h1></div>' + kilitMesaji('Henüz açılan istem yok');
    var h = '<div class="ust-baslik"><span class="ust-etiket">Kaynak</span><h1>' + (KAT ? 'Derslerin istemleri' : 'İstem Kütüphanesi') + '</h1><p>' + (KAT ? 'Eğitmeninizin başlattığı derslerde kullanılan ' + L.length + ' istem. Yeni dersler açıldıkça burası da genişler.' : 'Kurs boyunca kullanılan ' + TUM_ISTEMLER.length +
      ' hazır istem.') + ' Köşeli parantez içindeki <span class="istem"><span class="yer-tutucu">[yer tutucuları]</span></span> kendi bağlamınıza göre değiştirin. Her istemi kopyalayabilir veya projeksiyonda gösterebilirsiniz.</p></div>';
    h += '<input class="filtre-ara" id="istemAra" type="search" placeholder="İstemlerde ara (ör. rubrik, afiş, MÇM)…">';
    var modlar = K.moduller.filter(function (m) { return !KAT || L.some(function (x) { return x.s.modul === m.id; }); });
    h += '<div class="filtre" id="istemFiltre"><button class="aktif" data-m="">Tümü</button>' + modlar.map(function (m) { return '<button data-m="' + m.id + '">' + m.id + ' · ' + esc(m.kisa) + '</button>'; }).join('') + '</div>';
    h += '<div id="istemListe">' + L.map(function (x, i) {
      return '<div data-istem-i="' + i + '" data-m="' + x.s.modul + '" data-ara="' + esc(normal(x.p.baslik + ' ' + x.p.metin + ' ' + (x.p.arac || ''))) + '">' + istemKutusu(x.p, x.s) + '</div>';
    }).join('') + '</div><p id="istemBos" hidden>Sonuç bulunamadı.</p>';
    return h;
  }
  function istemFiltreBagla() {
    var m = '', q = '';
    function uygula() {
      var n = 0;
      $$('#istemListe > div').forEach(function (d) {
        var g = (!m || d.getAttribute('data-m') === m) && (!q || d.getAttribute('data-ara').indexOf(q) > -1);
        d.hidden = !g; if (g) n++;
      });
      $('#istemBos').hidden = n > 0;
    }
    $('#istemFiltre').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#istemFiltre button').forEach(function (x) { x.classList.remove('aktif'); }); b.classList.add('aktif');
      m = b.getAttribute('data-m'); uygula();
    });
    $('#istemAra').addEventListener('input', function (e) { q = normal(e.target.value.trim()); uygula(); });
  }

  /* ---------- Araç kütüphanesi ---------- */
  function aracSayfasi() {
    var kats = [];
    Object.keys(K.araclar).forEach(function (k) { var c = K.araclar[k].kat; if (kats.indexOf(c) < 0) kats.push(c); });
    var h = '<div class="ust-baslik"><span class="ust-etiket">Kaynak</span><h1>Araç Kütüphanesi</h1><p>Kursta kullanılan araçlar, ücret durumu, gereken hesap ve kullanıldığı dersler. ' +
      'Ücretsiz plan koşulları sık değişir; <strong>kurs öncesi her aracı laboratuvar bilgisayarından ve okul ağından deneyin.</strong></p></div>';
    h += '<input class="filtre-ara" id="aracAra" type="search" placeholder="Araç ara…">';
    h += '<div class="filtre" id="aracFiltre"><button class="aktif" data-k="">Tümü</button>' + kats.map(function (c) { return '<button data-k="' + esc(c) + '">' + esc(c) + '</button>'; }).join('') + '</div>';
    h += '<div class="izgara uc" id="aracListe">';
    Object.keys(K.araclar).forEach(function (k) {
      var a = K.araclar[k];
      var kul = ARAC_KULLANIM[k] || [];
      h += '<div class="kart arac-kart" data-k="' + esc(a.kat) + '" data-ara="' + esc(normal(a.ad + ' ' + a.aciklama + ' ' + a.kat)) + '"><h3><a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.ad) + ' ↗</a></h3>' +
        '<div class="arac-meta"><span class="etiket">' + esc(a.kat) + '</span><span class="etiket">' + esc(a.ucret) + '</span>' + (a.hesap ? '<span class="etiket">👤 ' + esc(a.hesap) + '</span>' : '') + (a.tr ? '<span class="etiket">TR ✓</span>' : '') + '</div>' +
        '<p>' + a.aciklama + '</p>' +
        (kul.length && !KAT ? '<div class="kullanim">Kullanıldığı dersler: ' + kul.map(function (s) { return '<a href="#/gun/' + s.gun + '/' + s.id + '">G' + s.gun + '·' + dersNo(s) + '</a>'; }).join(', ') + '</div>' : '') + '</div>';
    });
    h += '</div>';
    return h;
  }
  function aracFiltreBagla() {
    var k = '', q = '';
    function uygula() {
      $$('#aracListe > .kart').forEach(function (d) {
        d.hidden = !((!k || d.getAttribute('data-k') === k) && (!q || d.getAttribute('data-ara').indexOf(q) > -1));
      });
    }
    $('#aracFiltre').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('#aracFiltre button').forEach(function (x) { x.classList.remove('aktif'); }); b.classList.add('aktif');
      k = b.getAttribute('data-k'); uygula();
    });
    $('#aracAra').addEventListener('input', function (e) { q = normal(e.target.value.trim()); uygula(); });
  }

  /* ---------- Hazırlık ---------- */
  function hazirlikSayfasi() {
    var h = '<div class="ust-baslik"><span class="ust-etiket">Eğitmen</span><h1>Kurs Öncesi Hazırlık</h1><p>Bu kontrol listesi kurs öncesi ve her gün yapılacakları içerir. İşaretleriniz bu tarayıcıda saklanır.</p></div>';
    var hzU = new URL('katilimci.html#/hazirlik', location.href).href, zipU = new URL(TOPLU_ZIP, location.href).href;
    h += '<div class="kart baglanti-kart"><h2>📨 Kursiyerlere kurstan önce gönderin</h2><div class="baglanti-izgara"><div>' +
      '<p><strong>Kursa Hazırlık</strong> sayfası: açılacak hesaplar, kendi bilgisayarına kurulacak programlar, derslerde kullanılacak siteler (hangi gün, hesap, ücret) ve indirilecek dosyalar. Çizelgeden otomatik hazırlanır; şube seçilebilir, yazdırılabilir. Giriş gerektirmez; eğitmen notu ve cevap içermez.</p>' +
      '<p class="baglanti-url"><code>' + esc(hzU) + '</code></p>' +
      '<div class="btn-satir"><button class="btn birincil kucuk" data-kopyala-metin="' + esc(hzU) + '">Bağlantıyı kopyala</button><a class="btn kucuk" href="' + esc(hzU) + '" target="_blank" rel="noopener">Sayfayı aç ↗</a></div>' +
      '<p style="margin-top:14px"><strong>Tüm dosyalar tek ZIP’te</strong> (doğrudan indirme bağlantısı):</p><p class="baglanti-url"><code>' + esc(zipU) + '</code></p>' +
      '<div class="btn-satir"><button class="btn kucuk" data-kopyala-metin="' + esc(zipU) + '">ZIP bağlantısını kopyala</button><a class="btn kucuk" href="' + TOPLU_ZIP + '" download>ZIP’i indir ⬇</a></div>' +
      (SUBELER.length ? '<p class="ipucu">Şubeye özel bağlantı: ' + SUBELER.map(function (x) { var u = new URL('katilimci.html#/hazirlik/' + x, location.href).href; return '<button class="btn kucuk" data-kopyala-metin="' + esc(u) + '">' + x + ' Şubesi</button>'; }).join(' ') + '</p>' : '') +
      '</div><div class="qr-kutu" aria-label="Kursa Hazırlık sayfası QR kodu">' + qrSvg(hzU) + '</div></div></div>';
    K.hazirlik.forEach(function (b, i) {
      h += '<div class="kart"><h2>' + esc(b.baslik) + '</h2>' + (b.aciklama ? '<p>' + b.aciklama + '</p>' : '') + '<ul class="kontrol">' +
        b.maddeler.map(function (m, j) {
          var key = 'hz:' + i + ':' + j;
          return '<li><label><input type="checkbox" data-hz="' + key + '"' + (depo.al(key, false) ? ' checked' : '') + '><span>' + m + '</span></label></li>';
        }).join('') + '</ul>' + (b.istem ? istemKutusu(b.istem) : '') + '</div>';
    });
    return h;
  }


  /* ---------- Kursa hazırlık (katılımcı): hesaplar, kurulumlar, siteler, dosyalar ----------
     Çizelgedeki bloklardan hesaplanır; şube seçiliyse yalnız o şubenin dersleri esas alınır. */
  function hazirlikPlani(sube) {
    var ilk = {}, subeler = {};
    BLOKLAR.forEach(function (b) {
      b.dersler.forEach(function (id) {
        var l = subeler[id] = subeler[id] || []; if (l.indexOf(b.sube) < 0) l.push(b.sube);
        if ((!sube || b.sube === sube) && !ilk[id]) ilk[id] = b;
      });
    });
    var sira = function (b) { return BLOKLAR.indexOf(b); };
    var arac = {}, dersBlok = {};
    Object.keys(ilk).forEach(function (id) {
      var s = dersAl(id); if (!s) return;
      [id].concat(s.kaynak || []).forEach(function (x) { if (!dersBlok[x] || sira(ilk[id]) < sira(dersBlok[x])) dersBlok[x] = ilk[id]; });
      (s.araclar || []).forEach(function (k) {
        var a = arac[k] = arac[k] || { k: k, b: ilk[id], sb: [] };
        if (sira(ilk[id]) < sira(a.b)) a.b = ilk[id];
        subeler[id].forEach(function (x) { if (a.sb.indexOf(x) < 0) a.sb.push(x); });
      });
    });
    return { arac: arac, dersBlok: dersBlok, sira: sira };
  }
  function hzGun(b) {
    var i = 0; GUNLER_CZ.forEach(function (g, j) { if (g.tarih === b.tarih) i = j; });
    return (i + 1) + '. gün · ' + tarihYaz(b.tarih) + ' ' + b.gun;
  }
  function hzSube(sb, sube) { return !sube && sb && sb.length && sb.length < SUBELER.length ? ' <span class="hz-sube">Yalnız ' + sb.slice().sort().join(', ') + ' şubesi</span>' : ''; }
  function hzHesap(a) {
    var h = a.hesap || '—'; if (h === '-') h = '—';
    return '<span class="hz-hesap' + (/^Gerekmez/.test(h) ? ' yok' : '') + '">' + esc(h) + '</span>';
  }
  function katHazirlikSayfasi(sube) {
    if (SUBELER.indexOf(sube) < 0) sube = secSube || '';
    var P = hazirlikPlani(sube), KH = KK.hesaplar || [], KUR = KK.kurulum || [];
    var kullanilan = Object.keys(P.arac).sort(function (x, y) { return P.sira(P.arac[x].b) - P.sira(P.arac[y].b); });
    var ayrilan = {};
    var h = '<div class="ust-baslik"><span class="ust-etiket">Kurs öncesi bilgilendirme</span><h1>Kursa Hazırlık</h1>' +
      '<p>Kurstan önce açmanız gereken hesaplar, kendi bilgisayarınıza kurabileceğiniz programlar, derslerde kullanılacak siteler ve indireceğiniz dosyalar tek sayfada.' +
      (CZ.kurs.tarih ? ' Kurs: ' + esc(CZ.kurs.yer || '') + ', ' + esc(CZ.kurs.tarih) + '.' : '') + '</p>' +
      '<div class="btn-satir hz-yazdirma-yok">' + (SUBELER.length ? '<a class="btn kucuk' + (!sube ? ' birincil' : '') + '" href="#/hazirlik">Tüm şubeler</a>' + SUBELER.map(function (x) { return '<a class="btn kucuk' + (x === sube ? ' birincil' : '') + '" href="#/hazirlik/' + x + '">' + x + ' Şubesi</a>'; }).join('') : '') +
      '<button class="btn kucuk" data-hz-yazdir>🖨️ Yazdır / PDF</button></div></div>';

    // 1 · Hesaplar
    h += '<div class="kart"><h2>1 · Önce bu hesapları açın</h2><p class="ipucu">Kurstan önce her birinde bir kez oturum açıp şifrenizi bildiğinizden emin olun. Çoğu ücretsiz planla yeterlidir.</p><div class="hz-izgara">';
    KH.forEach(function (x) {
      var l = kullanilan.filter(function (k) {
        var a = K.araclar[k]; if (!a) return false;
        if (x.araclar && x.araclar.indexOf(k) > -1) return true;
        return x.hesap ? new RegExp(x.hesap).test(a.hesap || '') : false;
      });
      if (!l.length) return;
      l.forEach(function (k) { ayrilan[k] = 1; });
      var b = P.arac[l[0]].b;
      h += '<div class="hz-hesap-kart"><h3>' + esc(x.ad) + '</h3><p class="hz-ilk">İlk kullanım: ' + esc(hzGun(b)) + '</p>' + (x.not ? '<p>' + x.not + '</p>' : '') +
        '<p class="hz-kullanim"><strong>Kullanılacağı yerler:</strong> ' + l.map(function (k) { return esc(K.araclar[k].ad); }).join(', ') + '</p>' +
        (x.url ? '<a class="btn kucuk" href="' + esc(x.url) + '" target="_blank" rel="noopener">Hesap aç ↗</a>' : '') + '</div>';
    });
    h += '</div></div>';

    // 2 · Kurulumlar
    var kur = KUR.filter(function (x) { return P.arac[x.arac]; });
    if (kur.length) {
      h += '<div class="kart"><h2>2 · Kendi bilgisayarınızla gelecekseniz kurun</h2><p class="ipucu">Derslik bilgisayarlarında kurulu olacaktır. Kendi dizüstü bilgisayarınızı kullanacaksanız kurstan önce kurup bir kez açın.</p><div class="hz-izgara">';
      kur.forEach(function (x) {
        var a = K.araclar[x.arac], pa = P.arac[x.arac]; ayrilan[x.arac] = 1;
        h += '<div class="hz-hesap-kart"><h3>' + esc(a.ad) + hzSube(pa.sb, sube) + '</h3><p class="hz-ilk">İlk kullanım: ' + esc(hzGun(pa.b)) + '</p><p>' + x.not + '</p>' +
          '<div class="btn-satir"><a class="btn kucuk birincil" href="' + esc(x.indir || a.url) + '" target="_blank" rel="noopener">İndirme sayfası ↗</a>' +
          (x.rehber ? '<a class="btn kucuk" href="' + esc(x.rehber) + '" target="_blank" rel="noopener">Adım adım kurulum ↗</a>' : '') + '</div></div>';
      });
      h += '</div></div>';
    }

    // 3 · Diğer siteler
    var kurumsal = kullanilan.filter(function (k) { var a = K.araclar[k]; return !ayrilan[k] && a && a.kat === 'Kurumsal & Fon'; });
    var diger = kullanilan.filter(function (k) { return !ayrilan[k] && K.araclar[k] && kurumsal.indexOf(k) < 0; });
    if (diger.length) {
      h += '<div class="kart"><h2>3 · Derslerde kullanılacak diğer siteler</h2><p class="ipucu">Hesap isteyenlerin çoğu “Google ile giriş” destekler; derste ihtiyaç olduğunda açabilirsiniz. “Gerekmez” yazanlar hesapsız kullanılır.</p>' +
        '<div class="tablo-kap"><table class="hz-tablo"><thead><tr><th>İlk kullanım</th><th>Site</th><th>Hesap</th><th>Ücret</th></tr></thead><tbody>';
      diger.forEach(function (k) {
        var a = K.araclar[k], pa = P.arac[k];
        h += '<tr><td>' + esc(hzGun(pa.b)) + '</td><td><a href="' + esc(a.url) + '" target="_blank" rel="noopener"><strong>' + esc(a.ad) + '</strong> ↗</a>' + hzSube(pa.sb, sube) + '</td><td>' + hzHesap(a) + '</td><td>' + esc(a.ucret || '') + '</td></tr>';
      });
      h += '</tbody></table></div>' + (kurumsal.length ? '<p class="ipucu" style="margin-top:12px"><strong>Derste incelenecek kurumsal siteler</strong> (önceden hesap açmanız gerekmez): ' +
        kurumsal.map(function (k) { var a = K.araclar[k]; return '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.ad) + '</a>'; }).join(' · ') + '</p>' : '') + '</div>';
    }

    // 4 · Dosyalar
    var dosya = K.dosyalar.filter(function (d) { return !d.egitmen; }).map(function (d) {
      var b = null; (d.ilgili || []).forEach(function (id) { var x = P.dersBlok[id]; if (x && (!b || P.sira(x) < P.sira(b))) b = x; });
      return { d: d, b: b, genel: !d.ilgili || !d.ilgili.length };
    }).filter(function (x) { return x.b || x.genel; }).sort(function (x, y) { return (x.b ? P.sira(x.b) : -1) - (y.b ? P.sira(y.b) : -1); });
    if (dosya.length) {
      h += '<div class="kart" id="hz-dosyalar"><h2>4 · Derslerde indireceğiniz dosyalar</h2><p class="ipucu">Hepsi derste de sunumun içinden açılır. Önceden indirip bilgisayarınızda bir klasörde toplayabilirsiniz.</p>' +
        '<div class="hz-toplu"><div><strong>📦 Tüm kurs dosyaları tek ZIP’te</strong><p>Şablonlar, veri setleri, not defteri, simülasyon, Python ve ajan dosyaları; içinde OKUBENI.txt var.</p></div><a class="btn birincil" href="' + TOPLU_ZIP + '" download>Tümünü indir (ZIP) ⬇</a></div><div class="hz-dosyalar">';
      var son = null;
      dosya.forEach(function (x) {
        var g = x.b ? hzGun(x.b) : 'Genel';
        if (g !== son) { h += '<h3 class="hz-gun">' + esc(g) + '</h3>'; son = g; }
        var d = x.d;
        h += '<div class="hz-dosya"><div><strong>' + esc(d.ad) + '</strong> <span class="etiket">' + esc(d.tur) + '</span><p>' + d.aciklama + '</p></div>' +
          '<a class="btn kucuk birincil" href="' + esc(d.yol) + '"' + (d.ac ? ' target="_blank" rel="noopener">Aç ↗' : ' download>İndir ⬇') + '</a></div>';
      });
      h += '</div></div>';
    }

    // 5 · Getirin
    if ((KK.getir || []).length) h += '<div class="kart"><h2>5 · Yanınızda getirin, unutmayın</h2>' + liste(KK.getir) + '</div>';
    return h;
  }

  /* ---------- Dosyalar ---------- */
  function dosyaSayfasi() {
    var h = '<div class="ust-baslik"><span class="ust-etiket">Kaynak</span><h1>Dosyalar' + (KAT ? '' : ' ve Şablonlar') + '</h1><p>' + (KAT ? 'Derslerde kullanacağınız veri setleri, şablonlar, kodlar ve yardımcı sayfalar. İndirip kendi Drive klasörünüze kaydedebilirsiniz.' : 'Derslerde kullanılan veri setleri, şablonlar, kodlar ve yardımcı sayfalar. Dosyaları indirip kursiyerlerle ortak klasörde (ör. Google Drive) paylaşabilirsiniz. Katılımcı sayfasında eğitmene özel dosyalar gösterilmez.') + '</p></div><div class="izgara iki">';
    (KAT ? katDosyalar() : K.dosyalar).forEach(function (d) {
      h += '<div class="kart arac-kart"><h3>' + esc(d.ad) + '</h3><div class="arac-meta"><span class="etiket">' + esc(d.tur) + '</span></div><p>' + d.aciklama + '</p>' +
        '<div class="btn-satir" style="margin-top:10px"><a class="btn birincil kucuk" href="' + esc(d.yol) + '"' + (d.ac ? ' target="_blank" rel="noopener"' : ' download') + '>' + (d.ac ? 'Aç ↗' : 'İndir ⬇') + '</a></div>' +
        (d.ilgili && !KAT ? '<div class="kullanim">İlgili dersler: ' + d.ilgili.map(dersLink).join(', ') + '</div>' : '') + '</div>';
    });
    h += '</div>';
    return h;
  }

  /* ---------- Deneme sınavı ---------- */
  var HARF = ['A', 'B', 'C', 'D', 'E'];
  function sinavSayfasi() {
    if (document.documentElement.classList.contains('kursiyer')) return '<div class="kart"><h2>Bu bölüm eğitmene özeldir.</h2><p>Kursiyer modu açıkken deneme sınavı gösterilmez.</p></div>';
    var h = '<div class="ust-baslik"><span class="ust-etiket">Ölçme ve değerlendirme</span><h1>Deneme Sınavı · 50 soru</h1><p>' + K.sinavBilgi + '</p></div>';
    var say = {}; K.sinav.forEach(function (q) { say[q.m] = (say[q.m] || 0) + 1; });
    h += '<div class="kart"><h3>Soru dağılımı (modüllere göre)</h3><div class="btn-satir">' + K.moduller.map(function (m) { return '<span class="etiket">' + m.id + ': ' + (say[m.id] || 0) + ' soru</span>'; }).join('') + '</div>' +
      '<div class="btn-satir" style="margin-top:14px"><button class="btn birincil" id="sinavYansit">📽️ Projeksiyonda sınav modu</button><button class="btn" id="cevapGoster">Tüm cevapları göster</button><button class="btn" id="kitapcikYazdir">🖨️ Soru kitapçığı yazdır (cevapsız)</button><a class="btn" href="dosyalar/sinav-google-form.gs" download>Google Form oluşturucu (.gs)</a></div></div>';
    h += '<div id="sinavListe">';
    K.sinav.forEach(function (q, i) {
      h += '<div class="soru" data-soru="' + i + '"><div class="soru-bas"><b>' + (i + 1) + '.</b><div>' + esc(q.s) + ' <span class="etiket">' + q.m + '</span></div></div><ul class="secenekler">' +
        q.o.map(function (o, j) { return '<li class="' + (j === q.d ? 'dogru' : '') + '"><b>' + HARF[j] + ')</b> ' + esc(o) + '</li>'; }).join('') +
        '</ul><button class="btn kucuk" data-soru-ac>Cevabı göster</button><div class="aciklama"><strong>Doğru cevap: ' + HARF[q.d] + '</strong> – ' + esc(q.a) + '</div></div>';
    });
    h += '</div><details class="kart"><summary><strong>Cevap anahtarı</strong></summary><div class="cevap-anahtari" style="margin-top:12px">' +
      K.sinav.map(function (q, i) { return '<span>' + (i + 1) + '-' + HARF[q.d] + '</span>'; }).join('') + '</div></details>';
    return h;
  }

  /* ---------- Arama ---------- */
  var ARAMA_DIZIN = null;
  function aramaDizini() {
    if (ARAMA_DIZIN) return ARAMA_DIZIN;
    ARAMA_DIZIN = [];
    var gor = KAT ? katAcikDersler() : null;
    TUM_SAATLER.forEach(function (s) {
      if (gor && gor.indexOf(s.id) < 0) return;
      var link = '#/gun/' + s.gun + '/' + s.id;
      var yer = s.gun + '. Gün · ' + dersNo(s) + '. ders';
      ARAMA_DIZIN.push({ b: s.baslik, y: yer, l: link, t: normal(s.baslik + ' ' + duzMetin(s.ozet) + ' ' + s.kazanimlar.join(' ') + ' ' + duzMetin(gAdimlar(s).join(' ')) + ' ' + (s.araclar || []).map(function (a) { return K.araclar[a] ? K.araclar[a].ad : a; }).join(' ')) });
      gIstemler(s).forEach(function (p) { ARAMA_DIZIN.push({ b: '💬 ' + p.baslik, y: yer + ' · istem', l: link, t: normal(p.baslik + ' ' + p.metin) }); });
    });
    Object.keys(EK).forEach(function (id) {
      if (gor && gor.indexOf(id) < 0) return;
      var s = EK[id], link = '#/ders/' + id;
      ARAMA_DIZIN.push({ b: s.baslik, y: 'Çizelgeye özel ders · ' + s.modul, l: link, t: normal(s.baslik + ' ' + duzMetin(s.ozet) + ' ' + s.kazanimlar.join(' ') + ' ' + duzMetin(gAdimlar(s).join(' '))) });
      gIstemler(s).forEach(function (p) { ARAMA_DIZIN.push({ b: '💬 ' + p.baslik, y: 'Çizelgeye özel ders · istem', l: link, t: normal(p.baslik + ' ' + p.metin) }); });
    });
    if (!KAT) CZ.egitmenler.forEach(function (e) { ARAMA_DIZIN.push({ b: '👤 ' + e.ad, y: 'Eğitmen programı', l: '#/egitmen/' + e.slug, t: normal(e.ad + ' eğitmen ' + egitmenBloklari(e.slug).map(blokKisa).join(' ')) }); });
    SUBELER.forEach(function (s) { ARAMA_DIZIN.push({ b: '🏫 ' + s + ' Şubesi', y: 'Şube programı', l: '#/sube/' + s, t: normal(s + ' şubesi şube program') }); });
    Object.keys(K.araclar).forEach(function (k) { var a = K.araclar[k]; ARAMA_DIZIN.push({ b: '🛠️ ' + a.ad, y: 'Araç Kütüphanesi · ' + a.kat, l: '#/araclar', t: normal(a.ad + ' ' + duzMetin(a.aciklama)) }); });
    (KAT ? katDosyalar() : K.dosyalar).forEach(function (d) { ARAMA_DIZIN.push({ b: '📁 ' + d.ad, y: 'Dosyalar', l: '#/dosyalar', t: normal(d.ad + ' ' + duzMetin(d.aciklama)) }); });
    return ARAMA_DIZIN;
  }
  function ara(q) {
    var kutu = $('#aramaSonuc');
    var n = normal(q.trim());
    if (n.length < 2) { kutu.hidden = true; return; }
    var kelimeler = n.split(/\s+/);
    var sonuc = aramaDizini().filter(function (x) { return kelimeler.every(function (k) { return x.t.indexOf(k) > -1; }); }).slice(0, 30);
    kutu.innerHTML = sonuc.length ? sonuc.map(function (x) { return '<a href="' + x.l + '">' + esc(x.b) + '<small>' + esc(x.y) + '</small></a>'; }).join('') : '<p style="padding:8px 10px;margin:0;color:var(--muted)">Sonuç yok.</p>';
    kutu.hidden = false;
  }

  /* ---------- Projeksiyon ---------- */
  var Y = { slaytlar: [], i: 0, olcek: depo.al('yolcek', 1), sinav: false };
  function yansitAc(slaytlar, baslangic, secenek) {
    Y.slaytlar = slaytlar; Y.i = baslangic || 0; Y.sinav = !!(secenek && secenek.sinav);
    var y = $('#yansitma'); y.hidden = false; y.style.setProperty('--ys', Y.olcek);
    document.body.style.overflow = 'hidden';
    var cb = $('#yansitmaCevap');
    if (Y.sinav && !cb) {
      cb = document.createElement('button'); cb.className = 'btn'; cb.id = 'yansitmaCevap'; cb.textContent = 'Cevabı göster (C)';
      $('#yansitmaKopyala').parentNode.insertBefore(cb, $('#yansitmaKopyala'));
      cb.addEventListener('click', function () { $('#yansitmaGovde').classList.toggle('cevap-acik'); });
    }
    if (cb) cb.hidden = !Y.sinav;
    yansitCiz();
  }
  function yansitCiz() {
    var s = Y.slaytlar[Y.i]; if (!s) return;
    var g = $('#yansitmaGovde'); g.classList.remove('cevap-acik');
    g.innerHTML = s.html; g.scrollTop = 0;
    $('#yansitmaSayac').textContent = (Y.i + 1) + ' / ' + Y.slaytlar.length;
    $('#yansitmaKopyala').hidden = !s.kopya;
    $('#yansitmaGeri').disabled = Y.i === 0; $('#yansitmaIleri').disabled = Y.i === Y.slaytlar.length - 1;
  }
  function yansitKapat() { $('#yansitma').hidden = true; document.body.style.overflow = ''; Y.slaytlar = []; }
  function dersSlaytlari(s, olc) {
    var oo = olc ? { olcek: olc } : null;
    var md = MOD[s.modul];
    var et = '<span class="y-etiket">' + (s.ekDers ? '' : s.gun + '. Gün · ' + dersNo(s) + '. ders · ') + md.id + ' ' + esc(md.kisa) + '</span>';
    var sl = [];
    sl.push({ html: et + '<h1>' + esc(s.baslik) + '</h1><h2>Bu derste…</h2><ul>' + s.kazanimlar.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' });
    if (s.akis) sl.push({ html: et + '<h2>Ders akışı</h2><table>' + s.akis.map(function (r) { return '<tr><td style="white-space:nowrap">' + esc(dkOlcek(r[0], oo)) + ' dk</td><td><strong>' + r[1] + '</strong>' + (r[2] ? '<div style="font-size:.62em;color:#cbd5e1;margin-top:.2em">' + r[2] + '</div>' : '') + '</td></tr>'; }).join('') + '</table>' });
    if (s.adimlar && s.adimlar.length) {
      for (var i = 0; i < s.adimlar.length; i += 7) {
        sl.push({ html: et + '<h2>Uygulama adımları' + (s.adimlar.length > 7 ? ' (' + (i / 7 + 1) + ')' : '') + '</h2><ol start="' + (i + 1) + '">' + s.adimlar.slice(i, i + 7).map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ol>' });
      }
    }
    (s.istemler || []).forEach(function (p) { if (!p.kod) sl.push({ html: et + '<h2>💬 ' + esc(p.baslik) + '</h2><pre>' + yerTutucu(p.metin) + '</pre>', kopya: p.metin }); });
    if (s.urun) sl.push({ html: et + '<h2>📦 Ürün / çıktı</h2><p>' + s.urun + '</p>' });
    return sl;
  }
  function blokSlaytlari(b) {
    var sl = [{ html: '<span class="y-etiket">' + esc(b.sube) + ' Şubesi · ' + esc(blokEtiket(b)) + '</span><h1>' + esc(b.konu) + '</h1><h2>Bugünkü derslerimiz</h2><ol>' +
      b.dersler.map(function (id, i) { var s = dersAl(id); return s ? '<li>' + blokDersSaat(b, i) + ' · ' + esc(s.baslik) + '</li>' : ''; }).join('') + '</ol><p style="font-size:.6em;color:#cbd5e1">Eğitmen: ' + esc(egtAd(b.egitmen)) + '</p>' }];
    b.dersler.forEach(function (id) { var s = dersAl(id); if (s) sl = sl.concat(dersSlaytlari(s)); });
    return sl;
  }
  function sinavSlaytlari() {
    return K.sinav.map(function (q, i) {
      return { html: '<span class="y-etiket">Deneme sınavı · ' + q.m + '</span><h2>' + (i + 1) + '. ' + esc(q.s) + '</h2><ul class="secenekler" style="font-size:.9em">' +
        q.o.map(function (o, j) { return '<li class="' + (j === q.d ? 'dogru' : '') + '"><b>' + HARF[j] + ')</b> ' + esc(o) + '</li>'; }).join('') + '</ul><p class="aciklama" style="font-size:.7em">' + esc(q.a) + '</p>' };
    });
  }

  /* ---------- Zamanlayıcı ---------- */
  var Z = { toplam: 600, kalan: 600, calisiyor: false, t: null };
  function zGoster() {
    var m = Math.floor(Z.kalan / 60), s = Z.kalan % 60, yazi = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    var e = $('#sayacEkran'); e.textContent = yazi; e.classList.toggle('bitti', Z.kalan === 0);
    var b = $('#ySayac'); if (b) { b.textContent = yazi; b.classList.toggle('bitti', Z.kalan === 0); }
    $('#sayacBasla').textContent = Z.calisiyor ? 'Duraklat' : 'Başlat';
    if (Z.calisiyor) document.title = '⏱ ' + yazi + ' · Marifet';
  }
  function zDur() { Z.calisiyor = false; clearInterval(Z.t); zGoster(); }
  function zBasla() {
    if (Z.kalan === 0) Z.kalan = Z.toplam;
    Z.calisiyor = true; clearInterval(Z.t);
    Z.t = setInterval(function () {
      Z.kalan = Math.max(0, Z.kalan - 1);
      if (Z.kalan === 0) { zDur(); zBip(); }
      zGoster();
    }, 1000);
    zGoster();
  }
  function zBip() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = new AC(); [0, .35, .7].forEach(function (d) {
        var o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; o.connect(g); g.connect(c.destination);
        g.gain.setValueAtTime(.2, c.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + d + .3);
        o.start(c.currentTime + d); o.stop(c.currentTime + d + .3);
      });
    } catch (e) {}
  }

  /* ---------- Kod dosyalarını istem kutularına yükleme ---------- */
  var DOSYA_ONBELLEK = {};
  function dosyalariYukle() {
    $$('pre[data-dosya]').forEach(function (pre) {
      var yol = pre.getAttribute('data-dosya');
      function yaz(m) { pre.textContent = m; }
      if (DOSYA_ONBELLEK[yol]) { yaz(DOSYA_ONBELLEK[yol]); return; }
      if (!window.fetch) return;
      fetch(yol).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (m) { DOSYA_ONBELLEK[yol] = m; yaz(m); })
        .catch(function () { /* yerel dosyadan açıldıysa yer tutucu metin kalır */ });
    });
  }

  /* ---------- Yönlendirme ---------- */
  var SON_AKTIF = { sayfa: 'ana' };
  function yonlendir() {
    var hash = location.hash.replace(/^#\/?/, '');
    var p = hash.split('/');
    var html, aktif = { sayfa: p[0] || 'ana' }, odak = null;
    $('#aramaSonuc').hidden = true;
    if (!girisVar()) { if (window.MarifetSunum) window.MarifetSunum.kapat(); girisEkrani(); return; }
    if (!KAT && window.MarifetDurum && !DURUM_BASLADI) { DURUM_BASLADI = true; window.MarifetDurum.baslat(SUNUM_API); window.MarifetDurum.dinle(durumDegisti); durumdanTamam(); }
    if (KAT && (p[0] === 'sunum' || p[0] === 'sunucu' || p[0] === 'yonet' || p[0] === 'canli') && p[1] === 'd' && !dersGorunur(p[2])) {
      if (window.MarifetSunum) window.MarifetSunum.kapat();
      html = kilitMesaji();
    } else if (p[0] === 'sunum' || p[0] === 'sunucu' || p[0] === 'yonet' || p[0] === 'canli') {
      if (window.MarifetSunum && window.MarifetSunum.ac(SUNUM_API, p)) return;
      html = '<div class="kart"><h2>Sunum bulunamadı</h2><a href="#/">Ana sayfaya dön</a></div>';
    } else if (window.MarifetSunum) window.MarifetSunum.kapat();
    document.body.classList.remove('kilitli');
    if (html) { /* sunum bulunamadı */ }
    else if (!p[0] && !KAT && secEgitmen && (cihazRol() === 'kilavuz' || cihazRol() === 'tahta') && depo.al('cihaz', '') && window.MarifetSunum && window.MarifetSunum.ana(SUNUM_API, cihazRol())) return;
    else if ((p[0] === 'kilavuz' || p[0] === 'tahta') && !KAT) {
      if (!secEgitmen) html = egitmenSecSayfasi();
      else { depo.yaz('cihaz', p[0]); if (window.MarifetSunum && window.MarifetSunum.ana(SUNUM_API, p[0])) return; html = egitmenSayfasi(secEgitmen); }
    }
    else if (!p[0] && !KAT) { aktif.sayfa = secEgitmen ? 'benim' : 'egitmen-sec'; html = secEgitmen ? egitmenSayfasi(secEgitmen) : egitmenSecSayfasi(); }
    else if (!p[0]) html = anaSayfa();
    else if (p[0] === 'genel') { aktif.sayfa = 'ana'; html = anaSayfa(); }
    else if (p[0] === 'benim' && !KAT) { html = secEgitmen ? egitmenSayfasi(secEgitmen) : egitmenSecSayfasi(); if (p[1]) odak = 'blk-' + p[1]; }
    else if (p[0] === 'egitmen-sec' && !KAT) html = egitmenSecSayfasi();
    else if (p[0] === 'egitmen' && !KAT) { aktif.slug = p[1]; html = egitmenSayfasi(p[1]); if (p[2]) odak = 'blk-' + p[2]; }
    else if (p[0] === 'cizelge' && !KAT) html = cizelgeSayfasi();
    else if (p[0] === 'ilerleme') html = ilerlemeSayfasi();
    else if (p[0] === 'sube') {
      var sb = (p[1] || '').toUpperCase();
      if (KAT && SUBELER.indexOf(sb) > -1) { secSube = sb; depo.yaz('sube', sb); }
      html = subeSayfasi(sb); if (p[2]) odak = 'blk-' + p[2];
    }
    else if (p[0] === 'blok') html = blokSayfasi(p[1]);
    else if (p[0] === 'ders') html = dersSayfasi(p[1]);
    else if (p[0] === 'gun' && KAT) html = p[2] ? dersSayfasi(p[2]) : kilitMesaji('Dersler şube programınıza göre açılır');
    else if (p[0] === 'gun') { aktif.gun = +p[1]; aktif.saat = p[2] || null; html = gunSayfasi(+p[1]); odak = p[2]; }
    else if (p[0] === 'program') html = programSayfasi();
    else if (p[0] === 'istemler') html = istemSayfasi();
    else if (p[0] === 'araclar') html = aracSayfasi();
    else if (p[0] === 'hazirlik' && KAT) html = katHazirlikSayfasi((p[1] || '').toUpperCase());
    else if (p[0] === 'hazirlik' || p[0] === 'sinav') html = KAT ? '<div class="kart"><h2>Bu bölüm katılımcı sayfasında yer almaz.</h2><p><a href="#/">Başlangıca dön</a></p></div>' : (p[0] === 'sinav' ? sinavSayfasi() : hazirlikSayfasi());
    else if (p[0] === 'dosyalar') html = dosyaSayfasi();
    else if (p[0] === 'pano') html = panoSayfasi(p[1]);
    else html = '<div class="kart"><h2>Sayfa bulunamadı</h2><a href="#/">Ana sayfaya dön</a></div>';
    if (KAT) html = canliSerit() + html;
    $('#icerik').innerHTML = html;
    if (p[0] === 'pano') panoBagla(); else if (window.MarifetPano) window.MarifetPano.kapat();
    SON_AKTIF = aktif; yanMenu(aktif);
    $('#yanMenu').classList.remove('acik'); $('#menuBtn').setAttribute('aria-expanded', 'false');
    dosyalariYukle();
    if (p[0] === 'istemler' && $('#istemFiltre')) istemFiltreBagla();
    if (p[0] === 'araclar') aracFiltreBagla();
    if (odak) {
      var el = document.getElementById(odak);
      if (el) { if (el.classList.contains('saat')) dersAcKapat(el, true); setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); }
    } else { window.scrollTo(0, 0); }
    var bas = $('#icerik h1'); document.title = (bas ? bas.textContent + ' · ' : '') + (KAT ? 'Marifet Katılımcı Sayfası' : 'Marifet Eğitmen Paneli');
  }
  function dersAcKapat(art, ac) {
    var b = $('.saat-ac', art), g = $('.saat-govde', art);
    if (!b || !g) return;
    var acik = typeof ac === 'boolean' ? ac : b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', acik ? 'true' : 'false'); g.hidden = !acik;
  }
  function yazdir(secici) {
    var gizli = $$('.saat-govde[hidden]');
    var hedef = secici ? document.getElementById(secici) : null;
    if (hedef) {
      document.body.classList.add('tek-yazdir');
      $$('.saat, .blok').forEach(function (a) { if (a !== hedef && !a.contains(hedef) && !hedef.contains(a)) a.style.display = 'none'; });
      $$('.gun-bas, .blok-gun, .ust-baslik, .sayi-kutu, .kart, .geri-bag').forEach(function (a) { if (!a.contains(hedef)) a.style.display = 'none'; });
    }
    gizli.forEach(function (g) { g.hidden = false; });
    setTimeout(function () {
      window.print();
      gizli.forEach(function (g) { g.hidden = true; });
      $$('.saat, .blok, .gun-bas, .blok-gun, .ust-baslik, .sayi-kutu, .kart, .geri-bag').forEach(function (a) { a.style.display = ''; });
      document.body.classList.remove('tek-yazdir');
    }, 50);
  }

  /* ---------- İşletim sistemi seçimi (adım adım uygulamada yalnız seçilen sistemin komutları) ---------- */
  function kosAyarla(os) {
    if (os !== 'mac' && os !== 'win') os = '';
    if (os) document.documentElement.setAttribute('data-kos', os); else document.documentElement.removeAttribute('data-kos');
    try { localStorage.setItem('marifet-kos', os); } catch (e) {}
  }
  (function () {
    var os = null; try { os = localStorage.getItem('marifet-kos'); } catch (e) {}
    if (os == null) { var pl = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ''; os = /mac/i.test(pl) ? 'mac' : /win/i.test(pl) ? 'win' : ''; }
    if (os) document.documentElement.setAttribute('data-kos', os);
  })();

  /* ---------- Olaylar ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.closest('.atla')) { e.preventDefault(); var ic = $('#icerik'); ic.focus(); ic.scrollIntoView(); return; }
    var ac = t.closest('.saat-ac'); if (ac) { dersAcKapat(ac.closest('.saat')); return; }
    var kb = t.closest('[data-kopyala]'); if (kb) { var pre = kb.closest('.istem').querySelector('pre'); kopyala(pre.textContent); return; }
    var yi = t.closest('[data-yansit-istem]');
    if (yi) { var pr = yi.closest('.istem'); yansitAc([{ html: '<h2>💬 ' + esc($('strong', pr).textContent) + '</h2>' + '<pre>' + $('pre', pr).innerHTML + '</pre>', kopya: $('pre', pr).textContent }]); return; }
    var yd = t.closest('[data-yansit-ders]'); if (yd) { yansitAc(dersSlaytlari(dersAl(yd.getAttribute('data-yansit-ders')), +yd.getAttribute('data-olcek') || null)); return; }
    var yz = t.closest('[data-yazdir-ders]'); if (yz) { yazdir(yz.getAttribute('data-yazdir-ders')); return; }
    if (t.closest('[data-yazdir-gun]')) { yazdir(null); return; }
    var hp = t.closest('[data-hepsini]'); if (hp) { var a = hp.getAttribute('data-hepsini') === 'ac'; $$('.saat').forEach(function (x) { dersAcKapat(x, a); }); return; }
    var sa = t.closest('[data-soru-ac]'); if (sa) { var sq = sa.closest('.soru'); sq.classList.toggle('acik'); sa.textContent = sq.classList.contains('acik') ? 'Cevabı gizle' : 'Cevabı göster'; return; }
    if (t.closest('#cevapGoster')) { var l = $('#sinavListe'); l.classList.toggle('goster-cevap'); t.closest('#cevapGoster').textContent = l.classList.contains('goster-cevap') ? 'Cevapları gizle' : 'Tüm cevapları göster'; return; }
    if (t.closest('#sinavYansit')) { yansitAc(sinavSlaytlari(), 0, { sinav: true }); return; }
    if (t.closest('[data-hz-yazdir]')) { window.print(); return; }
    if (t.closest('#kitapcikYazdir')) { var sl = $('#sinavListe'); sl.classList.remove('goster-cevap'); $$('.soru.acik').forEach(function (x) { x.classList.remove('acik'); }); window.print(); return; }
    var ks = t.closest('[data-kos-sec]'); if (ks) { kosAyarla(ks.getAttribute('data-kos-sec')); return; }
    var km = t.closest('[data-kopyala-metin]'); if (km) { kopyala(km.getAttribute('data-kopyala-metin')); return; }
    var ka = t.closest('[data-kopyala-alan]'); if (ka) { var alan = document.getElementById(ka.getAttribute('data-kopyala-alan')); if (alan) kopyala(alan.value); return; }
    var cx = t.closest('[data-cikis]'); if (cx) { e.preventDefault(); depo.sil('oturum'); depo.sil('kontrol'); location.hash = '#/'; girisEkrani(); bildir('Çıkış yapıldı'); return; }
    var es = t.closest('[data-egitmen-sec]'); if (es) { secEgitmen = es.getAttribute('data-egitmen-sec'); depo.yaz('egitmen', secEgitmen); var hd = depo.al('cihaz', '') === 'kilavuz' ? '#/kilavuz' : depo.al('cihaz', '') === 'tahta' ? '#/tahta' : '#/benim'; if (location.hash === hd) yonlendir(); else location.hash = hd; bildir(egtAd(secEgitmen) + ' programı açıldı'); return; }
    var ba = t.closest('[data-blok-ac]'); if (ba) { var bl = document.getElementById('blk-' + ba.getAttribute('data-blok-ac')); var ilk = bl && $('.saat-ac', bl); var acilsin = ilk && ilk.getAttribute('aria-expanded') !== 'true'; $$('.saat', bl).forEach(function (x) { dersAcKapat(x, acilsin); }); return; }
    var yb = t.closest('[data-yansit-blok]'); if (yb) { yansitAc(blokSlaytlari(BLOK[yb.getAttribute('data-yansit-blok')])); return; }
    if (t.closest('[data-qr-yansit]')) { var qs = t.closest('[data-qr-yansit]').getAttribute('data-qr-yansit'); var ku = katilimciUrl(qs || ''); yansitAc([{ html: '<span class="y-etiket">Katılımcı sayfası' + (qs ? ' · ' + esc(qs) + ' Şubesi' : '') + '</span><h2>Telefonunuzun kamerasıyla okutun</h2><div class="y-qr">' + qrSvg(ku) + '</div><p class="y-url">' + esc(ku) + '</p>', kopya: ku }]); return; }
    var kp = t.closest('[data-kapat]'); if (kp) { $('#' + kp.getAttribute('data-kapat')).hidden = true; return; }
    if (!t.closest('.arama')) $('#aramaSonuc').hidden = true;
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-tamam]')) {
      var id = t.getAttribute('data-tamam');
      if (t.checked) ilerleme[id] = true; else delete ilerleme[id];
      depo.yaz('ilerleme', ilerleme);
      var art = document.getElementById(id); if (art) art.classList.toggle('tamamlandi', t.checked);
      var h = location.hash.replace(/^#\/?/, '').split('/');
      yanMenu({ sayfa: h[0], gun: +h[1], saat: h[2] || null });
      bildir(t.checked ? 'Ders tamamlandı olarak işaretlendi' : 'İşaret kaldırıldı');
    }
    if (t.matches('[data-hz]')) depo.yaz(t.getAttribute('data-hz'), t.checked);
    if (t.matches('[data-ders-tamam]')) {
      var dp = t.getAttribute('data-ders-tamam').split(':'), dbit = +dp[1] === 1 ? 1 : 2, eski = durumBit(dp[0]);
      if (!sahipOnay(dp[0])) { t.checked = !t.checked; return; }
      var yeni = t.checked ? (eski | dbit) : (eski & ~dbit);
      if (!durumYaz(dp[0], yeni)) { t.checked = !t.checked; return; }
      bildir(t.checked ? dp[0].split('-')[0] + ' Şubesi · ' + dbit + '. ders tamamlandı olarak işaretlendi; tüm eğitmenler görecek' : 'İşaret kaldırıldı');
      return;
    }
    if (t.matches('[data-blok-acik]')) {
      var ab = t.getAttribute('data-blok-acik');
      if (!sahipOnay(ab)) { t.checked = !t.checked; return; }
      if (!acikYaz(ab, t.checked)) { t.checked = !t.checked; return; }
      bildir(t.checked ? ab.split('-')[0] + ' Şubesi: ders katılımcılara açıldı' : 'Ders katılımcılara kapatıldı');
      return;
    }
    if (t.matches('[data-blok-tamam]')) {
      var bid = t.getAttribute('data-blok-tamam');
      if (t.checked) blokTamam[bid] = true; else delete blokTamam[bid];
      depo.yaz('blokTamam', blokTamam);
      var be = document.getElementById('blk-' + bid);
      if (be) { be.classList.toggle('tamamlandi', t.checked); $$('.saat', be).forEach(function (x) { x.classList.toggle('tamamlandi', t.checked); }); }
      yanMenu(SON_AKTIF);
      bildir(t.checked ? 'Blok tamamlandı olarak işaretlendi' : 'İşaret kaldırıldı');
    }
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('[data-not]')) {
      clearTimeout(t._z);
      t._z = setTimeout(function () { var v = t.value; if (v) depo.yaz('not:' + t.getAttribute('data-not'), v); else depo.sil('not:' + t.getAttribute('data-not')); }, 400);
    }
  });

  $('#menuBtn').addEventListener('click', function () {
    var y = $('#yanMenu'); y.classList.toggle('acik'); this.setAttribute('aria-expanded', y.classList.contains('acik') ? 'true' : 'false');
  });
  var aramaK = $('#aramaKutusu');
  try { if (matchMedia('(max-width: 600px)').matches) aramaK.placeholder = 'Ara…'; } catch (e) {}
  aramaK.addEventListener('input', function () { ara(this.value); });
  aramaK.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { this.value = ''; $('#aramaSonuc').hidden = true; }
    if (e.key === 'Enter') { var f = $('#aramaSonuc a'); if (f) { location.hash = f.getAttribute('href'); this.blur(); } }
  });
  $('#aramaSonuc').addEventListener('click', function (e) { if (e.target.closest('a')) { $('#aramaSonuc').hidden = true; aramaK.value = ''; } });


  /* ---------- Sınıf paylaşım alanı (#/pano/<eğitmen>) ----------
     Her eğitmenin sınıfına ayrı pano: herkes bağlantı/not ve kod ekleyebilir, kopyalayabilir; ekleyen kendi kaydını,
     eğitmen tüm kayıtları silebilir. Eşitleme assets/pano.js üzerinden canlı bağlantıyla yapılır. */
  var PANO_ACIK = {}, PANO_Z = null;
  // Penguenin açacağı pano: açık sunumun/bloğun eğitmeni; yoksa eğitmenin kendisi ya da katılımcının şu anki/son açılan dersi
  function panoHedefSlug() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    if (p[0] === 'pano' && EGT[p[1]]) return p[1];
    var b = BLOK[p[1]] || BLOK[p[2]];
    if (b && /^(canli|yonet|sunum|sunucu|blok|sube)$/.test(p[0])) return b.egitmen;
    if (!KAT && secEgitmen) return secEgitmen;
    if (KAT) {
      var n = simdiDk(), l = katAcikBloklar().slice().sort(function (x, y) { return (x.tarih + x.bas) < (y.tarih + y.bas) ? 1 : -1; });
      var simdi = l.filter(function (x) { return x.tarih === n.t && sDk(x.bas) <= n.dk && n.dk <= sDk(x.bit); })[0] || l.filter(function (x) { return x.tarih + x.bas <= n.t + dkToSaat(n.dk).replace(':', '.'); })[0] || l[0];
      if (simdi) return simdi.egitmen;
    }
    var son = depo.al('pano', ''); return EGT[son] ? son : '';
  }
  /* Eğitmenin anlattığı derslerin hazır bağlantı ve kodları (veriden üretilir; herkese görünür, silinmez).
     Araçlar: dersin araclar listesi · Dosyalar: K.dosyalar (ilgili ders) · Spyder kodları: dosyalar/spyder-proje/ */
  var PANO_KOD_DOSYA = { x_py1: ['kamera.py', 'el_test.py'], x_py2: ['akilli_trafik.py', 'sanal_paint.py'], x_py3: ['sanal_piyano.py', 'sanal_prova_kabini.py', 'yuz_ifade_analizi.py'] };
  var PANO_KOD_SAYFA = ['dosyalar/ml-sayfam/index.html', 'dosyalar/akilli-yaya-gecidi/index.html'];
  var PANO_DOSYA = {}, PANO_HAZIR_ACIK = {}, PANO_HAZIR_SLUG = '', PANO_HAZIR_GORULEN = {};
  function panoHazir(slug) {
    var sira = [], bl = {};
    egitmenBloklari(slug).slice().sort(function (x, y) { return (x.tarih + x.bas) < (y.tarih + y.bas) ? -1 : (x.tarih + x.bas) > (y.tarih + y.bas) ? 1 : 0; })
      .forEach(function (b) { b.dersler.forEach(function (id) { if (!bl[id]) { bl[id] = []; sira.push(id); } bl[id].push(b); }); });
    return sira.map(function (id) {
      var s = dersAl(id); if (!s) return null;
      var bag = [], kod = [], g = {};
      (s.araclar || []).forEach(function (k) { var a = K.araclar[k]; if (a && a.url && !g[a.url]) { g[a.url] = 1; bag.push({ ad: a.ad, u: a.url }); } });
      K.dosyalar.forEach(function (x) {
        if (x.egitmen || (x.ilgili || []).indexOf(id) < 0 || g[x.yol]) return;
        g[x.yol] = 1;
        if (/\.(py|gs|md)$/i.test(x.yol) || PANO_KOD_SAYFA.indexOf(x.yol) > -1) kod.push({ ad: x.ad, yol: x.yol, ac: !!x.ac });
        else bag.push({ ad: x.ad, u: x.yol, indir: !x.ac });
      });
      (PANO_KOD_DOSYA[id] || []).forEach(function (f) { var y = 'dosyalar/spyder-proje/' + f; if (!g[y]) { g[y] = 1; kod.push({ ad: f, yol: y }); } });
      if (!bag.length && !kod.length) return null;
      // Katılımcı tüm eğitmenlerin bağlantı ve kodlarını görür; simdi: eğitmenin başlattığı ders (kendiliğinden açık gelir)
      return { s: s, bag: bag, kod: kod, simdi: KAT && bl[id].some(function (b) { return acikMi(b.id); }) };
    }).filter(Boolean);
  }
  function panoTamUrl(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
  function panoAdres(u) { try { var x = new URL(u, location.href); return x.origin === location.origin ? u.replace(/^.*\//, '') : x.hostname.replace(/^www\./, ''); } catch (e) { return u; } }
  function panoHazirCiz() {
    var kok = $('#panoHazir'); if (!kok) return;
    var slug = kok.getAttribute('data-slug'), l = panoHazir(slug);
    if (PANO_HAZIR_SLUG !== slug) {
      // İlk açılışta: katılımcıda en son başlatılan, yoksa sıradaki bloğun dersleri açık gelir
      PANO_HAZIR_SLUG = slug; PANO_HAZIR_ACIK = {}; PANO_HAZIR_GORULEN = {};
      var eb = egitmenBloklari(slug), sr = (KAT && eb.filter(function (b) { return acikMi(b.id); }).sort(function (x, y) { return (x.tarih + x.bas) < (y.tarih + y.bas) ? 1 : -1; })[0]) || siradakiBlok(eb);
      var ac = l.filter(function (x) { return sr && sr.dersler.indexOf(x.s.id) > -1; });
      (ac.length ? ac : l.slice(0, 1)).forEach(function (x) { PANO_HAZIR_ACIK[x.s.id] = 1; });
      l.forEach(function (x) { if (x.simdi) PANO_HAZIR_GORULEN[x.s.id] = 1; });
    }
    // Sonradan açılan (eğitmenin yeni başlattığı) dersler kendiliğinden açık gelir
    l.forEach(function (x) { if (x.simdi && !PANO_HAZIR_GORULEN[x.s.id]) { PANO_HAZIR_GORULEN[x.s.id] = 1; PANO_HAZIR_ACIK[x.s.id] = 1; } });
    var h = '<h2>📌 Derslerin bağlantı ve kodları</h2>';
    if (!l.length) { kok.innerHTML = h + '<p class="pano-bos">Bu eğitmenin derslerine bağlı bağlantı ya da kod yok.</p>'; return; }
    h += '<p class="ipucu">Eğitmenin anlattığı derslerde kullanılan araçlar ve kod dosyaları.</p>';
    l.forEach(function (x) {
      var say = (x.bag.length ? x.bag.length + ' bağlantı' : '') + (x.bag.length && x.kod.length ? ' · ' : '') + (x.kod.length ? x.kod.length + ' kod' : '');
      h += '<details class="pano-ders" data-ders="' + x.s.id + '"' + (PANO_HAZIR_ACIK[x.s.id] ? ' open' : '') + '><summary class="pano-ders-bas"><b>' + esc(x.s.kisa || x.s.baslik) + '</b><small>' + say + '</small></summary><div class="pano-ders-ic">';
      if (x.bag.length) h += '<ul class="pano-hazir-liste">' + x.bag.map(function (a) {
        return '<li><span class="pano-hazir-ad"><a href="' + esc(a.u) + '"' + (a.indir ? ' download' : ' target="_blank" rel="noopener"') + '>' + esc(a.ad) + '</a><small>' + esc(panoAdres(a.u)) + '</small></span>' +
          '<span class="pano-eylem"><button class="btn kucuk" data-hazir-url="' + esc(a.u) + '">Kopyala</button><a class="btn kucuk" href="' + esc(a.u) + '"' + (a.indir ? ' download>İndir ⬇' : ' target="_blank" rel="noopener">Aç ↗') + '</a></span></li>';
      }).join('') + '</ul>';
      if (x.kod.length) h += '<ul class="pano-liste">' + x.kod.map(function (k) {
        return '<li class="pano-oge pano-kod kisa"><div class="pano-kod-bas"><strong>' + esc(k.ad) + '</strong><small data-hazir-satir="' + esc(k.yol) + '"></small></div>' +
          '<pre><code data-hazir-pre="' + esc(k.yol) + '">Yükleniyor…</code></pre>' +
          '<div class="pano-alt"><span class="pano-meta">' + esc(k.yol.replace(/^.*\//, '')) + '</span><span class="pano-eylem"><button class="btn kucuk birincil" data-hazir-kopya="' + esc(k.yol) + '">Kopyala</button>' +
          '<button class="btn kucuk" data-hazir-ac>Tamamını aç</button><a class="btn kucuk" href="' + esc(k.yol) + '"' + (k.ac ? ' target="_blank" rel="noopener">Aç ↗' : ' download>İndir ⬇') + '</a></span></div></li>';
      }).join('') + '</ul>';
      h += '</div></details>';
    });
    kok.innerHTML = h;
    panoKodYukle();
  }
  function panoKodDoldur(yol) {
    var t = PANO_DOSYA[yol];
    $$('[data-hazir-pre="' + yol + '"]').forEach(function (e) { e.textContent = typeof t === 'string' ? t.replace(/\s+$/, '') : t === false ? 'Kod yüklenemedi; İndir düğmesini kullanın.' : 'Yükleniyor…'; });
    $$('[data-hazir-satir="' + yol + '"]').forEach(function (e) { e.textContent = typeof t === 'string' ? t.replace(/\s+$/, '').split('\n').length + ' satır' : ''; });
  }
  function panoKodYukle() {
    $$('[data-hazir-pre]').forEach(function (e) {
      var yol = e.getAttribute('data-hazir-pre');
      if (PANO_DOSYA[yol] !== undefined) { panoKodDoldur(yol); return; }
      PANO_DOSYA[yol] = null;
      fetch(yol).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (t) { PANO_DOSYA[yol] = t; panoKodDoldur(yol); }, function () { PANO_DOSYA[yol] = false; panoKodDoldur(yol); });
    });
  }
  function panoZaman(z) {
    var d = new Date(z), n = new Date(), s = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
    return d.toDateString() === n.toDateString() ? s : d.getDate() + ' ' + ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'][d.getMonth()] + ' ' + s;
  }
  function panoSayfasi(slug) {
    if (!EGT[slug]) {
      var h0 = panoHedefSlug();
      if (h0) { location.replace('#/pano/' + h0); return ''; }
    }
    var e = EGT[slug];
    var h = '<div class="pano" id="panoKok"' + (e ? ' data-slug="' + esc(slug) + '"' : '') + '><nav class="pano-yan" aria-label="Eğitmenler"><h5>Eğitmenler</h5>' +
      CZ.egitmenler.map(function (x) { return '<a href="#/pano/' + x.slug + '" class="' + (x.slug === slug ? 'aktif' : '') + '"' + (x.slug === slug ? ' aria-current="page"' : '') + '>' + esc(x.ad) + '</a>'; }).join('') + '</nav>';
    if (!e) return h + '<section class="pano-ana"><div class="kart pano-bas"><span class="ust-etiket">SINIF PAYLAŞIM ALANI</span><h1>Paylaşım Alanı</h1><p>Soldan eğitmeninizi seçin; o sınıfın paylaşım alanı açılır.</p></div></section></div>';
    h += '<section class="pano-ana"><div class="kart pano-bas"><span class="ust-etiket">SINIF PAYLAŞIM ALANI</span><h1>' + esc(e.ad) + '</h1>' +
      '<p class="pano-durum" id="panoDurum"></p>' +
      '<p class="ipucu">Buraya eklenenleri bu sınıftaki herkes görür ve kopyalayabilir. Kişisel bilgi, şifre ve öğrenci verisi paylaşmayın. Küfür ve hakaret içeren paylaşımlar eklenmez, otomatik silinir.</p></div>' +
      '<section class="kart pano-hazir" id="panoHazir" data-slug="' + esc(slug) + '"></section>' +
      '<div class="pano-bolumler">' +
      '<section class="kart pano-bolum"><h2>🔗 Bağlantılar ve notlar <small id="panoBagSay"></small></h2>' +
      '<form class="pano-form" id="panoBagForm" autocomplete="off"><input name="u" type="text" inputmode="url" placeholder="Bağlantı (https://…)" maxlength="' + window.MarifetPano.SINIR.u + '" aria-label="Bağlantı">' +
      '<input name="m" type="text" placeholder="Açıklama ya da kısa not" maxlength="' + window.MarifetPano.SINIR.n + '" aria-label="Açıklama ya da kısa not">' +
      '<button class="btn birincil" type="submit">Ekle</button></form><ul class="pano-liste" id="panoBag"></ul></section>' +
      '<section class="kart pano-bolum"><h2>💻 Kodlar <small id="panoKodSay"></small></h2>' +
      '<form class="pano-form kod" id="panoKodForm" autocomplete="off"><input name="b" type="text" placeholder="Kodun adı (ör. el_tanima.py)" maxlength="' + window.MarifetPano.SINIR.b + '" aria-label="Kodun adı">' +
      '<textarea name="m" rows="4" placeholder="Kodu buraya yapıştırın" spellcheck="false" maxlength="' + window.MarifetPano.SINIR.k + '" aria-label="Kod"></textarea>' +
      '<button class="btn birincil" type="submit">Kodu ekle</button></form><ul class="pano-liste" id="panoKod"></ul></section>' +
      '</div>' +
      '<section class="kart pano-bolum pano-yorumlar"><h2>💬 Yorum ve öneriler <small id="panoYorumSay"></small></h2>' +
      '<form class="pano-form" id="panoYorumForm" autocomplete="off"><textarea name="m" rows="3" placeholder="Ders, içerik ya da etkinlikler hakkında yorumunuz veya öneriniz" maxlength="' + window.MarifetPano.SINIR.y + '" aria-label="Yorum ya da öneri"></textarea>' +
      '<button class="btn birincil" type="submit">Gönder</button></form><ul class="pano-liste" id="panoYorum"></ul></section>' +
      '</section></div>';
    return h;
  }
  function panoSilBtn(o) { return window.MarifetPano.silebilir(o) ? '<button class="btn kucuk tehlike" data-pano-sil="' + o.id + '" title="Sil">Sil</button>' : ''; }
  function panoMeta(o) { return '<span class="pano-meta">' + (o.e ? '<b>Eğitmen</b> · ' : '') + panoZaman(o.z) + '</span>'; }
  function panoBagSatir(o) {
    var adres = ''; if (o.u) { try { var x = new URL(o.u); adres = x.hostname.replace(/^www\./, '') + (x.pathname.length > 1 ? x.pathname : ''); } catch (er) { adres = o.u; } }
    return '<li class="pano-oge">' +
      (o.u ? '<a class="pano-link" href="' + esc(o.u) + '" target="_blank" rel="noopener noreferrer nofollow">' + esc(o.m || adres) + '</a><span class="pano-adres">' + esc(adres) + '</span>'
        : '<p class="pano-not">' + esc(o.m) + '</p>') +
      '<div class="pano-alt">' + panoMeta(o) + '<span class="pano-eylem"><button class="btn kucuk" data-pano-kopya="' + o.id + '">Kopyala</button>' +
      (o.u ? '<a class="btn kucuk" href="' + esc(o.u) + '" target="_blank" rel="noopener noreferrer nofollow">Aç ↗</a>' : '') + panoSilBtn(o) + '</span></div></li>';
  }
  function panoKodSatir(o) {
    var satir = o.m.split('\n').length, uzun = satir > 6 || o.m.length > 420, acik = !!PANO_ACIK[o.id];
    return '<li class="pano-oge pano-kod' + (uzun && !acik ? ' kisa' : '') + '">' +
      '<div class="pano-kod-bas"><strong>' + esc(o.b || 'Kod') + '</strong><small>' + satir + ' satır</small></div>' +
      '<pre><code>' + esc(o.m) + '</code></pre>' +
      '<div class="pano-alt">' + panoMeta(o) + '<span class="pano-eylem"><button class="btn kucuk birincil" data-pano-kopya="' + o.id + '">Kopyala</button>' +
      (uzun ? '<button class="btn kucuk" data-pano-ac="' + o.id + '" aria-expanded="' + acik + '">' + (acik ? 'Kısalt' : 'Tamamını aç') + '</button>' : '') + panoSilBtn(o) + '</span></div></li>';
  }
  function panoYorumSatir(o) {
    return '<li class="pano-oge pano-yorum"><p class="pano-not">' + esc(o.m) + '</p><div class="pano-alt">' + panoMeta(o) + '<span class="pano-eylem">' + panoSilBtn(o) + '</span></div></li>';
  }
  function panoCiz() {
    if (!$('#panoBag') || !window.MarifetPano) return;
    var l = window.MarifetPano.liste(), bag = l.filter(function (o) { return o.tur === 'b'; }), kod = l.filter(function (o) { return o.tur === 'k'; }), yor = l.filter(function (o) { return o.tur === 'y'; });
    $('#panoYorum').innerHTML = yor.length ? yor.map(panoYorumSatir).join('') : '<li class="pano-bos">Henüz yorum yok. Görüş ve önerilerinizi buraya yazabilirsiniz.</li>';
    $('#panoYorumSay').textContent = yor.length ? '(' + yor.length + ')' : '';
    $('#panoBag').innerHTML = bag.length ? bag.map(panoBagSatir).join('') : '<li class="pano-bos">Henüz bağlantı yok. İlk paylaşımı siz ekleyin.</li>';
    $('#panoKod').innerHTML = kod.length ? kod.map(panoKodSatir).join('') : '<li class="pano-bos">Henüz kod yok.</li>';
    $('#panoBagSay').textContent = bag.length ? '(' + bag.length + ')' : '';
    $('#panoKodSay').textContent = kod.length ? '(' + kod.length + ')' : '';
    $('#panoDurum').innerHTML = window.MarifetPano.bagli() ? '<span class="pano-nokta acik"></span>Canlı: eklenenler herkese anında gider.'
      : '<span class="pano-nokta"></span>Bağlanıyor… Eklediğiniz paylaşımlar bu cihazda saklanır, bağlantı kurulunca gönderilir.';
  }
  function panoCizPlan() { clearTimeout(PANO_Z); PANO_Z = setTimeout(panoCiz, 60); }
  function panoBagla() {
    var kok = $('#panoKok'), slug = kok && kok.getAttribute('data-slug');
    if (!slug || !window.MarifetPano) { if (window.MarifetPano) window.MarifetPano.kapat(); return; }
    depo.yaz('pano', slug);
    window.MarifetPano.ac(SUNUM_API, slug, panoCizPlan); panoCiz(); panoHazirCiz();
    $('#panoHazir').addEventListener('toggle', function (e) { var d = e.target; if (d.matches && d.matches('details[data-ders]')) PANO_HAZIR_ACIK[d.getAttribute('data-ders')] = d.open ? 1 : 0; }, true);
    $('#panoYorumForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var m = this.m.value.trim();
      if (!m) { bildir('Yorumunuzu yazın'); this.m.focus(); return; }
      var r = window.MarifetPano.ekle({ tur: 'y', m: m });
      if (r === 'uygunsuz') bildir('Uygunsuz ifade içerdiği için eklenmedi'); else if (r) { this.reset(); bildir('Yorumunuz eklendi'); }
    });
    $('#panoBagForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var u = this.u.value.trim(), m = this.m.value.trim();
      if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u;
      if (u && (!window.MarifetPano.urlGecerli(u) || !/\./.test(new URL(u).hostname))) { bildir('Geçerli bir bağlantı yazın'); this.u.focus(); return; }
      if (!u && !m) { bildir('Bağlantı ya da not yazın'); this.u.focus(); return; }
      var r = window.MarifetPano.ekle({ tur: 'b', u: u, m: m });
      if (r === 'uygunsuz') bildir('Uygunsuz ifade içerdiği için eklenmedi'); else if (r) { this.reset(); bildir('Eklendi'); }
    });
    $('#panoKodForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var m = this.m.value.replace(/\s+$/, ''), b = this.b.value.trim();
      if (!m.trim()) { bildir('Kodu yapıştırın'); this.m.focus(); return; }
      var r = window.MarifetPano.ekle({ tur: 'k', b: b, m: m });
      if (r === 'uygunsuz') bildir('Uygunsuz ifade içerdiği için eklenmedi'); else if (r) { this.reset(); bildir('Kod eklendi'); }
    });
    kok.addEventListener('click', function (e) {
      var hz = e.target.closest('[data-hazir-url],[data-hazir-kopya],[data-hazir-ac]');
      if (hz) {
        if (hz.hasAttribute('data-hazir-url')) kopyala(panoTamUrl(hz.getAttribute('data-hazir-url')));
        else if (hz.hasAttribute('data-hazir-kopya')) { var tx = PANO_DOSYA[hz.getAttribute('data-hazir-kopya')]; if (typeof tx === 'string') kopyala(tx); else bildir('Kod henüz yüklenmedi'); }
        else { var li = hz.closest('.pano-kod'), kisa = li.classList.toggle('kisa'); hz.textContent = kisa ? 'Tamamını aç' : 'Kısalt'; }
        return;
      }
      var t = e.target.closest('[data-pano-kopya],[data-pano-ac],[data-pano-sil]'); if (!t) return;
      var id = t.getAttribute('data-pano-kopya') || t.getAttribute('data-pano-ac') || t.getAttribute('data-pano-sil'), o = window.MarifetPano.al(id); if (!o) return;
      if (t.hasAttribute('data-pano-kopya')) kopyala(o.tur === 'k' ? o.m : (o.u || o.m));
      else if (t.hasAttribute('data-pano-ac')) { PANO_ACIK[id] = !PANO_ACIK[id]; panoCiz(); }
      else if (confirm('Bu paylaşım herkesin ekranından silinsin mi?')) { window.MarifetPano.sil(id); bildir('Silindi'); }
    });
  }

  /* ---------- Lazguen: sınıfla paylaşım düğmesi (sağ alt köşe) ----------
     Tahtadaki sunum ekranında ve giriş ekranında gizlenir (style.css). Tıklanınca sınıfın paylaşım alanını (#/pano) açar. */
  (function () {
    var P = K.paylasim; if (!P) return;
    var svg = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<circle cx="32" cy="37" r="25.5" fill="#fff" stroke="#0E8FA2" stroke-width="2.5"/>' +
      '<g class="lz-govde">' +
      '<path d="M32 21.6C32 18.4 32.4 16.4 33 14.4" fill="none" stroke="#2F8F3F" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M32.6 15.6C27.6 15.6 25.2 11.2 26.6 8.4C30.4 9 33.4 11.6 32.6 15.6Z" fill="#3FA34D"/>' +
      '<path d="M33 14.6C36.6 14.1 39.4 11 38.8 8.6C35.8 8.6 33.2 11 33 14.6Z" fill="#63C26F"/>' +
      '<ellipse cx="26.5" cy="57" rx="4.6" ry="2.4" fill="#F7931E"/><ellipse cx="37.5" cy="57" rx="4.6" ry="2.4" fill="#F7931E"/>' +
      '<ellipse cx="17.8" cy="41" rx="3.8" ry="8.5" transform="rotate(18 17.8 41)" fill="#16223D"/>' +
      '<g class="lz-kanat"><ellipse cx="46.2" cy="41" rx="3.8" ry="8.5" transform="rotate(-18 46.2 41)" fill="#16223D"/></g>' +
      '<ellipse cx="32" cy="39" rx="15" ry="18" fill="#1F2D4D"/>' +
      '<ellipse cx="32" cy="44.5" rx="10.5" ry="11.2" fill="#fff"/>' +
      '<circle cx="27.2" cy="31.5" r="7.2" fill="#fff"/><circle cx="36.8" cy="31.5" r="7.2" fill="#fff"/><ellipse cx="32" cy="35.5" rx="9" ry="6" fill="#fff"/>' +
      '<g class="lz-goz"><ellipse cx="27.6" cy="31.2" rx="2.5" ry="3" fill="#1B1B2F"/><ellipse cx="36.4" cy="31.2" rx="2.5" ry="3" fill="#1B1B2F"/>' +
      '<circle cx="28.5" cy="30" r="1" fill="#fff"/><circle cx="37.3" cy="30" r="1" fill="#fff"/></g>' +
      '<g class="lz-mutlu" fill="none" stroke="#1B1B2F" stroke-width="1.7" stroke-linecap="round"><path d="M25.1 32Q27.6 28.4 30.1 32"/><path d="M33.9 32Q36.4 28.4 38.9 32"/><path d="M30.2 38.4Q32 40.4 33.8 38.4"/></g>' +
      '<ellipse cx="23.6" cy="35.6" rx="2.3" ry="1.4" fill="#FF8FA3" opacity=".85"/><ellipse cx="40.4" cy="35.6" rx="2.3" ry="1.4" fill="#FF8FA3" opacity=".85"/>' +
      '<path d="M29.8 34.6Q32 38.4 34.2 34.6Q32 33.4 29.8 34.6Z" fill="#F7931E"/>' +
      '<path d="M18 40.6Q32 46.6 46 40.6L46 44.2Q32 50.2 18 44.2Z" fill="#E5484D"/><path d="M37.6 46.4L41.2 54.2L37 53.6L35.6 46.9Z" fill="#C23A3F"/>' +
      '</g>' +
      '<g class="lz-rozet"><circle cx="53" cy="53" r="8.2" fill="#0E8FA2" stroke="#fff" stroke-width="2"/>' +
      '<path d="M50 53L55.6 50M50 53L55.6 56" stroke="#fff" stroke-width="1.4"/>' +
      '<circle cx="50" cy="53" r="1.7" fill="#fff"/><circle cx="55.6" cy="50" r="1.7" fill="#fff"/><circle cx="55.6" cy="56" r="1.7" fill="#fff"/></g></svg>';
    var a = document.createElement('a');
    a.className = 'lazguen'; a.href = '#/pano';
    a.title = P.metin; a.setAttribute('aria-label', P.ad + ': ' + P.metin + ' (sınıfın paylaşım alanını açar)');
    a.innerHTML = '<span class="lazguen-balon" aria-hidden="true"><span class="lz-y1"><b>' + esc(P.ad) + ':</b> ' + esc(P.metin) + '</span><span class="lz-y2">Paylaşım alanı açılıyor…</span></span>' + svg;
    document.body.appendChild(a);
    // Tıklanınca penguen gülümser ve "açılıyor" der; ardından sınıfın paylaşım alanı açılır.
    // Sunum/kılavuz/canlı ders açıksa ders kapanmasın diye yeni sekmede açılır (engellenirse ikinci dokunuş aynı sekmede açar).
    var bekle = 0, ikinci = false;
    a.addEventListener('click', function (e) {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var hedef = '#/pano' + (panoHedefSlug() ? '/' + panoHedefSlug() : '');
      if (ikinci) { location.hash = hedef; return; }
      clearTimeout(bekle); a.classList.remove('selam'); a.classList.add('aciliyor');
      setTimeout(function () {
        var w = true;
        if (document.body.hasAttribute('data-sn')) {
          w = null; try { w = window.open(location.pathname + hedef, '_blank'); } catch (x) {}
          if (w) { try { w.opener = null; } catch (x) {} }
          else { ikinci = true; a.querySelector('.lz-y2').textContent = 'Açmak için tekrar dokunun'; }
        } else location.hash = hedef;
        bekle = setTimeout(function () { a.classList.remove('aciliyor'); ikinci = false; a.querySelector('.lz-y2').textContent = 'Paylaşım alanı açılıyor…'; }, w ? 1800 : 6000);
      }, 550);
    });
    // Yazı yalnız fareyle üzerine gelince ve 2,5 dakikada bir 4 saniyeliğine görünür
    setInterval(function () {
      if (document.hidden || a.classList.contains('aciliyor') || getComputedStyle(a).display === 'none') return;
      a.classList.add('selam'); setTimeout(function () { a.classList.remove('selam'); }, 4000);
    }, 150000);
  })();

  // Ayarlar
  $('#ayarBtn').addEventListener('click', function () {
    var f = $('#ayarForm');
    if (f.baslangic) { f.baslangic.value = ayar.baslangic; f.ders.value = ayar.ders; f.ara.value = ayar.ara; f.ogle.value = ayar.ogle; }
    if ($('#katUrlAyar')) $('#katUrlAyar').value = katilimciUrl();
    $('#ayarModal').hidden = false;
  });
  $('#ayarForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = this;
    if (!f.baslangic) { $('#ayarModal').hidden = true; return; }
    ayar = { baslangic: f.baslangic.value || '08:30', ders: +f.ders.value || 50, ara: +f.ara.value || 0, ogle: +f.ogle.value || 0 };
    depo.yaz('ayar', ayar);
    $('#ayarModal').hidden = true; yonlendir(); bildir('Ayarlar kaydedildi');
  });
  $('#ayarModal').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });
  $('#notlariIndir').addEventListener('click', function () {
    var satirlar = [];
    TUM_SAATLER.forEach(function (s) { var n = depo.al('not:' + s.id, ''); if (n) satirlar.push(s.gun + '. Gün · ' + dersNo(s) + '. ders · ' + s.baslik + '\n' + n + '\n'); });
    Object.keys(EK).forEach(function (id) { var n = depo.al('not:' + id, ''); if (n) satirlar.push('Çizelgeye özel ders · ' + EK[id].baslik + '\n' + n + '\n'); });
    if (!satirlar.length) { bildir('Henüz not yok'); return; }
    var blob = new Blob([(KAT ? 'Marifet Kurs Notlarım' : 'Marifet Eğitmen Notlarım') + '\n\n' + satirlar.join('\n')], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = KAT ? 'marifet-kurs-notlarim.txt' : 'marifet-egitmen-notlarim.txt'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  if ($('#ilerlemeSifirla')) $('#ilerlemeSifirla').addEventListener('click', function () {
    if (!confirm('Tüm "tamamlandı" işaretleri silinsin mi? (Notlarınız silinmez.)')) return;
    ilerleme = {}; depo.yaz('ilerleme', ilerleme); $('#ayarModal').hidden = true; yonlendir(); bildir('İlerleme sıfırlandı');
  });

  // Zamanlayıcı
  $('#sayacBtn').addEventListener('click', function () { var p = $('#sayacPanel'); p.hidden = !p.hidden; });
  $$('.sayac-hazir button').forEach(function (b) {
    b.addEventListener('click', function () { zDur(); Z.toplam = Z.kalan = (+b.getAttribute('data-dk')) * 60; zGoster(); });
  });
  $('#sayacBasla').addEventListener('click', function () { if (Z.calisiyor) zDur(); else zBasla(); });
  $('#sayacSifirla').addEventListener('click', function () { zDur(); Z.kalan = Z.toplam; zGoster(); });
  $('#sayacBuyut').addEventListener('click', function () {
    yansitAc([{ html: '<span class="y-etiket">Etkinlik süresi</span><div class="y-sayac" id="ySayac"></div>' }]); zGoster();
  });

  // Projeksiyon kontrolleri
  $('#yansitmaKapat').addEventListener('click', yansitKapat);
  $('#yansitmaIleri').addEventListener('click', function () { if (Y.i < Y.slaytlar.length - 1) { Y.i++; yansitCiz(); } });
  $('#yansitmaGeri').addEventListener('click', function () { if (Y.i > 0) { Y.i--; yansitCiz(); } });
  $('#yansitmaBuyut').addEventListener('click', function () { Y.olcek = Math.min(2, Y.olcek + .1); $('#yansitma').style.setProperty('--ys', Y.olcek); depo.yaz('yolcek', Y.olcek); });
  $('#yansitmaKucult').addEventListener('click', function () { Y.olcek = Math.max(.6, Y.olcek - .1); $('#yansitma').style.setProperty('--ys', Y.olcek); depo.yaz('yolcek', Y.olcek); });
  $('#yansitmaKopyala').addEventListener('click', function () { var s = Y.slaytlar[Y.i]; if (s && s.kopya) kopyala(s.kopya); });
  document.addEventListener('keydown', function (e) {
    if ($('#yansitma').hidden) {
      if (e.key === 'Escape') { $('#ayarModal').hidden = true; $('#sayacPanel').hidden = true; }
      if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); aramaK.focus(); }
      return;
    }
    if (e.key === 'Escape') yansitKapat();
    else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); $('#yansitmaIleri').click(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); $('#yansitmaGeri').click(); }
    else if (e.key === '+' || e.key === '=') $('#yansitmaBuyut').click();
    else if (e.key === '-') $('#yansitmaKucult').click();
    else if ((e.key === 'c' || e.key === 'C') && Y.sinav) $('#yansitmaGovde').classList.toggle('cevap-acik');
  });

  /* Sunum modülüne (assets/sunum.js) açılan işlevler */
  var SUNUM_API = {
    K: K, KAT: KAT, esc: esc, dersAl: dersAl, dersGun: dersGun, saatBul: saatBul, dersNo: dersNo, TUM_SAATLER: TUM_SAATLER,
    BLOK: BLOK, MOD: MOD, blokKisa: blokKisa, blokEtiket: blokEtiket, egtAd: egtAd, tarihYaz: tarihYaz, sDk: sDk, dkYaz: dkYaz, blokDk: blokDk, blokBaslar: blokBaslar, dersSaatGrubu: dersSaatGrubu,
    katilimciUrl: katilimciUrl, qrSvg: qrSvg, bildir: bildir, kopyala: kopyala, yerTutucu: yerTutucu,
    egitmen: function () { return secEgitmen; }, sube: function () { return secSube; },
    sha256: sha256, kontrol: function () { return KAT ? '' : depo.al('kontrol', ''); },
    egitmenBloklari: egitmenBloklari, siradakiBlok: siradakiBlok, blokTamam: function (id) { return !!blokTamam[id]; },
    durumBit: durumBit, durumYaz: durumYaz, acikMi: acikMi, acikYaz: acikYaz, BLOKLAR: BLOKLAR, SUBELER: SUBELER,
    cihaz: function () { return KAT ? '' : depo.al('cihaz', ''); }, cikis: function () { depo.sil('oturum'); depo.sil('kontrol'); }
  };
  var DURUM_Z = null, DURUM_BASLADI = false;
  function durumDegisti() {
    durumdanTamam(); ARAMA_DIZIN = null;
    clearTimeout(DURUM_Z);
    DURUM_Z = setTimeout(function () {
      if (document.body.classList.contains('sunum-acik')) { if (window.MarifetSunum && window.MarifetSunum.durumDegisti) window.MarifetSunum.durumDegisti(); return; }
      if (/^#\/pano\//.test(location.hash)) { panoHazirCiz(); return; }
      var ae = document.activeElement; if (ae && /textarea|input|select/i.test(ae.tagName) && ae.type !== 'checkbox') return;
      var r = location.hash.replace(/^#\/?/, '').split('/')[0];
      if (['', 'benim', 'egitmen', 'cizelge', 'sube', 'blok', 'ilerleme', 'genel'].concat(KAT ? ['istemler', 'dosyalar', 'ders', 'gun', 'program'] : []).indexOf(r) < 0) return;
      var y = window.scrollY; yonlendir(); window.scrollTo(0, y);
    }, 250);
  }
  if (window.MarifetDurum && (KAT || girisVar())) { DURUM_BASLADI = true; window.MarifetDurum.baslat(SUNUM_API); window.MarifetDurum.dinle(durumDegisti); }
  durumdanTamam();
  window.addEventListener('hashchange', yonlendir);
  zGoster();
  yonlendir();
})();
