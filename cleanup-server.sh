#!/bin/bash
# Команды для очистки сервера от лишних файлов

echo "Выполните на сервере:"
echo ""
echo "ssh root@45.91.8.200"
echo "cd /var/www/zabsite"
echo "rm -rf node_modules .next .git .DS_Store *.log .env.local .env.development .vercel"
echo ""
echo "Или одной командой:"
echo "ssh root@45.91.8.200 'cd /var/www/zabsite && rm -rf node_modules .next .git .DS_Store *.log .env.local .env.development .vercel'"
