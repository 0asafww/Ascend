const STORAGE_KEY = 'ascend-glow-state-v1';
const RING_CIRCUMFERENCE = 113.1;

const quests = [
  { id: 'spf', time: '08:00', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>', title: 'SPF 50’yi atlama', detail: 'Leke ve yorgun cildin bir numaralı sebebi. Sabahın son adımı.', xp: 15 },
  { id: 'drainage', time: '08:15', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3s5.5 6.4 5.5 10.5a5.5 5.5 0 0 1-11 0C6.5 9.4 12 3 12 3Z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.6 2.6"/></svg>', title: '2 dk yüz masajı yap', detail: 'Hafif dokunuşlarla sabah şişliğini indir.', xp: 15 },
  { id: 'move', time: '12:30', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17 10 11l4 4 6-8M14 7h6v6"/></svg>', title: '20 dk yürü', detail: 'Asansörü bırak, merdiveni seç; günü hareket ettir.', xp: 20 },
  { id: 'posture', time: '16:00', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><path d="M7 21l2-8-3-3 2-2 4 2 4-2 2 2-3 3 2 8m-7-7h5"/></svg>', title: 'Duruşu sıfırla', detail: 'Chin tuck + göğüs açma; 1 dakika, sonra sandalyeye dön.', xp: 10 },
  { id: 'talk', time: '19:00', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12Z"/></svg>', title: 'Bir sohbet aç', detail: 'Selam ver ya da açık uçlu bir soru sor; kısa tut.', xp: 15 }
];

const routineSteps = [
  { id: 'am-teeth', group: 'Sabah', title: 'Diş & ağız bakımı', product: 'Diş fırçası + dil temizleyici', detail: 'Kahvaltıdan sonra dişleri 2 dakika fırçala ve dilini temizle; nefes ve gülüşün için günün en temel adımı. Diş ipini akşam rutinine ekle.' },
  { id: 'am-clean', group: 'Sabah', title: 'Yüz temizleme', product: 'Öneri · nazik yüz temizleyici', detail: 'Ilık suyla 30–60 saniye hafif masaj yapıp iyice durula; havluyla bastırarak kurula. Dolabında yüz temizleyici görünmüyor; nazik bir jel/foam yeterli, sert sabundan kaçın.' },
  { id: 'am-tone', group: 'Sabah', title: 'Tonik', product: 'Turkuaz sprey / tonik (“Solutions for…”)', detail: 'Temiz cilde 2–3 püskürt veya pamuğa sıkıp yüze hafifçe gezdir; göz çevresine doğrudan sıkmadan. Ardından nemlendiriciye geç.', caution: 'Ciltte yanma veya kızarıklık olursa toniği atla.' },
  { id: 'am-vitc', group: 'Sabah', title: 'C vitamini (opsiyonel)', product: 'Öneri · C vitamini serumu', detail: 'Temizleme ve tonikten sonra, nemlendiriciden önce 2–3 damla; yüze ince yayıp 1–2 dakika beklet. Hassas ciltte düşük oranlı türevle (sodyum askorbil fosfat) haftada 2–3 günle başla.', caution: 'Kızarıklık, yanma veya pullanma olursa bırak; aynı dönemde retinol veya başka bir asit başlatma.' },
  { id: 'am-moist', group: 'Sabah', title: 'Nemlendirme', product: 'Neutrogena Besleyici Bakım Kremi', detail: 'Temizlikten sonra ince bir katman sür; T bölgesi parlıyorsa az miktar kullan. Yüzüne ağır geliyorsa hafif jel/krem (öneri) ekle; kuru bölgelere daha fazla, yağlı bölgelere daha az.' },
  { id: 'am-spf', group: 'Sabah', title: 'Güneş koruma', product: 'Öneri · Garnier BHA + Niasinamid SPF50+', detail: 'Sabah rutininin son adımı; yüze iki parmak boyu uygula, boyun ve kulaklara da ince bir katman sür. 2–3 dakika bekleyip dışarı çık; bulutlu havada ve kışın da kullan.', caution: 'BHA içerdiği için ilk hafta haftada 2–3 günle başla; aynı dönemde başka asit/retinol başlatma. Yanma veya kızarıklık olursa bırak.' },
  { id: 'am-hair', group: 'Sabah', title: 'Saç şekillendirme & uç bakımı', product: 'Baby Face Mat Tutuş / Red One Clay Wax + Elseve yağ', detail: 'Nemli saça avuç içinde ısıtıp az miktar Baby Face veya Red One Clay Wax uygulayıp bukleleri sık; deniz dokusu için Red One Sea & Surf Wax’ı uçlara çok az sür. Sadece uçlara 1–2 damla Elseve yağ sür, saç derisine değil; hacim için uçlara Sea Salt sprey, bitmiş görünüm için Morfose veya Gummy spreyi 15–20 cm uzaktan 3–4 fıs sık. Tarak ve saç kesme makinesini yalnızca uç/yan tazelemesi için, gerekli olduğunda kullan.', caution: 'Tuz spreyi ve wax bukleleri kurutabilir; haftada 1–2 günle sınırla. Saç derisinde kaşıntı veya döküntü olursa bırak.' },
  { id: 'am-shave', group: 'Sabah', title: 'Tıraş & sakal', product: 'Philips OneBlade QP1425/10 · Acura · Braun BodyGroomer 3', detail: 'OneBlade ile yüz ve sakalı kuru veya hafif nemli ciltte, bıçağı hafif açıyla bastırmadan geç; gün aşırı yeterli. Boyun ve çene çizgisini Acura veya 5’i 1 arada setin ince başlığıyla düzelt; vücut için Braun BodyGroomer’i duş öncesi kuru ciltte, koruyucu başlıkla haftada 1–2 kez kullan. Tıraş sonrası Gummy bakım ürününü etiketindeki kullanıma göre ince bir katman uygula.', caution: 'Kızarıklık, batma veya tahriş olursa birkaç gün ara ver; bıçak yıprandıysa değiştir. Makineleri suya sokmadan önce su geçirmezlik özelliğini kontrol et.' },
  { id: 'am-scent', group: 'Sabah', title: 'Koku & ter', product: 'Rexona Men Active · parfüm · Axe body spray', detail: 'Duştan sonra tamamen kurulanıp Rexona’yı koltuk altına uygula; parfümü (Sante veya Vellei Original) bilek ve boyun gibi nabız noktalarına 2–3 fıs sık. Spor çantasına Axe body spray koy; terli kıyafeti gün içinde değiştir. Sante bakım ürününü etiketindeki kullanıma göre uygula.', caution: 'Aşırı parfüm karşındakini rahatsız edebilir; hafif ve taze bir koku yeterli.' },
  { id: 'day-chew', group: 'Gün içinde', title: 'Sakız & çene molası', product: 'Şekersiz sakız (5–10 dk)', detail: '5–10 dakika şekersiz sakız çiğnemek çene kaslarını çalıştırır; gün boyu ve çok sert sakızdan kaçın. Kısa tutmak ve çene eklemini yormamak yeterli.', caution: 'Çene ekleminde ağrı, klik veya baş ağrısı varsa (TMJ) sakızı bırak ya da kısa tut.' },
  { id: 'day-posture', group: 'Gün içinde', title: 'Duruş sıfırlama', product: '5 dk egzersiz', detail: 'Chin tuck 2 set × 10 tekrar, kapı eşiğinde göğüs açma 30 saniye ve duvarda duruş 30 saniye; omuzları kulaklardan uzaklaştırıp 5 derin nefes al. Telefonu göz hizasına kaldırmayı gün içinde hatırla.', caution: 'Ağrı, uyuşma veya omuz sorunu varsa zorlamadan yap.' },
  { id: 'day-face', group: 'Gün içinde', title: 'Yüz & boyun egzersizleri', product: '1–2 dk egzersiz', detail: 'Ağzı yavaşça açıp kapat 10 tekrar, dilini damağa doğru yukarı 5 saniye tut, boynunu iki yana 20 saniye eğ. Aynada mimikleri aşırı germeden yap.', caution: 'Ciltte tahriş veya yeni bir kızarıklık olursa ara ver.' },
  { id: 'day-walk', group: 'Gün içinde', title: 'Yürüyüş & su', product: '10–20 dk yürüyüş + su', detail: 'Öğle arasında 10–20 dakika tempolu yürüyüş yap; asansör yerine merdiven kullan. Gün boyunca 1–2 bardak su iç; baş ağrısı ve yorgunluk hissini azaltmaya yardımcı olur.' },
  { id: 'pm-teeth', group: 'Akşam', title: 'Diş & ağız bakımı', product: 'Diş fırçası + dil temizleyici', detail: 'Yatmadan önce dişleri 2 dakika fırçala ve dilini temizle; gün boyunca biriken yiyecek ve içecek kalıntısını uzaklaştırır. Diş ipini 1 dakika ekle; ağız kokusunu azaltmaya yardımcı olur.' },
  { id: 'pm-clean', group: 'Akşam', title: 'Yüz temizleme', product: 'Öneri · nazik yüz temizleyici', detail: 'Günün ter, toz ve SPF kalıntısını ılık suyla 30–60 saniye hafif masajla temizle; havluyla bastırarak kurula. Sabah kullandığın SPF’i tamamen temizlemek akşam rutininin en önemli adımı.' },
  { id: 'pm-active', group: 'Akşam', title: 'Aktif günü (haftada 2–3)', product: 'Salisilik asit %2 / retinol (varsa)', detail: 'Temizlikten sonra cilt tamamen kuruysa ince bir katman uygula; göz altı ve ağız kenarına az sür. Ertesi sabah SPF kullanmak gerekir; aynı gün başka bir aktifle birleştirme.', caution: 'Kızarıklık, pullanma veya yanma olursa bırak; hassas ciltte haftada 1–2 günle sınırla. Hamilelik, emzirme veya ilaç kullanıyorsan retinol öncesi bir uzmana sor.' },
  { id: 'pm-moist', group: 'Akşam', title: 'Nemlendirme', product: 'Neutrogena Besleyici Bakım Kremi', detail: 'Akşam temizlemeden sonra ince bir katman uygula; sabah cildin kuruysa hafifçe tekrarlayabilirsin. Ciltte yanma veya kızarıklık olursa ürünü bırakıp rutini sadeleştir.' },
  { id: 'pm-lips', group: 'Akşam', title: 'Dudak bakımı', product: 'Vaseline Blue Seal', detail: 'Yatmadan önce dudaklara ince bir katman uygula; gündüz dışarı çıkarken SPF’li dudak balmı (öneri) kullan. Kuruyup çatlamışsa üzerine nemlendirici sür ve su iç.' },
  { id: 'pm-hair', group: 'Akşam', title: 'Saç yıkama & bakım', product: 'Vichy Dercos şampuan + Gummy jel', detail: 'Haftada 2–3 kez Dercos şampuanı saç derisine parmak uçlarıyla 2 dakika masaj yapıp durula; ardından nemli saça Gummy jel veya Morfose bukle kremi uygula; Venüs saç bakımını etiketindeki sıklıkla ekle. Şampuanlamadığın akşamlar sadece suyla durula ve saç derisine 2–3 dakika hafif masaj yap.', caution: 'Saç derisinde kuruluk, kaşıntı veya döküntü olursa Dercos’u haftada 2’ye indir ya da değiştir; saç derisi masajında tırnak kullanma.' }
];

const ranks = [
  { name: 'Başlangıç', min: 0 },
  { name: 'Bronz', min: 80 },
  { name: 'Gümüş', min: 240 },
  { name: 'Altın', min: 500 },
  { name: 'Platin', min: 900 },
  { name: 'Elmas', min: 1500 },
  { name: 'Ascendant', min: 2500 }
];

const defaultProfile = {
  face: 'oval',
  skin: 'combination',
  hair: 'curly',
  goal: 'hair',
  focusAreas: [],
  sensitivity: 'medium',
  experience: 'new',
  time: '10',
  age: '18-24',
  styleGoal: 'minimal',
  social: 'medium',
  saved: true
};

const defaultState = {
  xp: 0,
  streak: 0,
  lastActiveDate: null,
  completedByDate: {},
  activityByDate: {},
  guideProgress: {},
  routineByDate: {},
  waterLogByDate: {},
  waterGoal: 2000,
  waterWeight: null,
  academyPassed: {},
  academyExercises: {},
  productBudget: 'mid',
  onboarded: false,
  profile: defaultProfile
};

function structuredCopy(value) {
  return JSON.parse(JSON.stringify(value));
}

function sanitizeState(saved) {
  const savedProfile = saved.profile && typeof saved.profile === 'object' ? saved.profile : {};
  const profile = savedProfile.saved === true
    ? {
        ...defaultProfile,
        ...savedProfile,
        focusAreas: Array.isArray(savedProfile.focusAreas) ? savedProfile.focusAreas : []
      }
    : structuredCopy(defaultProfile);
  return {
    ...structuredCopy(defaultState),
    ...saved,
    xp: Number.isFinite(saved.xp) && saved.xp >= 0 ? saved.xp : 0,
    streak: Number.isFinite(saved.streak) && saved.streak >= 0 ? saved.streak : 0,
    onboarded: saved.onboarded === true,
    completedByDate: saved.completedByDate && typeof saved.completedByDate === 'object' ? saved.completedByDate : {},
    activityByDate: saved.activityByDate && typeof saved.activityByDate === 'object' ? saved.activityByDate : {},
    guideProgress: saved.guideProgress && typeof saved.guideProgress === 'object' ? saved.guideProgress : {},
    routineByDate: saved.routineByDate && typeof saved.routineByDate === 'object' ? saved.routineByDate : {},
    waterLogByDate: saved.waterLogByDate && typeof saved.waterLogByDate === 'object' ? saved.waterLogByDate : {},
    waterGoal: Number.isFinite(saved.waterGoal) && saved.waterGoal >= 1250 && saved.waterGoal <= 4000 && saved.waterGoal % 50 === 0 ? saved.waterGoal : 2000,
    waterWeight: Number.isFinite(saved.waterWeight) && saved.waterWeight >= 30 && saved.waterWeight <= 220 ? saved.waterWeight : null,
    academyPassed: saved.academyPassed && typeof saved.academyPassed === 'object' ? saved.academyPassed : {},
    academyExercises: saved.academyExercises && typeof saved.academyExercises === 'object' ? saved.academyExercises : {},
    productBudget: ['low', 'mid', 'high'].includes(saved.productBudget) ? saved.productBudget : 'mid',
    profile
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return structuredCopy(defaultState);
    return sanitizeState(saved);
  } catch {
    return structuredCopy(defaultState);
  }
}

let state = loadState();
let toastTimer;
let pendingInstallPrompt = null;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast('Bu cihazda kayıt yeri kalmadı.');
  }
  window.dispatchEvent(new Event('ascend:update'));
}

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayDone() {
  return new Set(state.completedByDate[dateKey()] || []);
}

function getTotalDone() {
  return Object.values(state.activityByDate).reduce((sum, item) => sum + Number(item?.completed || 0), 0);
}

function getActiveDayCount() {
  return Object.values(state.activityByDate).filter((item) => Number(item?.completed || 0) > 0).length;
}

function getRoutineDone() {
  return new Set(state.routineByDate[dateKey()] || []);
}

function toggleRoutine(id) {
  const step = routineSteps.find((item) => item.id === id);
  if (!step) return;
  const today = dateKey();
  const done = getRoutineDone();
  if (done.has(id)) done.delete(id);
  else done.add(id);
  state.routineByDate[today] = [...done];
  saveState();
  const count = routineSteps.filter((item) => done.has(item.id)).length;
  showToast(count === routineSteps.length ? 'Bugünün rutini tamam ✦' : `${count}/${routineSteps.length} adım işaretlendi`);
}

function getCurrentRank() {
  let current = ranks[0];
  let next = null;
  for (let i = 0; i < ranks.length; i += 1) {
    if (state.xp >= ranks[i].min) current = ranks[i];
    else {
      next = ranks[i];
      break;
    }
  }
  return { current, next };
}

function getRankProgress() {
  const { current, next } = getCurrentRank();
  if (!next) return 100;
  const span = next.min - current.min;
  return span > 0 ? Math.max(0, Math.min(100, ((state.xp - current.min) / span) * 100)) : 100;
}

function setRing(circle, percent) {
  const value = Math.max(0, Math.min(100, percent));
  circle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - value / 100));
}

function computeStreak() {
  const cursor = new Date();
  const activeOn = (date) => Number(state.activityByDate[dateKey(date)]?.completed || 0) > 0;
  if (!activeOn(cursor)) cursor.setDate(cursor.getDate() - 1);
  const frozenWeeks = new Set();
  let count = 0;
  while (true) {
    if (activeOn(cursor)) count += 1;
    else {
      const week = dateKey(new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - ((cursor.getDay() + 6) % 7)));
      const before = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
      if (frozenWeeks.has(week) || !activeOn(before)) break;
      frozenWeeks.add(week);
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function toggleQuest(id) {
  const quest = quests.find((item) => item.id === id);
  if (!quest) return;
  const today = dateKey();
  const done = new Set(state.completedByDate[today] || []);
  if (done.has(id)) {
    done.delete(id);
    state.xp = Math.max(0, state.xp - quest.xp);
    showToast('Görev geri alındı.');
  } else {
    done.add(id);
    state.xp += quest.xp;
    showToast(`+${quest.xp} XP · Tamam`);
  }
  state.completedByDate[today] = [...done];
  state.activityByDate[today] = {
    completed: done.size,
    xp: quests.filter((item) => done.has(item.id)).reduce((total, item) => total + item.xp, 0)
  };
  state.streak = computeStreak();
  state.lastActiveDate = state.streak > 0 ? today : state.lastActiveDate;
  saveState();
  renderAll();
}


function renderSegments(done) {
  const wrap = document.getElementById('day-segments');
  if (!wrap) return;
  wrap.innerHTML = quests.map((quest) => `<i class="${done.has(quest.id) ? 'is-on' : ''}"></i>`).join('');
}

function renderQuests() {
  const list = document.getElementById('task-list');
  if (!list) return;
  const done = getTodayDone();
  const nextQuest = quests.find((quest) => !done.has(quest.id)) || null;
  list.innerHTML = quests.map((quest) => {
    const isDone = done.has(quest.id);
    const isNext = nextQuest && nextQuest.id === quest.id;
    const classes = ['schedule-row'];
    if (isDone) classes.push('is-done');
    if (isNext) classes.push('is-next');
    return `<button class="${classes.join(' ')}" type="button" data-quest="${quest.id}" aria-pressed="${isDone}" aria-label="${isDone ? 'Görevi geri al' : 'Görevi tamamla'}: ${quest.title}">
      <span class="schedule-time">${quest.time}</span>
      <span class="schedule-dot" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></span>
      <span class="schedule-copy">
        ${isNext ? '<span class="schedule-tag">SIRADAKİ</span>' : ''}
        <strong>${quest.title}</strong>
        <span class="schedule-detail">${quest.detail}</span>
      </span>
      <span class="schedule-icon" aria-hidden="true">${quest.icon}</span>
    </button>`;
  }).join('');
  list.querySelectorAll('[data-quest]').forEach((button) => {
    button.addEventListener('click', () => toggleQuest(button.dataset.quest));
  });
  renderSegments(done);
}

function renderWeekStrip() {
  const now = new Date();
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((now.getDay() + 6) % 7));
  const todayKey = dateKey();
  const strip = document.getElementById('week-strip');
  const shortFmt = new Intl.DateTimeFormat('tr-TR', { weekday: 'short' });
  let html = '';
  let weekTotal = 0;
  for (let i = 0; i < 7; i += 1) {
    const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
    const key = dateKey(date);
    const savedCount = Number(state.activityByDate[key]?.completed || 0);
    const count = Number.isFinite(savedCount) ? Math.max(0, Math.min(quests.length, savedCount)) : 0;
    weekTotal += count;
    const isToday = key === todayKey;
    const isFuture = key > todayKey;
    const label = shortFmt.format(date).replace('.', '');
    const classes = ['week-day'];
    if (isToday) classes.push('is-today');
    if (count > 0) classes.push('is-done');
    if (isFuture) classes.push('is-future');
    const barHeight = Math.round((count / quests.length) * 100);
    html += `<button class="${classes.join(' ')}" type="button" data-week-day="${key}" aria-label="${label} ${date.getDate()}: ${count} / ${quests.length} görev tamamlandı"${isFuture ? ' disabled' : ''}>
      <span class="week-day-label">${label}</span>
      <span class="week-bar-track" aria-hidden="true"><i style="--activity-height:${barHeight}%"></i></span>
      <strong>${date.getDate()}</strong>
    </button>`;
  }
  strip.innerHTML = html;
  document.getElementById('week-total').textContent = `${weekTotal} görev`;
  const fmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' });
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
  document.getElementById('week-range').textContent = `${fmt.format(monday)} – ${fmt.format(sunday)}`;
  strip.querySelectorAll('[data-week-day]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.weekDay;
      const count = Number(state.activityByDate[key]?.completed || 0);
      showToast(count ? `${key} · ${count} görev tamamlandı` : `${key} · kayıtlı görev yok`);
    });
  });
}

