// AI-SAHA sanal hasta vakaları. Anamnez sayfası her açılışta bunlardan birini (bir öncekinden farklı) rastgele seçer.
// Yeni vaka eklemek için aynı yapıda bir nesne ekleyin. "facts" hastanın birinci ağızdan bildikleridir;
// model yalnızca sorulana göre bunlardan yanıt verir.
window.AISAHA_CASES = [
  {
    id: 'gogus-agrisi',
    name: 'Hasan Demir', initials: 'HD', info: '58 yaş · Erkek · Acil servis',
    triage: 'Göğüs ağrısı şikâyetiyle başvurdu. Terli ve huzursuz görünüyor.',
    vitals: [['Nabız', '104 /dk'], ['Tansiyon', '150/95'], ['SpO₂', '%94'], ['Ateş', '36,8 °C']],
    scene: 'Hasta sedyede oturuyor, elini göğsüne bastırıyor.',
    profile: 'göğüs ağrısıyla başvuran 58 yaşında erkek hasta',
    focus: 'ağrının özellikleri, koroner risk faktörleri ve kırmızı bayraklar',
    facts: [
      'Adım Hasan Demir. 58 yaşındayım. Taksi şoförüyüm. Evliyim, 2 çocuğum var.',
      'Neden geldim: Göğsümde ağrı var.',
      'Ne zaman başladı: Yaklaşık 2 saat önce, taksi kullanırken birden başladı.',
      'Nerede: Göğsümün tam ortasında.',
      'Yayılıyor mu: Sol koluma ve çeneme doğru vuruyor.',
      'Nasıl bir ağrı: Göğsüme fil oturmuş gibi, sıkıştıran, bastıran bir ağrı.',
      'Şiddeti: 10 üzerinden 8.',
      'Süreklilik: Hiç geçmedi, sürekli.',
      'Ne artırıyor / azaltıyor: Dinlenince geçmedi. Hareketle ya da nefes almakla değişmiyor.',
      'Eşlik eden: Soğuk soğuk terledim, midem bulandı ama kusmadım, nefesim biraz daralıyor.',
      'Olmayanlar: Bayılmadım, çarpıntım yok, ateşim yok, öksürüğüm yok.',
      'Daha önce: Son 1 aydır merdiven çıkarken göğsümde hafif sıkışma oluyordu, durunca 5 dakikada geçiyordu. Bu kadar şiddetlisi ilk kez.',
      'Hastalıklarım: Yüksek tansiyonum var, 8 yıldır biliyorum. Şekerimi ve kolesterolümü hiç ölçtürmedim.',
      'Ameliyat / hastaneye yatış: Hiç olmadı.',
      'İlaçlarım: Tansiyon için amlodipin 5 veriliyor ama düzenli içmiyorum. Başka ilaç yok.',
      'Alerji: Penisiline alerjim var; gençken iğneden sonra vücudumu kızarıklık bastı.',
      'Ailem: Babam 60 yaşında kalp krizinden öldü. Annem 80 yaşında, şeker hastası. Ağabeyimin kalbine stent takıldı.',
      'Sigara: 30 yıldır, günde 1 paket içiyorum.',
      'Alkol: Kullanmıyorum.',
      'Yaşam: Bütün gün oturuyorum, spor yapmıyorum, kiloluyum.'
    ],
    worry: 'Kalp krizi mi geçiriyorum doktor?',
    examples: [
      ['Şikâyetiniz nedir?', 'Göğsümde çok kötü bir ağrı var doktor.'],
      ['Ne zaman başladı?', 'İki saat kadar oldu, taksideyken başladı.'],
      ['Sigara içiyor musunuz?', 'Evet, 30 yıldır günde bir paket içiyorum.']
    ]
  },
  {
    id: 'nefes-darligi',
    name: 'Ayşe Kaya', initials: 'AK', info: '34 yaş · Kadın · Acil servis',
    triage: 'Ani başlayan nefes darlığı ile başvurdu. Hızlı soluyor, endişeli.',
    vitals: [['Nabız', '118 /dk'], ['Tansiyon', '118/76'], ['SpO₂', '%91'], ['Ateş', '37,4 °C']],
    scene: 'Hasta sedyede dik oturuyor, hızlı hızlı nefes alıyor.',
    profile: 'ani nefes darlığıyla başvuran 34 yaşında kadın hasta',
    focus: 'nefes darlığının başlangıcı, göğüs ağrısının niteliği, tromboz risk faktörleri (ilaç, yolculuk, bacak şişliği) ve kırmızı bayraklar',
    facts: [
      'Adım Ayşe Kaya. 34 yaşındayım. Öğretmenim. Evliyim, çocuğum yok.',
      'Neden geldim: Birden nefesim daraldı.',
      'Ne zaman başladı: Bu sabah, yaklaşık 3 saat önce, evde otururken aniden başladı.',
      'Göğüs ağrısı: Sağ tarafımda, kaburgalarımın altında batıcı bir ağrı var. Derin nefes alınca artıyor.',
      'Şiddeti: Nefes darlığı 10 üzerinden 7, ağrı 6.',
      'Eşlik eden: Kalbim hızlı hızlı çarpıyor. Bir kez öksürdüm, mendile birazcık kan bulaştı.',
      'Olmayanlar: Ateşim yok, balgamım yok, bayılmadım.',
      'Bacak: Sol baldırım 2 gündür şiş ve ağrıyor, sağdakinden kalın.',
      'Yolculuk: 3 gün önce İstanbul\'dan 14 saatlik otobüs yolculuğuyla döndüm.',
      'Daha önce: Hiç böyle bir şey olmadı.',
      'Hastalıklarım: Bilinen bir hastalığım yok. Ameliyat olmadım.',
      'İlaçlarım: 2 yıldır doğum kontrol hapı kullanıyorum. Başka ilaç yok.',
      'Alerji: Bilinen alerjim yok.',
      'Ailem: Annemin bacağında pıhtı olmuştu, kan sulandırıcı kullanmıştı. Babam sağlıklı.',
      'Sigara: Günde 10 tane, 12 yıldır içiyorum.',
      'Alkol: Ara sıra, sosyal ortamlarda.',
      'Adet: Son adetim 2 hafta önceydi, hamile değilim.'
    ],
    worry: 'Nefes alamıyorum doktor, kötü bir şey mi var?',
    examples: [
      ['Şikâyetiniz nedir?', 'Birden nefesim daraldı doktor.'],
      ['Ne zaman başladı?', 'Bu sabah, 3 saat kadar önce, otururken.'],
      ['İlaç kullanıyor musunuz?', 'Doğum kontrol hapı kullanıyorum, 2 yıldır.']
    ]
  },
  {
    id: 'karin-agrisi',
    name: 'Emre Yıldırım', initials: 'EY', info: '23 yaş · Erkek · Acil servis',
    triage: 'Karın ağrısı ile başvurdu. Kıpırdamamaya çalışıyor, hafif ateşli.',
    vitals: [['Nabız', '98 /dk'], ['Tansiyon', '125/80'], ['SpO₂', '%99'], ['Ateş', '37,9 °C']],
    scene: 'Hasta dizlerini karnına çekmiş, kıpırdamadan yatıyor.',
    profile: 'karın ağrısıyla başvuran 23 yaşında erkek hasta',
    focus: 'ağrının başlangıç yeri ve yer değiştirmesi, sindirim sistemi belirtileri, ateş ve kırmızı bayraklar',
    facts: [
      'Adım Emre Yıldırım. 23 yaşındayım. Üniversitede mühendislik okuyorum. Bekârım.',
      'Neden geldim: Karnım çok ağrıyor.',
      'Ne zaman başladı: Dün akşam, yaklaşık 18 saat önce başladı.',
      'Nerede başladı: Önce göbeğimin etrafında, belirsiz bir ağrıydı.',
      'Şimdi nerede: Bu sabahtan beri sağ alt tarafa yerleşti, oraya saplanıyor.',
      'Nasıl bir ağrı: İlk başta sızlama gibiydi, şimdi sürekli ve batıcı.',
      'Şiddeti: 10 üzerinden 7.',
      'Ne artırıyor / azaltıyor: Yürüyünce, öksürünce ve arabada sarsılınca artıyor. Kıpırdamadan yatınca biraz iyi.',
      'Eşlik eden: Hiç iştahım yok, midem bulanıyor, bir kez kustum. Biraz ateşim var gibi.',
      'Bağırsak: Dünden beri tuvalete çıkamadım, ishalim yok.',
      'İdrar: İdrarımda yanma ya da kan yok.',
      'Daha önce: Hiç böyle bir ağrım olmadı.',
      'Hastalıklarım: Yok. Ameliyat olmadım.',
      'İlaçlarım: Ağrı için dün gece bir ağrı kesici içtim, pek işe yaramadı. Düzenli ilacım yok.',
      'Alerji: Yok.',
      'Ailem: Annem ve babam sağlıklı.',
      'Sigara: Günde 5 tane, 3 yıldır.',
      'Alkol: Hafta sonları bira içiyorum. Son 2 gündür içmedim.',
      'Son yemek: Dün öğlen tost yedim, akşamdan beri bir şey yiyemedim.'
    ],
    worry: 'Ameliyat olmam gerekecek mi doktor?',
    examples: [
      ['Şikâyetiniz nedir?', 'Karnım çok ağrıyor doktor.'],
      ['Ağrı nerede başladı?', 'Önce göbeğimin etrafındaydı.'],
      ['Kusma oldu mu?', 'Bir kere kustum.']
    ]
  },
  {
    id: 'poliuri',
    name: 'Zeynep Çelik', initials: 'ZÇ', info: '19 yaş · Kadın · Acil servis',
    triage: 'Halsizlik, bulantı ve karın ağrısı ile başvurdu. Yorgun ve susuz görünüyor.',
    vitals: [['Nabız', '112 /dk'], ['Tansiyon', '100/65'], ['Solunum', '24 /dk'], ['Ateş', '36,9 °C']],
    scene: 'Hasta sedyede yorgun bir şekilde yatıyor, dudakları kurumuş, derin derin nefes alıyor.',
    profile: 'halsizlik, bulantı ve sık idrara çıkma ile başvuran 19 yaşında kadın hasta',
    focus: 'susama, sık idrara çıkma ve kilo kaybının süresi, bulantı-kusma, aile öyküsü ve kırmızı bayraklar',
    facts: [
      'Adım Zeynep Çelik. 19 yaşındayım. Üniversite birinci sınıf öğrencisiyim, yurtta kalıyorum.',
      'Neden geldim: Çok halsizim, midem bulanıyor, karnım ağrıyor.',
      'Bulantı ne zaman başladı: Dün sabah başladı. Dün 3-4 kez kustum.',
      'Karın ağrısı: Karnımın her yeri hafif hafif ağrıyor, belli bir yeri yok.',
      'Susama: Son 3 haftadır sürekli susuyorum, günde 4-5 litre su içiyorum.',
      'İdrar: Çok sık tuvalete gidiyorum, gece de 3-4 kez kalkıyorum.',
      'Kilo: Bu 3 haftada 5 kilo verdim, diyet yapmadığım hâlde.',
      'Diğer: Gözlerim bulanık görüyor gibi. Nefesim derin derin geliyor.',
      'Olmayanlar: Ateşim yok, ishalim yok, idrarda yanma yok.',
      'Hastalıklarım: Yok. Ameliyat olmadım.',
      'İlaçlarım: Kullanmıyorum.',
      'Alerji: Yok.',
      'Ailem: Teyzemin kızının şeker hastalığı var, çocukluktan beri insülin kullanıyor. Annemin tiroidi var.',
      'Adet: Son adetim 10 gün önceydi, düzenli. Cinsel ilişkim olmadı.',
      'Sigara ve alkol: Kullanmıyorum.',
      'Beslenme: Yurtta düzensiz besleniyorum, son günlerde çok tatlı ve meyve suyu içtim çünkü çok susuyordum.'
    ],
    worry: 'Neden bu kadar halsizim doktor, ciddi bir şey mi?',
    examples: [
      ['Şikâyetiniz nedir?', 'Çok halsizim, midem bulanıyor doktor.'],
      ['Ne kadar süredir susuyorsunuz?', 'Üç haftadır sürekli susuyorum.'],
      ['Kilo kaybınız oldu mu?', 'Evet, beş kilo verdim.']
    ]
  },
  {
    id: 'bas-agrisi',
    name: 'Fatma Şahin', initials: 'FŞ', info: '52 yaş · Kadın · Acil servis',
    triage: 'Ani başlayan şiddetli baş ağrısı ile başvurdu. Işıktan rahatsız, kusmuş.',
    vitals: [['Nabız', '64 /dk'], ['Tansiyon', '178/102'], ['SpO₂', '%98'], ['Ateş', '36,9 °C']],
    scene: 'Hasta gözlerini kapatmış, elleriyle başını tutuyor; ışığın kısılmasını istiyor.',
    profile: 'ani başlayan şiddetli baş ağrısıyla başvuran 52 yaşında kadın hasta',
    focus: 'baş ağrısının başlama şekli (ani mi), şiddeti, nörolojik belirtiler, ense sertliği ve kırmızı bayraklar',
    facts: [
      'Adım Fatma Şahin. 52 yaşındayım. Ev hanımıyım. Evliyim, 3 çocuğum var.',
      'Neden geldim: Başım çok kötü ağrıyor.',
      'Ne zaman başladı: Yaklaşık 1,5 saat önce, çamaşır asarken birden başladı. Sanki kafama biri sopayla vurdu.',
      'Şiddeti: Hayatımın en kötü baş ağrısı, 10 üzerinden 10.',
      'Nerede: Bütün başımda, en çok ensemde.',
      'Eşlik eden: İki kez kustum. Işık gözümü acıtıyor. Ensem tutuldu, başımı öne eğemiyorum.',
      'Olmayanlar: Ateşim yok. Kolumda bacağımda güçsüzlük yok. Konuşmam düzgün. Bayılmadım.',
      'Daha önce: Ara sıra baş ağrım olur ama hiç böyle değildi, bu bambaşka.',
      'Hastalıklarım: 5 yıldır yüksek tansiyonum var.',
      'İlaçlarım: Tansiyon ilacı veriliyor ama son 2 aydır içmiyorum, bitti, yazdırmadım.',
      'Ameliyat: 10 yıl önce safra kesemi aldırdım.',
      'Alerji: Yok.',
      'Ailem: Annem 55 yaşında beyin kanamasından öldü.',
      'Sigara: 25 yıldır, günde 1 paket.',
      'Alkol: Kullanmıyorum.'
    ],
    worry: 'Beyin kanaması mı geçiriyorum doktor, annem de böyle gitmişti.',
    examples: [
      ['Şikâyetiniz nedir?', 'Başım çok kötü ağrıyor doktor.'],
      ['Ağrı nasıl başladı?', 'Birden başladı, kafama sopayla vurulmuş gibi.'],
      ['Tansiyon ilacınızı kullanıyor musunuz?', 'İki aydır içmiyorum, bitti.']
    ]
  },
  {
    id: 'ates-oksuruk',
    name: 'Kemal Aydın', initials: 'KA', info: '67 yaş · Erkek · Acil servis',
    triage: 'Ateş, öksürük ve nefes darlığı ile başvurdu. Titriyor, halsiz.',
    vitals: [['Nabız', '108 /dk'], ['Tansiyon', '130/80'], ['SpO₂', '%92'], ['Ateş', '38,9 °C']],
    scene: 'Hasta battaniyeye sarınmış, ara ara öksürüyor ve titriyor.',
    profile: 'ateş, öksürük ve nefes darlığıyla başvuran 67 yaşında erkek hasta',
    focus: 'öksürük ve balgamın özellikleri, ateş, yan ağrısı, eşlik eden hastalıklar, sigara öyküsü ve kırmızı bayraklar',
    facts: [
      'Adım Kemal Aydın. 67 yaşındayım. Emekli öğretmenim. Eşimle yaşıyorum.',
      'Neden geldim: Ateşim var, öksürüyorum, nefesim daralıyor.',
      'Ne zaman başladı: 4 gün önce hafif bir öksürükle başladı, son 2 günde çok kötüleşti.',
      'Balgam: Pas renginde, koyu kıvamlı balgam çıkarıyorum. Kan yok.',
      'Ateş: Dün gece 39 dereceyi gördüm, titreme nöbetlerim oluyor.',
      'Yan ağrısı: Sağ tarafımda, derin nefes alınca ve öksürünce batan bir ağrı var.',
      'Nefes darlığı: Evde yürürken bile nefesim daralıyor.',
      'Diğer: Halsizim, iştahım yok. Biraz kafam karışık gibi hissediyorum.',
      'Olmayanlar: Bacaklarımda şişlik yok. Göğsümün ortasında ağrı yok.',
      'Hastalıklarım: 10 yıldır şeker hastasıyım. Doktor 3 yıl önce akciğerlerim için "KOAH başlangıcı" dedi.',
      'İlaçlarım: Şeker için metformin içiyorum, sabah akşam. Nefes için bir sprey verdiler, ara sıra kullanıyorum.',
      'Aşı: Grip ve zatürre aşısı olmadım.',
      'Alerji: Yok.',
      'Ailem: Babam akciğer kanserinden öldü.',
      'Sigara: 40 yıldır günde 1 paket içtim, 2 yıl önce bıraktım.',
      'Alkol: Kullanmıyorum.',
      'Temas: Torunum geçen hafta grip olmuştu, bize gelmişti.'
    ],
    worry: 'Zatürre mi oldum doktor, yatırılacak mıyım?',
    examples: [
      ['Şikâyetiniz nedir?', 'Ateşim var, öksürüyorum doktor, nefesim daralıyor.'],
      ['Balgamınız var mı?', 'Var, pas renginde koyu bir balgam.'],
      ['Sigara içiyor musunuz?', 'İki yıl önce bıraktım, kırk yıl içtim.']
    ]
  }
];
