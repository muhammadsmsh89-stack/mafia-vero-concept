// Real, verifiable facts sourced from mafiaminsk.com — no invented statistics.

import { withBase } from "./basePath";

// Real event photography, sourced with permission from mafiaminsk.com's own
// asset library (their past events), stored locally under /public/photos.
// Paths run through withBase() so they still resolve once the site is
// deployed under a GitHub Pages subpath (e.g. /mafia-vero-concept/...).
export const PHOTOS = {
  heroBackground: { src: withBase("/photos/hero-atmosphere-1.jpg"), alt: "Гости Mafia Vero за игровым столом в ресторане" },
  brandStory: { src: withBase("/photos/omega-tower.jpg"), alt: "Атмосфера вечера Mafia Vero, корпоратив Omega Tower" },
  corporate: { src: withBase("/photos/hilti-afterparty.jpg"), alt: "Команда Hilti на afterparty с Mafia Vero" },
  privateEvents: { src: withBase("/photos/atmosphere-2.jpg"), alt: "Тёплый момент на приватном событии Mafia Vero" },
} as const;

export const BRAND = {
  name: "MAFIA VERO",
  city: "Минск",
  phone: "+375 29 5-413-413",
  phoneHref: "tel:+375295413413",
  instagram: "@mafiaverominsk",
  instagramHref: "https://instagram.com/mafiaverominsk",
  foundedYear: 2011,
  yearsActive: 13,
  founder: "Сергей Искандер",
};

export const STATS = [
  { value: "13+", label: "лет club’у" },
  { value: "40 000+", label: "проведённых игр" },
  { value: "7 из 10", label: "обращений — повторные" },
  { value: "1–1000", label: "гостей на одной игре" },
];

export const CLIENT_LOGOS = [
  "EPAM",
  "Bosch",
  "LeverX",
  "iTechArt",
  "EBRD",
  "Qulix Systems",
  "Hilti",
  "SOFTTECO",
  "OXAGILE",
  "БПС-Сбербанк",
];

export const TESTIMONIALS = [
  {
    quote:
      "Профессионально. Стильно. Захватывающе!",
    name: "Алёна",
    company: "Itransition",
  },
  {
    quote:
      "Проводили «Мафию» на летнем корпоративе за городом на 400 человек. Сотрудники с удовольствием оставались поиграть ещё после первой игры — игра действительно затягивает.",
    name: "Милана",
    company: "Qulix Systems",
  },
  {
    quote:
      "Благодаря профессионализму ведущих и реалистичному реквизиту, атмосфера игры погрузила участников в образ на 100%. Впечатления «вау».",
    name: "Степан",
    company: "John Dory",
  },
  {
    quote:
      "Крутая идея для дня рождения — 4 часа пролетели незаметно, а эмоциями делились много недель после.",
    name: "Елена",
    company: "Частное событие",
  },
  {
    quote:
      "От лица сотрудников компании LeverX Group благодарю команду «Mafia Vero» за высокий уровень организации и активное вовлечение Сергея Искандера в сам процесс.",
    name: "Юлия",
    company: "LeverX Group",
  },
  {
    quote:
      "Организация не потребовала больших вложений времени — Сергей полностью скоординировал мероприятие, от выбора локации до самых мелких деталей.",
    name: "Юрий",
    company: "EPAM",
  },
];

export const EXPERIENCE_PILLARS = [
  {
    id: "game",
    title: "THE GAME",
    ru: "Игра",
    copy: "Простые правила, объяснённые за две минуты. Дальше — только вы, ваша интуиция и стол, за которым решается судьба вечера.",
    photo: { src: withBase("/photos/poker-tournament.jpg"), alt: "Игровой стол на турнире Mafia Vero" },
  },
  {
    id: "people",
    title: "THE PEOPLE",
    ru: "Люди",
    copy: "Коллеги, партнёры, друзья — впервые увиденные под другим углом. За этим столом рождаются настоящие союзы.",
    photo: { src: withBase("/photos/itransition.jpg"), alt: "Гости Mafia Vero в образах на вечере Itransition" },
  },
  {
    id: "emotion",
    title: "THE EMOTION",
    ru: "Эмоция",
    copy: "Азарт, блеф, разоблачение. Эмоции, которые невозможно спланировать и невозможно забыть.",
    photo: { src: withBase("/photos/atmosphere-3.jpg"), alt: "Гости у фотозоны «Разыскивается» Mafia Vero" },
  },
  {
    id: "night",
    title: "THE NIGHT",
    ru: "Ночь",
    copy: "Вечер, о котором будут вспоминать на следующей неделе — в переписках, в разговорах, в историях, рассказанных заново.",
    photo: { src: withBase("/photos/atmosphere-5.jpg"), alt: "Компания гостей с реквизитом Mafia Vero" },
  },
];

