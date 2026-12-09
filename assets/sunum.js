/* MARİFET canlı ders sunumu
   Üç görünüm, tek deste (slayt numaraları her cihazda aynıdır):
   - Tahta   (#/sunum/<blok>)  : akıllı tahta / projeksiyon; MARİFET slayt şablonunun 1600×900 HTML karşılığı.
   - Yönet   (#/yonet/<blok>)  : yalnız eğitmen; telefondan dersi yönetir: ne söyleyecek, ne yapacak, plan saati,
                                 sıradaki slayt, cevaplar; tahtayı ileri/geri alır.
   - Canlı   (katilimci.html#/canli/<blok>) : katılımcının telefonu/bilgisayarı; o anki slaytın içeriği,
                                 kopyalanabilir istemler, indirilebilir dosyalar, araç bağlantıları; geçişleri katılımcı kendisi yapar.
   Cihazlar arası bağlantı: assets/canli.js. Tahtayı yalnız eğitmen girişi yapılmış cihazlar yönetebilir (imzalı mesaj).
   Ders kilidi: katılımcı ekranı, eğitmen dersi başlatana (ortak durumda "açık" biti) kadar kilitli kalır. */
(function () {
  'use strict';
  var A = null, W = 1600, H = 900;
  var RENK = ['#7FD3E0', '#F2C14E', '#9BE39B', '#F59B8C', '#C7A8F5'];
  var S = { mod: '', deste: null, i: 0, anahtar: '', oda: '', taban: '', donus: '#/', ad: '', altAd: '', tarih: '', bag: null, ag: { ag: false },
    etk: {}, kid: '', sonZ: {}, tahtaGor: 0, yonetGor: 0, takip: true, canliI: 0, canliGor: 0, zt: null, kilit: null, slaytGor: false };
  var KOK = null;

  function esc(s) { return A.esc(s); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function duz(html) { var d = document.createElement('div'); d.innerHTML = html || ''; return (d.textContent || '').trim(); }
  function kisalt(t, n) { t = duz(t); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; }
  function aralik(t) { var m = String(t).match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : null; }
  function modNo(m) { var n = String(m || '').match(/\d+/); return n ? (n[0].length < 2 ? '0' : '') + n[0] : '00'; }
  function iki(n) { return (n < 9 ? '0' : '') + (n + 1); }
  function istemRenkli(metin) { var i = 0; return esc(metin).replace(/\[([^\]\n]{1,90})\]/g, function (m) { return '<span style="color:' + RENK[(i++) % RENK.length] + '">' + m + '</span>'; }); }

  /* ---------- Katılımcıya uygun içerik ---------- */
  function katD(s) { var d = A.K.katilimci && A.K.katilimci.dersler; return (d && d[s.id]) || {}; }
  function adimlar(s) { return katD(s).adimlar || s.adimlar || []; }
  function istemler(s) { var g = katD(s).gizliIstem || []; return (s.istemler || []).filter(function (p, i) { return g.indexOf(i) < 0; }); }
  function urun(s) { return katD(s).urun || s.urun || ''; }
  function ekMetin(s) { return katD(s).ek || s.ek || ''; }
  function dersDosyalari(s) {
    if (s.dosyaYok) return [];
    var ids = [s.id].concat(s.kaynak || []);
    return (A.K.dosyalar || []).filter(function (d) { return !d.egitmen && (d.ilgili || []).some(function (x) { return ids.indexOf(x) > -1; }); });
  }
  function dersAraclari(s) { return (s.araclar || []).map(function (k) { var a = A.K.araclar[k]; return a ? { ad: a.ad, url: a.url, aciklama: kisalt(a.aciklama, 110) } : null; }).filter(Boolean); }
  var DOSYA = {};
  function dosyaAl(yol, cb) {
    if (DOSYA[yol] != null) { cb(DOSYA[yol]); return; }
    if (!window.fetch) { cb(null); return; }
    fetch(yol).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { DOSYA[yol] = t; cb(t); }).catch(function () { cb(null); });
  }
  function canliUrl(anahtar, sube, e) {
    var u = new URL('katilimci.html', location.href);
    u.search = ''; if (sube) u.searchParams.set('sube', sube); if (e) u.searchParams.set('e', e);
    u.hash = '#/canli/' + anahtar;
    return u.href;
  }

  /* =====================================================================
     DESTE (her slayt bir veri nesnesi; tahta, telefon ve kılavuz aynı desteyi kullanır)
     ===================================================================== */
  /* Kılavuz: aşamanın konuşma metnini o aşamanın slaytlarına sırası bozulmadan dağıtır (tekrar yok). */
  function kokler(t) { return (duz(t).toLocaleLowerCase('tr').match(/[a-zçğıöşüâîû0-9]{4,}/g) || []).map(function (w) { return w.slice(0, 5); }); }
  function dagit(satir, hedef) {
    var m = satir.length, T = hedef.length;
    if (!m || !T) return [];
    if (T === 1) return satir.map(function () { return 0; });
    var hk = hedef.map(function (h) { var o = {}; kokler(h).slice(0, 60).forEach(function (w) { o[w] = 1; }); return o; });
    var puan = satir.map(function (l, j) {
      var w = kokler(l), n = Math.sqrt(w.length || 1);
      return hk.map(function (o, k) {
        var es = 0, gor = {}; w.forEach(function (x) { if (o[x] && !gor[x]) { gor[x] = 1; es++; } });
        return es / n - 0.9 * Math.abs((j + 0.5) / m - (k + 0.5) / T);
      });
    });
    var D = [], P = [];
    for (var j = 0; j < m; j++) {
      D[j] = []; P[j] = [];
      for (var k = 0; k < T; k++) {
        if (!j) { D[j][k] = puan[0][k]; P[j][k] = -1; continue; }
        var en = -1e9, ek = 0;
        for (var q = 0; q <= k; q++) if (D[j - 1][q] > en) { en = D[j - 1][q]; ek = q; }
        D[j][k] = en + puan[j][k]; P[j][k] = ek;
      }
    }
    var kk = 0, eb = -1e9, sonuc = [];
    for (var k2 = 0; k2 < T; k2++) if (D[m - 1][k2] > eb) { eb = D[m - 1][k2]; kk = k2; }
    for (var j2 = m - 1; j2 >= 0; j2--) { sonuc[j2] = kk; kk = P[j2][kk]; }
    return sonuc;
  }
  function hedefMetni(x) {
    if (x.tur === 'icerik') return [x.etiket, x.baslik, (x.m || []).join(' '), x.k ? x.k.join(' ') : '', (x.t || []).map(function (r) { return r.join(' '); }).join(' '), x.n].join(' ');
    if (x.tur === 'etkinlik') return x.baslik + ' ' + ((x.et && x.et.sec) || []).join(' ') + ' ' + ETK_AD[x.et && x.et.tur];
    if (x.tur === 'uygulama') return x.baslik + ' ' + x.adimlar.join(' ');
    return x.baslik + ' ' + String(x.metin || '').slice(0, 300);
  }
  function icerikYedek(x) {
    var n = [], ana = duz(x.n || (x.k ? x.k[1] : ''));
    if (x.t) n.push('▸ Tabloyu satır satır okuyun; her satıra okulunuzdan kısa bir örnek verin.');
    else if ((x.m || []).length) n.push('▸ Maddeleri sırayla okuyun; her birine kısa bir örnek verin.');
    if (ana) n.push(kisalt(ana, 220));
    n.push('Buraya kadar sorusu olan var mı?');
    return n;
  }
  // Adım adım uygulama: her adım ayrı slayt (nerede, ne yapılır, komutlar, doğru sonuç, olmazsa)
  var ADIM_TOP = 0;
  function adimToplam() {
    if (!ADIM_TOP) (A.K.ekDersler || []).concat.apply(A.K.ekDersler || [], (A.K.gunler || []).map(function (g) { return g.saatler || []; })).forEach(function (d) { (d.istemler || []).forEach(function (p) { if (p.adim > ADIM_TOP) ADIM_TOP = p.adim; }); });
    return ADIM_TOP;
  }
  var OS_AD = { mac: 'macOS', win: 'Windows' };
  function adimYap(y) { return Array.isArray(y) ? { os: y[0], t: y[1] } : { os: '', t: y }; }
  function adimSlayti(p) {
    var not = ['Adım ' + p.adim + ': ' + p.baslik + '. Nerede: ' + p.yer + '.'].concat((p.yap || []).map(function (y) { y = adimYap(y); return '◦ ' + (y.os ? OS_AD[y.os] + ': ' : '') + duz(y.t); }));
    not.push('▸ Adımı tahtadan okuyun; komutları kursiyerler katılımcı sayfasından tek tek kopyalasın. Doğru sonucu gören el kaldırsın.');
    not.push('Doğru sonuç: ' + duz(p.sonuc || ''));
    if (p.hata) not.push('ℹ Olmazsa: ' + duz(p.hata));
    var ky = A.K.kodYeri && (p.kodlar || p.dosya) ? A.K.KOD_YER[A.K.kodYeri(p)] : null;
    if (ky) not.splice(1, 0, '⌨ Kod nereye: ' + ky.ad + ' · ' + ky.is + '.');
    return { tur: 'adim', etiket: 'ADIM ' + p.adim + ' / ' + adimToplam(), adim: p.adim, baslik: p.baslik, yer: p.yer || '', ky: A.K.kodYeri ? A.K.kodYeri(p) : '', yap: p.yap || [], kodlar: p.kodlar || [],
      sonuc: p.sonuc || '', hata: p.hata || '', dosya: p.dosya || '', g: p.g || null, metin: p.metin || '',
      amac: 'Herkesin ' + p.adim + '. adımı tamamlayıp doğru sonucu görmesi.', not: not };
  }
  function adimYapH(sl, liSinif) {
    return (sl.yap || []).map(function (y) { y = adimYap(y); return '<li' + (y.os ? ' data-os="' + y.os + '"' : '') + (liSinif ? ' class="' + liSinif + '"' : '') + '>' + (y.os ? '<em class="os-rozet ' + y.os + '">' + OS_AD[y.os] + '</em> ' : '') + y.t + '</li>'; }).join('');
  }
  function adimOsVar(sl) { return (sl.kodlar || []).some(function (k) { return k[0]; }) || (sl.yap || []).some(function (y) { return Array.isArray(y) && y[0]; }); }
  function osSecH() { return '<div class="os-sec" role="group" aria-label="İşletim sistemi"><span>Bilgisayarım:</span><button type="button" data-kos-sec="mac">macOS</button><button type="button" data-kos-sec="win">Windows</button></div>'; }
  // Kodun yazılacağı pencere etiketi (data/ekdersler.js → KOD_YER)
  function kodYerH(ky) { var y = ky && (A.K.KOD_YER || {})[ky]; return y ? '<div class="kod-yer kod-yer-' + ky + '"><b>' + y.ik + ' ' + esc(y.ad) + '</b><span>' + esc(y.is) + '</span></div>' : ''; }
  function kodYerBas(ky, yedek) { var y = ky && (A.K.KOD_YER || {})[ky]; return y ? '<span class="sli-yer sli-yer-' + ky + '">' + y.ik + ' ' + esc(y.ad) + ' <small>' + esc(y.is) + '</small></span>' : '<span>' + esc(yedek) + '</span>'; }
  // Komutları işletim sistemine göre gruplar; kopya=true ise her komutun yanına Kopyala düğmesi konur
  function adimKodH(kodlar, kopya, btnSinif) {
    var h = '', son = null;
    kodlar.forEach(function (k) {
      if (k[0] !== son) { if (son !== null) h += '</div>'; h += '<div class="adim-grup"' + (k[0] ? ' data-os="' + k[0] + '"' : '') + '>' + (k[0] ? '<div class="adim-grup-ad">' + OS_AD[k[0]] + '</div>' : ''); son = k[0]; }
      var pre = '<pre' + (k[1].indexOf('\n') >= 0 ? ' class="cok"' : '') + '>' + esc(k[1]) + '</pre>';
      h += kopya ? '<div class="adim-komut">' + pre + '<button type="button" class="' + btnSinif + '" data-kopyala-metin="' + esc(k[1]) + '">📋 Kopyala</button></div>' : pre;
    });
    return h + (son !== null ? '</div>' : '');
  }
  function dersDestesi(s, c) {
    var sl = [], olc = c.olcek || 1, sure = c.sure, ab = c.altBilgi;
    var konus = (A.K.konusma || {})[s.id] || [];
    function saat(a, b) { return c.basDk == null ? '' : A.dkYaz(c.basDk + a) + '–' + A.dkYaz(c.basDk + b); }
    function plan(a, b) { return c.basDk == null ? null : { bas: c.basDk + a, bit: c.basDk + b }; }
    var asamalar = (s.akis || []).map(function (r) { var x = aralik(r[0]) || [0, 0]; return { ad: duz(r[1]), metin: r[2] || '', a: Math.round(x[0] * olc), b: Math.round(x[1] * olc) }; });
    asamalar.forEach(function (x) { x.saat = saat(x.a, x.b); });
    var uyg = 0, enUzun = -1;
    asamalar.forEach(function (x, i) { var d = x.b - x.a; if (i > 0 && d > enUzun) { enUzun = d; uyg = i; } });
    var notlar = (s.notlar || []).map(function (n) { return '📌 ' + duz(n); });
    var aracAd = dersAraclari(s).map(function (a) { return a.ad; });
    var ortak = { altBilgi: ab }, urunM = duz(urun(s));

    sl.push(Object.assign({ tur: 'bolum', baslik: s.baslik, no: c.no, alt: (c.basDk != null ? saat(0, sure) + ' · ' : '') + sure + ' dakika', plan: plan(0, sure), dersBas: s.id,
      ozet: kisalt(s.ozet || '', 230), amac: 'Derse geçiş: konuyu ve dersin süresini duyurmak.',
      not: ['Şimdi “' + s.baslik + '” dersine geçiyoruz; yaklaşık ' + sure + ' dakika sürecek.', 'ℹ Ders özeti: ' + duz(s.ozet)].concat(notlar) }, ortak));
    sl.push(Object.assign({ tur: 'kazanim', etiket: 'BU DERSTE', baslik: 'Neler öğreneceğiz?', alt: s.baslik, liste: s.kazanimlar || [], urun: urunM,
      plan: plan(0, asamalar[0] ? asamalar[0].b : sure), amac: 'Katılımcılar dersin sonunda neyi yapabileceğini ve hangi ürünü çıkaracağını baştan bilsin.',
      not: ['Bu dersin sonunda tahtadaki şu becerileri kazanmış olacaksınız.', '▸ Kazanımları tahtadan tek tek, kısaca okuyun.'].concat(urunM ? ['Dersin sonunda elimizde şu ürün olacak: ' + kisalt(urunM, 200)] : []) }, ortak));
    if (asamalar.length) sl.push(Object.assign({ tur: 'akis', etiket: 'DERS AKIŞI · ' + sure + ' DAKİKA', baslik: s.baslik, asamalar: asamalar, plan: plan(0, sure),
      amac: 'Dersin yol haritasını göstermek: hangi bölümde ne yapacağımız ve ne kadar süreceği.',
      not: ['Dersimiz ' + asamalar.length + ' bölümden oluşuyor: ' + asamalar.map(function (x) { return x.ad; }).join(', ').replace(/, ([^,]*)$/, ' ve $1') + '.', '▸ Bölümleri ve sürelerini tahtadan gösterin; ayrıntıya girmeyin.'] }, ortak));
    var icerik = konuIcerigi(s), etkL = dersEtkinlikleri(s);
    function etkEkle(i, yer, pl) {
      etkL.filter(function (e) { return Math.min(e.a || 0, asamalar.length - 1) === i && (e.yer === 'son') === (yer === 'son'); }).forEach(function (e) {
        sl.push(Object.assign(etkSlayti(e), { plan: pl }, ortak));
      });
    }
    // Hazır istem slaytları; istemin `a` alanı varsa o aşamada, yoksa uygulama aşamasında gösterilir
    function istemEkle(i, pl) {
      var ist = istemler(s).filter(function (p) { return p.a == null ? i === uyg : Math.min(p.a, asamalar.length - 1) === i; });
      var normal = ist.filter(function (p) { return !p.adim; });
      ist.forEach(function (p) {
        if (p.adim) { sl.push(Object.assign(adimSlayti(p), { plan: pl }, ortak)); return; }
        var kod = !!(p.kod || p.dosya), j = normal.indexOf(p);
        sl.push(Object.assign({ tur: kod ? 'kod' : 'istem', etiket: (kod ? 'KOD / DOSYA' : 'HAZIR İSTEM') + (normal.length > 1 ? ' · ' + (j + 1) + '/' + normal.length : ''), baslik: p.baslik,
          arac: p.arac || '', metin: p.metin, dosya: p.dosya || '', plan: pl,
          amac: kod ? 'Kodu katılımcı sayfasından alıp çalıştırmak; tahtadan yazmamak.' : 'Hazır istemi kendi branşına uyarlayıp ' + (p.arac ? p.arac + ' ile ' : '') + 'çalıştırmak.',
          not: [kod ? 'Kodu tahtadan yazmayın; katılımcı sayfanızdan Kopyala ya da İndir ile alın.' : 'Bu istemi katılımcı sayfanızdan kopyalayın; köşeli parantezleri kendi branşınıza göre doldurup çalıştırın.']
            .concat(p.not ? ['▸ ' + duz(p.not)] : [kod ? '▸ Kodun tamamını katılımcı sayfasından kopyalatın veya indirtin.' : '▸ İstemi yüksek sesle okuyun; köşeli parantezleri birlikte doldurun.']) }, ortak));
      });
    }
    asamalar.forEach(function (x, i) {
      var buUyg = i === uyg, ia = sl.length, dk = x.b - x.a, cip = 'Bölüm ' + (i + 1) + '/' + asamalar.length + ' · ' + x.ad + ' · ' + dk + ' dk';
      sl.push(Object.assign({ tur: 'asama', etiket: 'AŞAMA ' + (i + 1) + ' / ' + asamalar.length + ' · ' + x.a + '–' + x.b + '. DAKİKA', baslik: x.ad, no: i + 1, metin: x.metin,
        sure: dk + ' dk', saat: x.saat, arac: buUyg ? aracAd.slice(0, 3).join(' · ') : '', uyg: buUyg && (adimlar(s).length + istemler(s).length) > 0, plan: plan(x.a, x.b),
        tumAsama: asamalar.map(function (y) { return y.ad; }), amac: duz(x.metin) }, ortak));
      etkEkle(i, 'bas', plan(x.a, x.b));
      icerik.filter(function (c) { return (c.a || 0) === i || (i === asamalar.length - 1 && (c.a || 0) >= asamalar.length); }).forEach(function (c) {
        var ana = duz(c.n || (c.k ? c.k[1] : ''));
        sl.push(Object.assign({ tur: 'icerik', etiket: c.e || 'KONU', baslik: c.b, m: c.m || null, k: c.k || null, t: c.t || null, n: c.n || '', g: c.g || null, plan: plan(x.a, x.b),
          amac: '“' + c.b + '” konusunu tahtadaki ' + (c.t ? 'tablo' : 'maddeler') + ' üzerinden anlatmak.', mesaj: ana ? kisalt(ana, 150) : '', not: [] }, ortak));
      });
      if (!buUyg) { istemEkle(i, plan(x.a, x.b)); etkEkle(i, 'son', plan(x.a, x.b)); }
      else {
        var pl = plan(x.a, x.b), dosyalar = dersDosyalari(s), araclar = dersAraclari(s);
        if (!s.aracSlaytYok && (araclar.length || dosyalar.length)) sl.push(Object.assign({ tur: 'araclar', etiket: 'ARAÇLAR VE DOSYALAR', baslik: 'Bu derste kullanacaklarımız', araclar: araclar,
          dosyalar: dosyalar.map(function (d) { return { ad: d.ad, yol: d.yol, ac: !!d.ac, aciklama: kisalt(d.aciklama || '', 90) }; }), plan: pl,
          amac: 'Uygulamadan önce herkesin araçlara girmesi ve dosyaları indirmesi.',
          not: ['Şimdi uygulamaya geçiyoruz. Bu araçlarda oturumunuzu açın; dosyaları katılımcı sayfanızdan indirin.', '▸ Herkesin oturum açtığını ve dosyaları indirdiğini dolaşarak kontrol edin.'] }, ortak));
        var adm = s.uygSlaytYok ? [] : adimlar(s), sayfaS = Math.ceil(adm.length / 5), boy = Math.ceil(adm.length / Math.max(1, sayfaS));
        for (var k = 0; k < adm.length; k += boy) {
          sl.push(Object.assign({ tur: 'uygulama', etiket: 'UYGULAMA' + (sayfaS > 1 ? ' · ' + (k / boy + 1) + '/' + sayfaS : ''), baslik: 'Yapacaklarımız', adimlar: adm.slice(k, k + boy), bas: k,
            arac: aracAd.slice(0, 3).join(' · '), sure: dk + ' dk', cikti: kisalt(urun(s), 140), plan: pl,
            amac: k === 0 ? 'Kursiyerlerin ürünü kendi elleriyle üretmesi' + (urunM ? ': ' + kisalt(urunM, 150) : '.') : 'Uygulamanın devamı: ' + (k + 1) + '. adımdan itibaren.',
            not: (k === 0 ? ['Şimdi sıra sizde. Adımları birlikte okuyalım; ilkini ben ekranda göstereceğim. Süreniz ' + dk + ' dakika.', '▸ Adımları okuyun, ilk adımı ekranda gösterin; sonra dolaşarak destek verin.'] : ['Devam ediyoruz: ' + (k + 1) + '. adımdan itibaren.', '▸ Takılan kursiyerlere yardım edin; erken bitenlerden çıktılarını göstermelerini isteyin.'])
              .concat(s.adimlar && s.adimlar !== adm && k === 0 ? s.adimlar.map(function (a) { return '◦ ' + duz(a); }) : []) }, ortak));
        }
        if (ekMetin(s)) sl.push(Object.assign({ tur: 'materyal', etiket: 'MATERYAL', baslik: 'Çalışma metni', html: ekMetin(s), plan: pl, amac: 'Uygulamada kullanılacak çalışma metnini birlikte okumak.',
          not: ['Metni katılımcı sayfanızdan da okuyabilirsiniz.', '▸ Önemli yerleri birlikte okuyun; soruları uygulamaya bağlayın.'] }, ortak));
        istemEkle(i, pl);
        etkEkle(i, 'son', pl);
      }
      // Bu aşamanın slaytları: kılavuz çipi, tahtadaki "bu bölümde" listesi ve konuşma metninin dağıtımı
      var grup = sl.slice(ia + 1), asl = sl[ia];
      sl.slice(ia).forEach(function (y) { y.bolumCip = cip; });
      var adN = grup.filter(function (y) { return y.tur === 'adim'; }).map(function (y) { return y.adim; });
      var adAr = adN.length ? '👣 Adım ' + (adN.length > 1 ? Math.min.apply(null, adN) + '–' + Math.max.apply(null, adN) : adN[0]) : '';
      asl.icinde = grup.map(function (y) { return y.tur === 'adim' ? adAr : y.tur === 'etkinlik' ? (y.etiket === 'TAHMİN' ? '🎯 Tahmin' : y.et.tur === 'test' || !y.baslik ? (ETK_KISA[y.et.tur] || '📊 Etkinlik') : y.baslik) : y.tur === 'uygulama' ? (y.bas ? '' : '🛠 Uygulama') : y.tur === 'istem' ? '💬 Hazır istem' : y.tur === 'kod' ? '💻 Kod' : y.tur === 'araclar' ? '🧰 Araçlar ve dosyalar' : y.tur === 'materyal' ? '📄 Çalışma metni' : y.baslik; })
        .filter(function (t, j, d) { return t && d.indexOf(t) === j; }).slice(0, 6);
      var satir = (konus[i] || []).slice(), hedef = grup.filter(function (y) { return y.tur === 'icerik' || (y.tur === 'etkinlik' && y.et.tur !== 'olcek') || (y.tur === 'uygulama' && !y.bas) || y.tur === 'istem'; });
      var gecis = (i ? 'Şimdi ' + (i + 1) + '. bölüme geçiyoruz: ' : 'İlk bölümle başlıyoruz: ') + x.ad + '. Yaklaşık ' + dk + ' dakika sürecek.';
      if (!hedef.length) { asl.not = [gecis].concat(satir.length ? satir : ['▸ ' + duz(x.metin)]); }
      else {
        var on = 0; while (on < satir.length && /^▸/.test(satir[on])) on++;
        if (on === satir.length) on = 0;
        asl.not = [gecis].concat(satir.slice(0, on)).concat(on ? [] : ['▸ Bölümün amacını bir cümleyle söyleyip sonraki slayta geçin.']);
        var kalan = satir.slice(on), yer = dagit(kalan, hedef.map(hedefMetni)), pay = hedef.map(function () { return []; });
        kalan.forEach(function (l, j) { pay[yer[j]].push(l); });
        hedef.forEach(function (y, k) {
          if (y.tur === 'icerik') y.not = pay[k].length ? pay[k] : icerikYedek(y);
          else if (pay[k].length && y.tur === 'etkinlik' && y.et.tur !== 'test' && y.et.yer !== 'son') {
            // Görüş etkinliği: önce soru ve oylama, sonra açıklama (fikirler konu anlatılmadan alınır)
            var p = pay[k], q = -1; p.forEach(function (l, j) { if (q < 0 && /\?/.test(l) && !/^▸/.test(l)) q = j; });
            if (q < 0) { y.not = p.concat(y.not); return; }
            var aciklama = p.slice(q + 1);
            y.not = p.slice(0, q + 1).concat([y.not[0], '▸ Önce herkesin cevabını alın; açıklamayı sonuçları gördükten sonra yapın.'])
              .concat(aciklama.some(function (l) { return !/^▸/.test(l); }) ? ['— Sonuçlar gelince açıklayın —'] : []).concat(aciklama).concat(y.not.slice(1));
          }
          else if (pay[k].length) y.not = y.tur === 'etkinlik' ? pay[k].concat(y.not) : pay[k].concat(y.not.filter(function (n) { return /^(▸|ℹ|—)/.test(n); }));
        });
      }
      grup.forEach(function (y) { if (y.tur === 'icerik' && !y.not.length) y.not = icerikYedek(y); });
    });
    // Ders sonu: anlaşılırlık ölçeği (her derste)
    sl.push(Object.assign(etkSlayti({ id: s.id + '-anl', tur: 'olcek', soru: 'Bu dersi ne kadar anladınız?', sec: ['1 · Hiç', '2', '3', '4', '5 · Tamamen'] }), { plan: plan(asamalar.length ? asamalar[asamalar.length - 1].a : 0, sure) }, ortak));
    if ((s.sorular || []).length) sl.push(Object.assign({ tur: 'sorular', etiket: 'KENDİNİZİ YOKLAYIN', baslik: 'Ders sonu soruları', sorular: s.sorular.map(function (q) { return duz(q[0]); }),
      plan: plan(asamalar.length ? asamalar[asamalar.length - 1].a : 0, sure), amac: 'Dersin kazanımlarını kısa sorularla yoklamak; eksik kalan noktayı hemen tamamlamak.',
      not: ['▸ Soruları tek tek sorun; önce kursiyerlerden cevap alın, sonra doğrusunu söyleyin.'].concat(s.sorular.map(function (q) { return '❓' + duz(q[0]) + '⟶' + duz(q[1] || ''); })) }, ortak));
    // Kılavuzdaki saat çubuğu için: bu slayt hangi dersin, ders hangi saatler arasında?
    if (c.basDk != null) sl.forEach(function (y) { if (!y.dersPlan) y.dersPlan = { bas: c.basDk, bit: c.basDk + sure }; });
    tekrarAyikla(sl);
    dilimYay(sl, asamalar.length ? plan(asamalar[0].a, asamalar[0].b) : null);
    return sl;
  }
  /* Slayt süresi: her bölümün süresi (plan) o bölümdeki slaytlara paylaştırılır; bölüm ve ders saatleri değişmez.
     Pay = slayt türünün tabanı + anlatım uzunluğu (söylenecek cümleler). Açılış slaytları (bölüm, kazanım, akış) ilk bölümün içindedir. */
  var DILIM_TABAN = { bolum: 0.3, kazanim: 0.6, akis: 0.5, asama: 0.5, icerik: 1, istem: 1, kod: 1, adim: 2, uygulama: 2, araclar: 0.5, materyal: 1, sorular: 1.5 };
  var DILIM_ETK = { test: 1.5, oylama: 1.5, pano: 2, bulut: 1.5, olcek: 0.5 };
  function dilimYay(sl, ilk) {
    function pay(y) {
      var w = y.tur === 'etkinlik' ? (DILIM_ETK[y.et && y.et.tur] || 1.5) : (DILIM_TABAN[y.tur] != null ? DILIM_TABAN[y.tur] : 1);
      var soz = (y.not || []).filter(function (x) { return !/^(▸|ℹ|📌|—)/.test(x); }).join(' ').split(/\s+/).filter(Boolean).length;
      return w + Math.min(2, soz / 150);
    }
    var gr = {}, sira = [];
    sl.forEach(function (y) {
      if (!y.plan) return;
      var p = ilk && /^(bolum|kazanim|akis)$/.test(y.tur) ? ilk : y.plan, k = p.bas + '-' + p.bit;
      if (!gr[k]) { gr[k] = { p: p, l: [] }; sira.push(k); }
      gr[k].l.push(y);
    });
    sira.forEach(function (k) {
      var g = gr[k], w = g.l.map(pay), top = w.reduce(function (a, b) { return a + b; }, 0), D = g.p.bit - g.p.bas, t = 0;
      g.l.forEach(function (y, j) { var bas = g.p.bas + D * t / top; t += w[j]; y.dilim = { bas: bas, bit: g.p.bas + D * t / top, bolum: g.p }; });
    });
  }
  // Kılavuz: bir önceki slaytta söylenen cümle bir sonrakinde tekrar yazılmaz (eğitmen iki kez söylemesin)
  function tekrarAyikla(sl) {
    var nz = function (x) { return duz(x).replace(/^[▸❓]\s*/, '').toLocaleLowerCase('tr').replace(/[^0-9a-zçğıöşü]+/g, ' ').trim(); };
    var ozel = /^(—|ℹ |📌 |◦ )/, once = {};
    sl.forEach(function (y) {
      if (!y.not || !y.not.length) { once = {}; return; }
      var simdi = {}, yeni = y.not.filter(function (x) { if (ozel.test(x)) return true; var k = nz(x); var tekrar = once[k] || simdi[k]; simdi[k] = 1; return !tekrar; });
      if (!yeni.some(function (x) { return !ozel.test(x); }))
        yeni.unshift(y.tur === 'istem' ? 'Sıradaki istem: ' + duz(y.baslik) + '. Aynı şekilde kopyalayıp kendinize uyarlayın.' : '▸ “' + duz(y.baslik) + '” slaytını kısaca açıklayın.');
      y.not = yeni; once = simdi;
    });
  }
  /* Etkinlikler: data/etkinlik.js (oylama, bilgi yoklaması, kelime bulutu, fikir panosu, ölçek) */
  var ETK_AD = { oylama: 'OYLAMA', test: 'BİLGİ YOKLAMASI', kelime: 'KELİME BULUTU', pano: 'FİKİR PANOSU', olcek: 'ÖLÇEK' };
  function dersEtkinlikleri(s) {
    var tum = A.K.etkinlik || {};
    return (tum[s.id] || []).map(function (e, j) {
      var x = e.ref ? (tum[e.ref[0]] || [])[e.ref[1]] : e;
      if (!x) return null;
      return Object.assign({}, x, { a: e.a != null ? e.a : x.a, yer: e.yer || x.yer, id: s.id + '-' + j });
    }).filter(Boolean);
  }
  var ETK_KISA = { oylama: '📊 Oylama', test: '✅ Bilgi yoklaması', kelime: '☁️ Kelime bulutu', pano: '📌 Fikir panosu' };
  var ETK_AMAC = { test: 'Konunun anlaşılıp anlaşılmadığını anında yoklamak; yanlışı hemen düzeltmek.', oylama: 'Katılımcıların görüşünü hızla almak ve tartışmayı başlatmak.',
    kelime: 'Sınıfın ön bilgisini ve çağrışımlarını görünür kılmak.', pano: 'Herkesin fikrini veya ürününü ortak panoda paylaşmak; birbirinden öğrenmek.',
    olcek: 'Dersin ne kadar anlaşıldığını ölçmek; ortalama 3’ün altındaysa kısa bir tekrar yapın.' };
  var ETK_SOZ = { test: 'Telefonunuzdan cevabınızı işaretleyin. Herkes cevaplayınca doğrusunu birlikte göreceğiz.', oylama: 'Sayfanızdan bir seçenek seçin; sonucu birlikte yorumlayacağız.',
    kelime: 'Aklınıza gelen en fazla üç kelimeyi sayfanızdan gönderin; kelimeler tahtada buluta dönüşecek.', pano: 'Fikrinizi ya da ürününüzü katılımcı sayfanızdaki panoya gönderin.',
    olcek: 'Bu dersi ne kadar anladığınızı 1 ile 5 arasında işaretleyin; içtenlikle, isim görünmüyor.' };
  function etkSlayti(e) {
    var not = [ETK_SOZ[e.tur] || ETK_SOZ.oylama];
    if (e.tur === 'pano') not.push('▸ Gelen paylaşımları tahtada birlikte okuyun; uygunsuz olanı kılavuzdan gizleyin.');
    else if (e.tur === 'kelime') not.push('▸ Bulut büyüdükçe öne çıkan kelimeleri yorumlayın.');
    else if (e.tur === 'test') not.push('▸ Herkes yanıtlayana kadar bekleyin; sonra “Doğru cevabı göster” ile açıklayın.');
    else if (e.tur === 'olcek') not.push('▸ Sonuç düşükse en çok zorlanılan noktayı bir örnekle tekrar anlatın.');
    else not.push('▸ Sonuçları birlikte yorumlayın; farklı seçenekteki birine nedenini sorun.');
    if (e.ipucu) not.push('ℹ ' + e.ipucu);
    if (e.tur === 'test' && e.sec) not.push('ℹ Doğru cevap: ' + String.fromCharCode(65 + e.dogru) + ') ' + e.sec[e.dogru]);
    var tahmin = e.tur === 'test' && /^Sizce/.test(e.soru || '');
    if (tahmin) not[0] = 'Önce tahmininizi işaretleyin; doğru cevabı ve açıklamayı sonuçlardan sonra göreceğiz.';
    return { tur: 'etkinlik', eid: e.id, et: e, etiket: tahmin ? 'TAHMİN' : (ETK_AD[e.tur] || 'ETKİNLİK'), baslik: e.soru, amac: tahmin ? 'Konuyu açmadan önce katılımcıların tahminini almak; açıklamayı sonuçlarla birlikte yapmak.' : (ETK_AMAC[e.tur] || ETK_AMAC.oylama), not: not };
  }
  /* Konu anlatımı: data/icerik*.js; { ref: ['g1s2', 0] } başka dersin içerik slaytını kullanır */
  function konuIcerigi(s) {
    var tum = A.K.icerik || {};
    return (tum[s.id] || []).map(function (c) {
      if (!c.ref) return c;
      var kay = (tum[c.ref[0]] || [])[c.ref[1]];
      return kay ? Object.assign({}, kay, { a: c.a }) : null;
    }).filter(Boolean);
  }
  function kapakNotu(b) {
    var n = [];
    if (b.ilk) {
      n.push('Hoş geldiniz. Ben ' + A.egtAd(b.egitmen) + '. Bu hafta Marifet Projesi kapsamında Yapay Zekâ ve Proje Yönetimi Eğitici Eğitimi Kursu’ndayız.');
      n.push('Kurs 40 ders saati. Önce yapay zekâ araçları ve uygulamaları, ardından proje yönetimi ve eğiticilik becerileri üzerinde çalışacağız; her blokta farklı bir eğitmenle birlikte olacaksınız.');
      n.push('▸ Sıradaki slayttaki QR kodla herkesin katılımcı sayfasını açmasını sağlayın.');
      n.push('▸ Kısa tanışma: ad, branş, okul türü ve yapay zekâyı en çok ne için kullandığı (tek cümle).');
    } else {
      n.push('Merhaba, ben ' + A.egtAd(b.egitmen) + '. Bugün ' + A.blokKisa(b) + ' konusunda birlikteyiz.');
      if (b.onceki) n.push('▸ Bu konunun önceki bloğu ' + A.blokEtiket(b.onceki) + ' tarihinde ' + A.egtAd(b.onceki.egitmen) + ' ile işlendi; ürünlere kısaca bakarak başlayın.');
      if (b.subeOnceki) n.push('▸ Bu şubede sizden önceki ders: ' + A.blokKisa(b.subeOnceki) + ' – ' + A.egtAd(b.subeOnceki.egitmen) + '.');
    }
    if (b.son) n.push(b.modul === 'M12' ? '▸ Bu, şubenin son bloğu: sınav, kurs değerlendirme anketi ve kapanış.' : '▸ Bu, şubenin son bloğu: kapanışta Kurs Belgesi bilgisini verin.');
    else if (b.subeSonraki && b.subeSonraki.modul === 'M12') n.push('▸ Bu şubede sonraki blok ölçme-değerlendirme sınavı: ' + A.blokEtiket(b.subeSonraki) + '.');
    return n;
  }
  function blokDestesi(b) {
    var sl = [], ab = b.sube + ' Şubesi · ' + A.blokKisa(b) + ' · ' + A.egtAd(b.egitmen);
    var bas = A.sDk(b.bas), dersler = b.dersler.map(A.dersAl).filter(Boolean), bs = A.blokBaslar(b), bd = function (i) { return i < bs.length - 1 ? bs[i + 1] : A.sDk(b.bit); };
    sl.push({ tur: 'kapak', baslik: b.konu, no: modNo(b.modulGoster || (b.modul === 'M4O' ? 'M4' : b.modul)), kategori: b.sube + ' ŞUBESİ',
      alt: '2 ders saati · 90 dakika' + (b.toplam > 1 ? ' · ' + b.sira + '. blok / ' + b.toplam : ''), egitmen: A.egtAd(b.egitmen), bilgi: A.blokEtiket(b),
      plan: { bas: bas, bit: bas + 5 }, amac: b.ilk ? 'Kendinizi ve kursu tanıtmak; katılımcıları derse hazırlamak.' : 'Kendinizi tanıtmak; bugünkü konuyu önceki derslerle bağlamak.', not: kapakNotu(b), altBilgi: ab });
    sl.push({ tur: 'qr', etiket: 'KATILIMCI SAYFASI', baslik: 'Dersi telefonunuzdan takip edin', url: canliUrl(b.id, b.sube), plan: { bas: bas, bit: bas + 3 }, altBilgi: ab,
      amac: 'Herkesin katılımcı sayfasını telefonundan açması: sayfa eğitmenin slaytından açılır, sonra kursiyer kendisi ilerler; istemler ve dosyalar oradadır.',
      not: ['Telefonunuzun kamerasıyla tahtadaki QR kodu okutun. Sayfanın üstündeki “Eğitmenle” düğmesini seçerseniz ekranınız benimle birlikte değişir; “Kendim” düğmesini seçerseniz slaytlar arasında kendiniz geçersiniz. İstemleri ve dosyaları oradan alacaksınız.', '▸ Herkes sayfayı açana kadar bekleyin (1–2 dk); açamayana siz yardım edin. Herkesi kendinizle birlikte götürmek için üst çubuktaki “Eğitmen modu” düğmesine basın; katılımcılar yine de kendi ekranlarından değiştirebilir.'] });
    sl.push({ tur: 'gundem', etiket: 'KONU BAŞLIKLARI', baslik: 'Bu blokta neler var?', altBilgi: ab, plan: { bas: bas, bit: A.sDk(b.bit) },
      satirlar: dersler.map(function (s, i) { return [s.baslik, (s.akis || []).map(function (r) { return duz(r[1]); }).join(' · '), A.dkYaz(bs[i]) + '–' + A.dkYaz(bd(i))]; })
        .concat([['Kapanış ve sonraki adım', 'Ürünlerin paylaşımı, sorular', '']]),
      amac: 'Bu bloktaki dersleri ve zaman planını baştan göstermek.',
      not: [(dersler.length === 1 ? 'Bu blokta tek bir oturum var: ' + dersler[0].baslik : 'Bugün ' + ['', 'bir', 'iki', 'üç', 'dört'][dersler.length] + ' dersimiz var: ' + dersler.map(function (s) { return s.baslik; }).join(', ').replace(/, ([^,]*)$/, ' ve $1')) + '.', '▸ Süreler: ' + dersler.map(function (s) { return A.blokDk(s, b) + ' dk'; }).join(' + ') + '; aralarda kısa toparlama yapın.'] });
    dersler.forEach(function (s, i) { var g = A.dersSaatGrubu(b, i); sl = sl.concat(dersDestesi(s, { no: iki(i), olcek: A.blokDk(s, b) / (s.dk || 50), sure: A.blokDk(s, b), basDk: bs[i], altBilgi: ab }).map(function (x) { x.ders = i + 1; x.dersSaat = g; return x; })); });
    var sn = b.subeSonraki;
    sl.push({ tur: 'kapanis', baslik: 'Kapanış', etiket: (b.son ? 'KURS' : 'BLOK') + ' TAMAMLANDI · ' + A.blokKisa(b).toLocaleUpperCase('tr'), altBilgi: ab,
      gorev: kisalt(urun(dersler[dersler.length - 1] || {}) || 'Ürünlerinizi Fikir Panosu’na yükleyin.', 190),
      sonrakiEtiket: sn ? 'SONRAKİ DERS' : 'SONRAKİ ADIM',
      sonraki: sn ? A.blokKisa(sn) + ' · ' + A.egtAd(sn.egitmen) + ' · ' + A.blokEtiket(sn) : 'Kurs Belgesi süreci',
      plan: { bas: A.sDk(b.bit) - 5, bit: A.sDk(b.bit) }, amac: 'Ürünleri toplamak, sonraki adımı duyurmak ve bloğu tamamlandı olarak işaretlemek.',
      not: ['Teşekkür ederim. Bugünkü ürünlerinizi Fikir Panosu’na yüklemeyi unutmayın.', '▸ Ürünlerin Fikir Panosu’na yüklendiğini kontrol edin.', sn ? 'Sonraki ders: ' + A.blokKisa(sn) + ' – ' + A.egtAd(sn.egitmen) + ' (' + A.blokEtiket(sn) + ').' : 'Kursumuz burada tamamlanıyor. Kurs Belgesi süreci kurs yönetimince yürütülecek; emeğiniz için teşekkür ederim.', '▸ Bloğu kılavuzda “Tamamlandı” olarak işaretleyin.'] });
    return sl;
  }
  function tekDersDestesi(s) {
    var md = A.MOD[s.modul] || { id: s.modul, kisa: '' }, ab = md.id + ' · ' + md.kisa, sure = s.dk || (s.sure || 1) * 50;
    var sl = [{ tur: 'kapak', baslik: s.baslik, no: modNo(s.modul), kategori: s.gun ? s.gun + '. GÜN · ' + A.dersNo(s) + '. DERS' : md.id + ' · ÇİZELGEYE ÖZEL DERS',
      alt: md.kisa + ' · ' + sure + ' dakika', egitmen: '', bilgi: '', altBilgi: ab, amac: 'Kendinizi tanıtmak ve dersin konusunu duyurmak.', not: ['Hoş geldiniz. Bugün “' + s.baslik + '” konusunda birlikteyiz.', 'ℹ ' + duz(s.ozet)] },
      { tur: 'qr', etiket: 'KATILIMCI SAYFASI', baslik: 'Dersi telefonunuzdan takip edin', url: canliUrl('d/' + s.id, '', odaEk()), altBilgi: ab, amac: 'Herkesin katılımcı sayfasını telefonundan açması.',
        not: ['Telefonunuzun kamerasıyla tahtadaki QR kodu okutun; slaytlar arasında kendiniz geçebilirsiniz.', '▸ Herkes sayfayı açana kadar bekleyin.'] }];
    sl = sl.concat(dersDestesi(s, { no: '01', olcek: 1, sure: sure, basDk: null, altBilgi: ab }).slice(1));
    var son = null; if (s.gun) { var t = A.TUM_SAATLER; son = t[t.indexOf(s) + 1] || null; }
    sl.push({ tur: 'kapanis', baslik: 'Kapanış', etiket: 'DERS TAMAMLANDI', gorev: kisalt(urun(s) || 'Ürünlerinizi Fikir Panosu’na yükleyin.', 190), sonrakiEtiket: 'SONRAKİ DERS',
      sonraki: son ? son.gun + '. Gün · ' + A.dersNo(son) + '. ders · ' + son.baslik : '—', altBilgi: ab, amac: 'Ürünleri toplamak ve sonraki dersi duyurmak.',
      not: ['Teşekkür ederim. Ürünlerinizi Fikir Panosu’na yüklemeyi unutmayın.', '▸ Ürünlerin Fikir Panosu’na yüklendiğini kontrol edin.'] });
    return sl;
  }

  /* =====================================================================
     TAHTA GÖRÜNÜMÜ (MARİFET slayt şablonu, 1600×900)
     ===================================================================== */
  function logolar(koyu) {
    return '<img class="sl-l-marifet" src="assets/logo/' + (koyu ? 'marifet-koyu' : 'marifet') + '.png" alt="MARİFET">' +
      '<img class="sl-l-meb" src="assets/logo/' + (koyu ? 'meb-dogm-koyu' : 'meb-dogm') + '.png" alt="MEB Din Öğretimi Genel Müdürlüğü">';
  }
  function acik(ic, sl, sinif, i, n) {
    return '<div class="sl sl-acik ' + (sinif || '') + '"><i class="sl-serit-ust"></i>' +
      '<div class="sl-bas">' + (sl.etiket ? '<div class="sl-etiket">' + esc(sl.etiket) + '</div>' : '') + '<h2 data-sigdir="34">' + esc(sl.baslik) + '</h2>' +
      (sl.alt ? '<p class="sl-altbaslik">' + esc(sl.alt) + '</p>' : '') + '</div><div class="sl-govde">' + ic + '</div>' +
      '<div class="sl-alt"><img src="assets/logo/marifet.png" alt="MARİFET"><span>' + esc(sl.altBilgi || '') + '</span><b class="sl-sayfa">' + (i + 1) + ' / ' + n + '</b><img class="sl-alt-meb" src="assets/logo/meb-dogm.png" alt="MEB"></div></div>';
  }
  function satirlarT(liste, ikonlar) {
    return '<div class="sl-satirlar" data-sigdir="16">' + liste.map(function (r, i) {
      return '<div class="sl-satir"><b>' + iki(i) + '</b>' + (ikonlar ? '<i class="ik-kap r' + (i % 4) + '">' + MI.svg(ikonlar[i]) + '</i>' : '') + '<div><strong>' + esc(r[0]) + '</strong>' + (r[1] ? '<small>' + esc(r[1]) + '</small>' : '') + '</div>' + (r[2] ? '<span>' + esc(r[2]) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function asamaYolu(sl, sinif) {
    var t = sl.tumAsama || [];
    return t.length > 1 ? '<div class="' + sinif + '">' + t.map(function (a, k) { return '<span class="' + (k + 1 === sl.no ? 'simdi' : k + 1 < sl.no ? 'bitti' : '') + '"><b>' + (k + 1 < sl.no ? '✓' : k + 1) + '</b><em>' + esc(a) + '</em></span>'; }).join('') + '</div>' : '';
  }
  function panelT(alanlar) {
    return '<aside class="sl-panel sl-kol">' + alanlar.filter(function (a) { return a[1]; }).map(function (a) {
      return '<div class="slp-alan"><div class="sl-etiket">' + esc(a[0]) + '</div><div class="slp-deger ' + (a[2] || '') + '"' + (String(a[1]).length > 18 ? ' data-sigdir="15"' : '') + '>' + esc(a[1]) + '</div></div>';
    }).join('') + '</aside>';
  }
  function tabloHtml(t, sinif, ikonlu) {
    var sat = t.slice(1), ik = ikonlu ? MI.liste(sat.map(function (r) { return '<strong>' + r[0] + '</strong> ' + r.slice(1).join(' '); })) : [];
    return '<table class="' + sinif + (ikonlu ? ' ikonlu' : '') + '"><thead><tr>' + t[0].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      sat.map(function (r, k) { return '<tr>' + r.map(function (c, j) { return '<td' + (ikonlu && !j && String(c).replace(/<[^>]+>/g, '').length < 12 ? ' class="kisa"' : '') + '>' + (ikonlu && !j && c && c !== '…' ? '<i class="ik-td r' + (k % 4) + '">' + MI.svg(ik[k]) + '</i>' : '') + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  }
  /* Telefonda: 2 sütunlu tablo olduğu gibi; daha genişse her satır bir kart (sütun adları etiket olur) */
  function mobilTablo(t) {
    if (t[0].length <= 2) return '<div class="mk-tablo-sar">' + tabloHtml(t, 'mk-tablo') + '</div>';
    return '<div class="mk-kartlar">' + t.slice(1).map(function (r) {
      var bas = r[0] && r[0] !== '…' ? '<div class="mk-kart-bas">' + (t[0][0] ? '<small>' + t[0][0] + '</small>' : '') + r[0] + '</div>' : '';
      if (r.every(function (c) { return c === '…' || c === ''; })) return '';
      return '<div class="mk-kart">' + bas + r.slice(1).map(function (c, j) { return c && c !== '…' ? '<div class="mk-kart-satir"><small>' + t[0][j + 1] + '</small><span>' + c + '</span></div>' : ''; }).join('') + '</div>';
    }).join('') + '</div>';
  }
  /* Konuya uygun ikonlar ve illüstrasyonlar (assets/ikon.js) */
  var MI = window.MarifetIkon || { svg: function () { return ''; }, liste: function (l) { return l.map(function () { return ''; }); }, kahraman: function () { return ''; }, bul: function () { return null; }, eylem: function () { return null; } };
  function ikonluLi(maddeler, kacis, ikonlar) {
    var ik = ikonlar || MI.liste(maddeler);
    return maddeler.map(function (x, k) { return '<li class="ikli"><i class="ik-kap r' + (k % 4) + '">' + MI.svg(ik[k]) + '</i><div>' + (kacis ? esc(x) : x) + '</div></li>'; }).join('');
  }
  function kahramanH(metinler, sec, sinif) { return '<div class="' + (sinif || 'sl-kahraman') + '">' + MI.kahraman(metinler, sec) + '</div>'; }
  function slMetin(sl) { return [sl.baslik, sl.etiket, (sl.m || []).join(' '), sl.k ? sl.k.join(' ') : '', sl.t ? sl.t.map(function (r) { return r.join(' '); }).join(' ') : '']; }
  function canliMi(g) { return /\.html([?#]|$)/.test(g[0]); }
  function gorselH(g, sinif) {
    if (canliMi(g)) {
      // Etkileşimli sayfa: slaytta çerçeve içinde, telefonda bağlantı olarak
      if (sinif === 'mk-gorsel') return '<a class="mk-baglanti" href="' + esc(g[0]) + '" target="_blank" rel="noopener"><strong>' + esc(g[1] || 'Etkileşimli sayfa') + ' ↗</strong><small>Yeni sekmede açılır</small></a>';
      return '<figure class="' + sinif + ' sl-canli"><iframe src="' + esc(g[0]) + '" title="' + esc(g[1] || 'Etkileşimli sayfa') + '" loading="lazy"></iframe></figure>';
    }
    return '<figure class="' + sinif + '"><img src="' + esc(g[0]) + '" alt="' + esc(g[1] || '') + '" loading="lazy">' + (g[1] ? '<figcaption>' + esc(g[1]) + '</figcaption>' : '') + '</figure>';
  }
  function icerikT(sl) {
    var not = sl.n ? '<p class="sl-icerik-not">' + sl.n + '</p>' : '';
    if (sl.g && !sl.m && !sl.t) return '<div class="sl-icerik-dikey' + (canliMi(sl.g) ? '' : ' sl-tam-gorsel') + '">' + gorselH(sl.g, 'sl-gorsel') + not + '</div>'; // yalnız görsel: tam genişlik
    if (sl.g) {
      var sol = sl.t ? '<div class="sl-tablo-kap" data-sigdir="12">' + tabloHtml(sl.t, 'sl-tablo') + '</div>'
        : '<ul class="sl-madde sl-icerik-madde" data-sigdir="14">' + ikonluLi(sl.m || []) + '</ul>';
      if (sl.k) sol += '<div class="sl-serit-kutu"><div class="sl-etiket">' + esc(sl.k[0]) + '</div><p data-sigdir="14">' + sl.k[1] + '</p></div>';
      return '<div class="sl-icerik-dikey"><div class="sl-gorselli"><div class="sl-kol sl-gor-metin">' + sol + '</div>' + gorselH(sl.g, 'sl-gorsel') + '</div>' + not + '</div>';
    }
    if (sl.t) {
      return '<div class="sl-icerik-dikey"><div class="sl-kol sl-tablo-kap" data-sigdir="13">' + tabloHtml(sl.t, 'sl-tablo', true) + '</div>' +
        (sl.k ? '<div class="sl-serit-kutu ikli"><i class="ik-kap buyuk">' + MI.svg(MI.bul(sl.k[0] + ' ' + sl.k[1], 'lightbulb')) + '</i><div><div class="sl-etiket">' + esc(sl.k[0]) + '</div><p data-sigdir="15">' + sl.k[1] + '</p></div></div>' : '') + not + '</div>';
    }
    var madde = '<ul class="sl-madde sl-icerik-madde" data-sigdir="16">' + ikonluLi(sl.m || []) + '</ul>';
    var gor = kahramanH(slMetin(sl), { ana: MI.bul(sl.baslik + ' ' + (sl.etiket || '')) });
    if (sl.k) return '<div class="sl-icerik-dikey"><div class="sl-iki sl-iki-gor"><div class="sl-kol">' + madde + '</div><div class="sl-yigin">' + gor + '<aside class="sl-ipucu sl-kol"><div class="sl-etiket">' + esc(sl.k[0]) + '</div><p data-sigdir="15">' + sl.k[1] + '</p></aside></div></div>' + not + '</div>';
    return '<div class="sl-icerik-dikey"><div class="sl-iki sl-iki-gor"><div class="sl-kol">' + madde + '</div><div class="sl-yigin">' + gor + '</div></div>' + not + '</div>';
  }
  function tahta(sl, i, n) {
    switch (sl.tur) {
      case 'kapak':
        return '<div class="sl sl-kapak"><i class="sl-serit-ust"></i><div class="slk-sol"><div class="slk-no"><b>' + esc(sl.no) + '</b><span>' + esc(sl.kategori) + '</span></div>' +
          '<h1 data-sigdir="44">' + esc(sl.baslik) + '</h1><p class="slk-alt">' + esc(sl.alt) + '</p><i class="slk-cizgi"></i>' +
          (sl.egitmen ? '<div class="slk-etiket">EĞİTMEN</div><div class="slk-ad">' + esc(sl.egitmen) + '</div>' : '') + (sl.bilgi ? '<div class="slk-bilgi">' + esc(sl.bilgi) + '</div>' : '') +
          '</div><div class="slk-sag">' + kahramanH([sl.baslik, sl.alt, sl.kategori], null, 'slk-kahraman') + '<div class="slk-logolar">' + logolar(false) + '</div></div></div>';
      case 'bolum':
        return '<div class="sl sl-koyu sl-bolum"><i class="slb-kare"></i><i class="slb-daire"></i><div class="slb-ic"><b class="slb-no">' + esc(sl.no) + '</b><h1 data-sigdir="48">' + esc(sl.baslik) + '</h1><p>' + esc(sl.alt) + '</p></div>' + kahramanH([sl.baslik, sl.alt, sl.ozet], { koyu: true }, 'slb-kahraman') +
          '<div class="sl-koyu-alt">' + logolar(true) + '</div><i class="sl-serit-alt"></i></div>';
      case 'kapanis':
        return '<div class="sl sl-koyu sl-kapanis"><i class="slb-kare"></i><i class="slb-daire"></i><div class="slc-ic"><div class="sl-etiket">' + esc(sl.etiket) + '</div><h1>Teşekkürler!</h1><div class="slc-kutular">' +
          '<div class="slc-kutu"><div class="sl-etiket">GÖREV</div><p data-sigdir="18">' + esc(sl.gorev) + '</p></div>' +
          '<div class="slc-kutu"><div class="sl-etiket">' + esc(sl.sonrakiEtiket) + '</div><p data-sigdir="18">' + esc(sl.sonraki) + '</p></div></div>' + gecDugmesi(sl, 'slc-gec') + '</div><div class="sl-koyu-alt">' + logolar(true) + '</div></div>';
      case 'qr':
        return acik('<div class="sl-iki"><div class="sl-qr-metin sl-kol"><ul class="sl-madde"><li>Telefonunuzun kamerasıyla QR kodu okutun.</li><li>Üstteki <strong>Eğitmenle</strong> düğmesiyle ekranınız tahtayla birlikte değişir; <strong>Kendim</strong> düğmesiyle kendiniz geçersiniz.</li><li>İstemleri <strong>Kopyala</strong> ile alın, dosyaları <strong>İndir</strong> ile indirin.</li></ul><p class="sl-url">' + esc(sl.url) + '</p></div>' +
          '<div class="sl-qr">' + A.qrSvg(sl.url) + '</div></div>', sl, '', i, n);
      case 'gundem': return acik(satirlarT(sl.satirlar, MI.liste(sl.satirlar.map(function (r) { return '<strong>' + r[0] + '</strong> ' + r[1]; }), ['flag'])), sl, '', i, n);
      case 'kazanim':
        return acik('<div class="sl-iki sl-iki-gor"><div class="sl-kol"><ul class="sl-madde" data-sigdir="18">' + ikonluLi(sl.liste, true) + '</ul></div><div class="sl-yigin">' + kahramanH([sl.alt, sl.liste.join(' ')], { ana: 'target' }) +
          (sl.urun ? '<aside class="sl-ipucu sl-kol"><div class="sl-etiket">ÜRÜNÜMÜZ</div><p data-sigdir="15">' + esc(sl.urun) + '</p></aside>' : '') + '</div></div>', sl, '', i, n);
      case 'akis':
        return acik('<div class="sl-adimlar">' + sl.asamalar.map(function (x, k) {
          return (k ? '<i class="sl-ok">➜</i>' : '') + '<div class="sl-adim sl-kol"><div class="sl-adim-ust"><b class="' + (k % 2 ? 'teal' : '') + '">' + (k + 1) + '</b><i class="ik-kap buyuk r' + (k % 4) + '">' + MI.svg(MI.bul(x.ad, ['hand-heart', 'search', 'pen-line', 'share-2'][k % 4])) + '</i></div><strong data-sigdir="15">' + esc(x.ad) + '</strong><small>' + x.a + '–' + x.b + '. dk' + (x.saat ? '<br>' + x.saat : '') + '</small></div>';
        }).join('') + '</div>', sl, 'sl-akis', i, n);
      case 'asama':
        return acik('<div class="sl-iki"><div class="sl-asama sl-kol"><div class="sl-asama-gor">' + MI.kahraman([sl.baslik, sl.metin, (sl.icinde || []).join(' '), sl.arac]) + '<b class="sl-asama-no">' + sl.no + '</b></div><div class="sl-asama-ic">' +
          ((sl.icinde || []).length ? '<div class="sl-asama-icinde"><div class="sl-etiket">BU BÖLÜMDE</div><ul>' + sl.icinde.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '') +
          (sl.uyg ? '<div class="sl-asama-sonra">▶ Araçlar, uygulama adımları ve hazır istemler katılımcı sayfanızda da var</div>' : '') + '</div></div>' +
          panelT([['SÜRE', sl.sure, 'buyuk'], ['SAAT', sl.saat], ['ARAÇ', sl.arac]]) + '</div>' + asamaYolu(sl, 'sl-asama-yol'), sl, 'sl-asama-sl', i, n);
      case 'araclar':
        return acik('<div class="sl-iki"><div class="sl-kol sl-arac-liste" data-sigdir="13">' +
          sl.araclar.map(function (a) { return '<div class="sl-arac ikli"><i class="ik-kap">' + MI.svg(MI.bul(a.ad + ' ' + (a.aciklama || ''), 'wrench')) + '</i><div><strong>' + esc(a.ad) + '</strong><span>' + esc(a.url.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</span></div></div>'; }).join('') +
          sl.dosyalar.map(function (d) { return '<div class="sl-arac sl-dosya ikli"><i class="ik-kap r1">' + MI.svg(d.ac ? 'external-link' : 'file-down') + '</i><div><strong>' + esc(d.ad) + '</strong><span>' + esc(d.ac ? 'Katılımcı sayfanızdan açın' : 'Katılımcı sayfanızdan indirin') + '</span></div></div>'; }).join('') +
          '</div><aside class="sl-qr sl-qr-kucuk sl-kol"><div class="sl-etiket">BAĞLANTILAR VE DOSYALAR</div>' + A.qrSvg(S.qrUrl) + '<p>Hepsi katılımcı sayfanızda: tek dokunuşla açın, indirin.</p></aside></div>', sl, 'sl-araclar', i, n);
      case 'uygulama':
        return acik('<div class="sl-iki"><div class="sl-kol"><ol class="sl-uyg" data-sigdir="15">' + sl.adimlar.map(function (a, j) { return '<li><b>' + (sl.bas + j + 1) + '</b><span>' + a + '</span><i class="ik-kap r' + (j % 4) + '">' + MI.svg(MI.eylem(a, 'circle-check')) + '</i></li>'; }).join('') + '</ol></div>' +
          panelT([['ARAÇ', sl.arac], ['SÜRE', sl.sure, 'buyuk'], ['ÇIKTI', sl.cikti]]) + '</div>', sl, '', i, n);
      case 'materyal': return acik('<div class="sl-materyal" data-sigdir="13">' + sl.html + '</div>', sl, '', i, n);
      case 'istem':
        var kisa = sl.metin.length <= 700;
        return acik((kisa ? '<div class="sl-istem-sar">' : '') + '<div class="sl-istem sl-kol"><div class="sli-bas"><i></i><i></i><i></i><span>' + esc(sl.arac) + '</span></div><pre data-sigdir="13"' + (kisa ? '' : ' class="iki-sutun"') + '>' + istemRenkli(sl.metin) + '</pre></div>' +
          (kisa ? '<div class="sl-istem-yan">' + kahramanH([sl.baslik, sl.metin, sl.arac], { ana: 'message-square-text' }) + '<ol class="sl-istem-akis"><li><i class="ik-kap">' + MI.svg('copy') + '</i>Kopyala</li><li><i class="ik-kap r1">' + MI.svg('clipboard-paste') + '</i>Yapıştır</li><li><i class="ik-kap r2">' + MI.svg('pencil') + '</i>Uyarla</li></ol></div></div>' : '') +
          '<p class="sl-istem-not">Köşeli parantezleri kendi bilgilerinizle değiştirin · İstemi katılımcı sayfanızdan kopyalayın</p>', sl, 'sl-istem-sl', i, n);
      case 'adim':
        var sag = sl.kodlar.length ? '<div class="sl-istem sla-kod sl-kol"><div class="sli-bas"><i></i><i></i><i></i>' + kodYerBas(sl.ky, sl.yer) + '</div><div class="sla-kodlar" data-sigdir="12">' + adimKodH(sl.kodlar) + '</div></div>'
          : sl.dosya ? '<div class="sl-istem sl-kod sl-kol"><div class="sli-bas"><i></i><i></i><i></i>' + (sl.ky ? kodYerBas(sl.ky, '') : '') + '<span>' + esc(sl.dosya.split('/').pop()) + '</span></div><pre data-sigdir="10" class="iki-sutun" data-dosya="' + esc(sl.dosya) + '">' + esc(sl.metin) + '</pre></div>'
          : sl.g ? gorselH(sl.g, 'sl-gorsel') : kahramanH([sl.baslik, sl.yer, sl.sonuc], { ana: 'list-checks' });
        return acik('<div class="sla-iki' + (sl.kodlar.length || sl.dosya ? ' kodlu' : '') + '"><div class="sl-kol sla-sol"><div class="sla-ic" data-sigdir="13">' +
          '<div class="sla-yer"><i class="ik-kap r1">' + MI.svg(MI.bul(sl.yer, 'monitor')) + '</i><span>' + esc(sl.yer) + '</span></div>' +
          (sl.yap.length ? '<ol class="sla-yap">' + adimYapH(sl) + '</ol>' : '') +
          '<div class="sla-sonuc"><b>✓ Doğru sonuç</b><p>' + sl.sonuc + '</p></div>' + (sl.hata ? '<div class="sla-hata"><b>Olmazsa</b><p>' + sl.hata + '</p></div>' : '') +
          '</div></div>' + sag + '</div>', sl, 'sl-adim-sl', i, n);
      case 'kod':
        return acik('<div class="sl-istem sl-kod sl-kol"><div class="sli-bas"><i></i><i></i><i></i><span>' + esc(sl.dosya ? sl.dosya.split('/').pop() : sl.arac) + '</span></div><pre data-sigdir="10" class="' + (!sl.dosya && sl.metin.split('\n').length <= 14 ? 'kisa' : 'iki-sutun') + '"' + (sl.dosya ? ' data-dosya="' + esc(sl.dosya) + '"' : '') + '>' + esc(sl.metin) + '</pre></div>' +
          '<p class="sl-istem-not">Kodun tamamını katılımcı sayfanızdan <strong>Kopyala</strong> veya <strong>İndir</strong> ile alın · tahtadan yazmayın</p>', sl, 'sl-istem-sl', i, n);
      case 'sorular': return acik('<div class="sl-iki sl-iki-gor"><div class="sl-kol">' + satirlarT(sl.sorular.map(function (q) { return [q]; })) + '</div><div class="sl-yigin">' + kahramanH([sl.sorular.join(' '), sl.altBilgi], { ana: 'circle-help' }) + '</div></div>', sl, 'sl-sorular', i, n);
      case 'icerik': return acik(icerikT(sl), sl, 'sl-icerik', i, n);
      case 'etkinlik': return etkTahta(sl, i, n);
    }
    return acik('', sl, '', i, n);
  }

  /* =====================================================================
     TELEFON / KATILIMCI GÖRÜNÜMÜ (aynı slaytın duyarlı, etkileşimli hâli)
     ===================================================================== */
  function mBas(sl) { return '<header class="mk-bas">' + (sl.etiket ? '<div class="mk-etiket">' + esc(sl.etiket) + '</div>' : '') + '<h2>' + esc(sl.baslik) + '</h2>' + (sl.alt ? '<p>' + esc(sl.alt) + '</p>' : '') + '</header>'; }
  function mobil(sl, i, n) {
    var h = '';
    switch (sl.tur) {
      case 'kapak':
        return '<article class="mk mk-koyu mk-kapak"><div class="mk-no"><b>' + esc(sl.no) + '</b><span>' + esc(sl.kategori) + '</span></div><h1>' + esc(sl.baslik) + '</h1><p>' + esc(sl.alt) + '</p>' +
          (sl.egitmen ? '<div class="mk-etiket">EĞİTMEN</div><strong class="mk-ad">' + esc(sl.egitmen) + '</strong>' : '') + (sl.bilgi ? '<p class="mk-soluk">' + esc(sl.bilgi) + '</p>' : '') +
          '<div class="mk-logolar"><img src="assets/logo/marifet-koyu.png" alt="MARİFET"><img src="assets/logo/meb-dogm-koyu.png" alt="MEB"></div></article>';
      case 'bolum':
        return '<article class="mk mk-koyu mk-bolum">' + kahramanH([sl.baslik, sl.alt, sl.ozet], { koyu: true }, 'mk-kahraman') + '<b class="mk-buyuk-no">' + esc(sl.no) + '</b><h1>' + esc(sl.baslik) + '</h1><p>' + esc(sl.alt) + '</p></article>';
      case 'kapanis':
        return '<article class="mk mk-koyu mk-kapanis"><div class="mk-etiket">' + esc(sl.etiket) + '</div><h1>Teşekkürler!</h1>' +
          '<div class="mk-kutu"><div class="mk-etiket">GÖREV</div><p>' + esc(sl.gorev) + '</p></div><div class="mk-kutu"><div class="mk-etiket">' + esc(sl.sonrakiEtiket) + '</div><p>' + esc(sl.sonraki) + '</p></div>' + gecDugmesi(sl, 'mk-btn birincil mk-gec') + '</article>';
      case 'qr':
        h = A.KAT ? '<div class="mk-bilgi">✓ Üstteki <strong>👩‍🏫 Eğitmenle</strong> düğmesini seçerseniz ekranınız eğitmenle birlikte değişir; <strong>🧭 Kendim</strong> düğmesini seçerseniz aşağıdaki oklarla kendiniz geçersiniz. Her slaytta istemleri <strong>Kopyala</strong>, dosyaları <strong>İndir</strong> ile alabilirsiniz.</div>'
          : '<div class="mk-qr">' + A.qrSvg(sl.url) + '</div><p class="mk-url">' + esc(sl.url) + '</p><div class="mk-eylem"><button class="mk-btn" data-mk="kopya-url">Bağlantıyı kopyala</button></div>';
        break;
      case 'gundem':
        h = '<ol class="mk-satirlar">' + sl.satirlar.map(function (r, k) { return '<li><b>' + iki(k) + '</b><div><strong>' + esc(r[0]) + '</strong>' + (r[1] ? '<small>' + esc(r[1]) + '</small>' : '') + (r[2] ? '<small class="mk-saat">' + esc(r[2]) + '</small>' : '') + '</div></li>'; }).join('') + '</ol>';
        break;
      case 'kazanim':
        h = '<ul class="mk-madde">' + ikonluLi(sl.liste, true) + '</ul>' + (sl.urun ? '<div class="mk-panel"><div class="mk-etiket">ÜRÜNÜMÜZ</div><p>' + esc(sl.urun) + '</p></div>' : '');
        break;
      case 'akis':
        h = '<ol class="mk-akis">' + sl.asamalar.map(function (x, k) { return '<li><b class="' + (k % 2 ? 'teal' : '') + '">' + (k + 1) + '</b><div><strong>' + esc(x.ad) + '</strong><small>' + x.a + '–' + x.b + '. dk' + (x.saat ? ' · ' + x.saat : '') + '</small></div></li>'; }).join('') + '</ol>';
        break;
      case 'asama':
        h = '<div class="mk-asama"><b>' + sl.no + '</b><p><strong>' + esc(sl.baslik) + '</strong></p></div><div class="mk-cipler"><span>⏱ ' + esc(sl.sure) + '</span>' + (sl.saat ? '<span>🕘 ' + esc(sl.saat) + '</span>' : '') + (sl.arac ? '<span>🧰 ' + esc(sl.arac) + '</span>' : '') + '</div>' +
          ((sl.icinde || []).length ? '<div class="mk-panel"><div class="mk-etiket">BU BÖLÜMDE</div><ul class="mk-madde">' + sl.icinde.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' : '') + asamaYolu(sl, 'mk-asama-yol');
        break;
      case 'araclar':
        h = (sl.araclar.length ? '<div class="mk-alt-baslik">Araçlar</div><div class="mk-baglantilar">' + sl.araclar.map(function (a) { return '<a class="mk-baglanti" href="' + esc(a.url) + '" target="_blank" rel="noopener"><strong>' + esc(a.ad) + ' ↗</strong><small>' + esc(a.aciklama) + '</small></a>'; }).join('') + '</div>' : '') +
          (sl.dosyalar.length ? '<div class="mk-alt-baslik">Dosyalar</div><div class="mk-baglantilar">' + sl.dosyalar.map(function (d) { return '<a class="mk-baglanti mk-dosya" href="' + esc(d.yol) + '"' + (d.ac ? ' target="_blank" rel="noopener"' : ' download') + '><strong>' + (d.ac ? '↗ Aç: ' : '⬇ İndir: ') + esc(d.ad) + '</strong>' + (d.aciklama ? '<small>' + esc(d.aciklama) + '</small>' : '') + '</a>'; }).join('') + '</div>' : '');
        break;
      case 'uygulama':
        h = '<ol class="mk-uyg">' + sl.adimlar.map(function (a, j) { return '<li><b>' + (sl.bas + j + 1) + '</b><span>' + a + '</span></li>'; }).join('') + '</ol><div class="mk-cipler">' + (sl.arac ? '<span>🧰 ' + esc(sl.arac) + '</span>' : '') + '<span>⏱ ' + esc(sl.sure) + '</span></div>' +
          (sl.cikti ? '<div class="mk-panel"><div class="mk-etiket">ÇIKTI</div><p>' + esc(sl.cikti) + '</p></div>' : '');
        break;
      case 'materyal': h = '<div class="mk-materyal">' + sl.html + '</div>'; break;
      case 'istem':
        h = '<div class="mk-istem"><div class="mk-istem-bas"><i></i><i></i><i></i><span>' + esc(sl.arac) + '</span></div><pre>' + istemRenkli(sl.metin) + '</pre></div>' +
          '<div class="mk-eylem"><button class="mk-btn birincil" data-mk="kopya">📋 İstemi kopyala</button></div><p class="mk-soluk">Köşeli parantezleri kendi bilgilerinizle değiştirin.</p>';
        break;
      case 'adim':
        h = '<div class="os-filtre"><div class="mk-adim-yer">📍 ' + esc(sl.yer) + '</div>' + (adimOsVar(sl) ? osSecH() : '') +
          (sl.yap.length ? '<ol class="mk-adim-yap">' + adimYapH(sl) + '</ol>' : '') +
          (sl.kodlar.length ? '<div class="mk-adim-kod">' + kodYerH(sl.ky) + adimKodH(sl.kodlar, true, 'mk-btn kucuk') + '</div>' : '') +
          (sl.dosya ? kodYerH(sl.ky) + '<div class="mk-istem mk-kod"><div class="mk-istem-bas"><i></i><i></i><i></i><span>' + esc(sl.dosya.split('/').pop()) + '</span></div><pre data-dosya="' + esc(sl.dosya) + '">' + esc(sl.metin) + '</pre></div>' +
            '<div class="mk-eylem"><button class="mk-btn birincil" data-mk="kopya">📋 Tamamını kopyala</button><a class="mk-btn" href="' + esc(sl.dosya) + '" download>⬇ Dosyayı indir</a></div>' : '') +
          '<div class="mk-panel mk-sonuc"><div class="mk-etiket">✓ DOĞRU SONUÇ</div><p>' + sl.sonuc + '</p></div>' +
          (sl.hata ? '<div class="mk-panel mk-hata"><div class="mk-etiket">OLMAZSA</div><p>' + sl.hata + '</p></div>' : '') + '</div>';
        break;
      case 'kod':
        h = '<div class="mk-istem mk-kod"><div class="mk-istem-bas"><i></i><i></i><i></i><span>' + esc(sl.dosya ? sl.dosya.split('/').pop() : sl.arac) + '</span></div><pre' + (sl.dosya ? ' data-dosya="' + esc(sl.dosya) + '"' : '') + '>' + esc(sl.metin) + '</pre></div>' +
          '<div class="mk-eylem"><button class="mk-btn birincil" data-mk="kopya">📋 Tamamını kopyala</button>' + (sl.dosya ? '<a class="mk-btn" href="' + esc(sl.dosya) + '" download>⬇ Dosyayı indir</a>' : '') + '</div>';
        break;
      case 'sorular':
        h = '<ol class="mk-satirlar">' + sl.sorular.map(function (q, k) { return '<li><b>' + iki(k) + '</b><div><strong>' + esc(q) + '</strong></div></li>'; }).join('') + '</ol>';
        break;
      case 'etkinlik': h = etkMobil(sl); break;
      case 'icerik':
        h = (sl.g ? gorselH(sl.g, 'mk-gorsel') : '') + (sl.m ? '<ul class="mk-madde">' + ikonluLi(sl.m) + '</ul>' : '') +
          (sl.t ? mobilTablo(sl.t) : '') +
          (sl.k ? '<div class="mk-panel"><div class="mk-etiket">' + esc(sl.k[0]) + '</div><p>' + sl.k[1] + '</p></div>' : '') +
          (sl.n ? '<p class="mk-soluk">' + sl.n + '</p>' : '');
        break;
    }
    return '<article class="mk">' + mBas(sl) + '<div class="mk-govde">' + h + '</div><footer class="mk-alt"><span>' + esc(sl.altBilgi || '') + '</span><b>' + (i + 1) + ' / ' + n + '</b></footer></article>';
  }

  /* =====================================================================
     ORTAK: ölçekleme, sığdırma, dosya yükleme
     ===================================================================== */
  function tuval(html) { return '<div class="sn-sahne"><div class="sn-tuval">' + html + '</div></div>'; }
  function olcekle() {
    if (!KOK) return;
    $$('.sn-sahne', KOK).forEach(function (sh) {
      var t = $('.sn-tuval', sh); if (!t || !sh.clientWidth) return;
      var k = Math.min(sh.clientWidth / W, sh.clientHeight / H);
      t.style.transform = 'translate(' + Math.max(0, (sh.clientWidth - W * k) / 2) + 'px,' + Math.max(0, (sh.clientHeight - H * k) / 2) + 'px) scale(' + k + ')';
    });
  }
  function sigdir(kap) {
    $$('[data-sigdir]', kap).forEach(function (el) {
      var min = +el.getAttribute('data-sigdir') || 14, fs = parseFloat(getComputedStyle(el).fontSize), n = 0;
      var kutu = el.closest('.sl-kol') || el.closest('.sl-govde') || el.closest('.slk-sol') || el.closest('.slc-kutu') || el.closest('.slb-ic') || el;
      function tasiyor() { return el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2 || kutu.scrollHeight > kutu.clientHeight + 2 || kutu.scrollWidth > kutu.clientWidth + 2 || $$('pre.cok', el).some(function (p) { return p.scrollWidth > p.clientWidth + 2; }); }
      while (tasiyor() && fs > min && n++ < 80) { fs -= 1; el.style.fontSize = fs + 'px'; }
    });
  }
  function dosyalariDoldur(kap) {
    $$('pre[data-dosya]', kap).forEach(function (pre) {
      dosyaAl(pre.getAttribute('data-dosya'), function (t) { if (t != null && pre.isConnected) { pre.textContent = t; var sh = pre.closest('.sn-sahne'); if (sh) sigdir(sh); } });
    });
  }

  /* =====================================================================
     ETKİNLİKLER: yanıtlar, sonuçlar, kontrol
     S.etk[eid] = { y: {kid: [değer, grup, z]}, p: [[pid, grup, metin, bağlantı, z]], gizli: {pid: 1}, acik: bool, surum: z }
     ===================================================================== */
  function etkKimlik() {
    try { var k = localStorage.getItem('marifet-kid'); if (!k) { k = Math.random().toString(36).slice(2, 10); localStorage.setItem('marifet-kid', k); } return k; } catch (e) { return 'g' + Math.random().toString(36).slice(2, 8); }
  }
  function etkDepoAl() { try { return JSON.parse(localStorage.getItem('marifet-etk:' + S.oda) || '{}') || {}; } catch (e) { return {}; } }
  var etkKayitZ = null;
  function etkKaydet() { clearTimeout(etkKayitZ); etkKayitZ = setTimeout(function () { try { localStorage.setItem('marifet-etk:' + S.oda, JSON.stringify(S.etk)); } catch (e) {} }, 400); }
  function etkAl(eid) { return S.etk[eid] || (S.etk[eid] = { y: {}, p: [], gizli: {}, acik: false, surum: 0 }); }
  function etkSlaytBul(eid) { for (var i = 0; i < S.deste.length; i++) if (S.deste[i].eid === eid) return S.deste[i]; return null; }
  function kelimeler(v) { return String(v || '').split(/[,;\n]+/).map(function (w) { return w.trim().toLocaleLowerCase('tr').slice(0, 30); }).filter(Boolean).slice(0, 3); }
  function etkOzet(eid) {
    var d = etkAl(eid), sl = etkSlaytBul(eid), e = sl ? sl.et : {}, r = { n: 0, say: [], kel: [], pano: [] };
    var y = Object.keys(d.y).map(function (k) { return d.y[k]; });
    r.n = e.tur === 'pano' ? d.p.filter(function (x) { return !d.gizli[x[0]]; }).length : y.length;
    if (e.sec) { r.say = e.sec.map(function () { return 0; }); y.forEach(function (x) { if (typeof x[0] === 'number' && r.say[x[0]] != null) r.say[x[0]]++; }); }
    if (e.tur === 'kelime') { var m = {}; y.forEach(function (x) { kelimeler(x[0]).forEach(function (w) { m[w] = (m[w] || 0) + 1; }); }); r.kel = Object.keys(m).map(function (w) { return [w, m[w]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 40); }
    if (e.tur === 'pano') r.pano = d.p.filter(function (x) { return !d.gizli[x[0]]; }).sort(function (a, b) { return b[4] - a[4]; });
    return r;
  }
  function etkUygula(m) {
    var d = etkAl(m.e), sl = etkSlaytBul(m.e); if (!sl) return false;
    if (sl.et.tur === 'pano') {
      var pid = m.kid + '-' + m.z;
      if (d.p.some(function (x) { return x[0] === pid; })) return false;
      d.p.push([pid, String(m.g || '').slice(0, 20), String(m.v || '').slice(0, 280), /^https?:\/\//.test(m.u || '') ? String(m.u).slice(0, 300) : '', m.z || Date.now()]);
      if (d.p.length > 200) d.p.shift();
      return true;
    }
    var eski = d.y[m.kid];
    if (eski && eski[2] >= m.z) return false;
    var v = sl.et.tur === 'kelime' ? kelimeler(m.v).join(', ') : (+m.v);
    if (sl.et.tur !== 'kelime' && !(v >= 0 && v < (sl.et.sec || []).length)) return false;
    d.y[m.kid] = [v, String(m.g || '').slice(0, 20), m.z || Date.now()];
    return true;
  }
  function etkSnapshot(eid) {
    var d = etkAl(eid), s = { y: d.y, p: d.p.slice(-25).map(function (x) { return [x[0], x[1], x[2].slice(0, 200), x[3].slice(0, 120), x[4]]; }), gizli: d.gizli, acik: d.acik, surum: d.surum };
    while (JSON.stringify(s).length > 3300 && s.p.length) s.p.shift();
    return s;
  }
  var sonucZ = {};
  function sonucYayinla(eid, hemen) {
    if (!S.bag || !yetkili() || S.mod === 'canli') return;
    if (S.mod === 'yonet' && Date.now() - S.tahtaGor < 180000 && !hemen) return; // tahta varsa sonucu tahta yayınlar
    clearTimeout(sonucZ[eid]);
    sonucZ[eid] = setTimeout(function () { S.bag.gonder({ tip: 'sonuc', e: eid, d: etkSnapshot(eid) }, true, 's'); }, hemen ? 50 : 1200);
  }
  function sonucBirlestir(eid, s) {
    var d = etkAl(eid);
    if ((s.surum || 0) > (d.surum || 0)) { S.etk[eid] = { y: s.y || {}, p: s.p || [], gizli: s.gizli || {}, acik: !!s.acik, surum: s.surum }; return true; }
    if ((s.surum || 0) < (d.surum || 0)) return false;
    var deg = false;
    Object.keys(s.y || {}).forEach(function (k) { if (!d.y[k] || d.y[k][2] < s.y[k][2]) { d.y[k] = s.y[k]; deg = true; } });
    (s.p || []).forEach(function (x) { if (!d.p.some(function (q) { return q[0] === x[0]; })) { d.p.push(x); deg = true; } });
    Object.keys(s.gizli || {}).forEach(function (k) { if (!d.gizli[k]) { d.gizli[k] = 1; deg = true; } });
    if (!!s.acik !== d.acik) { d.acik = !!s.acik; deg = true; }
    return deg;
  }
  function kontrolImza(e, islem, hedef, z) { return A.sha256(A.kontrol() + '|etk|' + S.oda + '|' + e + '|' + islem + '|' + hedef + '|' + z); }
  function etkKontrol(eid, islem, hedef) {
    if (!S.bag || !yetkili()) return;
    var z = Date.now(), m = { tip: 'ekontrol', e: eid, islem: islem, hedef: hedef || '', z: z, imza: kontrolImza(eid, islem, hedef || '', z) };
    kontrolUygula(m); S.bag.gonder(m, false, 's');
  }
  function kontrolUygula(m) {
    var d = etkAl(m.e);
    if (m.islem === 'sifirla') S.etk[m.e] = { y: {}, p: [], gizli: {}, acik: false, surum: m.z };
    else if (m.islem === 'gizle') d.gizli[m.hedef] = 1;
    else if (m.islem === 'goster') d.acik = m.hedef === '1';
    etkKaydet(); etkYenile(m.e); sonucYayinla(m.e, true);
  }
  var yenileZ = null;
  function etkYenile(eid) {
    var s = S.deste && S.deste[S.i];
    if (!s || s.eid !== eid || !KOK) return;
    clearTimeout(yenileZ);
    yenileZ = setTimeout(function () {
      if (S.mod === 'canli' && S.kilitli) return;
      if (S.mod === 'canli') { var k = $('.mk-etk-sonuc', KOK); if (k) k.innerHTML = etkSonucMobil(s); var sy = $('.mk-etk-sayi', KOK); if (sy) sy.textContent = etkOzet(eid).n; var fm = $('.mk-etk-form', KOK); if (fm && fm.getAttribute('data-durum') !== etkFormDurum(s)) $('#snMobil').innerHTML = mobil(s, S.i, S.deste.length); var ana = $('[data-sahne="ana"]', KOK); if (ana && !ana.hidden) { ana.innerHTML = tuval(tahta(s, S.i, S.deste.length)); olcekle(); } }
      else { ciz(); }
    }, 200);
  }
  function etkGonder(eid, deger, grup, baglanti) {
    var z = Date.now(), m = { tip: 'yanit', e: eid, v: deger, g: grup || '', u: baglanti || '', kid: S.kid, z: z };
    if (etkUygula(m)) { etkKaydet(); etkYenile(eid); }
    if (S.bag) S.bag.gonder(m, false, 'y');
  }
  function etkFormDurum(s) { var d = etkAl(s.eid); return (d.y[S.kid] ? 'y' : 'n') + (d.acik ? 'a' : '') + d.surum; }

  /* ---------- Etkinlik çizimi ---------- */
  function etkSonucT(sl) {
    var o = etkOzet(sl.eid), e = sl.et, d = etkAl(sl.eid);
    if (e.tur === 'kelime') {
      if (!o.kel.length) return '<div class="sl-etk-bos">Kelimeler burada belirecek…</div>';
      var mx = o.kel[0][1];
      return '<div class="sl-bulut">' + o.kel.map(function (w, j) { return '<span style="font-size:' + Math.round(28 + 72 * (w[1] / mx)) + 'px;color:' + ['#0E2551', '#0E8FA2', '#1E3F73', '#0B7285', '#2B4A7E'][j % 5] + '">' + esc(w[0]) + '</span>'; }).join('') + '</div>';
    }
    if (e.tur === 'pano') {
      if (!o.pano.length) return '<div class="sl-etk-bos">Fikirler burada belirecek…</div>';
      return '<div class="sl-pano" data-sigdir="12">' + o.pano.slice(0, 12).map(function (x) { return '<div class="sl-pano-kart">' + (x[1] ? '<b>' + esc(x[1]) + '</b>' : '') + '<p>' + esc(x[2]) + '</p>' + (x[3] ? '<small>🔗 ' + esc(x[3].replace(/^https?:\/\//, '').slice(0, 40)) + '</small>' : '') + '</div>'; }).join('') + '</div>';
    }
    var top = o.say.reduce(function (a, b) { return a + b; }, 0) || 1, ort = '';
    if (e.tur === 'olcek' && o.n) { var t2 = 0; o.say.forEach(function (c, j) { t2 += c * (j + 1); }); ort = '<div class="sl-ortalama">Ortalama <b>' + (t2 / o.n).toFixed(1).replace('.', ',') + '</b> / 5</div>'; }
    return '<div class="sl-cubuklar' + (e.tur === 'olcek' ? ' olcek' : '') + '">' + e.sec.map(function (s2, j) {
      var y = Math.round(o.say[j] / top * 100), dogru = e.tur === 'test' && d.acik && j === e.dogru, yanlis = e.tur === 'test' && d.acik && j !== e.dogru;
      return '<div class="sl-cubuk' + (dogru ? ' dogru' : '') + (yanlis ? ' soluk' : '') + '"><div class="slc-etiket"><b>' + String.fromCharCode(65 + j) + '</b>' + esc(s2) + (dogru ? ' ✓' : '') + '</div><div class="slc-cubuk"><i style="width:' + y + '%"></i></div><div class="slc-deger">' + o.say[j] + ' <small>%' + y + '</small></div></div>';
    }).join('') + '</div>' + ort;
  }
  function etkTahta(sl, i, n) {
    var o = etkOzet(sl.eid);
    return acik('<div class="sl-etk"><div class="sl-etk-sol sl-kol">' + etkSonucT(sl) + '</div><aside class="sl-etk-sag"><div class="sl-etk-sayi"><b>' + o.n + '</b><span>' + (sl.et.tur === 'pano' ? 'fikir' : 'yanıt') + '</span></div>' +
      '<div class="sl-etk-qr">' + A.qrSvg(S.qrUrl || '') + '</div><p>Katılımcı sayfanızdan yanıtlayın</p></aside></div>', sl, 'sl-etkinlik', i, n);
  }
  function etkSonucMobil(sl) {
    var o = etkOzet(sl.eid), e = sl.et, d = etkAl(sl.eid), ben = d.y[S.kid];
    if (e.tur === 'pano') return o.pano.length ? '<div class="mk-pano">' + o.pano.map(function (x) { return '<div class="mk-pano-kart">' + (x[1] ? '<b>' + esc(x[1]) + '</b>' : '') + '<p>' + esc(x[2]) + '</p>' + (x[3] ? '<a href="' + esc(x[3]) + '" target="_blank" rel="noopener nofollow">🔗 Bağlantıyı aç</a>' : '') + '</div>'; }).join('') + '</div>' : '<p class="mk-soluk">Henüz paylaşım yok. İlk siz yazın!</p>';
    if (e.tur === 'kelime') return o.kel.length ? '<div class="mk-bulut">' + o.kel.map(function (w) { return '<span style="font-size:' + (0.85 + w[1] / o.kel[0][1] * 1.1).toFixed(2) + 'rem">' + esc(w[0]) + '</span>'; }).join('') + '</div>' : '';
    if (!ben && A.KAT) return '';
    if (e.tur === 'test' && !d.acik) return '<p class="mk-soluk">Yanıtınız alındı. Doğru cevap eğitmen açıkladığında burada görünecek.</p>';
    var top = o.say.reduce(function (a, b) { return a + b; }, 0) || 1;
    return '<div class="mk-cubuklar">' + e.sec.map(function (s2, j) { var y = Math.round(o.say[j] / top * 100), dogru = e.tur === 'test' && d.acik && j === e.dogru; return '<div class="mk-cubuk' + (dogru ? ' dogru' : '') + (ben && ben[0] === j ? ' benim' : '') + '"><span>' + esc(s2) + (dogru ? ' ✓' : '') + '</span><div><i style="width:' + y + '%"></i></div><b>%' + y + '</b></div>'; }).join('') + '</div>';
  }
  function etkMobil(sl) {
    var e = sl.et, d = etkAl(sl.eid), ben = d.y[S.kid], h = '';
    if (A.KAT) {
      if (e.tur === 'oylama' || e.tur === 'test' || e.tur === 'olcek') h = '<div class="mk-secenekler' + (e.tur === 'olcek' ? ' olcek' : '') + '">' + e.sec.map(function (s2, j) { return '<button class="mk-secenek' + (ben && ben[0] === j ? ' secili' : '') + '" data-etk-sec="' + j + '"><b>' + (e.tur === 'olcek' ? '' : String.fromCharCode(65 + j)) + '</b>' + esc(s2) + '</button>'; }).join('') + '</div>' + (ben ? '<p class="mk-alindi">✓ Yanıtınız alındı · değiştirmek için başka seçeneğe dokunun</p>' : '');
      else if (e.tur === 'kelime') h = '<div class="mk-etk-giris"><input id="etkKelime" maxlength="90" placeholder="En fazla 3 kelime (virgülle ayırın)" value="' + esc(ben ? ben[0] : '') + '"><button class="mk-btn birincil" data-etk-gonder>Gönder</button></div>' + (ben ? '<p class="mk-alindi">✓ Gönderildi · istediğinizde değiştirebilirsiniz</p>' : '');
      else if (e.tur === 'pano') h = '<div class="mk-etk-giris dikey"><input id="etkGrup" maxlength="30" placeholder="Branşınız (isteğe bağlı, ör. Fen Bilimleri)"><textarea id="etkMetin" maxlength="280" rows="3" placeholder="Fikrinizi / ürününüzü kısaca yazın (en fazla 280 karakter)"></textarea><input id="etkBaglanti" type="url" placeholder="Ürün bağlantısı (isteğe bağlı: Canva, Drive…)"><button class="mk-btn birincil" data-etk-gonder>Panoya gönder</button></div><p class="mk-soluk">Ad, telefon gibi kişisel bilgi yazmayın; paylaşımlar sınıfla birlikte görülür.</p>';
    }
    return '<div class="mk-etk-form" data-durum="' + etkFormDurum(sl) + '">' + h + '</div><div class="mk-etk-alt"><span><b class="mk-etk-sayi">' + etkOzet(sl.eid).n + '</b> ' + (e.tur === 'pano' ? 'paylaşım' : 'yanıt') + '</span></div><div class="mk-etk-sonuc">' + etkSonucMobil(sl) + '</div>';
  }
  function etkKilavuz(sl) {
    var e = sl.et, d = etkAl(sl.eid), o = etkOzet(sl.eid), h = '<div class="sn-not-ek sn-etk-kontrol"><div class="sn-kilavuz-etiket">CANLI SONUÇ · ' + o.n + ' ' + (e.tur === 'pano' ? 'paylaşım' : 'yanıt') + '</div>';
    if (e.sec) { var top = o.say.reduce(function (a, b) { return a + b; }, 0) || 1; h += '<ul class="sn-etk-liste">' + e.sec.map(function (s2, j) { return '<li' + (e.tur === 'test' && j === e.dogru ? ' class="dogru"' : '') + '><span>' + esc(s2) + '</span><b>' + o.say[j] + ' · %' + Math.round(o.say[j] / top * 100) + '</b></li>'; }).join('') + '</ul>'; }
    if (e.tur === 'kelime') h += '<p>' + (o.kel.slice(0, 15).map(function (w) { return esc(w[0]) + ' (' + w[1] + ')'; }).join(', ') || '—') + '</p>';
    if (e.tur === 'pano') h += (o.pano.length > 6 ? '<p class="sn-bilgi">Son 6 paylaşım (toplam ' + o.pano.length + '); tümü tahtada.</p>' : '') + '<ul class="sn-pano-liste">' + (o.pano.slice(-6).map(function (x) { return '<li><span>' + (x[1] ? '<b>' + esc(x[1]) + ':</b> ' : '') + esc(x[2]) + '</span><button class="sn-btn kucuk" data-etk-gizle="' + esc(x[0]) + '">Gizle</button></li>'; }).join('') || '<li>—</li>') + '</ul>';
    h += '<div class="sn-etk-dugmeler">' + (e.tur === 'test' ? '<button class="sn-btn birincil" data-etk-goster="' + (d.acik ? '0' : '1') + '">' + (d.acik ? 'Doğru cevabı gizle' : '✅ Doğru cevabı göster') + '</button>' : '') + '<button class="sn-btn" data-etk-sifirla>🔄 Sıfırla</button></div></div>';
    return h;
  }

  /* =====================================================================
     CANLI BAĞLANTI (imzalı konum mesajları)
     ===================================================================== */
  /* Aynı anda birden çok eğitmen: Her blok kendi şubesinin odasıdır (blok kimliği şubeyi içerir).
     Başka eğitmenin bloğu açılırsa cihaz ÖNİZLEME'dedir: bağlanmaz, o şubenin tahtasını ve katılımcılarını etkilemez.
     Yerine derse giren eğitmen "Bu dersi ben yürütüyorum" onayıyla yönetimi alır (bu cihazda hatırlanır). */
  function acikBlokBul(dersId) {
    var sube = A.sube ? A.sube() : '', ben = A.egitmen();
    return (A.BLOKLAR || []).filter(function (b) {
      return b.dersler.indexOf(dersId) > -1 && A.acikMi(b.id) && (A.KAT ? b.sube === sube : !!ben && b.egitmen === ben);
    })[0] || null;
  }
  function odaEk() {
    if (A.KAT) { try { var v = new URLSearchParams(location.search).get('e') || ''; return /^[a-z0-9-]{1,40}$/.test(v) ? v : ''; } catch (e) { return ''; } }
    return A.egitmen() || '';
  }
  function yerineAnahtar() { return 'marifet:yerine:' + S.blokId + ':' + (A.egitmen() || '-'); }
  function yerineMi() { if (S.yerine) return true; try { return localStorage.getItem(yerineAnahtar()) === '1'; } catch (e) { return false; } }
  function sahip() { if (!S.blokId) return true; var b = A.BLOK[S.blokId]; return !!b && !!A.egitmen() && b.egitmen === A.egitmen(); }
  function onizleme() { return !A.KAT && !!S.blokId && !sahip() && !yerineMi(); }
  function yetkili() { return !A.KAT && !!A.kontrol() && !onizleme(); }
  function imzala(i, z) { return A.sha256(A.kontrol() + '|' + S.oda + '|' + i + '|' + z); }
  // Katılımcı takip modu: 'bireysel' (varsayılan, katılımcı kendisi geçer) / 'egitmen' (eğitmenin slaytını izler)
  function takipAnahtar() { return 'marifet:takip:' + (S.blokId || S.anahtar); }
  function takipMod() { if (S.mod === 'canli') return S.takipMod || 'bireysel'; try { return localStorage.getItem(takipAnahtar()) === 'egitmen' ? 'egitmen' : 'bireysel'; } catch (e) { return 'bireysel'; } }
  function takipKaydet(v) { try { localStorage.setItem(takipAnahtar(), v); } catch (e) {} }
  // Katılımcının kendi seçimi (üst şeritteki iki düğme). Seçmediyse eğitmenin belirlediği mod geçerlidir.
  function katTercih() { try { var v = localStorage.getItem('marifet-k:takip'); return v === 'egitmen' || v === 'bireysel' ? v : ''; } catch (e) { return ''; } }
  function katTercihKaydet(v) { try { if (v) localStorage.setItem('marifet-k:takip', v); else localStorage.removeItem('marifet-k:takip'); } catch (e) {} }
  function katMod() { return katTercih() || S.takipMod || 'bireysel'; }
  function takipCiz() { var b = $('#snTakip', KOK); if (!b) return; var eg = takipMod() === 'egitmen'; b.innerHTML = eg ? '👩‍🏫 Eğitmen modu' : '🧭 Bireysel mod'; b.classList.toggle('birincil', eg); b.setAttribute('aria-pressed', eg ? 'true' : 'false'); }
  /* Sonraki ders: kılavuz ve tahta birlikte geçer (imzalı 'ders-gec'); katılımcılar eğitmen modundaysa izler */
  function sonrakiHedef() {
    if (!S.deste) return null;
    if (!S.blokId) { var s = A.dersAl((S.anahtar || '').replace(/^ders:/, '').split('|')[0]); if (!s || !s.gun) return null;
      var t = A.TUM_SAATLER, n = t[t.indexOf(s) + 1]; return n ? { hedef: 'd/' + n.id, ad: n.gun + '. Gün · ' + A.dersNo(n) + '. ders · ' + n.baslik, ayni: true } : null; }
    var b = A.BLOK[S.blokId]; if (!b) return null;
    var sn = b.subeSonraki, me = A.KAT ? null : A.egitmen();
    if (me && !(sn && sn.egitmen === me)) {
      var l = A.BLOKLAR, k = l.indexOf(b), kendi = null;
      for (var j = k + 1; j < l.length; j++) if (l[j].egitmen === me) { kendi = l[j]; break; }
      if (kendi) return { hedef: kendi.id, ad: A.blokKisa(kendi) + ' · ' + kendi.sube + ' Şubesi · ' + A.blokEtiket(kendi), ayni: kendi.sube === b.sube };
    }
    return sn ? { hedef: sn.id, ad: A.blokKisa(sn) + ' · ' + A.blokEtiket(sn), ayni: true } : null;
  }
  function gecImza(h, z) { return A.sha256(A.kontrol() + '|' + S.oda + '|gec|' + h + '|' + z); }
  function gecHedefGecerli(h) {
    if (/^d\//.test(h)) return !!A.dersAl(h.slice(2));
    var b = A.BLOK[h], m = A.BLOK[S.blokId]; return !!b && (!m || !A.KAT || b.sube === m.sube);
  }
  function dersGec(h, ayni) {
    if (!gecHedefGecerli(h)) return;
    var gonderdi = false;
    if (S.bag && yetkili() && S.mod !== 'canli' && ayni) { var z = Date.now(); S.bag.gonder({ tip: 'ders-gec', h: h, z: z, imza: gecImza(h, z) }, false); gonderdi = true; }
    setTimeout(function () { location.hash = '#/' + S.mod + '/' + h + '/1'; }, gonderdi ? 400 : 0);
  }
  function gecDugmesi(s, sinif) {
    if (s.tur !== 'kapanis') return ''; var h = sonrakiHedef(); if (!h) return '';
    return '<button class="' + sinif + '" data-sn-gec="' + esc(h.hedef) + '" data-ayni="' + (h.ayni ? 1 : 0) + '">▶ Sonraki derse geç <small>' + esc(h.ad) + '</small></button>';
  }
  function konumGonder(cevap) {
    if (!S.bag || !yetkili() || S.mod === 'canli') return;
    var z = Date.now();
    S.bag.gonder({ tip: 'konum', i: S.i, n: S.deste.length, z: z, rol: S.mod, cevap: !!cevap, takip: takipMod(), imza: imzala(S.i, z) }, true);
  }
  function mesaj(m) {
    if (!S.deste) return;
    if (m.rol === 'sunum') S.tahtaGor = Date.now();
    if (m.rol === 'yonet') S.yonetGor = Date.now();
    if (m.tip === 'kim') {
      if (S.mod !== 'canli' && yetkili()) {
        if (m.rol !== 'canli') S.bag.gonder({ tip: 'burada', rol: S.mod }, false);
        // yeni katılan cihaza güncel konumu bildir (seyrek: en çok 3 sn'de bir)
        if (Date.now() - (S.sonCevap || 0) > 3000) { S.sonCevap = Date.now(); setTimeout(function () { konumGonder(true); var cs = S.deste && S.deste[S.i]; if (cs && cs.eid && (S.mod === 'sunum' || Date.now() - S.tahtaGor > 180000)) S.bag.gonder({ tip: 'sonuc', e: cs.eid, d: etkSnapshot(cs.eid) }, true, 's'); }, 200 + Math.random() * 600); }
      }
      durumCiz(); return;
    }
    if (m.tip === 'burada') { durumCiz(); return; }
    if (m.tip === 'yanit') { if (etkUygula(m)) { etkKaydet(); etkYenile(m.e); sonucYayinla(m.e); } return; }
    if (m.tip === 'sonuc') { if (m.d && etkSlaytBul(m.e) && sonucBirlestir(m.e, m.d)) { etkKaydet(); etkYenile(m.e); } return; }
    if (m.tip === 'ekontrol') { if (S.mod !== 'canli' && (!yetkili() || m.imza !== kontrolImza(m.e, m.islem, m.hedef, m.z))) return; if (etkSlaytBul(m.e)) kontrolUygula(m); return; }
    if (m.tip === 'ders-gec' && typeof m.h === 'string' && Date.now() - (m.z || 0) < 120000) {
      if (S.mod !== 'canli') { if (yetkili() && m.imza === gecImza(m.h, m.z)) dersGec(m.h, false); }
      else if (katMod() === 'egitmen') dersGec(m.h, false);
      return;
    }
    if (m.tip !== 'konum' || typeof m.i !== 'number') return;
    if (S.mod !== 'canli') {
      if (!yetkili() || m.imza !== imzala(m.i, m.z)) return; // imzasız/yanlış imzalı komutlar tahtayı yönetemez
      if (m.sakli || m.z < S.acilis - 5000) return; // sunucuda saklı kalmış eski konum: dersi ortadan açmasın (canlı cihazlar zaten güncel konumu bildirir)
      if (S.sonZ[m.kim] && m.z <= S.sonZ[m.kim]) return;
      S.sonZ[m.kim] = m.z;
      if (m.takip && !m.cevap && m.takip !== takipMod()) { takipKaydet(m.takip); takipCiz(); }
      if (m.cevap && S.sonYerel) return; // kendi gezinmesi olan cihaz, başkasının "neredeyiz" cevabıyla yer değiştirmez
      git(m.i, true);
    } else {
      if (m.rol !== 'sunum' && m.rol !== 'yonet') return;
      if (m.sakli && Date.now() - (m.z || 0) > 600000) return; // 10 dakikadan eski saklı konum: önceki oturumdan kalmış
      S.canliI = Math.min(m.i, S.deste.length - 1); S.canliGor = Date.now();
      var oncekiMod = katMod(), oncekiEg = S.takipMod; S.takipMod = m.takip === 'egitmen' ? 'egitmen' : 'bireysel';
      // Eğitmen modu değiştirdiyse (ör. "Eğitmen modu"na aldıysa) herkes bu moda geçer; katılımcı sonra yine kendisi değiştirebilir
      if (oncekiEg && oncekiEg !== S.takipMod && !m.cevap) katTercihKaydet('');
      var su = Date.now(); if (!S.ilkKonum) S.ilkKonum = su;
      // Eğitmen modu: eğitmen slayt değiştirdikçe katılımcının ekranı da değişir
      if (katMod() === 'egitmen') { if (!m.cevap || oncekiMod !== 'egitmen' || !S.sonYerel) git(S.canliI, true); }
      // Bireysel mod: katılımcı kendisi geçer; yalnız sayfayı ilk açtığında eğitmenin slaytından başlar
      else if (!S.sonYerel && su - S.ilkKonum < 2000 && su - S.acilis < 15000) git(S.canliI, true);
    }
    durumCiz();
  }
  function baglantiKur() {
    if (S.bag) S.bag.kapat();
    S.oda = A.sha256('oda|' + S.anahtar).slice(0, 16);
    S.kid = etkKimlik(); S.etk = etkDepoAl();
    if (!window.MarifetCanli || onizleme()) { S.bag = null; return; } // önizleme: hiçbir odaya bağlanmaz
    var b1 = window.MarifetCanli.baglan(S.oda, { rol: S.mod, ntfyYedek: S.mod === 'canli', tumAracilar: S.mod !== 'canli' }, mesaj, function (d) {
      var once = S.ag.ag; S.ag = d;
      if (d.ag && !once && S.bag) { S.bag.gonder({ tip: 'kim', rol: S.mod }, false); if (S.mod === 'yonet') konumGonder(); }
      durumCiz();
    });
    S.bag = b1;
    S.bag.gonder({ tip: 'kim', rol: S.mod }, false);
    if (S.mod === 'yonet') setTimeout(function () { konumGonder(); }, 300);
  }
  function durumCiz() {
    if (!KOK) return;
    var el = $('#snDurum'); if (!el) return;
    if (onizleme()) { el.innerHTML = '<span class="sn-nokta gri"></span>👁 Önizleme · bağlı değil'; return; }
    var t = Date.now(), ag = S.ag && S.ag.ag;
    var tahtaVar = t - S.tahtaGor < 180000, yonetVar = t - S.yonetGor < 180000;
    if (S.mod === 'yonet') el.innerHTML = '<span class="sn-nokta ' + (tahtaVar ? 'yesil' : (ag ? 'sari' : 'gri')) + '"></span>' + (tahtaVar ? 'Tahta bağlı' : (ag ? 'Tahta bekleniyor' : 'Bağlanıyor…'));
    else if (S.mod === 'sunum') el.innerHTML = '<span class="sn-nokta ' + (yonetVar ? 'yesil' : (ag ? 'sari' : 'gri')) + '"></span>' + (yonetVar ? 'Telefon bağlı' : (ag ? 'Ağ bağlı' : 'Yalnız bu cihaz'));
    else {
      var canli = t - (S.canliGor || 0) < 900000, eg = katMod() === 'egitmen', h;
      if (S.kilitli) h = '<span class="sn-nokta ' + (ag ? 'sari' : 'gri') + '"></span>' + (ag ? '🔒 Eğitmenin dersi başlatması bekleniyor' : 'Bağlanıyor…');
      else {
        var sec = '<span class="sn-mod-sec" role="group" aria-label="Slaytları kim ilerletsin?">' +
          '<button type="button" class="' + (eg ? 'secili' : '') + '" data-mk="mod-egitmen" aria-pressed="' + eg + '">👩‍🏫 Eğitmenle</button>' +
          '<button type="button" class="' + (eg ? '' : 'secili') + '" data-mk="mod-bireysel" aria-pressed="' + !eg + '">🧭 Kendim</button></span>';
        var bilgi;
        if (!canli) bilgi = '<span class="sn-nokta ' + (ag ? 'sari' : 'gri') + '"></span>' + (eg ? (ag ? 'Eğitmen bekleniyor…' : 'Bağlanıyor…') : 'Kendi hızınızda');
        else if (S.canliI === S.i) bilgi = '<span class="sn-nokta kirmizi"></span>' + (eg ? 'Eğitmenle birlikte' : 'Eğitmenle aynı slayttasınız');
        else bilgi = '<button class="mk-btn kucuk" data-mk="canli">● Eğitmenin slaytına ' + (eg ? 'dön' : 'git') + ' (' + (S.canliI + 1) + ')</button>';
        h = sec + '<span class="sn-mod-bilgi">' + bilgi + '</span>';
      }
      if (el._h !== h) { el.innerHTML = h; el._h = h; }
    }
  }

  /* =====================================================================
     GÖRÜNÜMLER
     ===================================================================== */
  function kur() {
    if (KOK) KOK.remove();
    KOK = document.createElement('div');
    KOK.id = 'sunum'; KOK.className = 'sunum sn-' + S.mod;
    KOK.setAttribute('role', 'dialog');
    var nav = '<button class="sn-btn" data-sn="geri" aria-label="Önceki">◀</button><span class="sn-sayac-yazi"></span><button class="sn-btn" data-sn="ileri" aria-label="Sonraki">▶</button>';
    var liste = '<div class="sn-cekmece" id="snCekmece" hidden><div class="sn-cekmece-ic"><div class="sn-cekmece-bas"><strong>Slaytlar</strong><button class="sn-btn" data-sn="liste" aria-label="Kapat">✕</button></div><ol>' +
      S.deste.map(function (s, i) { return '<li><button data-sn-git="' + i + '"' + (s.tur === 'bolum' || s.tur === 'kapak' || s.tur === 'kapanis' ? ' class="ana"' : '') + '><span>' + (i + 1) + '</span>' + esc((s.tur === 'adim' ? '👣 ' : s.tur === 'istem' || s.tur === 'kod' ? '💬 ' : s.tur === 'icerik' ? '📘 ' : s.tur === 'etkinlik' ? '🗳️ ' : '') + s.baslik) + '</button></li>'; }).join('') + '</ol></div></div>';
    if (S.mod === 'sunum') {
      KOK.setAttribute('aria-label', 'Ders sunumu');
      KOK.innerHTML = '<div class="sn-cerceve tam" data-sahne="ana"></div><div class="sn-siyah" hidden></div>' +
        '<div class="sn-tahta-kontrol">' + nav + '<span class="sn-durum" id="snDurum"></span><button class="sn-btn" id="snAcikBtn" hidden></button><button class="sn-btn" data-sn="tam" title="Tam ekran (F)">⛶</button><button class="sn-btn" data-sn="kapat" aria-label="Kapat">✕</button></div>';
    } else if (S.mod === 'yonet') {
      KOK.setAttribute('aria-label', 'Ders yönetimi');
      KOK.innerHTML = '<header class="sn-ust"><div class="sn-ust-sol"><img src="assets/logo/marifet-koyu.png" alt="MARİFET"><div><strong>' + esc(S.ad) + '</strong><small>' + esc(S.altAd) + '</small></div></div>' +
        '<div class="sn-ust-sag"><span class="sn-durum" id="snDurum"></span><button class="sn-btn sn-takip" data-sn="takip" id="snTakip" title="Katılımcıların slayt takibi"></button><button class="sn-btn" data-sn="menu" aria-label="Seçenekler">⋯</button><button class="sn-btn" data-sn="kapat" aria-label="Kapat">✕</button></div>' +
        '<div class="sn-menu" id="snMenu" hidden><button class="sn-btn" data-sn="tahta">📽️ Tahtayı bu bilgisayarda aç</button>' +
        '<button class="sn-btn" data-sn="nasil">❓ Tahta nasıl bağlanır?</button></div></header><div class="sn-acik-serit" id="snAcik"></div>' +
        '<div class="sn-nasil" id="snNasil" hidden><p><strong>Tahtayı telefondan yönetmek için:</strong> tahtadaki bilgisayarda siteye eğitmen girişi yapın ve bu bloğun <strong>📽️ Tahtada sun</strong> düğmesine basın. İki cihaz aynı bloğu açınca kendiliğinden eşleşir; üstte <em>Tahta bağlı</em> yazar. Telefonda <strong>İleri/Geri</strong>’ye bastıkça tahta ve katılımcı ekranları birlikte ilerler.</p><p>İnternet sorunu olursa tahta kendi başına da çalışır (sunum kumandası, ok tuşları, dokunma).</p><button class="sn-btn" data-sn="nasil">Tamam</button></div>' +
        '<div class="sn-govde"><section class="sn-sol"><div class="sn-plan" id="snPlan"></div><div class="sn-cerceve" data-sahne="ana"></div></section>' +
        '<section class="sn-sag"><div class="sn-kilavuz"><div class="sn-kilavuz-bas"><div class="sn-kilavuz-ust"><span class="sn-kilavuz-etiket">KILAVUZ · yalnız siz görürsünüz</span><span class="sn-ders-cipler" id="snDersDurum"></span></div><strong id="snBaslik"></strong></div><div class="sn-not" id="snNot"></div></div>' +
        '<details class="sn-kutu sn-sonraki-kutu"><summary>Sıradaki: <span id="snSonrakiAd"></span></summary><div class="sn-cerceve kucuk" data-sahne="sonraki"></div></details></section></div>' +
        '<nav class="sn-alt-nav"><button class="sn-btn buyuk" data-sn="geri">◀ Geri</button><button class="sn-btn sn-liste-btn" data-sn="liste"><span class="sn-sayac-yazi"></span><small>slaytlar</small></button><button class="sn-btn buyuk birincil" data-sn="ileri">İleri ▶</button></nav>' + liste;
    } else {
      KOK.setAttribute('aria-label', 'Canlı ders');
      KOK.innerHTML = '<header class="sn-ust sn-ust-canli"><div class="sn-ust-sol"><img src="assets/logo/marifet-koyu.png" alt="MARİFET"><div><strong>' + esc(S.ad) + '</strong><small>' + esc(S.altAd) + '</small></div></div>' +
        '<div class="sn-ust-sag"><button class="sn-btn" data-sn="slaytgor" title="Slayt görünümünü aç/kapat" aria-label="Slayt görünümü">🖼️</button><button class="sn-btn" data-sn="kapat" aria-label="Kapat">✕</button></div></header>' +
        '<div class="sn-canli-durum" id="snDurum"></div>' +
        '<main class="sn-canli-govde"><div class="sn-cerceve sn-canli-slayt" data-sahne="ana"' + (S.slaytGor ? '' : ' hidden') + '></div><div id="snMobil"></div></main>' +
        '<nav class="sn-alt-nav"><button class="sn-btn buyuk" data-sn="geri" aria-label="Önceki">◀</button><button class="sn-btn sn-liste-btn" data-sn="liste"><span class="sn-sayac-yazi"></span><small>slaytlar</small></button><button class="sn-btn buyuk birincil" data-sn="ileri" aria-label="Sonraki">▶</button></nav>' + liste;
    }
    document.body.appendChild(KOK);
    document.body.classList.add('sunum-acik'); document.body.setAttribute('data-sn', S.mod);
    KOK.addEventListener('click', tikla);
    KOK.addEventListener('toggle', function () { notSigdir(); }, true);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { notSigdir(); });
    ciz();
    clearInterval(S.zt); S.zt = setInterval(function () { planCiz(); durumCiz(); }, 1000);
    if (S.mod === 'sunum') kontrolGoster();
    if (S.mod === 'yonet') ekranAcikTut();
    takipCiz();
  }
  // Kılavuz kaydırmasız tek ekran: önce sunum önizlemesi daralır, sonra yazı kademeli küçülür (kumandayla kullanım)
  function notSigdir() {
    var nt = $('#snNot', KOK); if (!nt || S.mod !== 'yonet') return;
    var g = $('.sn-govde', KOK); nt.style.fontSize = '';
    g.classList.remove('sn-dar1', 'sn-dar2', 'sn-dar3'); KOK.classList.remove('sn-sikisik');
    if (window.innerWidth <= 900) return;
    var tas = function () { return nt.scrollHeight > nt.clientHeight + 1; };
    ['sn-dar1', 'sn-dar2', 'sn-dar3'].some(function (d, k) { if (!tas()) return true; if (k) g.classList.remove('sn-dar' + k); g.classList.add(d); return false; });
    var f = 1; while (tas() && f > 0.86) { f = Math.round((f - 0.03) * 100) / 100; nt.style.fontSize = f + 'rem'; }
    if (tas()) KOK.classList.add('sn-sikisik');
    while (tas() && f > 0.72) { f = Math.round((f - 0.03) * 100) / 100; nt.style.fontSize = f + 'rem'; }
    olcekle();
  }
  function ciz() {
    if (!KOK || !S.deste) return;
    var i = S.i, s = S.deste[i], n = S.deste.length;
    if (S.mod === 'canli') {
      KOK.classList.toggle('sn-kilitli', !!S.kilitli);
      if (S.kilitli) { var am = $('[data-sahne="ana"]', KOK); if (am) am.innerHTML = ''; $('#snMobil').innerHTML = kilitEkrani(); durumCiz(); return; }
    }
    acikCiz();
    var ana = $('[data-sahne="ana"]', KOK);
    if (ana && !ana.hidden) ana.innerHTML = tuval(tahta(s, i, n));
    if (S.mod === 'yonet') {
      var sn = S.deste[i + 1];
      $('#snBaslik').textContent = (i + 1) + '. ' + s.baslik;
      $('#snDersDurum').innerHTML = dersDurumCipleri();
      $('#snNot').innerHTML = notHtml(s);
      $('#snNot').scrollTop = 0;
      notSigdir();
      $('#snSonrakiAd').textContent = sn ? (i + 2) + '. ' + sn.baslik : 'Sunumun sonu';
      var snk = $('[data-sahne="sonraki"]', KOK); if (snk) snk.innerHTML = sn ? tuval(tahta(sn, i + 1, n)) : '<div class="sn-bos">Sunumun sonu</div>';
      planCiz();
    }
    if (S.mod === 'canli') { var m = $('#snMobil'); m.innerHTML = mobil(s, i, n); dosyalariDoldur(m); var g = $('.sn-canli-govde', KOK); if (g) g.scrollTop = 0; }
    $$('.sn-sayac-yazi', KOK).forEach(function (e) { e.textContent = (i + 1) + ' / ' + n; });
    $$('[data-sn="geri"]', KOK).forEach(function (b) { b.disabled = i === 0; });
    $$('[data-sn="ileri"]', KOK).forEach(function (b) { b.disabled = i === n - 1; });
    $$('[data-sn-git]', KOK).forEach(function (b) { b.classList.toggle('aktif', +b.getAttribute('data-sn-git') === i); });
    olcekle();
    $$('.sn-sahne', KOK).forEach(function (sh) { sigdir(sh); dosyalariDoldur(sh); });
    durumCiz();
    try { history.replaceState(null, '', location.pathname + location.search + S.taban + '/' + (i + 1)); } catch (e) {}
  }
  /* ---------- Ders kilidi: eğitmen başlatınca katılımcılara açılır ---------- */
  function blokAcik() { return !S.blokId || (A.acikMi ? A.acikMi(S.blokId) : true); }
  function kilitEkrani() {
    var b = A.BLOK[S.blokId];
    return '<div class="mk-kilit"><div class="mk-kilit-ikon" aria-hidden="true">🔒</div><h2>Ders henüz başlamadı</h2>' +
      (b ? '<p><strong>' + esc(A.blokKisa(b)) + '</strong><br>' + esc(A.blokEtiket(b)) + '<br>' + esc(b.sube) + ' Şubesi · ' + esc(A.egtAd(b.egitmen)) + '</p>' : '') +
      '<p>Eğitmeniniz dersi başlattığında bu ekran <strong>kendiliğinden açılır</strong>; sayfayı kapatmayın, yenilemeniz gerekmez.</p><p class="mk-kilit-nokta"><span></span><span></span><span></span></p></div>';
  }
  function dersGunuMu() {
    var b = A.BLOK[S.blokId]; if (!b) return false;
    var n = simdi();
    return b.tarih === n.t && n.dk >= A.sDk(b.bas) - 30 && n.dk <= A.sDk(b.bit) + 30;
  }
  function dersiAc(sor) {
    if (!S.blokId || !yetkili() || blokAcik()) return;
    var b = A.BLOK[S.blokId];
    if (sor && !dersGunuMu() && !confirm('Bu dersin zamanı: ' + A.blokEtiket(b) + '.\n' + b.sube + ' Şubesinin katılımcıları bu dersin içeriğini şimdi görebilecek. Açılsın mı?')) return;
    if (A.acikYaz(S.blokId, true)) A.bildir('▶ Ders başladı: ' + b.sube + ' Şubesi katılımcılarına açıldı');
    acikCiz();
  }
  /* Ders günü ve saatinde sunumu açan / ilerleten eğitmen dersi kendiliğinden başlatmış olur */
  function otoAc() { if ((S.mod === 'sunum' || S.mod === 'yonet') && S.blokId && yetkili() && !blokAcik() && dersGunuMu()) dersiAc(false); }
  function acikCiz() {
    if (!KOK || !S.blokId || A.KAT) return;
    var ac = blokAcik(), tam = A.durumBit(S.blokId), b = A.BLOK[S.blokId];
    var el = $('#snAcik', KOK);
    if (onizleme()) {
      var oz = '👁 <b>Önizleme.</b> Bu blok ' + esc(A.egtAd(b.egitmen)) + ' eğitmeninin (' + esc(b.sube) + ' Şubesi). Bu ekran o şubenin tahtasını ve katılımcılarını <b>etkilemez</b>.';
      if (el) el.innerHTML = '<div class="sn-acik-kapali sn-onizleme"><span>' + oz + '</span><button class="sn-btn" data-sn="yerine">Bu dersi ben yürütüyorum</button></div>';
      var bo = $('#snAcikBtn', KOK);
      if (bo) { bo.hidden = false; bo.textContent = '👁 Önizleme'; bo.setAttribute('data-sn', 'yerine'); bo.classList.remove('birincil'); }
      return;
    }
    if (el) el.innerHTML = !ac ? '<div class="sn-acik-kapali"><span>🔒 <b>Katılımcılara kapalı.</b> ' + esc(b.sube) + ' Şubesi bu dersi henüz göremez.</span><button class="sn-btn birincil" data-sn="ders-ac">▶ Dersi başlat · katılımcılara aç</button></div>'
      : '<div class="sn-acik-acik"><span>🟢 <b>Ders açık</b> · ' + esc(b.sube) + ' Şubesi izliyor</span>' + (tam ? '<small>✓ işlendi</small>' : '<button class="sn-btn" data-sn="ders-kapat">Kapat</button>') + '</div>';
    var bt = $('#snAcikBtn', KOK);
    if (bt) { bt.hidden = false; bt.textContent = ac ? '🟢 Katılımcılara açık' : '🔒 Katılımcılara aç'; bt.setAttribute('data-sn', ac ? 'bilgi-acik' : 'ders-ac'); bt.classList.toggle('birincil', !ac); }
  }
  /* Kılavuz kartı (yalnız eğitmen): 🎯 Amaç → sırayla Söyleyin / Yapın / Sorun → kısa bilgi */
  function notHtml(s) {
    var no = 0, bilgi = [], pin = [], adl = [], gor = {};
    function satirH(t, ad, ic) { return '<div class="kv-satir kv-' + t + '"><b class="kv-no">' + no + '</b><div class="kv-ic"><span class="kv-tur">' + ad + '</span>' + ic + '</div></div>'; }
    var amac = s.amac || s.bolumCip ? '<div class="kv-amac"><div class="kv-amac-ust"><span>🎯 AMAÇ</span>' + (s.bolumCip ? '<em>' + esc(s.bolumCip) + '</em>' : '') + '</div>' + (s.amac ? '<p>' + esc(s.amac) + '</p>' : '') + (s.mesaj ? '<p class="kv-mesaj">💡 <b>Ana mesaj:</b> ' + esc(s.mesaj) + '</p>' : '') + '</div>' : '';
    var satir = (s.not || []).map(function (x) {
      if (/^—.*—$/.test(x)) return '<h4 class="kv-ara">' + esc(x.replace(/—/g, '').trim()) + '</h4>';
      if (/^ℹ /.test(x)) { bilgi.push(x.slice(2)); return ''; }
      if (/^📌 /.test(x)) { pin.push(x.replace(/^📌 /, '')); return ''; }
      if (/^◦ /.test(x)) { adl.push(x.slice(2)); return ''; }
      var anah = x.replace(/^[▸❓]\s*/, '').toLocaleLowerCase('tr').replace(/[^0-9a-zçğıöşü]+/g, ' ').trim();
      if (gor[anah]) return ''; gor[anah] = 1; // aynı cümle bir slaytta iki kez yazılmaz
      no++;
      if (/^❓/.test(x)) { var qc = x.slice(1).split('⟶'); return satirH('sor', 'SORUN', '“' + esc(qc[0]) + '”' + (qc[1] ? '<em><b>Beklenen cevap:</b> ' + esc(qc[1]) + '</em>' : '')); }
      if (/^▸/.test(x)) return satirH('yap', 'YAPIN', esc(x.replace(/^▸\s*/, '')));
      if (/\?\s*["”’]?$/.test(x)) return satirH('sor', 'SORUN', '“' + esc(x) + '”');
      return satirH('soyle', 'SÖYLEYİN', '“' + esc(x) + '”');
    }).join('');
    satir = amac + (satir ? '<div class="kv-akis"><div class="kv-baslik">SIRAYLA</div>' + satir + '</div>' : '') +
      (adl.length ? '<div class="kv-adimlar"><div class="kv-baslik">UYGULAMA ADIMLARI · EĞİTMEN İÇİN</div><ol>' + adl.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></div>' : '') + bilgi.map(function (x) { return '<p class="kv-bilgi">ℹ ' + esc(x) + '</p>'; }).join('') +
      (pin.length ? '<details class="kv-notlar"><summary>📌 Eğitmen notları (' + pin.length + ') · hazırlık, doğru bilgiler, B planı</summary><ul>' + pin.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details>' : '');
    var ek = s.tur === 'etkinlik' ? etkKilavuz(s) : ''; // slaydın kendisi solda görünür; kılavuzda tekrar edilmez
    return (satir || '<p class="sn-bos">Bu slayt için not yok.</p>') + ek + tamamDugmesi(s) + gecDugmesi(s, 'sn-btn birincil buyuk sn-gec');
  }
  /* Ders tamamlama (ortak kurs durumu): ders sonu sorularında ve kapanışta büyük düğme */
  function tamamDugmesi(s) {
    if (!S.blokId || A.KAT) return '';
    var bit = A.durumBit(S.blokId);
    if (s.tur === 'kapanis') return bit === 3 ? '<div class="sn-tamam-kutu ok">✓ Bu blok tamamlandı olarak işaretli; tüm eğitmenler görüyor. <button class="sn-btn" data-sn="tamam-0">Geri al</button></div>'
      : '<div class="sn-tamam-kutu"><button class="sn-btn birincil buyuk" data-sn="tamam-3">✅ Bloğu tamamlandı olarak işaretle</button><small>İşaret tüm eğitmenlerin ekranına düşer; şubenin sıradaki eğitmeni görür.</small></div>';
    var sonuncu = s.ders && (s.tur === 'sorular' || (S.deste[S.i + 1] && S.deste[S.i + 1].ders !== s.ders && S.deste[S.i + 1].tur !== 'sorular'));
    if (!sonuncu) return '';
    // Ek dersli blokta (3 ders) ek ders ile ilk ders 1. ders saatidir: işaret o grubun son dersinde çıkar
    var sonra = S.deste.slice(S.i + 1).filter(function (x) { return x.ders && x.ders !== s.ders; })[0];
    if (s.dersSaat && sonra && sonra.dersSaat === s.dersSaat) return '';
    var d = s.dersSaat || (s.ders === 1 ? 1 : 2), b = d === 1 ? 1 : 2;
    return bit & b ? '<div class="sn-tamam-kutu ok">✓ ' + d + '. ders tamamlandı olarak işaretli. <button class="sn-btn" data-sn="tamam-ders-' + d + '">Geri al</button></div>'
      : '<div class="sn-tamam-kutu"><button class="sn-btn birincil buyuk" data-sn="tamam-ders-' + d + '">✅ ' + d + '. dersi tamamladım</button><small>Tüm eğitmenlerin ekranında görünür.</small></div>';
  }
  function dersDurumCipleri() {
    if (!S.blokId || A.KAT) return '';
    var bit = A.durumBit(S.blokId);
    return '<span class="sn-ders-cip' + (bit & 1 ? ' ok' : '') + '" data-sn="tamam-ders-1" title="1. dersi tamamlandı olarak işaretle/geri al">' + (bit & 1 ? '✓' : '○') + ' 1. ders</span>' +
      '<span class="sn-ders-cip' + (bit & 2 ? ' ok' : '') + '" data-sn="tamam-ders-2" title="2. dersi tamamlandı olarak işaretle/geri al">' + (bit & 2 ? '✓' : '○') + ' 2. ders</span>';
  }
  function git(i, uzaktan) {
    if (!S.deste) return;
    i = Math.max(0, Math.min(S.deste.length - 1, i));
    if (i === S.i) { if (!uzaktan) konumGonder(); return; }
    S.i = i; ciz();
    if (!uzaktan) {
      S.sonYerel = Date.now();
      if (S.mod === 'canli') durumCiz();
      else konumGonder();
      otoAc();
    }
  }
  function simdi() { var d = new Date(); return { t: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), dk: d.getHours() * 60 + d.getMinutes() }; }
  /* Kılavuzdaki saat çubuğu: şu anki saat + bu dersin saat aralığı + bu bölümün aralığı.
     Eğitmen saate ve aralığa bakıp hızlanır ya da yavaşlar (ders günü değilse yalnız saat ve aralıklar görünür). */
  function zamanDurumu(p, dk) {
    if (dk > p.bit) return ' <span class="sn-geride">⚠ ' + (dk - p.bit) + ' dk geride</span>';
    if (dk >= p.bas) return ' <span class="sn-iyi">✓ ' + (p.bit - dk) + ' dk kaldı</span>';
    return ' <span class="sn-sonra">' + (p.bas - dk) + ' dk sonra</span>';
  }
  function planCiz() {
    var el = $('#snPlan'); if (!el || !S.deste) return;
    var s = S.deste[S.i], n = simdi(), bugun = S.tarih === n.t, b = S.blokId && A.BLOK[S.blokId];
    var h = '<span class="sn-saat" title="Şu anki saat">🕘 ' + A.dkYaz(n.dk) + '</span>';
    var dp = s.dersPlan ? { et: 'Ders', bas: s.dersPlan.bas, bit: s.dersPlan.bit } : (b ? { et: 'Blok', bas: A.sDk(b.bas), bit: A.sDk(b.bit) } : null);
    if (dp) h += '<span class="sn-aralik">' + dp.et + ' <strong>' + A.dkYaz(dp.bas) + '–' + A.dkYaz(dp.bit) + '</strong>' + (bugun ? zamanDurumu(dp, n.dk) : '') + '</span>';
    if (s.dilim) {
      // Bu slaytın payı (bölüm süresi slaytlara yayılmıştır): ortalama süre ve saat aralığı
      var sd = { bas: Math.round(s.dilim.bas), bit: Math.round(s.dilim.bit) }, uz = s.dilim.bit - s.dilim.bas, bp = s.dilim.bolum;
      h += '<span class="sn-aralik" title="Bölüm ' + A.dkYaz(bp.bas) + '–' + A.dkYaz(bp.bit) + '">Bu slayt <strong>' + A.dkYaz(sd.bas) + (sd.bit > sd.bas ? '–' + A.dkYaz(sd.bit) : '') + '</strong> <small class="sn-pay">≈' + (uz < 0.75 ? '1' : Math.round(uz)) + ' dk</small>' +
        (bugun ? zamanDurumu({ bas: Math.floor(s.dilim.bas), bit: Math.max(Math.ceil(s.dilim.bit), Math.floor(s.dilim.bas) + 1) }, n.dk) : '') + '</span>';
    } else if (s.plan && !(dp && s.plan.bas === dp.bas && s.plan.bit === dp.bit)) h += '<span class="sn-aralik">Bu bölüm <strong>' + A.dkYaz(s.plan.bas) + '–' + A.dkYaz(s.plan.bit) + '</strong>' + (bugun ? zamanDurumu(s.plan, n.dk) : '') + '</span>';
    if (el.innerHTML !== h) el.innerHTML = h;
  }
  var gizleZ = null;
  function kontrolGoster() {
    if (!KOK || S.mod !== 'sunum') return;
    KOK.classList.add('kontrol-gorunur'); clearTimeout(gizleZ);
    gizleZ = setTimeout(function () { if (KOK) KOK.classList.remove('kontrol-gorunur'); }, 3000);
  }
  function ekranAcikTut() {
    try { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(function (k) { S.kilit = k; }).catch(function () {}); } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    if (!KOK) return;
    if (S.mod === 'yonet' && document.visibilityState === 'visible') ekranAcikTut();
    if (document.visibilityState === 'visible' && S.bag) S.bag.gonder({ tip: 'kim', rol: S.mod }, false);
  });

  function tikla(e) {
    var g = e.target.closest('[data-sn-git]');
    if (g) { git(+g.getAttribute('data-sn-git')); $('#snCekmece', KOK).hidden = true; return; }
    var es = e.target.closest('[data-etk-sec]');
    if (es) { etkGonder(S.deste[S.i].eid, +es.getAttribute('data-etk-sec')); $$('.mk-secenek', KOK).forEach(function (b) { b.classList.toggle('secili', b === es); }); A.bildir('Yanıtınız gönderildi'); return; }
    if (e.target.closest('[data-etk-gonder]')) {
      var cs = S.deste[S.i];
      if (cs.et.tur === 'kelime') { var kv = ($('#etkKelime', KOK) || {}).value || ''; if (!kelimeler(kv).length) { A.bildir('Önce bir kelime yazın'); return; } etkGonder(cs.eid, kv); A.bildir('Gönderildi'); }
      else { var mt = ($('#etkMetin', KOK) || {}).value || ''; if (mt.trim().length < 2) { A.bildir('Önce bir şey yazın'); return; } etkGonder(cs.eid, mt.trim(), (($('#etkGrup', KOK) || {}).value || '').trim().slice(0, 30), (($('#etkBaglanti', KOK) || {}).value || '').trim()); $('#etkMetin', KOK).value = ''; if ($('#etkBaglanti', KOK)) $('#etkBaglanti', KOK).value = ''; A.bildir('Panoya gönderildi'); }
      return;
    }
    var eg = e.target.closest('[data-etk-gizle]'); if (eg) { etkKontrol(S.deste[S.i].eid, 'gizle', eg.getAttribute('data-etk-gizle')); return; }
    var eo = e.target.closest('[data-etk-goster]'); if (eo) { etkKontrol(S.deste[S.i].eid, 'goster', eo.getAttribute('data-etk-goster')); return; }
    if (e.target.closest('[data-etk-sifirla]')) { if (confirm('Bu etkinliğin tüm yanıtları silinsin mi?')) etkKontrol(S.deste[S.i].eid, 'sifirla', ''); return; }
    var gc = e.target.closest('[data-sn-gec]');
    if (gc) { dersGec(gc.getAttribute('data-sn-gec'), gc.getAttribute('data-ayni') === '1'); return; }
    var mk = e.target.closest('[data-mk]');
    if (mk) {
      var k2 = mk.getAttribute('data-mk'), s2 = S.deste[S.i];
      if (k2 === 'kopya') { if (s2.dosya) dosyaAl(s2.dosya, function (t) { A.kopyala(t != null ? t : s2.metin); }); else A.kopyala(s2.metin); }
      else if (k2 === 'kopya-url') A.kopyala(s2.url);
      else if (k2 === 'canli') { git(S.canliI, true); durumCiz(); }
      else if (k2 === 'mod-egitmen' || k2 === 'mod-bireysel') {
        var yeniMod = k2 === 'mod-egitmen' ? 'egitmen' : 'bireysel'; katTercihKaydet(yeniMod);
        if (yeniMod === 'egitmen' && S.canliGor) git(S.canliI, true);
        durumCiz(); A.bildir(yeniMod === 'egitmen' ? '👩‍🏫 Slaytlarınız eğitmenle birlikte değişecek' : '🧭 Slaytlar arasında kendiniz geçeceksiniz');
      }
      return;
    }
    var b = e.target.closest('[data-sn]');
    if (!b) {
      if (S.mod === 'sunum' && e.target.closest('.sn-cerceve')) {
        var r = KOK.getBoundingClientRect();
        if (e.clientX > r.left + r.width * 0.6) git(S.i + 1); else if (e.clientX < r.left + r.width * 0.25) git(S.i - 1); else kontrolGoster();
      }
      if (S.mod === 'yonet' && $('#snMenu', KOK)) $('#snMenu', KOK).hidden = true;
      return;
    }
    var k = b.getAttribute('data-sn');
    if (k === 'geri') git(S.i - 1);
    else if (k === 'ileri') git(S.i + 1);
    else if (k === 'kapat') kapatVeDon();
    else if (k === 'tam') tamEkran();
    else if (k === 'liste') { var c = $('#snCekmece', KOK); c.hidden = !c.hidden; if (!c.hidden) { var ak = $('.aktif', c); if (ak) ak.scrollIntoView({ block: 'center' }); } }
    else if (k === 'menu') { var mn = $('#snMenu', KOK); mn.hidden = !mn.hidden; }
    else if (k === 'takip') {
      if (onizleme()) { A.bildir('Önizlemede mod değiştirilemez'); return; }
      takipKaydet(takipMod() === 'egitmen' ? 'bireysel' : 'egitmen'); takipCiz(); konumGonder();
      A.bildir(takipMod() === 'egitmen' ? '👩‍🏫 Eğitmen modu: katılımcılar sizin slaytınızı izler' : '🧭 Bireysel mod: katılımcılar kendi hızında geçer');
    }
    else if (k === 'nasil') { var ns = $('#snNasil', KOK); ns.hidden = !ns.hidden; $('#snMenu', KOK).hidden = true; }
    else if (k === 'slaytgor') { S.slaytGor = !S.slaytGor; $('[data-sahne="ana"]', KOK).hidden = !S.slaytGor; ciz(); }
    else if (k === 'tahta') {
      var w = window.open(location.pathname + location.search + S.taban.replace('#/yonet/', '#/sunum/') + '/' + (S.i + 1), 'marifet-tahta', 'popup,width=1280,height=720');
      if (!w) A.bildir('Açılır pencere engellendi: tarayıcıda bu siteye izin verin.');
      $('#snMenu', KOK).hidden = true;
    }
    else if (k === 'yerine') {
      var yb = A.BLOK[S.blokId]; if (!yb || !onizleme()) return;
      if (!confirm(yb.sube + ' Şubesinin bu dersini ' + A.egtAd(yb.egitmen) + ' yerine siz mi yürütüyorsunuz?\n\nOnaylarsanız bu cihaz ' + yb.sube + ' Şubesinin tahtasını ve katılımcı ekranlarını yönetir. Derse girmiyorsanız İptal’e basın.')) return;
      S.yerine = true; try { localStorage.setItem(yerineAnahtar(), '1'); } catch (x) {}
      baglantiKur(); acikCiz(); durumCiz(); otoAc(); A.bildir(yb.sube + ' Şubesi: dersi siz yönetiyorsunuz');
    }
    else if (k === 'ders-ac') dersiAc(true);
    else if (k === 'ders-kapat') { if (!yetkili()) return; if (confirm('Ders katılımcılara kapatılsın mı? Katılımcı ekranları kilitlenir.') && A.acikYaz(S.blokId, false)) A.bildir('Ders katılımcılara kapatıldı'); acikCiz(); }
    else if (k === 'bilgi-acik') A.bildir('Bu ders katılımcılara açık');
    else if (/^tamam-/.test(k)) {
      if (!yetkili()) { A.bildir('Önizlemede işaretlenemez'); return; }
      var bit = A.durumBit(S.blokId), yeni;
      if (k === 'tamam-3') yeni = 3; else if (k === 'tamam-0') yeni = 0;
      else { var db = k === 'tamam-ders-1' ? 1 : 2; yeni = bit & db ? bit & ~db : bit | db; }
      if (A.durumYaz(S.blokId, yeni)) A.bildir(yeni > bit ? '✓ Tamamlandı olarak işaretlendi; tüm eğitmenler görecek' : 'İşaret geri alındı');
      ciz();
    }
  }
  function tamEkran() {
    var d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    (KOK.requestFullscreen || KOK.webkitRequestFullscreen || function () {}).call(KOK);
  }
  function kapatVeDon() { var d = S.donus; kapat(); if (location.hash === d) location.reload(); else location.hash = d; }
  function kapat() {
    if (!KOK) return;
    clearInterval(S.zt);
    try { if (S.kilit) S.kilit.release(); } catch (e) {} S.kilit = null;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    if (S.bag) { S.bag.kapat(); S.bag = null; }
    KOK.remove(); KOK = null; S.deste = null;
    document.body.classList.remove('sunum-acik'); document.body.removeAttribute('data-sn');
  }
  document.addEventListener('keydown', function (e) {
    if (!KOK || !S.deste) return;
    if (e.key === 'Enter' && e.target && e.target.id === 'etkKelime') { e.preventDefault(); var gb = $('[data-etk-gonder]', KOK); if (gb) gb.click(); return; }
    if (/input|textarea|select/i.test((e.target && e.target.tagName) || '') && e.key !== 'Escape') return;
    var k = e.key, dur = true;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown') git(S.i + 1);
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp') git(S.i - 1);
    else if (k === 'Home') git(0);
    else if (k === 'End') git(S.deste.length - 1);
    else if ((k === 'f' || k === 'F') && S.mod === 'sunum') tamEkran();
    else if ((k === 'b' || k === 'B' || k === '.') && S.mod === 'sunum') { var sy = $('.sn-siyah', KOK); sy.hidden = !sy.hidden; }
    else if (k === 'Escape') { var c = $('#snCekmece', KOK); if (c && !c.hidden) c.hidden = true; else if (S.mod === 'sunum' && !document.fullscreenElement) kapatVeDon(); else dur = false; }
    else dur = false;
    if (dur) { e.preventDefault(); e.stopImmediatePropagation(); }
    if (S.mod === 'sunum') kontrolGoster();
  }, true);
  document.addEventListener('mousemove', function () { if (KOK && S.mod === 'sunum') kontrolGoster(); });
  window.addEventListener('resize', function () { if (KOK) { olcekle(); notSigdir(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (KOK) $$('.sn-sahne', KOK).forEach(sigdir); });
  var dx = null, dy = null;
  document.addEventListener('touchstart', function (e) { if (KOK && S.mod === 'sunum') { dx = e.touches[0].clientX; dy = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!KOK || dx === null) return; var f = e.changedTouches[0].clientX - dx, fy = e.changedTouches[0].clientY - dy; dx = null;
    if (Math.abs(f) > 60 && Math.abs(f) > Math.abs(fy)) git(S.i + (f < 0 ? 1 : -1));
  }, { passive: true });

  /* =====================================================================
     BAŞLANGIÇ EKRANLARI: tahta (sunum) ve telefon (kılavuz)
     ===================================================================== */
  function kursDurumu() {
    return A.SUBELER.map(function (s) {
      var l = A.BLOKLAR.filter(function (b) { return b.sube === s; });
      var tam = l.filter(function (b) { return A.durumBit(b.id) === 3; }).length;
      var sira = l.filter(function (b) { return A.durumBit(b.id) !== 3; })[0];
      return '<div class="sk-sube"><div class="sk-sube-bas"><strong>' + s + ' Şubesi</strong><span>' + tam + '/' + l.length + '</span></div><div class="sk-cubuk"><i style="width:' + (l.length ? tam / l.length * 100 : 0) + '%"></i></div>' +
        '<small>' + (sira ? '▶ ' + esc(A.blokKisa(sira)) + ' · ' + esc(A.egtAd(sira.egitmen)) + ' · ' + esc(sira.gun) + ' ' + esc(sira.bas) : '🎉 Tüm dersler tamamlandı') + '</small></div>';
    }).join('');
  }
  function anaEkran(tur) {
    var slug = A.egitmen(); if (!slug) return false;
    var l = A.egitmenBloklari(slug); if (!l.length) return false;
    if (KOK) kapat();
    var sr = A.siradakiBlok(l), bugun = simdi().t;
    var gunler = []; l.forEach(function (b) { if (!gunler.some(function (g) { return g.tarih === b.tarih; })) gunler.push({ tarih: b.tarih, gun: b.gun }); });
    var hedef = tur === 'tahta' ? '#/sunum/' : '#/yonet/';
    function satir(b) {
      var ana = sr && b.id === sr.id;
      return '<a class="sa-satir' + (ana ? ' siradaki' : '') + (A.blokTamam(b.id) ? ' bitti' : '') + '" href="' + hedef + b.id + '"><span class="sa-saat">' + esc(b.bas) + '–' + esc(b.bit) + '</span>' +
        '<span class="sa-konu"><strong>' + esc(A.blokKisa(b)) + (b.toplam > 1 ? ' <small>' + b.sira + '/' + b.toplam + '</small>' : '') + '</strong><small>' + esc(b.sube) + ' Şubesi · ' + esc(b.konu) + '</small></span>' +
        '<span class="sa-git">' + (A.durumBit(b.id) === 3 ? '✓' : A.durumBit(b.id) ? '◐' : A.acikMi(b.id) ? '🟢' : (tur === 'tahta' ? '▶' : '›')) + '</span></a>';
    }
    var liste = gunler.map(function (g) {
      return '<div class="sa-gun"><div class="sa-gun-bas">' + esc(g.gun) + ' · ' + A.tarihYaz(g.tarih) + (g.tarih === bugun ? ' <b>BUGÜN</b>' : '') + '</div>' + l.filter(function (b) { return b.tarih === g.tarih; }).map(satir).join('') + '</div>';
    }).join('');
    var kilavuzUrl = new URL('index.html', location.href); kilavuzUrl.search = ''; kilavuzUrl.hash = '#/kilavuz';
    KOK = document.createElement('div');
    KOK.id = 'sunum'; KOK.className = 'sunum sn-ana sn-ana-' + tur; KOK.setAttribute('role', 'dialog');
    if (tur === 'tahta') {
      KOK.setAttribute('aria-label', 'Sunum ekranı');
      KOK.innerHTML = '<div class="sa-kapak"><section class="sa-sol"><i class="sa-serit"></i>' +
        '<div class="sa-no"><b>' + (sr ? esc(sr.sube) : '✓') + '</b><span>SUNUM EKRANI · AKILLI TAHTA</span></div>' +
        '<h1>' + esc(A.egtAd(slug)) + '</h1>' +
        (sr ? '<div class="sa-siradaki"><div class="sa-etiket">SIRADAKİ DERSİNİZ · ' + esc(A.blokEtiket(sr)).toLocaleUpperCase('tr') + '</div><h2>' + esc(sr.konu) + '</h2><p>' + esc(sr.sube) + ' Şubesi' + (sr.toplam > 1 ? ' · ' + sr.sira + '. blok / ' + sr.toplam : '') + ' · 90 dakika</p>' +
          '<a class="sa-baslat" href="#/sunum/' + sr.id + '">▶ Sunumu başlat</a></div>' : '<div class="sa-siradaki"><h2>Tüm dersleriniz tamamlandı.</h2></div>') +
        '<details class="sa-diger"><summary>Diğer derslerim (' + l.length + ')</summary>' + liste + '</details>' +
        '<div class="sa-alt"><button class="sa-kucuk" data-sa="tam">⛶ Tam ekran</button><a class="sa-kucuk" href="#/benim">🗂️ Hazırlık ve program</a><a class="sa-kucuk" href="#/egitmen-sec">👤 Siz değil misiniz? Eğitmen değiştir</a><button class="sa-kucuk" data-sa="cikis">Çıkış</button></div></section>' +
        '<aside class="sa-sag"><img class="sa-l-marifet" src="assets/logo/marifet.png" alt="MARİFET"><img class="sa-l-meb" src="assets/logo/meb-dogm.png" alt="MEB Din Öğretimi Genel Müdürlüğü">' +
        '<div class="sa-qr"><div class="sa-etiket">KILAVUZ TELEFONUNUZDA</div>' + A.qrSvg(kilavuzUrl.href) + '<p>Telefonunuzla okutun; giriş yapıp <strong>📱 Kılavuz</strong>’u seçin. Telefonda İleri dedikçe tahta ilerler.</p></div></aside></div>';
    } else {
      KOK.setAttribute('aria-label', 'Kılavuz');
      KOK.innerHTML = '<header class="sn-ust"><div class="sn-ust-sol"><img src="assets/logo/marifet-koyu.png" alt="MARİFET"><div><strong>Kılavuz · ' + esc(A.egtAd(slug)) + '</strong><small>Yalnız siz görürsünüz</small></div></div>' +
        '<div class="sn-ust-sag"><a class="sn-btn" href="#/benim" title="Hazırlık ve program">🗂️ Hazırlık</a><button class="sn-btn" data-sa="cikis">Çıkış</button></div></header>' +
        '<main class="sk-govde">' +
        (sr ? '<section class="sk-siradaki"><div class="sa-etiket">SIRADAKİ DERSİNİZ</div><h1>' + esc(sr.konu) + '</h1><p>' + esc(A.blokEtiket(sr)) + ' · <strong>' + esc(sr.sube) + ' Şubesi</strong>' + (sr.toplam > 1 ? ' · ' + sr.sira + '. blok / ' + sr.toplam : '') + '</p>' +
          '<a class="sa-baslat" href="#/yonet/' + sr.id + '">📱 Kılavuzu aç ve dersi yönet</a>' +
          '<p class="sk-ipucu">Akıllı tahtada siteye girip <strong>📽️ Sunum</strong>’u seçin; telefonunuz tahtayla kendiliğinden eşleşir. Katılımcılar dersi, kılavuzda <strong>▶ Dersi başlat</strong>’a bastığınızda görür (ders saatinde sunumu ilerletince kendiliğinden açılır).</p></section>' : '<section class="sk-siradaki"><h1>Tüm dersleriniz tamamlandı.</h1></section>') +
        '<section class="sk-durum"><div class="sa-etiket">KURS DURUMU · ŞUBELER</div>' + kursDurumu() + '<a class="sk-tumu" href="#/ilerleme">Ayrıntılı ilerleme tablosu →</a></section>' +
        '<section class="sk-liste"><div class="sa-etiket">TÜM DERSLERİM</div>' + liste + '</section></main>';
    }
    document.body.appendChild(KOK);
    document.body.classList.add('sunum-acik'); document.body.setAttribute('data-sn', 'ana-' + tur);
    KOK.addEventListener('click', function (e) {
      var b = e.target.closest('[data-sa]'); if (!b) return;
      var k = b.getAttribute('data-sa');
      if (k === 'tam') tamEkran();
      else if (k === 'cikis') { A.cikis(); kapat(); location.hash = '#/'; location.reload(); }
    });
    S.deste = null; S.mod = 'ana-' + tur;
    document.title = (tur === 'tahta' ? 'Sunum Ekranı · ' : 'Kılavuz · ') + A.egtAd(slug);
    try { var ak = $('.sa-satir.siradaki', KOK); if (ak && tur !== 'tahta') ak.scrollIntoView({ block: 'nearest' }); } catch (e) {}
    return true;
  }

  /* =====================================================================
     DIŞA AÇIK
     ===================================================================== */
  window.MarifetSunum = {
    desteAl: function () { return S.deste; }, // test ve denetim için (salt okunur kullanım)
    ac: function (api, p) {
      A = api;
      var mod = A.KAT ? 'canli' : (p[0] === 'sunum' ? 'sunum' : (p[0] === 'canli' ? 'canli' : 'yonet'));
      var deste, anahtar, taban, ad, altAd, tarih = '', basla = 0, donus, qr;
      var yol = '#/' + mod + '/';
      // Ders, şubenin açık bloğundaysa herkes aynı odada buluşsun: eğitmen dersi "Gün" sayfasından, katılımcı kendi
      // sayfasından açsa bile ikisi de o bloğun sunumuna gider (aksi hâlde farklı odalara bağlanıp birbirini görmezler).
      if (p[1] === 'd' && !(mod === 'canli' && odaEk())) {
        var hb = acikBlokBul(p[2]);
        if (hb) { location.replace(yol + hb.id + '/' + p[2]); return true; }
      }
      if (p[1] === 'd') {
        var s = A.dersAl(p[2]); if (!s) return false;
        var ek = odaEk(); // tek ders sunumu: her eğitmenin kendi odası (aynı dersi aynı anda anlatan eğitmenler karışmaz)
        deste = tekDersDestesi(s); anahtar = 'ders:' + s.id + (ek ? '|' + ek : ''); taban = yol + 'd/' + s.id; qr = canliUrl('d/' + s.id, '', ek);
        ad = s.baslik; altAd = (A.MOD[s.modul] ? A.MOD[s.modul].kisa : '') + (s.gun ? ' · ' + s.gun + '. Gün' : '');
        donus = s.gun ? '#/gun/' + s.gun + '/' + s.id : '#/ders/' + s.id;
        if (/^\d+$/.test(p[3] || '')) basla = +p[3] - 1;
      } else {
        var b = A.BLOK[p[1]]; if (!b) return false;
        deste = blokDestesi(b); anahtar = 'blok:' + b.id; taban = yol + b.id; qr = canliUrl(b.id, b.sube); S.blokIdYeni = b.id;
        ad = b.konu; altAd = b.sube + ' Şubesi · ' + A.blokEtiket(b) + ' · ' + A.egtAd(b.egitmen); tarih = b.tarih;
        donus = A.KAT ? '#/sube/' + b.sube + '/' + b.id : (mod === 'sunum' && A.cihaz() === 'tahta' ? '#/tahta' : mod === 'yonet' && A.cihaz() === 'kilavuz' ? '#/kilavuz' : (b.egitmen === A.egitmen() ? '#/benim/' + b.id : '#/blok/' + b.id));
        if (/^\d+$/.test(p[2] || '')) basla = +p[2] - 1;
        else if (p[2]) deste.forEach(function (x, i) { if (x.dersBas === p[2] && !basla) basla = i; });
      }
      var ayni = S.deste && S.anahtar === anahtar && S.mod === mod && KOK;
      S.taban = taban; S.donus = donus;
      if (ayni) { git(basla, false); return true; }
      if (KOK) kapat();
      S.yerine = false;
      S.mod = mod; S.anahtar = anahtar; S.ad = ad; S.altAd = altAd; S.tarih = tarih; S.qrUrl = qr; S.blokId = p[1] === 'd' ? null : S.blokIdYeni;
      S.deste = deste; S.i = Math.max(0, Math.min(deste.length - 1, basla));
      S.sonZ = {}; S.sonYerel = 0; S.sonCevap = 0; S.tahtaGor = 0; S.yonetGor = 0; S.canliGor = 0; S.canliI = S.i; S.takip = false; S.ilkKonum = 0; S.acilis = Date.now(); S.ag = { ag: false };
      S.kilitli = mod === 'canli' && !!S.blokId && !blokAcik();
      // Kılavuz (yönet) açıldığı slayttan başlar ve tahtayı kendine uydurur; tahtanın eski konumuna atlamaz
      if (mod === 'yonet') S.sonYerel = Date.now();
      kur();
      baglantiKur();
      otoAc();
      document.title = (mod === 'sunum' ? 'Sunum · ' : mod === 'yonet' ? 'Ders Yönetimi · ' : 'Canlı Ders · ') + ad;
      return true;
    },
    ana: function (api, tur) { A = api; return anaEkran(tur); },
    durumDegisti: function () {
      if (!KOK) return;
      if (/^ana-/.test(S.mod)) { var y = (($('.sk-govde', KOK) || KOK).scrollTop); anaEkran(S.mod.slice(4)); var g = $('.sk-govde', KOK) || KOK; g.scrollTop = y; }
      else if (S.mod === 'yonet') { var nt = $('#snNot', KOK), sy = nt ? nt.scrollTop : 0; ciz(); if (nt) $('#snNot', KOK).scrollTop = sy; }
      else if (S.mod === 'sunum') acikCiz();
      else if (S.mod === 'canli' && S.blokId) {
        var kl = !blokAcik();
        if (kl !== !!S.kilitli) { S.kilitli = kl; if (!kl) { S.acilis = Date.now(); S.ilkKonum = 0; if (S.canliGor && !S.sonYerel) S.i = S.canliI; } ciz(); if (!kl) A.bildir('▶ Ders başladı'); }
      }
    },
    kapat: kapat,
    _deste: function () { return S.deste; }
  };
})();
