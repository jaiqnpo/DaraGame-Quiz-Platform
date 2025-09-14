# Развертывание DaraGame Quiz Platform на VPS

## Подключение к серверу

```bash
ssh ubuntu@82.115.48.240
```

## Установка необходимых пакетов

```bash
# Обновляем систему
apt update && apt upgrade -y

# Устанавливаем Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt-get install -y nodejs

# Устанавливаем Nginx
apt install -y nginx

# Устанавливаем PM2 глобально
npm install -g pm2

# Устанавливаем Git
apt install -y git
```

## Клонирование и настройка проекта

```bash
# Создаем директорию для проекта
mkdir -p /var/www/daragame-quiz
cd /var/www/daragame-quiz

# Клонируем репозиторий (замените URL на ваш)
git clone  https://github.com/jaiqnpo/DaraGame-Quiz-Platform.git.

# Устанавливаем зависимости
npm install

# Собираем фронтенд
npm run build

# Устанавливаем зависимости сервера
cd server
npm install
cd ..
```

## Настройка сервера для продакшена

Обновите файл `server/index.js` - замените CORS настройки:

```javascript
const io = new Server(server, {
  cors: {
    origin: ["http://82.115.48.240", "http://localhost:3000"],
    methods: ["GET", "POST"]
  }
});
```

И обновите порт для продакшена:

```javascript
const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
```

## Настройка PM2

```bash
# Создаем конфигурацию PM2
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'daragame-quiz-server',
    script: './server/index.js',
    cwd: '/var/www/daragame-quiz',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: '/var/log/pm2/daragame-quiz-error.log',
    out_file: '/var/log/pm2/daragame-quiz-out.log',
    log_file: '/var/log/pm2/daragame-quiz-combined.log',
    time: true
  }]
};
EOF

# Создаем директорию для логов
mkdir -p /var/log/pm2

# Запускаем приложение
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## Настройка Nginx

```bash
# Создаем конфигурацию Nginx
cat > /etc/nginx/sites-available/daragame-quiz << 'EOF'
server {
    listen 80;
    server_name daragame.kz www.daragame.kz;

    # Статические файлы фронтенда
    location / {
        root /var/www/daragame-quiz/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # API запросы
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # WebSocket соединения
    location /socket.io/ {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
EOF

# Активируем сайт
ln -sf /etc/nginx/sites-available/daragame-quiz /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Проверяем конфигурацию
nginx -t

# Перезапускаем Nginx
systemctl restart nginx
systemctl enable nginx
```

## Настройка файрвола

```bash
# Открываем необходимые порты
ufw allow 22
ufw allow 80
ufw allow 443
ufw --force enable
```

## Проверка работы

```bash
# Проверяем статус PM2
pm2 status

# Проверяем логи
pm2 logs daragame-quiz-server

# Проверяем работу сайта
curl http://82.115.48.240
```

## Обновление приложения

```bash
cd /var/www/daragame-quiz
git pull origin main
npm install
npm run build
cd server
npm install
cd ..
pm2 restart daragame-quiz-server
```

## Полезные команды

```bash
# Перезапуск приложения
pm2 restart daragame-quiz-server

# Остановка приложения
pm2 stop daragame-quiz-server

# Просмотр логов
pm2 logs daragame-quiz-server

# Мониторинг
pm2 monit

# Перезапуск Nginx
systemctl restart nginx

# Статус Nginx
systemctl status nginx
```

После выполнения всех команд ваше приложение будет доступно по адресу: **https://daragame.kz**
