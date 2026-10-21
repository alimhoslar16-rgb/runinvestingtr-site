/* RunInvestingTR Akademi · platform başlangıç verisi (11 Eki 2026, 1903'ün "düzenlemeler" notu + tanıtım videosuna göre)
   Program ve ders adları hocanın İçindekiler.xlsx dosyasından (11 Eki) birebir alındı.
   SPL soruları ÖRNEKTİR: hocanın özgün ders notlarıyla yönetici panelinden büyütülür. */
window.RIT_VERI = {
  surum: 4,
  programlar: [
    { kod: "A", baslik: "Finansal Yatırım", aciklama: "Finansal yatırımın temel kavramları, finansal piyasaların işleyişi ve yatırım araçları.", gorsel: "../img/levent.jpg" },
    { kod: "B", baslik: "Finansal Piyasalarda Yatırımcı Olmak", aciklama: "Yatırımcı psikolojisi, yatırımcı davranışları, risk yönetimi ve yatırımcı disiplininin temel prensipleri.", gorsel: "../img/islem-odasi.jpg" },
    { kod: "C", baslik: "Finansal Okuryazarlık", aciklama: "Ekonomik ve finansal gelişmeleri doğru değerlendirebilmek için gerekli temel bilgiler.", gorsel: "../img/kutuphane.jpg" },
    { kod: "D", baslik: "Teknik Analiz", aciklama: "Grafik okuma, trend analizi, indikatörler, formasyonlar ve teknik analiz stratejileri.", gorsel: "../img/ekran-yakin.jpg" }
  ],
  // video: YouTube (liste dışı) bağlantısı; boşsa "Video yakında eklenecek". demo: ücretsiz üyenin izleyebildiği ders.
  dersler: [
    { id: "A1", program: "A", sira: 1, baslik: "Finansal Yatırım Nedir ve Finansal Yatırım Piyasa Türleri", video: "", demo: true },
    { id: "A2", program: "A", sira: 2, baslik: "Finansal Piyasaların Fonksiyonları", video: "" },
    { id: "A3", program: "A", sira: 3, baslik: "Finansal Yatırım Araçları ve Ürünler", video: "" },
    { id: "A4", program: "A", sira: 4, baslik: "Para ve Sermaye Piyasaları ve Genel Bilgiler", video: "" },
    { id: "B1", program: "B", sira: 1, baslik: "Yatırımcı Psikolojisi", video: "", demo: true },
    { id: "B2", program: "B", sira: 2, baslik: "Yatırımcı Davranışları ve Yatırımcı Prensipleri", video: "" },
    { id: "B3", program: "B", sira: 3, baslik: "Piyasayla Birlikte Hareket Etmek", video: "" },
    { id: "B4", program: "B", sira: 4, baslik: "Risk Yönetimi", video: "" },
    { id: "B5", program: "B", sira: 5, baslik: "Yatırımcı Disiplininin Önemi", video: "" },
    { id: "C1", program: "C", sira: 1, baslik: "Enflasyon Nedir ve Türleri", video: "", demo: true },
    { id: "C2", program: "C", sira: 2, baslik: "Para (Faiz) Politikaları", video: "" },
    { id: "C3", program: "C", sira: 3, baslik: "Enflasyon Faiz İlişkisi", video: "" },
    { id: "C4", program: "C", sira: 4, baslik: "Piyasa Dışı Etkenler", video: "" },
    { id: "C5", program: "C", sira: 5, baslik: "Paranın Zaman Değeri ve Fırsat Maliyeti", video: "" },
    { id: "C6", program: "C", sira: 6, baslik: "Enflasyonist Verilerin Yorumlanması", video: "" },
    { id: "C7", program: "C", sira: 7, baslik: "Enflasyona Karşı Korunmanın Etkili Yöntemleri", video: "" },
    { id: "C8", program: "C", sira: 8, baslik: "Arz Talep Dengesi", video: "" },
    { id: "C9", program: "C", sira: 9, baslik: "Dünya İktisat Tarihi Özeti", video: "" },
    { id: "D1", program: "D", sira: 1, baslik: "Teknik Analize Giriş ve TradingView Kullanımı", video: "", demo: true },
    { id: "D2", program: "D", sira: 2, baslik: "Dow Teorisi ve Teknik Analizin Temel Varsayımları", video: "" },
    { id: "D3", program: "D", sira: 3, baslik: "Grafik Zaman Dilimleri", video: "" },
    { id: "D4", program: "D", sira: 4, baslik: "Destek Direnç Çizimi ve Çalışma Prensibi", video: "" },
    { id: "D5", program: "D", sira: 5, baslik: "Destek Dirençlerin Rol Değişimi ve Pozisyon Aç/Kapa", video: "" },
    { id: "D6", program: "D", sira: 6, baslik: "Trend Kanalları ve Yön Tespiti", video: "" },
    { id: "D7", program: "D", sira: 7, baslik: "Trend Yorumlanması ve Strateji Kurma", video: "" },
    { id: "D8", program: "D", sira: 8, baslik: "Trend Kırılımları ve Trend Değişimi", video: "" },
    { id: "D9", program: "D", sira: 9, baslik: "Mum Matematiği", video: "" },
    { id: "D10", program: "D", sira: 10, baslik: "İndikatörler (RSI, MACD, Bollinger Bandı, DMI ve ADX)", video: "" },
    { id: "D11", program: "D", sira: 11, baslik: "Hareketli Ortalamalar", video: "" },
    { id: "D12", program: "D", sira: 12, baslik: "Fibonacci", video: "" },
    { id: "D13", program: "D", sira: 13, baslik: "Uyumsuzluklar", video: "" },
    { id: "D14", program: "D", sira: 14, baslik: "Formasyonların Çalışma Prensipleri", video: "" },
    { id: "D15", program: "D", sira: 15, baslik: "Trend Devam Formasyonları", video: "" },
    { id: "D16", program: "D", sira: 16, baslik: "Trend Dönüş Formasyonları", video: "" },
    { id: "D17", program: "D", sira: 17, baslik: "Formasyonlar ve Göstergeler Arasındaki Etkileşim", video: "" },
    { id: "D18", program: "D", sira: 18, baslik: "Harmonik Formasyonlar", video: "" }
  ],
  dokumanKategorileri: ["Haftalık Analizler", "Makroekonomik Araştırmalar", "Finansal Eğitimler", "SPL 1. Düzey", "SPL 2. Düzey", "SPL 3. Düzey", "Türev Araçlar", "Videolu Anlatım"],
  dokumanlar: [
    { id: "d1", kategori: "Makroekonomik Araştırmalar", tarih: "2026-09-26", baslik: "Tera ve Pusula Fon Krizi: Haftalar Öncesinden Yaptığım Uyarılar ve Krizin Anatomisi", dosya: "dosya/tera-pusula-fon-krizi.pdf", demo: true }
  ],
  // erişim alanları: arsiv (video arşivi), dokuman, canli, forum, spl
  paketler: [
    { kod: "spl", ad: "SPL Soru Bankası", fiyat: "1.490 ₺", donem: "6 ay", vurgu: "Tüm düzeyler tek fiyat", erisim: ["spl"],
      maddeler: ["SPL 1, 2, 3. Düzey + Türev Araçlar", "Sınırsız 10 soruluk alıştırma", "25 soruluk gerçek sınav formatında denemeler", "Konu bazlı başarı analizi"], not: "Rakipler her düzeyi ayrı satıyor (1.200-1.600 ₺/düzey)." },
    { kod: "arsiv", ad: "Arşiv Paketi", fiyat: "4.900 ₺", donem: "1 yıl", vurgu: "Kendi hızınızda", erisim: ["arsiv", "dokuman"],
      maddeler: ["A-B-C-D programlarının tüm ders videoları", "Haftalık analizler ve makro araştırmalar", "Ders notları (PDF)", "Sertifika"], not: "Canlı eğitim ve forum dahil değildir." },
    { kod: "tam", ad: "Tam Paket", fiyat: "$500", donem: "1 yıl", vurgu: "En kapsamlı", erisim: ["arsiv", "dokuman", "canli", "forum", "spl"], one: true,
      maddeler: ["Haftalık canlı eğitimler", "Rütbeli yatırımcı forumu", "Tüm video arşivi ve dokümanlar", "SPL Soru Bankası dahil", "Kıdemli yatırımcıya ödüller"], not: "" }
  ],
  forumKategorileri: [
    { id: "altin", ad: "Altın", aciklama: "Altın ile ilgili analiz ve tartışmalar" },
    { id: "borsa", ad: "Borsa", aciklama: "Borsa İstanbul ve dünya borsaları ile ilgili tartışmalar" },
    { id: "egitim", ad: "Eğitim & Sorular", aciklama: "Derslerle ilgili sorular ve tartışmalar" },
    { id: "fx", ad: "FX", aciklama: "Döviz ve global piyasa enstrümanları" },
    { id: "genel", ad: "Genel Sohbet", aciklama: "Diğer her şey" }
  ],
  // puanlar (hocanın sistemi): paylaşım 5 · yorum 2 · beğeni almak 1 · beğeni vermek 1
  puan: { paylasim: 5, yorum: 2, begeniAl: 1, begeniVer: 1 },
  rutbeler: [
    { ad: "Acemi Yatırımcı", min: 0 }, { ad: "Yatırımcı", min: 30 }, { ad: "Deneyimli Yatırımcı", min: 100 },
    { ad: "Uzman Yatırımcı", min: 300 }, { ad: "Kıdemli Yatırımcı", min: 800, odul: "Kitap, ücretsiz SPL erişimi gibi ödüller" }
  ],
  // DERS DERS SINAV (22 Eki, 1903 spl.docx düzeni): ders adları + açıklamalar müşterinin kendi sitesindeki metinlerle BİREBİR; sıra = spl.docx sırası (toplam 42 ders).
  // Ad, Supabase rit.spl_terimler.ders / rit.sorular.konu ile aynıdır (22 Eki select: 42/42 eşleşti) ve soru havuzu bu ada göre süzülür.
  // Ekranda farklı bir ad gerekirse splDersEkranAdi'na { "DB adı": "ekran adı" } eklenir; eşleşme anahtarı her zaman DB adıdır.
  splDersEkranAdi: {},
  splDersAciklama: {
    "Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları": "Sermaye Piyasası Kanunu, TSPB meslek kuralları ve etik ilkeler.",
    "Sermaye Piyasası Araçları 1": "Paylar, borçlanma araçları, yatırım fonu katılma payları ve türev araçlar.",
    "Yatırım Kuruluşları": "Aracı kurumlar, yatırım hizmet ve faaliyetleri, portföy yöneticiliği ve yatırım danışmanlığı.",
    "Takas, Saklama ve Operasyon İşlemleri": "Takas, saklama, kaydileştirme ve BİAŞ işlemleri.",
    "Geniş Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları": "SPKn, tebliğler, meslek kuralları ve etik ilkelerin kapsamlı incelenmesi.",
    "Sermaye Piyasası Araçları 2": "İleri düzey sermaye piyasası araçları ve türev ürünler.",
    "Finansal Piyasalar": "Borsa İstanbul'un hukuki yapısı, piyasalar ve düzenlemeler.",
    "Finansal Yönetim ve Mali Analiz": "Finansal planlama, sermaye maliyeti, sermaye yapısı ve finansal analiz.",
    "Muhasebe ve Finansal Raporlama": "Finansal tablolar, muhasebe standartları ve raporlama esasları.",
    "Ticaret Hukuku": "Türk Ticaret Kanunu'na göre ticaret şirketleri ve anonim şirketler hukuku.",
    "Genel Ekonomi": "Para politikaları, maliye politikaları ve makroekonomik göstergeler.",
    "Temel Finans Matematiği ve Değerleme Yöntemleri": "Paranın zaman değeri, getiri-risk analizi, portföy teorisi ve varlık fiyatlama modelleri.",
    "Kurumlarda ve Sermaye Piyasasında Vergilendirme": "Kurumlar vergisi ve sermaye piyasası araçlarının vergilendirilmesi.",
    "Türev Araçlar, Piyasalar ve Risk Yönetimi": "Forward, futures, opsiyon ve swap sözleşmeleri, vadeli işlem piyasaları, teminatlandırma ve risk yönetiminde türev araçların kullanımı.",
    "Gayrimenkul Değerleme Esasları": "Değerleme ilkeleri, emsal karşılaştırma/maliyet/gelir yaklaşımları, değerleme matematiği, tapu-kadastro ve gayrimenkul finansmanı.",
    "Kredi Derecelendirmesi": "Kredi derecelendirme ve notlama esasları, kredi riski ölçümü, finansal analiz ve Basel Sermaye Uzlaşısı.",
    "Kurumsal Yönetim": "Kurumsal yönetim ilkeleri (eşitlik, şeffaflık, hesap verebilirlik, sorumluluk), yönetim kurulu yapısı, komiteler ve kurumsal yönetim derecelendirmesi.",
    "İnşaat ve Gayrimenkul Muhasebesi": "İnşaat sektörüne ilişkin genel esaslar, inşaat işletmelerinde muhasebe uygulamaları, hakediş, TFRS 15 ve ilgili vergi/sosyal güvenlik mevzuatı.",
    "Gayrimenkul Mevzuatı": "Medeni Kanun, İmar Kanunu, Kat Mülkiyeti Kanunu, Kamulaştırma, Tapu-Kadastro, Emlak Vergisi ve gayrimenkul değerleme kuruluşlarına ilişkin mevzuat.",
    "Bilgi Sistemleri Yönetimi ve Denetimi": "BS yönetişimi ve stratejisi, BS denetimi kavramları, ilgili SPK mevzuatı ve etik kurallar.",
    "Bilgi Sistemleri Geliştirilmesi ve Uygulanması": "Proje yönetimi, planlama teknikleri, sistem geliştirme yaşam döngüsü ve uygulama kontrolleri.",
    "Bilgi Sistemleri İşletimi": "Altyapı, hizmet/kapasite/performans yönetimi ve süreklilik (iş sürekliliği, felaket kurtarma).",
    "Bilgi Sistemleri Güvenliği": "Bilgi güvenliği yönetimi, varlık/fiziksel/ağ/erişim güvenliği, veri ve iz kayıtlarının güvenliği, üçüncü taraf risk yönetimi."
  },
  splDuzeyler: [
    // 9 lisans (1903 spl.php sırası). simge: app.js SPL_SIMGE (SVG; eski emoji 3️⃣/🔥/🏗️ bazı cihazlarda kırık görünüyordu)
    { kod: "spl1", ad: "SPL 1. Düzey", dersler: ["Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Sermaye Piyasası Araçları 1", "Yatırım Kuruluşları", "Takas, Saklama ve Operasyon İşlemleri"] },
    { kod: "spl2", ad: "SPL 2. Düzey", dersler: ["Geniş Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Sermaye Piyasası Araçları 2", "Finansal Piyasalar", "Finansal Yönetim ve Mali Analiz", "Muhasebe ve Finansal Raporlama", "Ticaret Hukuku"] },
    { kod: "spl3", ad: "SPL 3. Düzey", dersler: ["Genel Ekonomi", "Temel Finans Matematiği ve Değerleme Yöntemleri", "Kurumlarda ve Sermaye Piyasasında Vergilendirme"] },
    { kod: "turev", ad: "Türev Araçlar Lisansı", dersler: ["Geniş Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Sermaye Piyasası Araçları 1", "Sermaye Piyasası Araçları 2", "Yatırım Kuruluşları", "Finansal Piyasalar", "Temel Finans Matematiği ve Değerleme Yöntemleri", "Türev Araçlar, Piyasalar ve Risk Yönetimi", "Kurumlarda ve Sermaye Piyasasında Vergilendirme"] },
    { kod: "konut", ad: "Konut Değerleme Lisansı", dersler: ["Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Gayrimenkul Değerleme Esasları"] },
    { kod: "kredi", ad: "Kredi Derecelendirme Lisansı", dersler: ["Geniş Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Temel Finans Matematiği ve Değerleme Yöntemleri", "Ticaret Hukuku", "Muhasebe ve Finansal Raporlama", "Kredi Derecelendirmesi"] },
    { kod: "kurumsal", ad: "Kurumsal Yönetim Derecelendirme Lisansı", dersler: ["Geniş Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Temel Finans Matematiği ve Değerleme Yöntemleri", "Ticaret Hukuku", "Muhasebe ve Finansal Raporlama", "Kurumsal Yönetim"] },
    { kod: "gayrimenkul", ad: "Gayrimenkul Değerleme Lisansı", dersler: ["Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Gayrimenkul Değerleme Esasları", "İnşaat ve Gayrimenkul Muhasebesi", "Gayrimenkul Mevzuatı"] },
    { kod: "bilgisistem", ad: "Bilgi Sistemleri Bağımsız Denetim Lisansı", dersler: ["Dar Kapsamlı Sermaye Piyasası Mevzuatı ve Meslek Kuralları", "Bilgi Sistemleri Yönetimi ve Denetimi", "Bilgi Sistemleri Geliştirilmesi ve Uygulanması", "Bilgi Sistemleri İşletimi", "Bilgi Sistemleri Güvenliği"] }
  ],
  // c[0] doğru şık (gösterimde karışır) · a: açıklama · k: konu
  sorular: [], // canlıda Supabase rit.sorular (RLS)
  // ücretsiz üye kayıt anketi (hocanın sitesindeki sorular): yatırımcı profili verisi
  ilgiAlanlari: ["Borsa İstanbul", "ABD Borsaları", "Forex", "Altın", "Kripto", "Makro Ekonomi"],
  seviyeler: ["Başlangıç", "Orta", "İleri"]
};
