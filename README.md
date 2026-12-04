# Reveli — лендинг

Статическая страница для `t.me/Reveli_bot`: что делает приложение, возможности, цены и FAQ.
Без сборки и зависимостей — `index.html`, `styles.css`, `fonts.css`, `main.js`, шрифты и ассеты.

## Репозиторий

Отдельный от приложения репозиторий:
**https://github.com/codeinecastle228007666-ctrl/reveli-landing** (private, ветка `main`).
Remote `origin` уже настроен, деплой идёт из корня этого репозитория.

```bash
git push origin main
```

## Локальный просмотр

Откройте `index.html` в браузере или поднимите статический сервер:

```bash
python -m http.server 8791 --bind 127.0.0.1
# http://127.0.0.1:8791/
```

## Деплой на Render

0. Render должен быть подключён к тому же GitHub-аккаунту, что владеет репозиторием —
   **`codeinecastle228007666-ctrl` (lain)** (`codeinecastle228007666@gmail.com`).
   Если подключён другой аккаунт, Render не увидит приватный репозиторий и покажет
   «чужой» список. В Render: **Account Settings → GitHub → Disconnect / Connect**.
1. Запушьте папку `landing/` в отдельный репозиторий.
2. Render → **New** → **Blueprint** → выбрать `render.yaml` из репозитория
   (там уже `runtime: static`, `staticPublishPath: ./` и заголовки кэша).
   Либо вручную: **Static Site**, Build Command пустой, Publish Directory `./`.
3. **Перед деплоем:** замените `https://reveli-landing.onrender.com` на фактический
   адрес в `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD),
   `sitemap.xml` и `robots.txt`.

## Git-идентичность

Локальные креды и коммиты приведены к одному аккаунту:

```bash
git config --global user.name "Reveli Dev"
git config --global user.email "codeinecastle228007666@gmail.com"
gh auth status   # codeinecastle228007666-ctrl
```

## Кэш статики

`render.yaml` задаёт заголовки: HTML — `must-revalidate`, шрифты — год, картинки — сутки.
CSS и JS отдаются как HTML-путь, поэтому браузер перепроверяет их на каждом заходе. Если
правите `styles.css`/`main.js` и хотите гарантированно свежий файл у всех, поднимите
`?v=N` в `index.html` — сейчас там `?v=6`.

## Дизайн

- Палитра и зимнее настроение — из приложения (`skin_ritual/src/app/globals.css`):
  небо `#e3f0fb → #eef6fd`, синий `#5f9fd8`, глубина `#34709f`, золото для акцентов,
  ночная полоса `#17324a`.
- Шрифты: **Literata** в заголовках и ценах, **Golos Text** в тексте. Обе поддерживают
  кириллицу, лежат локально в `fonts/` (SIL Open Font License), внешних запросов нет.
- Приёмы: вертикальная рельса с номером секции на десктопе, индексированный список
  возможностей, бегущая строка под первым экраном, таблица цен вместо карточек,
  макет экрана приложения с нижней навигацией, гирлянда и снег.
- Анимации: гирлянда, бегущая строка, появление первого экрана, кнопка внизу на
  телефоне. Всё отключается при `prefers-reduced-motion: reduce`.

## SEO после деплоя

- Замените домен в `index.html`, `sitemap.xml` и `robots.txt` (см. выше).
- Добавьте сайт в [Google Search Console](https://search.google.com/search-console) и
  [Яндекс Вебмастер](https://webmaster.yandex.ru), отправьте `sitemap.xml`.
- На странице уже есть `title`, `description`, Open Graph/Twitter с `og-image.png`,
  `canonical`, микроразметка `SoftwareApplication` + `FAQPage`, `lang="ru"`,
  семантические заголовки и доступная навигация.

## Обновлять контент

Цены и формулировки держать синхронными с `skin_ritual/src/lib/pricing.ts` и README приложения.
