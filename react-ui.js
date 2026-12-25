
const { useEffect, useReducer, useState } = React;
const html = htm.bind(React.createElement);

function useAscendStore() {
  const [, force] = useReducer((n) => n + 1, 0);
  useEffect(() => {
    const onChange = () => force();
    window.addEventListener('ascend:update', onChange);
    return () => window.removeEventListener('ascend:update', onChange);
  }, []);
}

const guideHooks = {
  'lm-core': 'Önce temel. Pahalı ürün değil, düzenli bakım.',
  'lm-skin': 'Cilt, yüzünün en büyük yüzeyi. Onu es geçme.',
  'lm-jaw': 'Çene çizgisini genetik belirler; duruş hemen fark edilir.',
  'lm-hair': 'Yanlış kesim en iyi özelliği gölgede bırakır.',
  'lm-sleep': 'Göz altı gölgesi çoğunlukla dünkü uykunun izi.',
  'lm-details': 'Kaş, dudak, sakal, diş: küçük detaylar, büyük izlenim.',
  'lm-scent': 'Koku terden gelir; parfüm üstünü örter.',
  'ex-posture': 'Duruşunu 5 dakikada topla; herkes fark eder.',
  'ex-strength': 'Haftada 2–3 kısa seans, saatlerce spordan iyi.',
  'ex-walk': 'En kolay yürüyüş; en zor bahaneyi bul.',
  'ex-face': 'Yüz kaslarını zorlamak değil, gevşetmek yeter.',
  'ex-mobility': 'Gerginliği 5 dakikada bırak.',
  'dr-face': 'Sabah şişliğine iki dakikalık hafif eller.',
  'dr-guasha': 'Sert bastırma; morarma yaparsın.',
  'dr-neck': 'Masa başı boynu birkaç dakikada yumuşat.',
  'dr-scalp': 'Saç derisi de gerginlik biriktirir.',
  'dr-cold': 'Şişliğe soğuk; kalıcı çözüm değil.',
  'ap-confidence': 'Güven duruşla başlar; kanıtlamakla değil.',
  'ap-body': 'Söylediğinden fazlasını bedenin anlatır.',
  'ap-voice': 'Ton ve hız, kelimelerden önce gelir.',
  'ap-groom': 'Bakım, appeal’ın en hızlı yolu.',
  'ap-style': 'Bedene uyan tişört, pahalı ceketten iyi.',
  'ap-curious': 'Merak, konuşmayı canlı tutar.',
  'ap-humor': 'Kendinle gülebilmek, özgüvenin en hızlı hâli.',
  'tk-open': 'İlk cümle mükemmel olmak zorunda değil.',
  'tk-listen': 'Dinlemek, konuşmaktan daha çekici.',
  'tk-compliment': 'İltifat çabaya gelir, yüze değil.',
  'tk-flirt': 'Flört karşılıklı; sinyali oku, üsteleme.',
  'tk-text': 'Mesajda tempo, romandan iyi.',
  'tk-like': '“Kızlar şunu sever” yok; kişiyi tanı.',
  'tk-rejection': 'Reddedilmek normal; nasıl karşıladığın önemli.',
  'st-fit': 'Beden doğruysa ucuz kıyafet de pahalı durur.',
  'st-color': 'Yanlış renk, iyi yüzü yorgun gösterir.',
  'st-capsule': 'Az parça, çok kombin.',
  'st-groom': 'Kıyafet bitmez; saç, sakal ve tırnak da işin parçası.',
  'st-shop': 'Listeyle çık; dolap rahat etsin.'
};

const ACADEMY_TONES = {
  mentality: 'lav',
  communication: 'blue',
  social: 'mint',
  intelligence: 'peach',
  character: 'orange',
  habits: 'teal',
  grooming: 'orange',
  style: 'rose'
};

function AcademyTracker() {
  useAscendStore();
  const total = academyTracks.length;
  const completed = academyTracks.filter((track) => state.academyPassed[track.id]).length;
  const percent = Math.round((completed / total) * 100);

  const openTrack = (trackId) => {
    navigate('academy');
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('ascend:open-track', { detail: trackId }));
    }, 80);
  };

  return html`
    <article className="academy-tracker glass" aria-labelledby="academy-tracker-title">
      <div className="academy-tracker-head">
        <div><span className="eyebrow muted">AKADEMİ TAKİBİ</span><h2 id="academy-tracker-title">Eğitim ilerlemen</h2></div>
        <span className="academy-tracker-count">${completed}/${total}</span>
      </div>
      <div className="academy-tracker-bar" aria-hidden="true"><i style=${{ width: `${percent}%` }}></i></div>
      <div className="academy-tracker-list">
        ${academyTracks.map((track, index) => {
          const isDone = !!state.academyPassed[track.id];
          return html`
            <button key=${track.id} type="button" className=${`academy-tracker-row${isDone ? ' is-done' : ''}`} onClick=${() => openTrack(track.id)}>
              <span className="academy-tracker-dot" aria-hidden="true">
                ${isDone ? html`<svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>` : String(index + 1).padStart(2, '0')}
              </span>
              <span className="academy-tracker-name">${track.title}</span>
              <span className="academy-tracker-status">${isDone ? 'Tamamlandı' : 'Başlanmadı'}</span>
            </button>`;
        })}
      </div>
      <p className="academy-tracker-foot">Kısa testi geçince burada güncellenir. Eğitimler Akademi sekmesinde; her birinde konu anlatımı, gerçek hayat örnekleri, uygulama egzersizi ve kısa test var.</p>
    </article>
  `;
}

