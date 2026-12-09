/* Çizelgedeki 90 dakikalık blokların (2 ders saati) içerik planı.
   blokPlan[modül][o şubedeki blok sayısı] = [ [1. bloğun 1. ve 2. dersi], [2. bloğun dersleri], ... ]
   g… kimlikleri 40 saatlik ana plandaki dersler; x… ve y… kimlikleri çizelgeye göre eklenen ek/yoğunlaştırılmış derslerdir (data/ekdersler.js).
   Çizelgede bir konuya programdakinden az saat verildiyse yoğunlaştırılmış (y…), fazla saat verildiyse aynı alt konuyu derinleştiren uygulama dersleri (x…) kullanılır. */
window.KURS = window.KURS || {};
window.KURS.blokPlan = {
  M1: { 1: [['g1s1', 'x_m1']] },
  M2: { 1: [['y_m2a', 'g1s4']] },
  M3: { 1: [['y_m3a', 'y_m3b']] },
  /* M4: Teachable Machine zinciri (g2s4 veri etiketleme ve eğitim → g2s5 test, indirme, Antigravity, GitHub) her şubede ve
     makine öğrenmesi anlatan her eğitmenin bloklarına dağıtılır. x_py1 modülü 15 dakikalık ML girişiyle açar; g2s3 ders sayfasını
     yayımlar (g2s5 bu sayfaya modeli ekler). 2 bloklu şubelerde resmî konular (g2s3, g2s4, g2s5) önceliklidir; Spyder 2–3 işlenmez. */
  M4: {
    2: [['x_py1', 'g2s4'], ['g2s3', 'g2s5']],
    3: [['x_py1', 'g2s4'], ['x_py2', 'g2s3'], ['g2s5', 'x_py3']]
  },
  M4O: { 1: [['g2s6', 'g2s7']] },
  M5: { 1: [['g2s8', 'g3s1']] },
  M6: { 2: [['g3s2', 'g3s3'], ['g3s4', 'g3s5']] },
  M7: {
    2: [['g3s6', 'g3s7'], ['g3s8', 'x_etik1']],
    3: [['g3s6', 'g3s7'], ['g3s8', 'x_etik1'], ['x_etik3', 'x_etik2']]
  },
  M8: { 1: [['y_m8a', 'g4s3']] },
  M9: { 2: [['g4s4', 'g4s5'], ['g4s6', 'g4s7']] },
  M10: {
    2: [['g4s8', 'g5s1'], ['g5s2', 'x_ekip1']],
    3: [['g4s8', 'g5s1'], ['g5s2', 'x_ekip1'], ['x_ekip2', 'x_ekip3']]
  },
  M11: {
    1: [['y_egit', 'y_sunum']],
    2: [['g5s3', 'g5s4'], ['g5s5', 'g5s6']],
    3: [['g5s3', 'x_egit1'], ['g5s4', 'x_egit2'], ['g5s5', 'g5s6']]
  },
  M12: { 1: [['g5s7']] }
};
/* Bloğa özel ders listesi (blokPlan'ın önüne geçer). Teachable Machine (sayı tahmini) her şubede hem Mehmet Ural'ın hem
   Burak Turgut'un makine öğrenmesi bloğunda işlenir: g2s4 modeli eğitir, g2s5 sınar ve dışa aktarır (g2s3'ten sonra gelir).
   A: Mehmet g2s4 · Burak g2s5   B: Burak g2s4   C: Mehmet g2s4 · Burak g2s5   D: Mehmet g2s4 · Burak g2s5 */
window.KURS.blokDers = {
  'B-M4-1': ['g2s4', 'g2s3'],
  'B-M4-2': ['x_py1', 'g2s5'],
  'C-M4-1': ['x_py1', 'g2s3'],
  'C-M4-2': ['x_py2', 'g2s4'],
  'D-M4-2': ['g2s3', 'g2s5'],
  'D-M4-3': ['x_py2', 'x_py3'],
  /* Burak Turgut 3. gün (Çarşamba) dört bloğu: önce ajan araçları ve bulut (x_aj1), giriş uygulaması olarak AI Studio ile uygulama yapıp GitHub’da yayımlama (x_ais), sonra Antigravity ile masaüstü uygulaması (x_aj2).
     A ve B şubelerinde çizelgedeki Derin Öğrenme (M5) bloğunun yerine işlenir. */
  'A-M5-1': ['x_aj1', 'x_ais', 'x_aj2'],
  'B-M5-1': ['x_aj1', 'x_ais', 'x_aj2'],
  'C-M6-1': ['x_aj1', 'x_ais', 'x_aj2'],
  'D-M6-1': ['x_aj1', 'x_ais', 'x_aj2']
};
/* Bloğa özel süreler (dk; toplam blok süresi). Burak Turgut'un 2. gün bloklarında Makine Öğrenmesine Giriş 10 dk,
   Playground 15 dk, Teachable Machine 40 dk (A şubesi Playground'u 1. gün gördü). */
