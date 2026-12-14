const icon = (name, className = "icon") => `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
const formatPrice = (value) => new Intl.NumberFormat("ru-RU").format(value);
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const services = {
  detailing: [
    {
      id: "ppf-full",
      name: "Полная оклейка кузова полиуретановой плёнкой",
      short: "Невидимый барьер от сколов, пескоструя и выгорания — с эффектом самовосстановления.",
      price: 250000,
      description: "Прозрачная антигравийная полиуретановая плёнка премиального класса сохраняет заводское лакокрасочное покрытие. Мелкие царапины исчезают под действием тепла, а гидрофобный слой отталкивает воду и грязь.",
      includes: ["Консультация и подбор премиальной PPF", "Тщательная подготовка и очистка кузова", "Точная оклейка по лекалам", "Сушка и проверка всех стыков", "Рекомендации по уходу"],
      image: assetUrl("assets/images/ppf.webp"),
    },
    {
      id: "risk-zones",
      name: "Оклейка зон риска полиуретановой плёнкой",
      short: "Точечная защита самых уязвимых элементов кузова без полной оклейки автомобиля.",
      price: 90000,
      description: "Рациональное решение для защиты элементов, которые чаще всего сталкиваются со сколами и дорожным абразивом. Подберём оптимальный набор зон под ваши маршруты и условия эксплуатации.",
      includes: ["Осмотр и выбор уязвимых зон", "Подготовка лакокрасочного покрытия", "Раскрой плёнки по лекалам", "Аккуратный монтаж и контроль кромок"],
      image: assetUrl("assets/images/ppf.webp"),
    },
    {
      id: "polish-light",
      name: "Лёгкая эстетическая полировка",
      short: "Освежает цвет, убирает микротрещины и возвращает кузову глубокий блеск.",
      price: 22000,
      description: "Деликатная восстановительная полировка для новых автомобилей и машин с хорошим состоянием ЛКП. Снимается всего 1–2 мкм лака: покрытие становится визуально чище, ярче и свежее.",
      includes: ["Профессиональная двухфазная мойка", "Очистка кузова от битума и вкраплений", "Подбор пасты под тип лака", "Деликатная полировка", "Финишный контроль при освещении"],
      image: assetUrl("assets/images/care.webp"),
    },
    {
      id: "ceramic",
      name: "Защитное керамическое покрытие кузова",
      short: "Насыщенный блеск и выраженный гидрофобный эффект — вода и грязь скатываются с кузова.",
      price: 13000,
      description: "Защитный состав создаёт стойкий барьер на лакокрасочном покрытии, облегчает последующие мойки и подчёркивает глубину цвета. Работаем с сертифицированными материалами CarPro и Koch Chemie.",
      includes: ["Двухфазная профессиональная мойка", "Удаление битума, смол и металлических вкраплений", "Очистка кузова глиной", "Обезжиривание поверхности", "Нанесение керамического состава"],
      image: assetUrl("assets/images/porsche.webp"),
    },
    {
      id: "interior-clean",
      name: "Полная химчистка салона",
      short: "Глубокое очищение ткани, кожи и пластика, удаление пятен и источников запаха.",
      price: 27000,
      description: "Возвращаем интерьеру свежий и ухоженный вид с помощью профессиональной немецкой химии Koch Chemie. Деликатно работаем с текстилем, кожей и комбинированными материалами.",
      includes: ["Сухая уборка и выдув труднодоступных зон", "Химчистка сидений, ковролина и ковриков", "Очистка потолка, дверных карт и пластика", "Обработка ремней безопасности", "Дезинфекция и нейтрализация запахов", "Защитные составы по необходимости"],
      image: assetUrl("assets/images/interior-4.webp"),
    },
    {
      id: "vinyl-full",
      name: "Полная оклейка кузова цветной виниловой плёнкой",
      short: "Новый цвет и характер автомобиля без покраски — от матового до металлика и сатина.",
      price: 260000,
      description: "Полностью меняем образ автомобиля и одновременно защищаем заводское ЛКП. Матовые, глянцевые, сатиновые и специальные эффекты — оттенок можно подобрать в студии.",
      includes: ["Подбор цвета и фактуры в студии", "Подготовка и очистка кузова", "Оклейка кузова и внутренних стоек", "Контроль стыков и финишная сушка"],
      image: assetUrl("assets/images/ferrari.webp"),
    },
    {
      id: "polish-abrasive",
      name: "Абразивная восстановительная полировка",
      short: "Удаляет царапины, голограммы, потёртости и следы реагентов без вреда для слоя лака.",
      price: 25000,
      description: "Основной этап восстановления ЛКП. Технологию и абразивность паст подбираем по типу лака и степени повреждений — от лёгкого освежения до работы с выраженными дефектами.",
      includes: ["Двухфазная мойка и химическая деконтаминация", "Обработка кузова очищающей глиной", "Снятие старых покрытий", "Полировка с подбором пасты под тип лака", "Подготовка к финишной защите"],
      image: assetUrl("assets/images/bentley.webp"),
    },
    {
      id: "polish-detail",
      name: "Детейлинг-полировка кузова",
      short: "Комплексное восстановление ЛКП для максимальной глубины цвета и зеркального блеска.",
      price: 36000,
      description: "Многоэтапная работа с лакокрасочным покрытием для владельцев, которым важен максимальный визуальный результат. Устраняем дефекты и доводим каждый элемент до безупречного блеска.",
      includes: ["Диагностика состояния и толщины ЛКП", "Глубокая очистка и подготовка кузова", "Многоэтапная полировка", "Финишная инспекция каждого элемента", "Рекомендации по дальнейшей защите"],
      image: assetUrl("assets/images/porsche.webp"),
    },
    {
      id: "glass-armor",
      name: "Оклейка стёкол бронированной плёнкой",
      short: "Дополнительная защита автомобильных стёкол с аккуратным профессиональным монтажом.",
      price: 30000,
      description: "Подберём бронированную плёнку и аккуратно выполним монтаж в чистой специализированной зоне. Перед началом работ проверим состояние стёкол и согласуем все детали.",
      includes: ["Осмотр стёкол и консультация", "Подбор сертифицированной плёнки", "Подготовка поверхности", "Монтаж и контроль качества"],
      image: assetUrl("assets/images/care.webp"),
    },
    {
      id: "interior-wrap",
      name: "Внутренняя оклейка салона",
      short: "Защита и обновление декоративных элементов интерьера с точным раскроем.",
      price: 5000,
      description: "Защищаем элементы салона от потёртостей и мелких повреждений или обновляем их внешний вид. Работаем деликатно, с вниманием к стыкам и посадке плёнки.",
      includes: ["Выбор элементов и материала", "Деликатная подготовка поверхности", "Точный раскрой и монтаж", "Проверка кромок и стыков"],
      image: assetUrl("assets/images/interior-3.webp"),
    },
    {
      id: "antichrome",
      name: "Антихром элементов кузова",
      short: "Лаконичный стайлинг хромированных деталей экстерьера в едином стиле автомобиля.",
      price: 6000,
      description: "Обновляем хромированные элементы кузова с помощью плёнки, сохраняя аккуратную геометрию и цельный внешний вид автомобиля. Оттенок и фактуру подберём на консультации.",
      includes: ["Осмотр и выбор элементов", "Подбор плёнки и фактуры", "Подготовка деталей", "Аккуратная оклейка и контроль кромок"],
      image: assetUrl("assets/images/audi.webp"),
    },
    {
      id: "retrofit",
      name: "Дооснащение и установка дополнительного оборудования",
      short: "Подбор и профессиональная установка оборудования под ваш автомобиль и задачи.",
      priceLabel: "Индивидуальный расчёт",
      custom: true,
      description: "Обсудим задачи, предложим совместимые решения и рассчитаем стоимость дооснащения именно вашего автомобиля. Все работы согласуем до начала установки.",
      includes: ["Консультация по задачам автомобиля", "Подбор совместимого оборудования", "Персональная смета", "Профессиональная установка и проверка"],
      image: assetUrl("assets/images/interior-3.webp"),
    },
  ],
  wash: [
    {
      id: "wash-euro",
      name: "2-фазная евромойка",
      short: "Щадящая мойка pH-нейтральными шампунями — без повреждения ЛКП.",
      price: 1250,
      description: "Базовая бережная программа для регулярного ухода. Удаляем дорожную пыль и загрязнения профессиональными составами, безопасными для лака и защитных покрытий.",
      includes: ["Предварительное удаление загрязнений", "Бесконтактная очистка", "Ручная мойка pH-нейтральным шампунем", "Тщательная сушка кузова"],
      image: assetUrl("assets/images/wash-mercedes.webp"),
    },
    {
      id: "wash-ceramic-3",
      name: "3-фазная керамомойка",
      short: "Керамические шампуни усиливают блеск и создают гидрофобный эффект.",
      price: 1650,
      description: "Мойка с керамическими шампунями не только очищает кузов, но и придаёт ему сияние. После процедуры вода легко скатывается с поверхности.",
      includes: ["Предварительная очистка кузова", "Ручная мойка керамическим шампунем", "Гидрофобная консервация", "Сушка и контроль качества"],
      image: assetUrl("assets/images/wash-audi.webp"),
    },
    {
      id: "wash-premium-4",
      name: "Премиум-мойка (4-фазная)",
      short: "Глубокая очистка пор лака и консервация керамовоском для мощной защиты.",
      price: 2900,
      description: "Многоэтапная программа с химическим обезжириванием и нанесением керамовоска. Защищает от УФ-лучей, придаёт ЛКП насыщенный блеск и сильный водоотталкивающий эффект.",
      includes: ["Бесконтактное удаление крупных загрязнений", "Ручная мойка крупнопористыми губками", "Химическое обезжиривание пор лака", "Консервация керамовоском"],
      image: assetUrl("assets/images/studio-dark.webp"),
    },
    {
      id: "wash-euro-complex",
      name: "Еврокомплекс",
      short: "Мойка кузова, стёкол, дисков и проёмов + пылесос и влажная уборка салона.",
      price: 2100,
      description: "Расширенный уход для автомобиля целиком. После процедуры кузов чистый со всех сторон, а в салоне — свежесть и аккуратность.",
      includes: ["Тщательная мойка кузова", "Очистка стёкол, дисков и дверных проёмов", "Пылесос салона", "Влажная протирка интерьера"],
      image: assetUrl("assets/images/wash-audi.webp"),
    },
    {
      id: "wash-ceramic-complex",
      name: "Керамокомплекс",
      short: "Полная мойка и уборка салона с керамическими частицами для стойкого блеска.",
      price: 2600,
      description: "Специальные составы с керамическими частицами создают стойкий барьер, усиливают гидрофобный эффект и продлевают ощущение свежести после мойки.",
      includes: ["Полная мойка кузова", "Очистка стёкол, дисков и проёмов", "Керамическая консервация", "Пылесос и влажная уборка салона"],
      image: assetUrl("assets/images/wash-mercedes.webp"),
    },
    {
      id: "wash-premium-complex",
      name: "Премиум-комплекс (4-фазный)",
      short: "Все этапы премиум-мойки кузова, детальная уборка салона и безупречные стёкла.",
      price: 3800,
      description: "Максимальный комплекс ухода за кузовом и интерьером: глубокая четырёхфазная мойка, керамовоск и детальная уборка салона в одной программе.",
      includes: ["Все этапы 4-фазной премиум-мойки", "Консервация керамовоском", "Детальная уборка салона", "Безупречная очистка стёкол"],
      image: assetUrl("assets/images/studio-dark.webp"),
    },
  ],
  tires: [
    {
      id: "storage-no-rims",
      name: "Хранение шин без дисков",
      short: "Сезонное хранение комплекта шин в климат-контролируемых условиях.",
      price: 4500,
      description: "Примем ваш комплект на сезонное хранение в специально оборудованном помещении. Шины будут ждать следующего сезона в правильных условиях.",
      includes: ["Приём и маркировка комплекта", "Хранение в климат-контролируемой зоне", "Бережное обращение с шинами", "Выдача к новому сезону"],
      image: assetUrl("assets/images/tire-service.webp"),
    },
    {
      id: "storage-rims",
      name: "Хранение шин с дисками",
      short: "Хранение колёс в сборе — удобная подготовка к быстрой сезонной замене.",
      price: 5500,
      description: "Сохраним колёса в сборе до следующего сезона в климат-контролируемых условиях. Перед хранением мастера могут проверить состояние шин и дисков.",
      includes: ["Приём колёс в сборе", "Маркировка комплекта", "Климат-контролируемое хранение", "Подготовка к выдаче"],
      image: assetUrl("assets/images/tire-service.webp"),
    },
    {
      id: "tire-and-storage",
      name: "Шиномонтаж + хранение",
      short: "Сезонная замена, балансировка и хранение второго комплекта в одном визите.",
      priceLabel: "Стоимость по телефону",
      custom: true,
      description: "Профессионально переобуем автомобиль и разместим второй комплект на хранение. Стоимость пакета зависит от параметров колёс — администратор рассчитает её по телефону.",
      includes: ["Демонтаж и монтаж шин", "Точная балансировка", "Проверка давления", "Диагностика состояния дисков", "Сезонное хранение комплекта"],
      image: assetUrl("assets/images/tire-service.webp"),
    },
    {
      id: "season-package",
      name: "Сезонный пакет «Подготовка к сезону»",
      short: "Комплексная подготовка колёс и сезонная реставрация дисков на время хранения.",
      priceLabel: "Подробнее по телефону",
      custom: true,
      description: "Подготовим автомобиль и колёса к новому сезону. В пакет можно включить сезонную реставрацию дисков, пока автомобиль ездит на другом комплекте.",
      includes: ["Консультация и осмотр колёс", "Сезонный шиномонтаж", "Реставрация дисков на время хранения", "Проверка давления и балансировки"],
      image: assetUrl("assets/images/tire-service.webp"),
    },
  ],
};

for (const [category, list] of Object.entries(services)) {
  for (const service of list) {
    service.category = category;
    if (!service.priceLabel) service.priceLabel = `от ${formatPrice(service.price)} ₽`;
  }
}

const allServices = Object.values(services).flat();
const findService = (id) => allServices.find((service) => service.id === id);

const categoryContent = {
  detailing: {
    tag: "ДЕТЕЙЛИНГ · 12 УСЛУГ",
    title: "Защита и восстановление без компромиссов.",
    description: "Плёнки, полировка, керамика и химчистка — с бесплатным осмотром перед началом работ.",
    price: "Полная оклейка PPF · от 250 000 ₽",
    image: assetUrl("assets/images/care.webp"),
    alt: "Мастер D4S выполняет детейлинг автомобиля",
    label: "Записаться на детейлинг",
  },
  wash: {
    tag: "ПРЕМИАЛЬНАЯ МОЙКА · 6 ПРОГРАММ",
    title: "Чистота, которую чувствуешь. Блеск, который остаётся.",
    description: "Бережные программы по технологиям Koch Chemie — безопасно для ЛКП и керамического покрытия.",
    price: "2-фазная евромойка · от 1 250 ₽",
    image: assetUrl("assets/images/wash-mercedes.webp"),
    alt: "Mercedes-AMG на премиальной мойке D4S",
    label: "Записаться на мойку",
  },
  tires: {
    tag: "ШИНОМОНТАЖ И ХРАНЕНИЕ",
    title: "Готовы к сезону. Без очередей и лишних хлопот.",
    description: "Профессиональный монтаж, балансировка и хранение шин в климат-контролируемых условиях.",
    price: "Хранение шин · от 4 500 ₽",
    image: assetUrl("assets/images/tire-service.webp"),
    alt: "Профессиональный шиномонтаж в D4S",
    label: "Записаться на шиномонтаж",
  },
};

const works = [
  { image: assetUrl("assets/images/ppf.webp"), category: "body", tag: "Оклейка PPF", title: "BMW · защита полиуретановой плёнкой", position: "center" },
  { image: assetUrl("assets/images/bentley.webp"), category: "body", tag: "Детейлинг кузова", title: "Bentley · зеркальный блеск", position: "center" },
  { image: assetUrl("assets/images/porsche.webp"), category: "body", tag: "Уход за кузовом", title: "Porsche Macan в центре D4S", position: "center" },
  { image: assetUrl("assets/images/ferrari.webp"), category: "body", tag: "Детейлинг", title: "Ferrari · внимание к каждой детали", position: "center" },
  { image: assetUrl("assets/images/range-rover.webp"), category: "body", tag: "Защита и уход", title: "Range Rover в студии D4S", position: "center" },
  { image: assetUrl("assets/images/audi.webp"), category: "body", tag: "Премиальный уход", title: "Audi после работы мастеров", position: "center" },
  { image: assetUrl("assets/images/wash-mercedes.webp"), category: "body", tag: "Премиальная мойка", title: "Mercedes-AMG · бережная очистка", position: "center" },
  { image: assetUrl("assets/images/interior-3.webp"), category: "interior", tag: "Оклейка салона", title: "Защита элементов центральной консоли", position: "center" },
  { image: assetUrl("assets/images/interior-4.webp"), category: "interior", tag: "Химчистка салона", title: "Глубокая очистка труднодоступных зон", position: "center" },
  { image: assetUrl("assets/images/leather.webp"), category: "interior", tag: "Уход за кожей", title: "Нанесение защитного состава на кожу", position: "center" },
  { image: assetUrl("assets/images/studio-dark.webp"), category: "studio", tag: "Центры D4S", title: "Рабочая зона премиальной мойки", position: "center" },
  { image: assetUrl("assets/images/studio-white.webp"), category: "studio", tag: "Детейлинг-центр", title: "Светлая специализированная зона D4S", position: "center" },
  { image: assetUrl("assets/images/porsche-duo.webp"), category: "studio", tag: "Наши клиенты", title: "Porsche 911 у центра D4S", position: "center" },
  { image: assetUrl("assets/images/bmw-fleet.webp"), category: "studio", tag: "Наши клиенты", title: "BMW у детейлинг-центра D4S", position: "center" },
  { image: assetUrl("assets/images/lounge.webp"), category: "studio", tag: "Зона ожидания", title: "Кофе и комфорт, пока мы работаем", position: "center" },
];

const reviews = [
  {
    name: "Евгения Анисимова",
    initials: "ЕА",
    meta: "Знаток города 8 уровня",
    tag: "Химчистка · Керамика",
    text: "Очень качественно: белый салон ребята отмыли в идеал, хотя сиденья были испачканы тканями. Сделали керамику, полировку, полную химчистку и восстановление салона. Спасибо большое за качество, комфорт и сервис. Своих денег однозначно стоит!",
  },
  {
    name: "Иван Натейкин",
    initials: "ИН",
    meta: "Знаток города 5 уровня",
    tag: "Комплексный детейлинг",
    text: "Автомобиль приняли в указанное время и после завершения отдали вовремя. Все работники детейлинга выполнили услуги на высшем уровне. Приятно удивили химчистка дисков и антидождь — были сделаны в подарок. Рекомендую данный детейлинг-центр.",
  },
  {
    name: "Виктория Кустова",
    initials: "ВК",
    meta: "Знаток города 6 уровня · август 2026",
    tag: "Премиум-мойка",
    text: "Качество на высоте. Все услуги стоят своих денег. Есть зона ожидания на уютных диванчиках с кафе, откуда по камерам можно наблюдать за автомобилем, попивая ароматный кофе. Очень хорошие добросовестные люди. 10/10!",
  },
  {
    name: "Эльдар Р.",
    initials: "ЭР",
    meta: "Знаток города 6 уровня",
    tag: "Полировка · Керамика",
    text: "Крутое место, делал полировку и керамику авто. Сделали качественно и цена хорошая, результатом очень доволен. В следующий раз приеду только сюда 👍",
  },
  {
    name: "Ольга Пономарева",
    initials: "ОП",
    meta: "Знаток города 3 уровня",
    tag: "Шиномонтаж",
    text: "Отличный шиномонтаж. Быстро и качественно поменяли шины. Уютная атмосфера и удобные диваны в комнате для ожидания. Менеджер Руслан очень вежливый, работает оперативно, готов помочь и проконсультировать.",
  },
];

const branches = [
  {
    id: "pilyugin",
    area: "Флагман · ЮЗАО",
    shortArea: "ЮЗАО",
    address: "ул. Академика Пилюгина, 8А",
    hours: "Ежедневно, 08:00–23:00",
    open: 8,
    close: 23,
    lon: 37.540614,
    lat: 55.668971,
    yclients: "https://n1064246.yclients.com/company/984691/personal/select-services?o=m-1",
  },
  {
    id: "izhorsky",
    area: "САО · Лианозово",
    shortArea: "САО",
    address: "Ижорский проезд, 15А",
    hours: "Ежедневно, 08:00–22:00",
    open: 8,
    close: 22,
    lon: 37.520778,
    lat: 55.889987,
    yclients: "https://n1086407.yclients.com/company/1004256/personal/select-services?o=m-1",
  },
  {
    id: "michurinsky",
    area: "Раменки · Москва",
    shortArea: "Раменки",
    address: "Мичуринский просп., 13А, стр. 1",
    hours: "Ежедневно, 08:00–22:00",
    open: 8,
    close: 22,
    lon: 37.513069,
    lat: 55.699217,
    yclients: "https://n1951327.yclients.com/company/1718131/personal/select-services?o=",
  },
];

const mapUrl = (branch) => `https://yandex.ru/maps/?ll=${branch.lon}%2C${branch.lat}&z=17&pt=${branch.lon}%2C${branch.lat}%2Cpm2gnl`;
const routeUrl = (branch) => `https://yandex.ru/maps/?ll=${branch.lon}%2C${branch.lat}&mode=routes&rtext=~${branch.lat}%2C${branch.lon}&rtt=auto&z=16`;

