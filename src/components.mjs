export const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const currency = new Intl.NumberFormat('ru-RU');
const price = amount => currency.format(amount) + ' ₽';
const photoUrl = id => '/assets/depo/studio-' + String(id).padStart(2, '0') + '.webp';
const classes = ['Компакт', 'Кроссовер', 'Крупный'];
const packageSlugs = ['deteyling-moyka', 'polirovka-keramika', 'keramika-novoe-avto', 'keramika-avto-s-probegom', 'polirovka-i-zaschita-far'];
const filmSlugs = ['zaschitnaya-okleyka-mini', 'zaschitnaya-okleyka-plus', 'zaschitnaya-okleyka-pro'];
const extraSlugs = ['polirovka-i-zaschita-far', 'okleyka-tsvetnoy-plenkoy', 'effekt-panoramnoy-kryshi', 'udalenie-vmyatin', 'antihrom'];
const careSlugs = ['deteyling-moyka', 'udalenie-vmyatin', 'antihrom'];

const homeFaq = [
  ['Сколько времени занимает детейлинг?', 'Срок зависит от перечня работ, класса и состояния автомобиля. Его уточнят при записи.'],
  ['Где находится студия?', 'Санкт-Петербург, Боровая улица, 55, корпус 2. В разделе контактов есть ссылка на маршрут.'],
  ['Что даёт керамическое покрытие?', 'Помогает сохранить блеск и облегчить регулярный уход. Вариант подбирают с учётом состояния лака.'],
  ['Нужна ли полировка перед керамикой?', 'Это зависит от состояния кузова. При заметных дефектах сначала стоит обсудить восстановительную полировку.'],
  ['Можно оценить стоимость по фото?', 'Да, пришлите фото кузова, марку и модель. Точную стоимость подтвердят после оценки.'],
  ['Как записаться?', 'Напишите в Telegram или WhatsApp либо позвоните по номеру +7 (995) 599-37-63.']
];
const ratesFaq = [
  ['Почему цена зависит от класса авто?', 'Более крупный кузов требует больше времени, плёнки или материала. Для кроссоверов и крупных авто расчёты на сайте предварительные.'],
  ['От чего ещё зависит сумма?', 'От состояния автомобиля, выбранной услуги и согласованного объёма работ.'],
  ['Когда я узнаю итоговую цену?', 'Пришлите фотографии для предварительной оценки. Окончательную стоимость согласуйте со студией после осмотра.'],
  ['Как выбрать класс автомобиля?', 'Седан, купе и хэтчбек относятся к компактному классу. Для крупных внедорожников, минивэнов и пикапов выберите крупный класс.'],
  ['Можно совместить несколько услуг?', 'Да, укажите, какие работы хотите сделать за один визит. Студия уточнит состав, срок и общую стоимость.']
];
const process = [
  ['Свяжитесь со студией', 'Напишите в Telegram или WhatsApp, приложите фотографии и укажите модель авто.'],
  ['Уточним стоимость', 'По фотографиям обсудим варианты. Точный объём работ зависит от состояния авто.'],
  ['Выполним работы', 'Сделаем согласованные работы в студии на Боровой улице.'],
  ['Заберите автомобиль', 'При выдаче уточните рекомендации по уходу за покрытием.']
];
const bookSteps = [
  ['Выберите услугу', 'Если сомневаетесь, напишите, какой результат хотите получить.'],
  ['Укажите модель авто', 'Приложите фотографии и расскажите, в каком состоянии кузов.'],
  ['Согласуйте визит', 'Уточните стоимость, доступное время и срок выполнения.']
];
const visitSteps = [
  ['Подготовьте автомобиль', 'Если понадобится доступ в салон или багажник, заранее заберите ценные вещи.'],
  ['Уточните срок', 'Время зависит от услуги, состояния и класса автомобиля.'],
  ['Перенос записи', 'Если планы изменились, свяжитесь со студией по телефону или в мессенджере.']
];
const reviews = [
  ['Михаил','Сняли защитную плёнку с зон риска, работу сделали быстро.'],
  ['Валерия','Быстро договорились об обработке стёкол антидождём. Понравилась работа команды.'],
  ['Анастасия','После чистки салон выглядел свежим, на стёклах не осталось разводов.'],
  ['Владислав','Мастер внимательно осмотрел машину и помог поправить зазор капота.']
];
const slide = [
  [1, 22, 'Синий внедорожник', 'Кузов и рабочая зона'],
  [30, 29, 'Белый Mercedes-Benz', 'Общий вид и передняя оптика'],
  [5, 3, 'В студии Detailing Depo', 'Автомобиль и средства ухода']
];

