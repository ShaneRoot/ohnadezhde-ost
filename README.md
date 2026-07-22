# О надежде молчи до конца — Original Soundtrack

Атмосферный одностраничный сайт-плейлист, созданный как промо-страница саундтрека к фанфику «О надежде молчи до конца».

## Быстрый старт

1. Скачайте или клонируйте папку `playlist-site`.
2. Откройте файл `index.html` в браузере — двойным щелчком или через локальный сервер.
3. Сайт работает без сборки, npm и интернета (кроме Google Fonts, которые имеют системный fallback).

### Локальный сервер (рекомендуется)

```bash
cd playlist-site
python3 -m http.server 8080
```

Откройте `http://localhost:8080` в браузере.

---

## Структура проекта

```
playlist-site/
├── index.html          — разметка страницы
├── css/
│   └── style.css       — все стили
├── js/
│   └── script.js       — данные треков и логика
├── assets/
│   ├── images/
│   │   ├── hero-cover.jpg    — фон первого экрана
│   │   ├── album-cover.jpg   — обложка альбома
│   │   └── noise.png         — текстура шума (опционально)
│   └── icons/
└── README.md
```

---

## Как добавить музыку для воспроизведения на сайте

Сайт воспроизводит треки **локально** — без Spotify и YouTube. Вам нужно положить MP3-файлы в папку:

```
assets/audio/
```

### Именование файлов

По умолчанию файлы называются по номеру трека:

| Файл | Трек |
|---|---|
| `01.mp3` | Possibility — Lykke Li |
| `02.mp3` | Ветер меняет направление |
| `03.mp3` | Take Me to the River — Kaleida |
| … | … |
| `32.mp3` | Sleep — Poets of the Fall |

### Альтернативное имя

Можно указать свой путь в `js/script.js` для конкретного трека:

```js
{ number: 1, title: "Possibility", artist: "Lykke Li", audio: "assets/audio/possibility.mp3", ... }
```

Если файл не найден, при нажатии на трек появится подсказка.

### Откуда взять MP3

- Купить треки в iTunes, Amazon Music, Bandcamp и т.д.
- Экспортировать из легально купленной музыки
- Использовать треки, на которые у вас есть права

**Не скачивайте музыку с пиратских сайтов** — это нарушение авторских прав.

---

## Где менять название и тексты

| Что изменить | Где |
|---|---|
| Заголовок, цитаты, подписи | `index.html` — секции `hero`, `album`, `footer` |
| Мета-теги (title, description, OG) | `<head>` в `index.html` |
| Названия актов, треков и цитаты | `js/script.js` — массивы `soundtrackActs` и `storyQuotes` |

---

## Где менять обложки

Поместите изображения в `assets/images/`:

| Файл | Назначение | Рекомендуемый размер |
|---|---|---|
| `hero-cover.jpg` | Фон первого экрана | минимум 1920×1080 |
| `album-cover.jpg` | Обложка альбома и мини-плеер | 1200×1200 (квадрат) |
| `noise.png` | Текстура плёночного шума | 256×256, повторяемая |

Если изображения отсутствуют, сайт автоматически покажет градиентный фон — дизайн останется аккуратным.

---

## Данные всех треков

Все 32 трека и 8 актов находятся в **`js/script.js`** в массиве `soundtrackActs`:

```js
const soundtrackActs = [
  {
    number: "I",
    title: "Until We Meet Again",
    description: "Когда всё ещё кажется возможным.",
    tracks: [
      {
        number: 1,
        title: "Possibility",
        artist: "Lykke Li",
        links: {
          spotify: "",
          youtube: "",
          yandex: ""
        }
      }
      // ...
    ]
  }
];
```

Список треков на странице генерируется автоматически из этого массива.

---

## Как добавить ссылку на плейлист (Spotify, YouTube и др.)

В начале `js/script.js` найдите объект `playlistLinks`:

```js
const playlistLinks = {
  spotify: "",        // вставьте ссылку на плейлист Spotify
  youtubeMusic: "",   // ссылка на плейлист YouTube Music
  yandexMusic: "",    // ссылка на плейлист Яндекс Музыки
  youtube: ""         // ссылка на плейлист YouTube
};
```

Пример:

