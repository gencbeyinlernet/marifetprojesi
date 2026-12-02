/* Resmî program (3.02.03.02.103) ile rehberin eşleştirilmesi */
window.KURS = window.KURS || {};
window.KURS.program = {
  kimlik: [['Alan', 'Özel Nitelikli Eğitimler'], ['Alt alan', 'Eğitici Eğitimi'], ['Kodu', '3.02.03.02.103'], ['Süre', '40 ders saati'], ['Kursiyer sayısı', 'Her eğitim ortamı için en fazla 20']],
  amac: 'Bu faaliyet; Bakanlığımıza bağlı tüm okul tür ve kademelerinde görev yapan öğretmenlerin “Yapay Zekâ ve Proje Yönetimi” alanında illerde düzenlenecek eğitimleri verecek eğiticileri yetiştirmek amacıyla düzenlenmiştir.',
  hedefKitle: 'Bakanlığımıza bağlı tüm okul tür ve kademelerinde görev yapan öğretmenler ve okul yöneticileri.',
  uygulama: [
    'Eğitim görevlisi olarak “Eğitimde Yapay Zekâ Kullanımı veya Proje Yönetimi” konusunda uzman akademisyen ya da bu alanda hizmet içi eğitimler veren öğretmenler/uzmanlar görevlendirilecektir.',
    'Kursiyer sayısı her eğitim ortamı için 20 kişiyi geçmeyecektir.',
    'Eğitim, kursiyer sayısı kadar internet bağlantılı bilgisayar ve projeksiyon cihazı ya da etkileşimli tahta olan bilgisayar laboratuvarında uygulamalı olarak verilecektir.',
    'Eğitim ortamı katılımcıların etkin iletişim kurabileceği biçimde düzenlenecektir.',
    'Kursiyer sayısı dikkate alınarak ortamda gerekli ışık ve ses düzeni sağlanacaktır.',
    'Eğitim içerikleri uygun materyallerle desteklenecektir.'
  ],
  yontemMetni: [
    'Eğitim faaliyeti merkezi olarak yüz yüze eğitim yaklaşımıyla yapılacaktır.',
    'Programın hedeflerine ulaşmak için; aktif öğrenme, problem temelli öğrenme, vaka analizi, grup çalışması, atölye çalışmaları ve senaryo tabanlı öğretim teknikleri esas alınacaktır.',
    'Eğitim programında anlatım, soru-cevap, tartışma, problem çözme ve örnek uygulama yöntemleri ağırlıklı olarak kullanılacak, etkinlik temelli bir eğitim uygulanacaktır.'
  ],
  olcme: [
    'Kursiyerlerin başarısını değerlendirmek amacıyla 50 sorudan oluşan ve tüm konuları kapsayan çoktan seçmeli 5 seçenekli test sınavı yapılacak, 100 tam puan üzerinden 50 ve üzeri puan alanlar başarılı sayılacaktır.',
    'Başarılı olanlara “Kurs Belgesi” (sertifika) verilecektir.'
  ],
  /* Programın 6. bölümündeki konu tablosu: her alt konu ve onu işleyen dersler (ifadeler programdaki gibidir) */
  altKonular: {
    M1: [['Millî Eğitim Bakanlığı Eğitimde Yapay Zekâ Politika Belgesi ve Eylem Planı (2025–2029)', ['g1s1']]],
    M2: [['Yapay Zekâ Okuryazarlığı', ['g1s2']], ['Araç Seçimi', ['g1s3']], ['Prompt Mühendisliği', ['g1s4']]],
    M3: [['Görsel Üretimi (Afiş, İnfografik, Kavram Kartı)', ['g1s5', 'g1s6']], ['Metin/Görselden Video ve Animasyon Hazırlama (Avatar, Altyazı, Senaryo)', ['g1s7', 'g1s8']], ['Metinden Sese Dönüştürme/Müzik Üretimi', ['g2s1']], ['Yapay Zekâ Destekli İçerik İş Akışı ve Portfolyo', ['g2s2']]],
    M4: [['Problem Türleri ve Temel Veri Ön İşleme', ['g2s3']], ['Teachable Machine ile Örnek Bir Sınıflandırma Modeli Eğitimi ve Dışa Aktarımı', ['g2s4', 'g2s5']], ['Orange ile Veri Görselleştirme ve Karar Ağacı Uygulaması', ['g2s6', 'g2s7']]],
    M5: [['Yapay Sinir Ağlarının Temel Yapısı', ['g2s8']], ['Derin Öğrenmenin Çalışma Mantığı ve Gerçek Hayat Problemlerine STEM Odaklı YZ Çözüm Örnekleri', ['g3s1']]],
    M6: [['Ajan, Sohbet Botu ve Otomasyon Ayrımı', ['g3s2']], ['Görev Tanımlama, Araç Kullanımı ve İnsan Onayı', ['g3s3']], ['Eğitim veya Proje Yönetimine Yönelik Basit Ajan Uygulaması', ['g3s4']], ['Çıktı Doğrulama ve Test', ['g3s5']]],
    M7: [['Kişisel/Öğrenci Verisi Mahremiyeti, Telif Hakları', ['g3s6']], ['Yanlış Bilgi ve Kaynak Doğrulama', ['g3s7']], ['Yetişkinlerde Öğrenme İlkeleri, İletişim, Motivasyon ve YZ Entegreli Yenilikçi Ders Tasarımı', ['g3s8']]],
    M8: [['Proje Kavramı', ['g4s1']], ['Proje Döngüsü Yönetimi (PDY) Aşamaları (Analiz, Planlama, Uygulama, Değerlendirme)', ['g4s2']], ['Ulusal ve Uluslararası Fon Kuruluşları (TÜBİTAK, Kalkınma Ajansları, Erasmus+)', ['g4s3']]],
    M9: [['Sorun Ağacı ve İhtiyaç Analizi', ['g4s4']], ['Mantıksal Çerçeve Matrisi (MÇM) Oluşturma', ['g4s5', 'g4s6']], ['Faaliyet Planlaması ve Bütçe Analizi', ['g4s7']]],
    M10: [['Proje Ekip Yönetimi, İletişim ve Görünürlük', ['g4s8']], ['Risk Yönetimi', ['g5s1']], ['İzleme-Değerlendirme ve Etki Analizi', ['g5s2']]],
    M11: [['Katılımcı Merkezli Proje Eğitimi Teknikleri (Vaka, Senaryo, Simülasyon, Oyunlaştırma)', ['g5s3']], ['Örnek Proje Teklifi / Mini Eğitim Oturumu Hazırlama ve Sunumu', ['g5s4', 'g5s5', 'g5s6']]],
    M12: [['Ölçme ve Değerlendirme (Sınav)', ['g5s7']]]
  },
  /* meta.kazanimlar ile aynı sırada: her kazanımı karşılayan dersler */
  kazanimDers: [
    ['g1s1', 'g3s6'],
    ['g1s2', 'g1s3', 'g1s4'],
    ['g1s5', 'g1s6', 'g1s7', 'g1s8', 'g2s1'],
    ['g2s2', 'g3s6', 'g3s7'],
    ['g2s3', 'g2s6'],
    ['g2s4', 'g2s5'],
    ['g2s6', 'g2s7'],
    ['g2s8', 'g3s1'],
    ['g3s2', 'g3s3', 'g3s4', 'g3s5'],
    ['g4s1', 'g4s2', 'g4s4', 'g4s5', 'g4s6', 'g4s7'],
    ['g4s3', 'g5s4'],
    ['g4s8', 'g5s1', 'g5s2'],
    ['g3s8', 'g5s3', 'g5s4', 'g5s5', 'g5s6']
  ],
  /* Programın 7. bölümündeki yöntem ve teknikler (+ 6. bölümdeki simülasyon, oyunlaştırma) */
  yontemler: ['Aktif öğrenme', 'Problem temelli öğrenme', 'Vaka analizi', 'Grup çalışması', 'Atölye çalışması', 'Senaryo tabanlı öğretim', 'Simülasyon', 'Oyunlaştırma', 'Anlatım', 'Soru-cevap', 'Tartışma', 'Problem çözme', 'Örnek uygulama'],
  dersYontem: {
    g1s1: ['Anlatım', 'Soru-cevap', 'Grup çalışması', 'Tartışma'],
    g1s2: ['Aktif öğrenme', 'Anlatım', 'Örnek uygulama', 'Problem çözme', 'Tartışma'],
    g1s3: ['Aktif öğrenme', 'Grup çalışması', 'Örnek uygulama', 'Tartışma'],
    g1s4: ['Anlatım', 'Atölye çalışması', 'Örnek uygulama', 'Problem çözme'],
    g1s5: ['Atölye çalışması', 'Grup çalışması', 'Örnek uygulama'],
    g1s6: ['Atölye çalışması', 'Grup çalışması', 'Örnek uygulama'],
    g1s7: ['Atölye çalışması', 'Grup çalışması', 'Örnek uygulama'],
    g1s8: ['Atölye çalışması', 'Örnek uygulama', 'Tartışma'],
    g2s1: ['Atölye çalışması', 'Örnek uygulama', 'Tartışma'],
    g2s2: ['Grup çalışması', 'Atölye çalışması', 'Tartışma'],
    g2s3: ['Aktif öğrenme', 'Anlatım', 'Grup çalışması', 'Örnek uygulama', 'Problem çözme'],
    g2s4: ['Atölye çalışması', 'Problem çözme', 'Örnek uygulama'],
    g2s5: ['Atölye çalışması', 'Problem çözme', 'Örnek uygulama'],
    g2s6: ['Atölye çalışması', 'Örnek uygulama', 'Problem çözme'],
    g2s7: ['Aktif öğrenme', 'Atölye çalışması', 'Problem çözme', 'Tartışma'],
    g2s8: ['Aktif öğrenme', 'Örnek uygulama', 'Problem çözme'],
    g3s1: ['Vaka analizi', 'Grup çalışması', 'Problem temelli öğrenme'],
    g3s2: ['Anlatım', 'Grup çalışması', 'Senaryo tabanlı öğretim', 'Tartışma'],
    g3s3: ['Atölye çalışması', 'Grup çalışması', 'Problem çözme'],
    g3s4: ['Atölye çalışması', 'Örnek uygulama', 'Problem çözme'],
    g3s5: ['Atölye çalışması', 'Senaryo tabanlı öğretim', 'Problem çözme'],
    g3s6: ['Vaka analizi', 'Grup çalışması', 'Anlatım', 'Tartışma'],
    g3s7: ['Aktif öğrenme', 'Problem çözme', 'Örnek uygulama'],
    g3s8: ['Anlatım', 'Soru-cevap', 'Tartışma', 'Atölye çalışması'],
    g4s1: ['Aktif öğrenme', 'Anlatım', 'Tartışma', 'Grup çalışması'],
    g4s2: ['Anlatım', 'Vaka analizi', 'Grup çalışması', 'Problem temelli öğrenme'],
    g4s3: ['Aktif öğrenme', 'Grup çalışması', 'Örnek uygulama'],
    g4s4: ['Problem temelli öğrenme', 'Grup çalışması', 'Atölye çalışması'],
    g4s5: ['Anlatım', 'Grup çalışması', 'Problem çözme'],
    g4s6: ['Grup çalışması', 'Problem çözme', 'Tartışma'],
    g4s7: ['Atölye çalışması', 'Grup çalışması', 'Problem çözme'],
    g4s8: ['Vaka analizi', 'Grup çalışması', 'Tartışma'],
    g5s1: ['Aktif öğrenme', 'Grup çalışması', 'Problem çözme'],
    g5s2: ['Anlatım', 'Grup çalışması', 'Atölye çalışması'],
    g5s3: ['Oyunlaştırma', 'Vaka analizi', 'Senaryo tabanlı öğretim', 'Simülasyon'],
    g5s4: ['Grup çalışması', 'Atölye çalışması'],
    g5s5: ['Örnek uygulama', 'Soru-cevap', 'Tartışma'],
    g5s6: ['Örnek uygulama', 'Soru-cevap', 'Tartışma'],
    g5s7: ['Ölçme ve değerlendirme']
  }
};