function TrackDetail({ track, completed, exercise, onExercise, onComplete, onBack }) {
  const [answers, setAnswers] = useState([]);
  const allCorrect = track.quiz.every((question, index) => answers[index] === question.answer);
  const correctCount = track.quiz.filter((question, index) => answers[index] === question.answer).length;

  useEffect(() => {
    if (allCorrect && !completed) onComplete(track.id);
  }, [allCorrect, completed, onComplete, track.id]);

  const chooseAnswer = (questionIndex, optionIndex) => {
    setAnswers((previous) => {
      const next = [...previous];
      next[questionIndex] = optionIndex;
      return next;
    });
  };

  const tone = ACADEMY_TONES[track.id] || 'lav';
  const isFinished = completed || allCorrect;
  const eyebrow = `AKADEMİ · ${track.title.toUpperCase()}`;

  return html`
    <div className=${`academy-detail tone-${tone}`}>
      <button type="button" className="academy-back" onClick=${onBack}>← Tüm eğitimler</button>
      <header className="academy-detail-head">
        <div className="academy-detail-top">
          <div>
            <span className="academy-detail-kicker">${eyebrow}</span>
            <h1>${track.title}</h1>
          </div>
          <span className=${`academy-done-pill${isFinished ? ' is-done' : ''}`}>${isFinished ? 'Tamamlandı' : 'Devam ediyor'}</span>
        </div>
        <p>${track.intro}</p>
      </header>

      <section className="academy-section" aria-labelledby="academy-lesson-label">
        <span className="academy-section-label" id="academy-lesson-label">01 · KONU ANLATIMI</span>
        ${track.lesson.paragraphs.map((paragraph, index) => html`<p key=${index}>${paragraph}</p>`)}
        <ul className="academy-points">
          ${track.lesson.points.map((point) => html`<li key=${point}>${point}</li>`)}
        </ul>
      </section>

      <section className="academy-section" aria-labelledby="academy-examples-label">
        <span className="academy-section-label" id="academy-examples-label">02 · GERÇEK HAYAT ÖRNEKLERİ</span>
        ${track.examples.map((example) => html`
          <div className="academy-example" key=${example.title}>
            <strong>${example.title}</strong>
            <p>${example.text}</p>
          </div>
        `)}
      </section>

      <section className="academy-section" aria-labelledby="academy-exercise-label">
        <span className="academy-section-label" id="academy-exercise-label">03 · UYGULAMA EGZERSİZİ</span>
        <p className="academy-exercise-prompt">${track.exercise.prompt}</p>
        <p className="academy-exercise-hint">${track.exercise.hint}</p>
        <label className="academy-textarea-label" htmlFor=${`academy-exercise-${track.id}`}>Egzersiz notun</label>
        <textarea
          id=${`academy-exercise-${track.id}`}
          className="academy-textarea"
          value=${exercise}
          placeholder=${track.exercise.placeholder}
          onChange=${(event) => onExercise(event.target.value)}
        ></textarea>
        <p className="academy-saved">${exercise.trim() ? 'Egzersiz notun bu cihazda saklanıyor.' : 'Yazdıkların yalnızca bu cihazda kalır.'}</p>
      </section>

      <section className="academy-section" aria-labelledby="academy-quiz-label">
        <div className="academy-quiz-head">
          <span className="academy-section-label" id="academy-quiz-label">04 · KISA TEST</span>
          <span className="academy-quiz-count">${correctCount}/${track.quiz.length} doğru</span>
        </div>
        ${track.quiz.map((question, questionIndex) => {
          const selected = answers[questionIndex];
          const answered = selected !== undefined;
          const isCorrect = selected === question.answer;
          return html`
            <div className="academy-question" key=${question.question}>
              <h4><span className="academy-question-num">${String(questionIndex + 1).padStart(2, '0')}</span>${question.question}</h4>
              <div className="academy-options">
                ${question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const showCorrect = answered && optionIndex === question.answer;
                  const classes = ['academy-option'];
                  if (showCorrect) classes.push('is-correct');
                  if (isSelected && !isCorrect) classes.push('is-wrong');
                  return html`
                    <button
                      key=${option}
                      type="button"
                      className=${classes.join(' ')}
                      aria-pressed=${isSelected}
                      disabled=${isCorrect}
                      onClick=${() => chooseAnswer(questionIndex, optionIndex)}
                    >
                      <span className="academy-option-num" aria-hidden="true">${String(optionIndex + 1).padStart(2, '0')}</span>
                      <span>${option}</span>
                    </button>`;
                })}
              </div>
              ${answered ? html`<p className=${`academy-feedback${isCorrect ? ' is-correct' : ' is-wrong'}`}>${isCorrect ? 'Doğru. ' : 'Tekrar dene. '}${question.explain}</p>` : null}
            </div>`;
        })}
        ${isFinished ? html`
          <div className="academy-success" role="status">
            <span className="academy-success-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg></span>
            <div>
              <strong>${allCorrect ? 'Kısa testi geçtin · eğitim tamam' : 'Bu eğitimi tamamladın'}</strong>
              <p>${allCorrect ? 'Tamamlanma Glow-up bölümündeki Akademi takibine işlendi.' : 'İstersen kısa testi tekrar çözerek pratik yapabilirsin.'}</p>
            </div>
          </div>` : null}
      </section>
    </div>
  `;
}

