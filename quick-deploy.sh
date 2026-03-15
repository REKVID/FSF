#!/bin/bash

# Быстрый деплой - переносит только самое необходимое
# Используйте если соединение обрывается

SERVER="root@45.91.8.200"
REMOTE_DIR="/var/www/zabsite"
LOCAL_DIR="/Users/vladbelousov/Documents/fake-fitness-site"

cd "$LOCAL_DIR"

echo "🚀 Быстрый деплой - переносим файлы по частям..."
echo ""

# 1. Конфиги (маленькие файлы)
echo "📝 Шаг 1: Конфиги..."
scp package.json package-lock.json $SERVER:$REMOTE_DIR/ && echo "✓ package.json" || echo "✗ Ошибка package.json"
scp next.config.ts tsconfig.json $SERVER:$REMOTE_DIR/ && echo "✓ Конфиги" || echo "✗ Ошибка конфигов"
scp postcss.config.mjs $SERVER:$REMOTE_DIR/ && echo "✓ postcss" || echo "✗ Ошибка postcss"

# 2. Исходники
echo ""
echo "💻 Шаг 2: Исходный код..."
scp -r src $SERVER:$REMOTE_DIR/ && echo "✓ src/" || echo "✗ Ошибка src"

# 3. Публичные файлы
echo ""
echo "🌐 Шаг 3: Публичные файлы..."
scp -r public $SERVER:$REMOTE_DIR/ && echo "✓ public/" || echo "✗ Ошибка public"

# 4. База данных
echo ""
echo "💾 Шаг 4: База данных..."
scp site.db $SERVER:$REMOTE_DIR/ && echo "✓ site.db" || echo "✗ Ошибка site.db"

# 5. Собранный проект (самый большой, может обрываться)
echo ""
echo "📦 Шаг 5: Собранный проект (.next) - это может занять время..."
echo "Если соединение оборвется, просто запустите снова: scp -r .next $SERVER:$REMOTE_DIR/"
scp -r .next $SERVER:$REMOTE_DIR/ && echo "✓ .next/" || echo "✗ Ошибка .next (может быть неполный)"

echo ""
echo "✅ Перенос завершен!"
echo ""
echo "Теперь на сервере выполните:"
echo "ssh $SERVER"
echo "cd $REMOTE_DIR"
echo "npm ci --production"
echo "npm start"