function renderHeat() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) - 17 * 7);
  const todayKey = dateKey(now);
  document.getElementById('heat-grid').innerHTML = Array.from({ length: 126 }, (_, index) => {
    const key = dateKey(new Date(start.getFullYear(), start.getMonth(), start.getDate() + index));
    const count = Number(state.activityByDate[key]?.completed || 0);
    const level = key > todayKey ? 'future' : Math.min(4, Math.ceil((count / quests.length) * 4));
    return `<i class="heat-${level}"></i>`;
  }).join('');
}

function renderHome() {
  const today = new Date();
  const done = getTodayDone();
  const doneCount = quests.filter((quest) => done.has(quest.id)).length;
  const percent = Math.round((doneCount / quests.length) * 100);
  const { current, next } = getCurrentRank();
  document.getElementById('home-date').textContent = new Intl.DateTimeFormat('tr-TR', { weekday: 'short', day: 'numeric', month: 'short' }).format(today);
  document.getElementById('total-xp').textContent = state.xp.toLocaleString('tr-TR');
  document.getElementById('streak-count').textContent = state.streak;
  document.getElementById('done-count').textContent = getTotalDone();
  document.getElementById('active-days').textContent = getActiveDayCount();
  document.getElementById('tasks-count').textContent = `${doneCount} / ${quests.length} tamam`;
  document.getElementById('section-count').textContent = `${doneCount}/${quests.length}`;
  document.getElementById('daily-percent').textContent = `%${percent}`;
  document.getElementById('rank-name').textContent = current.name;
  document.getElementById('rank-next').textContent = next ? `${next.min - state.xp} XP sonraki seviyeye` : 'En üst seviye';
  document.getElementById('rank-arc').style.strokeDasharray = `${getRankProgress()} 100`;
  renderHeat();
  renderWeekStrip();
  renderQuests();
}

