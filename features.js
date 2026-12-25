const defaultQuests = quests.map((quest) => ({ ...quest }));
const questIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

const escapeText = (value) => String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

function syncQuests() {
  const custom = Array.isArray(state.customQuests) ? state.customQuests : [];
  const list = custom
    .filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string' && item.title.trim())
    .map((item) => {
      const base = defaultQuests.find((quest) => quest.id === item.id);
      const title = escapeText(item.title.trim().slice(0, 60));
      const time = /^\d{2}:\d{2}$/.test(item.time) ? item.time : '12:00';
      return base && base.title === item.title ? { ...base, time } : { id: escapeText(item.id), time, title, detail: '', xp: 15, icon: questIcon };
    })
    .sort((a, b) => a.time.localeCompare(b.time));
  quests.splice(0, quests.length, ...(list.length ? list : defaultQuests));
}

function openSheet(id, title, body) {
  let dialog = document.getElementById(id);
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.id = id;
    dialog.className = 'sheet';
    document.body.appendChild(dialog);
  }
  dialog.innerHTML = `<form method="dialog"><button class="dialog-close" aria-label="Kapat">×</button></form><h2>${title}</h2>${body}`;
  if (!dialog.open) dialog.showModal();
  return dialog;
}

function openEditor() {
  const row = (quest) => `<div class="edit-row" data-id="${quest.id}">
    <input type="time" value="${quest.time}" aria-label="Saat">
    <input type="text" value="${quest.title}" maxlength="60" aria-label="Görev adı">
    <button type="button" class="edit-remove" aria-label="Görevi sil">×</button>
  </div>`;
  const dialog = openSheet('editor-sheet', 'Görevlerin', `<div class="edit-list">${quests.map(row).join('')}</div>
    <div class="dialog-actions"><button type="button" class="ghost-button" data-act="add">Görev ekle</button><button type="button" class="ghost-button" data-act="reset">Varsayılana dön</button></div>
    <button type="button" class="primary-button" data-act="save">Kaydet</button>`);
  const list = dialog.querySelector('.edit-list');
  list.onclick = (event) => {
    if (event.target.closest('.edit-remove') && list.children.length > 1) event.target.closest('.edit-row').remove();
  };
  const commit = (next) => {
    state.customQuests = next;
    syncQuests();
    const today = dateKey();
    const done = (state.completedByDate[today] || []).filter((id) => quests.some((quest) => quest.id === id));
    if (state.completedByDate[today]) {
      state.completedByDate[today] = done;
      state.activityByDate[today] = { completed: done.length, xp: quests.filter((quest) => done.includes(quest.id)).reduce((sum, quest) => sum + quest.xp, 0) };
    }
    saveState();
    renderAll();
    dialog.close();
    showToast('Görevler güncellendi.');
  };
  dialog.querySelector('[data-act="add"]').onclick = () => {
    if (list.children.length >= 12) return showToast('En fazla 12 görev.');
    list.insertAdjacentHTML('beforeend', row({ id: `q${Date.now()}`, time: '12:00', title: '' }));
    list.lastElementChild.querySelector('input[type="text"]').focus();
  };
  dialog.querySelector('[data-act="reset"]').onclick = () => commit(null);
  dialog.querySelector('[data-act="save"]').onclick = () => {
    const next = [...list.children].map((node) => ({
      id: node.dataset.id,
      time: node.querySelector('input[type="time"]').value,
      title: node.querySelector('input[type="text"]').value.trim()
    })).filter((item) => item.title);
    if (!next.length) return showToast('En az bir görev gerekli.');
    commit(next);
  };
}

const boxingCombos = ['Jab · Cross', 'Jab · Jab · Cross', 'Jab · Cross · Hook', 'Cross · Hook · Cross', 'Jab · Uppercut · Hook', 'Serbest: kalçadan döndür'];

const timerPresets = {
  box: { name: 'Shadow boxing', phases: boxingCombos.flatMap((combo, index) => [{ label: `Raund ${index + 1}: ${combo}`, seconds: 120 }, ...(index < boxingCombos.length - 1 ? [{ label: 'Dinlen', seconds: 30 }] : [])]) },
  walk: { name: 'Yürüyüş', phases: [{ label: 'Tempolu yürü', seconds: 1200 }] },
  face: { name: 'Yüz masajı', phases: [{ label: 'Hafif dokun', seconds: 120 }] },
  posture: { name: 'Duruş', phases: [{ label: 'Chin tuck ve göğüs açma', seconds: 60 }] }
};