function getOpenStatus(branch) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Moscow",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value || 12);
  const minute = Number(parts.find((part) => part.type === "minute")?.value || 0);
  const now = hour * 60 + minute;
  const isOpen = now >= branch.open * 60 && now < branch.close * 60;
  return {
    isOpen,
    short: isOpen ? `Открыто до ${String(branch.close).padStart(2, "0")}:00` : "Откроется в 08:00",
  };
}

/* Dialog helpers */
let dialogReturnFocus = null;

function openDialog(dialog) {
  closeMobileMenu();
  const current = document.querySelector("dialog[open]");
  if (!current) dialogReturnFocus = document.activeElement;
  if (current && current !== dialog) current.close();
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
}

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) {
      document.body.classList.remove("dialog-open");
      if (dialogReturnFocus && document.contains(dialogReturnFocus)) {
        dialogReturnFocus.focus({ preventScroll: true });
      }
      dialogReturnFocus = null;
    }
  });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

/* Navigation */
const siteHeader = document.getElementById("site-header");
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

function closeMobileMenu() {
  if (mobileMenu.hidden) return;
  mobileMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Открыть меню");
  menuToggle.querySelector("use").setAttribute("href", "#i-menu");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const willOpen = mobileMenu.hidden;
  if (!willOpen) return closeMobileMenu();
  mobileMenu.hidden = false;
  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Закрыть меню");
  menuToggle.querySelector("use").setAttribute("href", "#i-close");
  document.body.classList.add("menu-open");
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target === mobileMenu || event.target.closest("a")) closeMobileMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileMenu();
});