function Academy() {
  useAscendStore();
  const [selectedId, setSelectedId] = useState(null);
  const selected = academyTracks.find((track) => track.id === selectedId) || null;
  const total = academyTracks.length;
  const completed = academyTracks.filter((track) => state.academyPassed[track.id]).length;
  const percent = Math.round((completed / total) * 100);
  const nextTrack = academyTracks.find((track) => !state.academyPassed[track.id]) || null;

  useEffect(() => {
    const openTrack = (event) => {
      const trackId = event.detail;
      if (!academyTracks.some((track) => track.id === trackId)) return;
      setSelectedId(trackId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('ascend:open-track', openTrack);
    return () => window.removeEventListener('ascend:open-track', openTrack);
  }, []);

  const completeTrack = (trackId) => {
    if (state.academyPassed[trackId]) return;
    state.academyPassed = { ...state.academyPassed, [trackId]: true };
    saveState();
    const doneTrack = academyTracks.find((track) => track.id === trackId);
    showToast(`${doneTrack ? doneTrack.title : 'Eğitim'} tamam ✦`);
  };

  if (selected) {
    return html`
      <${TrackDetail}
        key=${selected.id}
        track=${selected}
        completed=${!!state.academyPassed[selected.id]}
        exercise=${state.academyExercises[selected.id] || ''}
        onExercise=${(value) => {
          state.academyExercises = { ...state.academyExercises, [selected.id]: value };
          saveState();
        }}
        onComplete=${completeTrack}
        onBack=${() => {
          setSelectedId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    `;
  }

  return html`
    <div className="page-intro">
      <span className="eyebrow muted">AKADEMİ</span>
      <h1 id="academy-title">Kendini <span>eğit.</span></h1>
      <p>Sekiz eğitim: Mentality, Communication, Social Intelligence, Intelligence, Character, Daily Habits, Grooming ve Style. Her eğitimde yalnızca konu anlatımı, gerçek hayat örnekleri, uygulama egzersizi ve kısa test var; ilerlemen Glow-up bölümündeki Akademi takibinde ayrıca görünür.</p>
    </div>

    <article className="academy-summary glass" aria-labelledby="academy-summary-title">
      <div className="academy-summary-top">
        <div>
          <span className="eyebrow muted">EĞİTİM İLERLEMEN</span>
          <h2 id="academy-summary-title">${nextTrack ? `Sıradaki: ${nextTrack.title}` : 'Hepsi tamam'}</h2>
        </div>
        <span className="academy-count">${completed}/${total}</span>
      </div>
      <span className="academy-bar" aria-hidden="true"><i style=${{ width: `${percent}%` }}></i></span>
      <p>Kısa testi geçtiğin eğitim tamamlanır; egzersiz notların ve ilerlemen bu cihazda saklanır.</p>
    </article>

    <div className="academy-list">
      ${academyTracks.map((track, index) => {
        const passed = !!state.academyPassed[track.id];
        const hasExercise = !!(state.academyExercises[track.id] || '').trim();
        const status = passed ? 'Tamamlandı' : hasExercise ? 'Devam ediyor' : 'Başlanmadı';
        return html`
          <button
            key=${track.id}
            type="button"
            className=${`academy-card tone-${ACADEMY_TONES[track.id] || 'lav'}${passed ? ' is-done' : ''}`}
            onClick=${() => {
              setSelectedId(track.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="academy-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <span className="academy-copy">
              <span className="academy-status">${status}</span>
              <strong>${track.title}</strong>
              <span>${track.subtitle}</span>
            </span>
            <span className="academy-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg></span>
          </button>`;
      })}
    </div>
  `;
}

const PERIOD_ICONS = {
  0: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>`,
  1: html`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  2: html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`
};

function RoutineList() {
  useAscendStore();
  const done = getRoutineDone();
  const groups = [...new Set(routineSteps.map((item) => item.group))];
  const stepsOf = (group) => routineSteps.filter((item) => item.group === group);
  const [current, setCurrent] = useState(() => groups.find((group) => stepsOf(group).some((item) => !done.has(item.id))) || groups[0]);
  const [openId, setOpenId] = useState(null);
  const total = routineSteps.length;
  const completed = routineSteps.filter((item) => done.has(item.id)).length;
  const percent = Math.round((completed / total) * 100);
  const list = stepsOf(current);
  const next = list.find((item) => !done.has(item.id));

  return html`
    <article className="card rt-hero">
      <div>
        <span className="eyebrow">BUGÜNÜN RUTİNİ</span>
        <strong>${completed}<small>/${total}</small></strong>
        <p>${completed === total ? 'Hepsi tamam' : `${total - completed} adım kaldı`}</p>
      </div>
      <div className="rt-ring" style=${{ '--value': percent }} role="img" aria-label=${`Yüzde ${percent}`}><span>%${percent}</span></div>
    </article>

    <div className="rt-periods" role="group" aria-label="Gün bölümü">
      ${groups.map((group, index) => {
        const items = stepsOf(group);
        const count = items.filter((item) => done.has(item.id)).length;
        return html`
          <button key=${group} type="button" aria-pressed=${current === group} onClick=${() => { setCurrent(group); setOpenId(null); }}>
            ${PERIOD_ICONS[index]}
            <b>${group}</b>
            <small>${count}/${items.length}</small>
            <i><em style=${{ width: `${(count / items.length) * 100}%` }}></em></i>
          </button>`;
      })}
    </div>

    <div className="card rt-list">
      ${list.map((item) => {
        const isDone = done.has(item.id);
        const isOpen = openId === item.id;
        return html`
          <div className=${`rt-item${isDone ? ' is-done' : ''}${next && next.id === item.id ? ' is-next' : ''}${isOpen ? ' is-open' : ''}`} key=${item.id}>
            <button type="button" className="rt-check" aria-pressed=${isDone} aria-label=${`${isDone ? 'Geri al' : 'Tamamla'}: ${item.title}`} onClick=${() => toggleRoutine(item.id)}>
              <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
            </button>
            <button type="button" className="rt-main" aria-expanded=${isOpen} onClick=${() => setOpenId(isOpen ? null : item.id)}>
              <span className="rt-text"><strong>${item.title}</strong><small>${item.product}</small></span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            ${isOpen ? html`
              <div className="rt-detail">
                <p>${item.detail}</p>
                ${item.caution ? html`<p className="rt-caution"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><span>${item.caution}</span></p>` : null}
              </div>` : null}
          </div>`;
      })}
    </div>
  `;
}

function ProductSection() {
  useAscendStore();
  const plan = buildProductPlan(state.profile, state.productBudget);

  return html`
    <article className="product-card glass" aria-labelledby="shelf-heading">
      <div className="product-head"><span className="eyebrow muted">DOLABIN</span><span className="product-spark" aria-hidden="true">✦</span></div>
      <h2 id="shelf-heading">Dolabındakiler</h2>
      <p className="product-note">Fotoğraftan ve ekran görüntünden okunanlar. Bazı etiketler net değil; eksik ya da yanlış varsa söyle, düzeltelim.</p>
      <details><summary className="eyebrow">LİSTEYİ AÇ ▾</summary>
      <div className="product-shelf-list">
        ${productShelf.map((group) => html`
          <div className="shelf-group" key=${group.group}>
            <span className="shelf-group-title">${group.group}</span>
            <div className="shelf-chips">
              ${group.items.map((item) => html`<span key=${item}>${item}</span>`)}
            </div>
          </div>
        `)}
      </div>
      </details>
    </article>

    <article className="product-card glass" aria-labelledby="recs-heading">
      <div className="product-head"><span className="eyebrow muted">ALIŞVERİŞ LİSTESİ</span><span className="product-spark" aria-hidden="true">✦</span></div>
      <h2 id="recs-heading">Sıradakiler</h2>
      <p className="product-note">${plan.summary}</p>
      <div className="budget-row" role="group" aria-label="Bütçe seçimi">
        ${budgetOptions.map((option) => html`
          <button
            key=${option.id}
            className=${`budget-chip${plan.budget === option.id ? ' is-active' : ''}`}
            type="button"
            aria-pressed=${plan.budget === option.id}
            onClick=${() => {
              state.productBudget = option.id;
              saveState();
            }}
          >${option.label}</button>
        `)}
      </div>
      <details className="gradual">
        <summary className="eyebrow">TEK TEK EKLE ▾</summary>
        <ol className="gradual-list">
          ${plan.gradual.map((step, index) => html`
            <li key=${step.title}>
              <span className="gradual-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
              <div><strong>${step.title}</strong><p>${step.text}</p></div>
            </li>
          `)}
        </ol>
      </details>
      <div className="product-rec-list">
        ${plan.items.map((item, index) => {
          const selected = item.picks[plan.budget] || [];
          const otherText = budgetOptions
            .filter((option) => option.id !== plan.budget)
            .map((option) => `${option.label}: ${(item.picks[option.id] || [])[0] || '—'}`)
            .join(' · ');
          return html`
            <details className="rec-card" key=${`${item.title}-${index}`}>
              <summary className="rec-top">
                <span className="rec-order" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
                <div className="rec-heading"><span className="rec-kicker">${item.kicker}</span><h3>${item.title}</h3></div>
              </summary>
              <p className="rec-why">${item.why}</p>
              ${item.candidate ? html`<p className="rec-candidate"><span aria-hidden="true">✦</span> ${item.candidate}</p>` : null}
              <div className="rec-block"><span className="rec-label">NASIL KULLANILIR</span><p>${item.how}</p></div>
              <div className="rec-block">
                <span className="rec-label">${plan.budgetLabel} bütçe · ${item.pickLabel || 'örnek ürünler'}</span>
                <ul className="rec-options">
                  ${selected.map((name) => html`<li key=${name}>${name}</li>`)}
                </ul>
              </div>
              <p className="rec-alts"><strong>Diğer bütçeler:</strong> ${otherText}</p>
              ${item.caution ? html`<p className="rec-caution"><span aria-hidden="true">!</span> ${item.caution}</p>` : null}
            </details>`;
        })}
      </div>
      <p className="product-foot">Markalar örnek; aynı işi gören başka bir şey de olur. Teşhis değil, bakım önerisi.</p>
    </article>
  `;
}

function GlowUp() {
  useAscendStore();
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(6);

  const profile = state.profile;
  const areas = Array.isArray(profile.focusAreas) ? profile.focusAreas : [];
  let pickId = null;
  for (const area of areas) {
    if (focusToGuide[area]) {
      pickId = focusToGuide[area];
      break;
    }
  }
  if (!pickId) pickId = goalToGuide[profile.goal] || 'lm-core';
  const pick = guides.find((item) => item.id === pickId) || guides[0];
  const pickHook = guideHooks[pick.id] || pick.summary;
  const needle = query.trim().toLocaleLowerCase('tr-TR');
  const filtered = guides.filter((guide) => {
    if (filter !== 'all' && guide.cat !== filter) return false;
    if (!needle) return true;
    const haystack = [
      guide.title,
      guideHooks[guide.id] || '',
      guide.why || '',
      guide.tip || '',
      ...(guide.steps || [])
    ].join(' ').toLocaleLowerCase('tr-TR');
    return haystack.includes(needle);
  });

  const openFromPick = () => {
    setFilter('all');
    setOpenId(pick.id);
    window.setTimeout(() => {
      const card = document.querySelector(`#glowup-root details[data-guide="${pick.id}"]`);
      if (!card) return;
      card.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return html`
    <article className="pick-card">
      <div className="pick-top"><span className="eyebrow">SANA GÖRE</span><span className="pick-spark" aria-hidden="true">✦</span></div>
      <h2 className="pick-title">${pick.title}</h2>
      <p className="pick-summary-text">${pickHook}</p>
      <div className="pick-foot">
        <span>${`${categoryLabel[pick.cat]}${pick.chips && pick.chips.length ? ` · ${pick.chips[0]}` : ''}`}</span>
        <button type="button" className="pick-open" onClick=${openFromPick}>Rehberi aç <span aria-hidden="true">↗</span></button>
      </div>
    </article>

    <${AcademyTracker} />

    <label className="search-field">
      <span className="search-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg></span>
      <input
        type="search"
        value=${query}
        placeholder="Rehber ara: masaj, cilt, duruş…"
        aria-label="Rehberlerde ara"
        onChange=${(event) => {
          setQuery(event.target.value);
          setOpenId(null);
        }}
      />
      ${query ? html`<button type="button" className="search-clear" aria-label="Aramayı temizle" onClick=${() => setQuery('')}>×</button>` : null}
    </label>

    <div className="filter-row" role="tablist" aria-label="Rehber kategorileri">
      ${[{ id: 'all', label: 'Tümü' }, ...categories].map((category) => html`
        <button
          key=${category.id}
          className=${`filter-chip${filter === category.id ? ' is-active' : ''}`}
          type="button"
          role="tab"
          aria-selected=${filter === category.id}
          onClick=${() => {
            setFilter(category.id);
            setOpenId(null);
          }}
        >${category.label}</button>
      `)}
    </div>

    ${filtered.length === 0 ? html`
      <div className="empty-state">
        <strong>Sonuç yok.</strong>
        <p>“${query.trim()}” için rehber bulunamadı. Başka bir kelime dene ya da filtreyi temizle.</p>
        <button
          type="button"
          className="ghost-button"
          onClick=${() => {
            setQuery('');
            setFilter('all');
          }}
        >Filtreyi temizle</button>
      </div>
    ` : html`
    <div className="guide-list">
      ${filtered.slice(0, needle ? filtered.length : limit).map((guide) => {
        const done = getGuideDone(guide.id);
        const total = guide.steps.length;
        const completed = guide.steps.filter((step, index) => done.has(index)).length;
        const isComplete = total > 0 && completed === total;
        const nextIndex = guide.steps.findIndex((step, index) => !done.has(index));
        const hook = guideHooks[guide.id];
        const meta = [categoryLabel[guide.cat], ...(guide.chips || [])].join(' · ');
        return html`
          <details
            key=${guide.id}
            className=${`guide-card${isComplete ? ' is-complete' : ''}`}
            data-guide=${guide.id}
            open=${openId === guide.id}
            onToggle=${(event) => {
              const el = event.currentTarget;
              if (el.open) setOpenId(guide.id);
              else if (openId === guide.id) setOpenId(null);
            }}
          >
            <summary>
              <span className="guide-heading">
                <span className="guide-title">${guide.title}</span>
                ${hook ? html`<span className="guide-hook">${hook}</span>` : null}
              </span>
              <span className="guide-count" aria-label=${isComplete ? 'Tüm adımlar tamamlandı' : `${completed} / ${total} adım tamamlandı`}>${isComplete ? 'Tamam' : `${completed}/${total}`}</span>
              <span className="guide-chevron" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg></span>
            </summary>
            <div className="guide-body">
              <span className="guide-intro-meta">${meta}</span>
              <div className="guide-why">
                <span className="guide-block-label">NEDEN FARK EDER</span>
                <p>${guide.why}</p>
              </div>
              <div className="guide-steps-head"><span className="guide-block-label">NASIL YAPILIR</span><span className="guide-step-count">Dokun, işaretle</span></div>
              <div className="guide-steps">
                ${guide.steps.map((step, index) => {
                  const isDone = done.has(index);
                  const isNext = !isDone && index === nextIndex;
                  const classes = ['guide-step'];
                  if (isDone) classes.push('is-done');
                  else if (isNext) classes.push('is-next');
                  return html`
                    <button
                      key=${index}
                      className=${classes.join(' ')}
                      type="button"
                      aria-pressed=${isDone}
                      aria-label=${`${isDone ? 'Adımı geri al' : 'Adımı tamamla'}: ${step}`}
                      onClick=${() => toggleGuideStep(guide.id, index)}
                    >
                      <span className="guide-step-icon" aria-hidden="true">
                        <span className="guide-step-num">${String(index + 1).padStart(2, '0')}</span>
                        <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>
                      </span>
                      <span className="guide-step-text">${step}</span>
                    </button>`;
                })}
              </div>
              <div className="guide-tip">
                <span className="guide-block-label">KISA YOL</span>
                <p>${guide.tip}</p>
              </div>
              ${guide.caution ? html`<div className="guide-caution"><span className="guide-caution-mark" aria-hidden="true">!</span><p>${guide.caution}</p></div>` : null}
              <p className="guide-foot"><span aria-hidden="true">i</span> Numaraya dokun, adımı işaretle. İlerlemen cihazında kalır.</p>
            </div>
          </details>`;
      })}
    </div>
    ${!needle && filtered.length > limit ? html`<button type="button" className="ghost-button" onClick=${() => setLimit(limit + 6)}>Daha fazla göster (${filtered.length - limit})</button>` : null}`}
  `;
}


const TRACKER_MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const TRACKER_WEEKDAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

function trackerSource(metric) {
  if (metric === 'routine') return state.routineByDate;
  if (metric === 'water') return state.waterLogByDate;
  return state.activityByDate;
}

function trackerValue(metric, key) {
  if (metric === 'routine') {
    const list = state.routineByDate[key];
    return { value: Array.isArray(list) ? list.length : 0, max: routineSteps.length };
  }
  if (metric === 'water') {
    const list = state.waterLogByDate[key];
    const total = Array.isArray(list) ? list.reduce((sum, entry) => sum + (Number.isFinite(entry) ? entry : 0), 0) : 0;
    return { value: total, max: Number.isFinite(state.waterGoal) ? state.waterGoal : 2000 };
  }
  const entry = state.activityByDate[key];
  return { value: Number(entry && entry.completed ? entry.completed : 0), max: quests.length };
}

function trackerLevel(ratio, hasEntry) {
  if (!hasEntry) return -1;
  if (ratio <= 0) return 0;
  if (ratio < 0.34) return 1;
  if (ratio < 0.67) return 2;
  if (ratio < 1) return 3;
  return 4;
}

function buildMonthWeeks(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < offset; i += 1) cells.push(null);
  for (let day = 1; day <= days; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function trackerDetail(metric, key) {
  const info = trackerValue(metric, key);
  if (metric === 'routine') return `${info.value}/${info.max} adım`;
  if (metric === 'water') return `${formatAmount(info.value)} / ${formatAmount(info.max)}`;
  return `${info.value}/${info.max} görev`;
}

function TrackerLoading() {
  return html`
    <div className="tracker-loading" role="status" aria-live="polite">
      <div className="tracker-loading-bar" aria-hidden="true"><i></i></div>
      <span className="tracker-loading-text">Kayıtlar hazırlanıyor…</span>
      <div className="tracker-loading-grid" aria-hidden="true">
        ${TRACKER_MONTHS.map((label) => html`
          <div className="tracker-loading-month" key=${label}>
            ${Array.from({ length: 28 }).map((_, index) => html`<i key=${index} style=${{ animationDelay: `${(index % 7) * 0.08 + (label.charCodeAt(0) % 4) * 0.05}s` }}></i>`)}
          </div>
        `)}
      </div>
    </div>
  `;
}

function Tracker() {
  useAscendStore();
  const [metric, setMetric] = useState('quests');
  const [period, setPeriod] = useState('year');
  const [loading, setLoading] = useState(true);
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 620);
    return () => window.clearTimeout(timer);
  }, [metric]);

  const now = new Date();
  const year = now.getFullYear();
  const todayKey = dateKey(now);
  const source = trackerSource(metric);
  const trackedKeys = Object.keys(source).filter((key) => key.startsWith(`${year}-`)).sort();
  const firstKey = trackedKeys[0] || todayKey;

  const dayInfo = (key) => {
    const hasEntry = Object.prototype.hasOwnProperty.call(source, key);
    const { value, max } = trackerValue(metric, key);
    const ratio = max > 0 ? Math.min(1, value / max) : 0;
    return { hasEntry, ratio, level: trackerLevel(ratio, hasEntry) };
  };

  const yearDays = trackedKeys.filter((key) => key <= todayKey);
  let ratioSum = 0;
  yearDays.forEach((key) => { ratioSum += dayInfo(key).ratio; });
  const average = yearDays.length ? Math.round((ratioSum / yearDays.length) * 100) : 0;

  let bestRun = 0;
  let run = 0;
  const cursor = new Date(year, 0, 1);
  const endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (cursor <= endDate) {
    const info = dayInfo(dateKey(cursor));
    if (info.hasEntry && info.ratio >= 0.67) {
      run += 1;
      if (run > bestRun) bestRun = run;
    } else {
      run = 0;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  const bestStreak = Math.max(bestRun, state.streak || 0);
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  monday.setDate(monday.getDate() - ((now.getDay() + 6) % 7));
  const weekTotal = (start) => {
    let sum = 0;
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const entry = state.activityByDate[dateKey(d)];
      sum += Number(entry && entry.completed ? entry.completed : 0);
    }
    return sum;
  };
  const thisWeek = weekTotal(monday);
  const lastMonday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() - 7);
  const lastWeek = weekTotal(lastMonday);
  const weekDiff = thisWeek - lastWeek;

  const months = TRACKER_MONTHS.map((label, monthIndex) => {
    const weeks = buildMonthWeeks(year, monthIndex);
    return html`
      <div className="tracker-month" key=${label}>
        <span className="tracker-month-label">${label}</span>
        <div className="tracker-month-grid" aria-hidden="true">
          ${weeks.map((week, weekIndex) => week.map((day, dayIndex) => {
            if (!day) return html`<span key=${`${weekIndex}-${dayIndex}`} className="tdot is-blank"></span>`;
            const key = dateKey(new Date(year, monthIndex, day));
            const info = dayInfo(key);
            const future = key > todayKey;
            const untracked = info.level < 0 || (!info.hasEntry && key < firstKey);
            const levelClass = future ? 'is-future' : untracked ? 'is-none' : `is-lv-${info.level}`;
            const order = Math.round((new Date(year, monthIndex, day) - new Date(year, 0, 1)) / 86400000);
            return html`<span key=${key} className=${`tdot ${levelClass}${picked === key ? ' is-picked' : ''}`} style=${{ '--i': order }} onClick=${() => !future && setPicked(key)}></span>`;
          }))}
        </div>
      </div>`;
  });

  const zoomIndex = period === 'year' ? null : Number(period);
  const zoomWeeks = zoomIndex === null ? [] : buildMonthWeeks(year, zoomIndex);

  const metricLabel = { quests: 'görev', routine: 'rutin adımı', water: 'su' }[metric];

  return html`
    <article className="tracker-card" aria-labelledby="tracker-title">
      <div className="tracker-head">
        <div>
          <span className="eyebrow muted">${year} · TUTARLILIK</span>
          <h2 id="tracker-title">Yılın izi</h2>
        </div>
        <div className="tracker-toggle" role="group" aria-label="Takip ölçütü">
          ${[
            { id: 'quests', label: 'Görev' },
            { id: 'routine', label: 'Rutin' },
            { id: 'water', label: 'Su' }
          ].map((option) => html`
            <button
              key=${option.id}
              type="button"
              className=${metric === option.id ? 'is-active' : ''}
              aria-pressed=${metric === option.id}
              onClick=${() => setMetric(option.id)}
            >${option.label}</button>
          `)}
        </div>
      </div>

      ${loading ? html`<${TrackerLoading} />` : html`
        <div className="tracker-body">
          ${zoomIndex === null ? html`
            <div className="tracker-months" aria-label=${`${year} yılı ${metricLabel} haritası`}>${months}</div>
          ` : html`
            <div className="tracker-zoom">
              <span className="tracker-zoom-title">${TRACKER_MONTHS[zoomIndex]} ${year}</span>
              <div className="tracker-zoom-weekdays" aria-hidden="true">
                ${TRACKER_WEEKDAYS.map((day) => html`<span key=${day}>${day}</span>`)}
              </div>
              <div className="tracker-zoom-grid">
                ${zoomWeeks.map((week, weekIndex) => week.map((day, dayIndex) => {
                  if (!day) return html`<span key=${`${weekIndex}-${dayIndex}`} className="zoom-day is-blank"></span>`;
                  const key = dateKey(new Date(year, zoomIndex, day));
                  const info = dayInfo(key);
                  const future = key > todayKey;
                  const untracked = info.level < 0 || (!info.hasEntry && key < firstKey);
                  const levelClass = future ? 'is-future' : untracked ? 'is-none' : `is-lv-${info.level}`;
                  return html`
                    <button
                      key=${key}
                      type="button"
                      className=${`zoom-day ${levelClass}${key === todayKey ? ' is-today' : ''}`}
                      disabled=${future}
                      aria-label=${`${day} ${TRACKER_MONTHS[zoomIndex]}: ${trackerDetail(metric, key)}`}
                      onClick=${() => setPicked(key)}
                    >${day}</button>`;
                }))}
              </div>
            </div>
          `}

          <${DayDetail} day=${picked || todayKey} />

          <div className="tracker-legend" aria-hidden="true">
            <span className="tracker-legend-item"><i className="lg-0"></i>0</span>
            <span className="tracker-legend-item"><i className="lg-1"></i>Az</span>
            <span className="tracker-legend-item"><i className="lg-2"></i>Orta</span>
            <span className="tracker-legend-item"><i className="lg-3"></i>İyi</span>
            <span className="tracker-legend-item"><i className="lg-4"></i>Tam</span>
            <span className="tracker-legend-item"><i className="lg-none"></i>Kayıt yok</span>
          </div>

          <div className="tracker-stats">
            <div className="tracker-stat"><strong>${yearDays.length}</strong><span>gün kayıtlı</span></div>
            <div className="tracker-stat"><strong>%${average}</strong><span>ortalama</span></div>
            <div className="tracker-stat"><strong>${bestStreak}</strong><span>en iyi seri</span></div>
          </div>

          <p className="tracker-compare">
            Bu hafta <strong>${thisWeek} görev</strong> · geçen hafta ${lastWeek}
            ${weekDiff === 0 ? ' · aynı tempoda.' : weekDiff > 0 ? html` · <strong>+${weekDiff}</strong> artış.` : ` · ${Math.abs(weekDiff)} eksik, yarın telafi edilir.`}
          </p>

          <div className="tracker-chips" role="group" aria-label="Dönem seçimi">
            <button type="button" className=${`tracker-chip${period === 'year' ? ' is-active' : ''}`} aria-pressed=${period === 'year'} onClick=${() => setPeriod('year')}>Tüm yıl</button>
            ${TRACKER_MONTHS.map((label, index) => html`
              <button
                key=${label}
                type="button"
                className=${`tracker-chip${period === String(index) ? ' is-active' : ''}`}
                aria-pressed=${period === String(index)}
                onClick=${() => setPeriod(String(index))}
              >${label}</button>
            `)}
          </div>
        </div>
      `}
    </article>

    ${loading ? null : html`
      <article className="streak-hero" aria-label="Güncel seri">
        <span className="streak-flame" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 21a7 7 0 0 0 7-7c0-4-4-6-4-11-5 3-7 7-6 10-2-1-3-3-3-3a9 9 0 0 0 6 11Z" /></svg>
        </span>
        <div className="streak-copy">
          <strong>${state.streak}</strong>
          <span>gün üst üste</span>
          <small>${bestStreak > state.streak ? `En iyi: ${bestStreak} gün` : state.streak > 0 ? 'En iyi serin bu' : 'Bugün ilk günün olabilir'}</small>
        </div>
        <span className="streak-badge">${state.streak > 0 ? 'DEVAM' : 'BAŞLA'}</span>
      </article>
    `}
  `;
}

function DayDetail({ day }) {
  const done = new Set(state.completedByDate[day] || []);
  const [year, month, date] = day.split('-').map(Number);
  const title = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }).format(new Date(year, month - 1, date));
  const names = quests.filter((quest) => done.has(quest.id)).map((quest) => quest.title);
  return html`
    <div className="day-detail" aria-live="polite">
      <strong>${title}</strong>
      <div className="day-facts">
        <span><b>${trackerValue('quests', day).value}</b> görev</span>
        <span><b>${trackerValue('routine', day).value}</b> rutin adımı</span>
        <span><b>${formatAmount(trackerValue('water', day).value)}</b> su</span>
      </div>
      <p>${names.length ? names.join(' · ') : 'Bu gün için tamamlanan görev kaydı yok.'}</p>
    </div>`;
}

function longestRun() {
  const days = Object.keys(state.activityByDate).filter((key) => Number(state.activityByDate[key]?.completed || 0) > 0).sort();
  let best = 0;
  let run = 0;
  let previous = null;
  days.forEach((key) => {
    const [year, month, date] = key.split('-').map(Number);
    const stamp = Date.UTC(year, month - 1, date);
    run = previous !== null && stamp - previous === 86400000 ? run + 1 : 1;
    previous = stamp;
    best = Math.max(best, run);
  });
  return Math.max(best, state.streak || 0);
}

function totalRoutineSteps() {
  return Object.values(state.routineByDate).reduce((sum, list) => sum + (Array.isArray(list) ? list.length : 0), 0);
}

function Bars({ title, note, data }) {
  const top = Math.max(1, ...data.map((item) => item.value));
  return html`
    <article className="card chart">
      <div className="card-head"><h2>${title}</h2><span className="chip">${note}</span></div>
      <div className="bars" style=${{ '--count': data.length }}>
        ${data.map((item) => html`
          <div className="bar" key=${item.key} aria-label=${`${item.label}: ${item.value}`}>
            <b>${item.value || ''}</b>
            <span><i style=${{ height: `${(item.value / top) * 100}%` }}></i></span>
            <small>${item.label}</small>
          </div>`)}
      </div>
    </article>`;
}

function Charts() {
  useAscendStore();
  const now = new Date();
  const count = (key) => Number(state.activityByDate[key]?.completed || 0);
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index);
    return { key: dateKey(date), label: new Intl.DateTimeFormat('tr-TR', { weekday: 'short' }).format(date), value: count(dateKey(date)) };
  });
  const months = TRACKER_MONTHS.map((label, index) => {
    const prefix = `${now.getFullYear()}-${String(index + 1).padStart(2, '0')}-`;
    return { key: label, label: label[0], value: Object.keys(state.activityByDate).filter((key) => key.startsWith(prefix)).reduce((sum, key) => sum + count(key), 0) };
  });
  return html`
    <div className="metrics">
      <div className="card metric"><strong>${state.streak}</strong><span>güncel seri</span></div>
      <div className="card metric"><strong>${longestRun()}</strong><span>en uzun seri</span></div>
      <div className="card metric"><strong>${totalRoutineSteps()}</strong><span>rutin adımı</span></div>
    </div>
    <${Bars} title="Son 7 gün" note="görev" data=${week} />
    <${Bars} title="Aylık toplam" note=${String(now.getFullYear())} data=${months} />`;
}