function openTimer() {
  const dialog = openSheet('timer-sheet', 'Odak sayacı', `<div class="preset-row">${Object.entries(timerPresets).map(([key, preset]) => `<button type="button" class="ghost-button" data-preset="${key}">${preset.name}</button>`).join('')}</div>
    <div class="timer-ring"><div><strong>00:00</strong><span>Bir sayaç seç</span></div></div>
    <button type="button" class="primary-button" data-act="toggle" disabled>Başlat</button>`);
  const ring = dialog.querySelector('.timer-ring');
  const clock = ring.querySelector('strong');
  const label = ring.querySelector('span');
  const toggle = dialog.querySelector('[data-act="toggle"]');
  let preset = null;
  let phase = 0;
  let left = 0;
  let end = 0;
  let ticker = null;
  let audio = null;
  let lock = null;
  const beep = () => {
    if (navigator.vibrate) navigator.vibrate(200);
    if (!audio) return;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.5);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.5);
  };
  const draw = () => {
    const total = preset.phases[phase].seconds;
    clock.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    label.textContent = preset.phases[phase].label;
    ring.style.setProperty('--value', ((total - left) / total) * 100);
  };
  const pause = () => {
    window.clearInterval(ticker);
    ticker = null;
    toggle.textContent = 'Devam';
    if (lock) lock.release().catch(() => {});
    lock = null;
  };
  const tick = () => {
    left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    if (!left) {
      beep();
      if (phase === preset.phases.length - 1) {
        pause();
        draw();
        label.textContent = 'Bitti. Eline sağlık.';
        toggle.disabled = true;
        return;
      }
      phase += 1;
      left = preset.phases[phase].seconds;
      end = Date.now() + left * 1000;
    }
    draw();
  };
  dialog.querySelectorAll('[data-preset]').forEach((button) => {
    button.onclick = () => {
      pause();
      preset = timerPresets[button.dataset.preset];
      phase = 0;
      left = preset.phases[0].seconds;
      toggle.disabled = false;
      toggle.textContent = 'Başlat';
      draw();
    };
  });
  toggle.onclick = () => {
    if (ticker) return pause();
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!audio && Audio) audio = new Audio();
    end = Date.now() + left * 1000;
    ticker = window.setInterval(tick, 250);
    toggle.textContent = 'Duraklat';
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then((value) => { lock = value; }).catch(() => {});
  };
  dialog.onclose = () => {
    pause();
    if (audio) audio.close();
    audio = null;
  };
}

function showAscended() {
  const layer = document.createElement('div');
  layer.className = 'ascended';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-label', 'Günün tamamlandı');
  layer.innerHTML = `<div class="ascended-copy"><span>GÜN TAMAM</span><strong>Ascended</strong><p>${state.streak} gün seri · ${state.xp} XP</p><button type="button" class="primary-button">Devam et</button></div>`;
  document.body.appendChild(layer);
  layer.querySelector('button').onclick = () => layer.remove();
  layer.querySelector('button').focus();
  if (navigator.vibrate) navigator.vibrate([80, 60, 160]);
  if (!window.gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.gsap.from(layer, { autoAlpha: 0, duration: 0.3 });
  window.gsap.from('.ascended-copy > *', { y: 30, scale: 0.9, autoAlpha: 0, stagger: 0.12, ease: 'back.out(1.8)', clearProps: 'all' });
  Array.from({ length: 70 }).forEach((_, index) => {
    const bit = document.createElement('i');
    bit.style.background = ['#ffe3a1', '#a8dcff', '#c9bcff', '#ffb067', '#ffffff'][index % 5];
    layer.appendChild(bit);
    const angle = Math.random() * Math.PI * 2;
    const reach = 120 + Math.random() * 280;
    window.gsap.to(bit, { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach + 200, rotation: Math.random() * 720, autoAlpha: 0, duration: 1.4 + Math.random(), ease: 'power3.out', onComplete: () => bit.remove() });
  });
}

function renderExtras() {
  const stat = document.querySelector('.stat-yellow');
  stat.dataset.flame = state.streak >= 30 ? 'blue' : state.streak >= 7 ? 'orange' : state.streak >= 3 ? 'spark' : 'none';
  const now = new Date();
  const sum = (offset) => Array.from({ length: 7 }, (_, index) => dateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - index - offset)))
    .reduce((total, key) => {
      const count = Number(state.activityByDate[key]?.completed || 0);
      const water = (state.waterLogByDate[key] || []).reduce((a, b) => a + b, 0);
      return { tasks: total.tasks + count, days: total.days + (count ? 1 : 0), routine: total.routine + (state.routineByDate[key] || []).length, water: total.water + water };
    }, { tasks: 0, days: 0, routine: 0, water: 0 });
  const week = sum(0);
  const diff = week.tasks - sum(7).tasks;
  document.getElementById('week-summary').innerHTML = `<div class="card-head"><h2>Son 7 gün</h2><span class="chip">${diff >= 0 ? '+' : ''}${diff} görev</span></div>
    <div class="summary-grid"><span><b>${week.tasks}</b>görev</span><span><b>${week.days}/7</b>aktif gün</span><span><b>${week.routine}</b>rutin adımı</span><span><b>${(week.water / 1000).toFixed(1)} L</b>su</span></div>`;
}

