# Bose landing

Лендінг за макетом Figma «BOSE New Version» (сторінка «v2 Bose»), варіант 3.
Фінальний проєкт, лабораторна 10. Без JavaScript.

**Демо:** https://lesenkodasa33-gif.github.io/landing-bose/
**Репозиторій:** https://github.com/lesenkodasa33-gif/landing-bose

## Стек

Vite, Vituum, Pug, SCSS, PostCSS, sharp, Prettier, Stylelint, husky, lint-staged, GitHub Actions (GitHub Pages).

## Методологія: BEM + CSS `@layer`

Назви класів за BEM (`блок__елемент--модифікатор`). Стилі розкладені по каскадних шарах у порядку:

```scss
@layer reset, base, layout, components, utilities;
```

| Шар          | Що в ньому                                            |
| ------------ | ----------------------------------------------------- |
| `reset`      | скидання браузерних стилів                            |
| `base`       | стилі `html`/`body`, типографіка, змінні `:root`      |
| `layout`     | CSS Grid (`.grid`, режим налагодження `.grid--debug`) |
| `components` | BEM-блоки сторінки                                    |
| `utilities`  | допоміжні класи (`visually-hidden`)                   |

Пізніший шар завжди перемагає ранній незалежно від специфічності, тому каскад передбачуваний і не потрібні `!important` та довгі селектори.

## Без JavaScript

- **Меню** відкривається і закривається через `:target` (`#menu`, `#close`).
- **Форма** це звичайний HTML + CSS (`action`, `method`, нативна валідація).
- **Номер телефону в шапці** з'являється через `:hover` / `:focus-visible`.
- **Навігація** якорі (`#recommended`, `#categories`, `#how-to-buy`, `#contacts`) і `scroll-behavior: smooth`.

## Брейкпоінти і сітка

Mobile-first, медіазапити `min-width` через міксин `mq`:

| Назва | Ширина | Колонок |
| ----- | ------ | ------- |
| base  | 320    | 2       |
| md    | 744    | 6       |
| lg    | 1260   | 12      |

Сітка реалізована на CSS Grid (`layout/_grid.scss`). Режим налагодження вмикається класом `grid--debug`.

## Картинки

Скрипт `scripts/images.js` (sharp) з оригіналів у `src/assets` генерує AVIF, WebP і JPG у двох розмірах. Вони підключаються через міксин `+picture` з `srcset`/`sizes`. Для hero і банера використано `object-fit: cover` та `object-position` (art direction). Картинка hero має fetchpriority="high", решта картинок loading="lazy".

## Декомпозиція на BEM-блоки

| Блок            | Призначення              | Елементи                                                                                        |
| --------------- | ------------------------ | ----------------------------------------------------------------------------------------------- |
| `header`        | шапка поверх hero        | `inner`, `logo`, `actions`, `phone`, `phone-number`, `burger`, `icon`                           |
| `menu`          | повноекранне меню        | `inner`, `content`, `top`, `logo`, `close`, `list`, `item`, `link`, `contacts`, `phone`, `call` |
| `hero`          | головний екран           | `picture`, `image`, `content`, `wave`, `title`                                                  |
| `section-title` | заголовок секції         |                                                                                                 |
| `recommended`   | список товарів           | `inner`, `title`, `list`, `item`                                                                |
| `product-card`  | картка товару            | `image`, `name`, `category`, `price`                                                            |
| `browse`        | галерея категорій        | `inner`, `title`, `more`                                                                        |
| `category`      | категорія в галереї      | `title`, `images`, `item--wide`, `item--narrow`, `picture`, `image`                             |
| `benefits`      | Why buy direct from Bose | `inner`, `title`, `list`, `item`, `text`                                                        |
| `contact`       | форма і контакти         | `inner`, `title`, `form`, `field`, `label`, `input`, `button`, `info`, `item`, `link`, `text`   |
| `banner`        | банер внизу              | `picture`, `image`                                                                              |
| `button`        | кнопка                   |                                                                                                 |
| `icon`, `logo`  | іконки та логотип        |                                                                                                 |

## Структура проєкту

```text
landing-bose/
├── .github/workflows/
├── docs/                   # скриншоти для README (320, 744, 1260)
├── scripts/
│   └── images.js
├── src/
│   ├── assets/
│   │   ├── icons/          # (phone, burger, close, sound-wave)
│   │   ├── logo.png
│   │   └── *.jpg
│   ├── components/
│   │   ├── header.pug
│   │   ├── menu.pug
│   │   └── sections/       # hero, recommended, browse, benefits, contact, banner
│   ├── data/               # дані: nav, products, categories, benefits, contacts
│   ├── includes/           # fonts.pug, meta.pug (шматки <head>)
│   ├── layouts/
│   │   └── main.pug
│   ├── mixins/             # btn, picture, icon, logo, field, product-card
│   ├── pages/
│   │   └── index.pug       # складання сторінки з секцій
│   └── styles/
│       ├── abstracts/      # змінні, breakpoints, функції, міксини, типографіка
│       ├── reset/
│       ├── base/
│       ├── layout/
│       ├── components/
│       ├── utilities/
│       ├── _layers.scss
│       └── main.scss
├── vite.config.js
└── package.json
```

## Скриншоти (піксель-перфект)

| 320                                                           | 744                                                           | 1260                                                            |
| ------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------- |
| ![320](docs/lesenkodasa33-gif.github.io_landing-bose_320.png) | ![744](docs/lesenkodasa33-gif.github.io_landing-bose_744.png) | ![1260](docs/lesenkodasa33-gif.github.io_landing-bose_1260.png) |

## Якість

- W3C Validator: помилок немає (`dist/index.html`).
- PageSpeed Insights:

|         | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------- | ------------- | -------------- | --- |
| Mobile  | 96          | 96            | 100            | 100 |
| Desktop | 100         | 96            | 100            | 100 |

## Скрипти

```bash
npm install
npm run images
npm run dev
npm run build
npm run preview
npm run lint
npm run format
```

## Деплой

GitHub Actions збирає проєкт і публікує `dist/` на GitHub Pages
(Settings → Pages → Source: GitHub Actions). `base` у `vite.config.js` дорівнює `/landing-bose/`.