function Badges() {
  useAscendStore();
  const list = [
    { name: 'İlk adım', goal: 1, value: getTotalDone(), unit: 'görev' },
    { name: 'Ritim', goal: 7, value: longestRun(), unit: 'gün seri' },
    { name: 'Demir irade', goal: 30, value: longestRun(), unit: 'gün seri' },
    { name: 'Bakım ustası', goal: 100, value: totalRoutineSteps(), unit: 'rutin adımı' },
    { name: 'Yüzlük', goal: 100, value: getTotalDone(), unit: 'görev' },
    { name: 'Öğrenci', goal: academyTracks.length, value: academyTracks.filter((track) => state.academyPassed[track.id]).length, unit: 'eğitim' }
  ];
  return html`
    <div className="badges">
      ${list.map((item) => html`
        <div className=${`card badge${item.value >= item.goal ? ' is-earned' : ''}`} key=${item.name}>
          <strong>${item.name}</strong>
          <span>${Math.min(item.value, item.goal)}/${item.goal} ${item.unit}</span>
          <i><em style=${{ width: `${Math.min(100, (item.value / item.goal) * 100)}%` }}></em></i>
        </div>`)}
    </div>`;
}

function ProfileSummary() {
  useAscendStore();
  const { current, next } = getCurrentRank();
  return html`
    <article className="card profile-hero">
      <div className="orbit" style=${{ '--value': getRankProgress() }}><span>${current.name}</span></div>
      <div><strong>${state.xp.toLocaleString('tr-TR')} XP</strong><p>${next ? `${next.name} için ${next.min - state.xp} XP` : 'En üst seviye'}</p></div>
    </article>
    <div className="metrics">
      <div className="card metric"><strong>${state.streak}</strong><span>seri</span></div>
      <div className="card metric"><strong>${getTotalDone()}</strong><span>görev</span></div>
      <div className="card metric"><strong>${getActiveDayCount()}</strong><span>aktif gün</span></div>
    </div>
    <${Badges} />`;
}

