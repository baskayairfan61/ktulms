// AI-SAHA LMS çekirdeği: örnek ders verisi, tarayıcıda kalıcı kayıt (localStorage), ortak kabuk (kenar çubuğu + sekme çubuğu),
// sayfa sayfası (sheet), bildirim (toast), not defteri ve rozet hesapları.
// Not: Bu prototipte veriler yalnızca bu tarayıcıda saklanır; çok kullanıcılı kullanım için sunucu/veritabanı gerekir.
(function () {
  'use strict';
  var KEY = 'aisaha-lms-v1';
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  function day(offset, h, m) { var d = new Date(TODAY); d.setDate(d.getDate() + offset); if (h == null) d.setHours(23, 59, 0, 0); else d.setHours(h, m || 0, 0, 0); return d.toISOString(); }

  // ---------- Örnek içerik ----------
  var COURSES = [
    { id: 'kvs', title: 'Kardiyovasküler Sistem', short: 'KVS', term: 'Dönem 3 · 4. Ders Kurulu', kind: 'kurul', state: 'now', color: 'accent', icon: 'heart',
      start: day(-24, 8, 30), exam: day(18, 9, 30), coordinator: 'Doç. Dr. Ayşe Karaman (Kurul başkanı)',
      disciplines: [['Kardiyoloji', 34, 6, 30], ['Farmakoloji', 22, 4, 20], ['Patoloji', 20, 6, 18], ['Kalp ve Damar Cerrahisi', 8, 0, 8], ['Radyoloji', 6, 0, 6], ['Çocuk Kardiyolojisi', 6, 0, 6], ['Biyokimya', 6, 0, 6], ['Halk Sağlığı', 6, 0, 6]],
      att: { t: [46, 52], p: [10, 12] },
      summary: 'Kalp ve damar hastalıklarının belirtileri, tanısı ve acil yaklaşımı. Akut koroner sendrom odaklı vaka temelli kurul.',
      teacher: 'Doç. Dr. Ayşe Karaman',
      sections: [
        { title: '1. Hafta · Göğüs ağrısına yaklaşım', items: [
          { id: 'kvs-r1', type: 'okuma', title: 'Göğüs ağrısında ayırıcı tanı', mins: 15, body: [
            'Akut göğüs ağrısında ilk hedef, hayatı tehdit eden beş tanıyı dışlamaktır: akut koroner sendrom, aort diseksiyonu, pulmoner emboli, tansiyon pnömotoraks ve özofagus rüptürü.',
            'Anamnezde ağrının başlangıcı (ani mi, giderek mi), niteliği (baskı, batma, yırtılma), yayılımı (kol, çene, sırt), süresi ve eforla ilişkisi sorgulanmalıdır.',
            'Plevritik (nefesle artan) ağrı perikardit, pnömoni ve pulmoner emboliyi; yırtılır tarzda sırta yayılan ağrı aort diseksiyonunu düşündürür.',
            'Risk faktörleri (sigara, hipertansiyon, diyabet, hiperlipidemi, aile öyküsü) mutlaka sorulur; ancak risk faktörü yokluğu tanıyı dışlamaz.'
          ] },
          { id: 'kvs-v1', type: 'video', title: 'Tipik ve atipik anjina (ders kaydı)', mins: 22, body: [
            'Tipik anjina üç özellik taşır: retrosternal baskı tarzında ağrı, eforla ya da stresle ortaya çıkma, istirahat veya nitrogliserinle geçme.',
            'Kadınlarda, yaşlılarda ve diyabetiklerde nefes darlığı, halsizlik ya da epigastrik ağrı gibi atipik başvurular sıktır.',
            'Bu ders kaydı prototipte metin özeti olarak sunulmaktadır.'
          ] },
          { id: 'kvs-c1', type: 'vaka', title: 'Sanal hasta: Göğüs ağrısı (58 yaş, erkek)', mins: 20, vaka: 'gogus-agrisi', due: day(2) }
        ] },
        { title: '2. Hafta · Akut koroner sendrom', items: [
          { id: 'kvs-r2', type: 'okuma', title: 'AKS: tanı ve ilk müdahale', mins: 18, body: [
            'Tanı; klinik tablo, 12 derivasyonlu EKG (ilk 10 dakika içinde) ve yüksek duyarlıklı troponin ile konur.',
            'Ardışık iki derivasyonda ST yükselmesi STEMI lehinedir ve acil reperfüzyon (tercihen primer PKG) gerektirir.',
            'Kontrendikasyon yoksa aspirin 150–300 mg çiğnetilerek verilir. Oksijen yalnızca SpO₂ %90’ın altındaysa önerilir.',
            'Troponin miyokard hasarından 3–6 saat sonra yükselir; ilk ölçüm normalse seri ölçüm yapılır.'
          ] },
          { id: 'kvs-q1', type: 'quiz', title: 'Kısa sınav: Akut koroner sendrom', mins: 10, quiz: 'q-aks', due: day(4) },
          { id: 'kvs-a1', type: 'odev', title: 'Ödev: Vaka raporu (göğüs ağrısı)', mins: 45, due: day(6),
            prompt: 'Sanal hastadan aldığın anamnezi SOAP biçiminde özetle: öznel bulgular, nesnel bulgular, değerlendirme (ilk üç ayırıcı tanı ve gerekçeleri), plan (ilk istenecek tetkikler). En az 150 kelime.' }
        ] },
        { title: '3. Hafta · Kalp yetmezliği ve ritim bozuklukları', items: [
          { id: 'kvs-r3', type: 'okuma', title: 'Kalp yetmezliğinde anamnez ipuçları', mins: 12, body: [
            'Ortopne (düz yatınca nefes darlığı), paroksismal noktürnal dispne ve kısa sürede kilo artışı sol ve sağ kalp yetmezliğinin önemli anamnez bulgularıdır.',
            'Dekompansasyonun sık nedenleri: ilaç uyumsuzluğu, tuz yükü, enfeksiyon, iskemi ve aritmilerdir (özellikle atriyal fibrilasyon).'
          ] },
          { id: 'kvs-c2', type: 'vaka', title: 'Sanal hasta: Kalp yetersizliği (UÇEP: T-A-K-İ)', mins: 20, dx: 'ky', due: day(10) }
        ] }
      ] },
    { id: 'kb', title: 'Mesleksel Beceriler ve İletişim', short: 'MB', term: 'Dönem 3 · Yıl boyu süren ders', kind: 'boylamsal', state: 'now', color: 'green', icon: 'steth',
      coordinator: 'Dr. Öğr. Üyesi Murat Demir (Tıp Eğitimi AD)',
      disciplines: [['Klinik beceri uygulamaları', 0, 40, 0], ['Hekimlik uygulamaları – iletişim', 12, 8, 0]],
      att: { t: [9, 10], p: [26, 28] },
      summary: 'Hasta ile görüşme, yapılandırılmış anamnez (OPQRST/SOCRATES) ve iletişim becerileri.',
      teacher: 'Dr. Öğr. Üyesi Murat Demir',
      sections: [
        { title: 'Modül 1 · Görüşmenin yapısı', items: [
          { id: 'kb-r1', type: 'okuma', title: 'Anamnezin bölümleri', mins: 10, body: [
            'Standart anamnez: kimlik bilgileri, başvuru yakınması, şimdiki hastalık öyküsü, özgeçmiş (hastalıklar, ameliyatlar, ilaçlar, alerjiler), soygeçmiş, sosyal öykü (sigara, alkol, meslek, yaşam koşulları) ve sistemlerin sorgulanması.',
            'Görüşmeye kendini tanıtarak ve açık uçlu bir soruyla başla (“Sizi buraya getiren nedir?”), ardından kapalı uçlu sorularla ayrıntılandır.',
            'Sigara öyküsü paket-yıl olarak kaydedilir: günde içilen paket sayısı × içilen yıl.'
          ] },
          { id: 'kb-r2', type: 'okuma', title: 'Ağrının sorgulanması: SOCRATES', mins: 8, body: [
            'S (Site) yer · O (Onset) başlangıç · C (Character) nitelik · R (Radiation) yayılım · A (Associations) eşlik eden belirtiler · T (Time course) zaman seyri · E (Exacerbating/relieving) artıran/azaltan etkenler · S (Severity) şiddet (0–10).',
            'Sanal hasta görüşmelerinde sağ paneldeki kontrol listesi bu başlıkların çoğunu takip eder.'
          ] },
          { id: 'kb-q1', type: 'quiz', title: 'Kısa sınav: Anamnez teknikleri', mins: 8, quiz: 'q-anamnez', due: day(3) }
        ] },
        { title: 'Modül 2 · Sanal hasta pratiği', items: [
          { id: 'kb-c1', type: 'vaka', title: 'Sanal hasta: Rastgele acil vaka 1', mins: 20, vaka: '' },
          { id: 'kb-c2', type: 'vaka', title: 'Sanal hasta: Rastgele acil vaka 2', mins: 20, vaka: '' }
        ] }
      ] },
    { id: 'sol', title: 'Solunum Sistemi', short: 'SOL', term: 'Dönem 3 · 5. Ders Kurulu', kind: 'kurul', state: 'next', color: 'purple', icon: 'lungs',
      start: day(21, 8, 30), exam: day(56, 9, 30), coordinator: 'Prof. Dr. Selim Aksoy (Kurul başkanı)',
      disciplines: [['Göğüs Hastalıkları', 30, 6, 30], ['Farmakoloji', 18, 2, 18], ['Patoloji', 18, 4, 18], ['Göğüs Cerrahisi', 8, 0, 8], ['Radyoloji', 8, 2, 8], ['Mikrobiyoloji', 10, 2, 10], ['Çocuk Göğüs Hastalıkları', 8, 0, 8]],
      att: { t: [0, 0], p: [0, 0] },
      summary: 'Nefes darlığı, öksürük ve göğüs ağrısıyla başvuran hastaya yaklaşım.',
      teacher: 'Prof. Dr. Selim Aksoy',
      sections: [
        { title: '1. Hafta · Nefes darlığı', items: [
          { id: 'sol-r1', type: 'okuma', title: 'Akut nefes darlığında ayırıcı tanı', mins: 14, body: [
            'Ani başlangıçlı nefes darlığı: pulmoner emboli, pnömotoraks, anafilaksi, akut kalp yetmezliği ve astım atağı.',
            'Pulmoner emboli olasılığı Wells skoru ile değerlendirilir; hareketsizlik, yakın zamanda cerrahi, östrojen kullanımı ve tek taraflı bacak şişliği önemli anamnez ipuçlarıdır.',
            'Spontan pnömotoraks tipik olarak uzun boylu, zayıf, sigara içen genç erkeklerde ani yan ağrısı ve nefes darlığıyla görülür.'
          ] },
          { id: 'sol-c1', type: 'vaka', title: 'Sanal hasta: Nefes darlığı (34 yaş, kadın)', mins: 25, vaka: 'nefes-darligi', due: day(26) },
          { id: 'sol-q1', type: 'quiz', title: 'Kısa sınav: Solunum acilleri', mins: 8, quiz: 'q-solunum', due: day(30) }
        ] }
      ] },
    { id: 'end', title: 'Endokrin Sistem ve Metabolizma', short: 'END', term: 'Dönem 3 · 6. Ders Kurulu', kind: 'kurul', state: 'next', color: 'orange', icon: 'drop',
      start: day(63, 8, 30), exam: day(91, 9, 30), coordinator: 'Doç. Dr. Leyla Şahin (Kurul başkanı)',
      disciplines: [['Endokrinoloji', 28, 4, 30], ['Farmakoloji', 18, 2, 20], ['Patoloji', 14, 4, 16], ['Biyokimya', 12, 4, 14], ['Çocuk Endokrinolojisi', 10, 0, 12], ['Nükleer Tıp', 6, 0, 8]],
      att: { t: [0, 0], p: [0, 0] },
      summary: 'Diyabet acilleri, tiroid hastalıkları ve metabolik bozukluklar.',
      teacher: 'Doç. Dr. Leyla Şahin',
      sections: [
        { title: '1. Hafta · Diyabet acilleri', items: [
          { id: 'end-r1', type: 'okuma', title: 'Diyabetik ketoasidoz ve hipoglisemi', mins: 12, body: [
            'Diyabetik ketoasidoz üçlüsü: hiperglisemi, ketonemi/ketonüri ve metabolik asidoz. Tetikleyiciler: insülin eksikliği (doz atlama), enfeksiyon, yeni tanı tip 1 diyabet.',
            'Hipoglisemi genellikle kan şekerinin 70 mg/dL altına inmesidir. Whipple üçlüsü: düşük kan şekeri, uyumlu belirtiler ve glukoz verilince düzelme.',
            'Sülfonilüre kullanan, böbrek fonksiyonu bozuk yaşlı hastalar uzamış hipoglisemi açısından risk altındadır.'
          ] },
          { id: 'end-c1', type: 'vaka', title: 'Sanal hasta: Poliüri ve kilo kaybı (19 yaş)', mins: 15, vaka: 'poliuri', due: day(68) },
          { id: 'end-q1', type: 'quiz', title: 'Kısa sınav: Endokrin aciller', mins: 6, quiz: 'q-endokrin', due: day(72) }
        ] }
      ] }
  ];

  var QUIZZES = {
    'q-aks': { title: 'Akut koroner sendrom', pass: 60, questions: [
      { q: 'STEMI tanısı için EKG’de hangisi aranır?', o: ['Tek derivasyonda T negatifliği', 'Ardışık iki derivasyonda ST yükselmesi', 'Sinüs taşikardisi', 'Sağ dal bloğu'], a: 1, e: 'Ardışık iki derivasyonda anlamlı ST yükselmesi (ya da yeni sol dal bloğu) STEMI lehinedir.' },
      { q: 'Kontrendikasyon yoksa AKS şüphesinde ilk verilecek antiagregan hangisidir?', o: ['Klopidogrel 600 mg', 'Aspirin 150–300 mg çiğnenerek', 'Heparin', 'Parasetamol'], a: 1, e: 'Aspirin çiğnenerek verilir; hızlı emilir ve mortaliteyi azaltır.' },
      { q: 'Yüksek duyarlıklı troponin miyokard hasarından ne kadar sonra yükselmeye başlar?', o: ['10 dakika', '3–6 saat', '24 saat', '3 gün'], a: 1, e: 'İlk ölçüm normalse belirtilere göre seri ölçüm gerekir.' },
      { q: 'Aşağıdakilerden hangisi tipik anjinanın özelliği DEĞİLDİR?', o: ['Retrosternal baskı', 'Eforla ortaya çıkma', 'Nitratla geçme', 'Derin nefesle artma'], a: 3, e: 'Nefesle artan (plevritik) ağrı perikardit, pnömoni veya pulmoner emboliyi düşündürür.' },
      { q: 'AKS hastasında oksijen ne zaman verilmelidir?', o: ['Her hastaya rutin olarak', 'SpO₂ %90’ın altındaysa', 'Hiçbir zaman', 'Yalnızca taburculukta'], a: 1, e: 'Normoksik hastada rutin oksijen yarar sağlamaz.' }
    ] },
    'q-anamnez': { title: 'Anamnez teknikleri', pass: 60, questions: [
      { q: 'SOCRATES kısaltmasında “R” neyi ifade eder?', o: ['Risk faktörleri', 'Yayılım', 'Tekrarlama', 'Tedaviye yanıt'], a: 1, e: 'R = Radiation, ağrının yayılımı.' },
      { q: 'Günde 1 paket sigarayı 20 yıldır içen hastanın öyküsü kaç paket-yıldır?', o: ['10', '20', '40', '1'], a: 1, e: '1 paket × 20 yıl = 20 paket-yıl.' },
      { q: 'Hangisi açık uçlu bir sorudur?', o: ['Ağrınız sol kolunuza vuruyor mu?', 'Sigara içiyor musunuz?', 'Bize şikâyetinizi anlatır mısınız?', 'Ateşiniz var mı?'], a: 2, e: 'Açık uçlu sorular hastanın kendi anlatımını teşvik eder.' },
      { q: 'Soygeçmiş neyi sorgular?', o: ['Geçirilmiş ameliyatları', 'Ailedeki hastalıkları', 'Kullanılan ilaçları', 'Mesleki maruziyeti'], a: 1, e: 'Soygeçmiş = aile öyküsü.' }
    ] },
    'q-solunum': { title: 'Solunum acilleri', pass: 60, questions: [
      { q: 'Spontan pnömotoraks en tipik olarak hangi hastada görülür?', o: ['Obez yaşlı kadın', 'Uzun boylu, zayıf, sigara içen genç erkek', 'Gebe kadın', 'Çocuk'], a: 1, e: 'Primer spontan pnömotoraks bu profilde sıktır.' },
      { q: 'Pulmoner emboli olasılığını değerlendirmede kullanılan klinik skor hangisidir?', o: ['Glasgow', 'Wells', 'APGAR', 'CURB-65'], a: 1, e: 'Wells skoru (ve Cenevre skoru) PE ön test olasılığını belirler.' },
      { q: 'Astım atağında ilk basamak tedavi hangisidir?', o: ['Kısa etkili beta-2 agonist', 'Antibiyotik', 'Diüretik', 'Beta bloker'], a: 0, e: 'Salbutamol gibi kısa etkili beta-2 agonistler ilk basamaktır.' },
      { q: 'KOAH tanısını doğrulayan bulgu hangisidir?', o: ['Akciğer grafisinde hiperinflasyon', 'Bronkodilatör sonrası FEV1/FVC < 0,70', 'Balgamda eozinofili', 'Yüksek CRP'], a: 1, e: 'Spirometri ile kalıcı hava yolu obstrüksiyonu gösterilmelidir.' }
    ] },
    'q-endokrin': { title: 'Endokrin aciller', pass: 60, questions: [
      { q: 'Diyabetik ketoasidozun üçlüsünde hangisi YOKTUR?', o: ['Hiperglisemi', 'Ketonemi', 'Metabolik asidoz', 'Metabolik alkaloz'], a: 3, e: 'DKA’da metabolik asidoz vardır.' },
      { q: 'Whipple üçlüsü hangi durumu tanımlar?', o: ['Hipertiroidi', 'Hipoglisemi', 'Hiperkalemi', 'Addison krizi'], a: 1, e: 'Düşük kan şekeri, uyumlu belirtiler ve glukozla düzelme.' },
      { q: 'Graves hastalığında beklenen laboratuvar tablosu hangisidir?', o: ['TSH yüksek, sT4 düşük', 'TSH düşük, sT4 yüksek', 'TSH ve sT4 normal', 'TSH yüksek, sT4 yüksek'], a: 1, e: 'Primer hipertiroidide TSH baskılanır, serbest T4 yükselir.' }
    ] }
  };

  var SESSIONS = [
    { id: 's1', title: 'Vaka tartışması: Akut koroner sendrom', where: 'Amfi 2 · Tıp Eğitimi AD', start: day(0, 13, 30), course: 'kvs' },
    { id: 's2', title: 'OSCE provası: Kardiyak muayene', where: 'Klinik Beceri Laboratuvarı', start: day(0, 15, 0), course: 'kb' },
    { id: 's3', title: 'Sanal hasta sınavı – Blok 4', where: 'Çevrim içi · 45 dk', start: day(7, 9, 30), course: 'kvs' },
    { id: 's4', title: 'PDÖ oturumu: “Gece uyanan Hasan Bey” (1. oturum)', where: 'PDÖ salonu 3 · Grup 7', start: day(1, 10, 0), course: 'kvs' },
    { id: 's5', title: 'Kardiyoloji pratik: EKG okuma', where: 'Mikroskop/EKG laboratuvarı', start: day(2, 13, 30), course: 'kvs' },
    { id: 's6', title: 'PDÖ oturumu: “Gece uyanan Hasan Bey” (2. oturum)', where: 'PDÖ salonu 3 · Grup 7', start: day(3, 10, 0), course: 'kvs' },
    { id: 's7', title: 'Danışman görüşmesi', where: 'Dr. Öğr. Üyesi Murat Demir · Oda 214', start: day(5, 16, 0), course: 'kb' },
    { id: 's8', title: 'Solunum Sistemi kurulu açılış dersi', where: 'Amfi 1', start: day(21, 8, 30), course: 'sol' }
  ];

  var ANNOUNCEMENTS = [
    { id: 'n1', course: 'kvs', author: 'Doç. Dr. Ayşe Karaman', date: day(-1, 10, 5), title: 'Vaka raporu teslim tarihi', body: 'Göğüs ağrısı vaka raporlarınızı SOAP biçiminde ödev bölümünden teslim edin. Geç teslimde puan kesilir.' },
    { id: 'n2', course: 'kb', author: 'Dr. Öğr. Üyesi Murat Demir', date: day(-3, 16, 40), title: 'Sanal hasta pratiği açıldı', body: 'Anamnez modülündeki sanal hastalar her açılışta farklı bir hasta getirir. Haftada en az iki görüşme yapmanızı öneriyoruz.' },
    { id: 'n3', course: 'sol', author: 'Prof. Dr. Selim Aksoy', date: day(-6, 9, 0), title: 'Kurul programı yayımlandı', body: 'Solunum kurulu iki hafta sonra başlıyor. Okuma listesini derse gelmeden inceleyin.' }
  ];


  // Geçmiş kurul notları (örnek). Disiplin satırı: [ad, soru, doğru]
  var KURUL_HISTORY = [
    { no: 1, title: 'Enfeksiyon Hastalıkları ve Mikrobiyoloji', date: day(-120, 9, 30), parts: [['Mikrobiyoloji', 30, 24], ['Enfeksiyon Hastalıkları', 24, 17], ['Farmakoloji', 22, 16], ['Patoloji', 16, 11], ['Halk Sağlığı', 8, 6]] },
    { no: 2, title: 'Hematopoetik ve Lenfatik Sistem', date: day(-80, 9, 30), parts: [['Hematoloji', 30, 21], ['Patoloji', 22, 10], ['Farmakoloji', 20, 14], ['Çocuk Hematolojisi', 14, 10], ['Biyokimya', 14, 10]] },
    { no: 3, title: 'Gastrointestinal Sistem', date: day(-34, 9, 30), parts: [['Gastroenteroloji', 30, 23], ['Genel Cerrahi', 20, 14], ['Patoloji', 20, 13], ['Farmakoloji', 18, 13], ['Radyoloji', 12, 9]] }
  ];
  // Örnek yönetmelik: fakülteler kendi değerlerini girer
  var RULES = { pass: 60, baraj: 50, finalMin: 50, kurulWeight: 60, finalWeight: 40, attT: 70, attP: 80 };

  // Beceri karnesi: UÇEP-2020 Temel Hekimlik Uygulamaları (Dönem 3 için örnek hedef sayıları)
  // Düzey: 1 nasıl yapıldığını bilir · 2 acil durumda kılavuz eşliğinde yapar · 3 karmaşık olmayan durumlarda yapar · 4 karmaşık durumlar dahil yapar
  var LEVELS = { 1: 'Nasıl yapıldığını bilir, açıklar', 2: 'Acil durumda kılavuz eşliğinde yapar', 3: 'Karmaşık olmayan, sık durumlarda yapar', 4: 'Karmaşık durumlar dahil yapar' };
  // Gruplar UÇEP-2020 Tablo 2.4 kategorileridir (A–E); hedef sayıları Dönem 3 için örnektir.
  var SKILL_GROUPS = { A: 'A · Öykü alma', B: 'B · Genel ve soruna yönelik fizik muayene', C: 'C · Kayıt tutma, raporlama ve bildirim', D: 'D · Laboratuvar testleri ve ilgili işlemler', E: 'E · Girişimsel ve girişimsel olmayan uygulamalar' };
  var SKILLS = [
    { id: 'oyku', cat: 'A', title: 'Genel ve soruna yönelik öykü alabilme', level: 4, target: 10, auto: true },
    { id: 'fm', cat: 'B', title: 'Genel durum ve vital bulguların değerlendirilmesi', level: 4, target: 10 },
    { id: 'kvsm', cat: 'B', title: 'Kardiyovasküler sistem muayenesi', level: 4, target: 8 },
    { id: 'solm', cat: 'B', title: 'Solunum sistemi muayenesi', level: 4, target: 8 },
    { id: 'batin', cat: 'B', title: 'Batın muayenesi', level: 4, target: 6 },
    { id: 'noro', cat: 'B', title: 'Nörolojik muayene', level: 3, target: 4 },
    { id: 'gks', cat: 'B', title: 'Bilinç değerlendirme (Glasgow koma skalası, AVPU)', level: 4, target: 4 },
    { id: 'dosya', cat: 'C', title: 'Hasta dosyası hazırlayabilme', level: 4, target: 5 },
    { id: 'epikriz', cat: 'C', title: 'Epikriz hazırlayabilme', level: 4, target: 3 },
    { id: 'recete', cat: 'C', title: 'Reçete düzenleyebilme', level: 4, target: 3 },
    { id: 'onam', cat: 'C', title: 'Aydınlatma ve onam alabilme', level: 4, target: 3 },
    { id: 'ekg', cat: 'D', title: 'EKG çekebilme ve değerlendirebilme', level: 3, target: 5 },
    { id: 'grafi', cat: 'D', title: 'Direkt radyografileri değerlendirebilme', level: 3, target: 5 },
    { id: 'glukometre', cat: 'D', title: 'Glukometre ile kan şekeri ölçümü yapabilme', level: 4, target: 3 },
    { id: 'kb', cat: 'E', title: 'Kan basıncı ölçümü yapabilme', level: 4, target: 10 },
    { id: 'spo2', cat: 'E', title: 'Puls oksimetre uygulayabilme ve değerlendirebilme', level: 4, target: 3 },
    { id: 'damar', cat: 'E', title: 'Damar yolu açabilme', level: 3, target: 5 },
    { id: 'im', cat: 'E', title: 'IM, IV, SC, ID enjeksiyon yapabilme', level: 4, target: 5 },
    { id: 'sutur', cat: 'E', title: 'Yüzeyel sütür atabilme ve alabilme', level: 4, target: 5 },
    { id: 'ngs', cat: 'E', title: 'Nazogastrik sonda uygulayabilme', level: 3, target: 2 },
    { id: 'mesane', cat: 'E', title: 'İdrar sondası takabilme', level: 3, target: 2 },
    { id: 'tyd', cat: 'E', title: 'Erişkinde temel yaşam desteği uygulayabilme', level: 4, target: 3 },
    { id: 'balon', cat: 'E', title: 'Balon maske (ambu) kullanabilme', level: 4, target: 3 },
    { id: 'defib', cat: 'E', title: 'Defibrilasyon uygulayabilme', level: 4, target: 2 }
  ];
  SKILLS.forEach(function (k) { k.group = SKILL_GROUPS[k.cat]; });
  var SETTINGS_PLACES = ['Klinik beceri laboratuvarı (maket)', 'Simüle hasta', 'Hasta başı (gözetim altında)', 'Sanal hasta (AI-SAHA)'];
  var SUPERVISORS = ['Dr. Öğr. Üyesi Murat Demir', 'Doç. Dr. Ayşe Karaman', 'Uzm. Dr. Kerem Aydın (Acil Tıp)', 'Arş. Gör. Dr. Zeynep Koç'];
  var SEED_LOG = [
    { id: 'L1', skill: 'kb', date: day(-40, 10), place: SETTINGS_PLACES[0], sup: SUPERVISORS[0], status: 'onay' },
    { id: 'L2', skill: 'kb', date: day(-33, 11), place: SETTINGS_PLACES[1], sup: SUPERVISORS[0], status: 'onay' },
    { id: 'L3', skill: 'ekg', date: day(-20, 14), place: SETTINGS_PLACES[0], sup: SUPERVISORS[3], status: 'onay' },
    { id: 'L4', skill: 'damar', date: day(-15, 14), place: SETTINGS_PLACES[0], sup: SUPERVISORS[3], status: 'onay' },
    { id: 'L5', skill: 'tyd', date: day(-12, 9), place: SETTINGS_PLACES[0], sup: SUPERVISORS[2], status: 'onay' },
    { id: 'L6', skill: 'fm', date: day(-6, 15), place: SETTINGS_PLACES[1], sup: SUPERVISORS[1], status: 'bekliyor' }
  ];

  var PROFILE = { name: 'Elif Yıldız', no: '2022-10-0457', term: 'Dönem 3', group: 'PDÖ Grup 7 · Klinik beceri grubu B', faculty: 'KTÜ Tıp Fakültesi', advisor: 'Dr. Öğr. Üyesi Murat Demir', advisorDept: 'Tıp Eğitimi Anabilim Dalı' };

  var BADGES = [
    { id: 'ilk-vaka', title: 'İlk vaka', desc: 'İlk sanal hasta görüşmeni tamamla.', test: function (s) { return s.anamnez.length >= 1; } },
    { id: 'bes-vaka', title: 'Beş hasta', desc: '5 sanal hasta görüşmesi tamamla.', test: function (s) { return s.anamnez.length >= 5; } },
    { id: 'tam-anamnez', title: 'Eksiksiz anamnez', desc: 'Bir görüşmede kontrol listesinin %90’ını kapsa.', test: function (s) { return s.anamnez.some(function (a) { return a.coverage >= 90; }); } },
    { id: 'tam-puan', title: 'Tam puan', desc: 'Bir kısa sınavdan %100 al.', test: function (s) { return Object.keys(s.quiz).some(function (k) { return s.quiz[k].some(function (t) { return t.score === t.max; }); }); } },
    { id: 'ilk-odev', title: 'Zamanında teslim', desc: 'Bir ödevi teslim et.', test: function (s) { return Object.keys(s.submissions).length >= 1; } },
    { id: 'karne-ilk', title: 'Beceri karnesi', desc: 'Beceri karnesinde 5 onaylı uygulamaya ulaş.', test: function (s) { return s.log.filter(function (l) { return l.status === 'onay'; }).length >= 5; } },
    { id: 'tyd', title: 'Hayat kurtaran', desc: 'Temel yaşam desteği hedefini tamamla.', test: function (s) { return skillCount('tyd', s) >= 3; } },
    { id: 'kurul', title: 'Kurul tamam', desc: 'Bir dersteki tüm etkinlikleri tamamla.', test: function (s) { return COURSES.some(function (c) { return courseProgress(c, s).pct === 100; }); } }
  ];

  // ---------- Kayıt ----------
  function blank() { return { done: {}, quiz: {}, anamnez: [], submissions: {}, events: [], read: {}, log: SEED_LOG.slice(), messages: [], prefs: { remind: true, quizReview: true } }; }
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
  function events(s) {
    var ev = [];
    allItems().forEach(function (x) { if (x.item.due) ev.push({ date: x.item.due, title: x.item.title, kind: 'due', course: x.course, href: itemHref(x.item, x.course), done: isDone(x.item, s) }); });
    SESSIONS.forEach(function (e) { ev.push({ date: e.start, title: e.title, kind: 'session', where: e.where, course: courseById(e.course) }); });
    COURSES.forEach(function (c) { if (c.exam) ev.push({ date: c.exam, title: c.short + ' ders kurulu sınavı', kind: 'exam', where: 'Merkezi derslik · Çoktan seçmeli', course: c }); if (c.start && c.state !== 'now') ev.push({ date: c.start, title: c.title + ' kurulu başlıyor', kind: 'session', where: 'Amfi 1', course: c }); });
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
    COURSES.forEach(function (c) { if (c.exam) { var d = (new Date(c.exam) - Date.now()) / 864e5; if (d >= 0 && d <= 21) n.push({ id: 'exam-' + c.id, title: 'Kurul sınavı · ' + c.short, body: c.title + ' kurul sınavı ' + fmtRel(c.exam), href: 'takvim.html' }); } });
    ANNOUNCEMENTS.forEach(function (a) { n.push({ id: a.id, title: 'Duyuru · ' + courseById(a.course).short, body: a.title, href: 'dersler.html?id=' + a.course + '#duyurular' }); });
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
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'
  };
  function icon(name, size) { return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[name] || '') + '</svg>'; }
  var TYPE = { okuma: ['doc', 'Okuma'], video: ['play', 'Ders kaydı'], vaka: ['steth', 'Sanal hasta'], quiz: ['quiz', 'Kısa sınav'], odev: ['task', 'Ödev'] };

  // ---------- Kabuk ----------
  var NAV = [
    ['index.html', 'grid', 'Panel', 'panel'], ['dersler.html', 'book', 'Ders kurulları', 'dersler'], ['anamnez.html', 'steth', 'Sanal Hastalar', 'hasta'],
    ['takvim.html', 'cal', 'Takvim', 'takvim'], ['notlar.html', 'grade', 'Notlar ve devam', 'notlar'], ['karne.html', 'task', 'Beceri karnesi', 'karne'], ['ucep.html', 'star', 'UÇEP-2020', 'ucep'], ['profil.html', 'user', 'Profil ve danışman', 'profil']
  ];
  var TABS = [['index.html', 'grid', 'Panel', 'panel'], ['dersler.html', 'book', 'Dersler', 'dersler'], ['anamnez.html', 'steth', 'Hastalar', 'hasta'], ['takvim.html', 'cal', 'Takvim', 'takvim'], ['profil.html', 'user', 'Profil', 'profil']];
  function shell(active) {
    var s = load(), unread = notifications(s).filter(function (n) { return n.unread; }).length;
    var side = '<nav class="side material" aria-label="Ana menü"><div class="brand"><div class="brand-mark"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg></div><div><div class="brand-name">AI-SAHA</div><div class="brand-sub">KTÜ Tıp Fakültesi</div></div></div>' +
      NAV.map(function (n) { var on = n[3] === active; return '<a href="' + n[0] + '" class="nav' + (on ? ' active" aria-current="page' : '') + '">' + icon(n[1]) + '<span class="grow">' + n[2] + '</span></a>'; }).join('') +
      '<div class="divider"></div><button type="button" class="nav nav-btn" data-open-notif>' + icon('bell') + '<span class="grow">Bildirimler</span>' + (unread ? '<span class="pill tag-orange">' + unread + '</span>' : '') + '</button></nav>';
    var tabs = '<nav class="tabbar material" aria-label="Sekmeler">' + TABS.map(function (n) { var on = n[3] === active; return '<a href="' + n[0] + '" class="tab' + (on ? ' active" aria-current="page' : '') + '">' + icon(n[1], 24) + n[2] + '</a>'; }).join('') + '</nav>';
    var host = document.createElement('div'); host.innerHTML = side + tabs + '<div class="toast material" id="toast" role="status" aria-live="polite"></div>';
    while (host.firstChild) document.body.appendChild(host.firstChild);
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
    d.addEventListener('close', function () { d.remove(); if (opts.onClose) opts.onClose(); });
    d.showModal();
    return d;
  }
  function openNotifications() {
    var s = load(), list = notifications(s);
    var html = list.length ? '<ul class="list">' + list.map(function (n) { return '<li><a class="li" href="' + esc(n.href) + '">' + (n.unread ? '<span class="unread" aria-label="Okunmadı"></span>' : '<span class="unread off" aria-hidden="true"></span>') + '<span class="li-body"><b>' + esc(n.title) + '</b><span>' + esc(n.body) + '</span></span>' + icon('chev', 16) + '</a></li>'; }).join('') + '</ul>' : '<p class="empty">Yeni bildirim yok.</p>';
    sheet('Bildirimler', html, { onClose: function () { update(function (st) { list.forEach(function (n) { st.read[n.id] = true; }); }); var p = document.querySelector('[data-open-notif] .pill'); if (p) p.remove(); } });
  }

  window.LMS = {
    COURSES: COURSES, QUIZZES: QUIZZES, SESSIONS: SESSIONS, ANNOUNCEMENTS: ANNOUNCEMENTS, BADGES: BADGES, TYPE: TYPE,
    KURUL_HISTORY: KURUL_HISTORY, RULES: RULES, LEVELS: LEVELS, SKILLS: SKILLS, PLACES: SETTINGS_PLACES, SUPERVISORS: SUPERVISORS, SKILL_GROUPS: SKILL_GROUPS, PROFILE: PROFILE,
    skillCount: skillCount, skillPending: skillPending, karneProgress: karneProgress, attendance: attendance, kurulScore: kurulScore, kurulAverage: kurulAverage, currentKurul: currentKurul,
    load: load, save: save, update: update, isDone: isDone, courseProgress: courseProgress, bestQuiz: bestQuiz, grades: grades, events: events,
    notifications: notifications, itemHref: itemHref, findItem: findItem, courseById: courseById, allItems: allItems,
    fmtDate: fmtDate, fmtTime: fmtTime, fmtRel: fmtRel, esc: esc, icon: icon, shell: shell, toast: toast, sheet: sheet, openNotifications: openNotifications,
    // Anamnez sayfası görüşme bitince çağırır: not defterine ve etkinlik tamamlamaya yansır
    recordAnamnez: function (r) { update(function (s) { s.anamnez.push(r); if (s.anamnez.length > 200) s.anamnez.shift(); }); }
  };
})();
