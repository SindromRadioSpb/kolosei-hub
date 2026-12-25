import live from './linguistpro-live.json';

/** Reviewed public facts. Plugin version, tool and grammar counts come from the product: scripts/sync-linguistpro.mjs. All public projections import this file; update only after source checks. */
export const facts = {
  reviewed: '2026-12-25',
  productSource: '9e06921d6e8d8325f733b65ddd02708fbb829cb3',
  name: 'LinguistPro',
  publisher: 'Kolosei',
  studio: 'https://linguistpro.kolosei.com/',
  room: 'https://linguistpro.kolosei.com/library.html',
  mediatheque: 'https://linguistpro.kolosei.com/mediatheque.html',
  news: 'https://linguistpro.kolosei.com/news.html',
  atlasRoom: 'https://linguistpro.kolosei.com/study-library.html',
  mediathequeSource: 'https://linguistpro.kolosei.com/api/mediatheque',
  repository: 'https://github.com/SindromRadioSpb/tts-prototype-android',
  catalogSource: 'https://linguistpro.kolosei.com/data/benyehuda/corpus-catalog-v13.json',
  publicationSource: 'https://linguistpro.kolosei.com/api/public-corpora',
  catalogued: 26514,
  prepared: 1779,
  agentAccess: 'chatgpt-learner',
  chatgptReviewed: '2026-12-25',
  chatgptName: 'Learn Hebrew with Kolosei.com',
  ...live,
  studyPlan: 'https://linguistpro.kolosei.com/plan/',
  grammar: 'https://linguistpro.kolosei.com/grammar/',
  chatgpt: 'https://chatgpt.com/plugins/plugin_asdk_app_6b1c03877ff0819196088765f24a56bc',
  chatgptLesson: 'https://linguistpro.kolosei.com/chatgpt/',
  publicMcpSignup: false,
  summary: {
    en: 'LinguistPro is a Hebrew learning workspace by Kolosei. The Studio turns your own sources into bilingual study materials. The Reading Room offers literature, songs, technical problem books and two engineering atlases. The Mediatheque brings video and spoken Hebrew into the same learning path, and News turns current Israeli reporting into bilingual reading. The Learning section adds grammar from alef to bet, ready lessons and a personal study plan, on the site or with a ChatGPT tutor. An AI editor agent replenishes News and the Mediatheque daily from vetted candidates and corrects published material, under owner review.',
    ru: 'LinguistPro — среда для изучения иврита от Kolosei. Студия превращает ваши источники в двуязычные учебные материалы. Читальный зал предлагает литературу, песни, технические задачники и два инженерных атласа. Медиатека добавляет видео и живую речь, а Новости превращают актуальную израильскую прессу в двуязычное чтение. В разделе «Обучение» есть грамматика от алефа до бет, готовые уроки и личный план; заниматься можно на сайте или с наставником в ChatGPT. ИИ-агент-редактор ежедневно пополняет Новости и Медиатеку из отобранных кандидатов и исправляет опубликованные материалы под контролем владельца.',
  },
  boundaries: {
    en: 'The core workspace stores learning data in the browser. Cloud processing requires the selected provider and credentials; optional account sync and connected agents have separate consent. Agent-made translations and lessons are machine-assisted and may contain errors; they are corrected in place when found. Grammar topics and lessons were written with AI, their verb and noun tables are checked against a dictionary and the text is reviewed by a second model; a teacher or native speaker has not reviewed them yet. Prepared catalog entries do not guarantee every enrichment or audio asset. Learners can connect LinguistPro in ChatGPT and choose on the connection screen what the assistant sees; access lasts until they revoke it. Editor tools remain restricted. Public reference files grant no access or redistribution rights.',
    ru: 'Основная учебная база хранится в браузере. Для облачной обработки нужны выбранный провайдер и ключ; синхронизация и подключённые агенты требуют отдельного согласия. Переводы и уроки, подготовленные агентом, создаются с помощью машин и могут содержать ошибки; найденные исправляются на месте. Темы грамматики и уроки написаны с помощью ИИ: таблицы форм сверены со словарём, тексты вычитаны второй моделью, преподаватель или носитель языка их ещё не проверял. Подготовленная запись каталога не гарантирует наличие всех обогащений и аудио. Ученики сами подключают LinguistPro к ChatGPT и на экране подключения выбирают, что увидит ассистент; доступ действует, пока его не отзовут. Доступ редактора ограничен. Открытая справка не даёт прав на распространение материалов.',
  },
} as const;

