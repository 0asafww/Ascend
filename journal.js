const JOURNEY_HABITS = ['Her sabah SPF', 'Günde 2 L su', 'Akşam yüz temizliği', '7,5 saat uyku', 'Günde 20 dk yürüyüş', '5 dk duruş', 'Haftada 2 kuvvet', 'Saç bakım günü', 'Tırnak ve kaş düzeni', 'Kombini akşamdan hazırla', 'Her gün bir sohbet aç', 'Ekransız son 30 dk', 'Favori rutinini sabitle'];
const PHOTO_PATTERN = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
const journalPanels = ['skin', 'hair', 'outfit', 'scent', 'sleep', 'journey'];

const readList = (key) => (Array.isArray(state[key]) ? state[key] : []);
const daysSince = (day) => Math.max(0, Math.round((new Date(`${dateKey()}T00:00`) - new Date(`${day}T00:00`)) / 86400000));
const shortDay = (day) => new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short' }).format(new Date(`${day}T00:00`));
const removeButton = (key, index) => `<button type="button" class="edit-remove" data-remove="${key}" data-index="${index}" aria-label="Kaydı sil">×</button>`;
const photoTag = (photo) => (PHOTO_PATTERN.test(photo || '') ? `<img src="${photo}" alt="">` : '<span class="photo-empty"></span>');
const card = (title, chip, body) => `<article class="card"><div class="card-head"><h2>${title}</h2>${chip ? `<span class="chip">${chip}</span>` : ''}</div>${body}</article>`;
const empty = (text) => `<p class="fine">${text}</p>`;

function shrinkPhoto(file) {
  return new Promise((resolve) => {
    if (!file || !file.size) return resolve('');
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 560 / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.72));
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      showToast('Fotoğraf okunamadı.');
      resolve('');
    };
    image.src = url;
  });
}

