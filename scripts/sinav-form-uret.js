// Kullanım: node scripts/sinav-form-uret.js  →  dosyalar/sinav-google-form.gs dosyasını data/sinav.js'den yeniden üretir.
const fs = require('fs'), path = require('path'), vm = require('vm');
const kok = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(kok, 'data/sinav.js'), 'utf8'), ctx);
const sorular = ctx.window.KURS.sinav.map(q => ({ s: q.s, o: q.o, d: q.d, a: q.a }));
const kod = `/**
 * MARİFET – Deneme Sınavı → Google Formlar testi oluşturucu
 * Bu dosya data/sinav.js'den otomatik üretilmiştir (scripts/sinav-form-uret.js).
 *
 * KULLANIM
 * 1) script.google.com → Yeni proje → bu kodun tamamını yapıştırın → Kaydet.
 * 2) Üstteki fonksiyon listesinden "formOlustur" seçip Çalıştır'a basın, yetki verin.
 * 3) Yürütme günlüğünde (Ctrl+Enter) düzenleme ve kursiyer bağlantıları yazar.
 * 4) Site herkese açık olduğundan gerçek sınavda soruları formda DEĞİŞTİRİN.
 */
const SORULAR = ${JSON.stringify(sorular, null, 1)};

function formOlustur() {
  const form = FormApp.create('Marifet YZ ve Proje Yönetimi Eğitici Eğitimi – Sınav');
  form.setIsQuiz(true);
  form.setDescription('50 soru, 5 seçenek. Her soru 2 puandır; 100 üzerinden 50 ve üzeri başarılıdır.');
  form.setShuffleQuestions(true);           // Sorular her bölüm içinde karışık sırada gelir
  form.setLimitOneResponsePerUser(true);    // Google hesabıyla giriş gerektirir
  form.addTextItem().setTitle('Ad Soyad').setRequired(true);
  form.addPageBreakItem().setTitle('Sorular');
  SORULAR.forEach(function (q) {
    const item = form.addMultipleChoiceItem();
    item.setTitle(q.s)
      .setChoices(q.o.map(function (secenek, j) { return item.createChoice(secenek, j === q.d); }))
      .setPoints(2)
      .setRequired(true)
      .setFeedbackForCorrect(FormApp.createFeedback().setText(q.a).build())
      .setFeedbackForIncorrect(FormApp.createFeedback().setText(q.a).build());
  });
  Logger.log('Düzenleme bağlantısı: ' + form.getEditUrl());
  Logger.log('Kursiyer bağlantısı: ' + form.getPublishedUrl());
}
`;
fs.writeFileSync(path.join(kok, 'dosyalar/sinav-google-form.gs'), kod);
console.log('Yazıldı:', sorular.length, 'soru');