const eventArrow = '<span class="arrow" aria-hidden="true">↗</span>';
const textLink = (href, text) => `<a class="text-link" href="${escape(href)}"><span>${escape(text)}</span>${eventArrow}</a>`;
const button = (href, text, kind = 'primary', cursor = '') => `<a class="button button--${kind}" href="${escape(href)}"${cursor ? ` data-cursor="${cursor}"` : ''}><span>${escape(text)}</span>${eventArrow}</a>`;
const image = (photo, alt, classes = '', lazy = true, zoom = false) => `<img class="${classes}" src="${photoUrl(photo)}" alt="${escape(alt)}" ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}${zoom ? ' data-photo-zoom' : ''}>`;
const sectionTag = (index, label) => `<p class="section-tag" data-reveal><b>.${index}</b> ${escape(label)}</p>`;
const title = (level, string, className = '') => `<h${level} class="${className}" data-letters${level === 2 ? ' data-repeat' : ''}>${escape(string)}</h${level}>`;
const header = (index, label, name, extra = '') => `<div class="section-heading">${sectionTag(index, label)}<div class="heading-row">${title(2, name)}${extra}</div></div>`;
const intro = (label, name, extra = '') => `<section class="page-intro grid-lines"><div class="container">${sectionTag('01', label)}<div class="intro-row">${title(1, name)}${extra}</div></div></section>`;
const description = text => `<p data-reveal>${escape(text)}</p>`;
const list = (items, className) => `<ul class="${className}">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;

function steps(items) {
  return `<ol class="step-grid">${items.map(([name, text], index) => `<li data-reveal style="--delay:${index * 65}ms">
    <small>.0${index + 1}</small><h3>${escape(name)}</h3><p>${escape(text)}</p></li>`).join('')}</ol>`;
}

function faq(items) {
  return `<div class="faq-list">${items.map(([question, answer]) => `<details name="faq" data-reveal><summary>${escape(question)}<span aria-hidden="true"></span></summary>
    <div class="faq-answer"><p>${escape(answer)}</p></div></details>`).join('')}</div>`;
}

export function createViews(business, catalog, works) {
  const services = Object.entries(catalog).map(([slug, item]) => ({ slug, ...item }));
  const photos = Object.entries(works).map(([slug, item]) => ({ slug, ...item }));
  const getServices = slugs => slugs.map(slug => ({ slug, ...catalog[slug] }));
  const base = {
    rateBadge: `<a class="badge review-badge" href="${escape(business.reviews)}"><span class="star" aria-hidden="true">☆</span> ${escape(business.rating)} · ${escape(business.reviewCount)} отзывов на Яндекс Картах</a>`,
    estimate: button(business.telegram, 'Рассчитать стоимость', 'primary', 'book'),
    seePrices: button('/#pricing', 'Смотреть цены', 'outline'),
    bookButton: button('/book', 'Записаться', 'primary', 'book'),
    contactLinks: [
      button(business.telegram, 'Написать в Telegram'),
      button(business.whatsapp, 'Написать в WhatsApp', 'outline'),
      button(business.tel, 'Позвонить', 'ghost')
    ].join(''),
    homeFaq: faq(homeFaq)
  };
  function catalogCards(items) {
    return `<div class="card-grid">${items.map((item, index) => `<a class="service-card" href="/services/${item.slug}" data-cursor="view" data-reveal data-repeat style="--delay:${(index % 3) * 55}ms">
      <div class="card-photo">${image(item.photo, item.name)}<span class="card-arrow" aria-hidden="true">↗</span></div>
      <div class="service-line"><h3>${escape(item.name)}</h3><strong>от ${price(item.price)}</strong></div>
      ${description(item.description)}
    </a>`).join('')}</div>`;
  }
  function galleryCards(items) {
    return `<div class="card-grid gallery-grid" data-gallery-items>${items.map((item, index) =>
      `<a class="gallery-card" href="/gallery/${item.slug}" data-category="${item.service ?? ''}" data-cursor="view" data-reveal data-repeat style="--delay:${(index % 3) * 55}ms">
        <div class="card-photo">${image(item.photos[0], item.name)}<span class="card-arrow" aria-hidden="true">↗</span></div>
        <div class="gallery-caption"><span>${escape(item.vehicle)}</span><span>${escape(catalog[item.service]?.name ?? '')}</span></div>
        <span class="sr-only">${escape(item.name)}</span>
      </a>`).join('')}</div>`;
  }
  function priceCards(items) {
    return `<div class="price-grid">${items.map((item, index) => {
      const popular = item.slug === 'polirovka-keramika';
      const numbers = item.prices?.join(',');
      return `<article class="price-card ${popular ? 'price-card--featured' : ''}" data-reveal style="--delay:${(index % 3) * 55}ms">
        ${popular ? '<span class="price-hit">Хит</span>' : ''}
        <h3>${escape(item.name)}</h3>
        <p class="price-value" ${numbers ? `data-prices="${numbers}"` : ''}>от ${price(item.price)}</p>
        <p class="price-note">${numbers ? 'За автомобиль' : 'Базовая стоимость'}</p>
        ${list(item.included, 'check-list')}
        ${button('/services/' + item.slug, 'Подробнее', popular ? 'primary' : 'outline')}
      </article>`;
    }).join('')}</div>`;
  }
  function packages(index, label, name) {
    return `${header(index, label, name, description('Выберите класс автомобиля. Цены для кроссоверов и крупных авто рассчитаны предварительно. Точную смету уточним после оценки.'))}
    <div data-price-switch>
      <div class="switch" role="group" aria-label="Класс автомобиля" data-reveal>
        ${classes.map((label, index) => `<button type="button" aria-pressed="${index === 0}" data-vehicle="${index}">${escape(label)}</button>`).join('')}
      </div>
      <p class="sr-only" aria-live="polite" data-price-status></p>
      ${priceCards(getServices(packageSlugs))}
    </div>`;
  }
  function priceSection(index, label, name, copy, slugs) {
    return `<section class="section grid-lines"><div class="container">${header(index, label, name, description(copy))}
      ${priceCards(getServices(slugs))}</div></section>`;
  }
  function expandReviews() {
    const card = ([name, text]) => `<article data-reveal><span class="stars" aria-label="5 звёзд">★★★★★</span>
      <p>${escape(text)}</p><small>${escape(name)} · По отзыву на Яндекс Картах</small></article>`;
    return `<div class="reviews-layout">
      <div class="review-feature">
        ${header('06', 'Отзывы', 'Что говорят клиенты')}
        ${card(reviews[0])}${base.rateBadge}
      </div>
      <div class="review-grid">${reviews.slice(1).map(card).join('')}</div>
    </div>`;
  }
  function gift(onHome = false) {
    return `<section class="section gift grid-lines ${onHome ? 'hero-photo gift--photo' : 'panel-area'}">
      ${onHome ? image(7, '', 'photo-background', true, true) : ''}
      <div class="container gift-grid"><div>${sectionTag('11', 'Сертификаты')}${title(2, 'Подарите уход за автомобилем')}
      ${description('Уточните номинал и условия подарочного сертификата у студии.')}${button(business.telegram, 'Узнать о сертификате')}</div>
      <div class="gift-stage" data-reveal data-repeat aria-hidden="true">${['Детейлинг', 'Полировка', 'Защита'].map((label, index) =>
        `<div class="gift-card" style="--gift-index:${index}"><span>Detailing Depo</span><strong>${label}</strong><small>Подарочный сертификат</small></div>`).join('')}</div>
      </div></section>`;
  }
  const views = {
    home: () => ({
      servicesSection: header('01', 'Услуги', 'Всё для ухода за автомобилем', button('/services', 'Все услуги', 'outline')),
      homeServices: catalogCards(services.slice(0, 6)),
      compareHeader: header('02', 'Галерея', 'Рассмотрите автомобиль с двух ракурсов', base.bookButton),
      compareSlides: slide.map(([left, right, name, caption], index) =>
        `<div class="compare-slide${index ? '' : ' is-current'}" data-slide aria-hidden="${Boolean(index)}">
          ${image(right, name + ' — деталь', 'compare-back')}
          <div class="compare-front">${image(left, name + ' — общий ракурс')}</div>
          <div class="compare-caption"><strong>${escape(name)}</strong><small>${escape(caption)}</small></div>
        </div>`).join(''),
      compareDots: slide.map(([, , name], index) =>
        `<button type="button" class="compare-dot" data-slide-index="${index}" aria-current="${index === 0}" aria-label="Кадр ${index + 1} — ${escape(name)}"></button>`
      ).join(''),
      homePackages: packages('03', 'Прайс', 'Цены по классу автомобиля'),
      process: steps(process),
      reviews: expandReviews(),
      care: priceCards(getServices(careSlugs)),
      homeGallery: galleryCards(photos),
      gifts: gift(true)
    }),
    services: () => ({
      intro: intro('Услуги', 'Услуги детейлинга в Петербурге',
        `<div>${description('Полировка, керамическая защита, уход и оклейка. В каждой карточке указана стартовая цена.')}${base.rateBadge}</div>`),
      cards: catalogCards(services)
    }),
    pricing: () => ({
      intro: intro('Прайс', 'Цены на детейлинг в Петербурге',
        `<div>${description('Стартовые цены в рублях. Расчёты для кроссоверов и крупных авто предварительные. Итог зависит от класса, состояния и объёма работ.')}${base.rateBadge}</div>`),
      packages: packages('02', 'Пакеты', 'Выберите класс автомобиля'),
      priceGroups: [
        priceSection('03', 'Керамика', 'Керамическая защита кузова', 'Базовые цены для легковых авто. Подготовку поверхности и стоимость для вашей машины уточним после оценки.', packageSlugs.slice(1, 4)),
        priceSection('04', 'Защитная плёнка', 'Пакеты оклейки', 'Выберите уровень защиты. Конкретные зоны оклейки согласуем по модели машины и вашим задачам.', filmSlugs),
        `<section class="section grid-lines"><div class="container">${header('05','Дополнительно','Дополнительные работы',description('Дополнительные работы можно заказать отдельно. Суммы указаны за базовый объём.'))}
          <div class="price-table">${getServices(extraSlugs).map(item =>
            `<a href="/services/${item.slug}" data-reveal><strong>${escape(item.name)}</strong><span>от ${price(item.price)}</span>${eventArrow}</a>`).join('')}</div></div></section>`,
        priceSection('06', 'Уход', 'Разовые работы по уходу', 'Стоимость зависит от объёма и состояния машины.', careSlugs)
      ].join(''),
      ratesFaq: faq(ratesFaq)
    }),
    gallery: () => ({
      intro: intro('Галерея', 'Автомобили в нашей студии', description('Фотографии из галереи Детейлинг Депо. Фильтр помогает найти кадры по теме.')),
      galleryOptions: services.map(service => `<option value="${service.slug}">${escape(service.name)}</option>`).join(''),
      cards: galleryCards(photos)
    }),
    book: () => ({
      intro: intro('Запись', 'Запись на детейлинг',
        `<div>${description('Напишите нам или позвоните. Подберём услугу, уточним стоимость и согласуем удобное время.')}${base.rateBadge}</div>`),
      bookSteps: steps(bookSteps),
      visitSteps: steps(visitSteps),
      gifts: gift()
    }),
    service: item => ({
      serviceImage: image(item.photo, item.name, 'photo-background', false),
      servicePrice: 'от ' + price(item.price),
      included: list(item.included, 'check-list'),
      detailPrice: item.tier === 'packages'
        ? `<section class="section grid-lines"><div class="container">${packages('03','Прайс','Стоимость услуги')}</div></section>`
        : item.tier
          ? priceSection('03', 'Прайс', 'Стоимость услуги', 'Стоимость зависит от состояния и класса автомобиля. Пришлите фотографии, чтобы уточнить смету.',
            item.tier === 'film' ? filmSlugs : packageSlugs.slice(1, 4))
          : '',
      serviceFaq: faq([['От чего зависит стоимость?', 'От класса, состояния автомобиля и объёма работ. Присылайте модель и фото в Telegram, чтобы уточнить смету.']])
    }),
    photo: item => ({
      cover: image(item.photos[0], item.name, 'work-cover', false),
      details: item.photos.length > 1 ? `<div class="work-details">${item.photos.slice(1).map(id => image(id, item.name + ' — деталь')).join('')}</div>` : '',
      photoBadges: `<div class="badges">${item.service ? `<a class="badge" href="/services/${item.service}">${escape(catalog[item.service].name)}</a>` : ''}<span class="badge">${escape(business.city)}</span></div>`,
      photoFacts: `<dl class="facts"><div><dt>Автомобиль</dt><dd>${escape(item.vehicle)}</dd></div>${item.service ? `<div><dt>Услуга</dt><dd>${textLink('/services/' + item.service, catalog[item.service].name)}</dd></div>
        <div><dt>Цена от</dt><dd>${price(catalog[item.service].price)}</dd></div>` : ''}<div><dt>Город</dt><dd>${escape(business.city)}</dd></div></dl>`,
      related: galleryCards(photos.filter(work => work.slug !== item.slug).slice(0, 3))
    }),
    '404': () => ({}),
    'design-system': () => ({ examples: priceCards(getServices(packageSlugs.slice(0, 2))) })
  };
  return { base, views, services, photos };
}