/* Services */
let activeCategory = "detailing";
let servicesExpanded = false;
let visualTimer;
const serviceList = document.getElementById("service-list");
const servicesMore = document.getElementById("services-more");
const serviceTabs = [...document.querySelectorAll(".service-tab")];
const serviceVisual = document.getElementById("service-visual");
const serviceVisualImg = document.getElementById("service-visual-img");

function renderServices() {
  const list = services[activeCategory];
  const visible = servicesExpanded ? list : list.slice(0, 6);
  serviceList.setAttribute("aria-labelledby", `tab-${activeCategory}`);
  serviceList.innerHTML = visible.map((service, index) => `
    <button class="service-row" type="button" data-service-id="${service.id}" style="--i:${Math.min(index, 8)}" aria-label="${service.name}, ${service.priceLabel}. Подробнее">
      <span class="service-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="service-copy"><strong>${service.name}</strong><small>${service.short}</small></span>
      <span class="service-price"><strong class="${service.custom ? "is-custom" : ""}">${service.priceLabel}</strong>${service.custom ? "" : "<small>бесплатный осмотр</small>"}</span>
      <span class="service-chevron">${icon("chevron-right")}</span>
    </button>
  `).join("");

  const hasMore = list.length > 6;
  servicesMore.hidden = !hasMore;
  servicesMore.setAttribute("aria-expanded", String(servicesExpanded));
  servicesMore.querySelector("span").textContent = servicesExpanded ? "Свернуть список" : `Показать все ${list.length} услуг`;
}

