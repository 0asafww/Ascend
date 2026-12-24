const academyTracks = [
  {
    id: 'mentality',
    title: 'Mentality',
    subtitle: 'Öz disiplin, özgüven, duygusal kontrol',
    intro: 'İstek geldiğinde değil, sistem kurduğunda çalışır. Öz disiplin, özgüven ve duygusal kontrol günlük hayatta öğrenilebilir becerilerdir.',
    lesson: {
      paragraphs: [
        'Öz disiplin, kendini zorla motive etmek değil, doğru ortamı ve küçük taahhütleri kurmaktır. Motivasyon dalgalıdır; sistem ise enerjisiz olduğun günlerde bile seni yürütür. Bu yüzden hedefi küçültmek, tetikleyiciyi görünür yapmak ve ilk adımı kolaylaştırmak gerekir.',
        'Özgüven, kendini kanıtlamaya çalışmak değil, söylediğin ile yaptığın arasındaki uyumdur. Kendine verdiğin küçük sözleri tuttukça beynin “ben yapabilirim” kaydını güçlenir. Duruş, konuşma hızı ve göz teması bu iç güveni dışarıya taşır.',
        'Duygusal kontrol, duyguyu bastırmak değil, tetikleyici ile tepki arasına kısa bir boşluk koymaktır. Öfke, kaygı veya kırılganlık geldiğinde 6 saniye nefes almak düşünmeden tepki vermenin önüne geçer. Kontrol, duygusuz olmak değil, duyguyu fark edip seçim yapabilmektir.'
      ],
      points: [
        'Küçük ve somut taahhütler, büyük ve belirsiz hedeflerden daha güvenilirdir.',
        'Tetikleyici ile tepki arasına 6 saniyelik bir nefes molası koy.',
        'Özgüven, sürekli tekrar eden küçük eylemlerle büyür.'
      ]
    },
    examples: [
      { title: 'Alarmı ertelememek', text: 'Sabah üç kez erteleme yerine telefonu yatağın uzağına koymak ve kalkar kalkmaz ışığı açmak, öz disiplini iradeye bırakmadan çalıştırır.' },
      { title: 'Sunum öncesi heyecan', text: '“Ya kötü yaparsam?” diye düşünmek yerine ilk 30 saniyeyi provada çalışmak ve nefesi yavaşlatmak, heyecanı bastırmadan kullanmanı sağlar.' },
      { title: 'Cevap gelmeyen mesaj', text: 'Karşı taraf yazmadı diye art arda mesaj atmak yerine 20 dakika beklemek, duygusal kontrolün en pratik göstergesidir.' }
    ],
    exercise: {
      prompt: 'Bu hafta için bir küçük taahhüt ve bir duygusal tetikleyici yaz. Taahhüdünü saat, süre ve ilk adımla somutlaştır; tetiklendiğinde uygulayacağın 6 saniyelik kuralı belirt.',
      hint: 'Örnek: “Her gün 22:30’da telefonu mutfağa bırakacağım; sabah 07:00’de su içip 5 dk esneme yapacağım. Bir mesaja kızdığımda cevap yazmadan önce 6 saniye nefes alacağım.”',
      placeholder: 'Taahhüdüm ve ilk adımım...'
    },
    quiz: [
      {
        question: 'Öz disiplini en çok ne güçlendirir?',
        options: ['Büyük ve belirsiz hedefler', 'Küçük, somut ve tekrarlanabilir taahhütler', 'Sürekli motivasyon videoları izlemek'],
        answer: 1,
        explain: 'Küçük ve somut taahhütler her gün tekrarlanabildiği için alışkanlığa dönüşür; motivasyon ise dalgalıdır.'
      },
      {
        question: 'Duygusal kontrol için en pratik ilk adım hangisidir?',
        options: ['Duyguyu görmezden gelmek', 'Tetikleyici ile tepki arasına kısa bir nefes molası koymak', 'Her şeye hemen cevap vermek'],
        answer: 1,
        explain: 'Kısa bir duraklama düşünmeden tepki vermeyi azaltır ve yerinde karar vermeyi kolaylaştırır.'
      },
      {
        question: 'Özgüven en çok neyle artar?',
        options: ['Kendine verdiğin küçük sözleri tutmakla', 'Başkalarından sürekli onay istemekle', 'Kendini başkalarıyla sürekli karşılaştırmakla'],
        answer: 0,
        explain: 'Kendine verdiğin sözleri tutmak, “ben yapabilirim” inancını deneyimle besler.'
      }
    ]
  },
  {
    id: 'communication',
    title: 'Communication',
    subtitle: 'Etkili konuşma, ses tonu, kendini ifade etme',
    intro: 'İyi iletişim süslü cümle değil; net fikir, sakin ton ve karşılıklı anlamaktır.',
    lesson: {
      paragraphs: [
        'Etkili konuşmanın ilk şartı nettir: ne söylemek istediğini bir cümlede belirle, sonra kısa bir örnek ve net bir istekle destekle. Kısa cümleler, düşünceli duraklamalar ve dolgu kelimeleri azaltmak anlaşılırlığı artırır.',
        'Ses tonu sözcüklerden önce gelir: aynı cümle sakin ve yavaş söylendiğinde güven, hızlı ve gergin söylendiğinde panik gibi duyulur. Göğüsten gelen ses, yumuşak bir hız ve net cümle sonları daha güvenilir bir izlenim bırakır.',
        'Kendini ifade etmek, karşındakini ezmek değil, düşünceni anlaşılır kılmaktır. “Ben böyle düşünüyorum çünkü…” kalıbı, suçlamadan farkını söylemenin basit bir yoludur. İyi iletişim, karşındakinin cevabına göre şekil vermeyi de gerektirir.'
      ],
      points: [
        'Ana fikri tek cümlede söyle, sonra kısa bir örnekle destekle.',
        'Göğüsten, yavaş ve net cümle sonlarıyla konuş.',
        '“Ben böyle düşünüyorum çünkü…” kalıbı suçlamadan farkını anlatır.'
      ]
    },
    examples: [
      { title: 'İş görüşmesinde kendini tanıtma', text: '“Ben ... yapıyorum; son projemde ... sonucunu aldım” gibi somut bir cümle, “Ben çok çalışkanım” gibi soyut övgülerden daha inandırıcıdır.' },
      { title: 'Bir isteği nazikçe söylemek', text: '“Bunu cuma gününe kadar bitirir misin?” demek, “Sürekli geç kalıyorsun” diye suçlamaktan daha açık ve iş birliğine davet edicidir.' },
      { title: 'Grup sohbetinde araya girmek', text: 'Sesini yükseltmek yerine kısa bir nefes alıp “Buna bir ek yapmak istiyorum” demek, sözü almadan da dikkat çeker.' }
    ],
    exercise: {
      prompt: '30 saniyede anlatacağın bir konuyu üç cümleye indir: ana fikir, kısa örnek, net kapanış. Yaz ve yüksek sesle bir kez oku; sonra gereksiz kelimeleri çıkarıp daha sade hâle getir.',
      hint: 'Örnek: “Bu hafta üç akşam 20 dakika yürüyeceğim. Geçen hafta iki akşam yürüyüp daha rahat uyudum. Bunu rutine çevirmek istiyorum; bu akşam ilk yürüyüşe çıkıyorum.”',
      placeholder: 'Ana fikrim, örneğim ve kapanışım...'
    },
    quiz: [
      {
        question: 'Etkili bir cümleye başlarken ilk adım hangisi?',
        options: ['Dolgu kelimeleri uzatmak', 'Ana fikri tek cümlede belirlemek', 'Konuyu karşındakine sormadan anlatmak'],
        answer: 1,
        explain: 'Ana fikri baştan belirlemek, cümlenin nereye gittiğini hem sana hem karşındakine netleştirir.'
      },
      {
        question: 'Ses tonu neden önemlidir?',
        options: ['Sözcükleri anlamsızlaştırdığı için', 'Aynı sözleri daha güvenilir veya gergin duyurabildiği için', 'Sadece şarkı söylerken fark ettiği için'],
        answer: 1,
        explain: 'Ton ve hız, sözcüklerin nasıl karşılanacağını belirler; sakin ton güven, gergin ton panik gibi duyulur.'
      },
      {
        question: '“Ben böyle düşünüyorum çünkü…” kalıbı ne sağlar?',
        options: ['Karşındakini suçlamadan farkını söylemeyi', 'Tartışmayı büyütmeyi', 'Cevap vermeden konuyu kapatmayı'],
        answer: 0,
        explain: 'Bu kalıp düşüncenin sahipliğini alır ve karşındakine karşı savunmaya geçmeden farkını anlatmayı sağlar.'
      }
    ]
  },
  {
    id: 'social',
    title: 'Social Intelligence',
    subtitle: 'Beden dili, sosyal farkındalık, insanlarla iletişim',
    intro: 'Sosyal zeka, insanları yönetmek değil, ortamı okumak ve karşılıklı rahatlığı kurmaktır.',
    lesson: {
      paragraphs: [
        'Sosyal zeka, karşındakinin sözlerini olduğu kadar duruşunu, ses tonunu ve ortamın enerjisini okumaktır. Bir gruba girmeden önce kimin kiminle konuştuğuna, konunun ne olduğuna ve ortamın açık mı kapalı mı olduğuna bakmak, doğru anda ve doğru tonda yaklaşmanı sağlar.',
        'Beden dili mesajın büyük kısmını taşır: açık omuzlar, rahat eller, kişiye dönük duruş ve ara veren göz teması güven verir. Kolları kavuşturmak, telefona bakmak veya sürekli etrafı taramak ilgisizlik gibi okunabilir.',
        'Karşılıklılık sosyal ilişkilerin kuralıdır: karşındaki kısa cevap veriyorsa sen de kısa kal, soru soruyorsa devam et. Sınırları okumak ve “hayır”ı saygıyla kabul etmek, sosyal zekanın en güçlü göstergesidir.'
      ],
      points: [
        'Gruba girmeden önce ortamı ve beden dilini kısa süre gözlemle.',
        'Karşındaki kısa cevap veriyorsa sen de kısa kal.',
        'Karşılıklılık ve sınırlara saygı, sosyal zekanın temelidir.'
      ]
    },
    examples: [
      { title: 'Yeni bir ortama girmek', text: 'Kapıdan girer girmez herkesle tanışmaya çalışmak yerine 30 saniye ortamı gözlemlemek ve tek bir kişiyle sakin bir sohbet başlatmak daha doğal bir giriş sağlar.' },
      { title: 'Bir arkadaşın kısa cevap vermesi', text: '“Neden böylesin?” diye sormak yerine sen de kısa cevap verip konuyu değiştirmek, karşılıklılığı bozmadan devam etmeyi sağlar.' },
      { title: 'Grup içinde fikir ayrılığı', text: 'Sesini yükseltmek yerine karşındakinin sözünü kendi cümlelerinle özetleyip ondan sonra farkını söylemek gerginliği azaltır.' }
    ],
    exercise: {
      prompt: 'Bugün bir sohbette üç sosyal sinyali fark et ve not al: beden duruşu, göz teması, cevap uzunluğu. Ayrıca bir sonraki sosyal ortamda yaklaşacağın kişiyi ve açacağın konuyu belirle.',
      hint: 'Örnek: “Grupta biri kollarını kavuşturup kısa cevap verince konuyu değiştirdim; karşımdaki rahatladı. Yarın kahve sırasında önümdeki kişiye ortam hakkında açık uçlu bir soru soracağım.”',
      placeholder: 'Fark ettiğim sinyaller ve sonraki adımım...'
    },
    quiz: [
      {
        question: 'Sosyal zekanın ilk adımı ne olabilir?',
        options: ['Ortamı ve beden dilini gözlemlemek', 'Hemen herkesle tanışmaya çalışmak', 'Konuşmayı tek başına sürdürmek'],
        answer: 0,
        explain: 'Kısa bir gözlem, kime nasıl yaklaşacağını ve hangi tonun uygun olduğunu daha iyi gösterir.'
      },
      {
        question: 'Karşındaki kısa cevap veriyorsa ne yapmak daha doğrudur?',
        options: ['Daha çok soru sorup zorlamak', 'Sen de kısa kalıp karşılıklılığı korumak', 'Konuyu hemen değiştirmek'],
        answer: 1,
        explain: 'Karşılıklılık, sohbetin iki taraflı ve rahat ilerlemesini sağlar; zorlamak mesafe hissettirebilir.'
      },
      {
        question: 'Açık beden dili için hangisi daha uygundur?',
        options: ['Kolları kavuşturmak', 'Kişiye dönük durup rahat eller', 'Sürekli telefona bakmak'],
        answer: 1,
        explain: 'Kişiye dönük duruş ve rahat eller, dinlediğini ve orada olduğunu en sade biçimde gösterir.'
      }
    ]
  },
  {
    id: 'intelligence',
    title: 'Intelligence',
    subtitle: 'Analitik düşünme, gözlem, stratejik karar verme',
    intro: 'Zeka, çok şey bilmek değil; soruyu doğru kurmak, kanıtı ayırmak ve kararın ikinci etkisini görmektir.',
    lesson: {
      paragraphs: [
        'Analitik düşünmenin ilk adımı gözlem ile yorumu ayırmaktır: “Bana soğuk davrandı” bir yorumdur; “iki kez kısa cevap verdi ve kulaklığını çıkarmadı” gözlemdir. Gözlemi yorumdan ayırmak, duygusal tepkiyi azaltıp daha isabetli karar vermeyi sağlar.',
        'Karar verirken iki veya üç seçeneği yan yana koymak, “ya şöyle ya böyle” ikileminden daha iyidir. Her seçeneğin kısa ve uzun vadeli sonucunu, maliyetini ve tersine dönme ihtimalini yazmak stratejik düşünmenin temelidir.',
        'İyi bir karar yalnızca ilk sonucu değil ikinci ve üçüncü sonucu da düşünür. Bir hafta sonra bu karar hâlâ iyi mi olacak, yoksa sadece bugünün rahatsızlığını mı kapatıyor? Bu soruyu sormak dürtüsel seçimleri elemeye yardımcı olur.'
      ],
      points: [
        'Gözlemi yorumdan ayır: ne oldu, ne anlama geldiğini sandın?',
        'En az üç seçeneği kısa ve uzun vadeli sonuçlarıyla yaz.',
        'Bir hafta sonra da iyi görünecek mi diye sor.'
      ]
    },
    examples: [
      { title: 'Bir alışveriş kararı', text: 'İndirim var diye hemen almak yerine “bunu üç ay sonra hâlâ kullanır mıyım?” diye sormak, dolap ve bütçe için daha isabetli bir karardır.' },
      { title: 'Bir mesajı yorumlamak', text: '“Kısa yazdı, kesin kızgın” diye sonuca atlamak yerine son iki mesajın uzunluğuna ve saatine bakmak, gözlemi yorumdan ayırır.' },
      { title: 'Bir öğrenme hedefi', text: '“Her gün iki saat çalışacağım” gibi büyük bir hedef yerine 20 dakikalık ölçülebilir bir blok ve haftalık kontrol noktası koymak hedefi gerçekçi kılar.' }
    ],
    exercise: {
      prompt: 'Şu an aklında olan bir kararı yaz: en az üç seçenek çıkar, her biri için bir yarar ve bir risk yaz. Sonra “bir hafta sonra hangisi hâlâ iyi görünür?” sorusuna cevap ver.',
      hint: 'Örnek: “Hafta içi spor salonuna mı, evde 20 dakika mı? Ev: zaman kazandırır, disiplin zor; salon: ortam verir, yol süresi var. Bir hafta evde deneyip kaydı tutacağım.”',
      placeholder: 'Kararım, seçeneklerim ve bir hafta sonraki değerlendirmem...'
    },
    quiz: [
      {
        question: 'Gözlem ile yorum arasındaki fark nedir?',
        options: ['Gözlem kanıtı, yorum anlamı anlatır', 'İkisi de aynı şeydir', 'Yorum her zaman kanıttan doğrudur'],
        answer: 0,
        explain: 'Gözlem ölçülebilir olanı, yorum ise ona yüklediğin anlamı anlatır; ayırmak daha net düşünmeyi sağlar.'
      },
      {
        question: 'Stratejik karar verirken hangisi daha sağlıklıdır?',
        options: ['Yalnızca bugünkü rahatlığa bakmak', 'Seçeneklerin kısa ve uzun vadeli sonuçlarını yazmak', 'Kararı hep başkasına bırakmak'],
        answer: 1,
        explain: 'Seçenekleri sonuçlarıyla yazmak, dürtüsel kararları ve gözden kaçan maliyetleri azaltır.'
      },
      {
        question: 'Bir kararın ikinci sonucunu düşünmek ne demektir?',
        options: ['Bir hafta sonra da iyi olup olmadığına bakmak', 'Kararı hemen uygulamak', 'Sadece olumsuz yanlarını görmek'],
        answer: 0,
        explain: 'İkinci sonuç, ilk rahatlığın ötesinde kararın bir süre sonra nasıl göründüğünü kontrol etmektir.'
      }
    ]
  },
  {
    id: 'character',
    title: 'Character',
    subtitle: 'Sorumluluk, kararlılık, güvenilirlik',
    intro: 'Karakter, söylediğin ile yaptığın arasındaki mesafedir. Küçük sözleri tutmak güvenilirliği ve kararlılığı inşa eder.',
    lesson: {
      paragraphs: [
        'Sorumluluk, suçlamak yerine “bunda benim payım ne?” diye sormakla başlar. Bir işi üstlendiğinde bahaneyi değil bir sonraki adımı konuşmak hem güveni hem kontrol duygusunu artırır.',
        'Kararlılık, sürekli aynı hızda gitmek değil, zor günlerde en küçük adımı bile bırakmamaktır. Kötü bir günde 20 dakikalık planı 5 dakikaya indirmek, tamamen bırakmaktan daha güçlü bir karakter göstergesidir.',
        'Güvenilirlik büyük vaatler değil, küçük sözleri tutmaktır. “Yarın ararım” dediğinde aramak ve “5 dakika sonra geliyorum” dediğinde gelmek insanların sana duyduğu güveni artırır. Hata yaptığında kıvırmak yerine kısa bir düzeltme yapmak güveni onarır.'
      ],
      points: [
        'Bahaneyi değil, bir sonraki adımı konuş.',
        'Zor günde hedefi küçült ama tamamen bırakma.',
        'Küçük sözleri tutmak, büyük vaatlerden daha güvenilirdir.'
      ]
    },
    examples: [
      { title: 'Bir buluşmaya geç kalmak', text: '“Trafik kötüydü” diye savunmaya geçmek yerine “Geç kaldım, kusura bakma; bir sonraki sefer 10 dakika erken çıkacağım” demek sorumluluğu almanın en kısa yoludur.' },
      { title: 'Çok yorgun bir gün', text: 'Planlanan 30 dakikalık yürüyüşü tamamen iptal etmek yerine 10 dakikaya indirmek, kararlılığı küçük de olsa sürdürür.' },
      { title: 'Bir söz vermek', text: '“Bir ara görüşürüz” demek yerine “Cumartesi 15:00’te kahve?” demek ve o saatte orada olmak, güvenilirliği sözle değil davranışla kurar.' }
    ],
    exercise: {
      prompt: '24 saat içinde tutacağın bir küçük söz yaz: kime, ne zaman, ne yapacağın belli olsun. Bir aksilik olursa nasıl haber vereceğini de ekle.',
      hint: 'Örnek: “Bu akşam 21:00’de babama 10 dakika yardım edeceğim. Gecikirsem 20:45’te haber vereceğim.”',
      placeholder: '24 saatlik sözüm ve aksilik planım...'
    },
    quiz: [
      {
        question: 'Sorumluluk almak için en iyi başlangıç hangisidir?',
        options: ['Bahaneyi önce söylemek', 'Kendi payını kabul edip sonraki adımı söylemek', 'Konuyu değiştirmek'],
        answer: 1,
        explain: 'Kendi payını kabul etmek savunmayı azaltır ve çözüme geçmeyi kolaylaştırır.'
      },
      {
        question: 'Kararlılık zor günlerde nasıl görünür?',
        options: ['Planı tamamen bırakmakla', 'En küçük adımı bile sürdürmekle', 'Daha büyük bir hedef koymakla'],
        answer: 1,
        explain: 'Küçük de olsa devam etmek, alışkanlığın kopmamasını ve güvenin sürmesini sağlar.'
      },
      {
        question: 'Güvenilirlik en çok nasıl inşa edilir?',
        options: ['Büyük vaatlerle', 'Küçük sözleri tutmakla', 'Sürekli hatırlatma yapmakla'],
        answer: 1,
        explain: 'Küçük sözleri tutmak, büyük vaatlerden daha görünür ve daha inandırıcı bir güven oluşturur.'
      }
    ]
  },
  {
    id: 'habits',
    title: 'Daily Habits',
    subtitle: 'Günlük alışkanlıklar, görevler, seri ve XP sistemi',
    intro: 'İradeye güvenmek yerine sistemi kur: küçük görev, görünür tetikleyici, seri ve XP geri bildirimi.',
    lesson: {
      paragraphs: [
        'Alışkanlık, tekrar eden bir tetikleyici–davranış–ödül döngüsüdür. Bir davranışı her gün aynı bağlamda tekrarladıkça beyin onu otomatik hâle getirir. Bu yüzden büyük hedef yerine iki dakikadan kısa, net bir ilk adım seçmek daha etkilidir.',
        'Görev listesi ve XP bir motivasyon kaynağı değil, geri bildirim aracıdır. Tamamlanan küçük görevler görünür olduğunda devam etme olasılığı artar; ancak seriyi kırmamak için kendini zorlamak alışkanlığı yük hâline getirebilir. Amaç puan toplamak değil, kimliğini destekleyen tekrarı sürdürmektir.',
        'Seri tek bir görevi kaçırınca biter; fakat bir gün kaçırmak alışkanlığı bitirmez. “İki kez üst üste kaçırma” kuralı hem esneklik hem devamlılık sağlar. Her hafta sonu kısa bir gözden geçirme yapıp hangi tetikleyicinin işe yaradığını not etmek, planı sana göre ayarlar.'
      ],
      points: [
        'Tetikleyiciyi görünür yap; ilk adımı iki dakikadan kısa tut.',
        'Seri ve XP bir ölçüm değil, geri bildirimdir.',
        'Bir gün kaçırmak normaldir; iki kez üst üste kaçırmamaya çalış.'
      ]
    },
    examples: [
      { title: 'Sabah rutini', text: 'Diş fırçasını lavabonun üstünde bırakmak ve telefonu yatak odasının dışında şarj etmek, sabah iki dakikalık bakım rutinini hatırlamayı kolaylaştırır.' },
      { title: 'Su içmek', text: 'Masanın üstüne bir bardak koymak ve her görevden sonra birkaç yudum içmek, gün boyu su içmeyi unutmayı azaltır.' },
      { title: 'Görev listesi', text: 'Beş görevi aynı gün zorlamak yerine sabah bir, akşam bir küçük görev seçmek seriyi sürdürmeyi kolaylaştırır.' }
    ],
    exercise: {
      prompt: 'Bu hafta için bir alışkanlık seç; tetikleyicisini ve iki dakikalık ilk adımını yaz. Hangi gün ve saatte yapacağını, zor bir günde adımı nasıl küçülteceğini de ekle.',
      hint: 'Örnek: “Akşam diş fırçaladıktan sonra 2 dakika yüz temizleme. Saat 22:00; yorgunsam sadece temizleme + nemlendirici. Hedef beş gün, iki kez üst üste kaçırmamak.”',
      placeholder: 'Alışkanlığım, tetikleyicim ve küçük adımım...'
    },
    quiz: [
      {
        question: 'Alışkanlığı başlatmak için en etkili adım hangisidir?',
        options: ['Çok büyük ve belirsiz bir hedef', 'İki dakikadan kısa, net bir ilk adım', 'Sadece motivasyon beklemek'],
        answer: 1,
        explain: 'Küçük ve net bir ilk adım, başlamayı zorlaştıran sürtünmeyi azaltır ve tekrarı kolaylaştırır.'
      },
      {
        question: 'Seri ve XP’nin alışkanlıktaki rolü nedir?',
        options: ['Motivasyonu garantiler', 'Görünür geri bildirim verir', 'Alışkanlığı zorunlu kılar'],
        answer: 1,
        explain: 'Seri ve XP bir ölçüm değil, ne yaptığını görmeni sağlayan geri bildirimdir; motivasyonu garanti etmez.'
      },
      {
        question: 'Bir görevi bir gün kaçırdığında ne yapmak daha sağlıklıdır?',
        options: ['Tüm rutini bırakmak', 'Ertesi gün en küçük adımla devam etmek', 'Görev listesini tamamen silmek'],
        answer: 1,
        explain: 'Bir günlük kaçırma alışkanlığı bitirmez; en küçük adımla devam etmek seriyi ve kimliği korur.'
      }
    ]
  },
  {
    id: 'grooming',
    title: 'Grooming',
    subtitle: 'Cilt, saç, ağız bakımı, hijyen ve kişisel bakım takibi',
    intro: 'Grooming bir sınav değil, bakım listesidir. Cilt, saç, ağız, hijyen ve kişisel bakımı kendi temposunda takip et.',
    lesson: {
      paragraphs: [
        'Grooming’in temeli hijyendir: duş, temiz kıyafet, diş fırçalama, dil temizliği, tırnak ve temiz ayakkabı. Bu adımlar pahalı ürünlerden önce gelir ve ilk izlenimi en hızlı etkiler.',
        'Cilt bakımı sade olabilir: sabah ve akşam nazik temizleyici, nemlendirici ve gündüz SPF. Yeni ürünleri tek tek, 2–4 hafta arayla eklemek cildin tepkisini görmeyi sağlar; aktif içeriklerde (asit, retinol) kızarıklık veya yanmada bırakmak gerekir.',
        'Saç bakımı saç tipine göre değişir: kıvırcık saçta nemliyken şekillendirme, az ürün ve kuru taramadan kaçınma; düz saçta hafif ürün ve düzenli kesim. Ağız bakımı, tıraş ve koku da bakım rutininin parçasıdır. Takip için günlük ve haftalık kısa bir kontrol listesi yeterlidir; inatçı sivilce, enfeksiyon veya geçmeyen tahriş varsa bir dermatoloğa ya da doktora danışmak gerekir.'
      ],
      points: [
        'Önce hijyen: duş, diş, dil, tırnak, temiz kıyafet.',
        'Cilt rutini sade olsun: temizle, nemlendir, SPF’yi atlama.',
        'Yeni ürünü tek tek dene; tahrişte bırak.'
      ]
    },
    examples: [
      { title: 'Sabah kontrol listesi', text: 'Yüz temizleme, nemlendirici, SPF, tıraş ve koku: beş adımı üç dakikada tamamlamak günün geri kalanında daha derli toplu hissetmeni sağlar.' },
      { title: 'Saç yıkama günü', text: 'Haftada iki-üç kez saç derisine iki dakika hafif masaj yapıp durulamak, ardından bukleleri nemliyken şekillendirmek saç bakımını sürdürülebilir kılar.' },
      { title: 'Ağız ve el', text: 'Dişleri sabah-akşam iki dakika fırçalamak ve dilini temizlemek; tırnakları kısa tutup elleri yıkamak yakın mesafede fark edilen detaylardandır.' }
    ],
    exercise: {
      prompt: 'Dolabındaki ürünlerle sana uygun bir günlük ve haftalık bakım listesi oluştur: cilt, saç, ağız, hijyen ve kişisel bakım için yapacağın 1–2 küçük adımı yaz. Hangi gün ve sıklıkta yapacağını da ekle.',
      hint: 'Örnek: “Her sabah: diş + SPF + temiz kıyafet. Haftada iki-üç kez: Dercos şampuan + iki dakika saç derisi masajı. Pazar: tırnak, yatak kılıfı, haftalık bakım kontrolü.”',
      placeholder: 'Günlük ve haftalık bakım listem...'
    },
    quiz: [
      {
        question: 'Grooming’in temeli en çok nedir?',
        options: ['Pahalı ürünler', 'Hijyen ve düzenli küçük alışkanlıklar', 'Sadece özel günlerde bakım'],
        answer: 1,
        explain: 'Hijyen ve düzenli küçük adımlar, pahalı ürünlerden önce gelir ve ilk izlenimi en hızlı etkiler.'
      },
      {
        question: 'Yeni bir cilt ürününü nasıl eklemek daha güvenlidir?',
        options: ['Aynı anda birkaç ürün eklemek', 'Tek tek, 2–4 hafta arayla eklemek', 'Cildin tepkisine bakmadan her gün değiştirmek'],
        answer: 1,
        explain: 'Tek tek eklemek, hangi ürünün cildine iyi gelip hangisinin tahriş ettiğini ayırt etmeyi sağlar.'
      },
      {
        question: 'Kıvırcık saç için hangisi daha uygundur?',
        options: ['Kuru saçta ince dişli tarakla sürekli taramak', 'Nemliyken az ürünle şekillendirip kuru taramayı azaltmak', 'Her gün sert ısıyla düzleştirmek'],
        answer: 1,
        explain: 'Kıvırcık saç nemliyken şekil alır; kuru saçta ve ince dişli tarakla sürekli taramak bukleleri dağıtabilir.'
      }
    ]
  },
  {
    id: 'style',
    title: 'Style',
    subtitle: 'Kıyafet kombinleri, saç modelleri, renk uyumu ve aksesuar',
    intro: 'Şık giyinmek marka değil, uyum ve denge işidir: bedene uyan kesim, doğru renk, temiz bakım ve kendi yaşamına uyan kombin.',
    lesson: {
      paragraphs: [
        'Bir parçanın sana yakışıp yakışmadığını anlamak için önce bedene uyumuna bak: omuz dikişi omzunla aynı hizada mı, kol ve paça boyu doğru mu, oturup kalkarken rahat mı? Bedene uyan bir parça, markası ne olursa olsun daha pahalı ve düzenli görünür. Dar veya bol parçalar vücut oranlarını olduğundan farklı gösterebilir.',
        'Giyimde yakışanı bulmanın ikinci adımı oran ve silüettir: omuz–bel–kalça dengesini bozmayan kesimler ve katmanlar seç. Üst hacimliyse alt daha sade, alt genişse üst daha oturaklı olabilir. Kıyafetin uzunluğu (crop, normal, uzun) ve bel hizası bacak boyunu nasıl gösterdiğini değiştirir.',
        'Renk uyumu üç şeyle ilgilidir: ten alt tonu, kontrast seviyesi ve ton değeri. Nötr temel renkler (siyah, gri, lacivert, bej, beyaz) her kombine zemin olur; bir veya iki vurgu rengi yeterlidir. Aynı ton ailesinden (monokrom) parçalar uyumu kolaylaştırır; birbirine zıt ama aynı canlılıkta renkler (mavi–turuncu gibi) dengeli bir vurgu oluşturur. Kıyafeti gün ışığında denemek mağaza ışığının yanıltıcı etkisinden korur.',
        'Saç kesimi ve aksesuar kombini tamamlar: yüz şekline ve saç dokusuna uygun kesim temiz bir duruş yaratır. Aksesuarda amaç dikkat çekmek değil dengedir: bir saat, sade bir kolye veya yüze uygun gözlük çerçevesi yeterlidir; her parçayı aynı anda takmak görünümü dağıtır. Şık giyinmenin son adımı bakım ve temizliktir: ütülü, lekesiz ve bedene uyan parçalar en basit kombini bile yükseltir.'
      ],
      points: [
        'Önce bedene uyum: omuz dikişi, kol, paça ve bel hizası.',
        'Renk: nötr temel ve 1–2 vurgu; ten alt tonunu ve kontrastı düşün.',
        'Saç ve aksesuar detayı kombini tamamlar; abartıdan kaçın.'
      ]
    },
    examples: [
      { title: 'Bir parçayı deneme kontrolü', text: 'Aynada oturup kalkarak ve kollarını kaldırarak bak; omuz dikişi kayıyorsa, kol çok uzunsa veya kumaş geriliyorsa beden yanlış olabilir. Gün ışığında yüzüne yakın tuttuğunda yüzünü canlı mı yorgun mu gösterdiğine de bak.' },
      { title: 'Renk uyumu: üç renk kuralı', text: 'Lacivert pantolon + beyaz tişört + bej ceket nötr bir temel ve yumuşak bir vurgu oluşturur. Kırmızı tişört ve yeşil pantolon zıt renklerdir; ikisinin de canlılığı aynıysa dengeli, biri soluk biri parlak olursa göz yorucu durur.' },
      { title: 'Tek parçadan üç kombin', text: 'Bir düz pantolonu beyaz tişörtle günlük, gömlekle daha resmi, ince örgüyle katmanlı kullanabilirsin. Aynı ayakkabı ve saatle üç farklı ortam için üç kombin çıkar.' },
      { title: 'Saç modeli ve aksesuar', text: 'Oval–uzun yüzde yanlar temiz, üst orta hacim; aksesuarda ince çerçeveli gözlük veya tek bir saat kombini bozmadan tamamlar.' }
    ],
    exercise: {
      prompt: 'Dolabından bir parça seç ve beş soruluk kontrolü yaz: omuz dikişi doğru mu, kol ve paça boyu uygun mu, oturup kalkınca rahat mı, gün ışığında yüzünü canlı mı gösteriyor, hangi ikinci parçayla uyumlu? Cevaplarına göre bir kombin ve bir renk paleti (iki nötr temel ve bir vurgu) yaz.',
      hint: 'Örnek: “Lacivert pantolon: omuz ve paça bedeni doğru, oturunca rahat, beyaz tişörtle günlük, bej gömlekle resmi. Palet: lacivert, beyaz, zeytin yeşili.”',
      placeholder: 'Parçam, beş soruya cevabım ve kombinim...'
    },
    quiz: [
      {
        question: 'Bir kıyafetin sana yakıştığını anlamanın ilk adımı nedir?',
        options: ['Markanın ünlü olması', 'Omuz dikişi, kol ve paça uyumuyla bedene uyması', 'Trend olması'],
        answer: 1,
        explain: 'Bedene uyum; omuz hizası, kol ve paça boyu ve hareket rahatlığı markadan önce gelir.'
      },
      {
        question: 'Renk uyumunda en güvenli temel nedir?',
        options: ['Bütün parçaları parlak renklerden seçmek', 'İki-üç nötr temel ve bir-iki vurgu rengi kullanmak', 'Her gün tek renk giyinmek'],
        answer: 1,
        explain: 'Nötr temel renkler kombinleri kolaylaştırır; bir-iki vurgu rengi yeterli olur ve görünümü dağıtmaz.'
      },
      {
        question: 'Bir parçayı alırken hangisi daha iyi bir işarettir?',
        options: ['Sadece aynada hareketsiz iyi görünmesi', 'Gün ışığında, oturup kalkınca ve kollarını kaldırınca da rahat ve uyumlu olması', 'İndirimde olması'],
        answer: 1,
        explain: 'Gerçek hayatta hareket ederken rahat olan ve gün ışığında iyi görünen parça, dolapta daha çok giyilir.'
      }
    ]
  }
];

