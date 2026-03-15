#!/bin/bash

# Скрипт для правильного деплоя Next.js приложения на сервер

SERVER="root@45.91.8.200"
REMOTE_DIR="/var/www/zabsite"

echo "🧹 Очистка лишних файлов на сервере..."
ssh $SERVER "cd $REMOTE_DIR && rm -rf node_modules .next .git .DS_Store *.log .env.local .env.development"

echo "📦 Перенос необходимых файлов..."

# Создаем временную директорию для файлов
TEMP_DIR=$(mktemp -d)

# Копируем нужные файлы
cp package.json package-lock.json "$TEMP_DIR/"
cp next.config.ts tsconfig.json "$TEMP_DIR/"
cp postcss.config.mjs eslint.config.mjs "$TEMP_DIR/" 2>/dev/null || true
cp next-env.d.ts "$TEMP_DIR/" 2>/dev/null || true
cp -r src "$TEMP_DIR/"
cp -r public "$TEMP_DIR/"
cp site.db "$TEMP_DIR/" 2>/dev/null || true
cp -r .next "$TEMP_DIR/"

# Переносим на сервер
echo "🚀 Загрузка файлов на сервер..."
scp -r "$TEMP_DIR"/* $SERVER:$REMOTE_DIR/

# Очищаем временную директорию
rm -rf "$TEMP_DIR"

echo "📥 Установка зависимостей на сервере..."
ssh $SERVER "cd $REMOTE_DIR && npm ci --production"

echo "✅ Деплой завершен!"
echo "💡 Не забудьте:"
echo "   1. Настроить .env файлы на сервере"
echo "   2. Запустить приложение: cd $REMOTE_DIR && npm start"
echo "   3. Настроить PM2 или systemd для автозапуска"