/** Russian noun after a number: ruCount(51, 'инструмент', 'инструмента', 'инструментов'). */
export function ruCount(n: number, one: string, few: string, many: string) {
  const form = new Intl.PluralRules('ru').select(n);
  return n + ' ' + (form === 'one' ? one : form === 'few' ? few : many);
}

export const corpora = [
  { slug: 'study-songs', count: 77, edition: 'ed_016c8b8a2bd06dd389bd9118',
    title: { en: 'Study Songs', ru: 'Учебные песни' },
    kind: { en: 'songs', ru: 'песен' },
    description: { en: 'Read the lyrics, reveal the Russian translation and listen to the original recording. Keep new words connected to the song.', ru: 'Читайте текст, открывайте русский перевод и слушайте оригинальную запись. Сохраняйте новые слова вместе с контекстом песни.' },
    guide: 'hebrew-through-songs', mark: 'שיר' },
  { slug: 'physics-year1-problems', count: 74, edition: 'ed_c345975244ff7bd33d86fcb9',
    title: { en: 'Physics, year one', ru: 'Физика, первый год' },
    kind: { en: 'problems', ru: 'задачи' },
    description: { en: 'Understand the Hebrew condition, check a reviewed answer, then follow the complete worked solution. Source PDFs stay attached.', ru: 'Разберите условие на иврите, проверьте ответ и изучите полное решение. Исходные PDF доступны рядом с задачей.' },
    guide: 'technical-hebrew', mark: 'F = ma' },
  { slug: 'materials-science-year1-problem-book-2', count: 60, edition: 'ed_336ad34ad1d41dc58bc8124b',
    title: { en: 'Materials science', ru: 'Материаловедение' },
    kind: { en: 'problems', ru: 'задач' },
    description: { en: 'Study technical vocabulary through bilingual conditions and separate exam-format solutions, with published Hebrew and Russian audio.', ru: 'Изучайте техническую лексику на двуязычных условиях и отдельных экзаменационных решениях, с опубликованной озвучкой на иврите и русском.' },
    guide: 'technical-hebrew', mark: 'σ = F/A' },
  { slug: 'engineering-atlas-97001', count: 203, url: 'https://linguistpro.kolosei.com/study-library.html#room=atlas%3Aa97001rc32',
    title: { en: 'Engineering atlas 97001', ru: 'Инженерный атлас 97001' },
    kind: { en: 'pages', ru: 'страницы' },
    description: { en: 'Mechanics fundamentals page by page: Hebrew with niqqud, two transliterations, Russian translation, formulas, translated tables and figure captions beside the original scans. Glossary, 425 search tasks, bilingual search and narrated pages; source errata explained separately.', ru: 'Основы механики постранично: иврит с огласовками, две транслитерации, русский перевод, формулы, переведённые таблицы и подписи рисунков рядом с исходными сканами. Словарь, 425 заданий на поиск, поиск на двух языках и озвучка; ошибки источника пояснены отдельно.' },
    guide: 'technical-hebrew', mark: 'אטלס' },
  { slug: 'engineering-atlas-97002', count: 564, url: 'https://linguistpro.kolosei.com/study-library.html#room=atlas%3Aa97002',
    title: { en: 'Engineering atlas 97002', ru: 'Инженерный атлас 97002' },
    kind: { en: 'pages', ru: 'страницы' },
    description: { en: 'An engineering formula handbook in 42 sections — machine elements, drives and calculations — read in the same atlas reader with Russian translation and corrected errata.', ru: 'Инженерный справочник формул в 42 разделах — детали машин, передачи и расчёты — в том же атлас-ридере с русским переводом и исправленными опечатками источника.' },
    guide: 'technical-hebrew', mark: 'נוסחאון' },
  { slug: 'dot-0c0237ae62ac-v1', count: 9,
    title: { en: 'YAEL preparation', ru: 'Подготовка к YAEL' },
    kind: { en: 'units', ru: 'разделов' },
    description: { en: 'Original study material for the YAEL Hebrew exam: connectives, rephrasing, reading and writing, with interactive lessons and a diagnostic. Not an official practice test.', ru: 'Авторские материалы к экзамену YAEL: связки, переформулирование, чтение и письмо, интерактивные уроки и диагностика. Не официальный пробник.' },
    guide: 'hebrew-reading', mark: 'יע״ל' },
] as const;