function renderProducts() {
  const box = document.getElementById('product-tracker-list');
  const items = Array.isArray(state.openedProducts) ? state.openedProducts : [];
  const today = new Date(`${dateKey()}T00:00`);
  box.innerHTML = items.map((item, index) => {
    const days = Math.max(0, Math.round((today - new Date(`${item.opened}T00:00`)) / 86400000));
    const left = item.lasts - days;
    return `<div class="product-row${left <= 7 ? ' is-low' : ''}"><div><strong>${escapeText(item.name)}</strong><small>${days} gündür açık · ${left > 0 ? `yaklaşık ${left} gün kaldı` : 'bitmiş olabilir'}</small></div><button type="button" data-index="${index}" aria-label="Ürünü kaldır">×</button></div>`;
  }).join('') || '<p class="fine">Açtığın ürünü ekle, bitmeye yakın burada uyarır.</p>';
  box.querySelectorAll('[data-index]').forEach((button) => {
    button.onclick = () => {
      state.openedProducts = items.filter((_, index) => index !== Number(button.dataset.index));
      saveState();
      renderProducts();
    };
  });
}

function setupFeatures() {
  document.querySelector('.tasks').insertAdjacentHTML('beforeend', '<div class="task-tools"><button type="button" class="ghost-button" id="edit-tasks">Düzenle</button><button type="button" class="ghost-button" id="open-timer">Odak sayacı</button></div>');
  document.querySelector('.heat').insertAdjacentHTML('beforebegin', '<article class="card summary" id="week-summary"></article>');
  document.querySelector('[data-panel="shelf"]').insertAdjacentHTML('afterbegin', `<article class="card"><div class="card-head"><h2>Açık ürünler</h2></div><div id="product-tracker-list"></div>
    <form class="product-form" id="product-form"><input type="text" name="name" placeholder="Ürün adı" maxlength="50" required aria-label="Ürün adı"><input type="number" name="lasts" placeholder="Kaç gün gider?" min="1" max="730" required aria-label="Tahmini kaç gün gider"><button class="ghost-button">Ekle</button></form></article>`);
  document.getElementById('edit-tasks').onclick = openEditor;
  document.getElementById('open-timer').onclick = openTimer;
  document.getElementById('product-form').onsubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    state.openedProducts = [...(state.openedProducts || []), { name: String(data.get('name')).trim(), lasts: Number(data.get('lasts')), opened: dateKey() }];
    saveState();
    event.target.reset();
    renderProducts();
  };
  window.addEventListener('ascend:update', () => {
    syncQuests();
    renderExtras();
    renderProducts();
    const today = dateKey();
    const done = getTodayDone();
    if (state.ascendedDate !== today && quests.every((quest) => done.has(quest.id))) {
      state.ascendedDate = today;
      saveState();
      showAscended();
    }
  });
  syncQuests();
  state.streak = computeStreak();
  renderAll();
  renderExtras();
  renderProducts();
}

setupFeatures();
