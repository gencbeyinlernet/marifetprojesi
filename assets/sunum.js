/* MARİFET ders sunumu
   - Tahta görünümü (#/sunum/<blok>): akıllı tahta / projeksiyon için tam ekran slaytlar
   - Sunucu görünümü (#/sunucu/<blok>): eğitmenin ekranı; o anki ve sıradaki slayt, konuşma metni, plan saati, süre
   - İki pencere aynı bilgisayarda BroadcastChannel (yoksa localStorage) ile eş zamanlı ilerler.
   Slaytlar MARİFET slayt şablonunun (1600×900) birebir HTML karşılığıdır; ekrana göre ölçeklenir. */
(function () {
  'use strict';
  var A = null;
  var W = 1600, H = 900;
  var RENK = ['#7FD3E0', '#F2C14E', '#9BE39B', '#F59B8C', '#C7A8F5'];
  var S = { deste: null, i: 0, anahtar: '', mod: '', donus: '#/', kanal: null, kimlik: Math.random().toString(36).slice(2), sayac: { bas: 0, birikmis: 0, calisiyor: false }, zt: null };
  var KOK = null;

  function esc(s) { return A.esc(s); }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }

  /* ---------- Katılımcıya gösterilecek içerik (tahtada eğitmen notu yok) ---------- */
  function katD(s) { var d = A.K.katilimci && A.K.katilimci.dersler; return (d && d[s.id]) || {}; }
  function adimlar(s) { return katD(s).adimlar || s.adimlar || []; }
  function istemler(s) { var g = katD(s).gizliIstem || []; return (s.istemler || []).filter(function (p, i) { return g.indexOf(i) < 0 && !p.kod; }); }
  function urun(s) { return katD(s).urun || s.urun || ''; }
  function ekMetin(s) { return katD(s).ek || s.ek || ''; }
  function aralik(t) { var m = String(t).match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : null; }
  function modNo(m) { var n = String(m || '').match(/\d+/); return n ? (n[0].length < 2 ? '0' : '') + n[0] : '00'; }
  function duz(html) { var d = document.createElement('div'); d.innerHTML = html; return (d.textContent || '').trim(); }
  function kisalt(t, n) { t = duz(t); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; }
  function aracAd(k) { var a = A.K.araclar[k]; return a ? a.ad : k; }
  function istemRenkli(metin) {
    var i = 0;
    return esc(metin).replace(/\[([^\]\n]{1,90})\]/g, function (m) { return '<span style="color:' + RENK[(i++) % RENK.length] + '">' + m + '</span>'; });
  }
  function logolar(koyu) {
    return '<img class="sl-l-marifet" src="assets/logo/' + (koyu ? 'marifet-koyu' : 'marifet') + '.png" alt="MARİFET">' +
      '<img class="sl-l-meb" src="assets/logo/' + (koyu ? 'meb-dogm-koyu' : 'meb-dogm') + '.png" alt="MEB Din Öğretimi Genel Müdürlüğü">';
  }

  /* ---------- Slayt şablonları ---------- */
  function sKapak(o) {
    return '<div class="sl sl-kapak"><i class="sl-serit-ust"></i><div class="slk-sol">' +
      '<div class="slk-no"><b>' + esc(o.no) + '</b><span>' + esc(o.kategori) + '</span></div>' +
      '<h1 data-sigdir="44">' + esc(o.baslik) + '</h1><p class="slk-alt">' + esc(o.alt) + '</p><i class="slk-cizgi"></i>' +
      (o.egitmen ? '<div class="slk-etiket">EĞİTMEN</div><div class="slk-ad">' + esc(o.egitmen) + '</div>' : '') +
      (o.bilgi ? '<div class="slk-bilgi">' + esc(o.bilgi) + '</div>' : '') +
      '</div><div class="slk-sag">' + logolar(false) + '</div></div>';
  }
  function acik(ic, o) { // açık zeminli içerik slaytı (şablon slayt 2, 4–9)
    return '<div class="sl sl-acik ' + (o.sinif || '') + '"><i class="sl-serit-ust"></i>' +
      '<div class="sl-bas">' + (o.etiket ? '<div class="sl-etiket">' + esc(o.etiket) + '</div>' : '') + '<h2 data-sigdir="34">' + esc(o.baslik) + '</h2>' +
      (o.alt ? '<p class="sl-altbaslik">' + esc(o.alt) + '</p>' : '') + '</div>' +
      '<div class="sl-govde">' + ic + '</div>' +
      '<div class="sl-alt"><img src="assets/logo/marifet.png" alt="MARİFET"><span>' + esc(o.alt_bilgi || '') + '</span><b class="sl-sayfa"></b><img class="sl-alt-meb" src="assets/logo/meb-dogm.png" alt="MEB"></div></div>';
  }
  function sBolum(o) { // lacivert konu ayırıcı (şablon slayt 3)
    return '<div class="sl sl-koyu sl-bolum"><i class="slb-kare"></i><i class="slb-daire"></i>' +
      '<div class="slb-ic"><b class="slb-no">' + esc(o.no) + '</b><h1 data-sigdir="48">' + esc(o.baslik) + '</h1><p>' + esc(o.alt) + '</p></div>' +
      '<div class="sl-koyu-alt">' + logolar(true) + '</div><i class="sl-serit-alt"></i></div>';
  }
  function sKapanis(o) { // şablon slayt 10
    return '<div class="sl sl-koyu sl-kapanis"><i class="slb-kare"></i><i class="slb-daire"></i><div class="slc-ic">' +
      '<div class="sl-etiket">' + esc(o.etiket) + '</div><h1>Teşekkürler!</h1><div class="slc-kutular">' +
      '<div class="slc-kutu"><div class="sl-etiket">GÖREV</div><p data-sigdir="18">' + esc(o.gorev) + '</p></div>' +
      '<div class="slc-kutu"><div class="sl-etiket">' + esc(o.sonrakiEtiket) + '</div><p data-sigdir="18">' + esc(o.sonraki) + '</p></div></div></div>' +
      '<div class="sl-koyu-alt">' + logolar(true) + '</div></div>';
  }
  function satirlar(liste) { // şablon slayt 2: numaralı satır kartları
    return '<div class="sl-satirlar" data-sigdir="16">' + liste.map(function (r, i) {
      return '<div class="sl-satir"><b>' + (i < 9 ? '0' : '') + (i + 1) + '</b><div><strong>' + esc(r[0]) + '</strong>' + (r[1] ? '<small>' + esc(r[1]) + '</small>' : '') + '</div>' + (r[2] ? '<span>' + esc(r[2]) + '</span>' : '') + '</div>';
    }).join('') + '</div>';
  }
  function yanPanel(alanlar) { // şablon slayt 8: ARAÇ / SÜRE / ÇIKTI paneli
    return '<aside class="sl-panel sl-kol">' + alanlar.filter(function (a) { return a[1]; }).map(function (a) {
      return '<div class="slp-alan"><div class="sl-etiket">' + esc(a[0]) + '</div><div class="slp-deger ' + (a[2] || '') + '"' + (String(a[1]).length > 18 ? ' data-sigdir="15"' : '') + '>' + esc(a[1]) + '</div></div>';
    }).join('') + '</aside>';
  }

  /* ---------- Desteyi kur ---------- */
  function dersDestesi(s, c) {
    // c: { no: '01', olcek, basDk (gün içi dakika) | null, altBilgi, blokMu }
    var sl = [], olc = c.olcek || 1, sure = c.sure;
    var konus = (A.K.konusma || {})[s.id] || [];
    var akis = s.akis || [];
    function saat(a, b) { return c.basDk == null ? '' : A.dkYaz(c.basDk + a) + '–' + A.dkYaz(c.basDk + b); }
    function plan(a, b) { return c.basDk == null ? null : { bas: c.basDk + a, bit: c.basDk + b }; }
    var asamalar = akis.map(function (r) { var x = aralik(r[0]) || [0, 0]; return { r: r, a: Math.round(x[0] * olc), b: Math.round(x[1] * olc) }; });
    // uygulama aşaması: ilk aşama dışındaki en uzun aşama
    var uyg = 0, enUzun = -1;
    asamalar.forEach(function (x, i) { var d = x.b - x.a; if (i > 0 && d > enUzun) { enUzun = d; uyg = i; } });
    if (asamalar.length === 1) uyg = 0;
    var ab = c.altBilgi;
    var notlar = (s.notlar || []).map(function (n) { return '▸ ' + duz(n); });

    sl.push({ baslik: s.baslik, plan: plan(0, sure), html: sBolum({ no: c.no, baslik: s.baslik, alt: (c.basDk != null ? saat(0, sure) + ' · ' : '') + sure + ' dakika' }),
      not: ['ℹ ' + duz(s.ozet)].concat(notlar.length ? ['— Eğitmen notları —'].concat(notlar) : []) });
    sl.push({ baslik: 'Kazanımlar', plan: plan(0, asamalar[0] ? asamalar[0].b : sure),
      html: acik('<div class="sl-iki"><div class="sl-kol"><ul class="sl-madde" data-sigdir="18">' + s.kazanimlar.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>' +
        (urun(s) ? '<aside class="sl-ipucu sl-kol"><div class="sl-etiket">ÜRÜNÜMÜZ</div><p data-sigdir="15">' + esc(duz(urun(s))) + '</p></aside>' : '') + '</div>',
        { etiket: 'BU DERSTE', baslik: 'Neler öğreneceğiz?', alt: s.baslik, alt_bilgi: ab }),
      not: ['▸ Kazanımları kısaca okuyun; dersin sonunda ortaya çıkacak ürünü gösterin.'] });
    if (asamalar.length) {
      sl.push({ baslik: 'Ders akışı', plan: plan(0, sure),
        html: acik('<div class="sl-adimlar">' + asamalar.map(function (x, i) {
          return (i ? '<i class="sl-ok">➜</i>' : '') + '<div class="sl-adim sl-kol"><b class="' + (i % 2 ? 'teal' : '') + '">' + (i + 1) + '</b><strong data-sigdir="15">' + esc(duz(x.r[1])) + '</strong><small>' + x.a + '–' + x.b + '. dk' + (c.basDk != null ? '<br>' + saat(x.a, x.b) : '') + '</small></div>';
        }).join('') + '</div>', { etiket: 'DERS AKIŞI · ' + sure + ' DAKİKA', baslik: s.kisa ? kisalt(s.baslik, 70) : s.baslik, alt_bilgi: ab, sinif: 'sl-akis' }),
        not: asamalar.map(function (x, i) { return '▸ ' + (i + 1) + '. ' + duz(x.r[1]) + ' (' + x.a + '–' + x.b + '. dk): ' + duz(x.r[2] || ''); }) });
    }
    asamalar.forEach(function (x, i) {
      var panel = [['SÜRE', (x.b - x.a) + ' dk', 'buyuk'], ['SAAT', saat(x.a, x.b)]];
      if (i === uyg && (s.araclar || []).length) panel.push(['ARAÇ', s.araclar.slice(0, 3).map(aracAd).join(' · ')]);
      sl.push({ baslik: (i + 1) + '. ' + duz(x.r[1]), plan: plan(x.a, x.b),
        html: acik('<div class="sl-iki"><div class="sl-asama sl-kol"><b class="sl-asama-no">' + (i + 1) + '</b><div class="sl-asama-ic"><p data-sigdir="18">' + (x.r[2] || '') + '</p>' +
          (i === uyg && adimlar(s).length ? '<div class="sl-asama-sonra">▶ Uygulama adımları ve hazır istemler sonraki slaytlarda · katılımcı sayfanızda da var</div>' : '') + '</div></div>' + yanPanel(panel) + '</div>',
          { etiket: 'AŞAMA ' + (i + 1) + ' / ' + asamalar.length + ' · ' + x.a + '–' + x.b + '. DAKİKA', baslik: duz(x.r[1]), alt_bilgi: ab }),
        not: konus[i] && konus[i].length ? konus[i] : ['(Bu aşama için konuşma metni yok.) ' + duz(x.r[2] || '')] });
      if (i !== uyg) return;
      // Uygulama: adımlar, materyal ve hazır istemler bu aşamanın içindedir
      var adm = adimlar(s), sayfaS = Math.ceil(adm.length / 5), boy = Math.ceil(adm.length / Math.max(1, sayfaS));
      for (var k = 0; k < adm.length; k += boy) {
        var parca = adm.slice(k, k + boy);
        sl.push({ baslik: 'Uygulama adımları' + (sayfaS > 1 ? ' (' + (k / boy + 1) + ')' : ''), plan: plan(x.a, x.b),
          html: acik('<div class="sl-iki"><div class="sl-kol"><ol class="sl-uyg" data-sigdir="15">' + parca.map(function (a, j) { return '<li><b>' + (k + j + 1) + '</b><span>' + a + '</span></li>'; }).join('') + '</ol></div>' +
            yanPanel([['ARAÇ', (s.araclar || []).slice(0, 3).map(aracAd).join(' · ')], ['SÜRE', (x.b - x.a) + ' dk', 'buyuk'], ['ÇIKTI', kisalt(urun(s), 140)]]) + '</div>',
            { etiket: 'UYGULAMA' + (sayfaS > 1 ? ' · ' + (k / boy + 1) + '/' + sayfaS : ''), baslik: 'Yapacaklarımız', alt_bilgi: ab }),
          not: ['▸ Adımları birlikte okuyun, ilk adımı ekranda gösterin; sonra dolaşarak destek verin.'].concat((s.adimlar && s.adimlar !== adm) ? ['— Eğitmen kılavuzundaki adımlar —'].concat(s.adimlar.map(duz)) : []) });
      }
      if (ekMetin(s)) sl.push({ baslik: 'Materyal', plan: plan(x.a, x.b), html: acik('<div class="sl-materyal" data-sigdir="13">' + ekMetin(s) + '</div>', { etiket: 'MATERYAL', baslik: 'Çalışma metni', alt_bilgi: ab }),
        not: ['▸ Metin katılımcı sayfasında da var; kursiyerler kendi ekranlarından okuyabilir.'] });
      istemler(s).forEach(function (p, j, tum) {
        sl.push({ baslik: '💬 ' + p.baslik, plan: plan(x.a, x.b), kopya: p.metin,
          html: acik('<div class="sl-istem sl-kol"><div class="sli-bas"><i></i><i></i><i></i><span>' + esc(p.arac || '') + '</span></div><pre data-sigdir="13"' + (p.metin.length > 700 ? ' class="iki-sutun"' : '') + '>' + istemRenkli(p.metin) + '</pre></div>' +
            '<p class="sl-istem-not">Köşeli parantezleri kendi bilgilerinizle değiştirin · İstemi katılımcı sayfasından kopyalayın</p>',
            { etiket: 'HAZIR İSTEM' + (tum.length > 1 ? ' · ' + (j + 1) + '/' + tum.length : ''), baslik: p.baslik, alt_bilgi: ab, sinif: 'sl-istem-sl' }),
          not: p.not ? ['▸ ' + duz(p.not)] : ['▸ İstemi yüksek sesle okuyun; köşeli parantezleri birlikte doldurun.'] });
      });
    });
    if ((s.sorular || []).length) {
      sl.push({ baslik: 'Ders sonu soruları', plan: plan(asamalar.length ? asamalar[asamalar.length - 1].a : 0, sure),
        html: acik(satirlar(s.sorular.map(function (q) { return [duz(q[0])]; })), { etiket: 'KENDİNİZİ YOKLAYIN', baslik: 'Ders sonu soruları', alt_bilgi: ab, sinif: 'sl-sorular' }),
        not: ['— Cevaplar —'].concat(s.sorular.map(function (q, i) { return '▸ ' + (i + 1) + '. ' + duz(q[1] || ''); })) });
    }
    return sl;
  }

  function blokDestesi(b) {
    var sl = [], ab = b.sube + ' Şubesi · ' + A.blokKisa(b) + ' · ' + A.egtAd(b.egitmen);
    var bas = A.sDk(b.bas);
    var dersler = b.dersler.map(A.dersAl).filter(Boolean);
    sl.push({ baslik: 'Kapak', plan: { bas: bas, bit: bas + 5 },
      html: sKapak({ no: modNo(b.modul === 'M4O' ? 'M4' : b.modul), kategori: b.sube + ' ŞUBESİ', baslik: b.konu,
        alt: '2 ders saati · 90 dakika' + (b.toplam > 1 ? ' · ' + b.sira + '. blok / ' + b.toplam : ''), egitmen: A.egtAd(b.egitmen), bilgi: A.blokEtiket(b) }),
      not: kapakNotu(b) });
    if (!A.KAT) {
      var u = A.katilimciUrl(b.sube).replace(/#.*$/, '') + '#/sube/' + b.sube + '/' + b.id;
      sl.push({ baslik: 'Katılımcı sayfası (QR)', plan: { bas: bas, bit: bas + 3 },
        html: acik('<div class="sl-iki"><div class="sl-qr-metin sl-kol"><ul class="sl-madde"><li>Telefonunuzun kamerasıyla QR kodu okutun.</li><li>Bu bloğun dersleri, hazır istemleri ve dosyaları sayfanızda açılır.</li><li>İstemleri tahtadan yazmayın; sayfanızdan <strong>Kopyala</strong> ile alın.</li></ul><p class="sl-url">' + esc(u) + '</p></div><div class="sl-qr">' + A.qrSvg(u) + '</div></div>',
          { etiket: 'KATILIMCI SAYFASI', baslik: 'Dersi telefonunuzdan takip edin', alt_bilgi: ab }),
        not: ['▸ Herkes sayfayı açana kadar bekleyin (1–2 dk). Açamayan olursa bağlantıyı Padlet’e yapıştırın.'] });
    }
    sl.push({ baslik: 'Gündem', plan: { bas: bas, bit: A.sDk(b.bit) },
      html: acik(satirlar(dersler.map(function (s, i) {
        return [s.baslik, (s.akis || []).map(function (r) { return duz(r[1]); }).join(' · '), A.dkYaz(bas + i * 45) + '–' + A.dkYaz(bas + (i + 1) * 45)];
      }).concat([['Kapanış ve sonraki adım', 'Ürünlerin paylaşımı, sorular', '']])), { etiket: 'KONU BAŞLIKLARI', baslik: 'Bu blokta neler var?', alt_bilgi: ab }),
      not: ['Bugün iki dersimiz var: ' + dersler.map(function (s) { return s.baslik; }).join(' ve ') + '.', '▸ Her ders 45 dakika; aralarda kısa toparlama yapın.'] });
    dersler.forEach(function (s, i) {
      var d = dersDestesi(s, { no: (i < 9 ? '0' : '') + (i + 1), olcek: 45 / (s.dk || 50), sure: 45, basDk: bas + i * 45, altBilgi: ab });
      d[0].dersBas = s.id;
      sl = sl.concat(d);
    });
    var sn = b.subeSonraki;
    sl.push({ baslik: 'Kapanış', plan: { bas: A.sDk(b.bit) - 5, bit: A.sDk(b.bit) },
      html: sKapanis({ etiket: (b.son ? 'KURS' : 'BLOK') + ' TAMAMLANDI · ' + A.blokKisa(b).toLocaleUpperCase('tr'),
        gorev: kisalt(urun(dersler[dersler.length - 1] || {}) || 'Ürünlerinizi Padlet’e yükleyin.', 190),
        sonrakiEtiket: sn ? 'SONRAKİ DERS' : 'SONRAKİ ADIM',
        sonraki: sn ? A.blokKisa(sn) + ' · ' + A.egtAd(sn.egitmen) + ' · ' + A.blokEtiket(sn) : 'Ölçme-değerlendirme sınavı ve Kurs Belgesi (tarih kurs yönetimince duyurulur)' }),
      not: ['▸ Ürünlerin Padlet’e yüklendiğini kontrol edin.', sn ? 'Sonraki ders: ' + A.blokKisa(sn) + ' – ' + A.egtAd(sn.egitmen) + ' (' + A.blokEtiket(sn) + ').' : 'Bu, şubenin son dersi: eylem planlarını toplayın, sınav ve Kurs Belgesi bilgisini verin.', '▸ Bloğu kılavuzda “Tamamlandı” olarak işaretleyin.'] });
    return sl;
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
    if (b.son) n.push('▸ Bu, şubenin son dersi: kapanışta sınav ve Kurs Belgesi bilgisini verin.');
    return n;
  }
  function tekDersDestesi(s) {
    var md = A.MOD[s.modul] || { id: s.modul, kisa: '' };
    var ab = md.id + ' · ' + md.kisa;
    var sure = s.dk || (s.sure || 1) * 50;
    var sl = [{ baslik: 'Kapak', html: sKapak({ no: modNo(s.modul), kategori: s.gun ? s.gun + '. GÜN · ' + A.dersNo(s) + '. DERS' : md.id + ' · ÇİZELGEYE ÖZEL DERS', baslik: s.baslik, alt: md.kisa + ' · ' + sure + ' dakika', egitmen: A.KAT ? '' : (A.egitmen() ? A.egtAd(A.egitmen()) : '') }), not: ['ℹ ' + duz(s.ozet)] }];
    sl = sl.concat(dersDestesi(s, { no: '01', olcek: 1, sure: sure, basDk: null, altBilgi: ab }).slice(1));
    var son = null;
    if (s.gun) { var t = A.TUM_SAATLER, k = t.indexOf(s); son = t[k + 1] || null; }
    sl.push({ baslik: 'Kapanış', html: sKapanis({ etiket: 'DERS TAMAMLANDI', gorev: kisalt(urun(s) || 'Ürünlerinizi Padlet’e yükleyin.', 190), sonrakiEtiket: 'SONRAKİ DERS', sonraki: son ? son.gun + '. Gün · ' + A.dersNo(son) + '. ders · ' + son.baslik : '—' }), not: ['▸ Ürünlerin Padlet’e yüklendiğini kontrol edin.'] });
    return sl;
  }

  /* ---------- Görünüm ---------- */
  function tuval(html, sinif) { return '<div class="sn-sahne ' + (sinif || '') + '"><div class="sn-tuval">' + html + '</div></div>'; }
  function olcekle() {
    if (!KOK) return;
    $$('.sn-sahne', KOK).forEach(function (sh) {
      var t = $('.sn-tuval', sh); if (!t) return;
      var k = Math.min(sh.clientWidth / W, sh.clientHeight / H);
      t.style.transform = 'translate(' + Math.max(0, (sh.clientWidth - W * k) / 2) + 'px,' + Math.max(0, (sh.clientHeight - H * k) / 2) + 'px) scale(' + k + ')';
    });
  }
  function sigdir(kap) { // taşan metni slayta sığana kadar küçült
    $$('[data-sigdir]', kap).forEach(function (el) {
      var min = +el.getAttribute('data-sigdir') || 14, fs = parseFloat(getComputedStyle(el).fontSize), n = 0;
      var kutu = el.closest('.sl-kol') || el.closest('.sl-govde') || el.closest('.slk-sol') || el.closest('.slc-kutu') || el.closest('.slb-ic') || el;
      function tasiyor() { return el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2 || kutu.scrollHeight > kutu.clientHeight + 2 || kutu.scrollWidth > kutu.clientWidth + 2; }
      while (tasiyor() && fs > min && n++ < 60) { fs -= 1; el.style.fontSize = fs + 'px'; }
    });
  }
  function slaytHtml(i) {
    var s = S.deste[i]; if (!s) return '';
    return s.html.replace('<b class="sl-sayfa"></b>', '<b class="sl-sayfa">' + (i + 1) + ' / ' + S.deste.length + '</b>');
  }
  function ciz() {
    if (!KOK || !S.deste) return;
    var i = S.i, s = S.deste[i];
    var ana = $('[data-sahne="ana"]', KOK);
    ana.innerHTML = tuval(slaytHtml(i));
    if (S.mod === 'sunucu') {
      $('[data-sahne="sonraki"]', KOK).innerHTML = S.deste[i + 1] ? tuval(slaytHtml(i + 1)) : '<div class="sn-bos">Sunumun sonu</div>';
      $('#snNot').innerHTML = (s.not || []).map(function (x) {
        if (/^—.*—$/.test(x)) return '<h4>' + esc(x.replace(/—/g, '').trim()) + '</h4>';
        if (/^ℹ /.test(x)) return '<p class="sn-bilgi">' + esc(x.slice(2)) + '</p>';
        return /^▸/.test(x) ? '<p class="sn-eylem">' + esc(x) + '</p>' : '<p class="sn-soz">“' + esc(x) + '”</p>';
      }).join('') || '<p class="sn-bos">Bu slayt için not yok.</p>';
      $('#snBaslik').textContent = s.baslik;
      $('#snSec').value = String(i);
      planCiz();
    }
    $$('.sn-sayac-yazi', KOK).forEach(function (e) { e.textContent = (i + 1) + ' / ' + S.deste.length; });
    $$('[data-sn="geri"]', KOK).forEach(function (b) { b.disabled = i === 0; });
    $$('[data-sn="ileri"]', KOK).forEach(function (b) { b.disabled = i === S.deste.length - 1; });
    var kp = $('[data-sn="kopya"]', KOK); if (kp) kp.hidden = !s.kopya;
    olcekle();
    $$('.sn-sahne', KOK).forEach(sigdir);
    try { history.replaceState(null, '', location.pathname + location.search + S.taban + '/' + (i + 1)); } catch (e) {}
  }
  function git(i, uzaktan) {
    if (!S.deste) return;
    i = Math.max(0, Math.min(S.deste.length - 1, i));
    if (i === S.i && KOK && $('.sn-tuval', KOK)) return;
    S.i = i; ciz();
    if (!uzaktan) yayinla();
  }
  function simdi() { var d = new Date(); return { t: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), dk: d.getHours() * 60 + d.getMinutes(), sn: d.getSeconds() }; }
  function planCiz() {
    var el = $('#snPlan'); if (!el || !S.deste) return;
    var s = S.deste[S.i], n = simdi(), h = '<span class="sn-saat">🕘 ' + A.dkYaz(n.dk) + '</span>';
    if (s.plan) {
      h += '<span>Plan: <strong>' + A.dkYaz(s.plan.bas) + '–' + A.dkYaz(s.plan.bit) + '</strong></span>';
      if (S.tarih === n.t) {
        if (n.dk > s.plan.bit) h += '<span class="sn-gec">⚠ ' + (n.dk - s.plan.bit) + ' dk geride</span>';
        else if (n.dk >= s.plan.bas) h += '<span class="sn-iyi">✓ zamanında · ' + (s.plan.bit - n.dk) + ' dk kaldı</span>';
        else h += '<span>' + (s.plan.bas - n.dk) + ' dk sonra</span>';
      }
    }
    var z = S.sayac, gecen = Math.floor((z.birikmis + (z.calisiyor ? Date.now() - z.bas : 0)) / 1000);
    h += '<span class="sn-gecen">⏱ ' + ('0' + Math.floor(gecen / 60)).slice(-2) + ':' + ('0' + gecen % 60).slice(-2) + '</span>';
    el.innerHTML = h;
    var zb = $('[data-sn="sayac"]', KOK); if (zb) zb.textContent = z.calisiyor ? '⏸ Durdur' : (gecen ? '▶ Devam' : '▶ Süreyi başlat');
  }

  /* ---------- Eş zamanlama (aynı bilgisayardaki pencereler) ---------- */
  function yayinla(istek) {
    var m = { anahtar: S.anahtar, i: S.i, kimlik: S.kimlik, istek: !!istek, t: Date.now() };
    try { if (S.kanal) S.kanal.postMessage(m); } catch (e) {}
    try { localStorage.setItem('marifet-sunum', JSON.stringify(m)); } catch (e) {}
  }
  function al(m) {
    if (!m || !S.deste || m.kimlik === S.kimlik || m.anahtar !== S.anahtar) return;
    if (m.istek) { if (S.mod === 'sunucu') yayinla(); return; }
    if (typeof m.i === 'number' && m.i !== S.i) git(m.i, true);
  }
  try { S.kanal = new BroadcastChannel('marifet-sunum'); S.kanal.onmessage = function (e) { al(e.data); }; } catch (e) { S.kanal = null; }
  window.addEventListener('storage', function (e) { if (e.key === 'marifet-sunum' && e.newValue) { try { al(JSON.parse(e.newValue)); } catch (x) {} } });

  /* ---------- Aç / kapat ---------- */
  function kur() {
    if (KOK) KOK.remove();
    KOK = document.createElement('div');
    KOK.id = 'sunum'; KOK.className = 'sunum sn-' + S.mod;
    KOK.setAttribute('role', 'dialog'); KOK.setAttribute('aria-label', S.mod === 'sunucu' ? 'Sunucu görünümü' : 'Ders sunumu');
    var kontrol = '<button class="sn-btn" data-sn="geri" aria-label="Önceki slayt">◀</button><span class="sn-sayac-yazi"></span><button class="sn-btn" data-sn="ileri" aria-label="Sonraki slayt">▶</button>';
    if (S.mod === 'sunucu') {
      KOK.innerHTML = '<header class="sn-ust"><div class="sn-ust-sol"><img src="assets/logo/marifet-koyu.png" alt="MARİFET"><div><strong>' + esc(S.ad) + '</strong><small>' + esc(S.altAd) + '</small></div></div>' +
        '<div class="sn-plan" id="snPlan"></div><div class="sn-ust-sag"><button class="sn-btn birincil" data-sn="tahta">📽️ Tahtayı aç</button><button class="sn-btn" data-sn="sayac"></button><button class="sn-btn" data-sn="sifirla" title="Süreyi sıfırla">↺</button><button class="sn-btn" data-sn="kapat" aria-label="Kapat">✕</button></div></header>' +
        '<div class="sn-govde"><section class="sn-sol"><div class="sn-cerceve" data-sahne="ana"></div>' +
        '<div class="sn-dugmeler">' + kontrol + '<select id="snSec" aria-label="Slayta git">' + S.deste.map(function (s, i) { return '<option value="' + i + '">' + (i + 1) + '. ' + esc(s.baslik) + '</option>'; }).join('') + '</select>' +
        '<button class="sn-btn" data-sn="kopya">Kopyala</button></div></section>' +
        '<aside class="sn-sag"><div class="sn-kutu"><div class="sn-kutu-bas">Sıradaki slayt</div><div class="sn-cerceve kucuk" data-sahne="sonraki"></div></div>' +
        '<div class="sn-kutu sn-not-kutu"><div class="sn-kutu-bas">🎤 Konuşma metni · <span id="snBaslik"></span></div><div class="sn-not" id="snNot"></div></div></aside></div>';
    } else {
      KOK.innerHTML = '<div class="sn-cerceve tam" data-sahne="ana"></div><div class="sn-siyah" hidden></div>' +
        '<div class="sn-tahta-kontrol">' + kontrol + '<button class="sn-btn" data-sn="kopya">Kopyala</button><button class="sn-btn" data-sn="tam" title="Tam ekran (F)">⛶</button>' +
        (A.KAT ? '' : '<button class="sn-btn" data-sn="sunucu" title="Sunucu görünümüne geç">🎤</button>') + '<button class="sn-btn" data-sn="kapat" aria-label="Kapat">✕</button></div>';
    }
    document.body.appendChild(KOK);
    document.body.classList.add('sunum-acik');
    KOK.addEventListener('click', tikla);
    if (S.mod === 'sunucu') $('#snSec').addEventListener('change', function () { git(+this.value); });
    ciz();
    clearInterval(S.zt); S.zt = setInterval(planCiz, 1000);
    if (S.mod === 'sunum') { yayinla(true); kontrolGoster(); }
  }
  var gizleZ = null;
  function kontrolGoster() {
    if (!KOK || S.mod !== 'sunum') return;
    KOK.classList.add('kontrol-gorunur'); clearTimeout(gizleZ);
    gizleZ = setTimeout(function () { if (KOK) KOK.classList.remove('kontrol-gorunur'); }, 2500);
  }
  function tikla(e) {
    var b = e.target.closest('[data-sn]');
    if (!b) {
      if (S.mod === 'sunum' && e.target.closest('.sn-cerceve')) { // tahtaya dokunma: sağ taraf ileri, sol taraf geri
        var r = KOK.getBoundingClientRect(); if (e.clientX > r.left + r.width * 0.6) git(S.i + 1); else if (e.clientX < r.left + r.width * 0.25) git(S.i - 1); else kontrolGoster();
      }
      return;
    }
    var k = b.getAttribute('data-sn');
    if (k === 'geri') git(S.i - 1);
    else if (k === 'ileri') git(S.i + 1);
    else if (k === 'kapat') kapatVeDon();
    else if (k === 'tam') tamEkran();
    else if (k === 'kopya') { var s = S.deste[S.i]; if (s.kopya) A.kopyala(s.kopya); }
    else if (k === 'sunucu') location.hash = S.taban.replace('#/sunum/', '#/sunucu/');
    else if (k === 'tahta') {
      var u = location.pathname + location.search + S.taban.replace('#/sunucu/', '#/sunum/') + '/' + (S.i + 1);
      var w = window.open(u, 'marifet-tahta', 'popup,width=1280,height=720');
      if (!w) A.bildir('Açılır pencere engellendi: tarayıcıda bu siteye izin verin.');
      else setTimeout(yayinla, 800);
    }
    else if (k === 'sayac') { var z = S.sayac; if (z.calisiyor) { z.birikmis += Date.now() - z.bas; z.calisiyor = false; } else { z.bas = Date.now(); z.calisiyor = true; } planCiz(); }
    else if (k === 'sifirla') { S.sayac = { bas: Date.now(), birikmis: 0, calisiyor: false }; planCiz(); }
  }
  function tamEkran() {
    var d = document;
    if (d.fullscreenElement || d.webkitFullscreenElement) { (d.exitFullscreen || d.webkitExitFullscreen).call(d); return; }
    var el = KOK; (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
  }
  function kapatVeDon() {
    var d = S.donus; kapat();
    if (location.hash === d) location.reload(); else location.hash = d;
  }
  function kapat() {
    if (!KOK) return;
    clearInterval(S.zt);
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    KOK.remove(); KOK = null; S.deste = null;
    document.body.classList.remove('sunum-acik');
  }
  document.addEventListener('keydown', function (e) {
    if (!KOK || !S.deste) return;
    if (/input|textarea|select/i.test((e.target && e.target.tagName) || '') && e.key !== 'Escape') return;
    var k = e.key, dur = true;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter' || k === 'ArrowDown') git(S.i + 1);
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace' || k === 'ArrowUp') git(S.i - 1);
    else if (k === 'Home') git(0);
    else if (k === 'End') git(S.deste.length - 1);
    else if (k === 'f' || k === 'F') tamEkran();
    else if ((k === 'b' || k === 'B' || k === '.') && S.mod === 'sunum') { var sy = $('.sn-siyah', KOK); sy.hidden = !sy.hidden; }
    else if (k === 'Escape') { if (S.mod === 'sunum' && !document.fullscreenElement) kapatVeDon(); else dur = false; }
    else dur = false;
    if (dur) { e.preventDefault(); e.stopImmediatePropagation(); }
    if (S.mod === 'sunum') kontrolGoster();
  }, true);
  document.addEventListener('mousemove', function () { if (KOK && S.mod === 'sunum') kontrolGoster(); });
  window.addEventListener('resize', function () { if (KOK) { olcekle(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (KOK) $$('.sn-sahne', KOK).forEach(sigdir); });
  // dokunmatik kaydırma
  var dx = null;
  document.addEventListener('touchstart', function (e) { if (KOK && S.mod === 'sunum') dx = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!KOK || dx === null) return; var f = e.changedTouches[0].clientX - dx; dx = null;
    if (Math.abs(f) > 60) git(S.i + (f < 0 ? 1 : -1));
  }, { passive: true });

  window.MarifetSunum = {
    ac: function (api, p) {
      A = api;
      var mod = p[0] === 'sunucu' ? 'sunucu' : 'sunum', deste, anahtar, taban, ad, altAd, tarih = '', basla = 0, donus;
      if (p[1] === 'd') {
        var s = A.dersAl(p[2]); if (!s) return false;
        deste = tekDersDestesi(s); anahtar = 'ders:' + s.id; taban = '#/' + mod + '/d/' + s.id;
        ad = s.baslik; altAd = (A.MOD[s.modul] ? A.MOD[s.modul].kisa : '') + (s.gun ? ' · ' + s.gun + '. Gün' : '');
        donus = s.gun ? '#/gun/' + s.gun + '/' + s.id : '#/ders/' + s.id;
        if (/^\d+$/.test(p[3] || '')) basla = +p[3] - 1;
      } else {
        var b = A.BLOK[p[1]]; if (!b) return false;
        deste = blokDestesi(b); anahtar = 'blok:' + b.id; taban = '#/' + mod + '/' + b.id;
        ad = b.konu; altAd = b.sube + ' Şubesi · ' + A.blokEtiket(b) + ' · ' + A.egtAd(b.egitmen); tarih = b.tarih;
        donus = A.KAT ? '#/sube/' + b.sube + '/' + b.id : (b.egitmen === A.egitmen() ? '#/benim/' + b.id : '#/blok/' + b.id);
        if (/^\d+$/.test(p[2] || '')) basla = +p[2] - 1;
        else if (p[2]) deste.forEach(function (x, i) { if (x.dersBas === p[2] && !basla) basla = i; });
      }
      var ayni = S.deste && S.anahtar === anahtar && S.mod === mod && KOK;
      S.anahtar = anahtar; S.mod = mod; S.taban = taban; S.ad = ad; S.altAd = altAd; S.tarih = tarih; S.donus = donus;
      if (ayni) { git(basla, false); return true; }
      S.deste = deste; S.i = Math.max(0, Math.min(deste.length - 1, basla));
      kur();
      document.title = (mod === 'sunucu' ? 'Sunucu · ' : 'Sunum · ') + ad;
      return true;
    },
    kapat: kapat
  };
})();
