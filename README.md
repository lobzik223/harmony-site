# Harmony — сайт подписки

Лендинг в стиле приложения Harmony: две подписки (Месяц / Год), форма покупки, раздел «Покупка подписки» и кнопки «Скачать» (Android / Apple).

## Сборка для VPS

Сайт собирается статикой — на сервере не нужен Node.js.

```bash
npm install
npm run build
```

В папке `dist/` появятся `index.html` и `assets/`. Раздавайте содержимое `dist/` через веб-сервер.

### Nginx (VPS)

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/harmony-site/dist;
    index index.html;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

После загрузки файлов из `dist/` на сервер перезапустите nginx.

### Локальный просмотр сборки

```bash
npm run preview
```

## Разработка

```bash
npm run dev
```

Откроется http://localhost:3000

## Логотип

Положите файл **harmonyicon.png** в папку `public/`. Тогда в шапке и в футере будет отображаться ваш логотип. Если файла нет, отобразится буква «H» как запасной вариант.

## Ссылки на приложения

Замените в `index.html` ссылки на реальные после публикации в Google Play и App Store:

- Android: `https://play.google.com/store/apps/details?id=com.harmony.app`
- iOS: `https://apps.apple.com/app/harmony/id1234567890`

## Оплата (ЮKassa)

В `src/main.js` при отправке формы нужно вызвать ваш бэкенд, который создаёт платёж в ЮKassa и возвращает `paymentUrl`. Затем выполните редирект: `window.location.href = paymentUrl`.

Переменная окружения при сборке (опционально): `VITE_API_URL` — базовый URL API (например `https://api.yourdomain.com`).
