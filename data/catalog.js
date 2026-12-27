/* =====================================================================
   Единый каталог тем: ОГЭ (20–28, 29–34), ЕГЭ (19–24, 25–29), A1–C1
   Подключается через window.GRAMMAR_CATALOG (работает без сервера!)
   ===================================================================== */

window.GRAMMAR_CATALOG = {
  sections: {
    oge: {
      id: 'oge',
      name: 'ОГЭ · 9 класс',
      badgeClass: 'oge',
      title: 'Подготовка к ОГЭ по английскому (2026)',
      subtitle: 'Полный чек-лист грамматики для заданий 20–28 и словообразования для заданий 29–34 с фильтрацией по уровням A1–B2 и тренажёром в формате ФИПИ.',
      sourceUrl: 'https://doc.fipi.ru/navigator-podgotovki/navigator-oge/MR_angl_yaz_oge_2026.pdf#page=5',
      sourceLabel: 'Источник: Навигатор самостоятельной подготовки к ОГЭ-2026 (ФИПИ), стр. 5',
      subtabs: [
        { id: 'grammar', label: 'Задания 20–28 · Грамматика' },
        { id: 'wordformation', label: 'Задания 29–34 · Словообразование' },
        { id: 'trainer', label: 'Тренажёр ОГЭ (ФИПИ)' }
      ]
    },
    ege: {
      id: 'ege',
      name: 'ЕГЭ · 11 класс',
      badgeClass: 'ege',
      title: 'Подготовка к ЕГЭ по английскому',
      subtitle: 'Все грамматические формы и конструкции для заданий 19–24, образование однокоренных слов для заданий 25–29 и интерактивный практикум.',
      sourceUrl: '',
      sourceLabel: 'Структура разделов соответствует кодификатору ЕГЭ (задания 19–29)',
      subtabs: [
        { id: 'grammar', label: 'Задания 19–24 · Грамматика' },
        { id: 'wordformation', label: 'Задания 25–29 · Словообразование' },
        { id: 'trainer', label: 'Тренажёр ЕГЭ (ФИПИ)' }
      ]
    },
    all: {
      id: 'all',
      name: 'Вся грамматика · A1–C1',
      badgeClass: 'all',
      title: 'Вся английская грамматика от A1 до C1',
      subtitle: 'Системный курс для тех, кто учит язык для себя, работы или путешествий — без экзаменационных рамок. Выбери свой уровень ниже.',
      sourceUrl: '',
      sourceLabel: 'Темы распределены по международной шкале CEFR (A1 → C1)',
      subtabs: [
        { id: 'roadmap', label: 'Карта тем по уровням A1–C1' },
        { id: 'ready', label: 'Готовые полные уроки (6)' }
      ]
    }
  },

  levels: ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'],

  /* -------------------------------------------------------------------
     Единая база тем (topics). Каждая тема знает:
     - id (совпадает с ключом в GRAMMAR_LESSONS, если есть полный урок)
     - level: A1 | A2 | B1 | B2 | C1
     - category: группа в каталоге
     - oge: null или { part: 'grammar' | 'wordformation', group, code }
     - ege: null или { part: 'grammar' | 'wordformation', group, code }
     - inAll: true/false (показывать ли во вкладке «Вся грамматика»)
     - affixes: массив суффиксов/префиксов для карточек словообразования
     ------------------------------------------------------------------- */
  topics: [
    // ================= ВРЕМЕНА (ДЕЙСТВИТЕЛЬНЫЙ ЗАЛОГ) =================
    {
      id: 'present-simple',
      title: 'Present Simple — простое настоящее',
      shortDesc: 'Привычки, факты, состояния, расписания, глагол be и порядок наречий частоты.',
      level: 'A1',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'present-continuous',
      title: 'Present Continuous — настоящее длительное',
      shortDesc: 'Действия сейчас и временно, правописание -ing, глаголы состояния (stative verbs).',
      level: 'A1',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'past-simple',
      title: 'Past Simple — прошедшее простое',
      shortDesc: 'Закрытые факты в прошлом, правильные (-ed) и неправильные глаголы (V2), was/were.',
      level: 'A2',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'past-continuous',
      title: 'Past Continuous — прошедшее длительное',
      shortDesc: 'Фоновый процесс в прошлом, прерывание коротким действием (when / while).',
      level: 'A2',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'future-simple',
      title: 'Future Simple и выражение будущего',
      shortDesc: 'will + V1, а также различие be going to, Future Simple и Present Continuous для планов.',
      level: 'A2',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог и способы выражения будущего', code: '19–24' },
      inAll: true,
      summary: 'Future Simple (will + V1) используется для спонтанных решений, обещаний и прогнозов. Для заранее продуманных намерений — be going to, для твёрдых договорённостей — Present Continuous.',
      examTip: 'В заданиях ОГЭ/ЕГЭ после if и when в придаточных времени и условия will НЕ ставится (If it rains, we will stay home).',
      miniDrill: {
        prompt: 'If the weather ___ (be) sunny tomorrow, we will go to the beach.',
        answer: 'is',
        explain: 'После if в Conditional I используется Present Simple (is), а не will be!'
      }
    },
    {
      id: 'present-perfect',
      title: 'Present Perfect — настоящее совершённое',
      shortDesc: 'Мост к настоящему: результат сейчас, жизненный опыт, for/since, already/just/yet.',
      level: 'B1',
      allGroup: 'Времена глагола',
      oge: { part: 'grammar', group: 'Времена действительного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'past-perfect',
      title: 'Past Perfect — предпрошедшее время',
      shortDesc: 'Действие, завершившееся РАНЬШЕ другого момента в прошлом (had + V3).',
      level: 'B1',
      allGroup: 'Времена глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      hasFullLesson: true
    },
    {
      id: 'present-perfect-continuous',
      title: 'Present Perfect Continuous',
      shortDesc: 'Действие началось в прошлом и всё ещё длится (have/has been + V-ing).',
      level: 'B1',
      allGroup: 'Времена глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      summary: 'Подчёркивает длительность процесса до настоящего момента: I have been studying English for 3 years. С глаголами состояния (know, live/be) чаще выбирают Present Perfect Simple.',
      examTip: 'Ищи маркеры for two hours / since morning / all day + контекст, что действие продолжается сейчас.',
      miniDrill: {
        prompt: 'She ___ (wait) for the bus since 8 o\'clock.',
        answer: 'has been waiting',
        explain: 'Действие началось в 8 утра и всё ещё длится → has been waiting.'
      }
    },
    {
      id: 'future-continuous',
      title: 'Future Continuous — будущее длительное',
      shortDesc: 'Процесс в конкретный момент будущего (will be + V-ing).',
      level: 'B1',
      allGroup: 'Времена глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      summary: 'Описывает действие, которое будет в процессе в указанный момент будущего: This time tomorrow I will be flying to Rome.',
      examTip: 'Сигналы: at 5 pm tomorrow, this time next week.',
      miniDrill: {
        prompt: 'This time next week we ___ (sit) on the beach.',
        answer: 'will be sitting',
        explain: 'Процесс в конкретный момент будущего → will be sitting.'
      }
    },
    {
      id: 'future-in-the-past',
      title: 'Future-in-the-Past (would + V1)',
      shortDesc: 'Будущее с точки зрения прошлого — ключ к косвенной речи и согласованию времён.',
      level: 'B2',
      allGroup: 'Времена глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Действительный залог (изъявительное наклонение)', code: '19–24' },
      inAll: true,
      summary: 'Если главное предложение стоит в прошедшем времени (He said / She knew / They promised), будущее will превращается в would + V1.',
      examTip: 'В заданиях 19–24 ЕГЭ часто дают маркер the next day / soon рядом с глаголом в Past Simple (promised, hoped) — это сигнал для would + V1!',
      miniDrill: {
        prompt: 'He promised he ___ (call) me the next day.',
        answer: 'would call',
        explain: 'Главный глагол в прошлом (promised) → согласование времён: will → would call.'
      }
    },

    // ================= СТРАДАТЕЛЬНЫЙ ЗАЛОГ (PASSIVE) =================
    {
      id: 'passive-simple',
      title: 'Present & Past Simple Passive',
      shortDesc: 'Страдательный залог: am/is/are + V3 и was/were + V3 (действие совершается над объектом).',
      level: 'A2',
      allGroup: 'Страдательный залог',
      oge: { part: 'grammar', group: 'Времена страдательного залога', code: '20–28' },
      ege: { part: 'grammar', group: 'Страдательный залог (Passive Voice)', code: '19–24' },
      inAll: true,
      summary: 'Используется, когда важнее сам объект или результат, а не исполнитель: Coffee is grown in Brazil. This bridge was built in 1905.',
      examTip: 'В ОГЭ/ЕГЭ проверяй: подлежащее САМО делает действие или НАД НИМ делают действие? Предлог by + исполнитель — частая подсказка для Passive.',
      miniDrill: {
        prompt: 'The museum ___ (open) in 1898 by the local mayor.',
        answer: 'was opened',
        explain: 'Музей сам себя не открывал + дата 1898 → Past Simple Passive: was opened.'
      }
    },
    {
      id: 'present-perfect-passive',
      title: 'Present Perfect Passive',
      shortDesc: 'Страдательный залог с результатом к настоящему: have/has been + V3.',
      level: 'B2',
      allGroup: 'Страдательный залог',
      oge: null,
      ege: { part: 'grammar', group: 'Страдательный залог (Passive Voice)', code: '19–24' },
      inAll: true,
      summary: 'Показывает, что над объектом уже совершили действие и результат виден сейчас: The letter has already been sent. Three new schools have been built since 2020.',
      examTip: 'Часто забывают слово been! Обязательно 3 элемента: have/has + been + V3.',
      miniDrill: {
        prompt: 'The project ___ (already / finish) by the team.',
        answer: 'has already been finished',
        explain: 'Проект завершён (Passive) + already → has already been finished.'
      }
    },

    // ================= УСЛОВНЫЕ, I WISH, КОСВЕННАЯ РЕЧЬ =================
    {
      id: 'there-be',
      title: 'Конструкция there + be',
      shortDesc: 'there is / there are / there was / there were / there will be — наличие чего-либо в месте.',
      level: 'A1',
      allGroup: 'Базовые конструкции',
      oge: { part: 'grammar', group: 'Синтаксические конструкции', code: '20–28' },
      ege: null,
      inAll: true,
      summary: 'Глагол be согласуется с существительным ПОСЛЕ него: There is a park near my house. There were many people at the station.',
      examTip: 'В заданиях ОГЭ 20–28 смотри на число существительного после пропуска и время всего абзаца (is/are vs was/were).',
      miniDrill: {
        prompt: 'Yesterday there ___ (be) a lot of snow on the road.',
        answer: 'was',
        explain: 'Snow — неисчисляемое (ед. ч.) + Yesterday → was.'
      }
    },
    {
      id: 'conditionals-0-1-2',
      title: 'Условные предложения (Conditional 0, I, II)',
      shortDesc: 'Реальные факты (0), реальное будущее (I) и воображаемое настоящее/будущее (II).',
      level: 'B1',
      allGroup: 'Условные предложения и сослагательное',
      oge: { part: 'grammar', group: 'Условные предложения и I wish', code: '20–28' },
      ege: { part: 'grammar', group: 'Условные предложения и I wish', code: '19–24' },
      inAll: true,
      summary: '• Type 0: If + Present Simple, Present Simple (общие истины).\n• Type I (ОГЭ/ЕГЭ): If + Present Simple, will + V1.\n• Type II (ОГЭ/ЕГЭ): If + Past Simple (were), would + V1.',
      examTip: 'В Conditional II с глаголом be для всех лиц (включая I/he/she) классически используют were: If I were you, I would accept it.',
      miniDrill: {
        prompt: 'If I ___ (have) more free time, I would learn Italian.',
        answer: 'had',
        explain: 'Во второй части would learn → это Conditional II → после if нужен Past Simple (had).'
      }
    },
    {
      id: 'i-wish',
      title: 'Конструкция I wish',
      shortDesc: 'Сожаление о настоящем (I wish + Past Simple / were / could).',
      level: 'B1',
      allGroup: 'Условные предложения и сослагательное',
      oge: { part: 'grammar', group: 'Условные предложения и I wish', code: '20–28' },
      ege: { part: 'grammar', group: 'Условные предложения и I wish', code: '19–24' },
      inAll: true,
      summary: 'Чтобы выразить сожаление о том, что сейчас не так, после I wish делаем шаг назад во времени: I wish I knew the answer. I wish I could fly.',
      examTip: 'Самый частый экзаменационный тест на I wish: в скобках стоит (NOT BE) или (CAN) — меняем на were not / could!',
      miniDrill: {
        prompt: 'I wish I ___ (can) speak Spanish fluently.',
        answer: 'could',
        explain: 'После I wish (сожаление о настоящем) can переходит в could.'
      }
    },
    {
      id: 'reported-speech',
      title: 'Косвенная речь и согласование времён',
      shortDesc: 'Передача утверждений, вопросов, просьб, сдвиг времён и модальных глаголов.',
      level: 'B1',
      allGroup: 'Сложное предложение',
      oge: { part: 'grammar', group: 'Косвенная речь и согласование времён', code: '20–28' },
      ege: { part: 'grammar', group: 'Косвенная речь и согласование времён', code: '19–24' },
      inAll: true,
      summary: 'Если глагол речи в прошлом (said, told, asked): Present Simple → Past Simple, Present Continuous → Past Continuous, Past Simple / Present Perfect → Past Perfect, will → would, can → could. В косвенных вопросах порядок слов прямой (asked where I lived).',
      examTip: 'В ЕГЭ отдельно проверяют: повествовательные, вопросительные (if/whether), побудительные (told me to do / not to do), а также отсутствие сдвига, если вводный глагол в настоящем (He says he is busy).',
      miniDrill: {
        prompt: 'She asked me where I ___ (live) at that moment.',
        answer: 'lived',
        explain: 'Вводный глагол asked в прошлом → сдвиг времени назад (lived) и прямой порядок слов.'
      }
    },

    // ================= СУЩЕСТВИТЕЛЬНЫЕ, МЕСТОИМЕНИЯ, ПРИЛАГАТЕЛЬНЫЕ, ЧИСЛИТЕЛЬНЫЕ =================
    {
      id: 'nouns-plural',
      title: 'Множественное число существительных',
      shortDesc: 'Регулярные формы (-s/-es/-ies/-ves) и экзаменационные исключения (child→children, mouse→mice).',
      level: 'A1',
      allGroup: 'Существительные, артикли и определители',
      oge: { part: 'grammar', group: 'Части речи и формы слов', code: '20–28' },
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'Обязательные исключения для ОГЭ и ЕГЭ: man→men, woman→women, child→children, foot→feet, tooth→teeth, goose→geese, mouse→mice, person→people, sheep→sheep, deer→deer, fish→fish, leaf→leaves, wolf→wolves, knife→knives.',
      examTip: 'Если на полях в ОГЭ/ЕГЭ дано существительное в ед. ч. (CHILD, WOMAN, FOOT, MOUSE) — в 95% случаев нужно поставить его во множественное число!',
      miniDrill: {
        prompt: 'There were three ___ (woman) waiting at the bus stop.',
        answer: 'women',
        explain: 'Исключение: woman → women.'
      }
    },
    {
      id: 'pronouns-system',
      title: 'Система местоимений (личные, притяжательные, возвратные и др.)',
      shortDesc: 'Личные (I/me), притяжательные (my/mine), возвратные (myself), указательные, неопределённые, отрицательные (no/none/nobody).',
      level: 'A1',
      allGroup: 'Местоимения и числительные',
      oge: { part: 'grammar', group: 'Части речи и формы слов', code: '20–28' },
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'ОГЭ: личные (I→me, they→them) и притяжательные (my, our, their).\nЕГЭ: добавляются абсолютные притяжательные (mine, yours, theirs), возвратные (myself, themselves), указательные (this→these, that→those), вопросительные, неопределённые (some/any + производные) и отрицательные (no, none, nobody, nothing).',
      examTip: 'В ОГЭ/ЕГЭ на полях часто дают HE / SHE / THEY / I / THIS. Смотри на позицию: перед существительным → their, без существительного → theirs, действие на себя → themselves.',
      miniDrill: {
        prompt: 'They built the wooden house all by ___ (they).',
        answer: 'themselves',
        explain: 'Устойчивое выражение by + возвратное местоимение (сами, без помощи): themselves.'
      }
    },
    {
      id: 'comparison-adj-adv',
      title: 'Степени сравнения прилагательных и наречий',
      shortDesc: 'Регулярные (-er/-est, more/most) и исключения (good→better→best, bad→worse→worst, far, little).',
      level: 'A2',
      allGroup: 'Прилагательные и наречия',
      oge: { part: 'grammar', group: 'Части речи и формы слов', code: '20–28' },
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'Короткие слова: + -er / the -est (big→bigger→the biggest). Длинные: more / the most. Исключения для прилагательных и наречий: good/well → better → best; bad/badly → worse → worst; much/many → more → most; little → less → least; far → farther/further.',
      examTip: 'Подсказка в тексте: слово than → сравнительная степень (better / more interesting); артикль the перед пропуском → превосходная степень (best / most popular).',
      miniDrill: {
        prompt: 'This test was much ___ (bad) than the previous one.',
        answer: 'worse',
        explain: 'Слово than требует сравнительной степени; bad — исключение: worse.'
      }
    },
    {
      id: 'numerals',
      title: 'Количественные и порядковые числительные',
      shortDesc: 'one→first, two→second, three→third, five→fifth, twelve→twelfth, twenty→twentieth.',
      level: 'A1',
      allGroup: 'Местоимения и числительные',
      oge: { part: 'grammar', group: 'Части речи и формы слов', code: '20–28' },
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'Особые формы: 1st first, 2nd second, 3rd third. Орфографические ловушки с -th: five → fifth, eight → eighth, nine → ninth, twelve → twelfth, twenty → twentieth.',
      examTip: 'Если на полях в ОГЭ/ЕГЭ дано ONE / TWO / THREE / FIVE, а перед пропуском стоит the — почти всегда нужно порядковое числительное (first, second, third, fifth).',
      miniDrill: {
        prompt: 'It was his ___ (two) trip to St. Petersburg.',
        answer: 'second',
        explain: 'Порядковое числительное от two — second.'
      }
    },
    {
      id: 'articles',
      title: 'Артикли: определённый (the), неопределённый (a/an) и нулевой (Ø)',
      shortDesc: 'Базовые правила, географические названия, устойчивые выражения.',
      level: 'A2',
      allGroup: 'Существительные, артикли и определители',
      oge: null,
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'a/an — исчисляемое в ед. ч. впервые; the — конкретный/единственный объект, превосходная степень, реки/моря/океаны/группы островов; нулевой артикль — обобщения во мн. ч., языки, виды спорта, большинство стран и городов.',
      examTip: 'Запоминай пары: play the piano (муз. инструмент), но play football (спорт); in the morning, но at night.',
      miniDrill: {
        prompt: 'My sister plays ___ violin very well.',
        answer: 'the',
        explain: 'С музыкальными инструментами после play используется артикль the.'
      }
    },
    {
      id: 'quantifiers',
      title: 'Слова количества: many/much, few/a few, little/a little, a lot of',
      shortDesc: 'Различие исчисляемых и неисчисляемых существительных + оттенок «мало» vs «немного».',
      level: 'A2',
      allGroup: 'Существительные, артикли и определители',
      oge: null,
      ege: { part: 'grammar', group: 'Части речи и формы слов', code: '19–24' },
      inAll: true,
      summary: 'many / (a) few — с исчисляемыми (books, friends); much / (a) little — с неисчисляемыми (time, money, information). С артиклем a (a few / a little) = «немного, но достаточно»; без a (few / little) = «мало, недостаточно».',
      examTip: 'Слова advice, information, news, money, furniture в английском НЕИСЧИСЛЯЕМЫЕ — с ними ставится much / little, а не many / few!',
      miniDrill: {
        prompt: 'Hurry up! We have very ___ (little / few) time left.',
        answer: 'little',
        explain: 'Time — неисчисляемое существительное → little.'
      }
    },

    // ================= МОДАЛЬНЫЕ И НЕЛИЧНЫЕ ФОРМЫ (ЕГЭ + B1–B2) =================
    {
      id: 'modals-full',
      title: 'Модальные глаголы и их эквиваленты',
      shortDesc: 'can, be able to, could, must, have to, may, might, should, shall, would, will, need.',
      level: 'B1',
      allGroup: 'Модальные глаголы',
      oge: null,
      ege: { part: 'grammar', group: 'Модальные и неличные формы', code: '19–24' },
      inAll: true,
      summary: 'can/could/be able to (способность), must/have to (обязанность: must — личная, have to — внешняя; в прошлом только had to!), may/might (вероятность/разрешение), should (совет), need / needn\'t (необходимость).',
      examTip: 'У must нет формы прошедшего и будущего времени — в прошлом используй had to, в будущем will have to.',
      miniDrill: {
        prompt: 'Yesterday I ___ (have to) wake up at 5 am.',
        answer: 'had to',
        explain: 'Обязанность в прошлом → had to.'
      }
    },
    {
      id: 'non-finite-participles',
      title: 'Инфинитив, герундий и причастия (Participle I / II)',
      shortDesc: 'Причастия в роли определения: a playing child (-ing, актив) vs a written text (V3, пассив).',
      level: 'B2',
      allGroup: 'Неличные формы глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Модальные и неличные формы', code: '19–24' },
      inAll: true,
      summary: 'Participle I (V-ing) описывает активный признак («делающий сам»: a playing child, an exciting trip). Participle II (V3) описывает пассивный признак («сделанный кем-то»: a written text, a broken cup).',
      examTip: 'В заданиях 19–24 ЕГЭ это одна из самых любимых ловушек! Если в предложении УЖЕ есть сказуемое, а перед существительным пропуск с глаголом (WRITE, BUILD, PLAY) — нужно причастие V-ing или V3!',
      miniDrill: {
        prompt: 'He found an old letter ___ (write) in French.',
        answer: 'written',
        explain: 'Сказуемое уже есть (found); письмо «написанное» (пассивное причастие) → Participle II: written.'
      }
    },
    {
      id: 'gerund-stop-remember',
      title: 'Глаголы + -ing и пары stop / remember / forget',
      shortDesc: 'love/hate doing something + смысловая разница stop doing vs stop to do.',
      level: 'B2',
      allGroup: 'Неличные формы глагола',
      oge: null,
      ege: { part: 'grammar', group: 'Глагольные конструкции', code: '19–24' },
      inAll: true,
      summary: 'После love, hate, enjoy, mind, avoid, suggest используется герундий (V-ing).\n• stop doing = бросить/прекратить делать · stop to do = остановиться, чтобы сделать.\n• remember/forget doing = помнить/забыть прошлый опыт · remember/forget to do = не забыть сделать дело.',
      examTip: 'Всегда переводи по смыслу: «остановился попить воды» → stopped to drink; «перестал курить» → stopped smoking.',
      miniDrill: {
        prompt: 'On our way home, we stopped ___ (buy) some fresh bread.',
        answer: 'to buy',
        explain: 'Остановились с целью «чтобы купить» → stop + to-infinitive: to buy.'
      }
    },
    {
      id: 'used-to-vs-be-used-to',
      title: 'used to + V1 vs be/get used to + noun / V-ing',
      shortDesc: 'Прошлая привычка (used to live) против привыкания (be/get used to living).',
      level: 'B2',
      allGroup: 'Глагольные конструкции',
      oge: null,
      ege: { part: 'grammar', group: 'Глагольные конструкции', code: '19–24' },
      inAll: true,
      summary: '• used to + V1 = раньше делал, сейчас нет (I used to live in a village).\n• be used to + сущ./V-ing = привык к чему-то (I am used to waking up early).\n• get used to + сущ./V-ing = привыкаю к чему-то.',
      examTip: 'Если перед used to стоит am/is/are/was/get — слово to здесь предлог, поэтому после него ставится V-ing, а НЕ начальная форма!',
      miniDrill: {
        prompt: 'It took him a month to get used to ___ (drive) on the left.',
        answer: 'driving',
        explain: 'После get used to требуется герундий (-ing): driving.'
      }
    },

    // ================= СЛОВООБРАЗОВАНИЕ ОГЭ (29–34) =================
    {
      id: 'wf-oge-nouns',
      title: 'ОГЭ: Суффиксы существительных',
      shortDesc: 'Образование существительных от глаголов и прилагательных в заданиях 29–34.',
      level: 'A2',
      affixes: ['-er/-or', '-ness', '-ist', '-ship', '-ing', '-sion/-tion', '-ance/-ence', '-ment', '-ity/-ty'],
      oge: { part: 'wordformation', group: 'Задания 29–34 · Суффиксы и префиксы (ФИПИ 2026)', code: '29–34' },
      ege: null,
      inAll: false,
      summary: 'Примеры ОГЭ: teach→teacher, act→actor, kind→kindness, science→scientist, friend→friendship, build→building, inform→information, perform→performance, develop→development, active→activity.',
      examTip: 'Проверяй, стоит ли перед пропуском артикль (a/the), притяжательное местоимение (his/their) или прилагательное — это почти всегда сигнал существительного. Не забывай проверять множественное число!',
      miniDrill: {
        prompt: 'Their ___ (FRIEND) lasted for more than twenty years.',
        answer: 'friendship',
        explain: 'После Their нужно существительное «дружба» → суффикс -ship: friendship.'
      }
    },
    {
      id: 'wf-oge-adjectives',
      title: 'ОГЭ: Суффиксы и префикс прилагательных',
      shortDesc: 'Все 11 суффиксов прилагательных и префикс inter- по навигатору ФИПИ.',
      level: 'B1',
      affixes: ['-y', '-ic', '-ful', '-al', '-ly', '-ian/-an', '-ing', '-ous', '-ible/-able', '-less', '-ive', 'inter-'],
      oge: { part: 'wordformation', group: 'Задания 29–34 · Суффиксы и префиксы (ФИПИ 2026)', code: '29–34' },
      ege: null,
      inAll: false,
      summary: 'Примеры: sun→sunny, history→historic, care→careful/careless, nation→national/international, friend→friendly, Russia→Russian, interest→interesting, danger→dangerous, comfort→comfortable, create→creative.',
      examTip: 'Суффикс -ly может образовывать и прилагательные от существительных: friend→friendly, love→lovely, week→weekly!',
      miniDrill: {
        prompt: 'The city hosts an ___ (NATIONAL) film festival every autumn.',
        answer: 'international',
        explain: 'Префикс inter- + прилагательное: international (международный).'
      }
    },
    {
      id: 'wf-oge-verbs-adv-neg',
      title: 'ОГЭ: Глаголы, наречия, числительные и отрицания',
      shortDesc: 'Префиксы глаголов (re-, dis-, mis-), наречия (-ly), порядковые (-th) и отрицания (un-, in-/im-).',
      level: 'B1',
      affixes: ['re-', 'dis-', 'mis-', '-ly', '-th', 'un-', 'in-/im-'],
      oge: { part: 'wordformation', group: 'Задания 29–34 · Суффиксы и префиксы (ФИПИ 2026)', code: '29–34' },
      ege: null,
      inAll: false,
      summary: '• Глаголы: rewrite, disagree, misunderstand.\n• Наречия: quick→quickly, easy→easily, careful→carefully.\n• Порядковые: four→fourth, ten→tenth.\n• Отрицательные префиксы: usual→unusual, possible→impossible, correct→incorrect (im- ставится перед m и p!).',
      examTip: 'Обязательно читай предложение целиком! Часто по смыслу нужен именно отрицательный префикс (unhappy, impossible, disagree), иначе предложение противоречит контексту.',
      miniDrill: {
        prompt: 'It was completely ___ (POSSIBLE) to find a taxi in the storm.',
        answer: 'impossible',
        explain: 'По смыслу «невозможно»; перед буквой p ставится отрицательный префикс im-: impossible.'
      }
    },

    // ================= СЛОВООБРАЗОВАНИЕ ЕГЭ (25–29) =================
    {
      id: 'wf-ege-verbs',
      title: 'ЕГЭ: Словообразование глаголов',
      shortDesc: 'Префиксы dis-, mis-, re- и суффиксы -ise/-ize в заданиях 25–29.',
      level: 'B2',
      affixes: ['dis-', 'mis-', 're-', '-ise/-ize'],
      oge: null,
      ege: { part: 'wordformation', group: 'Задания 25–29 · Образование однокоренных слов', code: '25–29' },
      inAll: false,
      summary: 'Примеры: agree→disagree, appear→disappear, understand→misunderstand, build→rebuild, modern→modernise/modernize, special→specialise/specialize.',
      examTip: 'В бланке ЕГЭ принимаются оба варианта написания — британский (-ise) и американский (-ize). Проверяй также, нужна ли форма глагола (например, -s или -ed).',
      miniDrill: {
        prompt: 'The city plans to ___ (MODERN) its public transport system.',
        answer: 'modernize',
        altAnswers: ['modernise'],
        explain: 'После to нужен глагол «модернизировать» → modernize / modernise.'
      }
    },
    {
      id: 'wf-ege-nouns',
      title: 'ЕГЭ: Словообразование существительных',
      shortDesc: 'Отрицательные префиксы un-, in-/im- и все экзаменационные суффиксы существительных.',
      level: 'B2',
      affixes: ['un-', 'in-/im-', '-ance/-ence', '-er/-or', '-ing', '-ist', '-ity', '-ment', '-ness', '-sion/-tion', '-ship'],
      oge: null,
      ege: { part: 'wordformation', group: 'Задания 25–29 · Образование однокоренных слов', code: '25–29' },
      inAll: false,
      summary: 'Примеры: appear→appearance, differ→difference, invent→inventor, paint→painting, art→artist, popular→popularity, achieve→achievement, happy→unhappiness, decide→decision, partner→partnership, patience→impatience.',
      examTip: 'В ЕГЭ часто требуется ДВОЙНОЕ преобразование: префикс + суффикс (например, EMPLOY → unemployment, FORTUNATE → misfortune, HAPPY → unhappiness)!',
      miniDrill: {
        prompt: 'High ___ (EMPLOY) became a serious issue in the region.',
        answer: 'unemployment',
        explain: 'По контексту «безработица»: отрицательный префикс un- + суффикс -ment → unemployment.'
      }
    },
    {
      id: 'wf-ege-adv-ord',
      title: 'ЕГЭ: Наречия и порядковые числительные',
      shortDesc: 'Наречия с un-, in-/im- и суффиксом -ly + порядковые числительные с -th.',
      level: 'B2',
      affixes: ['un-', 'in-/im-', '-ly', '-th'],
      oge: null,
      ege: { part: 'wordformation', group: 'Задания 25–29 · Образование однокоренных слов', code: '25–29' },
      inAll: false,
      summary: 'Наречия часто требуют и суффикса -ly, и отрицательного префикса: FORTUNATE → unfortunately, EXPECTED → unexpectedly, CORRECT → incorrectly, PATIENT → impatiently. Порядковые: six→sixth, nine→ninth, twelve→twelfth.',
      examTip: 'Если пропуск стоит в самом начале предложения перед запятой (___, we missed the bus) — в 9 из 10 случаев нужно вводное наречие (Unfortunately, Surprisingly, Luckily).',
      miniDrill: {
        prompt: '___ (FORTUNATE), the concert was cancelled due to rain.',
        answer: 'unfortunately',
        explain: 'Концерт отменили → нужно отрицательное вводное наречие: Unfortunately.'
      }
    },

    // ================= ДОП. ТЕМЫ ДЛЯ «ВСЯ ГРАММАТИКА» (B2–C1) =================
    {
      id: 'third-mixed-conditionals',
      title: 'Third & Mixed Conditionals (B2–C1)',
      shortDesc: 'Сожаления о прошлом (If + Past Perfect, would have + V3) и смешанные условные.',
      level: 'C1',
      allGroup: 'Условные предложения и сослагательное',
      oge: null,
      ege: null,
      inAll: true,
      summary: '• Third Conditional (прошлое → прошлое): If I had left earlier, I would have caught the train.\n• Mixed Conditional (прошлое → настоящее): If I had studied medicine, I would be a doctor now.',
      examTip: 'Обращай внимание на маркер now во второй части — именно он сигнализирует о Mixed Conditional!',
      miniDrill: {
        prompt: 'If I had taken that job, I ___ (be) rich now.',
        answer: 'would be',
        explain: 'Причина в прошлом (had taken), результат сейчас (now) → Mixed Conditional: would be.'
      }
    },
    {
      id: 'inversion-c1',
      title: 'Эмфатическая инверсия (C1)',
      shortDesc: 'Never have I seen..., Not only did she..., Seldom do we... — выразительный порядок слов.',
      level: 'C1',
      allGroup: 'Продвинутый синтаксис (C1)',
      oge: null,
      ege: null,
      inAll: true,
      summary: 'Когда отрицательное или ограничительное наречие (Never, Rarely, Seldom, Not only, Little, Hardly) выносится в начало предложения, после него идёт вопросительный порядок слов: Never have I seen such beauty.',
      examTip: 'Отличный инструмент для эссе и официальной речи уровня C1: заменяет банальное «I have never...».',
      miniDrill: {
        prompt: 'Not only ___ (she / win) the race, but she also broke the record.',
        answer: 'did she win',
        explain: 'После Not only в начале предложения нужна инверсия в Past Simple: did she win.'
      }
    },
    {
      id: 'cleft-sentences-c1',
      title: 'Эмфатические конструкции — Cleft Sentences (C1)',
      shortDesc: 'It was Alex who..., What I really need is... — логическое ударение в предложении.',
      level: 'C1',
      allGroup: 'Продвинутый синтаксис (C1)',
      oge: null,
      ege: null,
      inAll: true,
      summary: 'Позволяют сфокусировать внимание слушателя на конкретной детали:\n• It-cleft: It was yesterday that I saw him.\n• Wh-cleft: What surprised me most was his calm reaction.',
      examTip: 'Используй What + фраза + is/was..., чтобы звучать естественно и убедительно на уровне C1.',
      miniDrill: {
        prompt: '___ I really need right now is a hot cup of coffee.',
        answer: 'What',
        explain: 'Конструкция Wh-cleft начинается с What (То, что мне сейчас нужно — это...).'
      }
    },
    {
      id: 'modals-deduction-c1',
      title: 'Модальные глаголы дедукции в прошлом (C1)',
      shortDesc: 'must have done, can\'t have done, might have done — логические выводы о прошлом.',
      level: 'C1',
      allGroup: 'Модальные глаголы',
      oge: null,
      ege: null,
      inAll: true,
      summary: '• must have + V3 — почти 100% уверенность, что это случилось.\n• can\'t / couldn\'t have + V3 — уверенность, что это НЕ могло случиться.\n• might / could have + V3 — предположение (возможно, случилось).',
      examTip: 'Для отрицания уверенности используется can\'t have done, а НЕ mustn\'t have done!',
      miniDrill: {
        prompt: 'The streets are completely wet. It ___ (must / rain) all night.',
        answer: 'must have rained',
        explain: 'Логический вывод о прошлом на основе фактов сейчас → must have rained.'
      }
    }
  ]
};
