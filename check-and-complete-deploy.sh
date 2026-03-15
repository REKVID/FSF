#!/bin/bash

# Скрипт для проверки и докачки недостающих файлов

SERVER="root@45.91.8.200"
REMOTE_DIR="/var/www/zabsite"
LOCAL_DIR="/Users/vladbelousov/Documents/fake-fitness-site"

echo "🔍 Проверка что уже есть на сервере..."
echo ""
echo "Выполните эту команду для проверки:"
echo "ssh root@45.91.8.200 'cd $REMOTE_DIR && ls -la'"
echo ""
echo "📋 Затем выполните команды для докачки недостающих файлов:"
echo ""

cat << 'EOF'
# 1. Проверка структуры на сервере
ssh root@45.91.8.200 'cd /var/www/zabsite && ls -la'

# 2. Докачка недостающих файлов (выполняйте по очереди, если что-то уже есть - пропустите):

# Конфиги (если их нет)
scp package.json package-lock.json root@45.91.8.200:/var/www/zabsite/
scp next.config.ts tsconfig.json root@45.91.8.200:/var/www/zabsite/
scp postcss.config.mjs root@45.91.8.200:/var/www/zabsite/

# Исходники (если папки src нет или она неполная)
scp -r src root@45.91.8.200:/var/www/zabsite/

# Публичные файлы (если папки public нет)
scp -r public root@45.91.8.200:/var/www/zabsite/

# Докачка .next если оборвалось (это самая большая папка)
# Можно проверить размер на сервере:
ssh root@45.91.8.200 'cd /var/www/zabsite && du -sh .next 2>/dev/null || echo ".next отсутствует"'

# Если .next неполный или отсутствует, докачайте:
scp -r .next root@45.91.8.200:/var/www/zabsite/

# База данных
scp site.db root@45.91.8.200:/var/www/zabsite/

# 3. После переноса проверьте что все на месте:
ssh root@45.91.8.200 'cd /var/www/zabsite && ls -la && echo "---" && du -sh *'

# 4. Установка зависимостей:
ssh root@45.91.8.200 'cd /var/www/zabsite && npm ci --production'

# 5. Проверка что все работает:
ssh root@45.91.8.200 'cd /var/www/zabsite && npm start'
EOF
