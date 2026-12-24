const budgetOptions = [
  { id: 'low', label: 'Ekonomik' },
  { id: 'mid', label: 'Orta' },
  { id: 'high', label: 'Rahat' }
];

const budgetLabels = { low: 'Ekonomik', mid: 'Orta', high: 'Rahat' };

const skinLabels = {
  combination: 'Karma cilt',
  oily: 'Yağlı cilt',
  dry: 'Kuru / hassas cilt',
  acne: 'Sivilceye eğilimli cilt',
  spots: 'Leke görünümlü cilt',
  basic: 'Normal cilt'
};

const sensitivityLabels = { low: 'düşük hassasiyet', medium: 'orta hassasiyet', high: 'yüksek hassasiyet' };
const hairLabels = { curly: 'kıvırcık saç', wavy: 'dalgalı saç', straight: 'düz saç', unknown: 'saç tipi belirsiz' };

const productShelf = [
  {
    group: 'Saç', items: [
      'Urban Care 4 Biotin Caffeine saç derisi bakım kremi',
      'Urban Care Style multi-purpose sea salt texture sprey',
      'L’Oréal Elseve Mucizevi 10’u 1 arada yağ',
      'Red One Clay Wax',
      'Red One Sea & Surf Wax',
      'Gummy saç jeli',
      'Gummy saç spreyi (turkuaz şişe)',
      'Morfose saç spreyi',
      'Baby Face Doğal Mat Güçlü Tutuş (saç şekillendirici)',
      'Vichy Dercos saç bakım şampuanı',
      'Venüs saç bakım ürünü (kutu; etiket net değil)'
    ]
  },
  {
    group: 'Cilt', items: [
      'Neutrogena Besleyici Bakım Kremi',
      'Turkuaz sprey / tonik (şişede “Solutions for…” yazıyor)',
      'Gummy bakım ürünü (küçük turkuaz şişe)'
    ]
  },
  {
    group: 'Dudak & el', items: [
      'Vaseline Blue Seal (dudak / el)'
    ]
  },
  {
    group: 'Koku & ter', items: [
      'Rexona Men Active antiperspirant',
      'Axe / Lynx body spray',
      'Parfümler (altın ve ahşap kapaklı şişeler)',
      'Sante bakım ürünü (altın şişe)',
      'Vellei Original (şişe; etiket net değil)'
    ]
  },
  {
    group: 'Tıraş & bakım araçları', items: [
      'Philips OneBlade QP1425/10 yüz hibrit tıraş makinesi',
      'Braun BodyGroomer 3 BG 3340 vücut bakım seti',
      'Acura tıraş makinesi (2 yıl garanti)',
      '5’i 1 arada tıraş / bakım seti (siyah)',
      'Tarak ve saç kesme makinesi'
    ]
  },
  {
    group: 'Aday', items: [
      'Garnier Saf ve Temiz BHA + Niasinamid Yüz Güneş Kremi Görünmez Mat Doku SPF50+ (Trendyol, yaklaşık 359 TL)'
    ]
  }
];

