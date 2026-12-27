/* =====================================================================
   GrammarHub — Главный интерактивный движок (ОГЭ · ЕГЭ · Вся грамматика)
   ===================================================================== */

(function () {
  const CATALOG = window.GRAMMAR_CATALOG;
  const LESSONS = window.GRAMMAR_LESSONS;

  // ---------- Persistent State ----------
  const savedDone = JSON.parse(localStorage.getItem('gh_done_v1') || '[]');
  const state = {
    section: localStorage.getItem('gh_section_v1') || 'oge', // 'oge' | 'ege' | 'all'
    subtab: 'grammar',
    level: 'ALL',
    search: '',
    activeTopicId: null,
    done: new Set(savedDone)
  };

  function defaultSubtab(sec) {
    return CATALOG.sections[sec].subtabs[0].id;
  }
  state.subtab = defaultSubtab(state.section);

  function saveDone() {
    localStorage.setItem('gh_done_v1', JSON.stringify(Array.from(state.done)));
    updateGlobalProgress();
  }

  function markDone(taskId) {
    if (!state.done.has(taskId)) {
      state.done.add(taskId);
      saveDone();
    }
  }

  function updateGlobalProgress() {
    const count = state.done.size;
    const totalTarget = 45;
    document.getElementById('global-progress-text').textContent = `${count} выполнено`;
    document.getElementById('global-progress-fill').style.width = `${Math.min(100, Math.round((count / totalTarget) * 100))}%`;
  }

  // ---------- Theme Toggle ----------
  const savedTheme = localStorage.getItem('gh_theme_v1') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('gh_theme_v1', next);
  });

  // ---------- 3-Dot Menu (⋮) ----------
  const dotsBtn = document.getElementById('dots-menu-btn');
  const dotsMenu = document.getElementById('dots-dropdown');

  function setMenuOpen(open) {
    dotsMenu.hidden = !open;
    dotsBtn.setAttribute('aria-expanded', String(open));
  }

  dotsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(dotsMenu.hidden);
  });

  document.addEventListener('click', (e) => {
    if (!dotsMenu.hidden && !dotsMenu.contains(e.target) && e.target !== dotsBtn) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dotsMenu.hidden) setMenuOpen(false);
  });

  dotsMenu.querySelectorAll('[data-section]').forEach(item => {
    item.addEventListener('click', () => {
      switchSection(item.dataset.section);
      setMenuOpen(false);
    });
  });

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    state.done.clear();
    saveDone();
    setMenuOpen(false);
    render();
  });

  document.getElementById('brand-home').addEventListener('click', () => {
    state.activeTopicId = null;
    render();
  });

  // ---------- Cheat Sheet Modal ----------
  const csDialog = document.getElementById('cheatsheet-dialog');
  document.getElementById('open-cheatsheet').addEventListener('click', () => csDialog.showModal());
  document.getElementById('close-cheatsheet').addEventListener('click', () => csDialog.close());
  csDialog.addEventListener('click', (e) => { if (e.target === csDialog) csDialog.close(); });

  // ---------- Speech Synthesis ----------
  function speakEnglish(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const en = voices.find(v => /^en[-_](US|GB)/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (en) utter.voice = en;
    window.speechSynthesis.speak(utter);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.audio-btn');
    if (btn && btn.dataset.speak) speakEnglish(btn.dataset.speak);
  });

  // ---------- Helpers ----------
  function norm(s) {
    return (s || '').trim().toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ');
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function switchSection(sec) {
    state.section = sec;
    state.subtab = defaultSubtab(sec);
    state.level = 'ALL';
    state.search = '';
    state.activeTopicId = null;
    localStorage.setItem('gh_section_v1', sec);
    syncHeader();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncHeader() {
    const info = CATALOG.sections[state.section];
    const pill = document.getElementById('active-section-pill');
    pill.textContent = info.name;
    pill.className = `section-pill ${info.badgeClass}`;
    dotsMenu.querySelectorAll('[data-section]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === state.section);
    });
  }

  // ---------- Main Render Dispatcher ----------
  const root = document.getElementById('app-root');

  function render() {
    if (state.activeTopicId) {
      renderTopicPage(state.activeTopicId);
    } else {
      renderCatalogPage();
    }
  }

  // ---------- Catalog & Exam Trainer Page ----------
  function renderCatalogPage() {
    const sec = CATALOG.sections[state.section];
    const isTrainer = state.subtab === 'trainer';

    const sourceHtml = sec.sourceUrl
      ? `<div class="source-banner"><span>📚 ${escapeHtml(sec.sourceLabel)}</span><a href="${sec.sourceUrl}" target="_blank" rel="noopener noreferrer">Открыть PDF ФИПИ ↗</a></div>`
      : `<div class="source-banner"><span>📚 ${escapeHtml(sec.sourceLabel)}</span><span>Переключить раздел можно через меню <strong>⋮</strong> в правом верхнем углу</span></div>`;

    const subtabsHtml = sec.subtabs.map(st => `
      <button type="button" class="pill-btn ${state.subtab === st.id ? 'active' : ''}" data-subtab="${st.id}">
        ${escapeHtml(st.label)}
      </button>
    `).join('');

    let bodyHtml = '';
    if (isTrainer) {
      bodyHtml = renderExamTrainerHtml(state.section);
    } else {
      bodyHtml = renderFiltersHtml() + renderTopicGroupsHtml();
    }

    root.innerHTML = `
      <section class="hero-card">
        <div class="hero-top">
          <div>
            <span class="section-pill ${sec.badgeClass}">${escapeHtml(sec.name)}</span>
            <h1>${escapeHtml(sec.title)}</h1>
            <p class="hero-sub">${escapeHtml(sec.subtitle)}</p>
          </div>
        </div>
        ${sourceHtml}
        <div class="mode-switch-bar">
          <div class="subtabs">${subtabsHtml}</div>
        </div>
      </section>
      ${bodyHtml}
    `;

    // Bind subtabs
    root.querySelectorAll('[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.subtab = btn.dataset.subtab;
        render();
      });
    });

    if (isTrainer) {
      bindExamTrainer();
    } else {
      bindCatalogFilters();
    }
  }

  function renderFiltersHtml() {
    const levels = state.section === 'oge'
      ? ['ALL', 'A1', 'A2', 'B1']
      : (state.section === 'ege' ? ['ALL', 'A1', 'A2', 'B1', 'B2'] : CATALOG.levels);

    const chips = levels.map(lv => `
      <button type="button" class="level-chip ${state.level === lv ? 'active' : ''}" data-level="${lv}">
        ${lv === 'ALL' ? 'Все уровни' : lv}
      </button>
    `).join('');

    return `
      <div class="filter-bar">
        <div class="level-chips" role="group" aria-label="Фильтр по уровню CEFR">
          <span style="font-size:12px; color:var(--text-muted); font-weight:600; margin-right:4px;">Уровень:</span>
          ${chips}
        </div>
        <input id="topic-search" class="search-input" type="search" placeholder="Поиск темы или суффикса (-tion, wish, passive...)" value="${escapeHtml(state.search)}" />
      </div>
    `;
  }

  function getFilteredTopics() {
    const q = norm(state.search);
    return CATALOG.topics.filter(t => {
      // Section filter
      if (state.section === 'oge') {
        if (!t.oge || t.oge.part !== state.subtab) return false;
      } else if (state.section === 'ege') {
        if (!t.ege || t.ege.part !== state.subtab) return false;
      } else {
        if (!t.inAll) return false;
        if (state.subtab === 'ready' && !t.hasFullLesson) return false;
      }

      // Level filter
      if (state.level !== 'ALL' && t.level !== state.level) return false;

      // Search filter
      if (q) {
        const hay = `${t.title} ${t.shortDesc} ${(t.affixes || []).join(' ')} ${t.level}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderTopicGroupsHtml() {
    const list = getFilteredTopics();
    if (list.length === 0) {
      return `<div class="card" style="text-align:center; color:var(--text-muted);">Ничего не найдено по текущему фильтру. Попробуй выбрать «Все уровни» или очистить поиск.</div>`;
    }

    // Group topics appropriately
    const groups = new Map();
    if (state.section === 'all') {
      // Group by CEFR level (A1 -> C1)
      const order = ['A1', 'A2', 'B1', 'B2', 'C1'];
      const labels = {
        A1: 'Уровень A1 · Beginner (База)',
        A2: 'Уровень A2 · Elementary (Уверенная база)',
        B1: 'Уровень B1 · Intermediate (Средний)',
        B2: 'Уровень B2 · Upper-Intermediate (Выше среднего)',
        C1: 'Уровень C1 · Advanced (Продвинутый)'
      };
      order.forEach(lv => {
        const items = list.filter(t => t.level === lv);
        if (items.length) groups.set(labels[lv], items);
      });
    } else {
      list.forEach(t => {
        const meta = state.section === 'oge' ? t.oge : t.ege;
        const gName = meta.group;
        if (!groups.has(gName)) groups.set(gName, []);
        groups.get(gName).push(t);
      });
    }

    let html = '';
    groups.forEach((items, groupName) => {
      html += `
        <div class="group-block">
          <div class="group-header">
            <h2 class="group-title">${escapeHtml(groupName)}</h2>
            <span class="group-note">${items.length} ${items.length === 1 ? 'тема' : (items.length < 5 ? 'темы' : 'тем')}</span>
          </div>
          <div class="topic-grid">
            ${items.map(renderTopicCardHtml).join('')}
          </div>
        </div>
      `;
    });
    return html;
  }

  function renderTopicCardHtml(t) {
    const examMeta = state.section === 'oge' ? t.oge : (state.section === 'ege' ? t.ege : null);
    const affixesHtml = t.affixes
      ? `<div class="affix-pills">${t.affixes.map(a => `<span class="affix-pill">${escapeHtml(a)}</span>`).join('')}</div>`
      : '';
    const isCompleted = state.done.has(`topic_${t.id}`);

    return `
      <button type="button" class="topic-card" data-open-topic="${t.id}">
        <div style="display:flex; flex-direction:column; gap:8px;">
          <div class="topic-badges">
            <span class="badge level-${t.level}">${t.level}</span>
            ${examMeta ? `<span class="badge task-code">Задания ${escapeHtml(examMeta.code)}</span>` : ''}
            ${t.hasFullLesson ? `<span class="badge ready">★ Полный урок</span>` : `<span class="badge">Карточка + мини-тест</span>`}
            ${isCompleted ? `<span class="badge ready">✓ Пройдено</span>` : ''}
          </div>
          <h3 class="topic-title">${escapeHtml(t.title)}</h3>
          <p class="topic-desc">${escapeHtml(t.shortDesc)}</p>
          ${affixesHtml}
        </div>
        <div class="topic-footer">
          <span>${t.hasFullLesson ? 'Лонгрид + аудио + практика' : 'Правило + совет + 1 задание'}</span>
          <strong style="color:var(--primary);">Открыть →</strong>
        </div>
      </button>
    `;
  }

  function bindCatalogFilters() {
    root.querySelectorAll('[data-level]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.level = btn.dataset.level;
        render();
      });
    });

    const searchInput = document.getElementById('topic-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInp = document.getElementById('topic-search');
        if (nextInp) {
          nextInp.focus();
          nextInp.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelectorAll('[data-open-topic]').forEach(card => {
      card.addEventListener('click', () => {
        state.activeTopicId = card.dataset.openTopic;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // ---------- Exam Trainer (ФИПИ style: Base Word in CAPS) ----------
  function renderExamTrainerHtml(secKey) {
    const tasks = LESSONS.examTrainers[secKey] || [];
    const label = secKey === 'oge' ? 'ОГЭ (задания 20–28 и 29–34)' : 'ЕГЭ (задания 19–24 и 25–29)';

    const cardsHtml = tasks.map((t, idx) => `
      <div class="exam-task-card" data-exam-id="${t.id}">
        <div>
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <span class="badge task-code">${escapeHtml(t.taskCode)}</span>
            ${state.done.has(t.id) ? '<span class="badge ready">✓ Верно</span>' : ''}
          </div>
          <p style="margin:0 0 10px; font-size:15px; line-height:1.7;">
            <strong>${idx + 1}.</strong> ${escapeHtml(t.before)}
            <input type="text" class="inline-input exam-input" autocomplete="off" spellcheck="false" placeholder="впиши форму..." />
            ${escapeHtml(t.after)}
          </p>
          <button type="button" class="primary-btn exam-check-btn">Проверить ответ</button>
          <div class="feedback hidden exam-fb"></div>
        </div>
        <div class="exam-word-box">
          <div class="exam-word-label">Исходное слово</div>
          <div class="exam-word-caps">${escapeHtml(t.baseWord)}</div>
        </div>
      </div>
    `).join('');

    return `
      <div class="card">
        <h2>Тренажёр в формате ФИПИ · ${label}</h2>
        <p style="margin:0 0 16px; font-size:13px; color:var(--text-muted);">
          Преобразуй слово справа (написано ЗАГЛАВНЫМИ) так, чтобы оно грамматически и лексически соответствовало тексту.
        </p>
        ${cardsHtml}
      </div>
    `;
  }

  function bindExamTrainer() {
    const tasks = LESSONS.examTrainers[state.section] || [];
    const map = Object.fromEntries(tasks.map(t => [t.id, t]));

    root.querySelectorAll('.exam-task-card').forEach(card => {
      const task = map[card.dataset.examId];
      const input = card.querySelector('.exam-input');
      const btn = card.querySelector('.exam-check-btn');
      const fb = card.querySelector('.exam-fb');

      function check() {
        const val = norm(input.value);
        fb.classList.remove('hidden', 'ok', 'err');
        if (!val) {
          fb.classList.add('err');
          fb.textContent = 'Сначала впиши ответ в пропуск.';
          return;
        }
        const ok = task.accept.map(norm).includes(val);
        fb.classList.add(ok ? 'ok' : 'err');
        if (ok) {
          fb.innerHTML = `<strong>✅ Верно!</strong> ${escapeHtml(task.explain)}`;
          markDone(task.id);
        } else {
          fb.innerHTML = `<strong>❌ Не совсем.</strong> Подсказка: ${escapeHtml(task.explain)}`;
        }
      }

      btn.addEventListener('click', check);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    });
  }

  // ---------- Topic / Full Lesson Page ----------
  function renderTopicPage(topicId) {
    const topic = CATALOG.topics.find(t => t.id === topicId);
    if (!topic) {
      state.activeTopicId = null;
      render();
      return;
    }

    const full = LESSONS.fullLessons[topicId];
    const badges = `
      <div class="topic-badges">
        <span class="badge level-${topic.level}">Уровень ${topic.level}</span>
        ${topic.oge ? `<span class="badge task-code">ОГЭ · ${escapeHtml(topic.oge.code)}</span>` : ''}
        ${topic.ege ? `<span class="badge task-code">ЕГЭ · ${escapeHtml(topic.ege.code)}</span>` : ''}
        ${full ? `<span class="badge ready">${escapeHtml(full.readTime)}</span>` : ''}
      </div>
    `;

    const backBar = `
      <div class="back-bar">
        <button type="button" id="back-to-catalog" class="icon-btn">← Назад к списку тем</button>
        ${badges}
      </div>
    `;

    if (full) {
      renderFullLessonHtml(backBar, topic, full);
    } else {
      renderBlueprintTopicHtml(backBar, topic);
    }

    document.getElementById('back-to-catalog').addEventListener('click', () => {
      state.activeTopicId = null;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function renderFullLessonHtml(backBar, topic, full) {
    const dialogueHtml = full.dialogue.map(line => `
      <div class="dialogue-row">
        <span class="avatar ${line.cls}">${escapeHtml(line.who)}</span>
        <div style="flex:1;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <span>${line.en}</span>
            <button type="button" class="audio-btn" data-speak="${escapeHtml(line.speak)}" aria-label="Озвучить">🔊</button>
            <button type="button" class="tr-btn">перевод</button>
          </div>
          <p class="tr-text hidden">${escapeHtml(line.ru)}</p>
        </div>
      </div>
    `).join('');

    const usesHtml = full.uses.map(u => `
      <div class="subcard">
        <div style="font-size:12px; font-weight:700; color:var(--primary); margin-bottom:4px;">${escapeHtml(u.title)}</div>
        <div style="font-weight:600; margin-bottom:2px;">${escapeHtml(u.ex)}</div>
        <div style="font-size:12px; color:var(--text-muted);">${escapeHtml(u.ru)}</div>
      </div>
    `).join('');

    const builderBtns = full.builderModes.map((m, i) => `
      <button type="button" class="pill-btn builder-mode-btn ${i === 0 ? 'active' : ''}" data-bmode="${i}">${escapeHtml(m.label)}</button>
    `).join('');

    const mcOpts = full.microCheck.options.map((o, i) => `
      <button type="button" class="pill-btn mc-opt-btn" data-mc-idx="${i}">${escapeHtml(o.text)}</button>
    `).join('');

    const practiceHtml = full.practice.map((p, idx) => {
      if (p.type === 'fill') {
        const parts = p.prompt.split('___');
        return `
          <div class="subcard lesson-fill" data-p-idx="${idx}" style="margin-bottom:10px;">
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
              <span><strong>${idx + 1}.</strong> ${escapeHtml(parts[0])}</span>
              <input type="text" class="inline-input fill-inp" autocomplete="off" spellcheck="false" placeholder="введи форму..." />
              <span>${escapeHtml(parts[1] || '')}</span>
              <button type="button" class="primary-btn fill-btn">OK</button>
            </div>
            <div class="feedback hidden fill-fb"></div>
          </div>
        `;
      }
      return `
        <div class="subcard lesson-builder" data-p-idx="${idx}" style="margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span style="font-size:13px;"><strong>${idx + 1}. Собери фразу:</strong> «${escapeHtml(p.ru)}»</span>
            <button type="button" class="tr-btn b-reset">Сбросить</button>
          </div>
          <div class="slots-box b-slots" style="margin-bottom:8px;"></div>
          <div class="b-bank" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;"></div>
          <button type="button" class="primary-btn b-check">Проверить</button>
          <div class="feedback hidden b-fb"></div>
        </div>
      `;
    }).join('');

    root.innerHTML = `
      <div class="lesson-shell">
        ${backBar}
        <div class="card">
          <h2>${escapeHtml(topic.title)}</h2>
          <p style="margin:0 0 14px; color:var(--text-muted); font-size:14px;">${escapeHtml(topic.shortDesc)}</p>
          <div class="subcard">
            <div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">${escapeHtml(full.dialogueTitle)}</div>
            ${dialogueHtml}
          </div>
        </div>

        <div class="card">
          <h3>Визуальный таймлайн и употребление</h3>
          <div class="subcard" style="margin-bottom:12px;">${full.timelineSvg}</div>
          <div class="grid-2" style="margin-bottom:12px;">${usesHtml}</div>
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span style="font-size:12px; font-weight:700; color:var(--text-muted);">Слова-маркеры:</span>
            ${full.markers.map(m => `<span class="badge">${escapeHtml(m)}</span>`).join('')}
          </div>
        </div>

        <div class="card">
          <h3>Интерактивный конструктор формул</h3>
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">${builderBtns}</div>
          <div id="lesson-formula-cards" class="grid-3" style="margin-bottom:12px;"></div>
          <details class="spoiler" style="margin-bottom:14px;">
            <summary>${escapeHtml(full.spoilerTitle)}</summary>
            <div style="margin-top:8px; font-size:13px; color:var(--text-muted);">${full.spoilerHtml}</div>
          </details>
          <div class="subcard" style="border-color:var(--primary-border); background:var(--primary-soft);">
            <div style="font-size:12px; font-weight:800; color:var(--primary); margin-bottom:6px;">⚡ Быстрая проверка</div>
            <div style="font-weight:600; margin-bottom:10px;">${escapeHtml(full.microCheck.question)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">${mcOpts}</div>
            <div id="lesson-mc-fb" class="feedback hidden"></div>
          </div>
        </div>

        <div class="card">
          <h3>Практика с умным разбором ошибок</h3>
          ${practiceHtml}
        </div>
      </div>
    `;

    // Bind translations
    root.querySelectorAll('.tr-btn').forEach(btn => {
      if (btn.classList.contains('b-reset')) return;
      btn.addEventListener('click', () => {
        const t = btn.closest('div').parentElement.querySelector('.tr-text');
        const hidden = t.classList.toggle('hidden');
        btn.textContent = hidden ? 'перевод' : 'скрыть';
      });
    });

    // Bind formula mode switcher
    function renderBuilderCards(idx) {
      const cards = full.builderModes[idx].cards;
      document.getElementById('lesson-formula-cards').innerHTML = cards.map(c => `
        <div class="subcard" style="display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong style="font-size:12px; color:var(--primary);">${escapeHtml(c.sign)}</strong>
              <button type="button" class="audio-btn" data-speak="${escapeHtml(c.speak)}">🔊</button>
            </div>
            <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">${c.formula}</div>
            <div style="font-size:14px;">${c.ex}</div>
          </div>
          <div style="font-size:12px; color:var(--text-muted); padding-top:6px; border-top:1px solid var(--border-soft);">${escapeHtml(c.note)}</div>
        </div>
      `).join('');
    }
    renderBuilderCards(0);
    root.querySelectorAll('.builder-mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('.builder-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderBuilderCards(Number(btn.dataset.bmode));
      });
    });

    // Bind micro-check
    root.querySelectorAll('.mc-opt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const opt = full.microCheck.options[Number(btn.dataset.mcIdx)];
        const fb = document.getElementById('lesson-mc-fb');
        fb.classList.remove('hidden', 'ok', 'err');
        fb.classList.add(opt.ok ? 'ok' : 'err');
        fb.innerHTML = (opt.ok ? '<strong>✅ </strong>' : '<strong>❌ </strong>') + escapeHtml(opt.msg);
        if (opt.ok) markDone(`mc_${topic.id}`);
      });
    });

    // Bind fill practice
    root.querySelectorAll('.lesson-fill').forEach(box => {
      const p = full.practice[Number(box.dataset.pIdx)];
      const inp = box.querySelector('.fill-inp');
      const btn = box.querySelector('.fill-btn');
      const fb = box.querySelector('.fill-fb');
      function check() {
        const val = norm(inp.value);
        fb.classList.remove('hidden', 'ok', 'err');
        if (!val) { fb.classList.add('err'); fb.textContent = 'Введи ответ.'; return; }
        const ok = p.accept.map(norm).includes(val);
        fb.classList.add(ok ? 'ok' : 'err');
        if (ok) {
          fb.innerHTML = `<strong>✅ Верно!</strong> ${escapeHtml(p.explain)}`;
          markDone(p.id);
          markDone(`topic_${topic.id}`);
        } else {
          const customHint = p.hints && p.hints[val];
          fb.innerHTML = `<strong>❌ </strong>${escapeHtml(customHint || p.explain)}`;
        }
      }
      btn.addEventListener('click', check);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    });

    // Bind builder practice
    root.querySelectorAll('.lesson-builder').forEach(box => {
      const p = full.practice[Number(box.dataset.pIdx)];
      const slots = box.querySelector('.b-slots');
      const bank = box.querySelector('.b-bank');
      const fb = box.querySelector('.b-fb');
      let picked = [];

      function draw() {
        slots.innerHTML = picked.length
          ? ''
          : '<span style="font-size:12px; color:var(--text-muted);">Кликай по словам ниже...</span>';
        picked.forEach((wordIdx, pos) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'word-chip picked';
          chip.textContent = p.words[wordIdx];
          chip.addEventListener('click', () => { picked.splice(pos, 1); fb.classList.add('hidden'); draw(); });
          slots.appendChild(chip);
        });
        bank.innerHTML = '';
        p.words.forEach((w, idx) => {
          const used = picked.includes(idx);
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.disabled = used;
          chip.className = 'word-chip' + (used ? ' used' : '');
          chip.textContent = w;
          chip.addEventListener('click', () => { picked.push(idx); fb.classList.add('hidden'); draw(); });
          bank.appendChild(chip);
        });
      }
      box.querySelector('.b-reset').addEventListener('click', () => { picked = []; fb.classList.add('hidden'); draw(); });
      box.querySelector('.b-check').addEventListener('click', () => {
        const res = picked.map(i => p.words[i]).join(' ');
        const ok = res === p.answer;
        fb.classList.remove('hidden', 'ok', 'err');
        fb.classList.add(ok ? 'ok' : 'err');
        if (ok) {
          fb.innerHTML = `<strong>✅ Верно!</strong> ${escapeHtml(p.answer)}`;
          markDone(p.id);
          markDone(`topic_${topic.id}`);
        } else {
          fb.innerHTML = '<strong>❌ Попробуй переставить слова.</strong>';
        }
      });
      draw();
    });
  }

  // ---------- Blueprint Topic Card (for syllabus topics ready to expand) ----------
  function renderBlueprintTopicHtml(backBar, topic) {
    const affixesHtml = topic.affixes
      ? `<div style="margin:12px 0;"><div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">Обязательные префиксы и суффиксы по программе:</div><div class="affix-pills">${topic.affixes.map(a => `<span class="affix-pill">${escapeHtml(a)}</span>`).join('')}</div></div>`
      : '';

    const drill = topic.miniDrill;
    const drillParts = drill ? drill.prompt.split('___') : [];

    root.innerHTML = `
      <div class="lesson-shell">
        ${backBar}
        <div class="card">
          <h2>${escapeHtml(topic.title)}</h2>
          <p style="margin:0 0 12px; color:var(--text-muted);">${escapeHtml(topic.shortDesc)}</p>
          ${affixesHtml}
          <div class="subcard" style="margin-bottom:12px;">
            <strong style="font-size:13px; display:block; margin-bottom:6px;">Ключевое правило</strong>
            <div style="font-size:14px; white-space:pre-line;">${escapeHtml(topic.summary || '')}</div>
          </div>
          <div class="subcard" style="border-color:color-mix(in srgb, var(--end) 40%, transparent); background:var(--end-soft);">
            <strong style="font-size:13px; display:block; margin-bottom:4px;">🎯 Совет / Экзаменационная ловушка</strong>
            <div style="font-size:13px;">${escapeHtml(topic.examTip || '')}</div>
          </div>
        </div>

        ${drill ? `
        <div class="card">
          <h3>Мини-практика по теме</h3>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px;">
            <span>${escapeHtml(drillParts[0])}</span>
            <input id="bp-input" type="text" class="inline-input" autocomplete="off" spellcheck="false" placeholder="введи ответ..." />
            <span>${escapeHtml(drillParts[1] || '')}</span>
            <button id="bp-check" type="button" class="primary-btn">Проверить</button>
          </div>
          <div id="bp-fb" class="feedback hidden"></div>
        </div>
        ` : ''}

        <div class="source-banner">
          <span>🛠 Это черновая карточка темы. Чтобы превратить её в полный интерактивный лонгрид, добавь ключ <code>'${escapeHtml(topic.id)}'</code> в <code>data/lessons.js</code>.</span>
        </div>
      </div>
    `;

    if (drill) {
      const inp = document.getElementById('bp-input');
      const fb = document.getElementById('bp-fb');
      const accept = [drill.answer, ...(drill.altAnswers || [])].map(norm);

      function check() {
        const val = norm(inp.value);
        fb.classList.remove('hidden', 'ok', 'err');
        if (!val) { fb.classList.add('err'); fb.textContent = 'Сначала введи ответ.'; return; }
        const ok = accept.includes(val);
        fb.classList.add(ok ? 'ok' : 'err');
        if (ok) {
          fb.innerHTML = `<strong>✅ Верно!</strong> ${escapeHtml(drill.explain)}`;
          markDone(`topic_${topic.id}`);
        } else {
          fb.innerHTML = `<strong>❌ Не совсем.</strong> Подсказка: ${escapeHtml(drill.explain)}`;
        }
      }

      document.getElementById('bp-check').addEventListener('click', check);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    }
  }

  // ---------- Init ----------
  syncHeader();
  updateGlobalProgress();
  render();
})();