function renderMilestones() {
  const currentIndex = ranks.indexOf(getCurrentRank().current);
  const list = document.getElementById('milestone-list');
  list.innerHTML = ranks.map((rank, index) => {
    let stateClass = '';
    if (index < currentIndex) stateClass = ' is-done';
    else if (index === currentIndex) stateClass = ' is-current';
    const detail = index === 0
      ? 'Yolculuğun başlangıcı'
      : index <= currentIndex
        ? 'Kilometre taşına ulaşıldı'
        : `${rank.min - state.xp} XP kaldı`;
    return `<div class="timeline-step${stateClass}">
      <span class="step-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></span>
      <div class="step-copy"><strong>${rank.name}</strong><span>${detail}</span></div>
      <span class="step-xp">${rank.min} XP</span>
    </div>`;
  }).join('');
}

function renderProgress() {
  const { current } = getCurrentRank();
  const rankProgress = getRankProgress();
  document.getElementById('progress-xp').textContent = state.xp.toLocaleString('tr-TR');
  document.getElementById('progress-rank').textContent = `${current.name} seviyesi`;
  document.getElementById('progress-percent').textContent = `%${Math.round(rankProgress)}`;
  setRing(document.getElementById('progress-gauge-fill'), rankProgress);
  renderMilestones();
}


const questionnaire = [
  {
    eyebrow: '01 · NEREDEN BAŞLIYORUZ',
    heading: 'Neyi değiştirmek istiyorsun?',
    questions: [
      {
        name: 'focus', type: 'multi', num: 1,
        title: 'Hangi alanlar seni rahatsız ediyor?',
        hint: 'Birden fazla işaretleyebilirsin.',
        options: [
          { value: 'skin', label: 'Cilt' },
          { value: 'hair', label: 'Saç' },
          { value: 'body', label: 'Vücut & yağ oranı' },
          { value: 'posture', label: 'Duruş' },
          { value: 'jaw', label: 'Çene hattı' },
          { value: 'style', label: 'Stil & giyim' },
          { value: 'confidence', label: 'Özgüven' },
          { value: 'talk', label: 'Konuşma & sosyallik' }
        ]
      },
      {
        name: 'goal', type: 'single', num: 2,
        title: 'Asıl hedefin ne?',
        hint: 'Tek birini seç.',
        options: [
          { value: 'grooming', label: 'Derli toplu görünmek' },
          { value: 'skin', label: 'Cilt rutinini oturtmak' },
          { value: 'hair', label: 'Saçımı daha iyi şekillendirmek' },
          { value: 'fitness', label: 'Hareket ve duruş alışkanlığı' },
          { value: 'style', label: 'Kendi stilimi bulmak' }
        ]
      }
    ]
  },
  {
    eyebrow: '02 · CİLT & SAÇ',
    heading: 'Cildin ve saçın nasıl?',
    questions: [
      {
        name: 'skin', type: 'single', num: 3,
        title: 'Cildin sana ne diyor?',
        hint: 'En yakın olanı seç.',
        options: [
          { value: 'combination', label: 'Karma · T bölgesi parlıyor' },
          { value: 'basic', label: 'Basit ve düzenli' },
          { value: 'oily', label: 'Yağlı / parlıyor' },
          { value: 'dry', label: 'Kuru / hassas' },
          { value: 'acne', label: 'Sivilce / tıkanmış gözenek' },
          { value: 'spots', label: 'Leke görünümü' }
        ]
      },
      {
        name: 'hair', type: 'single', num: 4,
        title: 'Saçın nasıl?',
        hint: 'Kendi hissettiğin gibi seç.',
        options: [
          { value: 'curly', label: 'Sık kıvırcık · 3A–3B' },
          { value: 'wavy', label: 'Dalgalı' },
          { value: 'straight', label: 'Düz' },
          { value: 'unknown', label: 'Emin değilim' }
        ]
      },
      {
        name: 'face', type: 'single', num: 5,
        title: 'Yüzün hangi şekle yakın?',
        hint: 'Emin değilsen “emin değilim” de; sorun değil.',
        options: [
          { value: 'oval', label: 'Oval / hafif uzun' },
          { value: 'long', label: 'Uzun' },
          { value: 'round', label: 'Yuvarlak' },
          { value: 'square', label: 'Kare' },
          { value: 'heart', label: 'Kalp' },
          { value: 'diamond', label: 'Elmas' },
          { value: 'unknown', label: 'Emin değilim' }
        ]
      },
      {
        name: 'sensitivity', type: 'single', num: 6,
        title: 'Cildin ne kadar hassas?',
        hint: 'Ürünleri buna göre seçeriz.',
        options: [
          { value: 'low', label: 'Düşük' },
          { value: 'medium', label: 'Orta' },
          { value: 'high', label: 'Yüksek / çabuk kızarır' }
        ]
      }
    ]
  },
  {
    eyebrow: '03 · GÜNLÜK HAYATIN',
    heading: 'Günlük hayatın nasıl?',
    questions: [
      {
        name: 'experience', type: 'single', num: 7,
        title: 'Bakımda neresindesin?',
        hint: 'Yeniysen tek adımla başla.',
        options: [
          { value: 'new', label: 'Yeni başlıyorum' },
          { value: 'some', label: 'Birkaç ürün kullanıyorum' },
          { value: 'routine', label: 'Düzenli rutinim var' }
        ]
      },
      {
        name: 'time', type: 'single', num: 8,
        title: 'Günde kaç dakikan var?',
        hint: 'Planı buna göre kısaltırız.',
        options: [
          { value: '5', label: '5 dakika' },
          { value: '10', label: '10–15 dakika' },
          { value: '20', label: '20 dakikadan fazla' }
        ]
      },
      {
        name: 'age', type: 'single', num: 9,
        title: 'Yaş aralığın?',
        hint: 'Sadece tonu tutmak için.',
        options: [
          { value: 'under18', label: '18 altı' },
          { value: '18-24', label: '18–24' },
          { value: '25-34', label: '25–34' },
          { value: '35plus', label: '35+' }
        ]
      },
      {
        name: 'styleGoal', type: 'single', num: 10,
        title: 'Hangi tarz daha çok sen?',
        hint: 'Baskın olanı seç.',
        options: [
          { value: 'minimal', label: 'Minimal' },
          { value: 'smart', label: 'Smart casual' },
          { value: 'street', label: 'Sokak & spor' },
          { value: 'classic', label: 'Klasik' }
        ]
      },
      {
        name: 'social', type: 'single', num: 11,
        title: 'Kalabalıkta nasılsın?',
        hint: 'Sohbet tüyolarını buna göre seçeriz.',
        options: [
          { value: 'shy', label: 'Çekingen' },
          { value: 'medium', label: 'Ortalama' },
          { value: 'easy', label: 'Rahat / girişken' }
        ]
      }
    ]
  }
];