export const capabilities = [
  { id: 'import', title: { en: 'Bring your own material', ru: 'Ваш материал становится учебным' }, text: { en: 'Import text, articles, DOCX, PDF, images, audio, video or VTT/SRT captions. OCR and transcription depend on the selected processing route; cloud routes use your provider key.', ru: 'Добавляйте текст, статьи, DOCX, PDF, изображения, аудио, видео и субтитры VTT/SRT. Распознавание зависит от выбранного способа обработки; облачным сервисам нужен ваш ключ.' } },
  { id: 'reading', title: { en: 'Read with the help you need', ru: 'Читайте с нужной вам поддержкой' }, text: { en: 'Aligned Hebrew, niqqud, transliteration and Russian translation let you move between the original and its meaning. Prepared audio and reliable media timing support listening alongside the text.', ru: 'Иврит, огласовки, транслитерация и русский перевод выстроены построчно. Подготовленная озвучка и надёжная привязка медиа помогают слушать одновременно с чтением.' } },
  { id: 'morphology', title: { en: 'See how a word works', ru: 'Понимайте устройство слова' }, text: { en: 'Tap for word meaning, root, binyan and inflection where the analysis supports them. Source labels and alternatives keep uncertain readings visible; the offline dictionary contains 9,279 paradigms.', ru: 'Нажмите на слово, чтобы увидеть значение, корень, биньян и формы, когда они подтверждены анализом. Источники и альтернативы показывают неоднозначность; офлайн-словарь содержит 9 279 парадигм.' } },
  { id: 'review', title: { en: 'Remember it in context', ru: 'Запоминайте в контексте' }, text: { en: 'Studio and Reading Room share personal word notes and FSRS-6 review. Saved words return with their source sentences. Anki export and review read-back are optional companion workflows.', ru: 'Студия и Зал используют общие заметки слов и повторение FSRS-6. Сохранённые слова возвращаются с исходными предложениями. Экспорт в Anki и чтение результатов повторения — дополнительные возможности.' } },
  { id: 'discovery', title: { en: 'Find your next text', ru: 'Находите следующий текст' }, text: { en: 'Search and filter collections, resume reading and sort supported materials by recorded vocabulary familiarity. That percentage reflects recorded word knowledge, not a test of comprehension.', ru: 'Ищите и фильтруйте коллекции, продолжайте чтение и сортируйте поддерживаемые материалы по знакомой лексике. Процент отражает записанное знание слов, а не результат проверки понимания.' } },
  { id: 'export', title: { en: 'Keep your study materials', ru: 'Сохраняйте учебные материалы' }, text: { en: 'Export portable learning packages or derived Markdown materials for Obsidian, with context, reference forms and available audio. LinguistPro remains the source for morphology decisions and review scheduling.', ru: 'Экспортируйте переносимые учебные пакеты или материалы Markdown для Obsidian: контекст, справочные формы и доступное аудио. Решения по морфологии и расписание повторений остаются в LinguistPro.' } },
  { id: 'news', title: { en: 'Read today\'s Israeli news', ru: 'Читайте сегодняшние израильские новости' }, text: { en: 'News gathers articles from Israeli outlets such as ynet, Walla, Maariv, N12 and Channel 14 into a daily overview. Translated cards carry niqqud, Russian translation and word explanations; readers choose their outlets, tag, save and search 45 days of full text.', ru: 'Новости собирают статьи израильских изданий — ynet, Walla, Maariv, N12, Channel 14 и других — в ежедневный обзор. Переведённые карточки содержат огласовки, русский перевод и разбор слов; читатель выбирает свои издания, ставит метки, сохраняет и ищет по полным текстам за 45 дней.' } },
  { id: 'agent', title: { en: 'An AI editor keeps the shelves fresh', ru: 'ИИ-редактор поддерживает материалы свежими' }, text: { en: 'An AI agent works as an editor: it harvests candidate articles and YouTube videos, picks a limited number a day, translates and prepares them as lessons, publishes News cards and the Mediatheque «Video of the day», and corrects published lessons, articles and atlases in place. Every action is logged; the owner sets interests, orders extra items and reviews corrections.', ru: 'ИИ-агент работает редактором: собирает кандидатов — статьи и видео YouTube, — отбирает ограниченное число в день, переводит и готовит уроки, публикует карточки Новостей и «Видео дня» в Медиатеке и исправляет опубликованные уроки, статьи и атласы на месте. Каждое действие фиксируется; владелец задаёт интересы, заказывает дополнительные материалы и проверяет исправления.' } },
  { id: 'study', title: { en: 'Learn grammar and keep a plan', ru: 'Учите грамматику и держите план' }, text: { en: `The Learning section covers ${facts.grammarTopics} grammar topics from alef to bet with rules, tables, spoken examples and exercises, ready lessons built on everyday situations and the All Grammar program with a calendar. Explanations are in Russian. A learner can study on the site or with a connected ChatGPT tutor, which can also run a word review: the server grades first attempts and updates the review schedule. Plans and session results are saved after the learner confirms them.`, ru: `В разделе «Обучение» ${ruCount(facts.grammarTopics, 'тема', 'темы', 'тем')} грамматики от алефа до бет: правила, таблицы, примеры с озвучкой и задания. Есть готовые уроки на бытовых ситуациях и программа «Вся грамматика» с календарём. Заниматься можно на сайте или с наставником в ChatGPT. Он же проведёт повторение слов: первые ответы оценивает сервер и обновляет расписание. План и итоги сохраняются после подтверждения учеником.` } },
] as const;