const journalViews = {
  skin() {
    const trials = readList('trials');
    const log = readList('skinLog');
    const rows = trials.map((item, index) => {
      const days = daysSince(item.start);
      return `<div class="log-row"><div><strong>${escapeText(item.name)}</strong><small>${days < 28 ? `Deneme: ${days}/28 gün` : 'Deneme bitti'}</small><i class="meter"><em style="width:${Math.min(100, (days / 28) * 100)}%"></em></i></div>${removeButton('trials', index)}</div>`;
    }).join('');
    return card('Ürün denemesi', '28 gün', `${rows || empty('Aynı anda tek yeni ürün dene.')}<form class="log-form" data-form="trial"><input name="name" placeholder="Yeni ürün" maxlength="50" required><button class="ghost-button">Başlat</button></form>`)
      + card('Cilt günlüğü', 'Bugün', `<form class="log-form is-stack" data-form="skin"><div class="choice-grid">${['Sakin', 'Sivilce', 'Kızarıklık', 'Kuruluk', 'Yağlanma'].map((tag) => `<label class="choice"><input type="checkbox" name="tag" value="${tag}">${tag}</label>`).join('')}</div><input name="note" placeholder="Not (isteğe bağlı)" maxlength="120"><button class="primary-button">Bugünü kaydet</button></form>${log.slice(0, 14).map((item, index) => `<div class="log-row"><div><strong>${shortDay(item.date)} · ${escapeText((item.tags || []).join(', ') || 'Not')}</strong><small>${escapeText(item.note || '')}</small></div>${removeButton('skinLog', index)}</div>`).join('')}`);
  },
  hair() {
    const cuts = readList('cuts');
    const weeks = Number(state.cutWeeks) || 3;
    const age = cuts[0] ? daysSince(cuts[0].date) : null;
    const status = age === null ? 'Kesim ekle' : age >= weeks * 7 ? 'Taper zamanı' : `${weeks * 7 - age} gün sonra`;
    return card('Saç kesimi', status, `<label class="inline-field">Kaç haftada bir?<select data-setting="cutWeeks">${[2, 3, 4, 5, 6].map((n) => `<option value="${n}"${n === weeks ? ' selected' : ''}>${n} hafta</option>`).join('')}</select></label>
      <form class="log-form is-stack" data-form="cut"><input type="date" name="date" value="${dateKey()}" max="${dateKey()}" required><input name="note" placeholder="Kuaföre not: yanlar, üst, geçiş" maxlength="160"><input type="file" name="photo" accept="image/*"><button class="primary-button">Kesimi ekle</button></form>`)
      + `<div class="photo-grid">${cuts.map((item, index) => `<figure class="card">${photoTag(item.photo)}<figcaption><strong>${shortDay(item.date)}</strong><small>${escapeText(item.note || '')}</small></figcaption>${removeButton('cuts', index)}</figure>`).join('')}</div>`;
  },
  outfit() {
    const outfits = readList('outfits');
    return card('Kombin dolabı', `${outfits.length}/24`, `<form class="log-form is-stack" data-form="outfit"><input name="name" placeholder="Kombin adı" maxlength="40" required><input type="file" name="photo" accept="image/*" required><button class="primary-button">Kombin ekle</button></form>`)
      + `<div class="photo-grid">${outfits.map((item, index) => `<figure class="card">${photoTag(item.photo)}<figcaption><strong>${escapeText(item.name)}</strong><small>${item.worn ? `Son: ${shortDay(item.worn)}` : 'Henüz giyilmedi'}</small><button type="button" class="ghost-button" data-wear="outfits" data-index="${index}">Bugün giydim</button></figcaption>${removeButton('outfits', index)}</figure>`).join('')}</div>`;
  },
  scent() {
    const scents = Array.isArray(state.scents) ? state.scents : [{ name: 'Sante', worn: '' }, { name: 'Vellei Original', worn: '' }];
    const next = [...scents].sort((a, b) => String(a.worn).localeCompare(String(b.worn)))[0];
    return (next ? card('Bugünün kokusu', 'Sırada', `<p class="big-pick">${escapeText(next.name)}</p>`) : '')
      + card('Parfümlerin', '', `${scents.map((item, index) => `<div class="log-row"><div><strong>${escapeText(item.name)}</strong><small>${item.worn ? `Son: ${shortDay(item.worn)}` : 'Henüz kaydı yok'}</small></div><button type="button" class="ghost-button" data-wear="scents" data-index="${index}">Sıktım</button>${removeButton('scents', index)}</div>`).join('')}<form class="log-form" data-form="scent"><input name="name" placeholder="Yeni parfüm" maxlength="40" required><button class="ghost-button">Ekle</button></form>`);
  },
  sleep() {
    const log = state.sleepByDate && typeof state.sleepByDate === 'object' ? state.sleepByDate : {};
    const now = new Date();
    const week = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index);
      return { label: new Intl.DateTimeFormat('tr-TR', { weekday: 'short' }).format(date), hours: Number(log[dateKey(date)]?.hours) || 0 };
    });
    const logged = week.filter((day) => day.hours);
    const average = logged.length ? (logged.reduce((sum, day) => sum + day.hours, 0) / logged.length).toFixed(1) : '—';
    const today = log[dateKey()] || {};
    return card('Uyku', `ort. ${average} saat`, `<div class="bars" style="--count:7">${week.map((day) => `<div class="bar"><b>${day.hours || ''}</b><span><i style="height:${Math.min(100, (day.hours / 10) * 100)}%"></i></span><small>${day.label}</small></div>`).join('')}</div>`)
      + card('Dün gece', '', `<form class="log-form" data-form="sleep"><label>Yattım<input type="time" name="bed" value="${/^\d{2}:\d{2}$/.test(today.bed) ? today.bed : '23:30'}" required></label><label>Kalktım<input type="time" name="wake" value="${/^\d{2}:\d{2}$/.test(today.wake) ? today.wake : '07:30'}" required></label><button class="ghost-button">Kaydet</button></form>`);
  },
  journey() {
    const journey = state.journey;
    if (!journey) return card('90 günlük yolculuk', '13 hafta', `<p class="fine">Her hafta tek yeni alışkanlık. Her gün bir kez işaretle.</p><button type="button" class="primary-button" data-journey="start">Yolculuğu başlat</button>`);
    const day = Math.min(90, daysSince(journey.start) + 1);
    const week = Math.min(12, Math.floor((day - 1) / 7));
    const marked = journey.days.includes(dateKey());
    const finished = daysSince(journey.start) >= 90;
    return card(finished ? 'Yolculuk tamam' : `Gün ${day}`, `${journey.days.length} işaret`, `<p class="big-pick">${finished ? `90 günde ${journey.days.length} gün sahadaydın.` : JOURNEY_HABITS[week]}</p>
      <i class="meter"><em style="width:${(day / 90) * 100}%"></em></i>
      ${finished ? '' : `<button type="button" class="primary-button" data-journey="mark">${marked ? 'Bugün tamam ✓' : 'Bugün yaptım'}</button>`}
      <div class="dots">${Array.from({ length: 90 }, (_, index) => {
        const date = new Date(`${journey.start}T00:00`);
        date.setDate(date.getDate() + index);
        return `<i class="${journey.days.includes(dateKey(date)) ? 'is-on' : ''}"></i>`;
      }).join('')}</div>`)
      + card('Haftalar', '', `${JOURNEY_HABITS.map((habit, index) => `<div class="log-row${index === week && !finished ? ' is-now' : ''}"><div><strong>${index + 1}. ${habit}</strong></div></div>`).join('')}<button type="button" class="ghost-button" data-journey="reset">Sıfırla</button>`);
  }
};

