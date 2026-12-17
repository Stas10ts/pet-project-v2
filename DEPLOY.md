# Как выложить сайт на Vercel

Сайт — статические файлы (`index.html`, `styles.css`, `app.js` и папка `images/`), сборка не нужна.
Папка проекта: та, где лежит `index.html` (репозиторий `pet-project`).

## Способ 1. Через GitHub (рекомендуется)

Vercel сам обновляет сайт после каждого `git push` в ветку `main`.

### Один раз: скачать проект
```bash
git clone https://github.com/Stas10ts/pet-project
cd pet-project
```

### Каждый раз после изменений
Скопируйте новые файлы в папку проекта (с заменой), затем:
```bash
git status
git add .
git commit -m "Update site: charts, cart, registration, destinations"
git push origin main
```
Через 20–60 секунд сайт обновится. Статус деплоя виден на vercel.com в проекте, вкладка **Deployments**.

### Если проект ещё не подключён к Vercel
1. Зайдите на vercel.com и войдите через GitHub.
2. **Add New → Project** → выберите репозиторий `pet-project` → **Import**.
3. **Framework Preset**: `Other`. Build Command и Output Directory оставьте пустыми.
4. Нажмите **Deploy**.

## Способ 2. Через командную строку Vercel (без GitHub)

Нужен установленный Node.js.
```bash
npm install -g vercel
vercel login
cd pet-project
vercel          # пробная версия (preview), даст ссылку для проверки
vercel --prod   # боевая версия сайта
```
На вопросы при первом запуске отвечайте: *Set up and deploy* → **Y**, *Link to existing project* → **N** (если проекта ещё нет), *Directory* → `./`, *Override settings* → **N**.

## Проверка после деплоя
1. Откройте ссылку сайта.
2. Обновите страницу с очисткой кэша: **Ctrl+F5** (на телефоне — вкладка инкогнито).
3. Пройдите сценарий: выбрать города → найти билеты → график → «В корзину» → регистрация.

## Если что-то не работает
| Проблема | Что сделать |
|---|---|
| Открывается старая версия | Ctrl+F5; проверьте, что `git push` прошёл и деплой в Vercel имеет статус *Ready* |
| 404 или Vercel пытается собрать Python | В Vercel: Project → Settings → General → **Framework Preset = Other**, затем Deployments → Redeploy |
| `git push` просит логин | Войдите через GitHub Desktop или создайте Personal Access Token (GitHub → Settings → Developer settings) |
| Список городов или регистрация не работают | Заменены не все файлы сразу (не забудьте папку `images/`); откройте консоль (F12 → Console) и пришлите текст ошибки |
| `rejected ... fetch first` при push | Сначала выполните `git pull origin main`, затем снова `git push origin main` |

## Автотесты (перед загрузкой)
```bash
npm install
npm test
```
Должно быть `# fail 0` и `# fail 0`. Тесты проверяют поиск, карточки рейсов, графики, корзину, регистрацию и отсутствие ошибок в консоли. Папка `node_modules` в git не попадает (она в `.gitignore`), на Vercel она не нужна.