function setServiceCategory(category, animate = true) {
  if (!services[category]) return;
  activeCategory = category;
  servicesExpanded = false;
  serviceTabs.forEach((tab) => {
    const isActive = tab.dataset.category === category;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  renderServices();

  const content = categoryContent[category];
  const updateVisual = () => {
    serviceVisualImg.src = content.image;
    serviceVisualImg.alt = content.alt;
    document.getElementById("service-visual-tag").textContent = content.tag;
    document.getElementById("service-visual-title").textContent = content.title;
    document.getElementById("service-visual-desc").textContent = content.description;
    document.getElementById("service-visual-price").textContent = content.price;
    serviceVisual.querySelector("[data-book]").setAttribute("aria-label", content.label);
    requestAnimationFrame(() => serviceVisual.classList.remove("is-changing"));
  };

  clearTimeout(visualTimer);
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    serviceVisual.classList.add("is-changing");
    visualTimer = setTimeout(updateVisual, 140);
  } else {
    updateVisual();
  }
}

serviceTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => setServiceCategory(tab.dataset.category));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % serviceTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + serviceTabs.length) % serviceTabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = serviceTabs.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = serviceTabs[nextIndex];
    setServiceCategory(nextTab.dataset.category);
    nextTab.focus();
  });
});

servicesMore.addEventListener("click", () => {
  servicesExpanded = !servicesExpanded;
  renderServices();
});