function renderProfileQuestions() {
  const container = document.getElementById('profile-questions');
  container.innerHTML = questionnaire.map((section) => `
    <details class="form-section card">
      <summary><span class="eyebrow">${section.eyebrow}</span><strong>${section.heading}</strong></summary>
      ${section.questions.map((question) => `
        <fieldset class="question">
          <legend>
            <span class="question-title"><span class="question-num">${String(question.num).padStart(2, '0')}</span>${question.title}</span>
            <span class="question-hint">${question.hint}</span>
          </legend>
          <div class="choice-grid">
            ${question.options.map((option, index) => `
              <label class="choice">
                <input type="${question.type === 'multi' ? 'checkbox' : 'radio'}" name="${question.name}" value="${option.value}">
                <span class="choice-num">${String(index + 1).padStart(2, '0')}</span>
                <span>${option.label}</span>
              </label>`).join('')}
          </div>
        </fieldset>`).join('')}
    </details>`).join('');
}

function syncProfileInputs() {
  const profile = state.profile;
  document.querySelectorAll('#profile-form input[type="radio"]').forEach((input) => {
    input.checked = String(profile[input.name] ?? '') === input.value;
  });
  document.querySelectorAll('#profile-form input[type="checkbox"]').forEach((input) => {
    input.checked = input.name === 'focus' && Array.isArray(profile.focusAreas) && profile.focusAreas.includes(input.value);
  });
}

const suggestionText = {
  face: {
    unknown: 'Yüz şeklini net bilmiyorsan sorun değil; yakın selfie yerine göz hizasında ve biraz uzaktan çekilmiş fotoğrafla bak. Tek bir kalıba göre kesim seçmek zorunda değilsin.',
    oval: 'Yüzün oval ve hafif uzun görünüyor. Kıvırcık üst hacmini aşırı yükseltmek yüzünü daha uzun gösterebilir; üstü orta hacimde tutup low/mid taper ve bukleleri hafif öne ya da yana şekillendirmeyi kuaförünle konuş.',
    long: 'Yüzün uzunsa çok yüksek üst hacim yüzü daha uzun gösterebilir. Orta uzunlukta, hafif yana veya öne düşen katları kuaförünle deneyebilirsin.',
    round: 'Yuvarlak yüz için üstte hafif doku ve yanlarda temiz geçiş hoşuna gidebilir; çok sert kurallara bağlı kalmadan birkaç kesimi dene.',
    square: 'Kare yüz hatlarında dokulu ve yumuşak geçişli kesimler iyi bir seçenek olabilir. Kuaförüne doğal saç yönünü de göster.',
    heart: 'Kalp yüz şeklinde alın-çene dengesi için saçın yanlara düşen dokusunu deneyebilirsin. Yüz şekli tek başına kesin reçete değildir.',
    diamond: 'Elmas yüz şeklinde alın ve çene genişliğini dengeleyen, yanlara hareket veren kesimleri kuaförünle konuşabilirsin.'
  },
  skin: {
    basic: 'İlk hedef düzenlilik olsun: nazik temizleme, cildin tolere ettiği nemlendirici ve gündüz SPF. Bir rutini birkaç hafta sürdürmeden yeni ürün ekleme.',
    combination: 'Cildin genel olarak temiz, T bölgesinde hafif parlama görünüyordu. Nazik temizleyici, hafif nemlendirici ve günlük SPF ile başla; tek bir parlaklık fotoğrafı cilt tipini kesinleştirmez.',
    oily: 'Parlamada sert temizleyiciyle cildi kurutmaya çalışma. Hafif nemlendirici ve günlük SPF kullan; tıkanmış gözenek varsa salisilik asidi seyrek başlat.',
    dry: 'Ilık su ve nazik temizleyici tercih et; parfümsüz nemlendirici kullan. Yanma veya pullanma olursa aktif içerikleri bırakıp rutini sadeleştir.',
    acne: 'Sivilceleri sıkma ve aynı anda çok aktif kullanma. Salisilik asit veya benzoil peroksit bazı kişilerde yardımcı olabilir; tahrişte bırak, kalıcı veya şiddetli sivilcede dermatoloğa danış.',
    spots: 'Güneş koruması leke görünümünü önleme bakımından temel adımdır. Leke değişiyor, kanıyor veya hızla büyüyorsa değerlendirme için doktora başvur.'
  },
  hair: {
    curly: 'Saçın sık ve yoğun kıvırcık; yaklaşık 3A–3B görünüyordu. Nemliyken az miktar leave-in/curl cream sürüp bukleleri sıkıştır; istersen hafif jel ekle. Kuru tarama kabartabilir. Üstteki yüksekliği abartmadan, low/mid taper ve öne-yana şekil dene.',
    wavy: 'Hafif ürünle başla; ağır kremler dalgayı söndürebilir. Nemliyken şekillendirip mümkünse düşük ısıda kurut.',
    straight: 'Saçının ağırlığına uygun hafif ürün kullan. Kesimde bakım süreni ve saçın doğal ayrımını kuaförünle konuş.',
    unknown: 'Saçını yıkadıktan sonra ürünsüz kurumaya bırakıp doğal dokusunu gözlemle; bakımını buna göre seç. Her saç tipine aynı ürün uymaz.'
  },
  goal: {
    grooming: 'Haftada bir kısa bakım listesi oluştur: saç kesimi aralığı, kaşta yalnızca dağınık kılları toparlama ve temiz kıyafet hazırlığı.',
    skin: 'Sabah-akşam mümkün olduğunca sade rutini oturt. Yeni ürünü tek tek ekleyip cildinin tepkisini izle.',
    hair: 'Kuaförüne yüzünü ve yoğun buklelerini söyle. Yanları kısa tut ama üstü çok yükseltme; bukleleri hafif öne veya yana alan, low/mid taper ve katlı bir kesim isteyip doğal saç yönüne göre ayarla.',
    fitness: 'Bir anda ağır hedef koyma; düzenli yürüyüş ve seviyene uygun kuvvet antrenmanıyla başla. Ağrı veya sağlık sorunu varsa uzmana danış.',
    style: 'Önce iyi oturan temel parçaları ve sevdiğin renkleri belirle. Trendden çok beden uyumu ve temiz görünüm fark yaratır.'
  }
};

const goalTitles = {
  grooming: 'Dağınıklığı bırak, düzen kur',
  skin: 'Cildini yormadan parlat',
  hair: 'Bukleleri öne çıkar',
  fitness: 'Hareketi alışkanlığa çevir',
  style: 'Kendi stilini bul'
};

const focusTips = {
  skin: ['Cilt', 'Nazik temizle, nemlendir, SPF’yi atlama. Yeni ürünü tek tek ekle; cilt hemen itiraz eder.'],
  hair: ['Saç', 'Oval–uzun yüzde üstü abartma; bukleleri nemliyken şekillendir. Az ürün, hafif jel, düşük ısı.'],
  body: ['Vücut', 'Haftada 2–3 kısa kuvvet, günde 20–30 dk yürüyüş. Küçük artışlar; sakatlanmadan.'],
  posture: ['Duruş', 'Günde 5 dk: chin tuck, göğüs açma, omuz gevşetme. Telefonu göz hizasına kaldır.'],
  jaw: ['Çene hattı', 'Duruş, dil pozisyonu ve uyku. Kemik değiştirdim diyenlere temkinli ol.'],
  style: ['Stil', 'Bedenine uyan 3 parça, 2–3 nötr renk. Trend değil, uyum ve temizlik.'],
  confidence: ['Özgüven', 'Açık duruş, yavaş hareket, rahat eller. Kanıtlamaya çalışma.'],
  talk: ['Konuşma', 'Bağlamdan aç, aktif dinle. Sohbeti tek başına sırtlamak zorunda değilsin.']
};

const socialTips = {
  shy: 'Sohbeti sürdürmek değil, başlatmak yeter: selam ver, basit bir soru sor.',
  medium: 'Sohbette aktif dinle: son cümleye dayalı bir soru sor, telefona bakma.',
  easy: 'Rahat ortamlarda bile karşılıklılığa dikkat et; hafif şaka + merak dengesi.'
};

const styleTips = {
  minimal: 'Az parça, nötr renk. Kıyafet temiz ve bedene uygun olsun; gerisi detay.',
  smart: 'Düz gömlek veya ince örgü, temiz pantolon, sade ayakkabı: smart casual’ın temeli bu.',
  street: 'Temiz sneaker, düz üst, bol olmayan pantolon. Renk patırtısına gerek yok.',
  classic: 'Bedenine uygun gömlek, düz pantolon, nötr renkler: zamansız gelen şey.'
};

