#!/bin/bash

# Скрипт для подготовки к деплою через Git

echo "📦 Подготовка к деплою через Git..."
echo ""

cd /Users/vladbelousov/Documents/fake-fitness-site

# Добавляем все файлы
echo "➕ Добавляем файлы в git..."
git add .

# Показываем что будет закоммичено
echo ""
echo "📋 Файлы для коммита:"
git status --short

echo ""
echo "💾 Создаем коммит..."
git commit -m "Deploy ready - все изменения для продакшена"

echo ""
echo "✅ Готово!"
echo ""
echo "📝 Следующие шаги:"
echo ""
echo "1. Создайте репозиторий на GitHub:"
echo "   - Зайдите на https://github.com/new"
echo "   - Название: fake-fitness-site (или любое другое)"
echo "   - НЕ создавайте README, .gitignore, лицензию"
echo "   - Нажмите 'Create repository'"
echo ""
echo "2. Добавьте remote и запушьте:"
echo "   git remote add origin https://github.com/ВАШ_USERNAME/fake-fitness-site.git"
echo "   git push -u origin main"
echo ""
echo "3. На сервере выполните:"
echo "   ssh root@45.91.8.200"
echo "   cd /var/www"
echo "   rm -rf zabsite"
echo "   git clone https://github.com/ВАШ_USERNAME/fake-fitness-site.git zabsite"
echo "   cd zabsite"
echo "   npm ci --production"
echo "   npm run build"
echo "   npm start"
echo ""
echo "📖 Подробная инструкция в файле GIT-DEPLOY.md"