serviceList.addEventListener("click", (event) => {
  const row = event.target.closest("[data-service-id]");
  if (row) openServiceDialog(row.dataset.serviceId);
});

document.querySelectorAll("[data-footer-category]").forEach((link) => {
  link.addEventListener("click", () => setServiceCategory(link.dataset.footerCategory, false));
});

const categoryNames = { detailing: "Детейлинг", wash: "Премиальная мойка", tires: "Шины и хранение" };
let currentDialogService = null;

function openServiceDialog(id) {
  const service = findService(id);
  if (!service) return;
  currentDialogService = service;
  const dialog = document.getElementById("service-dialog");
  document.getElementById("service-dialog-img").src = service.image;
  document.getElementById("service-dialog-img").alt = service.name;
  document.getElementById("service-dialog-category").textContent = categoryNames[service.category].toUpperCase();
  document.getElementById("service-dialog-title").textContent = service.name;
  document.getElementById("service-dialog-price").textContent = service.priceLabel;
  document.getElementById("service-dialog-desc").textContent = service.description;
  document.getElementById("service-dialog-includes").innerHTML = service.includes.map((item) => `<li>${icon("check")}<span>${item}</span></li>`).join("");
  openDialog(dialog);
}

document.getElementById("service-dialog-book").addEventListener("click", () => {
  if (currentDialogService) openBooking(currentDialogService.id);
});

/* Booking */
let bookingState = { serviceId: null, serviceName: null, allowedBranches: null, branchId: "pilyugin" };
const bookingDialog = document.getElementById("booking-dialog");
const bookingBranches = document.getElementById("booking-branches");
const bookingContinue = document.getElementById("booking-continue");

function openBooking(serviceId = null, options = {}) {
  const service = serviceId ? findService(serviceId) : null;
  const allowed = options.allowedBranches || null;
  const preferred = options.branchId || activeBranchId;
  bookingState = {
    serviceId: service?.id || null,
    serviceName: service?.name || options.serviceName || null,
    allowedBranches: allowed,
    branchId: allowed && !allowed.includes(preferred) ? allowed[0] : preferred,
  };
  renderBooking();
  openDialog(bookingDialog);
}

function renderBooking() {
  const summary = document.getElementById("booking-service");
  summary.hidden = !bookingState.serviceName;
  document.getElementById("booking-service-name").textContent = bookingState.serviceName || "";
  const list = branches.filter((branch) => !bookingState.allowedBranches || bookingState.allowedBranches.includes(branch.id));
  bookingBranches.innerHTML = list.map((branch) => `
    <label class="booking-branch">
      <input type="radio" name="booking-branch" value="${branch.id}" ${branch.id === bookingState.branchId ? "checked" : ""} />
      <span class="booking-branch-copy"><strong>${branch.address}</strong><small>${branch.hours}</small></span>
      <span class="booking-branch-area">${branch.shortArea}</span>
    </label>
  `).join("");
  const selected = branches.find((branch) => branch.id === bookingState.branchId) || list[0];
  bookingContinue.href = selected.yclients;
}

bookingBranches.addEventListener("change", (event) => {
  if (event.target.name !== "booking-branch") return;
  bookingState.branchId = event.target.value;
  const selected = branches.find((branch) => branch.id === bookingState.branchId);
  bookingContinue.href = selected.yclients;
});

document.getElementById("booking-service-clear").addEventListener("click", () => {
  bookingState.serviceId = null;
  bookingState.serviceName = null;
  bookingState.allowedBranches = null;
  renderBooking();
});