function showRecommendations(profile) {
  const titleEl = document.getElementById('recommendation-title');
  const leadEl = document.getElementById('recommendation-lead');
  const listEl = document.getElementById('recommendation-list');
  const items = [];
  const areas = Array.isArray(profile.focusAreas) ? profile.focusAreas : [];

  if (areas.length) {
    titleEl.textContent = 'Bugünün planı';
    leadEl.textContent = 'Alanlarına ve günlük vaktine göre; hepsi tek tek, abartısız.';
    areas.slice(0, 2).forEach((area) => {
      const tip = focusTips[area];
      if (tip) items.push({ label: tip[0], text: tip[1] });
    });
  } else {
    titleEl.textContent = goalTitles[profile.goal] || 'Bir odağını seç';
    leadEl.textContent = 'Hedef alanlarını da seçersen plan daha da sana benzer.';
    const goalTip = suggestionText.goal[profile.goal];
    if (goalTip) items.push({ label: 'Hedef', text: goalTip });
  }

  const timeTip = {
    '5': 'Günde 5 dakikan varsa: temizle, nemlendir, SPF. Akşam temizle ve 2 dk yüz masajı. Fazlasını deneme.',
    '10': 'Günde 10–15 dakikan varsa: sabah cilt rutini, akşam temizle + nemlendir, kısa duruş molası. Haftada iki kısa kuvvet günü ekle.',
    '20': 'Günde 20+ dakikan varsa: cilt rutinine 10 dk yürüyüş veya kuvvet, 2 dk yüz masajı ve postür ekle.'
  }[profile.time];
  if (timeTip) items.push({ label: 'Rutin', text: timeTip });

  let careTip;
  if (profile.sensitivity === 'high') {
    careTip = 'Hassas cilt: parfümsüz, alkolsüz seç; yeni ürünü tek tek, 2–4 hafta arayla dene. Tahrişte hemen bırak.';
  } else if (profile.experience === 'new') {
    careTip = 'Yeniysen aynı anda tek ürün ekle; 2–4 hafta cildin tepkisini izle.';
  } else if (profile.experience === 'routine') {
    careTip = 'Rutinin oturmuş; yeni bir aktif eklemeden önce mevcut ürünlerin cildine iyi geldiğinden emin ol.';
  } else {
    careTip = suggestionText.skin[profile.skin];
  }
  if (careTip) items.push({ label: 'Cilt', text: careTip });

  const appealBits = [socialTips[profile.social], styleTips[profile.styleGoal]].filter(Boolean);
  if (appealBits.length) {
    items.push({ label: 'Appeal', text: `${appealBits[0]} ${appealBits[1]}` });
  }

  listEl.innerHTML = items.map((item, index) => `<li><span class="rec-dot">${String(index + 1).padStart(2, '0')}</span><p><strong>${item.label}:</strong> ${item.text}</p></li>`).join('');
}

function renderProfile() {
  syncProfileInputs();
  showRecommendations(state.profile);
}


const categories = [
  { id: 'looksmaxing', label: 'Looksmaxing' },
  { id: 'exercise', label: 'Egzersiz' },
  { id: 'drainage', label: 'Lenf & masaj' },
  { id: 'appeal', label: 'Appeal maxxing' },
  { id: 'talk', label: 'Konuşma' },
  { id: 'style', label: 'Stil & bakım' }
];

const categoryLabel = Object.fromEntries(categories.map((item) => [item.id, item.label]));