function buildProductPlan(profile, budget) {
  const skin = skinLabels[profile.skin] ? profile.skin : 'combination';
  const sensitivity = sensitivityLabels[profile.sensitivity] ? profile.sensitivity : 'medium';
  const hair = hairLabels[profile.hair] ? profile.hair : 'curly';
  const budgetId = budgetOptions.some((option) => option.id === budget) ? budget : 'mid';
  const matte = ['combination', 'oily', 'acne', 'spots'].includes(skin);
  const isDry = skin === 'dry';
  const sensitive = sensitivity === 'high';
  const items = [];

  items.push({
    title: 'Nazik yüz temizleyici',
    kicker: 'CİLT · EKSİK',
    why: `Fotoğrafta yüz temizleyici görünmüyor. ${isDry ? 'Kuru ciltte sabah ve akşam nazik bir temizleyici, cildi germeden temizler.' : 'Karma ciltte sabah ve akşam nazik bir temizleyici, T bölgesindeki fazla yağı cildi kurutmadan azaltır.'} Sert sabun ve tanecikli peelinglerden kaçınmak cilt bariyerini korur.`,
    how: 'Sabah ve akşam ılık suyla, 30–60 saniye hafif masaj yapıp iyice durula; havluyla ovmadan kurula.',
    picks: {
      low: ['Simple Kind to Skin Refreshing Facial Wash', 'Neutrogena Skin Balancing jel temizleyici', 'Garnier Saf ve Temiz nazik yüz temizleyici'],
      mid: ['CeraVe Foaming Cleanser', 'La Roche-Posay Effaclar Jel', 'Bioderma Sébium Gel Moussant'],
      high: ['La Roche-Posay Toleriane Foaming Gel', 'Dermalogica Special Cleansing Gel', 'SkinCeuticals Simply Clean']
    },
    caution: sensitive ? 'Hassas ciltte parfümsüz ve alkolsüz seçenekleri tercih et; ilk hafta günde bir kez kullan.' : ''
  });

  items.push({
    title: 'C vitamini serumu (opsiyonel)',
    kicker: 'CİLT · SABAH · OPSİYONEL',
    why: 'Cildin donuk görünüyorsa veya göz altı gölgen belirginse sabah rutinine eklenen bir C vitamini serumu cildin daha canlı görünmesine yardımcı olabilir. Güneş korumasıyla birlikte kullanıldığında daha anlamlı olur; tek başına mucize beklememek gerekir.',
    how: 'Temizleme ve tonikten sonra, nemlendiriciden önce 2–3 damla; yüze ince yayıp 1–2 dakika beklet. İlk hafta haftada 2–3 günle başla; cildin alıştıkça artır.',
    picks: {
      low: ['The Ordinary Ascorbyl Glucoside Solution %12', 'Garnier SkinActive C vitamini serumu'],
      mid: ['La Roche-Posay Pure Vitamin C10 (küçük boy)', 'The Ordinary Ascorbyl Glucoside Solution %12'],
      high: ['SkinCeuticals C E Ferulic', 'La Roche-Posay Pure Vitamin C10']
    },
    caution: 'Kızarıklık, yanma veya pullanma olursa bırak; aynı dönemde retinol veya başka bir asit başlatma. Hassas ciltte düşük oranlı türevle başla.'
  });

  items.push({
    title: 'Gündüz güneş koruyucu SPF 50 (hafif / mat)',
    kicker: 'CİLT · GÜNDÜZ',
    why: `${matte ? 'Karma ve yağlı ciltte mat, hafif bitişli bir güneş koruyucu T bölgesindeki parlamayı artırmaz.' : 'Cildin kuruysa nemlendiren hafif bir güneş koruyucu bariyeri destekler.'} Fotoğrafta günlük SPF görünmüyor; leke ve yaşlanma belirtilerini önleme bakımından günlük rutinin en etkili adımı budur.`,
    how: 'Sabah rutininin son adımı olarak yüze iki parmak boyu uygula; boyun ve kulakları da unutma. Bulutlu havada ve kışın da kullan.',
    candidate: 'Gönderdiğin Garnier Saf ve Temiz BHA + Niasinamid Yüz Güneş Kremi Görünmez Mat Doku SPF50+ (Trendyol, yaklaşık 359 TL) karma cilde ve mat bitiş hedefine uygun bir aday. BHA (salisilik asit) içerdiği için ilk hafta haftada 2–3 günle başla; cildinde yanma veya kızarıklık olursa bırak.',
    picks: {
      low: ['Nivea Sun UV Face Shine Control SPF50+', 'Bioderma Photoderm Aquafluide SPF50+ (küçük boy)', 'Garnier Saf ve Temiz SPF50+'],
      mid: ['Garnier Saf ve Temiz BHA + Niasinamid SPF50+', 'La Roche-Posay Anthelios Oil Control SPF50+ (küçük boy)', 'Bioderma Photoderm Aquafluide SPF50+'],
      high: ['La Roche-Posay Anthelios Oil Control Fluide SPF50+', 'Heliocare 360° Oil-Free SPF50', 'SkinCeuticals Advanced Brightening UV Defense SPF50']
    },
    caution: 'Hassas ciltte önce çene kenarında küçük bir alanda dene. Aynı dönemde başka bir asit veya retinol başlatıyorsan ikisini aynı gün başlatma; birkaç gün arayla dene.'
  });

  const moisturizerPicks = isDry
    ? {
        low: ['Simple Rich Moisturiser', 'Garnier SkinActive Moisture Bomb krem', 'Neutrogena Deep Moisture krem'],
        mid: ['La Roche-Posay Toleriane Fluide', 'Bioderma Sébium Hydra', 'Avène Hydrance krem'],
        high: ['La Roche-Posay Toleriane Double Repair', 'Dermalogica Super Rich Repair', 'SkinCeuticals Daily Moisture']
      }
    : {
        low: ['Simple Hydrating Light Moisturiser', 'Garnier SkinActive Moisture Bomb jel', 'Neutrogena Hydro Boost jel (küçük boy)'],
        mid: ['Neutrogena Hydro Boost Water Gel', 'La Roche-Posay Toleriane Fluide', 'Bioderma Sébium Hydra'],
        high: ['La Roche-Posay Toleriane Double Repair', 'Dermalogica Active Moist', 'SkinCeuticals Daily Moisture']
      };

  items.push({
    title: 'Hafif yüz nemlendirici',
    kicker: 'CİLT · AKŞAM',
    why: isDry
      ? 'Kuru ciltte nemlendiriciyi aksatmamak gerekir; daha zengin bir krem gece boyunca cildin rahat etmesine yardımcı olur.'
      : 'Dolabındaki Neutrogena Besleyici Bakım Kremi yoğun bir krem; yüzüne ağır geliyor veya T bölgesini daha çok parlattıysa su bazlı hafif bir jel/krem daha dengeli olur. Akşam temizlemeden sonra cildin nem dengesini korumak sabah daha dinlenmiş bir görünüm sağlar.',
    how: 'Akşam temizlemeden sonra ince bir katman uygula. Sabah cildin kuruysa hafifçe tekrarlayabilirsin; yağlıysa yalnızca akşam yeterli olabilir.',
    picks: moisturizerPicks,
    caution: 'Yeni nemlendiriciyi eklerken mevcut rutinini bir anda değiştirme; bir hafta boyunca yalnızca onu dene.'
  });

  items.push({
    title: 'Aktif bakım (opsiyonel)',
    kicker: 'CİLT · AKŞAM · OPSİYONEL',
    why: 'Sivilce, tıkanmış gözenek veya pürüzlü doku varsa akşam rutinine salisilik asit %2 eklemek bunlara yardımcı olabilir. Retinol daha çok cilt dokusu ve ince çizgiler için düşünülür; ikisini aynı anda başlatmamak gerekir.',
    how: 'Akşam temizlemeden sonra cilt tamamen kuruysa ince bir katman uygula; göz altı ve ağız kenarına az sür. Haftada 2–3 günle başla; ertesi sabah mutlaka SPF kullan.',
    picks: {
      low: ['The Ordinary Salisilik Asit %2'],
      mid: ['Paula’s Choice %2 BHA Liquid', 'La Roche-Posay Effaclar Ultra Konsantre Serum'],
      high: ['SkinCeuticals Blemish + Age Defense', 'Paula’s Choice %2 BHA Liquid']
    },
    caution: 'Kızarıklık, pullanma veya yanma olursa bırak; hassas ciltte haftada 1–2 günle sınırla. Hamilelik, emzirme veya ilaç kullanıyorsan retinol öncesi bir uzmana sor.'
  });

  if (hair !== 'straight') {
    items.push({
      title: hair === 'wavy' ? 'Hafif leave-in / dalga kremi' : 'Bukle kremi / leave-in bakım',
      kicker: 'SAÇ · NEM',
      why: hair === 'wavy'
        ? 'Dolabındaki sprey, wax ve jel daha çok şekillendirme için; dalgaları ağırlaştırmadan nemlendiren hafif bir leave-in eksik. Nemliyken uygulamak dalgaların daha düzenli durmasına yardımcı olur.'
        : 'Dolabında şekillendirici sprey, wax ve jel var; kıvırcık bukleler için nemliyken sürülen bir leave-in/bukle kremi eksik. Bu ürün buklelerin daha nemli ve düzenli durmasına yardımcı olur; tuz spreyi ve wax’ı haftada 1–2 günle sınırla.',
      how: 'Nemli saça, avuç içinde az miktarı dağıtıp bukleleri sıkarak uygula; ardından hafif jel veya düşük ısı difüzör kullan. Kuru saçta taramayı azalt.',
      picks: {
        low: ['Urban Care Style bukle kremi', 'Morfose bukle kremi', 'Garnier Fructis bukle bakım kremi'],
        mid: ['Urban Care Twist bukle kremi', 'Morfose Curl leave-in', 'Elseve Dream Long leave-in (hafif)'],
        high: ['Kérastase Curl Manifesto krem', 'Kevin Murphy Killer Curls', 'Wella Elements Renewing leave-in']
      },
      caution: 'Tuz spreyi ve wax buklelerde kuruluk yapabilir; haftada 1–2 günle sınırla. Saç derisinde kaşıntı veya döküntü olursa bırak.'
    });

    items.push({
      title: 'Geniş dişli tarak',
      kicker: 'SAÇ · ARAÇ',
      why: 'Kıvırcık ve dalgalı saçı kuru hâlde ince dişli tarakla taramak bukleleri dağıtıp kabartır. Geniş dişli tarak veya parmakla şekillendirmek daha düzenli bir bukle görünümü sağlar.',
      how: 'Saç nemliyken geniş dişli tarakla yavaşça tara veya parmaklarınla bukleleri sık; kuru saçta taramayı azalt.',
      picks: {
        low: ['Plastik geniş dişli tarak'],
        mid: ['Ahşap geniş dişli tarak', 'Bukle taraması için geniş dişli fırça'],
        high: ['Ahşap veya kemik geniş dişli tarak']
      },
      caution: ''
    });
  }

  items.push({
    title: 'SPF’li dudak balmı',
    kicker: 'DUDAK · OPSİYONEL',
    why: 'Vaseline Blue Seal akşam dudakları nemlendirmek için iyi bir seçenek; gündüz dışarıda uzun kalıyorsan SPF’li bir dudak balmı dudakları güneşten korumaya yardımcı olur.',
    how: 'Gündüz dışarı çıkmadan önce ince bir katman uygula; akşam Vaseline veya nemlendiren bir balm kullanabilirsin.',
    picks: {
      low: ['Nivea Lip Care Sun SPF15', 'Blistex Lip Protect SPF15'],
      mid: ['Blistex Lip Protect SPF15', 'Nivea Lip Care Sun SPF15'],
      high: ['Avène Sun Lip Stick SPF30', 'La Roche-Posay Lip Balm SPF30']
    },
    caution: ''
  });

  items.push({
    title: 'Tıraş & bakım araçların',
    kicker: 'ARAÇLAR · DOLABINDA VAR',
    why: 'Elinde Philips OneBlade QP1425/10 yüz hibrit tıraşı, Braun BodyGroomer 3 BG 3340 vücut bakım seti, Acura tıraş makinesi ve 5’i 1 arada bakım seti var. Yüz ve sakal için OneBlade, vücut için BodyGroomer yeterli; yeni bir makine almana gerek yok.',
    how: 'OneBlade’i kuru veya hafif nemli ciltte, bıçağı cilde hafif açıyla tutup bastırmadan kullan. BodyGroomer’i duş öncesi kuru ciltte, hassas bölgelerde koruyucu başlıkla kullan. Bıçak ve tarak başlıklarını her kullanımdan sonra temizle ve kuru tut.',
    pickLabel: 'yedek / bakım',
    picks: {
      low: ['OneBlade yedek bıçak (2’li)', 'BodyGroomer yedek tarak başlığı'],
      mid: ['OneBlade yedek bıçak (3’lü)', 'Braun BodyGroomer 3 başlık yedeği'],
      high: ['OneBlade Pro yedek bıçak seti', 'Braun BodyGroomer başlık & şarj seti']
    },
    caution: 'Tıraş sonrası kızarıklık, batma veya tahriş olursa bıçağı değiştir ve birkaç gün ara ver. Makineleri suya sokmadan önce su geçirmezlik özelliğini kontrol et.'
  });

  items.push({
    title: 'Saç şekillendirme & bakım',
    kicker: 'SAÇ · DOLABINDA VAR',
    why: 'Dolabında Baby Face Doğal Mat Güçlü Tutuş, Vichy Dercos ve Venüs saç bakım ürünleri var; mat ve doğal tutuş için wax’ların yeterli. Yeni bir şekillendirici almadan önce bunları dengeli kullan.',
    how: 'Nemli saçta az miktar Baby Face’i avuç içinde ısıtıp buklelere veya uçlara uygula; Dercos şampuanı saç derisine hafif masaj yapıp durula; Venüs bakımının etiketindeki kullanımı takip et. Şekillendiriciyi üst üste yığmak yerine ince katman kullan.',
    pickLabel: 'bitince / benzer tür',
    picks: {
      low: ['Baby Face Doğal Mat Güçlü Tutuş', 'Urban Care Style wax'],
      mid: ['Urban Care Twist bukle kremi / wax', 'Morfose mat wax'],
      high: ['Wella EIMI mat wax', 'Kérastase styling kremi']
    },
    caution: 'Saç derisinde kaşıntı, döküntü veya tahriş olursa ürünü bırak; yeni bir şekillendiriciyi bir hafta tek başına dene.'
  });

  const gradual = [
    {
      title: '1. hafta',
      text: sensitive
        ? 'Hassas cildin için önce yalnızca nazik temizleyiciyi gün aşırı dene; güneş kremini çene kenarında küçük bir alanda test et.'
        : 'Önce yalnızca nazik temizleyiciyi ve güneş kremini ekle; diğer ürünlerini aynı düzenle kullan.'
    },
    {
      title: '2–3. hafta',
      text: sensitive
        ? 'Yeni ürün eklemeden cildinin tepkisini izle; kızarıklık veya yanma yoksa devam et.'
        : 'Cildinin tepkisini izle; kızarıklık, kaşıntı veya yanma yoksa devam et. Bu sürede başka yeni ürün ekleme.'
    },
    {
      title: '4. hafta',
      text: hair === 'straight'
        ? 'Hafif nemlendiriciyi tek başına ekle; saç için yeni bir ürün şart değil.'
        : 'Hafif nemlendiriciyi ve saç için leave-in/bukle kremini tek tek ekle; bir seferde yalnızca bir yeni ürün kuralını koru.'
    },
    {
      title: '6. hafta+',
      text: sensitive
        ? 'Ekstra asit veya retinol gibi aktiflere ancak cildin alıştıysa haftada 1–2 günle başla.'
        : 'Ekstra asit veya retinol gibi aktiflere ancak cildin alıştıysa haftada 2–3 günle başla.'
    }
  ];

  return {
    budget: budgetId,
    budgetLabel: budgetLabels[budgetId],
    summary: `Profilin: ${skinLabels[skin]} · ${sensitivityLabels[sensitivity]} · ${hairLabels[hair]}. Dolabındaki ürünlere göre eksikler önde; hepsini tek tek, 2–4 hafta arayla ekle.`,
    gradual,
    items
  };
}