function renderJournal(only) {
  (only ? [only] : journalPanels).forEach((key) => {
    document.querySelector(`[data-group="journal"][data-panel="${key}"]`).innerHTML = journalViews[key]();
  });
}

function persist(key, value, panel) {
  const before = state[key];
  state[key] = value;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    state[key] = before;
    showToast('Yer kalmadı. Eski fotoğraflardan sil.');
    return false;
  }
  saveState();
  renderJournal(panel);
  return true;
}

async function submitJournal(form) {
  const data = new FormData(form);
  const text = (name) => String(data.get(name) || '').trim();
  const kind = form.dataset.form;
  if (kind === 'trial') {
    const active = readList('trials').find((item) => daysSince(item.start) < 28);
    if (active && !window.confirm(`“${active.name}” denemesi sürüyor. İki yeni ürün birden olursa hangisinin etki ettiğini anlayamazsın. Yine de ekle?`)) return;
    persist('trials', [{ name: text('name'), start: dateKey() }, ...readList('trials')], 'skin');
  }
  if (kind === 'skin') {
    const entry = { date: dateKey(), tags: data.getAll('tag'), note: text('note') };
    if (!entry.tags.length && !entry.note) return showToast('Bir şey seç ya da not yaz.');
    persist('skinLog', [entry, ...readList('skinLog').filter((item) => item.date !== entry.date)].slice(0, 120), 'skin');
  }
  if (kind === 'cut') {
    const entry = { date: text('date'), note: text('note'), photo: await shrinkPhoto(data.get('photo')) };
    persist('cuts', [entry, ...readList('cuts')].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8), 'hair');
  }
  if (kind === 'outfit') {
    if (readList('outfits').length >= 24) return showToast('En fazla 24 kombin.');
    const photo = await shrinkPhoto(data.get('photo'));
    if (photo) persist('outfits', [{ name: text('name'), photo, worn: '' }, ...readList('outfits')], 'outfit');
  }
  if (kind === 'scent') {
    const scents = Array.isArray(state.scents) ? state.scents : [{ name: 'Sante', worn: '' }, { name: 'Vellei Original', worn: '' }];
    persist('scents', [...scents, { name: text('name'), worn: '' }], 'scent');
  }
  if (kind === 'sleep') {
    const minutes = (value) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
    const bed = text('bed');
    const wake = text('wake');
    const hours = Math.round(((minutes(wake) - minutes(bed) + 1440) % 1440) / 6) / 10;
    persist('sleepByDate', { ...(state.sleepByDate || {}), [dateKey()]: { bed, wake, hours } }, 'sleep');
    showToast(`${hours} saat kaydedildi.`);
  }
}

function setupJournal() {
  const screen = document.getElementById('screen-journal');
  screen.addEventListener('submit', (event) => {
    event.preventDefault();
    submitJournal(event.target);
  });
  screen.addEventListener('change', (event) => {
    if (event.target.dataset.setting) persist(event.target.dataset.setting, Number(event.target.value), 'hair');
  });
  screen.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove], [data-wear], [data-journey]');
    if (!button) return;
    const panel = button.closest('[data-panel]').dataset.panel;
    const defaults = [{ name: 'Sante', worn: '' }, { name: 'Vellei Original', worn: '' }];
    const listOf = (key) => (key === 'scents' && !Array.isArray(state.scents) ? defaults : readList(key));
    const index = Number(button.dataset.index);
    if (button.dataset.remove) {
      if (!window.confirm('Bu kayıt silinsin mi?')) return;
      persist(button.dataset.remove, listOf(button.dataset.remove).filter((_, i) => i !== index), panel);
    } else if (button.dataset.wear) {
      persist(button.dataset.wear, listOf(button.dataset.wear).map((item, i) => (i === index ? { ...item, worn: dateKey() } : item)), panel);
    } else if (button.dataset.journey === 'start') {
      persist('journey', { start: dateKey(), days: [] }, panel);
    } else if (button.dataset.journey === 'mark') {
      const days = state.journey.days.includes(dateKey()) ? state.journey.days.filter((day) => day !== dateKey()) : [...state.journey.days, dateKey()];
      persist('journey', { ...state.journey, days }, panel);
    } else if (window.confirm('Yolculuk sıfırlansın mı?')) {
      persist('journey', null, panel);
    }
  });
  document.querySelectorAll('[data-screen="journal"]').forEach((button) => button.addEventListener('click', () => renderJournal()));
  renderJournal();
}