const legacyGuides = [
    { id: 'lm-core', cat: 'looksmaxing', title: 'Temel çerçeve: temiz, düzenli, sağlıklı', summary: 'Looksmaxing’in en güvenilir kısmı bakım, uyku ve temiz görünüm. Karmaşık rutinlere gerek yok.', chips: ['Günlük', 'Temel'], steps: [
    'Her gün duş al; saçını ve vücudunu temiz tut.',
    'Dişlerini günde iki kez fırçala, dil temizliğini atlama.',
    'Tırnaklarını düzenli kes; ellerin ve ayakların temiz olsun.',
    'Kıyafetlerin temiz olsun; ter, leke ve kırışık göze batmasın.',
    '7–9 saat uyku, gün boyu su ve dengeli öğünler: cilt ve enerji için en sağlam temel.'
  ] },
  { id: 'lm-skin', cat: 'looksmaxing', title: 'Cilt: en güçlü looksmaxing adımı', summary: 'Parlak ve düzenli bir cilt, yüzünü her şeyden önce öne çıkarır. Sade bir rutin yeter.', chips: ['Her gün'], steps: [
    'Sabah ve akşam nazik bir temizleyici kullan; sert ovma.',
    'Nemlendiriciyi cildin tolere ettiği kadar, ince bir katman sür.',
    'Sabah son adım SPF 30+; bulutlu havada ve kışın da kullan.',
    'Aktif içerikleri (asit, retinol vb.) tek tek ve 2–4 hafta arayla ekle.',
    'Yastık kılıfını sık yıka; telefon ekranını düzenli sil.'
  ], caution: 'Şiddetli sivilce, hızla yayılan kızarıklık veya tahriş varsa dermatoloğa danış.' },
  { id: 'lm-jaw', cat: 'looksmaxing', title: 'Çene hattı: duruş ve alışkanlıklar', summary: 'Keskin bir çizgi çoğunlukla duruş, uyku ve sağlıklı vücut kompozisyonuyla daha görünür olur.', chips: ['Günlük', '5 dk'], steps: [
    'Başını öne itme: telefonu ve ekranı göz hizasına kaldır.',
    'Dudaklarını rahatça kapat, dilini damağın üstüne yakın tut; dişlerini sıkmadan arala.',
    'Chin tuck: çeneni hafifçe geri al ve 5 saniye tut; günde 2 set × 10 tekrar.',
    'Sabah-akşam boyun yanlarını yumuşakça esnet; omuzları kulaklardan uzaklaştır.',
    'Yan profilden ayda bir fotoğraf çek; değişimi abartmadan takip et.'
  ], caution: 'Kemik yapısını egzersizle değiştirme iddiaları kesin kanıtlanmış değildir. Çene eklemi ağrıyorsa (TMJ) zorlama, diş hekimine veya doktora danış.' },
  { id: 'lm-hair', cat: 'looksmaxing', title: 'Saçın yüzüne yakışması', summary: 'Doğru kesim ve bukle şekli, yüz oranlarını olduğundan daha dengeli gösterir.', chips: ['Kuaför', '4–6 hafta'], steps: [
    'Oval-hafif uzun yüzde üst hacmi abartma; orta hacim ve yanlarda temiz geçiş.',
    'Low/mid taper istemeyi düşün; çok yüksek kesimlerden kaçın.',
    'Bukleleri nemliyken şekillendir: az leave-in, hafif jel.',
    'Kuru tarama; difüzörü düşük ısıda kullan.',
    'Kesimini düzenli aralıklarla tazele (yaklaşık 4–6 hafta).'
  ] },
  { id: 'lm-sleep', cat: 'looksmaxing', title: 'Göz altı ve sabah şişliği', summary: 'Sabah şişlik ve gölge çoğunlukla uyku ve tuz dengesiyle ilgilidir; birkaç alışkanlık fark yaratır.', chips: ['Her gün'], steps: [
    'Uyku ve uyanma saatlerini olabildiğince düzenli tut.',
    'Akşam geç saatte çok tuzlu yemekten ve aşırı alkolden kaçın.',
    'Yastığını 5–10 cm yükselt; yüz üstü yatmamaya çalış.',
    'Sabah 1–2 dakika soğuk kaşık veya soğuk su kompresi uygula.',
    'Göz altı için nemlendirici ve gündüz güneş gözlüğü kullan.'
  ], caution: 'Tek taraflı, ağrılı, nefes darlığıyla gelen veya kalıcı şişlik varsa doktora başvur.' },
  { id: 'lm-details', cat: 'looksmaxing', title: 'Detaylar: kaş, dudak, sakal, diş', summary: 'Büyük değişimden çok bakımlı detaylar güçlü bir izlenim bırakır.', chips: ['Günlük'], steps: [
    'Kaşta sadece dağınık kılları al; doğal hattını bozma.',
    'Dudaklarını kurutmayan bir balm ve bol su ile nemli tut.',
    'Sakalı boyun çizgisinden düzelt; kısa ve düzenli tut.',
    'Dişlerini düzenli fırçala; beyazlatmayı abartma.',
    'Gülümsemeyi aynada pratik et; doğal ve gözlerle birlikte olsun.'
  ], caution: 'Kaşlarını tamamen alıp yeniden çizmek zorunda değilsin; doğal şekil genelde daha iyi durur.' },
  { id: 'lm-scent', cat: 'looksmaxing', title: 'Koku ve ter', summary: 'Temizlik kokunun temelidir; parfüm onun üstüne eklenir.', chips: ['Her gün'], steps: [
    'Duştan sonra iyice kurulan ve antiperspirant/deodorant uygula.',
    'Kıyafetleri kullanımdan sonra havalandır; her gün aynı tişörte dönme.',
    'Pamuklu kumaşlar teri daha iyi havalandırır; sentetiklerde daha sık değiştir.',
    'Parfümü bilek, boyun gibi nabız noktalarına 2–3 fıs sık.',
    'Koku alma duyun alıştığı için kendin fark etmeyebilirsin; yakınlarınla ara sıra kontrol et.'
  ] },

    { id: 'ex-posture', cat: 'exercise', title: 'Duruş sıfırlama (5 dk)', summary: 'Baş-boyun ve omuz dizilimini düzeltmek, kalabalıkta ilk fark edilen şeylerden biridir.', chips: ['5 dk', 'Her gün'], steps: [
    'Chin tuck: çeneni geri al, 5 saniye tut, bırak; 10 tekrar × 2 set.',
    'Göğüs açma: kapı eşiğinde kollarını açıp 30 saniye tut; 2 set.',
    'Duvara sırtını ver, baş ve omuzlar duvarda 30 saniye dur.',
    'Omuzları kulaklardan uzaklaştır, 5 derin nefes al ve gevşet.',
    'Gün içinde telefonu göz hizasına kaldırmayı hatırla.'
  ], caution: 'Ağrı, uyuşma veya omuz sorunu varsa hareketleri zorlamadan yap ya da bir uzmana sor.' },
  { id: 'ex-strength', cat: 'exercise', title: 'Haftalık kuvvet temeli', summary: 'Kas ve duruş için haftada 2–3 kısa seans, saatlerce spordan daha sürdürülebilir.', chips: ['2–3 gün', '20–30 dk'], steps: [
    'Haftada 2–3 gün, 20–30 dakika ayır.',
    'Temel hareketler: squat, kalça köprüsü, şınav (dizde olabilir), kürek veya direnç bandı çekişi.',
    'Her hareketi 2 set × 8–12 tekrar yap; hareketin zor kısmına odaklan.',
    'Her hafta biraz daha fazla tekrar veya ağırlık ekle.',
    'Günler arasında en az bir dinlenme günü bırak.'
  ], caution: 'Sağlık sorunu, kalp rahatsızlığı veya eklem ağrısı varsa başlamadan önce bir uzmana danış.' },
  { id: 'ex-walk', cat: 'exercise', title: 'Yürüyüş ve adım alışkanlığı', summary: 'Günlük yürüyüş, hem vücut kompozisyonuna hem cilt görünümüne en kolay katkı.', chips: ['20–30 dk', 'Günlük'], steps: [
    'Günde 20–30 dakika tempolu yürüyüş yap; nefesin hafif hızlansa yeter.',
    'Kısa yolları yürü: asansör yerine merdiven, yakın durakları bir durak önce in.',
    'Öğle arasında 10 dakikalık bir tur ekle.',
    'Haftada bir daha uzun yürüyüş yap; sevdiğin bir rota seç.',
    'Hava kötüyse evde 10–15 dakika adımlama yap.'
  ] },
  { id: 'ex-face', cat: 'exercise', title: 'Yüz ve boyun hareketleri', summary: 'Yüz kaslarını çalıştırmak abartılı sonuçlar vermez; ama hafif ve sakin bir rutin gerginliği azaltabilir.', chips: ['2 dk', 'Her gün'], steps: [
    'Ağzını yavaşça açıp kapat: 10 tekrar, günde 1–2 kez.',
    'Dilini damağa doğru yukarı uzat ve 5 saniye tut; 5 tekrar.',
    'Boynunu yana eğip 20 saniye bekle; her iki yana.',
    'Hareketleri aynada, mimiklerini aşırı germeden yap.',
    'Göz çevresini kasmaktan kaçın; kızarıklık olursa ara ver.'
  ], caution: 'Yüz egzersizlerinin yağ kaybı veya yüz hattı değişimi üzerindeki etkisi sınırlı kanıtlanmıştır. Ciltte tahriş oluşursa bırak.' },
  { id: 'ex-mobility', cat: 'exercise', title: 'Esneklik ve mobilite', summary: 'Gün içinde birkaç dakika esneme, gerginliği azaltır ve duruşu rahatlatır.', chips: ['5–10 dk', 'Günlük'], steps: [
    'Günde 5–10 dakika ayır; uzun ve yoğun seanslara gerek yok.',
    'Boyun, omuz, göğüs ve kalça için birer esneme seç.',
    'Her esnemeyi 20–30 saniye, nefes vererek tut.',
    'Zıplamadan, sıçramadan yavaşça gir ve çık.',
    'Ağrı değil, hafif gerginlik hissetmeyi hedefle.'
  ] },

    { id: 'dr-face', cat: 'drainage', title: 'Sabah yüz masajı (2 dk)', summary: 'Ellerle hafif akış, sabah şişliğini azaltmaya yardımcı olabilir ve yüzünü daha dinlenmiş gösterebilir.', chips: ['2 dk', 'Sabah'], steps: [
    'Ellerini yıka; cildine hafif bir nemlendirici sür.',
    'Parmak uçlarınla alından kulak önüne doğru hafifçe kaydır.',
    'Kulak önünden çene kenarına, oradan köprücük kemiğine doğru inen hareketler yap.',
    'Boynun yanlarından köprücük kemiğine doğru çok hafif basınç uygula.',
    'Her bölgeyi 3–4 kez geç; toplam 2 dakikayı geçme.'
  ], caution: 'Masaj tıbbi tedavi değildir. Aktif sivilce, yara, enfeksiyon veya şiddetli tahriş üzerine uygulama. Ani, tek taraflı veya ağrılı şişlik varsa doktora başvur.' },
  { id: 'dr-guasha', cat: 'drainage', title: 'Gua sha ile nazik akış', summary: 'Doğru basınçla kullanıldığında rahatlatıcıdır; sert uygulama morluk yapabilir.', chips: ['3 dk', 'Haftada 2–3'], steps: [
    'Taşı temizle ve yüzüne kayganlaştırıcı (nemlendirici veya serum) sür.',
    'Taşı cilde 30 derece açıyla, çok hafif basınçla tut.',
    'Çene altından kulağa, yanaktan şakağa doğru yukarı hareketler yap.',
    'Boyunda yukarıdan aşağı, hafifçe ilerle.',
    'Her bölgeyi 3–4 kez geç; cilt kızarınca dur.'
  ], caution: 'Kırılgan cilt, aktif sivilce, rozase veya ince damarlar varsa basıncı azalt ya da atla. Morarma olursa birkaç gün ara ver.' },
  { id: 'dr-neck', cat: 'drainage', title: 'Boyun ve omuz gerginliği', summary: 'Masa başında geçen günlerde boyun ve omuz çevresini yumuşatmak rahatlatıcıdır.', chips: ['3 dk', 'Gerginlikte'], steps: [
    'Sıcak duş sonrası kaslar gevşemişken başla.',
    'Başını hafif bir yana eğ; elinle nazikçe destekle, 20 saniye bekle.',
    'Omuz üstüne parmak uçlarınla küçük daireler çiz.',
    'Köprücük kemiği üstündeki yumuşak dokuyu hafifçe ov.',
    'Her iki tarafa eşit zaman ayır; acı verecek basınçtan kaçın.'
  ], caution: 'Boyun ağrısı, uyuşma veya baş dönmesi varsa sert masajdan kaçın ve bir uzmana sor.' },
  { id: 'dr-scalp', cat: 'drainage', title: 'Saç derisi masajı', summary: 'Kısa bir saç derisi masajı gerginliği azaltır ve bakım rutinine iyi eşlik eder.', chips: ['2–3 dk', 'İstediğinde'], steps: [
    'Parmak uçlarını saç derisine yerleştir, tırnakları kullanma.',
    'Küçük daireler çizerek 2–3 dakika gezdir.',
    'Basıncı hafif tut; saçı çekiştirme.',
    'Şampuanlarken veya öncesinde yapabilirsin.',
    'Sonrasında saçını havluyla bastırarak kurula.'
  ], caution: 'Saç derisinde yara, kepek, kaşıntı veya ağrı varsa tahriş etmeden bırak.' },
  { id: 'dr-cold', cat: 'drainage', title: 'Soğuk kaşık & sabah şişliği', summary: 'Kısa soğuk kompres, uykudan sonraki şişliği daha az hissettirebilir.', chips: ['1 dk', 'Sabah'], steps: [
    'Temiz bir kaşığı 5 dakika buzdolabında beklet.',
    'Kaşığın arka yüzünü göz altına 30 saniye hafifçe tut.',
    'Aynı kaşıkla yanak ve çene çevresine kısa dokunuşlar yap.',
    'Buzu doğrudan cilde bastırma; süreyi abartma.',
    'Sonrasında nemlendirici sür.'
  ], caution: 'Cildin çok hassas veya soğuğa duyarlıysa atla. Göz çevresine sert basınç uygulama.' },

    { id: 'ap-confidence', cat: 'appeal', title: 'Özgüven bir duruşla başlar', summary: 'Kendine güvenen görünmek, çoğunlukla nasıl durduğun ve hareket ettiğinle ilgilidir.', chips: ['Her gün'], steps: [
    'Omuzlarını geriye ve aşağıya al; göğsünü aç, başını dik tut.',
    'Olduğundan biraz daha yavaş hareket et; acele etme.',
    'Ellerini saklama; cebinde tutmak yerine rahat bırak.',
    'Birisiyle konuşurken kendi alanını doldur, küçülme.',
    'Kendini kanıtlamaya değil, rahat kalmaya odaklan.'
  ] },
  { id: 'ap-body', cat: 'appeal', title: 'Beden dili', summary: 'Doğru beden dili, söylediğinden daha fazlasını anlatır.', chips: ['Her gün'], steps: [
    'Konuşurken kişiye dönük dur; kollarını kavuşturma.',
    'Göz teması kur, ama bakışını sabit tutma; doğal aralıklarla kır.',
    'Gülümsemeyi yüzünde tut; aşırıya kaçmadan.',
    'Ellerini açık tut, telefonu cebinde bırak.',
    'Karşındakinin beden diline dikkat et; geri çekilirse zorlamayı bırak.'
  ] },
  { id: 'ap-voice', cat: 'appeal', title: 'Ses, ton ve konuşma hızı', summary: 'Ses tonu ve hız, sözcükler kadar etkili bir izlenim bırakır.', chips: ['Her gün'], steps: [
    'Normalden biraz daha yavaş ve net konuş.',
    'Cümlelerin sonunu yutma; sesini boğazdan değil göğüsten çıkar.',
    'Kısa cümleler kur; “şey, hani, yani” gibi dolgu kelimeleri azalt.',
    'Gereksiz yere özür dileme; sadece gerekli olduğunda özür dile.',
    'Yüksek sesle kısa bir metin okuyup tonunu kendin dinle.'
  ] },
  { id: 'ap-groom', cat: 'appeal', title: 'Bakımlı ve temiz görünmek', summary: 'Bakım, appeal’ın en hızlı sonuç veren kısmıdır; pahalı olması gerekmez.', chips: ['Her gün'], steps: [
    'Her gün duş, temiz kıyafet ve temiz ayakkabı.',
    'Tıraşını düzenli ol; sakal kullanıyorsan çizgilerini toparla.',
    'Dişlerini fırçala, tırnaklarını kes; ağız kokusuna dikkat et.',
    'Sabah 2 dakikalık ayna kontrolü yap: saç, yüz, kıyafet.',
    'Hafif bir koku kullan; ağır parfümden kaçın.'
  ] },
  { id: 'ap-style', cat: 'appeal', title: 'Giyimde appeal', summary: 'En etkili kıyafet, bedene tam oturan ve temiz görünen kıyafettir.', chips: ['Stil', 'Her gün'], steps: [
    'Öncelik bedene uyum: omuz ve kol boyu doğru olsun.',
    'Nötr temel renkler (siyah, gri, lacivert, bej, beyaz) seç.',
    'Bir veya iki vurgu rengi yeter; her şeyi karıştırma.',
    'Bol ve dar parçaları dengede kullan.',
    'Kıyafetin lekesine, kırışığına ve aşınmasına dikkat et.'
  ] },
  { id: 'ap-curious', cat: 'appeal', title: 'İlgi ve merak', summary: 'Karşındakine gerçekten merak göstermek, en çekici sosyal özelliklerden biridir.', chips: ['Sohbette'], steps: [
    'Son cümlesine dayalı bir devam sorusu sor.',
    'Detayları dinle ve sonra hatırlayıp söz et.',
    'Sorguya çevirme; her sorudan sonra kendi kısa cevabını da paylaş.',
    'Telefonu bırak ve karşındakine bak.',
    'Konuşmayı tek başına sürdürmek zorunda değilsin; karşılıklı olsun.'
  ] },
  { id: 'ap-humor', cat: 'appeal', title: 'Mizah ve hafiflik', summary: 'İyi bir mizah, kendinle nazikçe dalga geçebilmekle başlar.', chips: ['Sohbette'], steps: [
    'Kendi küçük hatalarına nazikçe gülebilirsin.',
    'Gözlemden doğan espriler yap; ezberden değil.',
    'Kimseyi hedef almadan, kırıcı olmayan şakalar seç.',
    'Şaka tutmazsa uzatma, gülümseyip devam et.',
    'Sürekli performans göstermeye çalışma; ölçüyü kaçırma.'
  ] },

    { id: 'tk-open', cat: 'talk', title: 'Sohbeti başlatmak', summary: 'Sohbet başlatmak için büyük bir plana gerek yok; doğal bir bağlam yeter.', chips: ['Sohbette'], steps: [
    '“Merhaba, ben …” de; kısa ve basit başla.',
    'Ortamdan bir bağlam yakala: sıra, müzik, etkinlik, ortak bir detay.',
    'Açık uçlu bir soru sor: “Burayı ilk kez mi deniyorsun?” gibi.',
    'Kısa cevap gelirse detay sorusu ekle.',
    'Karşı taraf uzak duruyorsa “Tanıştığımıza memnun oldum” deyip saygıyla bitir.'
  ] },
  { id: 'tk-listen', cat: 'talk', title: 'Aktif dinleme', summary: 'Dinlemek, nasıl konuştuğundan daha çekicidir.', chips: ['Sohbette'], steps: [
    'Karşındakinin söylediği bir kelimeyi doğal biçimde tekrar et.',
    'Anlattığı şeye göre soru sor; konuyu değiştirme.',
    'Telefona bakma; göz temasını ara vermeden koru.',
    'Yargılamadan dinle; akıl vermeden önce anladığını göster.',
    'Sonra hatırladığın bir detayı tekrar sor; ilgi gösterdiğini anlar.'
  ] },
  { id: 'tk-compliment', cat: 'talk', title: 'Samimi iltifat', summary: 'İltifat, dış görünüşten çok seçime ve çabaya yönelik olduğunda daha samimi durur.', chips: ['Sohbette'], steps: [
    'Tek bir şey seç: saç şekli, kıyafet uyumu, gülüş, seçtiği müzik.',
    '“Saçının bu hali sana çok yakışmış” gibi doğrudan söyle.',
    'Abartma ve sıralama yapma; tek, sade bir cümle yeter.',
    'Sadece söyle, karşılık bekleme.',
    'Görünüşün dışında merak ettiğin bir şeyi de söyle.'
  ] },
  { id: 'tk-flirt', cat: 'talk', title: 'Flört ve ilgi', summary: 'Flört, karşılıklı bir oyun gibi ilerler; sinyalleri okumak ve sınırlara saygı duymak esastır.', chips: ['Sohbette', 'Davet'], steps: [
    'Hafif bir şaka ve merakı bir arada kullan.',
    'Karşılık var mı diye bak: o da soru soruyor, yazıyor, sana zaman ayırıyor mu?',
    'İlgiyi net göster ama ısrar etme.',
    'Net bir davet yap: “Bir kahve içmeye ne dersin?” gibi.',
    '“Hayır” veya kaçınma gelirse üstüne gitme.'
  ] },
  { id: 'tk-text', cat: 'talk', title: 'Mesajlaşma', summary: 'Mesajlaşmada tempo ve netlik, uzun cümlelerden daha değerlidir.', chips: ['Mesaj'], steps: [
    'Eşit tempoda yaz; karşı taraf kısa yazıyorsa sayfa dolusu metin atma.',
    'Cevabı kolay olan değil, açık uçlu soru sor.',
    '“Naber?” yerine bağlam ver: “Hafta sonu planın ne?” gibi.',
    'Bir plan önereceksen gün ve saat belirt.',
    'Cevap gelmediyse bir kez hatırlat, sonra bekle; üst üste yazma.'
  ] },
  { id: 'tk-like', cat: 'talk', title: 'Kızlar neye ilgi duyar?', summary: 'Herkes farklıdır; “kadınlar şunu sever” reçetelerine değil, karşındakinin kişiliğine odaklan.', chips: ['İlişki', 'Sohbette'], steps: [
    'En çok işe yarayanlar: temizlik, bakım, dürüstlük, mizah ve güven.',
    'Aktif dinle: söylediklerini hatırlamak kadar dinlediğini göstermek de önemli.',
    'Kendini rol yapmadan sun; olduğundan farklı biri gibi görünmeye çalışma.',
    'İlgiyi hak etmeye çalışmak yerine karşılıklı olup olmadığına bak.',
    'Görünüşten çok ilgi ve saygı; sınırlara saygı her şeyden önce gelir.'
  ], caution: 'Bu bir genelleme değil; insanlar farklıdır. Karşındakini tanımaya ve sinyallerini okumaya odaklan.' },
  { id: 'tk-rejection', cat: 'talk', title: 'Reddedilme ve zarafet', summary: 'Reddedilmek normaldir; nasıl karşıladığın senin olgunluğunu gösterir.', chips: ['Sohbette'], steps: [
    'Kısa ve kibarca kabul et: “Anladım, teşekkürler.”',
    'Israr etme, hesap sorma, neden diye üsteleme.',
    'Olumsuz cevabı kişisel bir eksiklik olarak yorumlama.',
    'Sohbeti uzatmadan saygıyla bitir.',
    'Kendine kızmadan devam et; bir sonraki denemeyi kolaylaştırır.'
  ] },

    { id: 'st-fit', cat: 'style', title: 'Kıyafet bedene otursun', summary: 'Ucuz bir kıyafet bile doğru bedenle pahalı görünebilir.', chips: ['Giyim'], steps: [
    'Omuz dikişi omzunla aynı hizada mı kontrol et.',
    'Kol ve paça boyunu kendi bedenine göre ayarla.',
    'Dar mı geldi, bir beden büyüğünü dene; numaralara takılma.',
    'Gerekirse terzi maliyeti küçük ama etkisi büyük bir yatırımdır.',
    'İç çamaşırı ve astar görünmesin; kıyafet üzerinde temiz dursun.'
  ] },
  { id: 'st-color', cat: 'style', title: 'Renk paleti', summary: 'Doğru renkler, yüzünü daha sağlıklı ve dinlenmiş gösterir.', chips: ['Giyim'], steps: [
    'Ten alt tonunu öğren: damarlar yeşilse sıcak, maviyse soğuk alt ton olabilir.',
    'Nötr temel renkler: siyah, gri, lacivert, bej, beyaz.',
    'Bir veya iki vurgu rengi seç; hepsini bir arada kullanma.',
    'Aynı ton ailesinden parçalar kombini kolaylaştırır.',
    'Kıyafeti gün ışığında dene; mağaza ışığı yanıltabilir.'
  ] },
  { id: 'st-capsule', cat: 'style', title: 'Temel gardırop', summary: 'Az ama doğru parça, dolu bir dolaptan daha çok kombin çıkarır.', chips: ['Temel', 'Az parça'], steps: [
    '2 beyaz, 1 koyu tişört; 1–2 gömlek.',
    '2 pantolon (bir düz, bir rahat) ve 1 şort.',
    '1 ceket veya hoodie; mevsime göre bir üst.',
    '1 spor ayakkabı, 1 günlük ayakkabı.',
    '1 kemer, 1 saat; önce eksik olan parçayı al.'
  ] },
  { id: 'st-groom', cat: 'style', title: 'Bakım rutini (stilin tamamlayıcısı)', summary: 'Kıyafet kadar saç, sakal ve temizlik de bütünün parçasıdır.', chips: ['Her gün'], steps: [
    'Saçını 2 dakikada şekillendir; gerekirse az ürün kullan.',
    'Sakal ve bıyığını düzenli toparla.',
    'Tırnaklarını kes ve temiz tut.',
    'Dişlerini fırçala; gülüşüne güven.',
    'Kıyafetlerini ütüle veya buharla; leke kontrolü yap.'
  ] },
  { id: 'st-shop', cat: 'style', title: 'Akıllı alışveriş', summary: 'İyi seçim, çok almaktan daha etkilidir.', chips: ['Alışveriş'], steps: [
    'Listeyle çık; plansız alışverişten kaçın.',
    'Bedenini ölç ve ölçülerini telefonuna kaydet.',
    'Aynı parçayı farklı bedenlerde dene; rahat olanı al.',
    'Trend yerine bedenine ve yaşamına uyanı seç.',
    'İade süresini not al; kararsız kaldığın parçayı evde bir gün dene.'
  ] }
];

