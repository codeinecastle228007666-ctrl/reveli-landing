# Reveli — лендинг

Статическая страница для `t.me/Reveli_bot`: что делает приложение, возможности, цены и FAQ.
Без сборки и зависимостей — только `index.html`, `styles.css`, `main.js` и ассеты.

## Локальный просмотр

Откройте `index.html` в браузере или:

```bash
npx serve landing
```

## Деплой на Render

1. Запушьте папку `landing/` в репозиторий.
2. Render → **New** → **Static Site**, репозиторий и ветка `main` (или та, куда закоммитили лендинг).
3. **Build Command** оставьте пустым, **Publish Directory** — путь до папки: `landing` (если репозиторий — вся папка `Reveli`, то `landing`; если репозиторий — `skin_ritual`, папку нужно перенести/сделать отдельным репозиторием).
4. Deploy. Для деплоя из корня папки `landing/` есть готовый `render.yaml`: Render → **New** → **Blueprint** → выбрать этот `render.yaml`.

## SEO после деплоя

Замените `https://reveli-landing.onrender.com` на фактический домен (или свой) в:

- `index.html` — `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `@id`/`url`;
- `sitemap.xml` — `<loc>`;
- `robots.txt` — `Sitemap:`.

Затем в Render → Settings → **Custom Domain** (если есть домен) и добавьте сайт в
[Google Search Console](https://search.google.com/search-console) + [Яндекс Вебмастер](https://webmaster.yandex.ru),
отправьте `sitemap.xml`.

Что уже сделано на странице: `title` и `description`, Open Graph/Twitter-карточка (`og-image.png`),
канонический URL, `robots.txt`, `sitemap.xml`, микроразметка `SoftwareApplication` и `FAQPage`,
семантические заголовки, `lang="ru"`, alt/aria у иконок и доступная навигация с клавиатуры.

## Обновлять контент

- Цены и формулировки — держать синхронными с `skin_ritual/src/lib/pricing.ts` и README приложения.
- Палитра, радиусы и гирлянда — токены в `styles.css`, они 1:1 с `skin_ritual/src/app/globals.css`.