```js
const playlistLinks = {
  spotify: "https://open.spotify.com/playlist/XXXXXXXX",
  youtubeMusic: "https://music.youtube.com/playlist?list=XXXXXXXX",
  yandexMusic: "https://music.yandex.ru/users/USER/playlists/XXXXXXXX",
  youtube: "https://www.youtube.com/playlist?list=XXXXXXXX"
};
```

Пока ссылка пустая, при нажатии на кнопку сервиса появится уведомление: «Ссылка на этот сервис будет добавлена позже.»

---

## Как добавить ссылку на отдельную песню

В объекте нужного трека в `soundtrackActs` заполните поле `links`:

```js
{
  number: 1,
  title: "Possibility",
  artist: "Lykke Li",
  links: {
    spotify: "https://open.spotify.com/track/XXXXXXXX",
    youtube: "https://www.youtube.com/watch?v=XXXXXXXX",
    yandex: "https://music.yandex.ru/album/XXX/track/XXX"
  }
}
```

Приоритет открытия: Spotify → YouTube → Яндекс Музыка.

Если все ссылки пустые, при нажатии на трек появится мини-плеер с уведомлением о том, что ссылка ещё не добавлена.

---

## Как заменить или удалить трек

**Заменить:** измените поля `title` и `artist` в нужном объекте трека.

**Удалить:** удалите объект трека из массива `tracks` соответствующего акта. Не забудьте обновить порядковые номера (`number`) оставшихся треков, если хотите сохранить последовательность 01–32.

**Добавить:** вставьте новый объект в массив `tracks` нужного акта:

```js
{
  number: 33,
  title: "Название песни",
  artist: "Исполнитель",
  links: { spotify: "", youtube: "", yandex: "" }
}
```

---

## Как добавить новый акт

Добавьте новый объект в конец массива `soundtrackActs`:

```js
{
  number: "IX",
  title: "Название акта",
  description: "Эмоциональная подпись акта.",
  tracks: [
    { number: 33, title: "...", artist: "...", links: { spotify: "", youtube: "", yandex: "" } }
  ]
}
```

Также добавьте кнопку фильтра в `index.html` в блоке `.filter-nav`:

```html
<button class="filter-btn" data-filter="IX" type="button" aria-pressed="false">ACT IX</button>
```

---

## Публикация на GitHub Pages

1. Создайте репозиторий на GitHub.
2. Загрузите содержимое папки `playlist-site` в репозиторий.
3. Перейдите в **Settings → Pages**.
4. В разделе **Source** выберите ветку `main` и папку `/ (root)`.
5. Сохраните. Сайт будет доступен по адресу `https://username.github.io/repository-name/`.

---

## Публикация на Netlify

1. Зарегистрируйтесь на [netlify.com](https://www.netlify.com).
2. Перетащите папку `playlist-site` в область **Deploy manually** на главной странице Netlify.
3. Или подключите GitHub-репозиторий через **Add new site → Import an existing project**.
4. Build command оставьте пустым, Publish directory — корень проекта.

---

## Open Graph изображение

После публикации сайта:

1. Создайте изображение размером **1200×630 px** (можно на основе `hero-cover.jpg` или `album-cover.jpg`).
2. Загрузите его в `assets/images/` (например, `og-image.jpg`).
3. В `index.html` обновите мета-теги:

```html
<meta property="og:image" content="https://yourdomain.com/assets/images/og-image.jpg">
<meta name="twitter:image" content="https://yourdomain.com/assets/images/og-image.jpg">
```

Замените `yourdomain.com` на ваш реальный домен.

---

## Рекомендуемые размеры изображений

| Изображение | Размер | Формат |
|---|---|---|
| Hero cover | 1920×1080 и выше | JPG или WebP |
| Album cover | 1200×1200 | JPG или WebP |
| Open Graph | 1200×630 | JPG или PNG |
| Noise texture | 256×256 | PNG (повторяемая) |

Для лучшей производительности используйте WebP с JPG-fallback или сжатый JPG (качество 80–85%).

---

## Технические заметки

- Сайт не воспроизводит музыку напрямую — только открывает внешние ссылки.
- Все внешние ссылки открываются в новой вкладке (`target="_blank" rel="noopener noreferrer"`).
- Поддерживается `prefers-reduced-motion` для пользователей с отключёнными анимациями.
- Toast-уведомления доступны для скринридеров через `aria-live="polite"`.

---

Made as a personal soundtrack · © 2026