const focusToGuide = {
  skin: 'lm-skin',
  hair: 'lm-hair',
  body: 'ex-strength',
  posture: 'ex-posture',
  jaw: 'lm-jaw',
  style: 'st-fit',
  confidence: 'ap-confidence',
  talk: 'tk-open'
};

const goalToGuide = {
  grooming: 'lm-core',
  skin: 'lm-skin',
  hair: 'lm-hair',
  fitness: 'ex-posture',
  style: 'st-fit'
};

function getGuideDone(guideId) {
  const saved = state.guideProgress[guideId];
  return new Set(Array.isArray(saved) ? saved.map(Number).filter(Number.isInteger) : []);
}

function toggleGuideStep(guideId, stepIndex) {
  const guide = guides.find((item) => item.id === guideId);
  if (!guide || !Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= guide.steps.length) return;
  const done = getGuideDone(guideId);
  if (done.has(stepIndex)) done.delete(stepIndex);
  else done.add(stepIndex);
  state.guideProgress[guideId] = [...done].sort((a, b) => a - b);
  saveState();
  if (done.size === guide.steps.length) showToast('Rehber tamam ✦');
}


function renderAll() {
  renderHome();
  renderProgress();
  renderProfile();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function reveal(root) {
  if (!window.gsap || !root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = [...root.querySelectorAll('.page-head, .tabs, .photo-grid, .rt-periods, .hero, .stat, .card, .water-card, .tracker-card, .streak-hero, .product-card, .plan-card, .pick-card, .academy-card, .guide-card, .progress-hero, .timeline-card, .data-card, .recommendation-card, .personal-snapshot')]
    .filter((node) => node.offsetParent !== null);
  if (!targets.length) return;
  const show = (nodes) => window.gsap.fromTo(nodes, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.04, ease: 'power3.out', overwrite: true, clearProps: 'all' });
  const later = targets.filter((node) => node.getBoundingClientRect().top > window.innerHeight);
  show(targets.filter((node) => !later.includes(node)));
  if (!later.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
      observer.unobserve(entry.target);
      show(entry.target);
    });
  });
  later.forEach((node) => observer.observe(node));
}