export const EVENTS = [
  {
    id: "mafia-night",
    title: "MAFIA NIGHT",
    ru: "Мафия-вечер",
    copy: "Авторская игра «под ключ» в ресторане, дома или в офисе — от 7 гостей до полного зала.",
    photo: { src: withBase("/photos/poker-tournament.jpg"), alt: "Мафия-вечер Mafia Vero" },
  },
  {
    id: "corporate",
    title: "CORPORATE EVENTS",
    ru: "Корпоративы",
    copy: "Тимбилдинг, встречи с клиентами, годовщины компании — с полным сопровождением и VIP-ведущим.",
    photo: { src: withBase("/photos/leverx-group.jpg"), alt: "Корпоратив LeverX Group с Mafia Vero" },
  },
  {
    id: "private",
    title: "PRIVATE PARTIES",
    ru: "Приватные вечера",
    copy: "Закрытый круг, ваши правила. Событие, выстроенное вокруг вас и ваших гостей.",
    photo: { src: withBase("/photos/atmosphere-4.jpg"), alt: "Приватный вечер Mafia Vero" },
  },
  {
    id: "birthday",
    title: "BIRTHDAYS",
    ru: "Дни рождения",
    copy: "Необычный сценарий торжества — с реквизитом, фотозоной и ведущим, который держит зал.",
    photo: { src: withBase("/photos/party-scene.jpg"), alt: "День рождения с Mafia Vero" },
  },
  {
    id: "special",
    title: "SPECIAL EVENTS",
    ru: "Особые события",
    copy: "Турниры, тематические игры, международные форматы — по индивидуальному брифу.",
    photo: { src: withBase("/photos/brand-prop.jpg"), alt: "Особое тематическое событие Mafia Vero" },
  },
];

export const PACKAGES = [
  {
    id: "gold",
    name: "Gold",
    price: "700 BYN",
    priceNote: "от",
    features: ["3 часа игр", "Аксессуары для фотосессии", "Фотозона и пулемёт Томпсона", "VIP-ведущий"],
    highlight: false,
  },
  {
    id: "platinum",
    name: "Platinum",
    price: "по запросу",
    priceNote: "",
    features: [
      "3 часа игр",
      "2 приза от клуба",
      "Аксессуары для фотосессии",
      "Фотозона и пулемёт Томпсона",
      "VIP-ведущий",
    ],
    highlight: true,
  },
  {
    id: "platinum-plus",
    name: "Platinum+",
    price: "по запросу",
    priceNote: "",
    features: [
      "4 часа игр",
      "4 приза от клуба",
      "Аксессуары для фотосессии",
      "Фотозона и пулемёт Томпсона",
      "Фотограф",
      "Деньгомёт",
      "VIP-ведущий",
    ],
    highlight: false,
  },
];

export const PACKAGE_ADDONS = [
  "Сомелье",
  "Фан-казино",
  "Наперстночник",
  "Видеограф",
  "Гадалка",
  "Фокусник",
  "Бир-понг",
  "Настольный футбол",
  "Музыканты",
  "Танцоры",
  "Фотобудка",
  "Англоговорящий ведущий",
];

export const CORPORATE_OFFER = [
  { title: "TEAM BUILDING", ru: "Сплочение команды через живую игру, а не тренинг на бумаге." },
  { title: "CORPORATE EVENTS", ru: "Юбилеи компании, конференции, фестивали — мафия как кульминация вечера." },
  { title: "CLIENT EVENTS", ru: "Формат для встреч с партнёрами и клиентами, который располагает и запоминается." },
  { title: "PRIVATE CORPORATE PARTIES", ru: "Закрытые мероприятия для руководства и ключевых сотрудников." },
];

export const CORPORATE_INCLUDES = [
  "От 7 до 1000+ гостей",
  "Индивидуальный сценарий под цель мероприятия",
  "VIP-ведущий с сертификатом ФИИМ",
  "Полное сопровождение и организация «под ключ»",
];

export const PRIVATE_OCCASIONS = ["BIRTHDAY", "PRIVATE PARTY", "VIP EVENT", "SPECIAL OCCASION"];

export const GALLERY_ITEMS = [
  { id: 1, event: "Premium Mafia", date: "2024", photo: { src: withBase("/photos/hero-atmosphere-2.jpg"), alt: "Premium Mafia — вечер Mafia Vero" } },
  { id: 2, event: "Тимбилдинг Goozix", date: "2024", photo: { src: withBase("/photos/atmosphere-5.jpg"), alt: "Тимбилдинг Goozix с Mafia Vero" } },
  { id: 3, event: "Afterparty · Hilti", date: "2023", photo: { src: withBase("/photos/hilti-afterparty.jpg"), alt: "Afterparty Hilti с Mafia Vero" } },
  { id: 4, event: "Мафия-online", date: "2023", photo: { src: withBase("/photos/atmosphere-6.jpg"), alt: "Мафия-online — трансляция игры" } },
  { id: 5, event: "Выпускники MBA", date: "2023", photo: { src: withBase("/photos/brand-prop.jpg"), alt: "Выпускники MBA с маскотом Mafia Vero" } },
  { id: 6, event: "Крипто-вечеринка", date: "2022", photo: { src: withBase("/photos/vegas-night.jpg"), alt: "Крипто-вечеринка Mafia Vero" } },
  { id: 7, event: "ДР в Куршевеле", date: "2022", photo: { src: withBase("/photos/private-event.jpg"), alt: "День рождения в Куршевеле с Mafia Vero" } },
  { id: 8, event: "Ежемесячные игры · LeverX", date: "2022", photo: { src: withBase("/photos/leverx-group.jpg"), alt: "Ежемесячные игры LeverX с Mafia Vero" } },
];

export const EVENT_TYPES = [
  "Мафия-вечер",
  "Корпоратив",
  "День рождения",
  "Приватная вечеринка",
  "Особое событие",
];
