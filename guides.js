const guides = [
  /* Looksmaxing */
  {
    id: 'lm-core', cat: 'looksmaxing', title: 'Temel çerçeve: temiz, düzenli, sağlıklı',
    summary: 'Looksmaxing’in en güvenilir kısmı pahalı ürünler değil; düzenli bakım, yeterli uyku ve temiz bir görünüm. Bu temel oturmadan ileri adımlar kalıcı olmuyor.',
    why: 'Cilt tonu, göz altı gölgesi, saçın canlılığı ve genel enerji çoğu zaman birbirine bağlıdır. Uyku, su ve temizlik gibi temel alışkanlıklar düzene girdiğinde cilt kendini daha iyi onarır, yorgunluk izleri azalır ve bakımlı görünüm ilk bakışta fark edilir. Bu yüzden en pahalı üründen önce bu beş maddeyi oturtmak gerekir.',
    chips: ['Günlük', 'Temel'],
    steps: [
      'Her gün duş almak ter ve yağı cilt yüzeyinden uzaklaştırır; saç derisi ve vücut temiz kaldığında bakımlı görünüm ilk bakışta fark edilir. Spor sonrası ve sıcak havalarda bu adımı atlamamak daha da önemlidir.',
      'Dişleri günde iki kez fırçalamak ve dil temizliğini ihmal etmemek nefes ve gülüşü doğrudan etkiler. Bu, fark edilmesi en kolay bakım detaylarından biridir ve günlük yalnızca birkaç dakikayla sürdürülebilir.',
      'Tırnakları düzenli kesmek ve ellerin temizliğine dikkat etmek küçük bir detay gibi görünse de karşındakine verdiğin ilk mesajlardan biridir. Bakımlı eller genel olarak daha düzenli ve güvenli bir izlenim bırakır.',
      'Kıyafetlerin ter, leke ve kırışık barındırmaması üzerindeki her parçanın daha kaliteli görünmesini sağlar. Temiz ve ütülü bir tişört bile bakımsız bir gömlekten daha iyi durur; bu yüzden kıyafet seçiminden çok bakımı öne almak gerekir.',
      '7–9 saat uyku, gün boyu su içmek ve dengeli öğünler cildin onarımı, göz altı görünümü ve enerji seviyesi için en sağlam temeldir. Uyku düzeni oturmadan cilde yapılan yatırımlar çoğu zaman beklendiği gibi sonuç vermez.'
    ],
    tip: 'Büyük bir rutine başlamadan önce bir hafta boyunca yalnızca bu beş maddeyi takip et. Farkı görmek için yeni bir ürüne ya da karmaşık bir programa gerek yok.'
  },
  {
    id: 'lm-skin', cat: 'looksmaxing', title: 'Cilt: en güçlü looksmaxing adımı',
    summary: 'Parlak ve düzenli bir cilt yüzünü herkesten önce öne çıkarır. Bunun için yenilikçi ürünler değil, sade ve düzenli bir rutin yeterli.',
    why: 'Cilt, yüzünün en büyük yüzeyi olduğu için ton eşitsizliği, kuruluk veya parlama diğer yüz hatlarının önüne geçebilir. Nem dengesi ve güneş koruması düzene girdiğinde cilt daha pürüzsüz ve dinlenmiş görünür; bu da saç ve giyimden bağımsız olarak güçlü bir izlenim yaratır.',
    chips: ['Her gün'],
    steps: [
      'Sabah ve akşam nazik bir temizleyici kullanmak cildin üzerindeki kir ve yağı cildi germeden uzaklaştırır. Sert ovmak ve sık sık sabunla yıkamak ise cilt bariyerini zayıflatıp kuruluğa yol açabilir.',
      'Nemlendiriciyi cildinin tolere ettiği kadar ince bir katman hâlinde sürmek cildin nem dengesini korumasına yardımcı olur. Cildin çok yağlıysa hafif bir losyon, kuruysa daha zengin bir krem tercih edebilirsin.',
      'Sabah rutininin son adımı olan SPF 30+ güneş koruyucu leke ve yaşlanma belirtilerini önleme bakımından en etkili üründür. Bulutlu havada ve kış aylarında da kullanmak gerekir; UV ışınları her mevsim cilde ulaşır.',
      'Aktif içerikleri (asit, retinol vb.) tek tek ve 2–4 hafta arayla eklemek cildin her yeni ürüne nasıl tepki verdiğini anlamayı sağlar. Aynı anda birkaç aktif kullanmak tahrişi artırır ve hangi ürünün işe yaradığını takip etmeyi zorlaştırır.',
      'Yastık kılıfını sık sık yıkamak ve telefon ekranını düzenli silmek yüzüne tekrar tekrar temas eden yağ ve bakteriyi azaltır. Bu detaylar rutinin parçası olmadığında ciltte sık tekrarlayan küçük sivilceler oluşabilir.'
    ],
    tip: 'Yeni bir rutine başlarken kullandığın ürünleri bir yere yaz ve cildinin tepkisini 2–4 haftada bir değerlendir. Böylece neyin işe yarayıp neyin yaramadığını daha net görürsün.',
    caution: 'Şiddetli sivilce, hızla yayılan kızarıklık, enfeksiyon veya geçmeyen tahriş varsa dermatoloğa danış. Ciltte ani ödem veya nefes darlığı gibi belirtiler eşlik ediyorsa doktora başvur.'
  },
  {
    id: 'lm-jaw', cat: 'looksmaxing', title: 'Çene hattı: duruş ve alışkanlıklar',
    summary: 'Keskin bir çene çizgisi çoğunlukla genetikle birlikte duruş, uyku ve sağlıklı vücut kompozisyonuyla daha görünür hâle gelir. Yüz şeklini egzersizle değiştirmek ise sanıldığı kadar kolay değil.',
    why: 'Baş öne doğru geldiğinde çene hattı silikleşir, boyun kısalır ve yüz daha yorgun görünür. Duruş düzeldiğinde boyun ve çene çevresindeki kaslar daha rahat çalışır; dolayısıyla mevcut yapın daha net bir çizgi olarak algılanır. Bu yüzden çene hattı için önce duruşu ve günlük alışkanlıkları düzeltmek gerekir.',
    chips: ['Günlük', '5 dk'],
    steps: [
      'Telefonu ve ekranı göz hizasına kaldırmak başın sürekli öne eğilmesini azaltır. Baş öne gittiğinde çene hattı boyun derisine yaklaşır ve çene olduğundan daha az belirgin görünür.',
      'Dudakları rahatça kapatıp dili damağın üstüne yakın tutmak çene çevresindeki kasların daha dengeli bir pozisyonda kalmasına yardımcı olur. Dişleri sıkmadan aralamak ise çene eklemine binen yükü azaltır.',
      'Chin tuck hareketi çeneyi hafifçe geri alıp 5 saniye tutmayı ve bırakmayı içerir; günde 2 set × 10 tekrar yapılabilir. Bu hareket boynun ön tarafındaki derin kasları güçlendirirken duruşu da destekler.',
      'Boyun yanlarını yumuşakça esnetmek ve omuzları kulaklardan uzaklaştırmak boyun çevresindeki gerginliği azaltır. Gerginlik azaldığında başını daha rahat dik tutabilir ve çene hattını daha doğal kullanabilirsin.',
      'Yan profilden ayda bir fotoğraf çekmek duruş ve alışkanlıklardaki değişimi abartmadan takip etmeyi sağlar. Aynı ışık, aynı açı ve aynı mesafeyle çekilen fotoğraflar gerçek değişimi daha iyi gösterir.'
    ],
    tip: 'Bu alışkanlıkları sert bir egzersiz programına çevirmek gerekmiyor; gün içinde telefonu kaldırmak ve kısa duruş molaları vermek bile zamanla fark edilir hâle gelir.',
    caution: 'Kemik yapısını egzersizle değiştirdiğini iddia eden yöntemler kesin kanıtlanmış değil. Çene ekleminde ağrı, klik sesi veya baş ağrısı varsa (TMJ) hareketleri zorlamadan bir diş hekimine ya da doktora danış.'
  },
  {
    id: 'lm-hair', cat: 'looksmaxing', title: 'Saçın yüzüne yakışması',
    summary: 'Doğru kesim ve bukle şekli yüz oranlarını olduğundan daha dengeli gösterir; yanlış kesim ise en güzel özellikleri bile gölgede bırakabilir.',
    why: 'Saç, yüzün çerçevesidir: üstteki hacim yüzün uzunluğunu, yanlardaki geçiş ise genişliğini etkiler. Yüz şekline uygun bir kesim ve buklelerin doğal dokusunu koruyan bir bakım, yüzünün genel dengesini daha iyi ortaya çıkarır. Bu yüzden saç bakımı yalnızca şekillendirme değil, yüzünü tanımayla başlar.',
    chips: ['Kuaför', '4–6 hafta'],
    steps: [
      'Oval ve hafif uzun yüzlerde üstteki hacmi aşırı yükseltmek yüzü daha da uzun gösterebilir. Bu yüzden üstü orta hacimde tutup yanlarda temiz bir geçiş istemek daha dengeli bir çerçeve oluşturur.',
      'Low veya mid taper gibi yumuşak geçişli kesimler yanları temiz tutarken üstteki bukle hacmini korur. Çok yüksek kesimlerden kaçınmak yüzün doğal oranlarını daha rahat taşımasına yardımcı olur.',
      'Bukleleri nemliyken şekillendirmek kıvrımların doğal modelini ortaya çıkarır. Az miktarda leave-in veya curl cream bukleleri ağırlaştırmadan nemlendirir; hafif bir jel ise gün boyu şekli daha düzenli tutar.',
      'Kuru saçı taramak bukleleri dağıtıp hacmi kabartabilir; bunun yerine parmaklarınla veya geniş dişli tarakla şekillendirmek daha iyi sonuç verir. Difüzörü düşük ısıda kullanmak da buklelere zarar vermeden kurutmayı sağlar.',
      'Kesimin 4–6 haftada bir tazelenmesi hem şeklin hem de saçın doğal dokusunun korunmasına yardımcı olur. Uzayan yanlar ve ağırlaşan üst kısım ilk kesimin sağladığı dengeyi zamanla azaltabilir.'
    ],
    tip: 'Kuaföre giderken yüz şeklini, saçının doğal bukle yapısını ve günlük şekillendirmeye ne kadar zaman ayırabildiğini anlatmak beklediğin sonuca ulaşmayı kolaylaştırır.'
  },
  {
    id: 'lm-sleep', cat: 'looksmaxing', title: 'Göz altı ve sabah şişliği',
    summary: 'Sabah uyandığında göz altındaki şişlik ve gölge çoğunlukla uyku düzeni, tuz alımı ve sıvı dengesiyle ilgilidir. Bu etkenler düzeldiğinde yüzün çok daha dinlenmiş görünür.',
    why: 'Göz altı bölgesindeki cilt çok ince olduğu için sıvı birikmesi ve yorgunluk burada daha belirgin görünür. Uyku süresini düzenlemek, akşam tuzu ve alkolü azaltmak, başı hafif yüksekte tutmak vücuttaki sıvı dengesini kolayca etkileyebilir. Bu değişiklikler kalıcı olmasa da sabah görünümünde fark yaratabilir.',
    chips: ['Her gün'],
    steps: [
      'Uyku ve uyanma saatlerini olabildiğince düzenli tutmak vücudun uyku-uyanıklık düzenini korur. Her gün farklı saatlerde uyumak sabah şişliğinin ve yorgunluk hissinin artmasına neden olabilir.',
      'Akşam geç saatte çok tuzlu yemekten ve aşırı alkolden kaçınmak sabaha kalan sıvı birikimini azaltır. Tuz ve alkol gece boyunca göz kapakları çevresinde ödem oluşturabilir.',
      'Yastığı 5–10 cm yükseltmek ve yüz üstü yatmamaya çalışmak baş ve boyun bölgesindeki sıvı akışını destekler. Yüz üstü uyumak ise sabah göz kapaklarında daha fazla şişlik yapabilir.',
      'Sabah 1–2 dakika soğuk kaşık veya soğuk su kompresi uygulamak göz çevresindeki damarları hafifçe büzerek geçici bir sakinleştirme sağlar. Aşırı soğukla uzun süre temas ise cildi tahriş edebilir.',
      'Göz altı için nemlendirici kullanmak ve gündüz güneş gözlüğü takmak ince cildi korumaya yardımcı olur. Bu bölge güneşten en çabuk etkilenen yerlerden biri olduğu için koruma alışkanlığı uzun vadede önemlidir.'
    ],
    tip: 'Bu öneriler genel günlük bakım içindir; göz altı gölgenin nedeni genetik, alerji veya başka bir sağlık durumu olabilir. Kalıcı bir çözüm arıyorsan bir uzmana danışmak daha doğru olur.',
    caution: 'Tek taraflı, ağrılı, nefes darlığıyla gelen veya kalıcı şişlik varsa doktora başvur. Bu tür belirtiler basit bir sabah şişliğinden farklı olabilir.'
  },
  {
    id: 'lm-details', cat: 'looksmaxing', title: 'Detaylar: kaş, dudak, sakal, diş',
    summary: 'Büyük değişimlerden çok bakımlı detaylar güçlü bir izlenim bırakır. Kaş, dudak, sakal ve diş bakımı doğru yapıldığında yüzün daha derli toplu görünür.',
    why: 'Karşındaki biri konuşurken önce gözüne, gülüşüne ve yüzündeki küçük ayrıntılara bakar. Bu detayların temiz ve düzenli olması genel bakım algısını hızla yükseltir; abartılı müdahalelerden kaçınmak ise doğallığı korur.',
    chips: ['Günlük'],
    steps: [
      'Kaşta yalnızca dağınık kılları almak doğal hattı korur; kaşın şeklini tamamen değiştirmeye çalışmak yüz ifadesini etkileyebilir. İnce bir cımbızla ve iyi ışıkta çalışmak daha temiz bir sonuç verir.',
      'Dudakları kurutmayan bir balm ile nemli tutmak ve bol su içmek çatlama ve pullanmayı azaltır. Dudakları sürekli yalamak ise nem dengesini bozup daha çabuk kurutabilir.',
      'Sakalı boyun çizgisinden düzeltmek ve kısa, düzenli tutmak yüzün daha temiz görünmesini sağlar. Düzensiz uzayan boyun bölgesi bakımlı bir sakalda bile dağınık bir izlenim bırakabilir.',
      'Dişleri düzenli fırçalamak ve beyazlatmayı abartmamak doğal bir gülüş sağlar. Aşırı beyazlatma diş etlerini hassaslaştırabilir; dişlerin doğal rengine yakın bir ton genellikle daha iyi durur.',
      'Gülümsemeyi aynada doğal bir şekilde pratik etmek ve gülüşü gözlerle birlikte kullanmak ilk izlenimi güçlendirir. Sadece ağızla gülen, gözleri katılmayan bir ifade zorlama gibi algılanabilir.'
    ],
    tip: 'Bu detaylarda amaç kusursuzluk değil, bakımlı ve doğal görünmek. Her gün birkaç dakika ayırmak ara sıra yapılan yoğun bakımdan daha sürdürülebilir.',
    caution: 'Kaşlarını tamamen alıp yeniden çizmek zorunda değilsin; doğal şekil genelde daha iyi durur. Kaş dökülmesi, kalıcı kızarıklık veya ağrı varsa bir uzmana danış.'
  },
  {
    id: 'lm-scent', cat: 'looksmaxing', title: 'Koku ve ter',
    summary: 'Temizlik kokunun temelidir; parfüm bunun üzerine eklenen son dokunuştur. Ter kokusunu bastırmaya çalışmak yerine önce tertemiz olmak gerekir.',
    why: 'Ter kokusu ciltteki bakterilerin teri parçalamasıyla oluşur; yani koku yalnızca terin değil, temiz olmayan yüzeyin sonucudur. Duş, kuru kıyafet ve doğru kumaş seçimi kokuyla mücadele etmenin en etkili yoludur; parfüm ise ancak temiz bir zemin üzerinde iyi durur.',
    chips: ['Her gün'],
    steps: [
      'Duş aldıktan sonra iyice kurulanmak ve antiperspirant ya da deodorant uygulamak terlemeyi ve koku oluşumunu azaltır. Islak cilde uygulanan ürünler daha az etkili olabilir; bu yüzden uygulamadan önce cilt tamamen kuru olmalı.',
      'Kıyafetleri kullanımdan sonra havalandırmak ve her gün aynı tişörte dönmemek kumaşta biriken kokuyu engeller. Terli kıyafetleri hemen çantaya koymak da kokunun kalıcı hâle gelmesine neden olabilir.',
      'Pamuklu kumaşlar teri daha iyi havalandırırken sentetik kumaşlar kokuyu daha uzun süre tutabilir. Özellikle sıcak havada ve spor sırasında nefes alan kumaşları tercih etmek daha konforlu olur.',
      'Parfümü bilek, boyun gibi nabız noktalarına 2–3 fıs sıkmak yeterlidir; ovuşturmak üst notaları bozabilir. Gün içinde tazelenmek istersen yanına küçük bir seyahat boyu almak yeterli.',
      'Koku duyun alıştığı için kendi kokunu fark etmeyebilirsin; bu yüzden yakınlarınla ara sıra kontrol etmek faydalı olur. Aşırı parfüm ise karşındakini rahatsız edebilir; hafif ve taze bir koku her zaman daha iyi karşılanır.'
    ],
    tip: 'Kokusuzluk en hafif kokudan daha önemlidir. Birkaç temel alışkanlık oturduğunda parfümü çok daha az kullanman yeterli olur.'
  },

  /* Egzersiz */
  {
    id: 'ex-posture', cat: 'exercise', title: 'Duruş sıfırlama (5 dk)',
    summary: 'Baş, boyun ve omuz dizilimini düzeltmek kalabalıkta ilk fark edilen şeylerden biridir. Günde yalnızca 5 dakika ayırmak bile duruşu rahatlatıp daha dik görünmeni sağlar.',
    why: 'Uzun süre ekrana bakmak boynun öne kaymasına, omuzların içe kapanmasına ve göğüs kafesinin daralmasına yol açar. Bu da hem daha yorgun hem daha küçülmüş bir görünüm oluşturur. Kısa ve düzenli açma-germe hareketleri bu gerginliği azaltır ve başın doğal hizasına dönmesini destekler.',
    chips: ['5 dk', 'Her gün'],
    steps: [
      'Chin tuck hareketi çeneyi geri alıp birkaç saniye tuttuktan sonra bırakmayı içerir ve günde 2 set × 10 tekrar yapılabilir. Bu hareket boynun önündeki derin kasları çalıştırarak başın öne kaymasını azaltır.',
      'Kapı eşiğinde kolları açıp göğsü 30 saniye germek masa başında kısalan göğüs kaslarını rahatlatır. Göğüs açıldığında omuzlar kendiliğinden daha geride durur ve duruş daha geniş görünür.',
      'Duvara sırtını verip baş ve omuzlar duvarda 30 saniye durmak doğru dizilimi bedenin hatırlamasına yardımcı olur. Bu kısa duraklama gün içinde nasıl bir duruş hedeflemen gerektiğine dair bir referans oluşturur.',
      'Omuzları kulaklardan uzaklaştırıp 5 derin nefes almak boyun ve üst sırt çevresindeki gerginliği azaltır. Nefes verirken omuzların kendiliğinden aşağıya inmesi hareketi doğru yaptığını gösterir.',
      'Gün içinde telefonu göz hizasına kaldırmayı hatırlamak aynı hatayı tekrarlamayı azaltır. Ekranı daha yükseğe koymak veya dizüstü bilgisayarı yükseltmek de boynun sürekli öne eğilmesini engeller.'
    ],
    tip: 'Bu hareketleri sabah kalktıktan sonra veya akşam ekranı bıraktıktan sonra yapmak daha kolay hatırlanır. Düzenli yapıldığında birkaç hafta içinde duruşunun daha dik olduğunu fark edebilirsin.',
    caution: 'Ağrı, uyuşma, karıncalanma veya omuz sorunu varsa hareketleri zorlamadan yap ya da bir uzmana sor. Bu hareketler mevcut bir sağlık sorununun tedavisi değildir.'
  },
  {
    id: 'ex-strength', cat: 'exercise', title: 'Haftalık kuvvet temeli',
    summary: 'Kas ve duruş için haftada 2–3 kısa seans saatlerce spordan daha sürdürülebilir. Amaç vücut geliştirmek değil, günlük hayatta daha güçlü ve dik durmak.',
    why: 'Kuvvet çalışmaları kasları ve bağ dokusunu destekleyerek duruşu iyileştirir, metabolizmayı canlı tutar ve vücut kompozisyonunu olumlu etkiler. Haftada birkaç kısa seans bile kasları uyaran yeterli bir sinyal oluşturur; önemli olan ağırlık değil düzenliliktir.',
    chips: ['2–3 gün', '20–30 dk'],
    steps: [
      'Haftada 2–3 gün 20–30 dakika ayırmak uzun ve yorucu seanslara gerek kalmadan düzenli bir alışkanlık kurmayı sağlar. Takvime yazmak ve aynı günlerde yapmak devamlılığı kolaylaştırır.',
      'Squat, kalça köprüsü, şınav (dizde olabilir) ve kürek ya da direnç bandı çekişi gibi temel hareketler vücudun büyük kas gruplarını birlikte çalıştırır. Ekipman gerektirmeyen bu hareketlerle evde başlamak mümkündür.',
      'Her hareketi 2 set × 8–12 tekrar yapmak kasları aşırı yormadan doğru formda çalışmayı öğrenmeyi sağlar. Son tekrarlarda zorlanmak normaldir; hareketin formu bozulmaya başladıysa seti bitirmek gerekir.',
      'Her hafta biraz daha fazla tekrar veya ağırlık eklemek vücudun yeni yüke uyum sağlamasını destekler. Artışları küçük tutmak sakatlanma riskini azaltır ve ilerlemeyi sürdürülebilir kılar.',
      'Günler arasında en az bir dinlenme günü bırakmak kasların onarılması için gerekli zamanı sağlar. Dinlenme günlerinde hafif bir yürüyüş yapmak iyileşmeyi destekler.'
    ],
    tip: 'Ağırlık kullanmak şart değil; kendi vücut ağırlığınla düzenli çalışmak başlangıç için yeterlidir. Birkaç hafta sonra daha zor varyasyonlara geçebilirsin.',
    caution: 'Sağlık sorunu, kalp rahatsızlığı veya eklem ağrısı varsa başlamadan önce bir uzmana danış. Hareket sırasında keskin bir ağrı olursa durmak gerekir.'
  },
  {
    id: 'ex-walk', cat: 'exercise', title: 'Yürüyüş ve adım alışkanlığı',
    summary: 'Günlük yürüyüş hem vücut kompozisyonuna hem cilt görünümüne en kolay katkıyı sağlar. Zorlu antrenmanlara gerek kalmadan gün içindeki küçük hareketlerle başlayabilirsin.',
    why: 'Yürüyüş kalp dolaşımını hızlandırır, kan akışını artırır ve stresi azaltır. Daha iyi dolaşım cildin daha canlı görünmesine yardımcı olur; düzenli yürüyüş ise enerji seviyesini yükseltip uyku kalitesini destekler. Bu yüzden yürüyüş, birçok bakım hedefini aynı anda destekleyen en erişilebilir alışkanlıktır.',
    chips: ['20–30 dk', 'Günlük'],
    steps: [
      'Günde 20–30 dakika tempolu yürüyüş yapmak nefesin hafifçe hızlanacağı ama konuşmaya devam edebileceğin bir tempo yakalamayı içerir. Her gün aynı saatte yapmak alışkanlığı daha kolay oturtur.',
      'Asansör yerine merdiven kullanmak ve yakın duraklardan bir durak önce inmek gün içindeki hareketsizliği küçük ama sürekli adımlarla azaltır. Bu tür küçük değişiklikler zamanla ciddi bir adım farkı yaratır.',
      'Öğle arasında 10 dakikalık bir yürüyüş eklemek günün toplam hareketini artırır ve zihinsel olarak da bir mola sağlar. Açık havada yürümek mümkünse bu molayı daha da keyifli hâle getirir.',
      'Haftada bir daha uzun bir yürüyüş planlamak hem dayanıklılığı artırır hem de rotayı sevdiğin bir yerden seçtiğinde motivasyonu yükseltir. Uzun yürüyüşleri hafta sonuna denk getirmek daha kolay olabilir.',
      'Hava kötüyse evde 10–15 dakika adımlama veya merdiven çıkma yapmak rutini aksatmadan devam etmeyi sağlar. Ara vermemek birkaç günlük molanın alışkanlığı bozmasını engeller.'
    ],
    tip: 'Adım sayısını takip etmek bazen motivasyonu artırır ama takıntıya dönüşmemesi gerekir. Amaç sayıyı tutturmak değil düzenli hareket etmek.'
  },
  {
    id: 'ex-face', cat: 'exercise', title: 'Yüz ve boyun hareketleri',
    summary: 'Yüz kaslarını çalıştırmak abartılı sonuçlar vermez; ama hafif ve sakin bir rutin gerginliği azaltabilir ve yüzünü daha dinlenmiş gösterebilir. Bu hareketleri kısa tutmak ve zorlamamak önemlidir.',
    why: 'Yüz ve boyun bölgesindeki kaslar da gün içinde gerginlik biriktirir; özellikle ekran başında çalışırken bu gerginlik fark edilir. Hafif hareketler ve esnetmeler bu gerginliği azaltmaya yardımcı olabilir; ancak yüz yağını veya kemik yapısını değiştirdiği iddiası abartılıdır.',
    chips: ['2 dk', 'Her gün'],
    steps: [
      'Ağzını yavaşça açıp kapatmak çene çevresindeki kasları nazikçe çalıştırır; günde 1–2 kez 10 tekrar yapmak yeterlidir. Hareketi sertleştirmemek ve ağzı sonuna kadar germemek gerekir.',
      'Dilini damağa doğru yukarı uzatıp 5 saniye tutmak boyun ve çene altındaki kasları hafifçe çalıştırır. Bu hareketi aynada yapmak yüzünde istenmeyen bir gerginlik oluşmadığını görmeni sağlar.',
      'Boynunu yana eğip 20 saniye beklemek boyun yanlarındaki gerginliği azaltır; her iki tarafa eşit süre ayırmak önemlidir. Hareketi ani ve zorlayıcı şekilde değil nefes vererek yapmak gerekir.',
      'Hareketleri aynada mimiklerini aşırı germeden yapmak yüzünde yeni çizgiler oluşturmadan çalışmayı sağlar. Alın, göz çevresi ve ağız çevresindeki kasları bilinçli olarak gevşek bırakmak gerekir.',
      'Göz çevresini kasmaktan kaçınmak ve ciltte kızarıklık oluştuğunda ara vermek cildin tahriş olmasını önler. Bu hareketler düzenli yapıldığında bile etkileri yavaş ve sınırlıdır; sabırlı olmak gerekir.'
    ],
    tip: 'Yüz egzersizlerini bir mucize değil rahatlama ve farkındalık rutini olarak düşünmek daha gerçekçi olur. Sonuçları abartılı bulan reklam vaatlerine temkinli yaklaşmak gerekir.',
    caution: 'Yüz egzersizlerinin yağ kaybı veya yüz hattı değişimi üzerindeki etkisi sınırlı kanıtlanmıştır. Ciltte tahriş, ağrı veya yeni bir kızarıklık oluşursa bırakmak gerekir.'
  },
  {
    id: 'ex-mobility', cat: 'exercise', title: 'Esneklik ve mobilite',
    summary: 'Gün içinde birkaç dakika esneme gerginliği azaltır ve duruşu rahatlatır. Uzun ve yoğun seanslara gerek yok; düzenli ve kontrollü hareketler yeterlidir.',
    why: 'Uzun süre oturmak kalça, omuz ve boyun çevresindeki eklemleri sınırlar; kaslar kısaldıkça duruş da bozulur. Kısa esneme ve mobilite hareketleri eklem açıklığını korur, gerginliği azaltır ve günlük hareketleri daha rahat yapmayı sağlar.',
    chips: ['5–10 dk', 'Günlük'],
    steps: [
      'Günde 5–10 dakika ayırmak uzun ve yorucu seanslara gerek kalmadan eklemlerin hareket açıklığını korumayı sağlar. Bu süreyi sabah veya akşam rutinine eklemek devamlılığı kolaylaştırır.',
      'Boyun, omuz, göğüs ve kalça için birer esneme seçmek tüm büyük bölgeleri dengeli şekilde ele almayı sağlar. Sadece bir bölgeye odaklanmak diğer bölgelerdeki gerginliği sürdürebilir.',
      'Her esnemeyi 20–30 saniye nefes vererek tutmak kasların güvenli şekilde gevşemesine yardımcı olur. Sert ve zorlayıcı esnetmek yerine hafif gerginlikte durmak daha güvenlidir.',
      'Zıplamadan ve sıçramadan yavaşça girip çıkmak kas ve bağ dokusunu korur. Esneme sırasında sarsıntılı hareketler yerine kontrollü ve yumuşak geçişler yapmak gerekir.',
      'Ağrı değil hafif gerginlik hissetmeyi hedeflemek hareketin güvenli sınırlarında kalmayı sağlar. Keskin bir ağrı hissedilirse hareketi yavaşlatmak veya bırakmak gerekir.'
    ],
    tip: 'Esnemeyi kanıtlanmış bir tedavi gibi değil günlük rahatlama alışkanlığı gibi düşünmek daha doğru olur. Düzenli yapıldığında oturuşunun ve duruşunun daha rahat olduğunu fark edebilirsin.'
  },

  /* Lenf drenajı & masaj */
  {
    id: 'dr-face', cat: 'drainage', title: 'Sabah yüz masajı (2 dk)',
    summary: 'Ellerle hafif akış sabah şişliğini azaltmaya yardımcı olabilir ve yüzünü daha dinlenmiş gösterebilir. Bu bir tıbbi tedavi değil, günlük bakımın rahatlatıcı bir parçasıdır.',
    why: 'Yüz ve boyun bölgesinde lenf damarları kulak önü, çene altı ve köprücük kemiği çevresinde yoğunlaşır. Çok hafif basınçla bu yönde yapılan hareketler sıvı dolaşımını destekleyebilir; sert çekiştirmek ise cildi tahriş edebilir. Bu yüzden masajda amaç baskı uygulamak değil nazik bir akış oluşturmaktır.',
    chips: ['2 dk', 'Sabah'],
    steps: [
      'Ellerini yıkamak ve cildine hafif bir nemlendirici sürmek masaj sırasında cildin çekilmesini önler. Kaygan bir yüzey parmakların cildi tahriş etmeden kaymasına yardımcı olur.',
      'Parmak uçlarıyla alından kulak önüne doğru hafifçe kaydırmak yüzün üst bölgesindeki sıvıyı kulak önündeki lenf düğümlerine yönlendirir. Hareketi bastırmadan ve kısa vuruşlarla yapmak gerekir.',
      'Kulak önünden çene kenarına, oradan köprücük kemiğine doğru inen hareketler yapmak yüzün orta bölgesindeki akışı destekler. Aynı yönde 3–4 kez geçmek yeterlidir; sürekli aynı yerde çalışmak cildi kızarıtabilir.',
      'Boynun yanlarından köprücük kemiğine doğru çok hafif basınç uygulamak yüzden gelen akışın devamını sağlar. Boyunda nefes borusu ve şah damarı üzerine sert baskı uygulamamak gerekir.',
      'Her bölgeyi 3–4 kez geçmek ve toplamda 2 dakikayı geçmemek masajı kısa ve rahatlatıcı bir rutin olarak tutmayı sağlar. Daha uzun ve sert yapmak her zaman daha iyi sonuç anlamına gelmez.'
    ],
    tip: 'Bu masajı sabah uyandıktan sonra veya duştan sonra yapmak daha rahat olabilir. Cildin çok hassassa basıncı azaltmak ve süreyi bir dakikaya indirmek gerekir.',
    caution: 'Masaj tıbbi tedavi değildir. Aktif sivilce, yara, enfeksiyon veya şiddetli tahriş üzerine uygulamaktan kaçınmak gerekir. Ani, tek taraflı veya ağrılı şişlik varsa doktora başvur.'
  },
  {
    id: 'dr-guasha', cat: 'drainage', title: 'Gua sha ile nazik akış',
    summary: 'Doğru basınçla kullanıldığında rahatlatıcıdır; sert uygulama morluk yapabilir. Amaç cildi zorlamak değil, nazik bir akış ve gevşeme sağlamaktır.',
    why: 'Gua sha yüzeydeki dokuyu hafifçe hareket ettirerek lenf akışını ve kan dolaşımını destekleyebilir. Ancak taşın cilde sert bastırılması kılcal damarları zorlayıp morarma ve tahrişe neden olabilir. Bu yüzden taşı kaygan bir yüzeyde ve düşük basınçla kullanmak temel kuraldır.',
    chips: ['3 dk', 'Haftada 2–3'],
    steps: [
      'Taşı temizlemek ve yüzüne kayganlaştırıcı (nemlendirici veya serum) sürmek taşın cildi çizmesini önler. Yağ veya serum bazlı bir ürün taşın cilt üzerinde rahatça kaymasına yardımcı olur.',
      'Taşı cilde 30 derece açıyla ve çok hafif basınçla tutmak dokuyu çekmeden ilerlemeyi sağlar. Dik açı ve sert basınç ise cildi gereksiz şekilde zorlar.',
      'Çene altından kulağa, yanaktan şakağa doğru yukarı hareketler yapmak yüzün orta ve alt bölgesindeki akışı destekler. Bu hareketleri birkaç kez tekrarlamak cildi kızarıtmadan çalışmayı sağlar.',
      'Boyunda yukarıdan aşağı doğru hafifçe ilerlemek yüzden gelen akışın boyun ve köprücük kemiği yönüne devam etmesine yardımcı olur. Boyun bölgesinde daha da az basınç uygulamak gerekir.',
      'Her bölgeyi 3–4 kez geçmek ve cilt kızarınca durmak aşırı uygulamayı önler. Ertesi gün morarma varsa birkaç gün ara vermek ve daha az basınçla devam etmek gerekir.'
    ],
    tip: 'Gua sha bir mucize değil rahatlama rutinidir. Amaç cildi şekillendirmek değil, gerginliği azaltıp bakım keyfini artırmaktır.',
    caution: 'Kırılgan cilt, aktif sivilce, rozase veya ince damarlar varsa basıncı azaltmak ya da bu bölgeleri atlamak gerekir. Morarma olursa birkaç gün ara ver.'
  },
  {
    id: 'dr-neck', cat: 'drainage', title: 'Boyun ve omuz gerginliği',
    summary: 'Masa başında geçen günlerde boyun ve omuz çevresini yumuşatmak rahatlatıcı olabilir. Kısa ve nazik bir masaj gerginliği azaltıp gün içinde daha rahat hareket etmeni sağlar.',
    why: 'Uzun süre aynı pozisyonda kalmak boyun ve omuz kaslarının sürekli gergin kalmasına neden olur. Sıcak duş sonrası yapılan hafif masaj ve esnetme kasların gevşemesine yardımcı olur; ancak boyun bölgesi hassas olduğu için sert uygulamalardan kaçınmak gerekir.',
    chips: ['3 dk', 'Gerginlikte'],
    steps: [
      'Sıcak duş sonrası başlamak kaslar gevşemişken dokunun daha rahat tepki vermesini sağlar. Soğuk ortamda ve kaslar gerginken yapılan masaj daha az rahatlatıcı olabilir.',
      'Başını hafifçe bir yana eğip elinle nazikçe desteklemek ve 20 saniye beklemek boyun yanlarındaki gerginliği azaltır. Hareketi zorlamadan yapmak ve her iki tarafa eşit süre ayırmak gerekir.',
      'Omuz üstüne parmak uçlarıyla küçük daireler çizmek gün içinde biriken gerginliği azaltmaya yardımcı olur. Basıncı hafif tutmak ve acı veren noktalardan kaçınmak gerekir.',
      'Köprücük kemiği üstündeki yumuşak dokuyu hafifçe ovmak boyun ve omuz arasındaki akışı rahatlatır. Kemik üzerine sert baskı uygulamamak gerekir.',
      'Her iki tarafa eşit zaman ayırmak ve masajı birkaç dakikayla sınırlamak bölgenin aşırı uyarılmasını önler. Gün içinde çok sık tekrarlamak yerine ihtiyaç olduğunda yapmak daha iyi sonuç verir.'
    ],
    tip: 'Masaj rahatlatıcıdır ama altta yatan bir sorunu çözmez. Gerginlik sürekli tekrarlıyorsa masa ve monitör yüksekliğini gözden geçirmek veya düzenli duruş molaları vermek gerekir.',
    caution: 'Boyun ağrısı, uyuşma, karıncalanma veya baş dönmesi varsa sert masajdan kaçınmak ve bir uzmana sormak gerekir.'
  },
  {
    id: 'dr-scalp', cat: 'drainage', title: 'Saç derisi masajı',
    summary: 'Kısa bir saç derisi masajı gerginliği azaltır ve bakım rutinine iyi eşlik eder. Ellerin nazik hareketleri saç derisini rahatlatırken saçın doğal dokusunu da korur.',
    why: 'Saç derisi de boyun ve omuz gibi gün içinde gerginlik biriktirebilir. Parmak uçlarıyla yapılan hafif dairesel hareketler kan dolaşımını canlandırabilir ve rahatlama hissini artırabilir; ancak tırnakla yapılan sert hareketler saç derisini tahriş edebilir.',
    chips: ['2–3 dk', 'İstediğinde'],
    steps: [
      'Parmak uçlarını saç derisine yerleştirmek ve tırnakları kullanmamak saç derisinde tahriş oluşturmadan rahatlama sağlar. Tarakla veya tırnakla yapılan sert hareketlerden kaçınmak gerekir.',
      'Küçük daireler çizerek 2–3 dakika gezdirirken basıncı hafif tutmak saç derisinin rahatlamasına yardımcı olur. Saç tellerini çekiştirmemek ve aynı noktada uzun süre kalmamak gerekir.',
      'Masajı şampuanlarken veya öncesinde yapmak rutinin bir parçası hâline gelmesini kolaylaştırır. Islak saçta hareket etmek daha kolay olduğu için bu zamanı seçmek pratik olur.',
      'Sonrasında saçını havluyla bastırarak kurulamak ve ovuşturmamak buklelerin dağılmasını engeller. Ilık bir havlu veya düşük ısı difüzör de saç derisini rahatlatabilir.',
      'Saç derisinde kızarıklık, kaşıntı veya hassasiyet oluşursa ara vermek tahrişi büyümeden fark etmeyi sağlar. Birkaç gün içinde geçmezse bir dermatoloğa veya doktora danışmak gerekir.'
    ],
    tip: 'Bu masajı yağ uygulamadan önce yapmak bakım ürünlerini saç derisine daha dengeli dağıtmana da yardımcı olabilir. Amaç gerginliği azaltmaktır; agresif bir saç derisi bakımına gerek yoktur.',
    caution: 'Saç derisinde yara, kepek, kaşıntı veya ağrı varsa tahriş etmeden bırakmak gerekir. Saç dökülmesi belirginleşiyorsa bir doktora danış.'
  },
  {
    id: 'dr-cold', cat: 'drainage', title: 'Soğuk kaşık & sabah şişliği',
    summary: 'Kısa soğuk kompres uykudan sonraki şişliği daha az hissettirebilir. Geçici bir rahatlama sağlar; kalıcı bir tedavi değildir.',
    why: 'Soğuk yüzeydeki damarları hafifçe büzerek geçici bir sakinleştirme sağlar ve sabah uyanınca hissedilen dolgunluğu azaltabilir. Ancak bu etki kısa sürelidir; şişliğin nedeni uyku, tuz dengesi veya başka bir etkense soğuk yalnızca görünümü geçici olarak rahatlatır.',
    chips: ['1 dk', 'Sabah'],
    steps: [
      'Temiz bir kaşığı 5 dakika buzdolabında bekletmek cilde doğrudan buz uygulamadan kontrollü bir soğukluk sağlar. Buzdolabında bekletilen kaşık dondurucudaki buzdan daha kolay kontrol edilir.',
      'Kaşığın arka yüzünü göz altına 30 saniye hafifçe tutmak bölgedeki geçici dolgunluğu azaltmaya yardımcı olabilir. Göz kapağına baskı uygulamamak ve kaşığı sürekli aynı noktada tutmamak gerekir.',
      'Aynı kaşıkla yanak ve çene çevresine kısa dokunuşlar yapmak yüzün tamamında geçici bir canlılık hissi sağlayabilir. Her bölgede 15–30 saniyeyi geçmemek gerekir.',
      'Buzu doğrudan cilde bastırmamak ve süreyi abartmamak soğuk tahrişini önler. Özellikle çok hassas ciltlerde soğuk kızarıklığa neden olabilir.',
      'Sonrasında nemlendirici sürmek soğuğun ardından cildin nem dengesini korumasına yardımcı olur. Ciltte karıncalanma hissedilirse işlemi kısa tutmak gerekir.'
    ],
    tip: 'Bu yöntemi sabah uyandıktan sonra birkaç dakika uygulamak yeterlidir; uzun süreli soğuk uygulaması beklenen faydayı artırmaz. Düzenli uyku ve su dengesi bu geçici önlemden daha önemlidir.',
    caution: 'Cildin çok hassas veya soğuğa duyarlıysa bu uygulamayı atlamak gerekir. Göz çevresine sert basınç uygulamamak ve tek taraflı, ağrılı veya kalıcı şişlik varsa doktora başvurmak gerekir.'
  },

  /* Appeal maxxing */
  {
    id: 'ap-confidence', cat: 'appeal', title: 'Özgüven bir duruşla başlar',
    summary: 'Kendine güvenen görünmek çoğunlukla nasıl durduğun ve hareket ettiğinle ilgilidir. Dış görünüşten önce duruş, bakış ve sakinlik güçlü bir izlenim bırakır.',
    why: 'Beynimiz beden dilini sürekli okur: kapanmış omuzlar ve küçülmüş duruş karşındakine çekingen bir sinyal verir. Açık ve dik bir duruş ise hem karşındakine hem kendine güven verir. Bu yüzden özgüvenli görünmek kendini kanıtlamaya çalışmaktan çok rahat bir duruşla ilgilidir.',
    chips: ['Her gün'],
    steps: [
      'Omuzları geriye ve aşağıya alıp göğsü açmak duruşu genişletir ve daha sakin bir izlenim bırakır. Başı dik tutmak da bakış hizasını karşındakiyle eşitleyerek daha güçlü görünmeni sağlar.',
      'Olduğundan biraz daha yavaş hareket etmek ve acele etmemek kontrolün sende olduğu hissini verir. Hızlı ve telaşlı hareketler ise gergin görünmene neden olabilir.',
      'Elleri saklamak yerine rahat bırakmak vücudun kapalı ve savunmacı görünmesini engeller. Elleri cepte tutmak ya da kolları kavuşturmak karşındakine mesafe sinyali verebilir.',
      'Birisiyle konuşurken kendi alanını doldurmak ve küçülmemek yer kaplamanın doğal ve rahat olduğunu gösterir. Sandalyede öne eğilmek veya köşeye sıkışmak özgüvensiz bir izlenim yaratabilir.',
      'Kendini kanıtlamaya değil rahat kalmaya odaklanmak sohbetin daha doğal ilerlemesini sağlar. Sürekli başarılarından bahsetmek veya onay aramak ters etki yapabilir.'
    ],
    tip: 'Bu duruşu evde aynanın karşısında birkaç dakika çalışmak bile gün içinde daha rahat taşımanı sağlayabilir. Amaç sert ve robotik durmak değil omuzlarını rahatça geride tutabilmektir.'
  },
  {
    id: 'ap-body', cat: 'appeal', title: 'Beden dili',
    summary: 'Doğru beden dili söylediğinden daha fazlasını anlatır. Açık duruş, rahat eller ve uygun göz teması güven verirken kapalı duruş mesafe koyar.',
    why: 'Karşındaki kişi sözlerini dinlerken aynı zamanda duruşunu, ellerini ve bakışlarını da okur. Açık ve rahat bir beden dili konuşmanın güvenli ve samimi ilerlediğini gösterir; kolları kavuşturmak veya telefona bakmak ise ilgisizlik algısı yaratabilir.',
    chips: ['Her gün'],
    steps: [
      'Konuşurken kişiye dönük durmak ve kolları kavuşturmamak açık ve ilgili bir izlenim bırakır. Bedeninle karşındakine dönmek onu dinlediğini göstermenin en basit yoludur.',
      'Göz teması kurmak ama bakışını sabit tutmamak doğal bir bağlantı sağlar. Rahatsız etmeyecek şekilde kısa aralıklarla bakışını başka yöne kaydırmak daha rahat hissettirir.',
      'Gülümsemeyi yüzünde tutmak ve aşırıya kaçmamak yaklaşılabilir bir izlenim yaratır. Sürekli gülmek zorunda değilsin; sadece rahat bir yüz ifadesi yeterlidir.',
      'Elleri açık tutmak ve telefonu cebe bırakmak karşındakine gerçekten orada olduğunu gösterir. Ellerle yüzünü kapatmak veya sürekli bir şeyle oynamak gergin görünmene neden olabilir.',
      'Karşındakinin beden diline dikkat etmek ve geri çekildiğini fark ettiğinde zorlamamak karşılıklılığı korur. Bu hem saygılı hem de kendinden emin görünmenin en net yollarından biridir.'
    ],
    tip: 'Beden dili bir performans değil rahatlık meselesidir. Kendini rahat hissettiğin bir duruş bulmak ezberlenmiş hareketlerden daha doğal durur.'
  },
  {
    id: 'ap-voice', cat: 'appeal', title: 'Ses, ton ve konuşma hızı',
    summary: 'Ses tonu ve konuşma hızı sözcükler kadar etkili bir izlenim bırakır. Yavaş, net ve sakin bir ses söylediklerinin daha güvenilir algılanmasını sağlar.',
    why: 'Hızlı ve alçak sesle konuşmak karşındakinin anlamasını zorlaştırdığı gibi gergin bir izlenim de yaratabilir. Yavaş ve net konuşmak ise kendine güvenen ve sakin bir duruş sergiler. Sesin tonu ve nefes kullanımı sözcüklerin ötesinde bir güven sinyali oluşturur.',
    chips: ['Her gün'],
    steps: [
      'Normalden biraz daha yavaş ve net konuşmak söylediklerinin anlaşılmasını kolaylaştırır. Aceleyle konuşmak karşındakine gergin olduğun izlenimini verebilir.',
      'Cümlelerin sonunu yutmamak ve sesi boğazdan değil göğüsten çıkarmak sesin daha dolgun ve güvenilir duyulmasını sağlar. Derin nefes alıp vererek konuşmak da sesin daha sakin çıkmasına yardımcı olur.',
      'Kısa cümleler kurmak ve “şey, hani, yani” gibi dolgu kelimeleri azaltmak konuşmanın daha net ve düşünceli duyulmasını sağlar. Dolgu kelimeler yerine kısa bir duraklama bırakmak daha güçlü bir etki yaratır.',
      'Gereksiz yere özür dilememek ve yalnızca gerekli olduğunda özür dilemek söylediklerinin arkasında durduğunu gösterir. Sürekli özür dilemek kendini küçük gösterebilir.',
      'Yüksek sesle kısa bir metin okuyup tonunu dinlemek kendi sesine alışmanı ve daha net konuşmanı sağlar. Bu pratiği kısa tutmak ve gerektiğinde birkaç kez tekrar etmek yeterlidir.'
    ],
    tip: 'Sesini değiştirmeye çalışmak yerine daha yavaş ve net konuşmaya odaklanmak yeterlidir. Zamanla tonun ve güvenin kendiliğinden oturur.'
  },
  {
    id: 'ap-groom', cat: 'appeal', title: 'Bakımlı ve temiz görünmek',
    summary: 'Bakım, appeal’ın en hızlı sonuç veren kısmıdır; pahalı olması gerekmez. Temiz, düzenli ve özenli görünmek ilk izlenimi doğrudan etkiler.',
    why: 'İlk izlenim karşındaki seninle konuşmadan önce oluşur: temiz kıyafet, bakımlı saç ve düzenli bir yüz bu izlenimi hızla olumlu hâle getirir. Pahalı ürünler veya markalar ikincil plandadır; çoğu zaman birkaç temel alışkanlık yeterlidir.',
    chips: ['Her gün'],
    steps: [
      'Her gün duş almak, temiz kıyafet giymek ve ayakkabılarını temiz tutmak bakımlı görünmenin temelini oluşturur. Bu üçlü kıyafetin fiyatından bağımsız olarak ilk izlenimi belirler.',
      'Tıraşını düzenli yapmak ve sakal kullanıyorsan çizgilerini toparlamak yüzünün daha temiz görünmesini sağlar. Düzensiz uzayan sakal çizgileri bakımlı bir yüzü bile dağınık gösterebilir.',
      'Dişleri fırçalamak, tırnakları kesmek ve ağız kokusuna dikkat etmek yakın mesafedeki iletişimi doğrudan etkiler. Bu detaylar konuşurken karşındakinin konforunu ve algısını belirler.',
      'Sabah 2 dakikalık bir ayna kontrolü yapmak saç, yüz ve kıyafetle ilgili gözden kaçan detayları düzeltmeyi sağlar. Bu kısa kontrol gün içinde kendini daha rahat hissetmene yardımcı olur.',
      'Hafif bir koku kullanmak ve ağır parfümden kaçınmak temizlik hissini tamamlar. Aşırı koku karşındakini rahatsız edebilir; hafif ve taze bir koku daha olumlu karşılanır.'
    ],
    tip: 'Bakımda amaç kusursuz görünmek değil kendine özen gösterdiğini hissettirmektir. Küçük ve düzenli alışkanlıklar ara sıra yapılan yoğun bakımdan daha etkilidir.'
  },
  {
    id: 'ap-style', cat: 'appeal', title: 'Giyimde appeal',
    summary: 'En etkili kıyafet bedene tam oturan ve temiz görünen kıyafettir. Trendler değil, uyum ve düzen ilk bakışta fark edilir.',
    why: 'Karşındaki biri kıyafetinin markasına değil genel uyumuna ve bakımına dikkat eder. Bedene uyan bir tişört ve temiz bir pantolon üzerine uymayan pahalı bir ceketten daha iyi görünebilir. Giyimde amaç dikkat çekmek değil düzenli ve kendine güvenen bir izlenim bırakmaktır.',
    chips: ['Stil', 'Her gün'],
    steps: [
      'Öncelikli olarak omuz ve kol boyunun doğru olması kıyafetin üzerinde doğal durmasını sağlar. Aşırı dar veya aşırı bol parçalar vücut oranlarını olduğundan farklı gösterebilir.',
      'Nötr temel renkleri (siyah, gri, lacivert, bej, beyaz) seçmek parçaların birbiriyle daha kolay uyum sağlamasını ve kombin yapmayı kolaylaştırır. Bu renkler her mevsim ve her ortamda güvenli bir temel oluşturur.',
      'Bir veya iki vurgu rengi kullanmak yeterlidir; tüm renkleri bir arada kullanmak görünümü dağınık hâle getirebilir. Vurgu rengini küçük bir parçada (tişört, çorap, aksesuar) kullanmak daha dengeli olur.',
      'Bol ve dar parçaları dengede kullanmak hem rahat hem de düzenli bir görünüm sağlar. Üst bolsa altın daha oturaklı, üst dar bir parçaysa altın daha rahat olması dengeyi korur.',
      'Kıyafetlerin leke, kırışık ve aşınmasına dikkat etmek en basit parçanın bile bakımlı görünmesini sağlar. Ütü veya buhar kullanmak kıyafetin üzerinde daha temiz bir izlenim bırakır.'
    ],
    tip: 'Az parçayla başlamak ve her parçanın bedenine uyduğundan emin olmak dolu bir dolaptan daha iyi sonuç verir. Trendlere değil kendi rahatına ve yaşamına uyan parçalara yönelmek gerekir.'
  },
  {
    id: 'ap-curious', cat: 'appeal', title: 'İlgi ve merak',
    summary: 'Karşındakine gerçekten merak göstermek en çekici sosyal özelliklerden biridir. Dinlemek ve detay sormak sohbetin karşılıklı ve samimi ilerlemesini sağlar.',
    why: 'İnsanlar kendilerini önemseyen ve gerçekten dinleyen birinin yanında rahat hisseder. Merak göstermek konuşmayı sorguya çevirmediğin sürece karşındakine değer verdiğini hissettirir ve senin hakkında da daha olumlu bir izlenim oluşturur.',
    chips: ['Sohbette'],
    steps: [
      'Karşındakinin son cümlesine dayalı bir devam sorusu sormak onu dinlediğini ve sohbete ilgi gösterdiğini kanıtlar. Konuyu hemen değiştirmek yerine aynı konu üzerinde biraz derinleşmek daha samimi bir etki bırakır.',
      'Detayları dinlemek ve sonra hatırlayıp söz etmek karşındakine gerçekten değer verdiğini gösterir. Örneğin daha önce bahsettiği bir planı sonra sormak güçlü bir bağlantı kurar.',
      'Sorguya çevirmemek ve her sorudan sonra kendi kısa cevabını da paylaşmak sohbetin karşılıklı ilerlemesini sağlar. Sadece soru sorup cevap vermemek karşındakine kendini sorgulanmış gibi hissettirebilir.',
      'Telefonu bırakmak ve karşındakine bakmak o an ona odaklandığını gösterir. Bölünmüş dikkat en ilginç sohbeti bile sıradan hâle getirebilir.',
      'Konuşmayı tek başına sürdürmek zorunda olmadığını hatırlamak üzerindeki baskıyı azaltır. Karşılıklılık zaten sağlıklı bir sohbetin göstergesidir; tek taraflı çaba uzun sürmez.'
    ],
    tip: 'Merak göstermek bir teknik değil gerçek bir ilgi meselesidir. Karşındakini gerçekten tanımaya çalışmak ezberlenmiş sorulardan daha doğal bir izlenim bırakır.'
  },
  {
    id: 'ap-humor', cat: 'appeal', title: 'Mizah ve hafiflik',
    summary: 'İyi bir mizah kendinle nazikçe dalga geçebilmekle başlar. Zorlama şakalar değil doğal ve hafif bir ifade karşındakini rahatlatır.',
    why: 'Mizah sohbetin gerginliğini azaltır ve insanların seninle rahat hissetmesini sağlar. Ancak bu sürekli espri yapmak veya performans göstermek değildir; kendi küçük hatalarına gülebilmek ve ortamı yumuşatabilmek yeterlidir.',
    chips: ['Sohbette'],
    steps: [
      'Kendi küçük hatalarına nazikçe gülebilmek karşındakine de rahat olabileceğini gösterir. Kendinle dalga geçmek başkalarını hedef almaktan daha güvenli ve samimi bir mizahtır.',
      'Gözlemden doğan espriler yapmak ezberlenmiş şakalardan daha doğal durur. Ortamda olan bir detaya dayalı küçük bir espri sohbeti canlandırır.',
      'Kimseyi hedef almayan ve kırıcı olmayan şakalar seçmek mizahın herkese iyi gelmesini sağlar. Görünüş, aidiyet veya hassas konular üzerinden şaka yapmaktan kaçınmak gerekir.',
      'Şaka tutmazsa uzatmamak ve gülümseyip devam etmek hem seni hem karşındakini rahatlatır. Açıklamaya çalışmak veya aynı şakayı tekrarlamak ortamı daha zor hâle getirebilir.',
      'Sürekli performans göstermeye çalışmamak ve ölçüyü kaçırmamak mizahın doğal kalmasını sağlar. Amaç karşındakini eğlendirmek değil birlikte rahat bir an paylaşmaktır.'
    ],
    tip: 'Mizah bir kişilik testi değil rahatlığın bir sonucudur. Kendini rahat hissettiğinde espriler zaten kendiliğinden gelir.'
  },

  /* Konuşma tüyoları */
  {
    id: 'tk-open', cat: 'talk', title: 'Sohbeti başlatmak',
    summary: 'Sohbet başlatmak için büyük bir plana gerek yok; doğal bir bağlam ve basit bir merhaba yeterli. Amaç karşındakini etkilemek değil sıcak ve kısa bir ilk temas kurmak.',
    why: 'İnsanlar çoğunlukla tanımadıkları biriyle konuşmaktan çekinir; bu yüzden ilk cümlenin mükemmel olması gerekmez. Ortamdaki ortak bir bağlamdan başlayan kısa bir selam karşındakinin de rahat cevap vermesini kolaylaştırır. Reddedilme ihtimali her zaman vardır; önemli olan nazik ve kısa kalabilmektir.',
    chips: ['Sohbette'],
    steps: [
      '“Merhaba, ben…” diyerek kısa ve basit başlamak karşındakine cevap vermek için kolay bir alan açar. Uzun bir giriş cümlesi kurmaya çalışmak gerginlik yaratabilir; kısa olmak daha doğaldır.',
      'Ortamdan bir bağlam yakalamak (sıra, müzik, etkinlik, mekân veya ortak bir detay) sohbetin neden başladığını doğal kılar. Hava durumu gibi genel konular yerine o anı paylaştığınız bir şeyden başlamak daha kolay devam ettirilir.',
      'Açık uçlu bir soru sormak (“Burayı ilk kez mi deniyorsun?” gibi) karşındakine tek kelimeyle değil anlatacak bir şeyle cevap verme imkânı verir. Kapalı sorular sohbeti kısa kesebilir.',
      'Kısa cevap gelirse detay sorusu eklemek sohbeti zorlamadan ilerletmenin en kolay yoludur. Karşındakinin verdiği cevabı dinleyip ona göre soru sormak doğal bir akış oluşturur.',
      'Karşı taraf uzak duruyorsa “Tanıştığımıza memnun oldum” deyip saygıyla bitirmek hem senin hem onun için en rahat sonuçtur. Israr etmemek bir sonraki karşılaşmayı da kolaylaştırır.'
    ],
    tip: 'İlk cümlede mükemmeli aramak yerine sıcak ve kısa olmaya odaklan. Birkaç deneme sonrası hangi açılışın sana daha doğal geldiğini kendiliğinden fark edeceksin.'
  },
  {
    id: 'tk-listen', cat: 'talk', title: 'Aktif dinleme',
    summary: 'Dinlemek nasıl konuştuğundan daha çekicidir. Karşındakini gerçekten dinlediğini göstermek sohbetin en güçlü bağını kurar.',
    why: 'Çoğu insan yeterince dinlenmediği için kendini yalnız hisseder. Aktif dinleme karşındakine anlaşıldığını hissettirir ve senin hakkında da güvenilir, olgun bir izlenim bırakır. Bu, konuşma becerisinden bağımsız olarak öğrenilebilen bir alışkanlıktır.',
    chips: ['Sohbette'],
    steps: [
      'Karşındakinin söylediği bir kelimeyi doğal biçimde tekrar etmek onu doğru anladığını gösterir. Bu tekrar konuşmayı bölmeden “evet, anlıyorum” demenin etkili bir yoludur.',
      'Anlattığı şeye göre soru sormak ve konuyu hemen değiştirmemek karşındakinin anlatmaya devam etmesini kolaylaştırır. Konu değişikliği “başka bir şeye geçelim” sinyali verebilir.',
      'Telefona bakmamak ve göz temasını ara vermeden korumak gerçekten orada olduğunu gösterir. Küçük bir dikkat dağılması bile karşındakine “şu an beni dinlemiyor” hissini verebilir.',
      'Yargılamadan dinlemek ve akıl vermeden önce anladığını göstermek karşındakinin savunmaya geçmesini engeller. “Ben olsam şöyle yapardım” demek için acele etmemek gerekir.',
      'Sonra hatırladığın bir detayı tekrar sormak ilgi gösterdiğini ve onu önemsediğini anlatır. Bu uzun bir sohbetin ardından bile güçlü bir bağ kurmayı sağlar.'
    ],
    tip: 'Aktif dinleme sessiz kalmak değildir; kısa onaylar, sorular ve beden diliyle karşındakine eşlik etmektir. Zamanla bu alışkanlık daha doğal hâle gelir.'
  },
  {
    id: 'tk-compliment', cat: 'talk', title: 'Samimi iltifat',
    summary: 'İltifat dış görünüşten çok seçime ve çabaya yönelik olduğunda daha samimi durur. Abartısız ve tek bir şeye odaklanan iltifat karşındakine gerçekten değer verdiğini gösterir.',
    why: 'Sadece dış görünüşe yapılan iltifatlar bazen yüzeysel algılanabilir. Karşındakinin seçimleri (saç şekli, kıyafet uyumu, müzik zevki) veya çabası (bir proje, bir hazırlık) üzerinden yapılan iltifat ise ilgiyi ve dikkati gösterir. Kısa ve doğrudan söylenmesi iltifatın en etkili hâlidir.',
    chips: ['Sohbette'],
    steps: [
      'Tek bir şey seçmek (saç şekli, kıyafet uyumu, gülüş veya seçtiği müzik) iltifatı daha odaklı ve inandırıcı kılar. Birçok şeyi arka arkaya söylemek iltifatın etkisini azaltabilir.',
      '“Saçının bu hali sana çok yakışmış” gibi doğrudan ve sade bir cümle kurmak iltifatın samimi algılanmasını sağlar. Karmaşık ve şiirsel cümleler bazen zorlama durur.',
      'Abartmamak ve sıralama yapmamak iltifatın doğal kalmasına yardımcı olur. “Hayatımda gördüğüm en güzel…” gibi ifadeler ilk anda abartılı gelebilir.',
      'Sadece söylemek ve karşılık beklememek iltifatın gerçekten içten olduğunu gösterir. İltifatın ardından bir şey beklemek karşındakine pazarlık gibi gelebilir.',
      'Görünüşün dışında merak ettiğin bir şeyi de söylemek ilginin yalnızca dış görünüşle sınırlı olmadığını gösterir. Bu sohbetin daha derin bir noktaya taşınmasına yardımcı olur.'
    ],
    tip: 'İltifat etmek için doğru anı beklemek gerekmez; samimiyetle söylenen kısa bir cümle genellikle yeterlidir. Amaç karşındakini etkilemek değil onu gerçekten fark ettiğini göstermektir.'
  },
  {
    id: 'tk-flirt', cat: 'talk', title: 'Flört ve ilgi',
    summary: 'Flört karşılıklı bir oyun gibi ilerler; sinyalleri okumak ve sınırlara saygı duymak esastır. Amaç karşındakini ikna etmek değil aranızda doğal bir bağ olup olmadığını anlamaktır.',
    why: 'Flört tek taraflı bir çaba değil iki kişinin karşılıklı ilgisini keşfetmesidir. Karşındaki soru soruyor, yazıyor ve sana zaman ayırıyorsa bu olumlu bir işarettir; kaçınıyorsa zorlamamak gerekir. Sınırlara saygı göstermek hem güven hem de olgunluk açısından en belirleyici davranıştır.',
    chips: ['Sohbette', 'Davet'],
    steps: [
      'Hafif bir şaka ile merakı bir arada kullanmak sohbeti hem eğlenceli hem de samimi kılar. Amaç karşındakini etkilemek değil birlikte rahat bir bağ kurmaktır.',
      'Karşılık olup olmadığına bakmak (o da soru soruyor mu, yazıyor mu, sana zaman ayırıyor mu?) flörtün karşılıklı ilerleyip ilerlemediğini gösterir. Tek taraflı çaba uzadıkça hem yorucu hem de itici olabilir.',
      'İlgiyi net göstermek ama ısrar etmemek karşındakine düşünme ve karar verme alanı bırakır. Açık olmak oyun oynamaktan daha güvenilir bir izlenim bırakır.',
      'Net bir davet yapmak (“Bir kahve içmeye ne dersin?” gibi) belirsiz sinyallerden daha etkilidir. Daveti bir gün ve saatle netleştirmek karşındakinin cevap vermesini kolaylaştırır.',
      '“Hayır” veya kaçınma gelirse üstüne gitmemek saygılı bir olgunluk göstergesidir. Reddedilmeyi kişisel bir eksiklik olarak görmemek sonraki denemeleri de kolaylaştırır.'
    ],
    tip: 'Flört bir sınav değil karşındakini tanıma sürecidir. Sinyalleri okumak ve kendi sınırlarını da korumak en sağlıklı yaklaşımdır.'
  },
  {
    id: 'tk-text', cat: 'talk', title: 'Mesajlaşma',
    summary: 'Mesajlaşmada tempo ve netlik uzun cümlelerden daha değerlidir. Karşındakine cevap vermeyi kolaylaştıran kısa ve açık mesajlar sohbetin devam etmesini sağlar.',
    why: 'Mesajlar yüz yüze konuşmanın ipuçlarını taşımadığı için yanlış anlaşılmaya daha açıktır. Aynı tempoda yazmak ve net sorular sormak bu belirsizliği azaltır. Uzun ve yoğun mesajlar karşındakine cevap verme baskısı hissettirebilir.',
    chips: ['Mesaj'],
    steps: [
      'Karşı taraf kısa yazıyorsa sayfa dolusu metin atmamak iletişimin daha dengeli ilerlemesini sağlar. Aynı tempo ilişkinin karşılıklı olduğunu gösterir.',
      'Cevabı kolay olan bir soru yerine açık uçlu bir soru sormak sohbetin devam etme ihtimalini artırır. “Evet/hayır” ile cevaplanabilecek sorular konuşmayı kısa kesebilir.',
      '“Naber?” yerine bağlam veren bir soru sormak (“Hafta sonu planın ne?” gibi) karşındakine cevap verecek bir şey verir. Bağlamsız mesajlar çoğu zaman cevap gelmemesiyle sonuçlanır.',
      'Bir plan önereceksen gün ve saat belirtmek daveti net ve takip edilebilir hâle getirir. Belirsiz bir “bir ara görüşelim” daveti genellikle sonuçsuz kalır.',
      'Cevap gelmediyse bir kez hatırlatmak ve sonra beklemek üst üste yazmaktan daha sağlıklıdır. Üst üste mesaj atmak karşındakine baskı hissettirebilir.'
    ],
    tip: 'Mesajlaşmada amaç sürekli yazışmak değil karşılıklı ilgiyi artırmaktır. Cevap gelmiyorsa kendi hayatına dönmek hem senin hem karşındaki için daha rahat bir denge kurar.'
  },
  {
    id: 'tk-like', cat: 'talk', title: 'Kızlar neye ilgi duyar?',
    summary: 'Herkes farklıdır; “kadınlar şunu sever” reçetelerine değil karşındakinin kişiliğine odaklanmak gerekir. Yine de bakım, dürüstlük, mizah ve dinleme gibi özellikler genel olarak olumlu karşılanır.',
    why: 'İnsanlar bir kalıba sığmadığı için statik “şunu yap” listeleri gerçekte sınırlı işe yarar. Ancak temel insani özellikler — temizlik, bakım, dürüstlük, mizah, güven ve aktif dinleme — çoğu kişide olumlu bir izlenim bırakır. Bu yüzden birini etkilemeye çalışmak yerine gerçekten tanımaya odaklanmak daha kalıcı sonuç verir.',
    chips: ['İlişki', 'Sohbette'],
    steps: [
      'Temizlik, bakım, dürüstlük, mizah ve güven gibi temel özellikler çoğu insanın ilk etapta dikkat ettiği şeylerdir. Bunların hiçbiri pahalı olmakla ilgili değildir; çoğu düzenli alışkanlıklarla geliştirilebilir.',
      'Aktif dinlemek söylediklerini hatırlamak kadar dinlediğini göstermek de önemlidir. Karşındakine gerçekten ilgi gösteren biri kendini en rahat hissettiren kişi olur.',
      'Kendini rol yapmadan sunmak olduğundan farklı biri gibi görünmeye çalışmaktan daha güvenilirdir. Bir ilişki role dayanıyorsa zamanla sürdürmesi zorlaşır.',
      'İlgiyi hak etmeye çalışmak yerine karşılıklı olup olmadığına bakmak hem senin hem karşındakinin sınırlarını korur. Tek taraflı çaba uzun vadede yorucu olabilir.',
      'Görünüşten çok ilgi, saygı ve sınırlara saygı öne çıkar; bu hem ilk izlenimi hem de uzun vadeli bağlantıyı belirler. Karşındakini bir hedef gibi değil bir insan gibi görmek en belirleyici farktır.'
    ],
    tip: 'Bu listeyi bir reçete gibi kullanmak yerine kendi doğal hâlini en iyi yansıtan iki-üç özelliğe odaklanmak daha etkilidir. Karşındakini gerçekten tanımaya çalışmak ezberlenmiş taktiklerden daha güçlü bir bağ kurar.',
    caution: 'Bu bir genelleme değil; insanlar farklıdır. Karşındakini tanımaya ve sinyallerini okumaya odaklanmak genel kurallara takılmaktan daha sağlıklıdır.'
  },
  {
    id: 'tk-rejection', cat: 'talk', title: 'Reddedilme ve zarafet',
    summary: 'Reddedilmek normaldir; nasıl karşıladığın senin olgunluğunu gösterir. Zarafetle kabul etmek hem karşındakine hem kendine saygı duymaktır.',
    why: 'Her flört ya da sohbet olumlu sonuçlanmayabilir; bu karşındakinin tercihiyle ilgilidir ve senin değerinle ilgili bir ölçüt değildir. Reddedilmeyi kısa ve nazik bir şekilde kabul etmek hem ortamı yumuşatır hem de kendine olan güvenini korur. Israr etmek ise çoğu zaman ilk cevabı daha da kesinleştirir.',
    chips: ['Sohbette'],
    steps: [
      'Kısa ve kibarca kabul etmek (“Anladım, teşekkürler” gibi) hem karşındakine hem kendine saygı gösterir. Uzun açıklamalar yapmaya çalışmak durumu daha da zorlaştırabilir.',
      'Israr etmemek, hesap sormamak ve “neden?” diye üstelememek karşındakinin kararına saygı duyduğunu gösterir. Israr ilk başta olumlu olsa bile karşındakini rahatsız edebilir.',
      'Olumsuz cevabı kişisel bir eksiklik olarak yorumlamamak özgüvenini korumana yardımcı olur. Reddedilme çoğu zaman uyumla ilgilidir, senin yetersizliğinle değil.',
      'Sohbeti uzatmadan saygıyla bitirmek hem senin hem karşındakini rahatlatır. “Tanıştığımıza memnun oldum” demek ve oradan ayrılmak yeterlidir.',
      'Kendine kızmadan devam etmek bir sonraki denemeyi kolaylaştırır. Her deneyimden küçük bir şey öğrenip yoluna devam etmek zamanla daha rahat bir tavra kavuşmanı sağlar.'
    ],
    tip: 'Reddedilme ihtimalini baştan kabul etmek seni daha rahat ve doğal yapar. Amaç herkesi kazanmak değil uyumlu olduğun kişilerle bağlantı kurmaktır.'
  },

  /* Stil & bakım */
  {
    id: 'st-fit', cat: 'style', title: 'Kıyafet bedene otursun',
    summary: 'Ucuz bir kıyafet bile doğru bedenle pahalı görünebilir. Bedene uyum giyimde ilk ve en önemli adımdır.',
    why: 'Kıyafetin üzerindeki duruşu vücut oranlarını nasıl gösterdiğini belirler. Omuz dikişi doğru hizada olan bir tişört markası ne olursa olsun daha bakımlı ve pahalı görünür. Bu yüzden yeni bir gardıroba para harcamadan önce mevcut parçaların beden uyumunu kontrol etmek gerekir.',
    chips: ['Giyim'],
    steps: [
      'Omuz dikişinin omzunla aynı hizada olup olmadığını kontrol etmek kıyafetin üzerinde nasıl duracağını gösterir. Omuzlar aşağı düşüyorsa veya dikiş omzun içinde kalıyorsa beden yanlış olabilir.',
      'Kol ve paça boyunu kendi bedenine göre ayarlamak kıyafetin üzerinde doğal ve düzenli durmasını sağlar. Kol boyu bilekten biraz yukarıda veya tam bilekte olan bir gömlek her zaman daha derli toplu görünür.',
      'Dar gelen bir parçada bir büyük bedeni denemek ve numaralara takılmamak doğru uyumu bulmayı kolaylaştırır. Farklı markaların beden ölçüleri değişebilir; önemli olan etiket değil üzerindeki duruştur.',
      'Terzi maliyetini küçük ama etkisi büyük bir yatırım olarak görmek mevcut kıyafetleri yeniden kullanmayı sağlar. Pantolon boyu veya gömlek kolu gibi basit düzeltmeler kıyafetin görünümünü tamamen değiştirebilir.',
      'İç çamaşırı ve astarın görünmemesi ve kıyafetin temiz durması üzerindeki parçanın daha kaliteli görünmesini sağlar. Bedene uyan bir kıyafet bu detaylarla birlikte tamamen farklı bir izlenim bırakır.'
    ],
    tip: 'Bir parçayı almadan önce oturup kalkarak ve kollarını kaldırarak hareket hâlinde nasıl durduğuna bak. Yalnızca aynada dururken iyi görünen kıyafet gün içinde rahatsız edebilir.'
  },
  {
    id: 'st-color', cat: 'style', title: 'Renk paleti',
    summary: 'Doğru renkler yüzünü daha sağlıklı ve dinlenmiş gösterir. Ten alt tonuna uygun renkler yorgunluk ifadesini bile hafifletebilir.',
    why: 'Bazı renkler cilde sıcaklık veya soğukluk katarak yüz tonunu olduğundan farklı gösterebilir. Ten alt tonuna uygun renkler seçmek cildin daha canlı ve sağlıklı görünmesini sağlar. Bu yüzden renk paleti kıyafet seçiminde beden uyumundan sonra en belirleyici unsurdur.',
    chips: ['Giyim'],
    steps: [
      'Ten alt tonunu öğrenmek için bilek damarlarına bakmak yaklaşık bir fikir verebilir: damarlar yeşilimsiyse sıcak, mavimsiyse soğuk alt ton daha olasıdır. Bu basit kontrol deneme yanılma sürecini kısaltır.',
      'Nötr temel renkleri (siyah, gri, lacivert, bej, beyaz) seçmek parçaların birbiriyle uyum sağlamasını kolaylaştırır. Bu renkler her mevsim ve her ortamda güvenli bir temel oluşturur.',
      'Bir veya iki vurgu rengi kullanmak yeterlidir; tüm renkleri bir arada kullanmak görünümü dağınık hâle getirebilir. Vurgu rengini küçük bir parçada kullanmak daha dengeli bir sonuç verir.',
      'Aynı ton ailesinden parçalar kullanmak kombini daha kolay ve uyumlu hâle getirir. Farklı tonları karıştırırken birbirine yakın tonları tercih etmek riski azaltır.',
      'Kıyafeti gün ışığında denemek mağaza ışığının yanıltıcı etkisinden kaçınmayı sağlar. Mağazalarda denediğin bir parçanın evde farklı görünmesi sık karşılaşılan bir durumdur.'
    ],
    tip: 'Renk konusunda kesin kurallara gerek yok; birkaç parçayı farklı ışıklarda denemek ve kendini nasıl hissettiğine bakmak en güvenilir yöntemdir. Rahat hissettiğin renkler genellikle en iyi taşıdığın renklerdir.'
  },
  {
    id: 'st-capsule', cat: 'style', title: 'Temel gardırop',
    summary: 'Az ama doğru parça dolu bir dolaptan daha çok kombin çıkarır. Temel bir gardırop sabahları ne giyeceğini düşünme süresini de azaltır.',
    why: 'Gardıropta çok fazla parça olması hepsinin uyumlu olduğu anlamına gelmez. Birbirine uyan az sayıda kaliteli parça hem daha kolay kombin yapmayı hem de daha düzenli görünmeyi sağlar. Amaç kısıtlamak değil işe yarayan parçaları öne çıkarmaktır.',
    chips: ['Temel', 'Az parça'],
    steps: [
      '2 beyaz ve 1 koyu tişört seçmek günlük kombinlerin temelini oluşturur. Bu parçalar hem tek başına hem de ceket veya gömlek altına giyilebilir.',
      '1–2 gömlek ve 2 pantolon (bir düz, bir rahat) eklemek hem günlük hem de daha resmi ortamlara uygun bir temel sağlar. Pantolonlardan birinin düz renk ve sade olması kombinleri kolaylaştırır.',
      '1 ceket veya hoodie ve mevsime uygun bir üst hava durumuna göre katman eklemeyi sağlar. Katmanlı giyim aynı parçalarla daha fazla kombin oluşturmanın en kolay yoludur.',
      '1 spor ayakkabı ve 1 günlük ayakkabı seçmek hem rahat hem de daha şık ortamlara uygun bir temel oluşturur. Ayakkabının temiz olması en basit kombini bile tamamen değiştirebilir.',
      '1 kemer ve 1 saat gibi aksesuarlar kombini tamamlar; önce eksik olan parçayı almak gereksiz alışverişi önler. Dolapta çok kullanılan parçaların yedeklerini almak sabah hazırlanmayı da kolaylaştırır.'
    ],
    tip: 'Gardırobu bir anda yenilemek gerekmez; her ay bir eksik parçayı tamamlamak zamanla iyi bir temel oluşturur. Kullanmadığın parçaları ayırmak da dolabı sadeleştirir.'
  },
  {
    id: 'st-groom', cat: 'style', title: 'Bakım rutini (stilin tamamlayıcısı)',
    summary: 'Kıyafet kadar saç, sakal ve temizlik de bütünün parçasıdır. Bakımlı detaylar en sade kıyafeti bile daha iyi gösterir.',
    why: 'Bir kombin ne kadar iyi olursa olsun dağınık saç veya bakımsız tırnaklar bütün görünümü aşağı çekebilir. Saç şekillendirme, sakal düzenleme ve temizlik gibi kısa adımlar giyimle birlikte bir bütün oluşturur. Bu yüzden stil sadece kıyafet seçmekten ibaret değildir.',
    chips: ['Her gün'],
    steps: [
      'Saçını 2 dakikada şekillendirmek günün geri kalanında kendini daha düzenli hissetmeni sağlar. Gerekirse az ürün kullanmak saçın doğal dokusunu bozmadan şekil vermeye yardımcı olur.',
      'Sakal ve bıyığı düzenli toparlamak yüzün daha temiz ve özenli görünmesini sağlar. Çizgileri haftada bir kez düzeltmek uzadığında oluşan dağınık görünümü engeller.',
      'Tırnakları kesmek ve temiz tutmak jest yaparken fark edilen detaylardan biridir. Kısa ve düzenli tırnaklar hem temizlik hem de bakım açısından olumlu bir izlenim bırakır.',
      'Dişleri fırçalamak ve gülüşüne güvenmek ilk izlenimde en çok hatırlanan detaylardan biridir. Gülümsemek kıyafet ve bakımla birlikte bütün görünümü tamamlar.',
      'Kıyafetleri ütülemek veya buharla düzeltmek ve leke kontrolü yapmak basit parçaların bile bakımlı görünmesini sağlar. Sabah çıkmadan önce kısa bir kontrol gün içindeki izlenimi belirler.'
    ],
    tip: 'Bakım rutinini uzun tutmak gerekmez; 5 dakikalık düzenli bir alışkanlık ara sıra yapılan yoğun bakımdan daha etkilidir. Amaç kusursuz görünmek değil kendine özen gösterdiğini hissetmektir.'
  },
  {
    id: 'st-shop', cat: 'style', title: 'Akıllı alışveriş',
    summary: 'İyi seçim çok almaktan daha etkilidir. Birkaç doğru parça dolabı dolduran ama giyilmeyen kıyafetlerden daha çok işe yarar.',
    why: 'Dürtüsel alışveriş çoğu zaman dolapta yer kaplayan ama az giyilen parçalara yol açar. Listeyle çıkmak, bedenini bilmek ve parçayı evde denemek hem bütçeyi hem de dolabı korur. Amaç daha çok kıyafet değil daha çok giyilen kıyafettir.',
    chips: ['Alışveriş'],
    steps: [
      'Listeyle çıkmak ve plansız alışverişten kaçınmak gereksiz harcamayı azaltır. Neye ihtiyacın olduğunu önceden belirlemek indirimlerin etkisiyle yanlış alışveriş yapma riskini düşürür.',
      'Bedenini ölçmek ve ölçülerini telefonuna kaydetmek online alışverişte doğru bedeni seçmeyi kolaylaştırır. Askıda kalan bir kıyafetin iade edilmesiyle uğraşmak yerine doğru bedeni baştan seçmek zaman kazandırır.',
      'Aynı parçayı farklı bedenlerde denemek ve rahat olanı almak kıyafetin üzerinde doğal durmasını sağlar. Rahatsız olduğun bir parçayı almak çoğu zaman dolapta askıda kalmasıyla sonuçlanır.',
      'Trend yerine bedenine ve yaşamına uyan parçaları seçmek uzun vadede daha çok kullanılan bir gardırop oluşturur. Trend parçalar kısa sürede eskimiş hissi verebilir; temel parçalar ise yıllarca kullanılabilir.',
      'İade süresini not almak ve kararsız kaldığın parçayı evde bir gün denemek pişmanlık riskini azaltır. Etiketi çıkarmadan denemek iade seçeneğini korumanı sağlar.'
    ],
    tip: 'Alışveriş öncesi dolabını gözden geçirmek aynı parçanın ikinci veya üçüncü kopyasına sahip olmayı önler. Amaç daha çok almak değil gerçekten giyeceğin parçaları seçmektir.'
  }
];