document.addEventListener("click", (event) => {
  const bookButton = event.target.closest("[data-book]");
  if (bookButton) {
    openBooking(bookButton.dataset.serviceId || null, {
      serviceName: bookButton.dataset.serviceName || null,
      branchId: bookButton.dataset.branch || undefined,
    });
    return;
  }
  const estimateButton = event.target.closest("[data-estimate]");
  if (estimateButton) openEstimate();
});

/* Winter package */
let winterClass = "small";
const winterPrices = { small: 7500, large: 8500 };
document.querySelectorAll("[data-winter-class]").forEach((button) => {
  button.addEventListener("click", () => {
    winterClass = button.dataset.winterClass;
    document.querySelectorAll("[data-winter-class]").forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    document.getElementById("winter-price").textContent = formatPrice(winterPrices[winterClass]);
    const price = document.querySelector(".promo-price");
    price.classList.remove("is-updating");
    void price.offsetWidth;
    price.classList.add("is-updating");
  });
});

document.getElementById("winter-book").addEventListener("click", () => {
  const classLabel = winterClass === "small" ? "авто 1–2 класса" : "авто 3–5 класса";
  openBooking(null, {
    serviceName: `Зимний пакет ухода · ${classLabel} · ${formatPrice(winterPrices[winterClass])} ₽`,
    allowedBranches: ["pilyugin", "michurinsky"],
  });
});

/* Service estimator */
const estimateGoals = [
  { id: "protect", title: "Защитить кузов", subtitle: "Плёнка или керамическое покрытие", icon: "shield" },
  { id: "shine", title: "Вернуть блеск", subtitle: "Полировка и восстановление ЛКП", icon: "sparkle" },
  { id: "interior", title: "Освежить салон", subtitle: "Пятна, запахи, уход за кожей", icon: "car" },
  { id: "wash", title: "Помыть автомобиль", subtitle: "От евромойки до премиум-комплекса", icon: "droplet" },
];

const estimateOptions = {
  protect: {
    title: "Какой результат вам ближе?",
    options: [
      { title: "Максимальная защита", subtitle: "Полностью сохранить заводское ЛКП", serviceId: "ppf-full", icon: "shield" },
      { title: "Только зоны риска", subtitle: "Защитить самые уязвимые элементы", serviceId: "risk-zones", icon: "car" },
      { title: "Блеск и гидрофоб", subtitle: "Чтобы вода и грязь скатывались", serviceId: "ceramic", icon: "droplet" },
    ],
  },
  shine: {
    title: "Как выглядит лакокрасочное покрытие?",
    options: [
      { title: "Почти как новое", subtitle: "Нужно освежить цвет и убрать микротрещины", serviceId: "polish-light", icon: "sparkle" },
      { title: "Есть царапины", subtitle: "Видны голограммы, потёртости и следы реагентов", serviceId: "polish-abrasive", icon: "sparkle" },
      { title: "Нужен максимум", subtitle: "Комплексное восстановление до зеркального блеска", serviceId: "polish-detail", icon: "award" },
    ],
  },
  interior: {
    title: "Что нужно сделать в салоне?",
    options: [
      { title: "Полная химчистка", subtitle: "Весь салон, пятна, запахи и защита", serviceId: "interior-clean", icon: "sparkle" },
      {
        title: "Одно пятно или зона",
        subtitle: "Следы напитков, еды, детских кресел или животных",
        icon: "car",
        custom: {
          name: "Локальная химчистка салона",
          priceLabel: "Расчёт после осмотра",
          description: "Обработаем конкретный участок, если салон в целом чистый: удалим отдельные пятна, пролитые напитки и локальные загрязнения.",
          includes: ["Осмотр загрязнённого участка", "Подбор безопасного состава Koch Chemie", "Локальная очистка и сушка"],
        },
      },
      {
        title: "Уход за кожей",
        subtitle: "Мягкое очищение и кондиционирование кожи",
        icon: "shield",
        custom: {
          name: "Химчистка кожаного салона",
          priceLabel: "Расчёт после осмотра",
          description: "Мягко очистим кожу и нанесём кондиционер, который восстанавливает эластичность и защищает материал от трещин.",
          includes: ["Диагностика типа и состояния кожи", "Деликатное очищение", "Кондиционирование и защита от трещин"],
        },
      },
    ],
  },
  wash: {
    title: "Выберите формат мойки",
    options: [
      { title: "Бережная базовая", subtitle: "Регулярная мойка pH-нейтральными составами", serviceId: "wash-euro", icon: "droplet" },
      { title: "Кузов + салон", subtitle: "Мойка снаружи, пылесос и влажная уборка внутри", serviceId: "wash-euro-complex", icon: "car" },
      { title: "Максимум блеска", subtitle: "4 фазы, керамовоск и детальная уборка салона", serviceId: "wash-premium-complex", icon: "sparkle" },
    ],
  },
};

let estimateState = { step: 1, goal: null, option: null };
const estimateDialog = document.getElementById("estimate-dialog");
const estimateContent = document.getElementById("estimate-content");

function openEstimate() {
  estimateState = { step: 1, goal: null, option: null };
  renderEstimate();
  openDialog(estimateDialog);
}