function showRankUp(from, to) {
  if (document.querySelector('.ascended')) return window.setTimeout(() => showRankUp(from, to), 800);
  const layer = document.createElement('div');
  layer.className = 'ascended rankup';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', 'Rank atladın');
  layer.innerHTML = `<div class="ascended-copy"><span>RANK ATLADIN</span><div class="rank-card"><div><small>ÖNCEKİ</small><b>${from}</b></div><div><small>YENİ RANK</small><b>${to}</b><em>${state.xp} XP</em></div></div><button type="button" class="primary-button">Devam et</button></div>`;
  document.body.appendChild(layer);
  layer.querySelector('button').onclick = () => layer.remove();
  layer.querySelector('button').focus();
}

function setupRankUp() {
  const check = () => {
    const index = ranks.indexOf(getCurrentRank().current);
    if (state.seenRank === index) return;
    const previous = state.seenRank;
    state.seenRank = index;
    saveState();
    if (Number.isInteger(previous) && index > previous) showRankUp(ranks[previous].name, ranks[index].name);
  };
  window.addEventListener('ascend:update', check);
  check();
}

function setupMode() {
  const button = document.getElementById('mode-button');
  const apply = (mode) => {
    document.documentElement.dataset.mode = mode;
    button.setAttribute('aria-pressed', String(mode === 'light'));
    document.querySelector('meta[name="theme-color"]').content = mode === 'light' ? '#f3f5f9' : '#090d14';
  };
  let saved = null;
  try {
    saved = localStorage.getItem('ascend-mode');
  } catch {}
  apply(saved === 'light' ? 'light' : 'dark');
  button.onclick = () => {
    const mode = document.documentElement.dataset.mode === 'light' ? 'dark' : 'light';
    apply(mode);
    try {
      localStorage.setItem('ascend-mode', mode);
    } catch {}
  };
}

function setupSwipe() {
  const main = document.getElementById('main-content');
  let start = null;
  main.addEventListener('touchstart', (event) => {
    const blocked = event.touches.length > 1 || event.target.closest('input, textarea, select, .filter-row, .academy-tracker-list, .tracker-chips, .badges, .tabs');
    start = blocked ? null : { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  main.addEventListener('touchend', (event) => {
    if (!start) return;
    const x = event.changedTouches[0].clientX - start.x;
    const y = event.changedTouches[0].clientY - start.y;
    start = null;
    if (Math.abs(x) < 70 || Math.abs(x) < Math.abs(y) * 2) return;
    const screen = document.querySelector('.screen:not([hidden])');
    const buttons = [...screen.querySelectorAll('[data-tabs] [data-tab], .segmented [data-view]')];
    const current = buttons.findIndex((button) => button.getAttribute('aria-pressed') === 'true');
    const next = buttons[current + (x < 0 ? 1 : -1)];
    if (current >= 0 && next && next.offsetParent) {
      next.click();
      next.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  }, { passive: true });
}

function setupPolish() {
  document.querySelectorAll('.plan-card').forEach((item) => {
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    item.setAttribute('aria-expanded', 'false');
    const toggle = () => item.setAttribute('aria-expanded', String(item.classList.toggle('is-open')));
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });
  document.getElementById('tracker-root').addEventListener('click', (event) => {
    const label = event.target.closest('.tracker-month-label');
    if (!label) return;
    const index = [...document.querySelectorAll('.tracker-month-label')].indexOf(label);
    document.querySelectorAll('.tracker-chip')[index + 1]?.click();
  });
}

setupMode();
setupJournal();
setupRankUp();
setupSwipe();
setupPolish();
