# 🚀 Деплой через Git (САМЫЙ ПРОСТОЙ СПОСОБ)

## 1. Подготовка локально

```bash
cd /Users/vladbelousov/Documents/fake-fitness-site

# Проверка статуса
git status

# Добавить все файлы
git add .

# Закоммитить
git commit -m "Deploy ready"

# Если еще нет remote репозитория на GitHub/GitLab:
# 1. Создайте репозиторий на GitHub (например: fake-fitness-site)
# 2. Добавьте remote:
git remote add origin https://github.com/ВАШ_USERNAME/fake-fitness-site.git
# или
git remote add origin git@github.com:ВАШ_USERNAME/fake-fitness-site.git

# Запушить
git push -u origin main
```

## 2. На сервере

```bash
# Подключитесь к серверу
ssh root@45.91.8.200

# Перейдите в директорию
cd /var/www

# Удалите старую версию (если есть)
rm -rf zabsite

# Клонируйте репозиторий
git clone https://github.com/ВАШ_USERNAME/fake-fitness-site.git zabsite
# или с SSH ключом:
# git clone git@github.com:ВАШ_USERNAME/fake-fitness-site.git zabsite

# Перейдите в папку
cd zabsite

# Установите зависимости
npm ci --production

# Соберите проект
npm run build

# Создайте базу данных (если нужно)
# touch site.db
# или скопируйте с локальной машины:
# scp /Users/vladbelousov/Documents/fake-fitness-site/site.db root@45.91.8.200:/var/www/zabsite/

# Запустите
npm start
```

## 3. Для обновлений в будущем

```bash
# Локально: внесли изменения
git add .
git commit -m "Update"
git push

# На сервере: обновите
ssh root@45.91.8.200 'cd /var/www/zabsite && git pull && npm ci --production && npm run build && pm2 restart zabsite'
```

## 4. Настройка PM2 для автозапуска (опционально)

```bash
ssh root@45.91.8.200

# Установите PM2 глобально
npm install -g pm2

# Запустите приложение через PM2
cd /var/www/zabsite
pm2 start npm --name "zabsite" -- start

# Сохраните конфигурацию PM2
pm2 save
pm2 startup
```

## ⚠️ Важно:

1. **База данных** (`site.db`) не коммитится в git (в .gitignore)
   - Первый раз скопируйте вручную: `scp site.db root@45.91.8.200:/var/www/zabsite/`
   - Или создайте на сервере заново

2. **Переменные окружения** (`.env`) тоже не коммитятся
   - Создайте `.env.production` на сервере если нужно

3. **Сборка на сервере** - Next.js нужно собрать на сервере после `git pull`
