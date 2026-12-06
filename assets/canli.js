/* MARİFET canlı ders bağlantısı
   Aynı bloğu açan cihazlar (eğitmenin telefonu, tahtadaki bilgisayar, katılımcılar) bir "oda"da buluşur.
   Taşıyıcılar (hepsi aynı anda denenir, mesajlar tekilleştirilir):
     1) Aynı bilgisayardaki pencereler: BroadcastChannel / localStorage
     2) MQTT over WebSocket (hesapsız herkese açık aracılar; son konum "retained" olarak saklanır)
     3) ntfy.sh (443 portu; MQTT portlarını engelleyen ağlar için yedek)
   Kanallar: k = konum (saklanır), s = etkinlik sonuçları (saklanır), y = katılımcı yanıtları.
   Gönderilen veri: slayt numarası, zaman, imza, katılımcı yanıtları (oy, kelime, fikir metni; ad istenmez).
   Aracı adresleri window.MARIFET_CANLI ile değiştirilebilir (ör. kurumun kendi aracısı).
   Eğitmen cihazları (tumAracilar) her aracıya aynı anda bağlanır ve her birine yayın yapar: bir katılımcı bağlantı
   hatası yüzünden yedek aracıya geçse bile eğitmeni görmeye devam eder. Katılımcılar tek aracıya bağlanır. */