export const faqs = [
  { q: { en: 'Where should I start?', ru: 'С чего начать?' }, a: { en: 'Open the Reading Room for a prepared text or song, the Mediatheque for video and spoken Hebrew, or the Studio to prepare your own source. Word notes and review connect the three.', ru: 'Откройте Читальный зал для готового текста или песни, Медиатеку для видео и живой речи либо Студию для собственного источника. Заметки слов и повторение связывают все три раздела.' } },
  { q: { en: 'Do I need an API key?', ru: 'Нужен ли мне API-ключ?' }, a: { en: 'You do not need your own provider key to browse published collections or read their prepared text and available cached audio. Creating new translations, OCR, transcription or fresh cloud audio can require your own key and provider charges. Availability is shown in the app.', ru: 'Для просмотра открытых коллекций, подготовленных текстов и доступного готового аудио собственный ключ провайдера не нужен. Новый перевод, OCR, распознавание речи или новая облачная озвучка могут требовать ваш ключ и оплату провайдеру. Доступность показана в приложении.' } },
  { q: { en: 'Can a beginner use it?', ru: 'Подойдёт ли начинающему?' }, a: { en: 'Niqqud, transliteration and Russian translation help with early reading. The Learning section has grammar topics from alef level and a program that orders them. For reading, start with short prepared material: literary texts vary in period and difficulty. The Studio can create a separate A1–B2 retelling of a source.', ru: 'Огласовки, транслитерация и русский перевод помогают на первых шагах. В разделе «Обучение» есть темы грамматики с уровня алеф и программа, которая ставит их по порядку. Для чтения начните с короткого подготовленного материала: литературные тексты различаются эпохой и сложностью. В Студии можно создать отдельный пересказ источника уровня A1–B2.' } },
  { q: { en: 'What works offline?', ru: 'Что работает без интернета?' }, a: { en: 'Previously loaded material, the installed offline dictionary and local study data support offline work. First downloads, uncached media, cloud generation, account sync and external assistants need a connection. Export backups before clearing browser data.', ru: 'Ранее загруженные материалы, установленный офлайн-словарь и локальная учебная база поддерживают работу без интернета. Первая загрузка, несохранённые медиа, облачная генерация, синхронизация и внешние ассистенты требуют сети. Перед очисткой данных браузера экспортируйте резервную копию.' } },
  { q: { en: 'How do I connect LinguistPro to ChatGPT?', ru: 'Как подключить LinguistPro к ChatGPT?' }, a: { en: 'Open Learn Hebrew with Kolosei.com in the ChatGPT plugin directory, select Connect and sign in to LinguistPro with Google. The connection screen lists what the assistant will see: your plan, word review, catalog, material search, known words and progress. Untick anything you do not want to share. Access lasts until you revoke it. Then write “I have 20 minutes, let’s continue” in any chat. Proposed plans and results are saved after you confirm them on LinguistPro.', ru: 'Откройте Learn Hebrew with Kolosei.com в каталоге ChatGPT, нажмите «Подключить» и войдите в LinguistPro через Google. На экране подключения перечислено, что увидит ассистент: план, повторение слов, каталог, подбор материалов, знакомые слова и прогресс. Лишнее снимите. Доступ действует, пока вы его не отзовёте. Затем в любом чате напишите: «У меня 20 минут, продолжим». Предложенный план и итоги сохраняются после вашего подтверждения на сайте.' } },
] as const;

export function corpusUrl(slug: string): string {
  const c = corpora.find(x => x.slug === slug) as { url?: string } | undefined;
  return c?.url ?? `${facts.room}?public_corpus=${slug}`;
}
export function localPath(lang: string, path: string) {
  const [pathname, hash] = path.split('#');
  const normalized = pathname.replace(/\/$/, '') + '/';
  return (lang === 'ru' ? '/ru' : '') + normalized + (hash ? '#' + hash : '');
}