function renderEstimate() {
  const progress = document.getElementById("estimate-progress-bar");
  const label = document.getElementById("estimate-step-label");
  if (estimateState.step === 1) {
    label.textContent = "1 / 2";
    progress.style.width = "50%";
    estimateContent.innerHTML = `
      <div class="estimate-content">
        <h2 id="estimate-title">Что нужно вашему автомобилю?</h2>
        <p class="estimate-subtitle">Два простых вопроса — и мы подскажем подходящую услугу с базовой стоимостью.</p>
        <div class="estimate-grid">
          ${estimateGoals.map((goal) => `<button class="estimate-option" type="button" data-goal="${goal.id}"><span class="estimate-option-icon">${icon(goal.icon)}</span><strong>${goal.title}</strong><small>${goal.subtitle}</small></button>`).join("")}
        </div>
      </div>`;
    return;
  }

  if (estimateState.step === 2) {
    const group = estimateOptions[estimateState.goal];
    label.textContent = "2 / 2";
    progress.style.width = "100%";
    estimateContent.innerHTML = `
      <div class="estimate-content">
        <button class="estimate-back" type="button" data-estimate-back>${icon("arrow-left")}Назад</button>
        <h2 id="estimate-title">${group.title}</h2>
        <p class="estimate-subtitle">Выберите наиболее подходящий вариант.</p>
        <div class="estimate-grid is-list">
          ${group.options.map((option, index) => `<button class="estimate-option" type="button" data-option="${index}"><span class="estimate-option-icon">${icon(option.icon)}</span><div><strong>${option.title}</strong><small>${option.subtitle}</small></div>${icon("chevron-right")}</button>`).join("")}
        </div>
      </div>`;
    return;
  }

  const selectedOption = estimateOptions[estimateState.goal].options[estimateState.option];
  const result = selectedOption.serviceId ? findService(selectedOption.serviceId) : selectedOption.custom;
  label.textContent = "Готово";
  progress.style.width = "100%";
  estimateContent.innerHTML = `
    <div class="estimate-content">
      <span class="estimate-result-badge">${icon("sparkle")}Рекомендуем для вашего авто</span>
      <h2 id="estimate-title">${result.name}</h2>
      <div class="estimate-result-price">${result.priceLabel}</div>
      <p class="estimate-result-text">${result.description}</p>
      <ul class="estimate-result-box">${result.includes.slice(0, 3).map((item) => `<li>${icon("check")}<span>${item}</span></li>`).join("")}</ul>
      <p class="estimate-result-note">Базовая стоимость по прайсу D4S. Точный расчёт зависит от класса автомобиля и филиала — детейлинг-осмотр бесплатный.</p>
      <div class="estimate-result-actions">
        <button class="btn btn-primary btn-large" type="button" data-estimate-book>Записаться на услугу${icon("arrow-up-right")}</button>
        <a class="btn btn-glass btn-large" href="https://t.me/+79399006910" target="_blank" rel="noopener noreferrer">Уточнить в Telegram</a>
      </div>
      <div class="estimate-restart-row"><button type="button" data-estimate-restart>Начать заново</button><a href="https://quiz.detailing4seasons.com/" target="_blank" rel="noopener noreferrer">Пройти полный квиз${icon("arrow-up-right")}</a></div>
    </div>`;
}

estimateContent.addEventListener("click", (event) => {
  const goal = event.target.closest("[data-goal]");
  if (goal) {
    estimateState.goal = goal.dataset.goal;
    estimateState.step = 2;
    renderEstimate();
    return;
  }
  const option = event.target.closest("[data-option]");
  if (option) {
    estimateState.option = Number(option.dataset.option);
    estimateState.step = 3;
    renderEstimate();
    return;
  }
  if (event.target.closest("[data-estimate-back]")) {
    estimateState.step = 1;
    estimateState.goal = null;
    renderEstimate();
    return;
  }
  if (event.target.closest("[data-estimate-restart]")) {
    estimateState = { step: 1, goal: null, option: null };
    renderEstimate();
    return;
  }
  if (event.target.closest("[data-estimate-book]")) {
    const selected = estimateOptions[estimateState.goal].options[estimateState.option];
    if (selected.serviceId) openBooking(selected.serviceId);
    else openBooking(null, { serviceName: selected.custom.name });
  }
});

/* Portfolio and lightbox */
let workFilter = "all";
let filteredWorks = [...works];
let lightboxIndex = 0;
const worksScroller = document.getElementById("works-scroller");
const worksPrev = document.getElementById("works-prev");
const worksNext = document.getElementById("works-next");
const worksProgress = document.getElementById("works-progress");
const lightbox = document.getElementById("lightbox-dialog");

function renderWorks() {
  filteredWorks = workFilter === "all" ? [...works] : works.filter((work) => work.category === workFilter);
  worksScroller.innerHTML = filteredWorks.map((work, index) => `
    <article class="work-card" style="--i:${Math.min(index, 8)}">
      <button class="work-open" type="button" data-work-index="${index}" aria-label="Открыть фото: ${work.title}">
        <img src="${work.image}" alt="${work.title}" loading="lazy" decoding="async" style="object-position:${work.position}" />
        <span class="work-shade" aria-hidden="true"></span>
        <span class="work-expand">${icon("expand")}</span>
        <span class="work-caption"><small>${work.tag}</small><strong>${work.title}</strong></span>
      </button>
    </article>`).join("");
  worksScroller.scrollLeft = 0;
  requestAnimationFrame(updateWorksScroll);
}

function updateWorksScroll() {
  const max = Math.max(0, worksScroller.scrollWidth - worksScroller.clientWidth);
  const ratio = max > 2 ? worksScroller.scrollLeft / max : 1;
  const visible = max > 2 ? worksScroller.clientWidth / worksScroller.scrollWidth : 1;
  worksProgress.style.transform = `scaleX(${Math.min(1, visible + (1 - visible) * ratio)})`;
  worksPrev.disabled = worksScroller.scrollLeft < 4;
  worksNext.disabled = max < 4 || worksScroller.scrollLeft >= max - 4;
}

function scrollGallery(scroller, direction) {
  const card = scroller.firstElementChild;
  if (!card) return;
  const gap = parseFloat(getComputedStyle(scroller).columnGap || getComputedStyle(scroller).gap) || 0;
  scroller.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: "smooth" });
}

worksPrev.addEventListener("click", () => scrollGallery(worksScroller, -1));
worksNext.addEventListener("click", () => scrollGallery(worksScroller, 1));
worksScroller.addEventListener("scroll", updateWorksScroll, { passive: true });
worksScroller.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  scrollGallery(worksScroller, event.key === "ArrowRight" ? 1 : -1);
});

document.querySelectorAll("[data-work-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    workFilter = button.dataset.workFilter;
    document.querySelectorAll("[data-work-filter]").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderWorks();
  });
});

worksScroller.addEventListener("click", (event) => {
  const card = event.target.closest("[data-work-index]");
  if (card) openLightbox(Number(card.dataset.workIndex));
});