const WATER_GOALS = [1500, 2000, 2500, 3000];
const WATER_AMOUNTS = [
  { ml: 250, label: 'Bardak', sub: '250 ml', kind: 'glass' },
  { ml: 500, label: 'Şişe', sub: '500 ml', kind: 'bottle' },
  { ml: 1000, label: '1 L', sub: '1000 ml', kind: 'bottle' },
  { ml: 1500, label: '1,5 L', sub: '1500 ml', kind: 'bottle' }
];

function formatAmount(ml) {
  if (ml >= 1000) {
    return `${(ml / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} L`;
  }
  return `${Math.max(0, Math.round(ml))} ml`;
}

function WaterVesselIcon({ kind }) {
  if (kind === 'glass') {
    return html`
      <svg viewBox="0 0 24 24">
        <path d="M6 3h12l-1.6 17.2a1 1 0 0 1-1 .8H8.6a1 1 0 0 1-1-.8L6 3Z" />
        <path d="M7.2 10h9.6" />
      </svg>`;
  }
  return html`
    <svg viewBox="0 0 24 24">
      <path d="M9 3h6v3l1.5 2.2V20a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V8.2L9 6V3Z" />
      <path d="M8.5 13h7" />
    </svg>`;
}

function WaterTracker() {
  useAscendStore();
  const today = dateKey();
  const rawLog = state.waterLogByDate[today];
  const log = Array.isArray(rawLog) ? rawLog.filter((entry) => Number.isFinite(entry) && entry > 0) : [];
  const total = log.reduce((sum, entry) => sum + entry, 0);
  const goal = Number.isFinite(state.waterGoal) ? state.waterGoal : 2000;
  const percent = Math.min(100, Math.round((total / goal) * 100));
  const remaining = Math.max(0, goal - total);
  const milestones = [0.25, 0.5, 0.75, 1].map((ratio) => Math.round(goal * ratio));
  const [weightDraft, setWeightDraft] = useState(state.waterWeight ? String(state.waterWeight) : '');
  const weight = Number(weightDraft.replace(',', '.'));
  const suggested = weightDraft.trim() !== '' && Number.isFinite(weight) && weight >= 30 && weight <= 220
    ? Math.min(4000, Math.max(1500, Math.round((weight * 35) / 250) * 250))
    : null;

  const addWater = (amount) => {
    const current = Array.isArray(state.waterLogByDate[today]) ? state.waterLogByDate[today] : [];
    state.waterLogByDate[today] = [...current, amount];
    saveState();
  };

  const undoWater = () => {
    const current = Array.isArray(state.waterLogByDate[today]) ? state.waterLogByDate[today] : [];
    if (!current.length) return;
    state.waterLogByDate[today] = current.slice(0, -1);
    saveState();
    showToast('Son ekleme geri alındı.');
  };

  const resetWater = () => {
    if (!total) return;
    state.waterLogByDate[today] = [];
    saveState();
    showToast('Bugünkü su sıfırlandı.');
  };

  const chooseGoal = (nextGoal) => {
    state.waterGoal = nextGoal;
    saveState();
    showToast(`Hedef ${formatAmount(nextGoal)}`);
  };

  const applyWeightGoal = () => {
    if (!suggested) return;
    state.waterGoal = suggested;
    state.waterWeight = weight;
    saveState();
    showToast(`Hedef ${formatAmount(suggested)} olarak güncellendi.`);
  };

  const liquidY = 8 + (1 - percent / 100) * 176;
  const haloOpacity = Math.min(0.95, 0.2 + percent / 140);

  return html`
    <article className="water-card glass" aria-labelledby="water-title">
      <div className="water-head">
        <div><span className="eyebrow muted">SU TAKİBİ</span><h2 id="water-title">Bugünün suyu</h2></div>
        <span className="water-badge" aria-live="polite"><strong>${percent}%</strong></span>
      </div>
      <div className="water-stage">
        <div className="water-vessel">
          <div className="water-halo" aria-hidden="true" style=${{ opacity: haloOpacity }}></div>
          <svg className="water-glass" viewBox="0 0 140 190" role="img" aria-label=${`Su bardağı: yüzde ${percent} dolu, ${formatAmount(total)} / ${formatAmount(goal)}`}>
            <defs>
              <clipPath id="water-glass-clip">
                <path d="M22 8 H118 L106 176 Q104 185 95 185 H45 Q36 185 34 176 Z" />
              </clipPath>
              <linearGradient id="water-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#8fd4ff" />
                <stop offset="0.5" stopColor="#468fff" />
                <stop offset="1" stopColor="#2559d6" />
              </linearGradient>
            </defs>
            <path className="water-glass-body" d="M22 8 H118 L106 176 Q104 185 95 185 H45 Q36 185 34 176 Z" />
            <g clipPath="url(#water-glass-clip)" aria-hidden="true">
              <g className="water-liquid-group" style=${{ transform: `translateY(${liquidY}px)` }}>
                <rect x="0" y="0" width="140" height="200" fill="url(#water-liquid-grad)" />
                <g className="water-wave-group">
                  <path className="water-wave" d="M0 6 Q17.5 -4 35 6 T70 6 T105 6 T140 6 T175 6 T210 6 T245 6 T280 6 V30 H0 Z" />
                  <path className="water-wave second" d="M0 10 Q17.5 2 35 10 T70 10 T105 10 T140 10 T175 10 T210 10 T245 10 T280 10 V34 H0 Z" />
                </g>
              </g>
            </g>
            <path className="water-glass-shine" d="M38 26 L47 26 L55 160 L47 160 Z" />
            <path className="water-glass-tick" d="M101 58 H111 M98 100 H110 M95 142 H109" />
            <rect className="water-glass-rim" x="18" y="3" width="104" height="9" rx="4.5" />
          </svg>
        </div>
        <div className="water-readout">
          <span className="water-total"><strong>${formatAmount(total)}</strong><span>/ ${formatAmount(goal)}</span></span>
          <span className="water-remaining">${remaining > 0 ? `${formatAmount(remaining)} kaldı` : total === goal ? 'Hedef tamam' : `Hedef tamam · ${formatAmount(total - goal)} fazla`}</span>
          <span className="water-hint">Bardak, şişe ya da litre ekle; toplam anında güncellenir.</span>
        </div>
      </div>
      <div className="water-milestones" aria-label="Su kilometre taşları">
        ${milestones.map((milestone, index) => {
          const reached = total >= milestone;
          const fill = Math.min(100, Math.round((total / milestone) * 100));
          return html`
            <div className=${`water-milestone${reached ? ' is-reached' : ''}`} key=${`${milestone}-${index}`}>
              <div className="water-mini-wrap" aria-hidden="true">
                <span className="water-mini-cap"></span>
                <div className="water-mini">
                  <span className="water-mini-fill" style=${{ height: `${fill}%` }}></span>
                  ${reached ? html`<svg className="water-mini-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>` : null}
                </div>
              </div>
              <span className="water-mini-label">${formatAmount(milestone)}</span>
            </div>`;
        })}
      </div>
      <div className="water-actions">
        ${WATER_AMOUNTS.map((item) => html`
          <button
            key=${item.ml}
            className="water-add"
            type="button"
            onClick=${() => addWater(item.ml)}
            aria-label=${`${item.sub} su ekle`}
          >
            <span className="water-add-icon" aria-hidden="true"><${WaterVesselIcon} kind=${item.kind} /></span>
            <span className="water-add-copy"><strong>${item.label}</strong><span>+${item.sub}</span></span>
          </button>
        `)}
      </div>
      <div className="water-secondary">
        <button type="button" className="water-text-button" onClick=${undoWater} disabled=${!log.length}>Son ekleneni geri al</button>
        <button type="button" className="water-text-button" onClick=${resetWater} disabled=${!total}>Bugünü sıfırla</button>
      </div>
      <div className="water-goal-row" role="group" aria-label="Günlük su hedefi">
        <span className="water-goal-label">Hedef</span>
        ${WATER_GOALS.map((goalValue) => html`
          <button
            key=${goalValue}
            type="button"
            className=${`water-goal-chip${goal === goalValue ? ' is-active' : ''}`}
            aria-pressed=${goal === goalValue}
            onClick=${() => chooseGoal(goalValue)}
          >${formatAmount(goalValue)}</button>
        `)}
      </div>
      <details className="water-calc">
        <summary>Kilo ile hedef hesapla</summary>
        <div className="water-calc-body">
        <div className="water-calc-top">
          <label className="water-calc-field" htmlFor="water-weight">
            <span>Kilon (kg)</span>
            <input
              id="water-weight"
              type="number"
              inputMode="decimal"
              min="30"
              max="220"
              step="0.5"
              placeholder="70"
              value=${weightDraft}
              onChange=${(event) => setWeightDraft(event.target.value)}
            />
          </label>
          <div className="water-calc-result">
            <span>Önerilen hedef</span>
            <strong>${suggested ? formatAmount(suggested) : '—'}</strong>
          </div>
        </div>
        <div className="water-calc-bottom">
          <small>kg × 35 ml; sıcak hava ve sporda ihtiyaç artabilir. Bu genel bir tahmindir.</small>
          <button
            type="button"
            className="water-calc-button"
            onClick=${applyWeightGoal}
            disabled=${!suggested || (goal === suggested && state.waterWeight === weight)}
          >Hedefi uygula</button>
        </div>
        </div>
      </details>
    </article>
  `;
}

const routineRoot = document.getElementById('routine-root');
if (routineRoot) ReactDOM.createRoot(routineRoot).render(html`<${RoutineList} />`);

const productsRoot = document.getElementById('products-root');
if (productsRoot) ReactDOM.createRoot(productsRoot).render(html`<${ProductSection} />`);

const glowupRoot = document.getElementById('glowup-root');
if (glowupRoot) ReactDOM.createRoot(glowupRoot).render(html`<${GlowUp} />`);

const waterRoot = document.getElementById('water-root');
if (waterRoot) ReactDOM.createRoot(waterRoot).render(html`<${WaterTracker} />`);

const academyRoot = document.getElementById('academy-root');
if (academyRoot) ReactDOM.createRoot(academyRoot).render(html`<${Academy} />`);

const trackerRoot = document.getElementById('tracker-root');
if (trackerRoot) ReactDOM.createRoot(trackerRoot).render(html`<${Tracker} />`);

[['charts-root', Charts], ['badges-root', Badges], ['profile-root', ProfileSummary]].forEach(([id, Component]) => {
  const node = document.getElementById(id);
  if (node) ReactDOM.createRoot(node).render(html`<${Component} />`);
});