(function () {
  'use strict';
  var AYAR = window.MARIFET_CANLI || {};
  var MQTT_ADRES = AYAR.mqtt || ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
  var NTFY = AYAR.ntfy === undefined ? 'https://ntfy.sh' : AYAR.ntfy;
  var ONEK = AYAR.onek || 'm8k';
  var enc = window.TextEncoder ? new TextEncoder() : null, dec = window.TextDecoder ? new TextDecoder() : null;

  /* ---------- Asgari MQTT 3.1.1 istemcisi (WebSocket üzerinden, QoS 0) ---------- */
  function MqttIstemci(adresler, kimlik, konu, alindi, durum, ad) {
    ad = ad || 'mqtt';
    var ws = null, sira = 0, pingZ = null, tekrarZ = null, bekleme = 2000, kapandi = false, bagli = false, tampon = new Uint8Array(0);
    function utf(s) { var b = enc.encode(s); return [b.length >> 8, b.length & 255].concat(Array.prototype.slice.call(b)); }
    function uzunluk(n) { var o = []; do { var d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; o.push(d); } while (n > 0); return o; }
    function paket(tip, govde) { return new Uint8Array([tip].concat(uzunluk(govde.length), govde)); }
    function gonder(p) { try { if (ws && ws.readyState === 1) ws.send(p); } catch (e) {} }
    function ayristir(veri) {
      var b = new Uint8Array(tampon.length + veri.length); b.set(tampon); b.set(veri, tampon.length); tampon = b;
      while (tampon.length >= 2) {
        var carpan = 1, uz = 0, i = 1, x;
        do { if (i >= tampon.length) return; x = tampon[i++]; uz += (x & 127) * carpan; carpan *= 128; } while (x & 128);
        if (tampon.length < i + uz) return;
        var tip = tampon[0] >> 4, bayrak = tampon[0] & 15, g = tampon.subarray(i, i + uz);
        tampon = tampon.slice(i + uz);
        if (tip === 2) { // CONNACK
          if (g[1] === 0) { bagli = true; bekleme = 2000; gonder(paket(0x82, [0, 1].concat(utf(konu + '/#'), [0]))); durum(ad, true); }
          else ws.close();
        } else if (tip === 3) { // PUBLISH
          var tl = (g[0] << 8) | g[1], k = 2 + tl + (((bayrak >> 1) & 3) ? 2 : 0);
          try { alindi(dec.decode(g.subarray(k)), (bayrak & 1) ? 'mqtt-sakli' : 'mqtt'); } catch (e) {} // retain bayrağı: sunucuda saklı (eski) mesaj
        }
      }
    }
    function baglan() {
      if (kapandi) return;
      var adres = adresler[sira % adresler.length];
      try { ws = new WebSocket(adres, 'mqtt'); } catch (e) { sonraki(); return; }
      ws.binaryType = 'arraybuffer';
      var zamanAsimi = setTimeout(function () { if (!bagli) { try { ws.close(); } catch (e) {} } }, 7000);
      ws.onopen = function () {
        gonder(paket(0x10, utf('MQTT').concat([4, 2, 0, 45], utf(kimlik))));
        clearInterval(pingZ); pingZ = setInterval(function () { gonder(new Uint8Array([0xC0, 0])); }, 30000);
      };
      ws.onmessage = function (e) { if (e.data instanceof ArrayBuffer) ayristir(new Uint8Array(e.data)); };
      ws.onclose = ws.onerror = function () {
        clearTimeout(zamanAsimi); clearInterval(pingZ);
        if (ws) { ws.onclose = ws.onerror = ws.onmessage = null; }
        var oncedenBagli = bagli; bagli = false; ws = null; durum(ad, false);
        if (!oncedenBagli) sira++;
        sonraki();
      };
    }
    function sonraki() { if (kapandi) return; clearTimeout(tekrarZ); tekrarZ = setTimeout(baglan, bekleme); bekleme = Math.min(bekleme * 1.6, 20000); }
    baglan();
    return {
      yayinla: function (metin, sakla, kanal) { if (bagli) gonder(paket(0x30 | (sakla ? 1 : 0), utf(konu + '/' + (kanal || 'k')).concat(Array.prototype.slice.call(enc.encode(metin))))); return bagli; },
      bagli: function () { return bagli; },
      kapat: function () { kapandi = true; clearTimeout(tekrarZ); clearInterval(pingZ); if (ws) { gonder(new Uint8Array([0xE0, 0])); try { ws.close(); } catch (e) {} } }
    };
  }

  /* ---------- ntfy.sh istemcisi (443 portu) ---------- */
  function NtfyIstemci(taban, konu, alindi, durum, kanallar, hepsi) {
    var ws = null, kapandi = false, bagli = false, tekrarZ = null, bekleme = 3000, ilk = true;
    kanallar = kanallar || ['k', 's', 'y'];
    function baglan() {
      if (kapandi) return;
      // hepsi: pano gibi kalıcı kayıtlar için önbellekteki tüm mesajları ister (ntfy.sh önbelleği sınırlı süre tutar)
      var u = taban.replace(/^http/, 'ws') + '/' + kanallar.map(function (k) { return konu + k; }).join(',') + '/ws' + (hepsi ? '?since=all' : ilk ? '?since=latest' : '');
      var acilis = Date.now();
      try { ws = new WebSocket(u); } catch (e) { sonraki(); return; }
      ws.onopen = function () { bagli = true; bekleme = 3000; ilk = false; durum('ntfy', true); };
      ws.onmessage = function (e) {
        try {
          var m = JSON.parse(e.data); if (m.event !== 'message') return;
          var kaynak = m.time && m.time * 1000 < acilis - 3000 ? 'ntfy-sakli' : 'ntfy';
          // 4 KB'tan büyük gövdeleri ntfy ek dosyaya çevirir: içeriği ekten oku
          if (m.attachment && m.attachment.url && /^https:/.test(m.attachment.url) && window.fetch) fetch(m.attachment.url).then(function (r) { return r.text(); }).then(function (t) { alindi(t, kaynak); }).catch(function () {});
          else if (m.message) alindi(m.message, kaynak);
        } catch (x) {}
      };
      ws.onclose = ws.onerror = function () { if (ws) ws.onclose = ws.onerror = ws.onmessage = null; if (!bagli) ilk = false; ws = null; bagli = false; durum('ntfy', false); sonraki(); };
    }
    function sonraki() { if (kapandi) return; clearTimeout(tekrarZ); tekrarZ = setTimeout(baglan, bekleme); bekleme = Math.min(bekleme * 1.8, 30000); }
    baglan();
    return {
      yayinla: function (metin, sakla, kanal) {
        if (!window.fetch) return false;
        var h = { 'Content-Type': 'text/plain' }; if (!sakla) h.Cache = 'no';
        fetch(taban + '/' + konu + String(kanal || 'k').split('/')[0], { method: 'POST', body: metin, headers: h, mode: 'cors' }).catch(function () {});
        return true;
      },
      bagli: function () { return bagli; },
      kapat: function () { kapandi = true; clearTimeout(tekrarZ); if (ws) try { ws.close(); } catch (e) {} }
    };
  }

  /* ---------- Oda ---------- */
  function baglan(oda, secenek, mesajGeldi, durumDegisti) {
    secenek = secenek || {};
    var kimlik = (secenek.rol || 'k') + '-' + Math.random().toString(36).slice(2, 10);
    var konu = ONEK + '/' + oda, ntfyKonu = ONEK + oda;
    // Aynı mesaj birden çok yoldan (yerel, her aracı, ntfy) gelebilir: kimliğiyle bir kez işlenir
    var gorulen = [], gorulenH = {}, durumlar = { yerel: true, ntfy: false }, mqttlar = {}, kanal = null, tasiyicilar = [];
    function al(metin, kaynak) {
      var m; try { m = typeof metin === 'string' ? JSON.parse(metin) : metin; } catch (e) { return; }
      if (!m || m.oda !== oda || m.kim === kimlik || !m.id || typeof m.id !== 'string') return;
      if (gorulenH[m.id]) return;
      gorulenH[m.id] = 1; gorulen.push(m.id); if (gorulen.length > 600) delete gorulenH[gorulen.shift()];
      if (kaynak === 'mqtt-sakli' || kaynak === 'ntfy-sakli') m.sakli = true;
      mesajGeldi(m, kaynak);
    }
    function mqttVar() { return Object.keys(mqttlar).some(function (k) { return mqttlar[k]; }); }
    function durum(ad, deger) { if (/^mqtt/.test(ad)) mqttlar[ad] = deger; else durumlar[ad] = deger; if (durumDegisti) durumDegisti(ozet()); }
    function ozet() { var m = mqttVar(); return { mqtt: m, ntfy: durumlar.ntfy, ag: m || durumlar.ntfy }; }
    try { kanal = new BroadcastChannel('marifet-canli'); kanal.onmessage = function (e) { al(e.data, 'yerel'); }; } catch (e) { kanal = null; }
    function depoDinle(e) { if (e.key === 'marifet-canli' && e.newValue) al(e.newValue, 'yerel'); }
    window.addEventListener('storage', depoDinle);
    var cevrim = !(AYAR.kapali);
    if (cevrim && enc && window.WebSocket && MQTT_ADRES.length) {
      if (secenek.tumAracilar) MQTT_ADRES.forEach(function (a, i) { tasiyicilar.push(MqttIstemci([a], kimlik + '-' + i, konu, al, durum, 'mqtt' + i)); });
      else tasiyicilar.push(MqttIstemci(MQTT_ADRES, kimlik, konu, al, durum));
    }
    var ntfyKur = function () { if (cevrim && NTFY && window.WebSocket && secenek.ntfy !== false && !kapali) tasiyicilar.push(NtfyIstemci(NTFY, ntfyKonu, al, durum, secenek.ntfyKanallar, secenek.ntfyHepsi)); };
    var kapali = false, yedekZ = null;
    // Katılımcılar yedek yola yalnız MQTT 5 sn'de bağlanamazsa geçer (ntfy'nin IP başına bağlantı sınırını korur)
    if (secenek.ntfyYedek) yedekZ = setTimeout(function () { if (!mqttVar()) ntfyKur(); }, 5000); else ntfyKur();
    var sayac = 0;
    return {
      kimlik: kimlik,
      gonder: function (m, sakla, kanalAdi) {
        m.oda = oda; m.kim = kimlik; m.id = kimlik + '-' + (++sayac); m.t = Date.now();
        var metin = JSON.stringify(m);
        try { if (kanal) kanal.postMessage(metin); } catch (e) {} // aynı bilgisayardaki pencereler (oda kimliğiyle süzülür)
        try { localStorage.setItem('marifet-canli', metin); } catch (e) {}
        tasiyicilar.forEach(function (t) { t.yayinla(metin, sakla, kanalAdi); });
      },
      durum: ozet,
      kapat: function () {
        kapali = true; clearTimeout(yedekZ);
        tasiyicilar.forEach(function (t) { t.kapat(); }); tasiyicilar = [];
        try { if (kanal) kanal.close(); } catch (e) {}
        window.removeEventListener('storage', depoDinle);
      }
    };
  }
  window.MarifetCanli = { baglan: baglan };
})();