function updateLightbox() {
  const work = filteredWorks[lightboxIndex];
  const image = document.getElementById("lightbox-img");
  image.src = work.image;
  image.alt = work.title;
  document.getElementById("lightbox-tag").textContent = work.tag;
  document.getElementById("lightbox-caption").textContent = work.title;
  document.getElementById("lightbox-count").textContent = `${lightboxIndex + 1} / ${filteredWorks.length}`;
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  openDialog(lightbox);
}

function stepLightbox(direction) {
  lightboxIndex = (lightboxIndex + direction + filteredWorks.length) % filteredWorks.length;
  updateLightbox();
}

document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

/* Reviews */
const reviewsScroller = document.getElementById("reviews-scroller");
const reviewsPrev = document.getElementById("reviews-prev");
const reviewsNext = document.getElementById("reviews-next");

reviewsScroller.innerHTML = reviews.map((review) => `
  <article class="review-card">
    <div class="review-head"><span class="review-avatar" aria-hidden="true">${review.initials}</span><div class="review-author"><strong>${review.name}</strong><small>${review.meta}</small></div></div>
    <div class="stars" aria-label="Оценка 5 из 5">★★★★★</div>
    <p class="review-text">${review.text}</p>
    <div class="review-footer"><span class="review-tag">${review.tag}</span><a class="review-source" href="https://yandex.ru/maps/-/CXT-6IM-" target="_blank" rel="noopener noreferrer">Яндекс Карты${icon("arrow-up-right")}</a></div>
  </article>`).join("");

function updateReviewsScroll() {
  const max = Math.max(0, reviewsScroller.scrollWidth - reviewsScroller.clientWidth);
  reviewsPrev.disabled = reviewsScroller.scrollLeft < 4;
  reviewsNext.disabled = max < 4 || reviewsScroller.scrollLeft >= max - 4;
}

reviewsPrev.addEventListener("click", () => scrollGallery(reviewsScroller, -1));
reviewsNext.addEventListener("click", () => scrollGallery(reviewsScroller, 1));
reviewsScroller.addEventListener("scroll", updateReviewsScroll, { passive: true });
reviewsScroller.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  scrollGallery(reviewsScroller, event.key === "ArrowRight" ? 1 : -1);
});

/* Branches and map */
let activeBranchId = "pilyugin";
const branchList = document.getElementById("branch-list");
const branchMapImage = document.getElementById("branch-map-image");
const branchMapLink = document.getElementById("branch-map-link");

function renderBranches() {
  branchList.innerHTML = branches.map((branch) => {
    const status = getOpenStatus(branch);
    return `
      <div class="branch-item" role="listitem">
        <button class="branch-card ${branch.id === activeBranchId ? "is-active" : ""}" type="button" data-branch-id="${branch.id}" aria-pressed="${branch.id === activeBranchId}">
          <span class="branch-top"><span>${branch.area}</span><span class="branch-select-mark">${icon("check")}</span></span>
          <strong class="branch-address">${branch.address}</strong>
          <span class="branch-meta"><span>${branch.hours.replace("Ежедневно, ", "")}</span><span class="branch-status ${status.isOpen ? "" : "is-closed"}" data-branch-status="${branch.id}"><i></i>${status.short}</span></span>
        </button>
      </div>`;
  }).join("");
}

function selectBranch(id) {
  const branch = branches.find((item) => item.id === id);
  if (!branch) return;
  activeBranchId = id;
  branchList.querySelectorAll("[data-branch-id]").forEach((card) => {
    const active = card.dataset.branchId === id;
    card.classList.toggle("is-active", active);
    card.setAttribute("aria-pressed", String(active));
  });
  if (branchMapImage.dataset.branch !== id) {
    branchMapImage.src = assetUrl(`assets/images/map-${branch.id}.webp`);
    branchMapImage.alt = `Карта района: ${branch.address}`;
    branchMapImage.dataset.branch = id;
    branchMapLink.href = mapUrl(branch);
    branchMapLink.setAttribute("aria-label", `Открыть филиал по адресу ${branch.address} в Яндекс Картах`);
  }
  document.getElementById("map-status").textContent = getOpenStatus(branch).short;
  document.getElementById("map-area").textContent = branch.area;
  document.getElementById("map-address").textContent = branch.address;
  document.getElementById("map-hours").textContent = branch.hours;
  document.getElementById("map-route").href = routeUrl(branch);
}

branchList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-branch-id]");
  if (card) selectBranch(card.dataset.branchId);
});

document.getElementById("map-book").addEventListener("click", () => openBooking(null, { branchId: activeBranchId }));

function refreshOpenStatuses() {
  branches.forEach((branch) => {
    const element = document.querySelector(`[data-branch-status="${branch.id}"]`);
    if (!element) return;
    const status = getOpenStatus(branch);
    element.classList.toggle("is-closed", !status.isOpen);
    element.innerHTML = `<i></i>${status.short}`;
  });
  const active = branches.find((branch) => branch.id === activeBranchId);
  if (active) document.getElementById("map-status").textContent = getOpenStatus(active).short;
}

/* Scroll effects */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08, rootMargin: "0px 0px -30px" });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });

["services", "works", "about", "reviews", "contacts"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    siteHeader.classList.toggle("is-scrolled", y > 28);
    document.body.classList.toggle("has-scrolled", y > 110);
    if (!reduceMotion && window.innerWidth > 760 && y < window.innerHeight * 1.15) {
      document.querySelector(".hero-shell").style.setProperty("--hero-y", `${Math.min(44, y * 0.055)}px`);
    }
    scrollTicking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("pointermove", (event) => {
    const card = event.target.closest?.(".spotlight");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, { passive: true });
}

window.addEventListener("resize", () => {
  updateWorksScroll();
  updateReviewsScroll();
  if (window.innerWidth > 1020) closeMobileMenu();
}, { passive: true });

/* Initial render */
renderServices();
renderWorks();
renderBranches();
selectBranch(activeBranchId);
updateReviewsScroll();
onScroll();
setInterval(refreshOpenStatuses, 60000);
document.getElementById("footer-year").textContent = String(Math.max(2026, new Date().getFullYear()));
