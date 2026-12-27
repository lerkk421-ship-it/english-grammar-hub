/* =====================================================================
   Полные интерактивные уроки (6 времён) + Тренажёры ОГЭ и ЕГЭ (ФИПИ)
   Подключается через window.GRAMMAR_LESSONS
   ===================================================================== */

window.GRAMMAR_LESSONS = {
  fullLessons: {
    'present-simple': {
      readTime: '~6 мин',
      dialogueTitle: 'Сценка: Утро понедельника',
      dialogue: [
        { who: 'А', cls: '', en: 'What time <span class="tok-aux">do</span> you usually wake up?', speak: 'What time do you usually wake up?', ru: 'Во сколько ты обычно просыпаешься?' },
        { who: 'Л', cls: 'b', en: 'I <span class="tok-adv">always</span> wake up at 7. My sister wake<span class="tok-end">s</span> up at 6.', speak: 'I always wake up at seven. My sister wakes up at six.', ru: 'Я всегда просыпаюсь в 7. Моя сестра встаёт в 6.' },
        { who: 'А', cls: '', en: '<span class="tok-aux">Does</span> she drink coffee before running?', speak: 'Does she drink coffee before running?', ru: 'Она пьёт кофе перед пробежкой?' },
        { who: 'Л', cls: 'b', en: 'No, she <span class="tok-aux">doesn\'t</span>. She <span class="tok-aux">is</span> <span class="tok-adv">never</span> tired!', speak: "No, she doesn't. She is never tired!", ru: 'Нет. Она никогда не бывает уставшей!' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Present Simple">
        <line x1="25" y1="45" x2="575" y2="45" stroke="var(--border)" stroke-width="2"/>
        <circle cx="120" cy="45" r="8" fill="var(--primary)"/>
        <circle cx="210" cy="45" r="8" fill="var(--primary)"/>
        <circle cx="300" cy="45" r="8" fill="var(--primary)"/>
        <circle cx="390" cy="45" r="8" fill="var(--primary)"/>
        <circle cx="480" cy="45" r="8" fill="var(--primary)"/>
        <text x="300" y="22" font-size="12" font-weight="700" fill="var(--primary)" text-anchor="middle">Повторяется регулярно / всегда верно</text>
        <text x="300" y="78" font-size="12" fill="var(--text-muted)" text-anchor="middle">Пн · Вт · Ср · Чт · Пт</text>
      </svg>`,
      uses: [
        { title: '1. Привычки и регулярность', ex: 'I walk to school every day.', ru: 'Я каждый день хожу в школу пешком.' },
        { title: '2. Факты и законы природы', ex: 'Water boils at 100°C.', ru: 'Вода кипит при 100 °C.' },
        { title: '3. Мнения и состояния', ex: 'She likes music and knows French.', ru: 'Ей нравится музыка, и она знает французский.' },
        { title: '4. Расписания', ex: 'The train leaves at 8:30.', ru: 'Поезд отправляется в 8:30.' }
      ],
      markers: ['always', 'usually', 'often', 'sometimes', 'never', 'every day/week', 'on Mondays', 'once a week'],
      builderModes: [
        {
          label: 'I / you / we / they',
          cards: [
            { sign: '+ Утверждение', formula: 'Подлежащее + V1', ex: 'We <strong>play</strong> tennis.', speak: 'We play tennis.', note: 'Без окончания.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">don\'t</span> + V1', ex: 'We <span class="tok-aux">don\'t</span> play tennis.', speak: "We don't play tennis.", note: 'Полная форма: do not.' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Do</span> + подлежащее + V1?', ex: '<span class="tok-aux">Do</span> you speak English?', speak: 'Do you speak English?', note: 'Yes, I do. / No, I don\'t.' }
          ]
        },
        {
          label: 'He / she / it / My sister (ед. ч.)',
          cards: [
            { sign: '+ Утверждение', formula: 'Подлежащее + V<span class="tok-end">-s/-es</span>', ex: 'My sister work<span class="tok-end">s</span> in a shop.', speak: 'My sister works in a shop.', note: 'study → studies, have → has.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">doe<span class="tok-end">s</span>n\'t</span> + V1', ex: 'He <span class="tok-aux">doesn\'t</span> like coffee.', speak: "He doesn't like coffee.", note: 'Буква -s ушла в doesn\'t!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Doe<span class="tok-end">s</span></span> + подлежащее + V1?', ex: '<span class="tok-aux">Does</span> she watch TV?', speak: 'Does she watch TV?', note: 'После does глагол без -s!' }
          ]
        },
        {
          label: 'Глагол be (am / is / are)',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">am / is / are</span>', ex: 'He <span class="tok-aux">is</span> <span class="tok-adv">always</span> kind.', speak: 'He is always kind.', note: 'Наречие частоты стоит ПОСЛЕ be.' },
            { sign: '− Отрицание', formula: 'am not / isn\'t / aren\'t', ex: 'She <span class="tok-aux">isn\'t</span> tired.', speak: "She isn't tired.", note: 'Без do / does!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Am / Is / Are</span> + подлежащее?', ex: '<span class="tok-aux">Are</span> you ready?', speak: 'Are you ready?', note: 'Yes, I am (не Yes, I\'m!).' }
          ]
        }
      ],
      spoilerTitle: '🔎 На заметку: произношение -s (/s/, /z/, /ɪz/) и вопрос Who lives here?',
      spoilerHtml: '<p>Окончание звучит как <strong>/s/</strong> после глухих (<em>works, likes</em>), <strong>/z/</strong> после звонких и гласных (<em>reads, plays</em>), <strong>/ɪz/</strong> после шипящих (<em>watches, fixes</em>).</p><p>Если <em>Who</em> само является подлежащим, do/does не нужен: <strong>Who lives here?</strong></p>',
      microCheck: {
        question: 'Выбери верный вопрос: «Твой брат играет в теннис?»',
        options: [
          { text: 'Does your brother plays tennis?', ok: false, msg: 'После Does смысловой глагол всегда без -s!' },
          { text: 'Does your brother play tennis?', ok: true, msg: 'Точно! Окончание -s уже в Does, поэтому просто play.' },
          { text: 'Do your brother play tennis?', ok: false, msg: 'Your brother = he (ед. ч.), нужен помощник Does.' }
        ]
      },
      practice: [
        {
          id: 'ps_1',
          type: 'fill',
          prompt: 'My sister ___ (study) French every week.',
          accept: ['studies'],
          hints: {
            studys: 'Согласная d + y → меняется на -ies: studies.',
            study: 'My sister = she (ед. ч.), нужно окончание: studies.'
          },
          explain: 'Правило согласная + y в 3-м лице ед. ч.: study → studies.'
        },
        {
          id: 'ps_2',
          type: 'fill',
          prompt: 'He ___ (not / have) a car, so he takes the bus.',
          accept: ["doesn't have", 'does not have'],
          hints: {
            "doesn't has": 'После doesn\'t глагол возвращается в начальную форму: doesn\'t have!',
            "don't have": 'С местоимением He нужен помощник doesn\'t.'
          },
          explain: 'Отрицание для He: doesn\'t + начальная форма have.'
        },
        {
          id: 'ps_3',
          type: 'builder',
          ru: 'Я всегда езжу в школу на автобусе.',
          words: ['always', 'go', 'I', 'by bus.', 'to school'],
          answer: 'I always go to school by bus.'
        }
      ]
    },

    'present-continuous': {
      readTime: '~6 мин',
      dialogueTitle: 'Сценка: Звонок по телефону',
      dialogue: [
        { who: 'М', cls: '', en: 'What <span class="tok-aux">are</span> you do<span class="tok-end">ing</span> right now?', speak: 'What are you doing right now?', ru: 'Что ты делаешь прямо сейчас?' },
        { who: 'С', cls: 'b', en: 'I<span class="tok-aux">\'m</span> mak<span class="tok-end">ing</span> pasta, and Sam <span class="tok-aux">is</span> runn<span class="tok-end">ing</span> in the park.', speak: "I'm making pasta, and Sam is running in the park.", ru: 'Я готовлю пасту, а Сэм бегает в парке.' },
        { who: 'М', cls: '', en: 'I <strong>love</strong> pasta! <span class="tok-aux">Are</span> you stay<span class="tok-end">ing</span> home tonight?', speak: 'I love pasta! Are you staying home tonight?', ru: 'Обожаю пасту! Ты остаёшься дома сегодня вечером?' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Present Continuous">
        <line x1="25" y1="48" x2="575" y2="48" stroke="var(--border)" stroke-width="2"/>
        <rect x="200" y="32" width="200" height="32" rx="16" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>
        <circle cx="300" cy="48" r="6" fill="var(--end)"/>
        <text x="300" y="22" font-size="12" font-weight="700" fill="var(--primary)" text-anchor="middle">В ПРОЦЕССЕ (началось и ещё идёт)</text>
        <text x="300" y="80" font-size="12" font-weight="700" fill="var(--text)" text-anchor="middle">Сейчас (now)</text>
      </svg>`,
      uses: [
        { title: '1. Прямо сейчас', ex: 'She is talking on the phone.', ru: 'Она разговаривает по телефону.' },
        { title: '2. Временная ситуация', ex: 'She is living with her aunt this month.', ru: 'В этом месяце она живёт у тёти.' },
        { title: '3. Изменение / развитие', ex: 'The weather is getting warmer.', ru: 'Погода становится теплее.' },
        { title: '4. Личный план на будущее', ex: 'I\'m meeting Sam after school.', ru: 'Я встречаюсь с Сэмом после школы.' }
      ],
      markers: ['now', 'right now', 'at the moment', 'currently', 'today', 'this week/month'],
      builderModes: [
        {
          label: 'I → am',
          cards: [
            { sign: '+ Утверждение', formula: 'I + <span class="tok-aux">am (\'m)</span> + V<span class="tok-end">-ing</span>', ex: 'I<span class="tok-aux">\'m</span> read<span class="tok-end">ing</span> a book.', speak: "I'm reading a book.", note: 'Обе части (be + -ing) обязательны.' },
            { sign: '− Отрицание', formula: 'I + <span class="tok-aux">\'m not</span> + V<span class="tok-end">-ing</span>', ex: 'I<span class="tok-aux">\'m not</span> sleep<span class="tok-end">ing</span>.', speak: "I'm not sleeping.", note: 'Без don\'t!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Am</span> I + V<span class="tok-end">-ing</span>?', ex: '<span class="tok-aux">Am</span> I interrupt<span class="tok-end">ing</span>?', speak: 'Am I interrupting?', note: 'Yes, I am (не Yes, I\'m!).' }
          ]
        },
        {
          label: 'He / she / it → is',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">is (\'s)</span> + V<span class="tok-end">-ing</span>', ex: 'She <span class="tok-aux">is</span> mak<span class="tok-end">ing</span> dinner.', speak: 'She is making dinner.', note: 'Немая -e убирается: making.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">isn\'t</span> + V<span class="tok-end">-ing</span>', ex: 'He <span class="tok-aux">isn\'t</span> watch<span class="tok-end">ing</span> TV.', speak: "He isn't watching TV.", note: 'Не doesn\'t watching!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Is</span> + подлеж. + V<span class="tok-end">-ing</span>?', ex: '<span class="tok-aux">Is</span> Sam runn<span class="tok-end">ing</span>?', speak: 'Is Sam running?', note: 'run → running (но fix → fixing!).' }
          ]
        },
        {
          label: 'You / we / they → are',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">are (\'re)</span> + V<span class="tok-end">-ing</span>', ex: 'They <span class="tok-aux">are</span> play<span class="tok-end">ing</span> outside.', speak: 'They are playing outside.', note: 'С мн. ч. всегда are.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">aren\'t</span> + V<span class="tok-end">-ing</span>', ex: 'We <span class="tok-aux">aren\'t</span> wait<span class="tok-end">ing</span>.', speak: "We aren't waiting.", note: 'Или We\'re not waiting.' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Are</span> + подлеж. + V<span class="tok-end">-ing</span>?', ex: '<span class="tok-aux">Are</span> they com<span class="tok-end">ing</span>?', speak: 'Are they coming?', note: 'Yes, they are. / No, they aren\'t.' }
          ]
        }
      ],
      spoilerTitle: '🔎 Глаголы состояния (Stative Verbs) и исключения удвоения (w, x, y)',
      spoilerHtml: '<p><strong>Глаголы состояния</strong> (<em>know, understand, want, need, like, love, believe, own</em>) не ставятся в Continuous: правильно <strong>I don\'t understand</strong>. Но <em>have</em> и <em>think</em> меняют смысл: <em>I have a car</em> (владею) vs <em>I\'m having lunch</em> (обедаю).</p><p><strong>Удвоение перед -ing:</strong> run → running, sit → sitting, <strong>кроме w, x, y</strong>: fix → fixing, snow → snowing.</p>',
      microCheck: {
        question: 'Как правильно: «Я не понимаю этот вопрос»?',
        options: [
          { text: 'I am not understanding this question.', ok: false, msg: 'Understand — глагол состояния, он не ставится в Continuous!' },
          { text: 'I don\'t understand this question.', ok: true, msg: 'Верно! С глаголами состояния используется Present Simple.' }
        ]
      },
      practice: [
        {
          id: 'pc_1',
          type: 'fill',
          prompt: 'Sam ___ (run) in the park right now.',
          accept: ['is running', "'s running"],
          hints: {
            'is runing': 'В коротком слове run (согл.+гл.+согл.) буква n удваивается: is running.',
            running: 'Не забывай глагол be: is running!'
          },
          explain: 'Present Continuous для Sam: is + running (с удвоенной n).'
        },
        {
          id: 'pc_2',
          type: 'fill',
          prompt: 'My brother ___ (make) breakfast at the moment.',
          accept: ['is making', "'s making"],
          hints: {
            'is makeing': 'Немая -e на конце make выпадает перед -ing: is making.'
          },
          explain: 'Немая -e исчезает перед -ing: is making.'
        },
        {
          id: 'pc_3',
          type: 'builder',
          ru: 'Твои друзья ждут тебя?',
          words: ['waiting', 'your friends', 'Are', 'for you?'],
          answer: 'Are your friends waiting for you?'
        }
      ]
    },

    'past-simple': {
      readTime: '~6 мин',
      dialogueTitle: 'Сценка: Как прошли выходные?',
      dialogue: [
        { who: 'К', cls: '', en: '<span class="tok-aux">Did</span> you go to the concert on Saturday?', speak: 'Did you go to the concert on Saturday?', ru: 'Ты ходил на концерт в субботу?' },
        { who: 'Д', cls: 'b', en: 'Yes! I <span class="tok-end">went</span> with Max. We watch<span class="tok-end">ed</span> the band and <span class="tok-end">ate</span> pizza.', speak: 'Yes! I went with Max. We watched the band and ate pizza.', ru: 'Да! Я ходил с Максом. Мы послушали группу и поели пиццу.' },
        { who: 'К', cls: '', en: '<span class="tok-aux">Was</span> it crowded?', speak: 'Was it crowded?', ru: 'Там было многолюдно?' },
        { who: 'Д', cls: 'b', en: 'No, it <span class="tok-aux">wasn\'t</span>. We <span class="tok-aux">didn\'t</span> wait at all!', speak: "No, it wasn't. We didn't wait at all!", ru: 'Нет. Мы вообще не ждали!' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Past Simple">
        <line x1="25" y1="48" x2="575" y2="48" stroke="var(--border)" stroke-width="2"/>
        <circle cx="190" cy="48" r="10" fill="var(--primary)"/>
        <line x1="410" y1="24" x2="410" y2="66" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="190" y="24" font-size="12" font-weight="700" fill="var(--primary)" text-anchor="middle">Завершённый факт (V2 / -ed)</text>
        <text x="410" y="80" font-size="12" font-weight="700" fill="var(--text)" text-anchor="middle">Сейчас</text>
      </svg>`,
      uses: [
        { title: '1. Точка в прошлом', ex: 'I visited Rome in 2023.', ru: 'Я побывал в Риме в 2023 году.' },
        { title: '2. Цепочка действий', ex: 'He came home and made tea.', ru: 'Он пришёл домой и заварил чай.' },
        { title: '3. Привычка в прошлом', ex: 'We played chess every Sunday.', ru: 'Раньше мы играли в шахматы по воскресеньям.' }
      ],
      markers: ['yesterday', 'last week/year', 'two days ago', 'in 2022', 'when I was a kid'],
      builderModes: [
        {
          label: 'Правильные (-ed)',
          cards: [
            { sign: '+ Утверждение', formula: 'Все лица + V<span class="tok-end">-ed</span>', ex: 'She watch<span class="tok-end">ed</span> a film.', speak: 'She watched a film.', note: 'study → studied, stop → stopped.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">didn\'t</span> + V1', ex: 'She <span class="tok-aux">didn\'t</span> watch TV.', speak: "She didn't watch TV.", note: 'Окончание -ed уходит!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Did</span> + подлеж. + V1?', ex: '<span class="tok-aux">Did</span> you watch it?', speak: 'Did you watch it?', note: 'Yes, I did. / No, I didn\'t.' }
          ]
        },
        {
          label: 'Неправильные (V2)',
          cards: [
            { sign: '+ Утверждение', formula: 'Все лица + <span class="tok-end">V2</span>', ex: 'We <span class="tok-end">went</span> home early.', speak: 'We went home early.', note: 'go → went, buy → bought, see → saw.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">didn\'t</span> + V1', ex: 'We <span class="tok-aux">didn\'t</span> go there.', speak: "We didn't go there.", note: 'Не didn\'t went!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Did</span> + подлеж. + V1?', ex: '<span class="tok-aux">Did</span> you buy a ticket?', speak: 'Did you buy a ticket?', note: 'После Did всегда V1.' }
          ]
        },
        {
          label: 'Глагол be (was / were)',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">was / were</span>', ex: 'It <span class="tok-aux">was</span> great.', speak: 'It was great.', note: 'I/he/she/it → was; you/we/they → were.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">wasn\'t / weren\'t</span>', ex: 'They <span class="tok-aux">weren\'t</span> late.', speak: "They weren't late.", note: 'Без didn\'t!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Was / Were</span> + подлеж.?', ex: '<span class="tok-aux">Were</span> you at home?', speak: 'Were you at home?', note: 'Yes, I was. / No, I wasn\'t.' }
          ]
        }
      ],
      spoilerTitle: '🔎 Произношение -ed (/t/, /d/, /ɪd/) и вопрос Who called you?',
      spoilerHtml: '<p><strong>/t/</strong>: worked, watched · <strong>/d/</strong>: played, lived · <strong>/ɪd/</strong> (после t/d): wanted, needed. В вопросе к подлежащему <em>did</em> не ставится: <strong>Who called you?</strong></p>',
      microCheck: {
        question: 'Выбери верное предложение:',
        options: [
          { text: 'Did you saw him yesterday?', ok: false, msg: 'После Did смысловой глагол возвращается в начальную форму (see).' },
          { text: 'Did you see him yesterday?', ok: true, msg: 'Верно! Did + V1 (see).' }
        ]
      },
      practice: [
        {
          id: 'pasts_1',
          type: 'fill',
          prompt: 'She ___ (study) Spanish last year.',
          accept: ['studied'],
          hints: { studyed: 'Согласная d + y → studied.' },
          explain: 'Правильный глагол на согласная + y в Past Simple: studied.'
        },
        {
          id: 'pasts_2',
          type: 'fill',
          prompt: 'We ___ (not / go) to the party on Friday.',
          accept: ["didn't go", 'did not go'],
          hints: { "didn't went": 'После didn\'t возвращаем начальную форму: didn\'t go!' },
          explain: 'Отрицание в Past Simple: didn\'t + V1 (go).'
        },
        {
          id: 'pasts_3',
          type: 'builder',
          ru: 'Где ты купил эту куртку?',
          words: ['did', 'this jacket?', 'Where', 'buy', 'you'],
          answer: 'Where did you buy this jacket?'
        }
      ]
    },

    'present-perfect': {
      readTime: '~7 мин',
      dialogueTitle: 'Сценка: Перед поездкой в Лиссабон',
      dialogue: [
        { who: 'О', cls: '', en: '<span class="tok-aux">Have</span> you <span class="tok-v3">packed</span> your suitcase <span class="tok-adv">yet</span>?', speak: 'Have you packed your suitcase yet?', ru: 'Ты уже собрал чемодан?' },
        { who: 'Н', cls: 'b', en: 'Yes, I<span class="tok-aux">\'ve</span> <span class="tok-adv">already</span> <span class="tok-v3">packed</span> it!', speak: "Yes, I've already packed it!", ru: 'Да, я уже собрал его!' },
        { who: 'О', cls: '', en: '<span class="tok-aux">Have</span> you <span class="tok-adv">ever</span> <span class="tok-v3">been</span> to Lisbon?', speak: 'Have you ever been to Lisbon?', ru: 'Ты когда-нибудь бывал в Лиссабоне?' },
        { who: 'Н', cls: 'b', en: 'No, I <span class="tok-aux">haven\'t</span>. I<span class="tok-aux">\'ve</span> <span class="tok-v3">wanted</span> to go there <span class="tok-adv">for years</span>.', speak: "No, I haven't. I've wanted to go there for years.", ru: 'Нет. Я мечтал туда поехать много лет.' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Present Perfect">
        <line x1="25" y1="54" x2="575" y2="54" stroke="var(--border)" stroke-width="2"/>
        <path d="M180 54 Q295 8 410 50" fill="none" stroke="var(--v3)" stroke-width="3"/>
        <circle cx="410" cy="54" r="9" fill="var(--v3)"/>
        <text x="295" y="20" font-size="12" font-weight="700" fill="var(--v3)" text-anchor="middle">Мост к СЕЙЧАС (результат / опыт)</text>
        <text x="410" y="80" font-size="12" font-weight="700" fill="var(--text)" text-anchor="middle">Сейчас</text>
      </svg>`,
      uses: [
        { title: '1. Результат важен сейчас', ex: 'I\'ve lost my keys!', ru: 'Я потерял ключи (не могу открыть дверь).' },
        { title: '2. Жизненный опыт без даты', ex: 'She has been to Japan twice.', ru: 'Она дважды бывала в Японии.' },
        { title: '3. Длится до сих пор (for / since)', ex: 'We\'ve lived here since 2020.', ru: 'Мы живём здесь с 2020 года.' },
        { title: '4. Незавершённый период', ex: 'I\'ve drunk 3 coffees today.', ru: 'Сегодня я выпил 3 кофе.' }
      ],
      markers: ['already', 'just', 'yet', 'ever', 'never', 'for 3 years', 'since 2020', 'recently'],
      builderModes: [
        {
          label: 'I / you / we / they → have',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">have (\'ve)</span> + <span class="tok-v3">V3</span>', ex: 'I<span class="tok-aux">\'ve</span> <span class="tok-v3">seen</span> this film.', speak: "I've seen this film.", note: '3-я форма (V3): see → seen!' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">haven\'t</span> + <span class="tok-v3">V3</span>', ex: 'We <span class="tok-aux">haven\'t</span> <span class="tok-v3">finished</span> yet.', speak: "We haven't finished yet.", note: 'yet ставится в конце.' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Have</span> + подлеж. + <span class="tok-v3">V3</span>?', ex: '<span class="tok-aux">Have</span> you ever <span class="tok-v3">been</span> there?', speak: 'Have you ever been there?', note: 'Yes, I have (не Yes, I\'ve!).' }
          ]
        },
        {
          label: 'He / she / it → has',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">has (\'s)</span> + <span class="tok-v3">V3</span>', ex: 'She <span class="tok-aux">has</span> already <span class="tok-v3">bought</span> it.', speak: 'She has already bought it.', note: 'already между has и V3.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">hasn\'t</span> + <span class="tok-v3">V3</span>', ex: 'He <span class="tok-aux">hasn\'t</span> <span class="tok-v3">called</span> yet.', speak: "He hasn't called yet.", note: 'Полная форма: has not.' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Has</span> + подлеж. + <span class="tok-v3">V3</span>?', ex: '<span class="tok-aux">Has</span> Anna <span class="tok-v3">arrived</span>?', speak: 'Has Anna arrived?', note: 'Yes, she has. / No, she hasn\'t.' }
          ]
        }
      ],
      spoilerTitle: '🔎 Главная ловушка: вчера (yesterday) vs Present Perfect + been to / gone to',
      spoilerHtml: '<p>С точным временем в прошлом (<em>yesterday, last year, in 2020</em>) Present Perfect <strong>запрещён</strong> — бери Past Simple (<em>I saw him yesterday</em>).</p><p><strong>been to</strong> = съездил и вернулся; <strong>gone to</strong> = уехал и всё ещё там.</p>',
      microCheck: {
        question: 'Выбери верный вариант: «Я видел этот фильм вчера».',
        options: [
          { text: 'I have seen this film yesterday.', ok: false, msg: 'Yesterday — закрытое время в прошлом, с ним нужен Past Simple!' },
          { text: 'I saw this film yesterday.', ok: true, msg: 'Отлично! Есть yesterday → Past Simple (saw).' }
        ]
      },
      practice: [
        {
          id: 'pp_1',
          type: 'fill',
          prompt: 'We ___ (live) in this city since 2019.',
          accept: ['have lived', "'ve lived"],
          hints: {
            lived: 'С маркером since 2019 действие длится до сих пор → Present Perfect (have lived).',
            live: 'В английском с since используется Present Perfect: have lived.'
          },
          explain: 'since + точка старта в прошлом → Present Perfect: have lived.'
        },
        {
          id: 'pp_2',
          type: 'fill',
          prompt: 'She ___ (already / buy) the tickets.',
          accept: ['has already bought', "'s already bought"],
          hints: {
            'have already bought': 'С подлежащим She нужен помощник has.',
            'has already buyed': 'Buy — неправильный глагол: buy → bought → bought.'
          },
          explain: 'She + has + already + V3 (bought).'
        },
        {
          id: 'pp_3',
          type: 'builder',
          ru: 'Ты уже закончил свой отчёт?',
          words: ['finished', 'Have', 'yet?', 'your report', 'you'],
          answer: 'Have you finished your report yet?'
        }
      ]
    },

    'past-continuous': {
      readTime: '~5 мин',
      dialogueTitle: 'Сценка: Почему ты не взял трубку?',
      dialogue: [
        { who: 'А', cls: '', en: 'I called you at 8 pm — why didn\'t you answer?', speak: "I called you at eight p m, why didn't you answer?", ru: 'Я звонила в 8 вечера — почему ты не ответил?' },
        { who: 'М', cls: 'b', en: 'Sorry! I <span class="tok-aux">was</span> tak<span class="tok-end">ing</span> a shower <span class="tok-adv">when</span> my phone rang.', speak: 'Sorry! I was taking a shower when my phone rang.', ru: 'Прости! Я принимал душ, когда зазвонил телефон.' },
        { who: 'М', cls: 'b', en: 'At 9 we <span class="tok-aux">were</span> watch<span class="tok-end">ing</span> a film <span class="tok-adv">while</span> it <span class="tok-aux">was</span> rain<span class="tok-end">ing</span>.', speak: 'At nine we were watching a film while it was raining.', ru: 'В 9 мы смотрели фильм, пока шёл дождь.' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Past Continuous">
        <line x1="25" y1="50" x2="575" y2="50" stroke="var(--border)" stroke-width="2"/>
        <rect x="110" y="34" width="220" height="32" rx="16" fill="var(--end-soft)" stroke="var(--end)" stroke-width="2"/>
        <circle cx="230" cy="50" r="6" fill="var(--error)"/>
        <text x="220" y="22" font-size="12" font-weight="700" fill="var(--end)" text-anchor="middle">Фон (was/were + -ing) ⚡ Прервало (V2)</text>
        <text x="450" y="80" font-size="12" font-weight="700" fill="var(--text)" text-anchor="middle">Сейчас</text>
      </svg>`,
      uses: [
        { title: '1. Точный момент в прошлом', ex: 'At 7 pm I was cooking dinner.', ru: 'В 7 вечера я готовил ужин.' },
        { title: '2. Прерванный процесс (+ when)', ex: 'I was walking home when it started to rain.', ru: 'Я шёл домой, когда начался дождь.' },
        { title: '3. Параллельные процессы (+ while)', ex: 'While she was reading, he was cooking.', ru: 'Пока она читала, он готовил.' }
      ],
      markers: ['at 7 pm yesterday', 'while', 'when (+ Past Simple)', 'all evening yesterday'],
      builderModes: [
        {
          label: 'I / he / she / it → was',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">was</span> + V<span class="tok-end">-ing</span>', ex: 'I <span class="tok-aux">was</span> driv<span class="tok-end">ing</span> home.', speak: 'I was driving home.', note: 'Немая -e исчезает: driving.' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">wasn\'t</span> + V<span class="tok-end">-ing</span>', ex: 'She <span class="tok-aux">wasn\'t</span> listen<span class="tok-end">ing</span>.', speak: "She wasn't listening.", note: 'Без didn\'t!' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Was</span> + подлеж. + V<span class="tok-end">-ing</span>?', ex: '<span class="tok-aux">Was</span> it rain<span class="tok-end">ing</span>?', speak: 'Was it raining?', note: 'Yes, it was.' }
          ]
        },
        {
          label: 'You / we / they → were',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">were</span> + V<span class="tok-end">-ing</span>', ex: 'They <span class="tok-aux">were</span> play<span class="tok-end">ing</span>.', speak: 'They were playing.', note: 'С you всегда were!' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">weren\'t</span> + V<span class="tok-end">-ing</span>', ex: 'We <span class="tok-aux">weren\'t</span> sleep<span class="tok-end">ing</span>.', speak: "We weren't sleeping.", note: 'Полная форма: were not.' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Were</span> + подлеж. + V<span class="tok-end">-ing</span>?', ex: 'What <span class="tok-aux">were</span> you do<span class="tok-end">ing</span>?', speak: 'What were you doing?', note: 'Yes, we were.' }
          ]
        }
      ],
      spoilerTitle: '🔎 Помни про глаголы состояния в прошлом',
      spoilerHtml: '<p>Глаголы состояния (<em>know, want, understand, love</em>) не ставятся и в Past Continuous: правильно <strong>I knew</strong> (не <em>I was knowing</em>).</p>',
      microCheck: {
        question: 'I ___ TV when the lights went out.',
        options: [
          { text: 'was watching', ok: true, msg: 'Верно! Длительный фон, прерванный коротким событием.' },
          { text: 'were watching', ok: false, msg: 'С I используется was, а не were.' }
        ]
      },
      practice: [
        {
          id: 'pastc_1',
          type: 'fill',
          prompt: 'I ___ (drive) home when you called.',
          accept: ['was driving'],
          hints: {
            'was driveing': 'Немая -e в drive выпадает перед -ing: was driving.',
            drove: 'Нужен длительный процесс в момент звонка: was driving.'
          },
          explain: 'Фоновое действие в прошлом: was driving.'
        },
        {
          id: 'pastc_2',
          type: 'builder',
          ru: 'Что ты делал в 9 вечера?',
          words: ['doing', 'were', 'at 9 pm?', 'What', 'you'],
          answer: 'What were you doing at 9 pm?'
        }
      ]
    },

    'past-perfect': {
      readTime: '~5 мин',
      dialogueTitle: 'Сценка: Опоздали на поезд',
      dialogue: [
        { who: 'Т', cls: '', en: 'Did you catch the 7:30 train?', speak: 'Did you catch the seven thirty train?', ru: 'Вы успели на поезд в 7:30?' },
        { who: 'Е', cls: 'b', en: 'No! When we arrived, the train <span class="tok-aux">had</span> <span class="tok-adv">already</span> <span class="tok-v3">left</span>.', speak: 'No! When we arrived, the train had already left.', ru: 'Нет! Когда мы приехали, поезд уже ушёл.' },
        { who: 'Е', cls: 'b', en: 'Luckily, I <span class="tok-aux">hadn\'t</span> <span class="tok-v3">bought</span> the tickets yet.', speak: "Luckily, I hadn't bought the tickets yet.", ru: 'К счастью, я ещё не купила билеты.' }
      ],
      timelineSvg: `<svg viewBox="0 0 600 90" style="width:100%;height:auto;" role="img" aria-label="Таймлайн Past Perfect">
        <line x1="25" y1="50" x2="575" y2="50" stroke="var(--border)" stroke-width="2"/>
        <circle cx="150" cy="50" r="9" fill="var(--adv)"/>
        <circle cx="320" cy="50" r="8" fill="var(--primary)"/>
        <line x1="480" y1="24" x2="480" y2="68" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="150" y="24" font-size="12" font-weight="700" fill="var(--adv)" text-anchor="middle">① РАНЬШЕ (had + V3)</text>
        <text x="320" y="24" font-size="12" font-weight="700" fill="var(--primary)" text-anchor="middle">② ПОЗЖЕ (V2)</text>
        <text x="480" y="80" font-size="12" font-weight="700" fill="var(--text)" text-anchor="middle">Сейчас</text>
      </svg>`,
      uses: [
        { title: '1. До другого события в прошлом', ex: 'When I got there, Tom had already left.', ru: 'Когда я пришёл, Том уже ушёл.' },
        { title: '2. К моменту в прошлом (by)', ex: 'By 6 pm, she had finished work.', ru: 'К 6 вечера она закончила работу.' },
        { title: '3. Причина в прошлом', ex: 'He was tired because he hadn\'t slept.', ru: 'Он устал, потому что не выспался.' }
      ],
      markers: ['by 5 pm', 'by the time', 'before', 'after', 'already', 'never ... before'],
      builderModes: [
        {
          label: 'Для ВСЕХ лиц одинаково: had + V3',
          cards: [
            { sign: '+ Утверждение', formula: '<span class="tok-aux">had (\'d)</span> + <span class="tok-v3">V3</span>', ex: 'The train <span class="tok-aux">had</span> already <span class="tok-v3">left</span>.', speak: 'The train had already left.', note: 'Не меняется по лицам!' },
            { sign: '− Отрицание', formula: '<span class="tok-aux">hadn\'t</span> + <span class="tok-v3">V3</span>', ex: 'I <span class="tok-aux">hadn\'t</span> <span class="tok-v3">seen</span> snow before.', speak: "I hadn't seen snow before.", note: 'Только V3 (seen, не saw).' },
            { sign: '? Вопрос', formula: '<span class="tok-aux">Had</span> + подлеж. + <span class="tok-v3">V3</span>?', ex: '<span class="tok-aux">Had</span> you <span class="tok-v3">paid</span> online?', speak: 'Had you paid online?', note: 'Yes, I had. / No, I hadn\'t.' }
          ]
        }
      ],
      spoilerTitle: '🔎 Когда Past Perfect НЕ нужен',
      spoilerHtml: '<p>Если в предложении только одно событие вчера — используй Past Simple (<em>Yesterday I bought coffee</em>). Past Perfect нужен только в паре со второй, более поздней точкой в прошлом.</p>',
      microCheck: {
        question: '«When we arrived, the film had already started.» Что произошло раньше?',
        options: [
          { text: 'Мы пришли', ok: false, msg: 'Arrived (Past Simple) — второе событие.' },
          { text: 'Фильм уже начался', ok: true, msg: 'Верно! Past Perfect (had started) всегда маркирует более раннее действие.' }
        ]
      },
      practice: [
        {
          id: 'pperf_1',
          type: 'fill',
          prompt: 'I ___ (never / see) snow before I moved to Canada.',
          accept: ['had never seen', "'d never seen"],
          hints: {
            'had never saw': 'После had нужна 3-я форма глагола: seen!',
            'have never seen': 'Точка отсчёта в прошлом (before I moved) → нужен had, не have.'
          },
          explain: 'Опыт до момента в прошлом (moved) → had never seen.'
        },
        {
          id: 'pperf_2',
          type: 'builder',
          ru: 'Поезд уже ушёл, когда мы приехали.',
          words: ['left', 'The train', 'when we arrived.', 'had already'],
          answer: 'The train had already left when we arrived.'
        }
      ]
    }
  },

  /* =====================================================================
     Тренажёры в формате ФИПИ: ОГЭ (20–28 & 29–34) и ЕГЭ (19–24 & 25–29)
     ===================================================================== */
  examTrainers: {
    oge: [
      {
        id: 'oge_t1',
        taskCode: 'Задание 20 · Грамматика',
        baseWord: 'CHILD',
        before: 'There were many happy',
        after: 'playing in the schoolyard.',
        accept: ['children'],
        explain: 'Множественное число существительного-исключения: child → children.'
      },
      {
        id: 'oge_t2',
        taskCode: 'Задание 21 · Грамматика',
        baseWord: 'TWO',
        before: 'It was her',
        after: 'visit to Moscow, and she loved the city.',
        accept: ['second'],
        explain: 'После притяжательного местоимения her нужно порядковое числительное: two → second.'
      },
      {
        id: 'oge_t3',
        taskCode: 'Задание 22 · Грамматика',
        baseWord: 'BUILD',
        before: 'This famous theatre',
        after: 'more than a hundred years ago.',
        accept: ['was built'],
        explain: 'Театр не строил сам себя + маркер прошлого (ago) → Past Simple Passive: was built.'
      },
      {
        id: 'oge_t4',
        taskCode: 'Задание 23 · Грамматика',
        baseWord: 'NOT KNOW',
        before: 'Tom said he',
        after: 'the answer at that moment.',
        accept: ["didn't know", 'did not know'],
        explain: 'Косвенная речь и согласование времён: said (Past Simple) → didn\'t know.'
      },
      {
        id: 'oge_t5',
        taskCode: 'Задание 29 · Словообразование',
        baseWord: 'CARE',
        before: 'Be very',
        after: 'when you cross this busy street!',
        accept: ['careful'],
        explain: 'По смыслу нужно прилагательное «осторожный» с суффиксом -ful: careful.'
      },
      {
        id: 'oge_t6',
        taskCode: 'Задание 30 · Словообразование',
        baseWord: 'POSSIBLE',
        before: 'Without a map, it was',
        after: 'to find the small cabin in the forest.',
        accept: ['impossible'],
        explain: 'Контекст «без карты невозможно найти» + перед p ставится префикс im-: impossible.'
      },
      {
        id: 'oge_t7',
        taskCode: 'Задание 31 · Словообразование',
        baseWord: 'SCIENCE',
        before: 'Every young',
        after: 'dreams of making an important discovery.',
        accept: ['scientist'],
        explain: 'Профессия (человек, занимающийся наукой) — суффикс -ist: scientist.'
      }
    ],
    ege: [
      {
        id: 'ege_t1',
        taskCode: 'Задание 19 · Грамматика',
        baseWord: 'WRITE',
        before: 'In the attic, Anna discovered an old diary',
        after: 'by her great-grandfather in 1924.',
        accept: ['written'],
        explain: 'Сказуемое уже есть (discovered). Дневник «написанный» → Participle II в роли определения: written.'
      },
      {
        id: 'ege_t2',
        taskCode: 'Задание 20 · Грамматика',
        baseWord: 'FINISH',
        before: 'By the time the guests arrived, we',
        after: 'decorating the living room.',
        accept: ['had finished', "'d finished"],
        explain: 'Маркер By the time + Past Simple (arrived) → действие завершилось раньше → Past Perfect: had finished.'
      },
      {
        id: 'ege_t3',
        taskCode: 'Задание 21 · Грамматика',
        baseWord: 'THEY',
        before: 'The students organized the entire charity concert by',
        after: '.',
        accept: ['themselves'],
        explain: 'Возвратное местоимение (сделали сами): by themselves.'
      },
      {
        id: 'ege_t4',
        taskCode: 'Задание 22 · Грамматика',
        baseWord: 'REPAIR',
        before: 'Good news! The old bridge',
        after: 'already, so cars can cross it again.',
        accept: ['has been repaired'],
        explain: 'Мост уже отремонтирован (результат сейчас + Passive) → Present Perfect Passive: has been repaired.'
      },
      {
        id: 'ege_t5',
        taskCode: 'Задание 25 · Словообразование',
        baseWord: 'MODERN',
        before: 'The government has decided to',
        after: 'the railway network across the country.',
        accept: ['modernize', 'modernise'],
        explain: 'После to нужен глагол с суффиксом -ize/-ise: modernize / modernise.'
      },
      {
        id: 'ege_t6',
        taskCode: 'Задание 26 · Словообразование',
        baseWord: 'FORTUNATE',
        before: '',
        after: ', the flight was delayed for three hours because of fog.',
        accept: ['unfortunately'],
        explain: 'В начале предложения перед запятой нужно вводное наречие с отрицательным префиксом un- и суффиксом -ly: Unfortunately.'
      },
      {
        id: 'ege_t7',
        taskCode: 'Задание 27 · Словообразование',
        baseWord: 'AGREE',
        before: 'Although they are close friends, they often',
        after: 'about politics.',
        accept: ['disagree'],
        explain: 'Контраст с Although («хотя они близкие друзья, они часто не соглашаются») → префикс dis-: disagree.'
      }
    ]
  }
};
