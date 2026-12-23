/* AI-SAHA · UÇEP-2020 (Mezuniyet Öncesi Tıp Eğitimi Ulusal Çekirdek Eğitim Programı) verisi
   Yalnızca AI-SAHA'da sanal hasta vakası bulunan çekirdek hastalıklar listelenir. Düzeyler UÇEP-2020 Tablo 2.2'den alınmıştır. */
(function () {
  'use strict';

  // Çekirdek hastalık öğrenim düzeyleri (UÇEP-2020)
  var LEVELS = {
    'A': ['Acil', 'Acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli'],
    'ÖnT': ['Ön tanı', 'Ön tanı koyarak gerekli ön işlemleri yapıp uzmana yönlendirebilmeli'],
    'T': ['Tanı', 'Tanı koyabilmeli ve tedavi hakkında bilgi sahibi olmalı, gerekli ön işlemleri yaparak uzmana yönlendirebilmeli'],
    'TT': ['Tanı-tedavi', 'Tanı koyabilmeli, tedavi edebilmeli'],
    'İ': ['İzlem', 'Birinci basamakta uzun süreli izlem ve kontrolünü yapabilmeli'],
    'K': ['Korunma', 'Korunma önlemlerini (birincil, ikincil ve üçüncül) uygulayabilmeli']
  };

  // Sistem → ders kurulu (lms.js COURSES id)
  var SYSTEMS = [
    ['dolasim', 'Dolaşım', 'kvs'], ['solunum', 'Solunum', 'sol'], ['sindirim', 'Sindirim', null], ['sinir', 'Sinir sistemi', null],
    ['endokrin', 'Endokrin ve metabolizma', 'end'], ['uriner', 'Böbrek ve üriner sistem', null], ['ureme', 'Kadın sağlığı ve üreme', null],
    ['kan', 'Kan ve bağışıklık', null], ['deri', 'Deri ve enfeksiyon', null], ['ruh', 'Ruh sağlığı', null]
  ];

  // [generator id, UÇEP adı, sistem, düzeyler, *: eğitim boyunca tekrar edilmeli]
  var DISEASES = [
    ['mi', 'Akut koroner sendromlar', 'dolasim', ['T', 'A', 'K'], 1],
    ['ky', 'Kalp yetersizliği', 'dolasim', ['T', 'A', 'K', 'İ'], 1],
    ['af', 'Kalp ritm bozuklukları', 'dolasim', ['T', 'A', 'İ'], 1],
    ['diseksiyon', 'Aort disseksiyonu', 'dolasim', ['A'], 0],
    ['dvt', 'Derin ven trombozu', 'dolasim', ['ÖnT', 'K'], 0],
    ['pe', 'Pulmoner emboli', 'solunum', ['A', 'K', 'İ'], 1],
    ['pnomoni', 'Pnömoniler', 'solunum', ['TT', 'K'], 1],
    ['astim', 'Astım', 'solunum', ['TT', 'A', 'K', 'İ'], 1],
    ['koah', 'Kronik obstrüktif akciğer hastalığı', 'solunum', ['TT', 'A', 'K', 'İ'], 1],
    ['pnomotoraks', 'Pnömotoraks', 'solunum', ['A'], 1],
    ['apandisit', 'Apandisit', 'sindirim', ['A'], 1],
    ['kolesistit', 'Kolesistit, kolelitiazis', 'sindirim', ['ÖnT'], 0],
    ['pankreatit', 'Akut pankreatit', 'sindirim', ['A'], 0],
    ['gis', 'Üst gastrointestinal sistem kanaması', 'sindirim', ['T', 'A'], 1],
    ['gastroenterit', 'Gastroenteritler', 'sindirim', ['TT', 'A', 'K'], 1],
    ['migren', 'Migren', 'sinir', ['T', 'A', 'K', 'İ'], 1],
    ['sak', 'İntrakraniyal kanamalar', 'sinir', ['A'], 1],
    ['menenjit', 'Merkezi sinir sistemi enfeksiyonları', 'sinir', ['A'], 0],
    ['inme', 'İnme', 'sinir', ['A', 'K', 'İ'], 1],
    ['dka', 'Diabetes mellitus ve komplikasyonları', 'endokrin', ['TT', 'A', 'K', 'İ'], 1],
    ['hipoglisemi', 'Hipoglisemi', 'endokrin', ['A'], 1],
    ['hipertiroidi', 'Hipertiroidizm', 'endokrin', ['T', 'A', 'İ'], 0],
    ['tas', 'Üriner sistem taş hastalığı', 'uriner', ['T', 'A', 'K'], 0],
    ['piyelonefrit', 'Üriner sistem enfeksiyonları', 'uriner', ['TT', 'K'], 1],
    ['torsiyon', 'Testis torsiyonu', 'uriner', ['A'], 0],
    ['disgebelik', 'Ektopik gebelik', 'ureme', ['ÖnT'], 0],
    ['anemi', 'Demir eksikliği anemisi', 'kan', ['TT', 'A', 'K', 'İ'], 1],
    ['anafilaksi', 'Anafilaksi', 'kan', ['A', 'K'], 1],
    ['zona', 'Döküntülü enfeksiyöz hastalıklar (zona)', 'deri', ['TT', 'K'], 1],
    ['panik', 'Panik bozukluk', 'ruh', ['ÖnT'], 1]
  ].map(function (d) { return { id: d[0], title: d[1], system: d[2], levels: d[3], star: !!d[4] }; });

  // Klinik semptom/bulgu → AI-SAHA'daki ilişkili çekirdek hastalıklar (UÇEP Tablo 2.3 mantığıyla)
  var SYMPTOMS = [
    ['Göğüs ağrısı', ['mi', 'pe', 'pnomotoraks', 'diseksiyon', 'panik']],
    ['Dispne', ['pe', 'astim', 'koah', 'pnomoni', 'ky', 'pnomotoraks', 'anafilaksi', 'anemi']],
    ['Çarpıntı', ['af', 'hipertiroidi', 'panik', 'hipoglisemi', 'anemi']],
    ['Senkop', ['af', 'pe', 'gis']],
    ['Ödem', ['ky', 'dvt']],
    ['Öksürük / balgam', ['pnomoni', 'koah', 'astim']],
    ['Hemoptizi', ['pe']],
    ['Karın ağrısı', ['apandisit', 'kolesistit', 'pankreatit', 'disgebelik', 'tas', 'gastroenterit', 'dka']],
    ['Bulantı, kusma', ['dka', 'gastroenterit', 'pankreatit', 'sak', 'kolesistit']],
    ['İshal', ['gastroenterit']],
    ['Hematemez, melena', ['gis']],
    ['Baş ağrısı', ['migren', 'sak', 'menenjit']],
    ['Bilinç değişiklikleri', ['hipoglisemi', 'sak', 'menenjit', 'inme', 'dka']],
    ['Kas güçsüzlüğü, konuşma bozukluğu', ['inme']],
    ['Ateş', ['pnomoni', 'menenjit', 'piyelonefrit', 'gastroenterit']],
    ['Dizüri', ['piyelonefrit']],
    ['Yan / bel ağrısı', ['tas', 'piyelonefrit', 'diseksiyon']],
    ['Skrotal ağrı', ['torsiyon']],
    ['Vajinal kanama, gecikmiş adet', ['disgebelik']],
    ['Halsizlik, yorgunluk', ['anemi', 'hipertiroidi', 'dka']],
    ['Kilo kaybı', ['hipertiroidi', 'dka']],
    ['Döküntü, kaşıntı', ['zona', 'anafilaksi']],
    ['Bacakta şişlik', ['dvt', 'ky']],
    ['Anksiyete', ['panik', 'hipertiroidi']]
  ].map(function (x) { return { title: x[0], dx: x[1] }; });

  // Mezuniyet yetkinlikleri (UÇEP-2020: 3 alan, 8 yetkinlik). AI-SAHA'da nerede izlendiği.
  var UYYB = [
    { area: '1. Mesleki Uygulamalar', items: [
      { no: '1.1', title: 'Sağlık Hizmeti Sunucusu', where: [['anamnez.html', 'Sanal hasta görüşmeleri'], ['karne.html', 'Temel hekimlik uygulamaları karnesi']] }
    ] },
    { area: '2. Mesleki Değerler ve Yaklaşımlar', items: [
      { no: '2.1', title: 'Mesleki Etik ve Profesyonel İlkeleri Benimseyen', where: [['karne.html', 'Aydınlatma ve onam alma']] },
      { no: '2.2', title: 'Sağlık Savunucusu', where: [] },
      { no: '2.3', title: 'Lider-Yönetici', where: [] },
      { no: '2.4', title: 'Ekip Üyesi', where: [['dersler.html', 'PDÖ oturumları']] },
      { no: '2.5', title: 'İletişimci', where: [['anamnez.html', 'Sanal hastayla görüşme'], ['dersler.html?id=kb', 'Mesleksel Beceriler ve İletişim']] }
    ] },
    { area: '3. Mesleki ve Bireysel Gelişim', items: [
      { no: '3.1', title: 'Bilimsel ve Analitik Yaklaşım Gösteren', where: [['dersler.html', 'Kurul sınavları ve kısa sınavlar']] },
      { no: '3.2', title: 'Yaşam Boyu Öğrenen', where: [['notlar.html', 'Notlar ve geri bildirimler']] }
    ] }
  ];

  var LV_CLS = { 'A': 'a', 'ÖnT': 'ont', 'T': 't', 'TT': 'tt', 'İ': 'i', 'K': 'k' };
  function badge(l) { return '<span class="pill lvl lvl-' + LV_CLS[l] + '" title="' + LEVELS[l][1] + '">' + l + '</span>'; }
  function byId(id) { return DISEASES.filter(function (d) { return d.id === id; })[0]; }
  function system(id) { var s = SYSTEMS.filter(function (x) { return x[0] === id; })[0]; return s ? { id: s[0], title: s[1], course: s[2] } : null; }
  // Sanal hasta kaydının hangi çekirdek hastalığa ait olduğu (vaka id'si "şablon-ek")
  function dxOf(rec) { return rec.dx_id || (rec.caseId ? String(rec.caseId).split('-')[0] : ''); }
  function seen(s) {
    var out = {};
    (s.anamnez || []).forEach(function (a) { var id = dxOf(a); if (!byId(id)) return; var o = out[id] || (out[id] = { n: 0, best: 0 }); o.n++; o.best = Math.max(o.best, a.coverage || 0); });
    return out;
  }
  // Sistem bazında kapsam: görülen çekirdek hastalık / sistemdeki toplam
  function systemCoverage(s) {
    var sn = seen(s);
    return SYSTEMS.map(function (x) {
      var all = DISEASES.filter(function (d) { return d.system === x[0]; }), done = all.filter(function (d) { return sn[d.id]; }).length;
      return { id: x[0], title: x[1], course: x[2], done: done, total: all.length, pct: all.length ? Math.round(done / all.length * 100) : 0 };
    });
  }

  window.UCEP = { LEVELS: LEVELS, SYSTEMS: SYSTEMS, DISEASES: DISEASES, SYMPTOMS: SYMPTOMS, UYYB: UYYB, badge: badge, byId: byId, system: system, dxOf: dxOf, seen: seen, systemCoverage: systemCoverage };
})();