function closeDock() {
  document.getElementById('dock').classList.remove('is-open');
  document.getElementById('dock-toggle').setAttribute('aria-expanded', 'false');
}

function navigate(screenName) {
  const validScreens = ['home', 'plan', 'guide', 'academy', 'analysis', 'progress', 'journal'];
  const target = validScreens.includes(screenName) ? screenName : 'home';
  document.body.dataset.theme = target;
  document.querySelectorAll('.screen').forEach((screen) => {
    const active = screen.id === `screen-${target}`;
    screen.hidden = !active;
    screen.classList.toggle('is-active', active);
  });
  document.querySelectorAll('.nav-item').forEach((item) => {
    const active = item.dataset.screen === target;
    item.classList.toggle('is-selected', active);
    if (active) {
      item.setAttribute('aria-current', 'page');
    } else item.removeAttribute('aria-current');
  });
  document.querySelectorAll('.dock-tab').forEach((item) => item.classList.toggle('is-selected', item.dataset.screen === target));
  document.getElementById('dock-toggle').classList.toggle('is-selected', !document.querySelector('.dock-tab.is-selected'));
  closeDock();
  window.scrollTo({ top: 0 });
  reveal(document.getElementById(`screen-${target}`));
}

function setupDock() {
  const dock = document.getElementById('dock');
  const toggle = document.getElementById('dock-toggle');
  toggle.addEventListener('click', () => {
    const open = dock.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    if (open && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.gsap.fromTo('.dock-menu .nav-item', { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.18, stagger: 0.02, clearProps: 'all' });
    }
  });
  document.addEventListener('click', (event) => {
    if (!dock.contains(event.target)) closeDock();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDock();
  });
}

function setupTabs() {
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    group.querySelectorAll('[data-tab]').forEach((button) => {
      button.addEventListener('click', () => {
        group.querySelectorAll('[data-tab]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        document.querySelectorAll(`[data-group="${group.dataset.tabs}"]`).forEach((panel) => {
          panel.hidden = panel.dataset.panel !== button.dataset.tab;
          if (!panel.hidden) reveal(panel);
        });
      });
    });
  });
}

function openInstallHelp() {
  const dialog = document.getElementById('install-dialog');
  const instructions = document.getElementById('install-instructions');
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (isStandalone) {
    showToast('Ascend zaten ana ekranında.');
    return;
  }
  instructions.textContent = isIOS
    ? 'Safari’de Paylaş düğmesine, ardından “Ana Ekrana Ekle” seçeneğine dokun. Uygulama simgesi ana ekranda görünür.'
    : 'Tarayıcı menüsünden “Ana ekrana ekle” veya “Uygulamayı yükle” seçeneğini kullan. İlerlemen bu cihazda saklanır.';
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else showToast(instructions.textContent);
}

function setupInstall() {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    pendingInstallPrompt = event;
  });
  document.getElementById('install-button').addEventListener('click', async () => {
    if (pendingInstallPrompt) {
      pendingInstallPrompt.prompt();
      await pendingInstallPrompt.userChoice;
      pendingInstallPrompt = null;
      return;
    }
    openInstallHelp();
  });
  document.getElementById('install-confirm').addEventListener('click', () => document.getElementById('install-dialog').close());
}

function setupNavigation() {
  document.querySelectorAll('[data-screen]').forEach((button) => {
    button.addEventListener('click', () => navigate(button.dataset.screen));
  });
  document.querySelector('.brand').addEventListener('click', (event) => {
    event.preventDefault();
    navigate('home');
  });
}

function setupViews() {
  const bento = document.getElementById('bento');
  const buttons = document.querySelectorAll('.segmented [data-view]');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      bento.dataset.view = button.dataset.view;
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    });
  });
}

function setupProfileForm() {
  document.getElementById('profile-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const focusAreas = [...form.querySelectorAll('input[name="focus"]:checked')].map((input) => input.value);
    state.profile = {
      face: data.get('face') || state.profile.face,
      skin: data.get('skin') || state.profile.skin,
      hair: data.get('hair') || state.profile.hair,
      goal: data.get('goal') || state.profile.goal,
      focusAreas,
      sensitivity: data.get('sensitivity') || state.profile.sensitivity,
      experience: data.get('experience') || state.profile.experience,
      time: data.get('time') || state.profile.time,
      age: data.get('age') || state.profile.age,
      styleGoal: data.get('styleGoal') || state.profile.styleGoal,
      social: data.get('social') || state.profile.social,
      saved: true
    };
    saveState();
    renderProfile();
    showToast('Plan sana göre güncellendi.');
  });
}

function setupReset() {
  const dialog = document.getElementById('reset-dialog');
  const open = () => {
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else if (window.confirm('XP, görevler, rutin ve profil sıfırlansın mı? Bu işlem geri alınamaz.')) doReset();
  };
  const doReset = () => {
    state = structuredCopy(defaultState);
    state.onboarded = true;
    saveState();
    renderAll();
    showToast('Sıfırdan başlıyorsun.');
  };
  document.getElementById('reset-button').addEventListener('click', open);
  document.getElementById('reset-cancel').addEventListener('click', () => dialog.close());
  document.getElementById('reset-confirm').addEventListener('click', () => {
    dialog.close();
    doReset();
  });
}

function setupDataTools() {
  const exportButton = document.getElementById('export-button');
  const input = document.getElementById('import-input');
  if (!exportButton || !input) return;
  exportButton.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ascend-yedek-${dateKey()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Yedek dosyası indirildi.');
  });
  input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid');
        if (!window.confirm('Mevcut verilerin bu yedekle değiştirilecek. Devam edilsin mi?')) return;
        state = sanitizeState(parsed);
        state.onboarded = true;
        saveState();
        renderAll();
        showToast('Yedek geri yüklendi.');
      } catch {
        showToast('Bu dosya Ascend yedeği gibi görünmüyor.');
      }
      input.value = '';
    };
    reader.readAsText(file);
  });
}

function setupWelcome() {
  const dialog = document.getElementById('welcome-dialog');
  if (!dialog || state.onboarded) return;
  window.setTimeout(() => {
    if (state.onboarded) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
  }, 1500);
  const finish = () => {
    if (state.onboarded) return;
    state.onboarded = true;
    saveState();
  };
  document.getElementById('welcome-start').addEventListener('click', () => {
    finish();
    dialog.close();
  });
  dialog.addEventListener('cancel', finish);
  dialog.addEventListener('close', finish);
}

function setupDayRollover() {
  let currentKey = dateKey();
  const check = () => {
    const nextKey = dateKey();
    if (nextKey === currentKey) return;
    currentKey = nextKey;
    renderAll();
    window.dispatchEvent(new Event('ascend:update'));
  };
  window.setInterval(check, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
}

function setupServiceWorker() {
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}

renderProfileQuestions();
setupNavigation();
setupViews();
setupDock();
setupTabs();
setupProfileForm();
setupReset();
setupInstall();
setupDataTools();
setupWelcome();
setupDayRollover();
renderAll();
document.body.dataset.theme = 'home';
reveal(document.getElementById('screen-home'));
setupServiceWorker();
