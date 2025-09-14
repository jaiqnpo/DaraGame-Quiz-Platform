#!/bin/bash

# Скрипт развертывания DaraGame Quiz Platform на VPS
# Использование: ./deploy.sh

set -e

echo "🚀 Начинаем развертывание DaraGame Quiz Platform..."

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Функция для вывода сообщений
log() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Проверяем, что мы в корневой директории проекта
if [ ! -f "package.json" ]; then
    error "Запустите скрипт из корневой директории проекта!"
    exit 1
fi

# Обновляем систему
log "Обновляем систему..."
sudo apt update && sudo apt upgrade -y

# Устанавливаем необходимые пакеты
log "Устанавливаем необходимые пакеты..."
sudo apt install -y curl wget git nginx certbot python3-certbot-nginx

# Устанавливаем Node.js 18.x
log "Устанавливаем Node.js 18.x..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Устанавливаем PM2 глобально
log "Устанавливаем PM2..."
sudo npm install -g pm2

# Создаем пользователя для приложения
log "Создаем пользователя для приложения..."
sudo useradd -m -s /bin/bash daragame || true
sudo usermod -aG sudo daragame || true

# Создаем директорию для приложения
APP_DIR="/var/www/daragame-quiz"
log "Создаем директорию приложения: $APP_DIR"
sudo mkdir -p $APP_DIR
sudo chown daragame:daragame $APP_DIR

# Копируем файлы проекта
log "Копируем файлы проекта..."
sudo cp -r . $APP_DIR/
sudo chown -R daragame:daragame $APP_DIR

# Переходим в директорию приложения
cd $APP_DIR

# Устанавливаем зависимости
log "Устанавливаем зависимости..."
sudo -u daragame npm install

# Собираем фронтенд
log "Собираем фронтенд..."
sudo -u daragame npm run build

# Устанавливаем зависимости сервера
log "Устанавливаем зависимости сервера..."
cd server
sudo -u daragame npm install
cd ..

# Создаем конфигурацию PM2
log "Создаем конфигурацию PM2..."
sudo -u daragame cat > ecosystem.config.js << 'EOF'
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

# Создаем директорию для логов PM2
sudo mkdir -p /var/log/pm2
sudo chown daragame:daragame /var/log/pm2

# Запускаем приложение через PM2
log "Запускаем приложение через PM2..."
sudo -u daragame pm2 start ecosystem.config.js
sudo -u daragame pm2 save
sudo -u daragame pm2 startup

# Настраиваем Nginx
log "Настраиваем Nginx..."
sudo cat > /etc/nginx/sites-available/daragame-quiz << 'EOF'
server {
    listen 80;
    server_name 82.115.48.240;  # Замените на ваш IP или домен

    # Логи
    access_log /var/log/nginx/daragame-quiz.access.log;
    error_log /var/log/nginx/daragame-quiz.error.log;

    # Статические файлы фронтенда
    location / {
        root /var/www/daragame-quiz/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    # API запросы проксируем на бэкенд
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
sudo ln -sf /etc/nginx/sites-available/daragame-quiz /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Проверяем конфигурацию Nginx
sudo nginx -t

# Перезапускаем Nginx
sudo systemctl restart nginx
sudo systemctl enable nginx

# Настраиваем файрвол
log "Настраиваем файрвол..."
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw --force enable

# Создаем скрипт для обновления
log "Создаем скрипт для обновления..."
sudo -u daragame cat > update.sh << 'EOF'
#!/bin/bash
cd /var/www/daragame-quiz
git pull origin main
npm install
npm run build
cd server
npm install
cd ..
pm2 restart daragame-quiz-server
echo "Приложение обновлено!"
EOF

sudo chmod +x /var/www/daragame-quiz/update.sh

log "✅ Развертывание завершено!"
log "🌐 Приложение доступно по адресу: http://82.115.48.240"
log "📊 Статус приложения: pm2 status"
log "📝 Логи приложения: pm2 logs daragame-quiz-server"
log "🔄 Обновление: /var/www/daragame-quiz/update.sh"

echo ""
echo "Следующие шаги:"
echo "1. Настройте домен (если есть) в /etc/nginx/sites-available/daragame-quiz"
echo "2. Получите SSL сертификат: sudo certbot --nginx -d yourdomain.com"
echo "3. Проверьте работу: curl http://82.115.48.240"
