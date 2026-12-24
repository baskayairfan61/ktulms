// AI-SAHA LMS çekirdeği: örnek ders verisi, tarayıcıda kalıcı kayıt (localStorage), ortak kabuk (kenar çubuğu + sekme çubuğu),
// sayfa sayfası (sheet), bildirim (toast), not defteri ve rozet hesapları.
// Not: Bu prototipte veriler yalnızca bu tarayıcıda saklanır; çok kullanıcılı kullanım için sunucu/veritabanı gerekir.
(function () {
  'use strict';
  var KEY = 'aisaha-lms-d1';
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  function day(offset, h, m) { var d = new Date(TODAY); d.setDate(d.getDate() + offset); if (h == null) d.setHours(23, 59, 0, 0); else d.setHours(h, m || 0, 0, 0); return d.toISOString(); }

  // ---------- Dönem 1 içeriği: KTÜ Tıp Fakültesi 2026–2027 1. Sınıf Ders Programı ----------
  // Kurul tarihleri, başkanlar, anabilim dalı ders saatleri, oturumlar ve seçmeli dersler programdan alınmıştır.
  // Okumalar, kısa sınavlar, ödevler, devam sayıları ve not örnekleri prototip için örnek veridir.
  function at(ymd, h, m) { var p = ymd.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], h == null ? 23 : h, h == null ? 59 : (m || 0)).toISOString(); }
  var YEAR = { label: '2026–2027', coordinator: 'Dr. Öğr. Üyesi Ali Faruk Özyaşar', coordinatorVice: 'Dr. Öğr. Üyesi Gökhan Yıldız', room: 'Amfi 3 (Dönem 1)' };
  // Dönem 1 sınıf çıktıları (program, özet)
  var CLASS_GOALS = [
    ['Bilgi', 'Canlılığın temel özelliklerini, hücrenin yapısını ve biyomolekülleri açıklar.'],
    ['Bilgi', 'Biyoenerjetik, metabolizma, enzimler ve konsantrasyon kavramlarını açıklar.'],
    ['Bilgi', 'Homeostazisi ve organ sistemlerinin genel işleyişini açıklar.'],
    ['Bilgi', 'Sinir, kas, iskelet ve otonom sinir sisteminin yapı ve işlevini açıklar.'],
    ['Bilgi', 'Genetik, epigenetik, prenatal gelişim ve rekombinant DNA teknolojisini açıklar.'],
    ['Bilgi', 'Merkezi ve periferik sinir sistemini, duyusal ve bilişsel işlevleri açıklar.'],
    ['Bilgi', 'İletişim, psikoloji ve öğrenmenin temel kavramlarını açıklar.'],
    ['Bilgi', 'Elektromanyetik dalgalar, radyoaktivite, ışık ve sesin biyofiziğini açıklar.'],
    ['Bilgi', 'Sinirsel iletim, biyopotansiyeller ve elektrik akımının vücuda etkisini açıklar.'],
    ['Bilgi', 'Yetişkinde ilk yardım ilkelerini açıklar.'],
    ['Beceri', 'Laboratuvar kurallarına uyar ve ışık mikroskobunu kullanır.'],
    ['Beceri', 'Araştırma sorusu ve hipotez kurar, temel istatistik yöntemlerini uygular.'],
    ['Beceri', 'Erken klinik temas oturumlarında hasta ve sağlık ortamını gözlemler.'],
    ['Beceri', 'Steril eldiven giyer, koma pozisyonu verir, genel durum ve vital bulguları değerlendirir.'],
    ['Tutum', 'Temel sağlık hizmetlerini ve Türkiye’de sağlık örgütlenmesini tanır.'],
    ['Tutum', 'Sorumluluk alır, profesyonel davranır ve ekip üyesi olarak çalışır.']
  ];

  var COURSES = [
    { id: 'k1', no: 1, code: '1.01', title: 'Tıbba Giriş, Hücrenin Temel Yapısı ve Bileşenleri', short: 'D1-K1', term: 'Dönem 1 · 1. Ders Kurulu (1.01)', kind: 'kurul', state: 'done', color: 'navy', icon: 'cell',
      start: at('2026-09-09', 8, 0), exam: at('2026-11-06', 10, 0), weeks: 8,
      coordinator: 'Prof. Dr. Birgül Kural (Kurul başkanı)', teacher: 'Prof. Dr. Birgül Kural',
      vice: 'Dr. Öğr. Üyesi Bayram Toraman, Dr. Öğr. Üyesi Ali Faruk Özyaşar',
      disciplines: [['Tıbbi Biyokimya', 51, 16, 0], ['Genel (tanıtım, bağımsız çalışma, sınav)', 27, 5, 32], ['Tıbbi Biyoloji', 25, 24, 0], ['Anatomi', 20, 6, 0], ['Tıp Tarihi ve Etik', 17, 1, 0], ['Biyofizik', 17, 0, 0], ['Fizyoloji', 9, 4, 0], ['Göğüs Hastalıkları', 8, 0, 0], ['Tıbbi Mikrobiyoloji', 2, 0, 2], ['Tıp Eğitimi', 3, 1, 0], ['Halk Sağlığı', 3, 0, 0], ['İç Hastalıkları', 3, 0, 0], ['Tıbbi Farmakoloji', 3, 0, 0], ['Plastik, Rekonstrüktif ve Estetik Cerrahi', 0, 0, 2], ['Diğer klinik anabilim dalları (7 AD × 1 saat)', 7, 0, 0]],
      att: { t: [188, 195], p: [55, 57] },
      summary: 'Tıbba giriş, hücrenin yapısı, biyomoleküller ve enzimler, laboratuvar kuralları ve ışık mikroskobu. Entegre oturum: kistik fibroz.',
      goals: ['Canlılığın evrimini ve hücrenin temel özelliklerini açıklar.', 'Biyomoleküllerdeki fonksiyonel grupları tanır.', 'Tampon sistemlerini ve konsantrasyon hesaplarını açıklar.', 'Biyomoleküllerde yapı–fonksiyon ilişkisini kurar.', 'Enzimlerin yapısını, kinetiğini ve düzenlenmesini açıklar.', 'Hücre ve organellerin yapı ve işlevini açıklar.', 'Organ sistemlerini ve homeostazisi tanımlar.', 'Laboratuvar kurallarına uyar.', 'Mikroskop türlerini sayar; ışık mikroskobunu kullanır.', 'Bir hastalık örneği (kistik fibroz) üzerinden temel bilimleri ilişkilendirir.', 'Profesyonel tutum sergiler; tıp tarihi ve etiğin temel kavramlarını açıklar.'],
      sections: [
        { title: '1.–3. Hafta · Tıbba giriş ve biyomoleküller', items: [
          { id: 'k1-r1', type: 'okuma', title: 'Biyomoleküller ve fonksiyonel gruplar', mins: 12, body: [
            'Biyomoleküllerin dört ana sınıfı karbonhidratlar, lipitler, proteinler ve nükleik asitlerdir; hepsi karbon iskeleti üzerine kurulu fonksiyonel gruplar taşır.',
            'Hidroksil (–OH), karbonil (C=O), karboksil (–COOH), amino (–NH₂), sülfhidril (–SH) ve fosfat grupları molekülün çözünürlüğünü ve tepkimelerini belirler.',
            'Suyun polar yapısı ve hidrojen bağları, biyomoleküllerin hücre içindeki davranışını açıklar.'
          ] },
          { id: 'k1-r2', type: 'okuma', title: 'Tamponlar ve pH', mins: 10, body: [
            'Tampon, zayıf bir asit ile onun konjuge bazından oluşur ve pH değişimine direnç gösterir. Henderson–Hasselbalch: pH = pKa + log([A⁻]/[HA]).',
            'Kanın başlıca tamponu bikarbonat sistemidir; normal arteriyel pH 7,35–7,45 aralığındadır.'
          ] }
        ] },
        { title: '4.–8. Hafta · Hücre, enzimler ve mikroskopi', items: [
          { id: 'k1-r3', type: 'okuma', title: 'Hücre ve organeller', mins: 14, body: [
            'Plazma zarı akışkan mozaik modeline uyar; fosfolipit çift katmanı, kolesterol ve zar proteinlerinden oluşur.',
            'Mitokondri oksidatif fosforilasyonla ATP üretir; granüllü endoplazmik retikulum protein sentezler, Golgi aygıtı proteinleri paketler, lizozomlar hücre içi sindirimi yürütür.',
            'Kistik fibrozda CFTR klor kanalındaki bozukluk, zar proteini işlevinin klinik önemini gösteren klasik örnektir.'
          ] },
          { id: 'k1-q1', type: 'quiz', title: 'Kısa sınav: Hücre ve biyomoleküller', mins: 8, quiz: 'q-hucre' }
        ] }
      ] },
    { id: 'k2', no: 2, code: '1.02', title: 'Hücre Metabolizması ve Genetik', short: 'D1-K2', term: 'Dönem 1 · 2. Ders Kurulu (1.02)', kind: 'kurul', state: 'now', color: 'teal', icon: 'dna',
      start: at('2026-11-09', 8, 0), exam: at('2027-01-15', 10, 0), examEnd: '11:50', examWhere: 'Salonlar daha sonra açıklanacak', weeks: 10,
      coordinator: 'Prof. Dr. Ersan Kalay (Kurul başkanı)', teacher: 'Prof. Dr. Ersan Kalay', vice: 'Prof. Dr. Ahmet Alver',
      disciplines: [['Biyoistatistik ve Tıp Bilişimi', 34, 33, 0], ['Tıbbi Biyokimya', 46, 17, 0], ['Tıbbi Biyoloji', 50, 10, 1], ['Genel (tanıtım, bağımsız çalışma, sınav)', 8, 5, 21], ['Tıp Eğitimi', 2, 22, 0], ['Histoloji ve Embriyoloji', 16, 4, 0], ['Biyofizik', 18, 0, 0], ['Halk Sağlığı', 5, 0, 0], ['Acil Tıp', 3, 0, 0], ['İç Hastalıkları', 1, 0, 0], ['Tıbbi Patoloji', 1, 0, 0]],
      att: { t: [118, 124], p: [56, 60] },
      summary: 'Enerji metabolizması, genetik bilgi akışı, prenatal gelişim, biyoistatistik ve temel sağlık hizmetleri. Entegre oturum: kilo artışı ve obezite.',
      goals: ['Biyoenerjetiğin temel ilkelerini açıklar.', 'Karbonhidrat, lipit ve aminoasit metabolizmasındaki yolları ve düzenlenmelerini açıklar.', 'Genetik bilgi akışını, kalıtım modellerini ve epigenetiği açıklar.', 'Rekombinant DNA teknolojisini ve gen terapisini açıklar.', 'Prenatal gelişim dönemlerini açıklar.', 'Embriyo dışı oluşumları, doğum defektlerini ve prenatal tanıyı açıklar.', 'Elektromanyetik dalgaları ve radyoaktiviteyi açıklar.', 'Araştırma değişkenlerini tanımlar.', 'Verileri uygun grafik ve tablolarla özetler.', 'Olasılığın temel kurallarını uygular.', 'Hipotez kurar ve uygun testi seçer.', 'Temel sağlık hizmetlerini açıklar.', 'Türkiye’de sağlık örgütlenmesini açıklar.', 'Bir hastalık örneği (obezite) üzerinden temel bilimleri ilişkilendirir.', 'Profesyonel tutum sergiler.', 'Erişkinde ilk yardım ilkelerini açıklar.', 'Simüle ortamda genel durum ve vital bulguları değerlendirir.', 'Steril eldiven giyer.'],
      sections: [
        { title: '1.–3. Hafta · Biyoenerjetik ve karbonhidrat metabolizması', items: [
          { id: 'k2-r1', type: 'okuma', title: 'Biyoenerjetik ve ATP', mins: 12, body: [
            'Bir tepkimenin kendiliğinden yürüyüp yürümeyeceğini serbest enerji değişimi (ΔG) belirler; ΔG < 0 ise tepkime ekzergoniktir.',
            'Hücre, endergonik tepkimeleri ATP hidrolizine (ΔG°′ ≈ –7,3 kcal/mol) eşleyerek yürütür.',
            'Elektron taşıma zinciri ve oksidatif fosforilasyon iç mitokondri zarında gerçekleşir; NADH ve FADH₂’nin elektronları sonunda oksijene aktarılır.'
          ] },
          { id: 'k2-r2', type: 'okuma', title: 'Glikoliz, glukoneogenez ve glikojen', mins: 15, body: [
            'Glikoliz sitoplazmada bir glukozdan iki piruvat, net 2 ATP ve 2 NADH üretir. Hız kısıtlayıcı enzim fosfofruktokinaz-1’dir.',
            'Glukoneogenez açlıkta karaciğer ve böbrekte laktat, gliserol ve glukojenik aminoasitlerden glukoz yapar; glikolizin üç geri dönüşümsüz basamağı farklı enzimlerle aşılır.',
            'İnsülin glikojen sentezini, glukagon ve adrenalin glikojen yıkımını uyarır. Açlık–tokluk döngüsü bu hormonların dengesiyle düzenlenir.'
          ] },
          { id: 'k2-q1', type: 'quiz', title: 'Kısa sınav: Hücre metabolizması', mins: 8, quiz: 'q-metabolizma' }
        ] },
        { title: '4.–6. Hafta · Genetik bilgi akışı, ilk yardım ve beceriler', items: [
          { id: 'k2-r3', type: 'okuma', title: 'DNA’dan proteine', mins: 14, body: [
            'Replikasyon yarı korunumludur; DNA polimeraz yeni zinciri yalnızca 5′→3′ yönünde uzatır.',
            'Transkripsiyonda RNA polimeraz II ökaryotlarda mRNA öncüllerini sentezler; kapak ekleme, poli-A kuyruğu ve kırpılma (splicing) ile olgun mRNA oluşur.',
            'Translasyon ribozomda gerçekleşir; AUG başlangıç, UAA, UAG ve UGA bitiş kodonlarıdır.'
          ] },
          { id: 'k2-r4', type: 'okuma', title: 'Erişkinde ilk yardım ilkeleri', mins: 10, body: [
            'Önce olay yerinin, kendinin ve hastanın güvenliği sağlanır; 112 aranır.',
            'Bilinç değerlendirilir, hava yolu açılır (baş geri–çene yukarı), solunum 10 saniyeden kısa sürede kontrol edilir.',
            'Bilinci kapalı ama solunumu olan hastaya koma (derlenme) pozisyonu verilir; solunum yoksa temel yaşam desteğine başlanır.'
          ] },
          { id: 'k2-q2', type: 'quiz', title: 'Kısa sınav: İlk yardım ve vital bulgular', mins: 6, quiz: 'q-ilkyardim' }
        ] },
        { title: '7.–8. Hafta · Aminoasit metabolizması, kanser genetiği ve prenatal gelişim', items: [
          { id: 'k2-r5', type: 'okuma', title: 'Aminoasit yıkımı ve üre döngüsü', mins: 12, body: [
            'Aminoasitlerin amino grubu transaminasyonla glutamata aktarılır; glutamat dehidrogenaz serbest amonyak oluşturur.',
            'Amonyak karaciğerde üre döngüsüyle üreye çevrilir. Döngünün ilk iki basamağı mitokondride, kalanı sitoplazmada gerçekleşir.',
            'Üre döngüsü enzim eksikliklerinde hiperamonyemi gelişir; bu durum kusma, letarji ve bilinç bozukluğuyla seyreder.'
          ] },
          { id: 'k2-r6', type: 'okuma', title: 'Gelişmenin 3.–8. haftaları', mins: 10, body: [
            '3. haftada gastrulasyonla üç germ yaprağı (ektoderm, mezoderm, endoderm) oluşur.',
            '3.–8. haftalar embriyonik dönemdir; organ taslakları bu dönemde oluşur. Bu nedenle teratojenlere en duyarlı dönemdir.',
            '9. haftadan doğuma kadar süren fötal dönemde doku ve organlar büyür ve olgunlaşır.'
          ] },
          { id: 'k2-c1', type: 'vaka', title: 'Sanal hasta: Hipoglisemi (açlık–tokluk metabolizmasıyla ilişkilendir)', mins: 15, dx: 'hipoglisemi', due: at('2027-01-08') }
        ] },
        { title: '9.–10. Hafta · Genetik hastalıklar, biyoistatistik ve kurul sınavı', items: [
          { id: 'k2-r7', type: 'okuma', title: 'Hipotez testlerinin mantığı', mins: 12, body: [
            'Sıfır hipotezi (H₀) “fark yoktur” der; p değeri, H₀ doğruyken gözlenen kadar uç bir sonucun elde edilme olasılığıdır.',
            'p < 0,05 ise H₀ reddedilir. Gerçekte fark yokken H₀’ı reddetmek I. tip hata (α), fark varken reddetmemek II. tip hatadır (β).',
            'Sürekli verilerde iki bağımsız grup için t testi, kategorik verilerde ki-kare testi temel seçeneklerdir.'
          ] },
          { id: 'k2-c2', type: 'vaka', title: 'Sanal hasta: Diyabet ve ketoasidoz (insülin eksikliğinde metabolizma)', mins: 20, dx: 'dka', due: at('2027-01-12') },
          { id: 'k2-a1', type: 'odev', title: 'Ödev: Küçük bir veri setini özetle', mins: 40, due: at('2027-01-11'),
            prompt: 'Sınıfından topladığın (ya da öğretim üyesinin verdiği) 20 kişilik boy–kilo verisinde değişken türlerini belirt, ortalama, ortanca ve standart sapmayı hesapla, uygun bir grafik seç ve gerekçelendir. Bir araştırma sorusu ve buna uygun H₀/H₁ yaz. En az 150 kelime.' },
          { id: 'k2-q3', type: 'quiz', title: 'Kısa sınav: Genetik ve biyoistatistik', mins: 8, quiz: 'q-genetik', due: at('2027-01-13') }
        ] }
      ] },
    { id: 'k3', no: 3, code: '1.03', title: 'Doku ve Kas-İskelet Sistemi', short: 'D1-K3', term: 'Dönem 1 · 3. Ders Kurulu (1.03)', kind: 'kurul', state: 'next', color: 'ocean', icon: 'bone',
      start: at('2027-02-15', 8, 0), exam: at('2027-04-16', 13, 30), weeks: 8,
      coordinator: 'Prof. Dr. Engin Yenilmez (Kurul başkanı)', teacher: 'Prof. Dr. Engin Yenilmez', vice: 'Doç. Dr. Mukadder Okuyan',
      disciplines: [['Anatomi', 48, 61, 0], ['Histoloji ve Embriyoloji', 37, 25, 0], ['Fizyoloji', 39, 11, 0], ['Genel (tanıtım, bağımsız çalışma, sınav)', 3, 4, 27], ['Biyofizik', 12, 0, 0], ['Tıp Eğitimi', 0, 7, 0], ['Tıbbi Biyokimya', 6, 0, 0], ['Halk Sağlığı', 4, 0, 0], ['Biyoistatistik ve Tıp Bilişimi', 2, 0, 0], ['Aile Hekimliği', 2, 0, 0], ['Nöroloji', 2, 0, 0], ['Ortopedi ve Travmatoloji', 2, 0, 0], ['Fiziksel Tıp ve Rehabilitasyon', 0, 1, 0], ['Radyoloji', 1, 0, 0], ['Dekanlık', 1, 0, 0]],
      att: { t: [0, 0], p: [0, 0] },
      summary: 'Temel dokular, kas-iskelet sisteminin anatomisi, histolojisi ve fizyolojisi. Beceriler: temel yaşam desteği, atel, bandaj ve turnike. Entegre oturum: osteoartrit.',
      goals: ['Epitel, bağ, kas ve sinir dokusunun yapısını açıklar.', 'Kemik, eklem ve kasların anatomisini açıklar.', 'Kas kasılmasının mekanizmasını açıklar.', 'Kas-iskelet sisteminin biyofiziğini açıklar.', 'Bir hastalık örneği (osteoartrit) üzerinden temel bilimleri ilişkilendirir.', 'Probleme dayalı öğrenim oturumlarına etkin katılır.', 'Erişkinde temel yaşam desteği uygular.', 'Atel, bandaj ve turnike uygular.'],
      sections: [
        { title: '1. Hafta · Temel dokular', items: [
          { id: 'k3-r1', type: 'okuma', title: 'Dört temel doku', mins: 10, body: [
            'Vücut dört temel dokudan oluşur: epitel, bağ, kas ve sinir dokusu.',
            'Epitel doku yüzeyleri örter ve bezleri oluşturur; bazal membran üzerine oturur ve damar içermez.',
            'Kas dokusu iskelet, kalp ve düz kas olmak üzere üçe ayrılır; iskelet kası çizgili ve istemlidir.'
          ] },
          { id: 'k3-q1', type: 'quiz', title: 'Kısa sınav: Doku ve kas-iskelet', mins: 6, quiz: 'q-doku', due: at('2027-02-26') }
        ] }
      ] },
    { id: 'k4', no: 4, code: '1.04', title: 'Merkezi Sinir Sistemi (Nörolojik Bilimler)', short: 'D1-K4', term: 'Dönem 1 · 4. Ders Kurulu (1.04)', kind: 'kurul', state: 'next', color: 'slate', icon: 'brain',
      start: at('2027-04-19', 8, 0), exam: at('2027-06-25', 10, 0), weeks: 9,
      coordinator: 'Doç. Dr. Ömer Faruk Kalkan (Kurul başkanı)', teacher: 'Doç. Dr. Ömer Faruk Kalkan', vice: 'Öğr. Gör. Dr. Ali Yavuz Uzun, Dr. Öğr. Üyesi Aykut Karahan',
      disciplines: [['Genel (tanıtım, bağımsız çalışma, sınav)', 8, 20, 54], ['Anatomi', 42, 34, 0], ['Fizyoloji', 32, 10, 0], ['Ruh Sağlığı ve Hastalıkları', 28, 0, 0], ['Histoloji ve Embriyoloji', 9, 9, 0], ['Biyofizik', 10, 0, 0], ['Tıp Eğitimi', 1, 5, 0], ['Nöroloji', 3, 0, 0], ['Tıp Tarihi ve Etik', 2, 0, 0], ['Çocuk ve Ergen Ruh Sağlığı', 2, 0, 0], ['Göz Hastalıkları', 2, 0, 0], ['Aile Hekimliği', 1, 0, 0], ['Kulak Burun Boğaz', 1, 0, 0]],
      att: { t: [0, 0], p: [0, 0] },
      summary: 'Merkezi ve periferik sinir sistemi, duyular, davranış bilimleri. Beceriler: koma pozisyonu, hava yolundan yabancı cisim çıkarma, dış kanama kontrolü. Entegre oturum: yüz felci.',
      goals: ['Merkezi ve periferik sinir sisteminin anatomisini açıklar.', 'Sinirsel iletimi ve biyopotansiyelleri açıklar.', 'Duyusal ve motor sistemlerin işleyişini açıklar.', 'Öğrenme, bellek ve bilişsel işlevlerin temelini açıklar.', 'İletişimin ve psikolojinin temel kavramlarını açıklar.', 'Bir hastalık örneği (yüz felci) üzerinden temel bilimleri ilişkilendirir.', 'Koma pozisyonu verir.', 'Hava yolundaki yabancı cismi uzaklaştırır ve dış kanamayı durdurur.'],
      sections: [
        { title: '1. Hafta · Nöron ve sinaptik iletim', items: [
          { id: 'k4-r1', type: 'okuma', title: 'Aksiyon potansiyeli', mins: 10, body: [
            'Nöronun dinlenim zar potansiyeli yaklaşık –70 mV’tur; Na⁺/K⁺-ATPaz ve K⁺ sızıntı kanallarıyla korunur.',
            'Eşik aşılınca voltaj kapılı Na⁺ kanalları açılır (depolarizasyon), ardından K⁺ kanalları açılarak repolarizasyon olur.',
            'Miyelinli liflerde iletim Ranvier boğumları arasında sıçrayarak (saltatorik) ve daha hızlı gerçekleşir.'
          ] },
          { id: 'k4-c1', type: 'vaka', title: 'Sanal hasta: Baş ağrısı (migren)', mins: 15, dx: 'migren' },
          { id: 'k4-q1', type: 'quiz', title: 'Kısa sınav: Sinir sistemi', mins: 6, quiz: 'q-mss' }
        ] }
      ] },
    { id: 'ib', title: 'İletişim Becerileri Dikey Koridoru', short: 'İB', term: 'Dönem 1 · Yıl boyu süren program', kind: 'boylamsal', state: 'now', color: 'teal', icon: 'steth',
      coordinator: 'Program tanıtımı: Prof. Dr. Mukaddes Kalyoncu', teacher: 'Prof. Dr. Mukaddes Kalyoncu',
      disciplines: [], att: null,
      summary: 'Hekim–hasta iletişimi ve görüşmenin temelleri. A-01…A-04 oturumları kurullara yayılmıştır; sanal hasta görüşmeleri bu programın pratiğidir.',
      goals: ['Etkili iletişimin temel öğelerini açıklar.', 'Görüşmeyi kendini tanıtarak ve açık uçlu soruyla başlatır.', 'Etkin dinleme ve empati gösterir.'],
      sections: [
        { title: 'A-01 / A-02 · Görüşmenin temelleri', items: [
          { id: 'ib-r1', type: 'okuma', title: 'Hasta görüşmesinin bölümleri', mins: 10, body: [
            'Görüşmeye kendini tanıtarak ve hastanın adını sorarak başla; ardından açık uçlu bir soru sor (“Sizi buraya getiren nedir?”).',
            'Standart öykü: kimlik bilgileri, başvuru yakınması, şimdiki hastalık öyküsü, özgeçmiş, soygeçmiş, sosyal öykü ve sistemlerin sorgulanması.',
            'Hastanın sözünü kesme, anlattığını kendi cümlelerinle özetleyerek doğru anladığını teyit et.'
          ] },
          { id: 'ib-q1', type: 'quiz', title: 'Kısa sınav: Görüşme teknikleri', mins: 6, quiz: 'q-anamnez' }
        ] },
        { title: 'A-03 / A-04 · Sanal hasta ile görüşme pratiği', items: [
          { id: 'ib-c1', type: 'vaka', title: 'Sanal hasta: Rastgele hasta ile görüşme 1', mins: 20, vaka: '', due: at('2027-01-06', 15, 0) },
          { id: 'ib-c2', type: 'vaka', title: 'Sanal hasta: Rastgele hasta ile görüşme 2', mins: 20, vaka: '' }
        ] }
      ] },
    { id: 'hb', title: 'Temel Hekimlik Becerileri', short: 'HB', term: 'Dönem 1 · Kurullara yayılan beceri uygulamaları', kind: 'boylamsal', state: 'now', color: 'ocean', icon: 'task',
      coordinator: 'Hekimlik Becerileri Uygulama Laboratuvarı (B1)', teacher: 'Beceri laboratuvarı eğitmenleri',
      disciplines: [], att: null,
      summary: 'El yıkama, genel durum ve bilinç değerlendirme, steril eldiven, temel yaşam desteği, koma pozisyonu ve ilk yardım becerileri. Uygulamalar beceri karnesine işlenir.',
      goals: ['El yıkama ve steril eldiven giyme adımlarını uygular.', 'Genel durum, bilinç ve vital bulguları değerlendirir.', 'Erişkinde temel yaşam desteği uygular.', 'Koma pozisyonu verir.'],
      sections: [
        { title: 'Beceri rehberleri', items: [
          { id: 'hb-r1', type: 'okuma', title: 'Vital bulgular: normal değerler', mins: 8, body: [
            'Erişkinde normal değerler: nabız 60–100/dk, solunum sayısı 12–20/dk, kan basıncı 120/80 mmHg’nin altı ideal, vücut sıcaklığı (aksiller) 36–37 °C, SpO₂ %95 ve üzeri.',
            'Nabız sayılırken ritim ve dolgunluk da değerlendirilir; solunum sayısı hastaya fark ettirilmeden sayılır.'
          ] },
          { id: 'hb-r2', type: 'okuma', title: 'Steril eldiven giyme adımları', mins: 6, body: [
            'Eller yıkanıp kurulanır; eldiven paketi temiz, kuru bir yüzeyde dış ambalajına dokunularak açılır.',
            'İlk eldiven yalnızca içe kıvrılmış manşetinden tutularak giyilir; ikinci eldiven, eldivenli parmaklar manşetin altına sokularak giyilir.',
            'Eldivenli eller bel hizasının üzerinde ve görüş alanında tutulur; steril olmayan bir yüzeye dokunulursa eldiven değiştirilir.'
          ] }
        ] }
      ] }
  ];

  COURSES.push({ id: 'ozd', title: 'Ortak zorunlu dersler', short: 'OZD', term: 'Dönem 1 · Yıl boyu', kind: 'ortak', state: 'now', color: 'slate', icon: 'doc',
    coordinator: 'Yabancı Dil · Atatürk İlkeleri ve İnkılap Tarihi', teacher: '', disciplines: [], att: null,
    summary: 'Üniversite ortak zorunlu dersleri. Ders saatleri programda kurul derslerinin arasına yerleştirilmiştir.', goals: [], sections: [] });

  // Kurul teorik sınavları dışındaki sınavlar (program)
  var EXTRA_EXAMS = [
    { id: 'x-ata', course: 'ozd', type: 'Ara sınav', title: 'Atatürk İlkeleri ve İnkılap Tarihi ara sınavı', date: at('2026-11-16', 9, 0), where: '' },
    { id: 'x-k3p', course: 'k3', type: 'Pratik', title: 'Anatomi ve Histoloji pratik sınavı', date: at('2027-04-14', 8, 0), where: 'Anatomi ve Histoloji laboratuvarları' },
    { id: 'x-k4p', course: 'k4', type: 'Pratik', title: 'Anatomi zilli sınav ve Histoloji laboratuvar sınavı', date: at('2027-06-15', 8, 0), where: 'Anatomi ve Histoloji laboratuvarları' },
    { id: 'x-k4s', course: 'k4', type: 'Sözlü', title: 'Anatomi sözlü sınavı', date: at('2027-06-16', 8, 0), noTime: true, where: 'Saat ve grup listesi ilan edilecek' }
  ];

  // Seçmeli dersler (program). mine: öğrencinin seçtiği dersler (örnek)
  var ELECTIVES = [
    { code: 'TIP1017', title: 'Nefes Farkındalığı', from: '2026-10-07', to: '2026-11-18', chair: 'Prof. Dr. Bahanur Çekiç', dept: 'Anesteziyoloji ve Reanimasyon' },
    { code: 'TIP1019', title: 'Tıp Tarihindeki Salgın Hastalıklar', from: '2026-10-07', to: '2026-11-04', chair: 'Dr. Öğr. Üyesi Fevziye Başkan', dept: 'Çocuk Sağlığı ve Hastalıkları', where: 'B3 dersliği', mine: true },
    { code: 'TIP1021', title: 'Bilimin Felsefesi', from: '2026-10-07', to: '2026-11-04', chair: 'Prof. Dr. Celal Kurtuluş Buruk', dept: 'Tıbbi Mikrobiyoloji', where: 'Amfi 3' },
    { code: 'TIP1001', title: 'Etkili Sunum Teknikleri ve PowerPoint', from: '2026-11-18', to: '2026-12-02', chair: 'Doç. Dr. Elif Ateş', dept: 'Aile Hekimliği', where: 'Amfi 2', mine: true },
    { code: 'TIP1057', title: 'Drama', from: '2026-11-18', to: '2026-12-16', chair: 'Öğr. Gör. Dr. Yasemin Türk', dept: 'Dekanlık', where: 'O3 dersliği' },
    { code: 'TIP1025', title: 'Kahve Tarihi ve Kültürü', from: '2027-02-24', to: '2027-03-31', chair: 'Prof. Dr. Mukaddes Kalyoncu', dept: '' },
    { code: 'TIP1029', title: 'Pulların Dünyasına Yolculuk', from: '2027-02-24', to: '2027-03-24', chair: 'Prof. Dr. Ersin Yarış', dept: '' },
    { code: 'TIP1033', title: 'Eleştirel Film Okumaları: Sinema ve Etik', from: '2027-02-24', to: '2027-03-24', chair: 'Doç. Dr. Şükrü Keleş', dept: '' },
    { code: 'TIP1027', title: 'Kök Hücre', from: '2027-04-14', to: '2027-05-12', chair: 'Prof. Dr. Yavuz Tekelioğlu', dept: 'Histoloji ve Embriyoloji', where: 'O2 dersliği', mine: true },
    { code: 'TIP1053', title: 'Web Tasarımı', from: '2027-04-14', to: '2027-05-12', chair: 'Doç. Dr. Burçin Kurt', dept: 'Biyoistatistik ve Tıp Bilişimi', where: 'Bilgisayar salonu' }
  ];

  var QUIZZES = {
    'q-hucre': { title: 'Hücre ve biyomoleküller', pass: 60, questions: [
      { q: 'ATP’nin büyük kısmı hücrenin hangi organelinde üretilir?', o: ['Golgi aygıtı', 'Mitokondri', 'Lizozom', 'Granülsüz endoplazmik retikulum'], a: 1, e: 'Oksidatif fosforilasyon iç mitokondri zarında gerçekleşir.' },
      { q: 'Kanın başlıca tampon sistemi hangisidir?', o: ['Fosfat tamponu', 'Bikarbonat tamponu', 'Hemoglobin dışı proteinler', 'Amonyum tamponu'], a: 1, e: 'Ekstraselüler sıvıda en önemli tampon bikarbonat/karbonik asit sistemidir.' },
      { q: 'Kistik fibrozda bozuk olan protein hangisidir?', o: ['Na⁺/K⁺-ATPaz', 'CFTR klor kanalı', 'Akuaporin', 'Glukoz taşıyıcısı GLUT4'], a: 1, e: 'CFTR geni mutasyonu klor kanalının işlevini bozar.' },
      { q: 'Enzimin Km değeri neyi gösterir?', o: ['Maksimum hızı', 'Maksimum hızın yarısına ulaşıldığı substrat derişimini', 'Enzim miktarını', 'Aktivasyon enerjisini'], a: 1, e: 'Km küçükse enzimin substrata ilgisi yüksektir.' },
      { q: 'Proteinleri paketleyip hücre içi ve dışı hedeflere yönlendiren organel hangisidir?', o: ['Golgi aygıtı', 'Çekirdekçik', 'Peroksizom', 'Sentriyol'], a: 0, e: 'Golgi aygıtı proteinleri işler, paketler ve yönlendirir.' }
    ] },
    'q-metabolizma': { title: 'Hücre metabolizması', pass: 60, questions: [
      { q: 'Glikolizin hız kısıtlayıcı enzimi hangisidir?', o: ['Heksokinaz', 'Fosfofruktokinaz-1', 'Piruvat kinaz', 'Aldolaz'], a: 1, e: 'PFK-1, fruktoz-2,6-bisfosfat ve AMP ile uyarılır, ATP ve sitratla baskılanır.' },
      { q: 'Glikojen yıkımını uyaran hormon hangisidir?', o: ['İnsülin', 'Glukagon', 'Aldosteron', 'Oksitosin'], a: 1, e: 'Glukagon (ve adrenalin) glikojen fosforilazı aktive eder.' },
      { q: 'Üre döngüsü başlıca hangi organda gerçekleşir?', o: ['Böbrek', 'Karaciğer', 'Kas', 'Beyin'], a: 1, e: 'Amonyak karaciğerde üre döngüsüyle üreye dönüştürülür.' },
      { q: 'ΔG’si negatif olan bir tepkime için hangisi doğrudur?', o: ['Endergoniktir', 'Kendiliğinden yürüyebilir', 'Enerji gerektirir', 'Asla gerçekleşmez'], a: 1, e: 'ΔG < 0 olan tepkimeler ekzergoniktir; hızını ise enzimler belirler.' },
      { q: 'Uzamış açlıkta beynin kullandığı başlıca alternatif yakıt hangisidir?', o: ['Yağ asitleri', 'Keton cisimleri', 'Laktat', 'Gliserol'], a: 1, e: 'Uzamış açlıkta beyin enerjisinin önemli kısmını keton cisimlerinden sağlar.' }
    ] },
    'q-genetik': { title: 'Genetik ve biyoistatistik', pass: 60, questions: [
      { q: 'Otozomal dominant kalıtımda heterozigot bir ebeveynin çocuğunun hastalığı alma olasılığı nedir?', o: ['%25', '%50', '%75', '%100'], a: 1, e: 'Her gebelikte olasılık %50’dir.' },
      { q: 'Hangisi bir bitiş (stop) kodonudur?', o: ['AUG', 'UAA', 'GCA', 'UUU'], a: 1, e: 'UAA, UAG ve UGA bitiş kodonlarıdır; AUG başlangıç kodonudur.' },
      { q: 'Gerçekte fark yokken H₀’ın reddedilmesi hangi hatadır?', o: ['I. tip hata', 'II. tip hata', 'Örnekleme hatası', 'Ölçüm hatası'], a: 0, e: 'I. tip hata olasılığı α ile gösterilir; genellikle 0,05 alınır.' },
      { q: 'Kategorik iki değişken arasındaki ilişkiyi sınamak için en uygun test hangisidir?', o: ['Bağımsız gruplarda t testi', 'Ki-kare testi', 'Pearson korelasyonu', 'Eşleştirilmiş t testi'], a: 1, e: 'Kategorik veriler çapraz tabloda ki-kare testiyle karşılaştırılır.' },
      { q: 'Organogenezin gerçekleştiği ve teratojenlere en duyarlı dönem hangisidir?', o: ['1.–2. haftalar', '3.–8. haftalar', '9.–20. haftalar', 'Son trimester'], a: 1, e: 'Embriyonik dönem (3.–8. haftalar) organ taslaklarının oluştuğu dönemdir.' }
    ] },
    'q-ilkyardim': { title: 'İlk yardım ve vital bulgular', pass: 60, questions: [
      { q: 'İlk yardımda ilk adım hangisidir?', o: ['Hastayı hemen taşımak', 'Olay yerinin ve kendinin güvenliğini sağlamak', 'Su içirmek', 'Kalp masajına başlamak'], a: 1, e: 'Önce güvenlik sağlanır, ardından hasta değerlendirilir ve 112 aranır.' },
      { q: 'Bilinci kapalı, solunumu normal olan hastaya hangi pozisyon verilir?', o: ['Sırtüstü, bacaklar yukarıda', 'Koma (derlenme) pozisyonu', 'Yarı oturur pozisyon', 'Yüzüstü'], a: 1, e: 'Koma pozisyonu hava yolunu açık tutar ve aspirasyonu önler.' },
      { q: 'Erişkinde normal istirahat solunum sayısı hangisidir?', o: ['6–10/dk', '12–20/dk', '24–30/dk', '30–40/dk'], a: 1, e: 'Erişkinde normal solunum sayısı 12–20/dk’dır.' },
      { q: 'Solunum kontrolü en fazla ne kadar sürmelidir?', o: ['10 saniye', '30 saniye', '1 dakika', '2 dakika'], a: 0, e: 'Bak–dinle–hisset 10 saniyeyi geçmemelidir.' }
    ] },
    'q-doku': { title: 'Doku ve kas-iskelet', pass: 60, questions: [
      { q: 'Hangisi dört temel dokudan biri DEĞİLDİR?', o: ['Epitel doku', 'Bağ doku', 'Kan dokusu ayrı bir temel dokudur', 'Sinir dokusu'], a: 2, e: 'Kan özelleşmiş bir bağ dokusudur; temel dokular epitel, bağ, kas ve sinir dokusudur.' },
      { q: 'Kas kasılmasını başlatan iyon hangisidir?', o: ['Na⁺', 'Ca²⁺', 'Cl⁻', 'HCO₃⁻'], a: 1, e: 'Sarkoplazmik retikulumdan salınan Ca²⁺ troponine bağlanır.' },
      { q: 'Epitel dokunun özelliği hangisidir?', o: ['Bol damar içerir', 'Bazal membran üzerine oturur', 'Hücreler arası madde fazladır', 'Kasılabilir'], a: 1, e: 'Epitel damarsızdır ve bazal membran üzerine oturur.' }
    ] },
    'q-mss': { title: 'Sinir sistemi', pass: 60, questions: [
      { q: 'Nöronun dinlenim zar potansiyeli yaklaşık kaçtır?', o: ['+30 mV', '0 mV', '–70 mV', '–120 mV'], a: 2, e: 'Dinlenim zar potansiyeli yaklaşık –70 mV’tur.' },
      { q: 'Depolarizasyondan sorumlu kanallar hangileridir?', o: ['Voltaj kapılı Na⁺ kanalları', 'K⁺ sızıntı kanalları', 'Cl⁻ kanalları', 'Akuaporinler'], a: 0, e: 'Eşik aşılınca voltaj kapılı Na⁺ kanalları açılır.' },
      { q: 'Saltatorik iletim hangi yapı sayesinde olur?', o: ['Dendrit', 'Ranvier boğumları', 'Sinaptik yarık', 'Nissl cisimcikleri'], a: 1, e: 'Miyelinli liflerde uyarı boğumdan boğuma sıçrar.' }
    ] },
    'q-anamnez': { title: 'Görüşme teknikleri', pass: 60, questions: [
      { q: 'Hangisi açık uçlu bir sorudur?', o: ['Ağrınız sol kolunuza vuruyor mu?', 'Sigara içiyor musunuz?', 'Bize şikâyetinizi anlatır mısınız?', 'Ateşiniz var mı?'], a: 2, e: 'Açık uçlu sorular hastanın kendi anlatımını teşvik eder.' },
      { q: 'Soygeçmiş neyi sorgular?', o: ['Geçirilmiş ameliyatları', 'Ailedeki hastalıkları', 'Kullanılan ilaçları', 'Mesleki maruziyeti'], a: 1, e: 'Soygeçmiş = aile öyküsü.' },
      { q: 'Günde 1 paket sigarayı 20 yıldır içen hastanın öyküsü kaç paket-yıldır?', o: ['10', '20', '40', '1'], a: 1, e: '1 paket × 20 yıl = 20 paket-yıl.' },
      { q: 'Görüşmenin başında ilk yapılması gereken hangisidir?', o: ['Hemen fizik muayeneye geçmek', 'Kendini tanıtıp hastanın adını sormak', 'İlaçlarını sormak', 'Tanıyı söylemek'], a: 1, e: 'Kendini tanıtmak güven ilişkisinin ilk adımıdır.' }
    ] }
  };

  // Oturumlar (program). Yer belirtilmeyenler Amfi 3 (Dönem 1).
  var A3 = 'Amfi 3 (Dönem 1)', LB = 'Tıbbi Mikrobiyoloji - Biyokimya Laboratuvarı', B1 = 'Hekimlik Becerileri Uygulama Laboratuvarı (B1)';
  var SESSIONS = [
    ['2026-12-02', 15, 0, 'İletişim Becerileri Programı tanıtımı', A3 + ' · Prof. Dr. Mukaddes Kalyoncu', 'ib'],
    ['2026-12-16', 15, 0, 'İletişim Becerileri Dikey Koridoru: A-01 / A-02', 'Gruplara göre · 15:00–16:45', 'ib'],
    ['2026-12-21', 9, 0, 'Biyokimya · Karbonhidrat metabolizmasının düzenlenmesi', A3 + ' · Prof. Dr. Ahmet Alver', 'k2'],
    ['2026-12-21', 13, 0, 'Tıbbi Biyoloji · Kanser hücresi', A3 + ' · Prof. Dr. Figen Celep Eyüboğlu', 'k2'],
    ['2026-12-21', 15, 0, 'Biyokimya · Proteinlerin sindirimi', A3 + ' · Prof. Dr. Süleyman Caner Karahan', 'k2'],
    ['2026-12-22', 8, 0, 'Biyokimya · Glikojen metabolizması', A3 + ' · Prof. Dr. Ahmet Alver', 'k2'],
    ['2026-12-22', 10, 0, 'Embriyoloji · Gelişmenin 3.–8. haftaları', A3 + ' · Gökçen Kerimoğlu', 'k2'],
    ['2026-12-22', 13, 0, 'Tıbbi Biyoloji · Kanser genetiği', A3 + ' · Prof. Dr. Figen Celep Eyüboğlu', 'k2'],
    ['2026-12-22', 15, 0, 'Biyokimya · Aminoasit yıkımı ve üre devri', A3 + ' · Prof. Dr. Süleyman Caner Karahan', 'k2'],
    ['2026-12-23', 9, 0, 'Entegre oturum: Kilo artışı–fazlalığı (Obezite)', A3 + ' · 09:00–11:45 · Yenilmez, Alver, Toraman, Kurt, Üçüncü', 'k2'],
    ['2026-12-23', 13, 0, 'Seçmeli ders saati', 'Seçmeli dersin dersliği · 13:00–14:45', 'k2'],
    ['2026-12-24', 8, 0, 'Lab: Kan proteinlerinin kimyasal çözeltilerle ayrılması', LB + ' · 08:00–11:45', 'k2'],
    ['2026-12-24', 13, 0, 'Biyokimya · Aminoasit yıkımı', A3, 'k2'],
    ['2026-12-24', 14, 0, 'Biyokimya · Aminoasit sentezi', A3, 'k2'],
    ['2026-12-24', 15, 0, 'Tıbbi Biyoloji · Prenatal tanı', A3 + ' · Prof. Dr. Figen Celep Eyüboğlu', 'k2'],
    ['2026-12-25', 8, 0, 'Biyokimya · Aminoasit sentezi', A3 + ' · 08:00–09:45', 'k2'],
    ['2026-12-25', 13, 0, 'Lab: Kan proteinlerinin ayrılması (devam)', LB + ' · 13:00–16:45', 'k2'],
    ['2026-12-28', 10, 0, 'Yabancı Dil', '10:00–11:45', 'ozd'],
    ['2026-12-28', 13, 0, 'Biyokimya · Pürin ve pirimidin sentezi', A3 + ' · Prof. Dr. Hüseyin Yaman', 'k2'],
    ['2026-12-28', 15, 0, 'Tıbbi Biyoloji · Poligenik ve multifaktöriyel kalıtım', A3 + ' · Prof. Dr. Ersan Kalay', 'k2'],
    ['2026-12-29', 10, 0, 'Klinikle erken temas: Kanser', A3 + ' · Prof. Dr. Evren Kara (İç Hastalıkları)', 'k2'],
    ['2026-12-29', 13, 0, 'Biyokimya · Porfirin sentezi', A3 + ' · Prof. Dr. Hüseyin Yaman', 'k2'],
    ['2026-12-29', 15, 0, 'Tıbbi Biyoloji · Popülasyon genetiği', A3 + ' · Prof. Dr. Ersan Kalay', 'k2'],
    ['2026-12-29', 16, 0, 'Halk Sağlığı · Toplum temelli hekimlik', A3 + ' · Dr. Öğr. Üyesi Melih İmamoğlu', 'k2'],
    ['2026-12-30', 8, 0, 'Embriyoloji · Fötal dönem', A3 + ' · Gökçen Kerimoğlu', 'k2'],
    ['2026-12-30', 10, 0, 'Biyokimya · Aminoasit yıkımı', A3, 'k2'],
    ['2026-12-30', 13, 0, 'Seçmeli ders saati', 'Seçmeli dersin dersliği · 13:00–14:45', 'k2'],
    ['2026-12-31', 8, 0, 'Lab: Elektroforez ve HPLC', LB + ' · 08:00–11:45', 'k2'],
    ['2026-12-31', 13, 0, 'Tıbbi Biyoloji · Genetik hastalıkların moleküler mekanizmaları', A3 + ' · Prof. Dr. Ersan Kalay', 'k2'],
    ['2027-01-04', 8, 0, 'Tıbbi Biyoloji · Genetik hastalık örnekleri', A3, 'k2'],
    ['2027-01-04', 10, 0, 'Yabancı Dil', '10:00–11:45', 'ozd'],
    ['2027-01-04', 13, 0, 'Lab: Elektroforez', LB + ' · 13:00–16:45', 'k2'],
    ['2027-01-05', 9, 0, 'Tıbbi Biyoloji · Genetik hastalık örnekleri', A3, 'k2'],
    ['2027-01-05', 10, 0, 'Biyokimya · Metabolik yolakların düzenlenmesi', A3 + ' · Prof. Dr. Yüksel Aliyazıcıoğlu', 'k2'],
    ['2027-01-06', 8, 0, 'Embriyoloji · Embriyo dışı oluşumlar ve doğum defektleri', A3 + ' · Gökçen Kerimoğlu', 'k2'],
    ['2027-01-06', 10, 0, 'Tıbbi Biyoloji · Rekombinant DNA teknolojisi', A3 + ' · Prof. Dr. Ersan Kalay', 'k2'],
    ['2027-01-06', 13, 0, 'Seçmeli ders saati', 'Seçmeli dersin dersliği · 13:00–14:45', 'k2'],
    ['2027-01-06', 15, 0, 'İletişim Becerileri Dikey Koridoru: A-03 / A-04', 'Gruplara göre · Dr. Öğr. Üyesi Fevziye Başkan, Selcen Abidin', 'ib'],
    ['2027-01-07', 13, 0, 'Biyokimya · Metabolik yolakların düzenlenmesi', A3, 'k2'],
    ['2027-01-07', 14, 0, 'Panel: Tüp bebek ve prenatal tanı', A3 + ' · 14:00–16:45 · Güvendağ Güven, Celep Eyüboğlu, Öztürk Okatan', 'k2'],
    ['2027-01-08', 8, 0, 'Tıbbi Biyoloji · Gen terapisi', A3 + ' · Prof. Dr. Ersan Kalay', 'k2'],
    ['2027-01-08', 10, 0, 'Biyokimya · Açlık ve toklukta metabolik düzenlenme', A3 + ' · Prof. Dr. Yüksel Aliyazıcıoğlu', 'k2'],
    ['2027-01-11', 13, 0, 'Yabancı Dil', '13:00–15:45', 'ozd'],
    ['2027-01-11', 16, 0, 'Bağımsız çalışma', '', 'k2'],
    ['2027-01-12', 8, 0, 'Tıbbi Biyoloji · Gen terapisi', A3, 'k2'],
    ['2027-01-12', 9, 0, 'Biyokimya · Egzersizde metabolik düzenlenme', A3, 'k2'],
    ['2027-01-12', 10, 0, 'Bağımsız çalışma', '', 'k2'],
    ['2027-01-13', 8, 0, 'Bağımsız çalışma (tüm gün)', '08:00–16:45', 'k2'],
    ['2027-01-14', 13, 0, 'Laboratuvar telafileri', '13:00–16:45', 'k2'],
    ['2027-02-25', 13, 0, 'PDÖ oturumu (1. oturum)', 'PDÖ salonları · gruplara göre', 'k3'],
    ['2027-03-03', 9, 0, 'PDÖ oturumu (2. oturum)', 'PDÖ salonları · gruplara göre', 'k3'],
    ['2027-03-04', 8, 0, 'Beceri: Erişkinde temel yaşam desteği (4–5 Mart)', B1 + ' · gruplara göre', 'hb'],
    ['2027-04-07', 9, 0, 'Entegre oturum: Osteoartrit', A3, 'k3'],
    ['2027-04-14', 13, 0, 'Seçmeli: Kök Hücre (TIP1027) başlıyor', 'O2 dersliği · Prof. Dr. Yavuz Tekelioğlu', 'k3'],
    ['2027-05-24', 13, 0, 'Entegre oturum: Yüz felci', A3, 'k4'],
    ['2027-05-27', 8, 0, 'Beceri: Koma pozisyonu (27–28 Mayıs)', B1 + ' · gruplara göre', 'hb'],
    ['2027-06-10', 13, 0, 'Klinikle erken temas: Görme bozuklukları', A3, 'k4']
  ].map(function (r, i) { return { id: 's' + (i + 1), start: at(r[0], r[1], r[2]), title: r[3], where: r[4], course: r[5] }; });

  var ANNOUNCEMENTS = [
    { id: 'n1', course: 'k2', author: 'Prof. Dr. Ersan Kalay · Kurul başkanı', date: at('2026-12-21', 10, 5), title: 'Kurul sınavı: 15 Ocak, 10:00–11:50', body: 'D1-K2 teorik sınavı 15 Ocak 2027 Cuma 10:00–11:50 arasında yapılacak. Sınav salonları daha sonra açıklanacaktır.' },
    { id: 'n2', course: 'k2', author: 'Kurul başkan yardımcılığı', date: at('2026-12-18', 16, 40), title: 'Laboratuvar telafileri 14 Ocak’ta', body: 'Kurul laboratuvar telafileri 14 Ocak 13:00–16:45 arasında yapılacak. Telafiye kalan öğrenciler listeyi laboratuvar panosundan kontrol etsin.' },
    { id: 'n3', course: 'ib', author: 'İletişim Becerileri Dikey Koridoru', date: at('2026-12-17', 9, 0), title: 'A-03 / A-04 oturumları 6 Ocak’ta', body: 'İletişim Becerileri Dikey Koridoru A-03 ve A-04 oturumları 6 Ocak 15:00–16:45 arasında yapılacak. Oturumdan önce sanal hasta ile en az bir görüşme yapmanızı öneriyoruz.' }
  ];

  // Geçmiş kurul notları (örnek sonuç). Disiplin satırı: [ad, soru, doğru]
  var KURUL_HISTORY = [
    { no: 1, title: 'Tıbba Giriş, Hücrenin Temel Yapısı ve Bileşenleri', date: at('2026-11-06', 10, 0), parts: [['Tıbbi Biyokimya', 30, 23], ['Tıbbi Biyoloji', 16, 13], ['Anatomi', 12, 9], ['Tıp Tarihi ve Etik', 10, 8], ['Biyofizik', 10, 6], ['Fizyoloji', 6, 5], ['Göğüs Hastalıkları', 4, 3], ['Diğer anabilim dalları', 12, 9]] }
  ];
  // Örnek yönetmelik: fakülteler kendi değerlerini girer
  var RULES = { pass: 60, baraj: 50, finalMin: 50, kurulWeight: 60, finalWeight: 40, attT: 70, attP: 80 };

  // Beceri karnesi: Dönem 1 programındaki beceri uygulamaları, UÇEP-2020 Temel Hekimlik Uygulamaları (Tablo 2.4) gruplarıyla
  // Düzey: 1 nasıl yapıldığını bilir · 2 acil durumda kılavuz eşliğinde yapar · 3 karmaşık olmayan durumlarda yapar · 4 karmaşık durumlar dahil yapar
  // Düzeyler mezuniyet hedefidir; Dönem 1'de beceri simüle ortamda/maket üzerinde kazanılır.
  var LEVELS = { 1: 'Nasıl yapıldığını bilir, açıklar', 2: 'Acil durumda kılavuz eşliğinde yapar', 3: 'Karmaşık olmayan, sık durumlarda yapar', 4: 'Karmaşık durumlar dahil yapar' };
  var SKILL_GROUPS = { A: 'A · Öykü alma', B: 'B · Genel ve soruna yönelik fizik muayene', D: 'D · Laboratuvar testleri ve ilgili işlemler', E: 'E · Girişimsel ve girişimsel olmayan uygulamalar' };
  var SKILLS = [
    { id: 'oyku', cat: 'A', title: 'Genel ve soruna yönelik öykü alabilme (sanal hasta)', level: 4, target: 4, auto: true, when: 'İletişim Becerileri' },
    { id: 'fm', cat: 'B', title: 'Genel durum ve vital bulguların değerlendirilmesi', level: 4, target: 2, when: 'K2 · 19–20 Kasım' },
    { id: 'gks', cat: 'B', title: 'Bilinç değerlendirme', level: 4, target: 1, when: 'K2 · 19–20 Kasım' },
    { id: 'mikroskop', cat: 'D', title: 'Mikroskop kullanabilme', level: 4, target: 2, when: 'K1 · laboratuvar' },
    { id: 'elyikama', cat: 'E', title: 'El yıkama', level: 4, target: 1, when: 'K1 · 22–23 Ekim' },
    { id: 'eldiven', cat: 'E', title: 'Steril eldiven giyebilme', level: 4, target: 1, when: 'K2 · 17–18 Aralık' },
    { id: 'ilkyardim', cat: 'E', title: 'İlk yardım ilkelerine göre hasta/yaralıyı değerlendirme', level: 4, target: 1, when: 'K2 · 19–24 Kasım' },
    { id: 'tyd', cat: 'E', title: 'Erişkinde temel yaşam desteği uygulayabilme', level: 4, target: 1, when: 'K3 · 4–5 Mart' },
    { id: 'atel', cat: 'E', title: 'Atel hazırlayabilme ve uygulayabilme', level: 3, target: 1, when: 'K3' },
    { id: 'bandaj', cat: 'E', title: 'Bandaj ve turnike uygulayabilme', level: 3, target: 1, when: 'K3' },
    { id: 'koma', cat: 'E', title: 'Koma (derlenme) pozisyonu verebilme', level: 4, target: 1, when: 'K4 · 27–28 Mayıs' },
    { id: 'yabanci', cat: 'E', title: 'Hava yolundaki yabancı cismi uzaklaştırabilme', level: 4, target: 1, when: 'K4' },
    { id: 'kanama', cat: 'E', title: 'Dış kanamayı durdurabilme/sınırlayabilme', level: 4, target: 1, when: 'K4' }
  ];
  SKILLS.forEach(function (k) { k.group = SKILL_GROUPS[k.cat]; });
  var SETTINGS_PLACES = [B1, 'Histoloji - Tıbbi Biyoloji Laboratuvarı', 'Simüle ortam / maket', 'Sanal hasta (AI-SAHA)'];
  var SUPERVISORS = ['Beceri laboratuvarı eğitmeni', 'Acil Tıp AD eğitmeni', 'Laboratuvar sorumlu öğretim üyesi', 'Araştırma görevlisi (beceri laboratuvarı)'];
  var SEED_LOG = [
    { id: 'L1', skill: 'mikroskop', date: at('2026-10-14', 13, 0), place: SETTINGS_PLACES[1], sup: SUPERVISORS[2], status: 'onay' },
    { id: 'L2', skill: 'elyikama', date: at('2026-10-22', 10, 0), place: SETTINGS_PLACES[0], sup: SUPERVISORS[0], status: 'onay' },
    { id: 'L3', skill: 'fm', date: at('2026-11-19', 13, 0), place: SETTINGS_PLACES[0], sup: SUPERVISORS[0], status: 'onay' },
    { id: 'L4', skill: 'gks', date: at('2026-11-20', 13, 0), place: SETTINGS_PLACES[0], sup: SUPERVISORS[0], status: 'onay' },
    { id: 'L5', skill: 'ilkyardim', date: at('2026-11-24', 10, 0), place: SETTINGS_PLACES[2], sup: SUPERVISORS[1], status: 'onay' },
    { id: 'L6', skill: 'eldiven', date: at('2026-12-18', 14, 0), place: SETTINGS_PLACES[0], sup: SUPERVISORS[3], status: 'bekliyor' }
  ];
  // Örnek ilerleme: tamamlanmış birinci kurulun okumaları ve kısa sınavı
  var SEED_DONE = { 'k1-r1': true, 'k1-r2': true, 'k1-r3': true, 'k2-r1': true, 'k2-r2': true, 'k2-r3': true, 'hb-r1': true };
  var SEED_QUIZ = { 'q-hucre': [{ date: at('2026-10-30', 20, 10), score: 4, max: 5, ans: [], secs: 312 }], 'q-metabolizma': [{ date: at('2026-12-04', 21, 0), score: 4, max: 5, ans: [], secs: 290 }] };

  var PROFILE = { name: 'Elif Yıldız', no: '2026-10-0184', term: 'Dönem 1', group: 'Laboratuvar grubu B · PDÖ grubu 4', faculty: 'KTÜ Tıp Fakültesi', advisor: YEAR.coordinator, advisorDept: 'Dönem 1 sınıf koordinatörü' };

  var BADGES = [
    { id: 'ilk-vaka', title: 'İlk vaka', desc: 'İlk sanal hasta görüşmeni tamamla.', test: function (s) { return s.anamnez.length >= 1; } },
    { id: 'bes-vaka', title: 'Beş hasta', desc: '5 sanal hasta görüşmesi tamamla.', test: function (s) { return s.anamnez.length >= 5; } },
    { id: 'tam-anamnez', title: 'Eksiksiz anamnez', desc: 'Bir görüşmede kontrol listesinin %90’ını kapsa.', test: function (s) { return s.anamnez.some(function (a) { return a.coverage >= 90; }); } },
    { id: 'tam-puan', title: 'Tam puan', desc: 'Bir kısa sınavdan %100 al.', test: function (s) { return Object.keys(s.quiz).some(function (k) { return s.quiz[k].some(function (t) { return t.score === t.max; }); }); } },
    { id: 'ilk-odev', title: 'Zamanında teslim', desc: 'Bir ödevi teslim et.', test: function (s) { return Object.keys(s.submissions).length >= 1; } },
    { id: 'karne-ilk', title: 'Beceri karnesi', desc: 'Beceri karnesinde 5 onaylı uygulamaya ulaş.', test: function (s) { return s.log.filter(function (l) { return l.status === 'onay'; }).length >= 5; } },
    { id: 'tyd', title: 'Hayat kurtaran', desc: 'Temel yaşam desteği hedefini tamamla.', test: function (s) { return skillCount('tyd', s) >= 1; } },
    { id: 'kurul', title: 'Kurul tamam', desc: 'Bir dersteki tüm etkinlikleri tamamla.', test: function (s) { return COURSES.some(function (c) { return courseProgress(c, s).pct === 100; }); } }
  ];

  // ---------- Kayıt ----------
  function blank() { return { done: JSON.parse(JSON.stringify(SEED_DONE)), quiz: JSON.parse(JSON.stringify(SEED_QUIZ)), anamnez: [], submissions: {}, events: [], read: {}, log: SEED_LOG.slice(), messages: [], prefs: { remind: true, quizReview: true } }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { var b = blank(); for (var k in b) if (!(k in s)) s[k] = b[k]; return s; } } catch (e) {}
    return blank();
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function update(fn) { var s = load(); fn(s); save(s); return s; }

  // ---------- Hesaplar ----------
  function allItems() { var out = []; COURSES.forEach(function (c) { c.sections.forEach(function (sec) { sec.items.forEach(function (it) { out.push({ course: c, item: it }); }); }); }); return out; }
  function findItem(id) { return allItems().filter(function (x) { return x.item.id === id; })[0]; }
  function courseById(id) { return COURSES.filter(function (c) { return c.id === id; })[0]; }
  function isDone(it, s) {
    if (s.done[it.id]) return true;
    if (it.type === 'quiz') { var t = s.quiz[it.quiz] || []; return t.some(function (a) { return a.score / a.max * 100 >= QUIZZES[it.quiz].pass; }); }
    if (it.type === 'odev') return !!s.submissions[it.id];
    if (it.type === 'vaka' && it.dx) return s.anamnez.some(function (a) { return (a.dx_id || String(a.caseId || '').split('-')[0]) === it.dx; });
    if (it.type === 'vaka' && it.vaka) return s.anamnez.some(function (a) { return a.caseId === it.vaka; });
    return false;
  }
  function courseProgress(c, s) {
    var n = 0, d = 0;
    c.sections.forEach(function (sec) { sec.items.forEach(function (it) { n++; if (isDone(it, s)) d++; }); });
    return { done: d, total: n, pct: n ? Math.round(d / n * 100) : 0 };
  }
  function bestQuiz(id, s) { var t = s.quiz[id] || []; return t.reduce(function (b, a) { return !b || a.score / a.max > b.score / b.max ? a : b; }, null); }
  function grades(s) {
    var rows = [];
    COURSES.forEach(function (c) {
      c.sections.forEach(function (sec) {
        sec.items.forEach(function (it) {
          if (it.type === 'quiz') { var b = bestQuiz(it.quiz, s); rows.push({ course: c, item: it, kind: 'Kısa sınav', pct: b ? Math.round(b.score / b.max * 100) : null, detail: b ? b.score + ' / ' + b.max + ' · ' + (s.quiz[it.quiz].length) + ' deneme' : 'Denenmedi' }); }
          if (it.type === 'odev') { var sub = s.submissions[it.id]; rows.push({ course: c, item: it, kind: 'Ödev', pct: null, detail: sub ? 'Teslim edildi · değerlendirme bekleniyor' : 'Teslim edilmedi' }); }
        });
      });
    });
    return rows;
  }
  // Tüm sınavlar: kurul teorik sınavları + pratik/sözlü/ara sınavlar
  function allExams() {
    var out = [];
    COURSES.forEach(function (c) { if (c.exam) out.push({ id: 'x-' + c.id, course: c, type: 'Teorik', title: c.short + ' teorik sınavı', date: c.exam, where: (c.examEnd ? 'Bitiş ' + c.examEnd + ' · ' : '') + (c.state === 'done' ? 'Yapıldı' : (c.examWhere || 'Salonlar daha sonra açıklanacak')) }); });
    EXTRA_EXAMS.forEach(function (x) { out.push({ id: x.id, course: courseById(x.course), type: x.type, title: x.title, date: x.date, where: x.where, noTime: x.noTime }); });
    return out.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
  }
  function events(s) {
    var ev = [];
    allItems().forEach(function (x) { if (x.item.due) ev.push({ date: x.item.due, title: x.item.title, kind: 'due', course: x.course, href: itemHref(x.item, x.course), done: isDone(x.item, s) }); });
    SESSIONS.forEach(function (e) { ev.push({ date: e.start, title: e.title, kind: 'session', where: e.where, course: courseById(e.course) }); });
    allExams().forEach(function (x) { ev.push({ date: x.date, title: x.title, kind: 'exam', where: x.where, course: x.course, examType: x.type }); });
    COURSES.forEach(function (c) { if (c.start && c.state === 'next') ev.push({ date: c.start, title: c.short + ' kurul tanıtımı: ' + c.title, kind: 'session', where: YEAR.room + ' · ' + c.teacher, course: c }); });
    s.events.forEach(function (e) { ev.push({ date: e.date, title: e.title, kind: 'own', id: e.id, where: e.note }); });
    return ev.sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
  }
  function notifications(s) {
    var n = [];
    events(s).forEach(function (e) {
      var d = (new Date(e.date) - Date.now()) / 864e5;
      if (s.prefs.remind !== false && e.kind === 'due' && !e.done && d >= 0 && d <= 3) n.push({ id: 'due-' + e.title, title: 'Teslim yaklaşıyor', body: e.title + ' · ' + fmtRel(e.date), href: e.href });
    });
    COURSES.forEach(function (c) { if (!c.att) return; var a = attendance(c); ['t', 'p'].forEach(function (k) { var x = a[k]; if (x.risk) n.push({ id: 'att-' + c.id + k + x.absent, title: 'Devam uyarısı · ' + c.short, body: (k === 't' ? 'Teorik' : 'Pratik') + ' derslerde ' + (x.left <= 0 ? 'devamsızlık sınırına ulaştın.' : 'yalnızca ' + x.left + ' saat devamsızlık hakkın kaldı.'), href: 'notlar.html#devam' }); }); });
    allExams().forEach(function (x) { var d = (new Date(x.date) - Date.now()) / 864e5; if (d >= 0 && d <= 30) n.push({ id: 'exam-' + x.id, title: x.type + ' sınav · ' + (x.course ? x.course.short : ''), body: x.title + ' · ' + (x.noTime ? fmtDate(x.date, { day: 'numeric', month: 'long' }) : fmtRel(x.date)), href: 'notlar.html#takvim' }); });
    // Duyurular bildirim değildir: ana sayfadaki Duyurular kartında ve kurul sayfasında listelenir. Zil yalnızca kişisel hatırlatmalar içindir.
    BADGES.forEach(function (b) { if (b.test(s)) n.push({ id: 'badge-' + b.id, title: 'Yeni rozet', body: b.title + ': ' + b.desc, href: 'profil.html' }); });
    return n.map(function (x) { x.unread = !s.read[x.id]; return x; });
  }
  function skillCount(id, s) {
    var n = s.log.filter(function (l) { return l.skill === id && l.status === 'onay'; }).length;
    var sk = SKILLS.filter(function (x) { return x.id === id; })[0];
    if (sk && sk.auto) n += s.anamnez.filter(function (a) { return a.coverage >= 60; }).length;
    return n;
  }
  function skillPending(id, s) { return s.log.filter(function (l) { return l.skill === id && l.status === 'bekliyor'; }).length; }
  function karneProgress(s) { var d = 0, t = 0; SKILLS.forEach(function (k) { t += k.target; d += Math.min(k.target, skillCount(k.id, s)); }); return { done: d, total: t, pct: Math.round(d / t * 100) }; }
  // Devam: [katılınan, yapılan] ve planlanan toplam saat; kalan devamsızlık hakkı
  function attendance(c) {
    if (!c.att) { var z = { attended: 0, held: 0, plan: 0, pct: null, limit: 0, absent: 0, allowed: 0, left: 0, risk: false }; return { t: z, p: z }; }
    var tot = { t: 0, p: 0 }; (c.disciplines || []).forEach(function (d) { tot.t += d[1]; tot.p += d[2]; });
    function one(k, lim) {
      var a = c.att[k][0], h = c.att[k][1], plan = tot[k], absent = h - a, allowed = Math.floor(plan * (100 - lim) / 100);
      return { attended: a, held: h, plan: plan, pct: h ? Math.round(a / h * 100) : null, limit: lim, absent: absent, allowed: allowed, left: allowed - absent, risk: h > 0 && allowed - absent <= 1 };
    }
    return { t: one('t', RULES.attT), p: one('p', RULES.attP) };
  }
  function kurulScore(k) { var q = 0, d = 0; k.parts.forEach(function (p) { q += p[1]; d += p[2]; }); return Math.round(d / q * 1000) / 10; }
  function kurulAverage() { var t = 0; KURUL_HISTORY.forEach(function (k) { t += kurulScore(k); }); return KURUL_HISTORY.length ? Math.round(t / KURUL_HISTORY.length * 10) / 10 : null; }
  function currentKurul() { return COURSES.filter(function (c) { return c.kind === 'kurul' && c.state === 'now'; })[0]; }
  function itemHref(it, c) {
    if (it.type === 'quiz') return 'quiz.html?id=' + it.quiz + '&item=' + it.id;
    if (it.type === 'vaka' && it.dx) return 'anamnez.html?dx=' + it.dx;
    if (it.type === 'vaka') return 'anamnez.html' + (it.vaka ? '?vaka=' + it.vaka : '');
    return 'dersler.html?id=' + c.id + '#' + it.id;
  }

  // ---------- Biçimlendirme ----------
  var TR = 'tr-TR';
  function fmtDate(iso, opt) { return new Date(iso).toLocaleDateString(TR, opt || { day: 'numeric', month: 'long', weekday: 'long' }); }
  function fmtTime(iso) { return new Date(iso).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }); }
  function fmtRel(iso) {
    var d = new Date(iso), t = new Date(d); t.setHours(0, 0, 0, 0);
    var diff = Math.round((t - TODAY) / 864e5);
    var base = diff === 0 ? 'bugün' : diff === 1 ? 'yarın' : diff === -1 ? 'dün' : diff > 1 && diff < 7 ? d.toLocaleDateString(TR, { weekday: 'long' }) : d.toLocaleDateString(TR, { day: 'numeric', month: 'long' });
    return base + ' ' + fmtTime(iso);
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  // ---------- Simgeler ----------
  var IC = {
    // KTÜ logosu (vektör, orijinal logodan ölçüldü): altı açık halka ve halkanın alt uçlarından merkeze yükselen iki dikme
    ktu: '<path fill="currentColor" stroke="none" d="M10.8 21.93A10 10 0 1 1 13.2 21.93V12h2.6v6.12A7.2 7.2 0 1 0 8.2 18.12V12h2.6z"/>',
    mega: '<path d="M3 11v2a1 1 0 0 0 1 1h2l9 5V5L6 10H4a1 1 0 0 0-1 1z"/><path d="M7 14.5L8.5 19H11l-1-4"/><path d="M18.5 9.5a3.5 3.5 0 0 1 0 5"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.6 9.6A1.6 1.6 0 0 0 5.8 21h12.4a1.6 1.6 0 0 0 1.4-2.4L14 9V3"/><path d="M7.2 15h9.6"/>',
    books: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><path d="M16.4 5.3l3.6-1 3 14.6-3.6 1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    steth: '<path d="M5 3v5a5 5 0 0 0 10 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M8 7h8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    grade: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    forum: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    heart: '<path d="M12 20s-7-4.4-9-9.2C1.6 7.3 4 4 7.4 4c2 0 3.6 1.1 4.6 2.7C13 5.1 14.6 4 16.6 4 20 4 22.4 7.3 21 10.8 19 15.6 12 20 12 20z"/>',
    lungs: '<path d="M12 4v8"/><path d="M8 7c-3 1-5 6-5 10 0 2 2 3 4 2l3-2V9"/><path d="M16 7c3 1 5 6 5 10 0 2-2 3-4 2l-3-2V9"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/>',
    task: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    cell: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.2"/><circle cx="7.5" cy="8" r=".9"/><circle cx="16.5" cy="15.5" r=".9"/>',
    dna: '<path d="M7 3c0 6 10 6 10 12s-10 6-10 6"/><path d="M17 3c0 6-10 6-10 12"/><path d="M8.5 6.5h7M8.5 17.5h7M10 12h4"/>',
    bone: '<path d="M8.5 15.5l7-7"/><path d="M15.5 8.5a2.5 2.5 0 1 1 3-3 2.5 2.5 0 1 1-3 3z"/><path d="M8.5 15.5a2.5 2.5 0 1 1-3 3 2.5 2.5 0 1 1 3-3z"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
  };
  function icon(name, size) { return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[name] || '') + '</svg>'; }
  var TYPE = { okuma: ['doc', 'Okuma'], video: ['play', 'Ders kaydı'], vaka: ['steth', 'Sanal hasta'], quiz: ['quiz', 'Kısa sınav'], odev: ['task', 'Ödev'] };

  // ---------- Kabuk ----------
  // Kenar çubuğu: iki düzey (grup başlığı + sayfa), Apple HIG Sidebars
  var NAV = [
    ['index.html', 'ktu', 'Anasayfa', 'panel'],
    'Dönem 1',
    ['dersler.html', 'book', 'Ders kurulları', 'dersler'], ['takvim.html', 'cal', 'Takvim', 'takvim'], ['notlar.html', 'grade', 'Sınavlar ve notlar', 'notlar'],
    'Uygulama',
    ['lab.html', 'flask', 'Laboratuvar ve pratik', 'lab'], ['karne.html', 'task', 'Beceri karnesi', 'karne'], ['anamnez.html', 'steth', 'Sanal hasta', 'hasta'],
    'Kaynaklar',
    ['kaynak.html', 'books', 'Ders kaynakları', 'kaynak'], ['ucep.html', 'star', 'UÇEP-2020', 'ucep'],
    '-',
    ['profil.html', 'user', 'Profil', 'profil']
  ];
  // Telefon sekme çubuğu = kenar çubuğunun üst düzey grupları (Apple HIG: sekme çubuğu kenar çubuğuna dönüşür)
  var TABS = [['dersler.html', 'book', 'Dönem 1', ['dersler', 'takvim', 'notlar']], ['lab.html', 'flask', 'Uygulama', ['lab', 'karne', 'hasta']], ['index.html', 'ktu', 'Anasayfa', ['panel']], ['kaynak.html', 'books', 'Kaynaklar', ['kaynak', 'ucep']], ['profil.html', 'user', 'Profil', ['profil']]];
  // Grup içi sayfalar (telefonda üstte bölümlü seçici olarak)
  var SUBNAV = { dersler: 'Dönem 1', takvim: 'Dönem 1', notlar: 'Dönem 1', lab: 'Uygulama', karne: 'Uygulama', kaynak: 'Kaynaklar', ucep: 'Kaynaklar' };
  var SUBLABEL = { dersler: 'Kurullar', takvim: 'Takvim', notlar: 'Sınavlar', lab: 'Laboratuvar', karne: 'Beceri karnesi', hasta: 'Sanal hasta', kaynak: 'Kaynaklar', ucep: 'UÇEP-2020' };
  function shell(active) {
    var s = load(), unread = notifications(s).filter(function (n) { return n.unread; }).length;
    var side = '<nav class="side material" aria-label="Ana menü"><div class="brand"><img class="brand-logo" src="ktu-logo.png" width="40" height="40" alt=""><div><div class="brand-name">KTÜ TIP LMS</div><div class="brand-sub">Tıp Fakültesi</div></div></div>' +
      NAV.map(function (n) { if (n === '-') return '<div class="divider"></div>'; if (typeof n === 'string') return '<div class="nav-sec" role="presentation">' + n + '</div>'; var on = n[3] === active; return '<a href="' + n[0] + '" class="nav' + (on ? ' active" aria-current="page' : '') + '">' + icon(n[1]) + '<span class="grow">' + n[2] + '</span></a>'; }).join('') +
      '<button type="button" class="nav nav-btn" data-open-notif>' + icon('bell') + '<span class="grow">Bildirimler</span>' + (unread ? '<span class="pill badge-count">' + unread + '</span>' : '') + '</button></nav>';
    var tabs = '<nav class="tabbar material" aria-label="Sekmeler">' + TABS.map(function (n) { var on = n[3].indexOf(active) >= 0; return '<a href="' + n[0] + '" class="tab' + (on ? ' active" aria-current="page' : '') + '">' + icon(n[1], 24) + n[2] + '</a>'; }).join('') + '</nav>';
    var host = document.createElement('div'); host.innerHTML = side + tabs + '<div class="toast material" id="toast" role="status" aria-live="polite"></div>';
    while (host.firstChild) document.body.appendChild(host.firstChild);
    var grp = SUBNAV[active], mainEl = document.querySelector('main');
    if (grp && mainEl) {
      var pages = [], cur = null;
      NAV.forEach(function (n) { if (typeof n === 'string') { cur = n; return; } if (cur === grp) pages.push(n); });
      var sub = document.createElement('nav'); sub.className = 'subnav'; sub.setAttribute('aria-label', grp);
      sub.innerHTML = pages.map(function (n) { var on = n[3] === active; return '<a href="' + n[0] + '"' + (on ? ' aria-current="page"' : '') + '>' + (SUBLABEL[n[3]] || n[2]) + '</a>'; }).join('');
      mainEl.parentNode.insertBefore(sub, mainEl);
    }
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-open-notif]'); if (b) { e.preventDefault(); openNotifications(); } });
  }

  // ---------- Bildirim ve sayfa (sheet) ----------
  var tid;
  function toast(t) { var el = document.getElementById('toast'); if (!el) return; el.textContent = t; el.classList.add('show'); clearTimeout(tid); tid = setTimeout(function () { el.classList.remove('show'); }, 2800); }
  function sheet(title, html, opts) {
    opts = opts || {};
    var d = document.createElement('dialog'); d.className = 'sheet material';
    d.innerHTML = '<div class="sheet-grab" aria-hidden="true"></div><header class="sheet-head"><h2>' + esc(title) + '</h2><button type="button" class="sheet-close" aria-label="Kapat">Kapat</button></header><div class="sheet-body">' + html + '</div>';
    document.body.appendChild(d);
    d.querySelector('.sheet-close').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    // Aşağı sürükle → 110 px'i geçerse kapan, yoksa yerine dön (HIG sheets: kaydırarak kapatma)
    var y0 = null, dy = 0;
    d.addEventListener('pointerdown', function (e) { if (e.target.closest('button,a,input,textarea,select,label,.sheet-body')) return; y0 = e.clientY; dy = 0; d.style.transition = 'none'; d.setPointerCapture(e.pointerId); });
    d.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = e.clientY - y0; d.style.transform = 'translateY(' + (dy > 0 ? dy : dy / 6) + 'px)'; });
    d.addEventListener('pointerup', function () { if (y0 === null) return; y0 = null; d.style.transition = 'transform .3s cubic-bezier(.32,.72,0,1)'; if (dy > 110) d.close(); else d.style.transform = ''; });
    d.addEventListener('close', function () { d.remove(); if (opts.onClose) opts.onClose(); });
    d.showModal();
    return d;
  }
  function openNotifications() {
    var s = load(), list = notifications(s);
    var html = list.length ? '<ul class="list">' + list.map(function (n) { return '<li><a class="li" href="' + esc(n.href) + '">' + (n.unread ? '<span class="unread" aria-label="Okunmadı"></span>' : '<span class="unread off" aria-hidden="true"></span>') + '<span class="li-body"><b>' + esc(n.title) + '</b><span>' + esc(n.body) + '</span></span>' + icon('chev', 16) + '</a></li>'; }).join('') + '</ul>' : '<p class="empty">Yaklaşan son gün, sınav ya da uyarı yok. Duyurular ana sayfadaki Duyurular kartında.</p>';
    sheet('Bildirimler', html, { onClose: function () { update(function (st) { list.forEach(function (n) { st.read[n.id] = true; }); }); var p = document.querySelector('[data-open-notif] .pill'); if (p) p.remove(); } });
  }

  window.LMS = {
    COURSES: COURSES, QUIZZES: QUIZZES, SESSIONS: SESSIONS, ANNOUNCEMENTS: ANNOUNCEMENTS, BADGES: BADGES, TYPE: TYPE,
    KURUL_HISTORY: KURUL_HISTORY, allExams: allExams, ELECTIVES: ELECTIVES, CLASS_GOALS: CLASS_GOALS, YEAR: YEAR, RULES: RULES, LEVELS: LEVELS, SKILLS: SKILLS, PLACES: SETTINGS_PLACES, SUPERVISORS: SUPERVISORS, SKILL_GROUPS: SKILL_GROUPS, PROFILE: PROFILE,
    skillCount: skillCount, skillPending: skillPending, karneProgress: karneProgress, attendance: attendance, kurulScore: kurulScore, kurulAverage: kurulAverage, currentKurul: currentKurul,
    load: load, save: save, update: update, isDone: isDone, courseProgress: courseProgress, bestQuiz: bestQuiz, grades: grades, events: events,
    notifications: notifications, itemHref: itemHref, findItem: findItem, courseById: courseById, allItems: allItems,
    fmtDate: fmtDate, fmtTime: fmtTime, fmtRel: fmtRel, esc: esc, icon: icon, shell: shell, toast: toast, sheet: sheet, openNotifications: openNotifications,
    // Anamnez sayfası görüşme bitince çağırır: not defterine ve etkinlik tamamlamaya yansır
    recordAnamnez: function (r) { update(function (s) { s.anamnez.push(r); if (s.anamnez.length > 200) s.anamnez.shift(); }); }
  };
})();