/* Burak Turgut 3. gün blokları kapakta, çizelgede ve blok sayfasında işlenen konunun adıyla görünür (çizelgedeki konu b.konuCizelge'de kalır). */
window.KURS.blokBaslik = {
  'A-M5-1': { konu: 'Yapay Zekâ Ajanları: AI Studio, Claude, ChatGPT ve Antigravity ile Uygulama', kisa: 'YZ Ajanları ve Uygulama', modul: 'M6' },
  'B-M5-1': { konu: 'Yapay Zekâ Ajanları: AI Studio, Claude, ChatGPT ve Antigravity ile Uygulama', kisa: 'YZ Ajanları ve Uygulama', modul: 'M6' },
  'C-M6-1': { konu: 'Yapay Zekâ Ajanları: AI Studio, Claude, ChatGPT ve Antigravity ile Uygulama', kisa: 'YZ Ajanları ve Uygulama', modul: 'M6' },
  'D-M6-1': { konu: 'Yapay Zekâ Ajanları: AI Studio, Claude, ChatGPT ve Antigravity ile Uygulama', kisa: 'YZ Ajanları ve Uygulama', modul: 'M6' }
};
window.KURS.blokDk = {
  'B-M4-1': { x_mlg: 10, x_pg: 15, g2s4: 40, g2s3: 25 },
  'A-M4-2': { x_mlg: 10, g2s3: 35, g2s5: 45 },
  'C-M4-3': { x_mlg: 10, x_pg: 15, g2s5: 40, x_py3: 25 },
  'D-M4-2': { x_mlg: 10, x_pg: 15, g2s3: 25, g2s5: 40 },
  'A-M5-1': { x_aj1: 35, x_ais: 20, x_aj2: 35 },
  'B-M5-1': { x_aj1: 35, x_ais: 20, x_aj2: 35 },
  'C-M6-1': { x_aj1: 35, x_ais: 20, x_aj2: 35 },
  'D-M6-1': { x_aj1: 35, x_ais: 20, x_aj2: 35 }
};
/* Eğitmene özel ek ders: eşleşen bloğun başına eklenir; bloğun öteki dersleri kalan süreye orantılı sığdırılır.
   Eşleşme: blok (belirli blok kodu) ya da eğitmen + modül; haric listesindeki bloklara eklenmez.
   TensorFlow Playground, yapay zekânın (sinir ağının) çalışma mantığı anlatılmadan önce Burak Turgut'un dersinde işlenir:
   A şubesinde 1. gün 12.50 bloğunun (A-M2-1) başında; B, C, D şubelerinde Makine Öğrenmesi (M4) bloğunun başında.
   Her şube Playground'u bir kez görür (A şubesinin M4 bloğuna yeniden eklenmez).
   Makine Öğrenmesine Giriş (x_mlg) Burak Turgut'un 2. gün M4 bloklarının en başında işlenir (sonra eklendiği için öne geçer). */
window.KURS.blokEk = [
  { egitmen: 'burak-turgut', blok: 'A-M2-1', ders: 'x_pg' },
  { egitmen: 'burak-turgut', modul: 'M4', ders: 'x_pg', haric: ['A-M4-2'] },
  { egitmen: 'burak-turgut', modul: 'M4', ders: 'x_mlg' }
];
/* Çizelgedeki konu adı → resmî programdaki modül (karşılaştırma için) */
window.KURS.blokModulProgram = { M1: 'M1', M2: 'M2', M3: 'M3', M4: 'M4', M4O: 'M4', M5: 'M5', M6: 'M6', M7: 'M7', M8: 'M8', M9: 'M9', M10: 'M10', M11: 'M11', M12: 'M12' };
