# Настройка домена для DaraGame Quiz Platform

## 1. Настройка DNS записей

В панели управления вашего домена (где вы купили домен) добавьте следующие DNS записи:

### A записи:
```
daragame.kz        A    82.115.48.240
www.daragame.kz    A    82.115.48.240
```

### CNAME запись (опционально):
```
quiz.daragame.kz   CNAME daragame.kz
```

## 2. Обновление конфигурации Nginx

После настройки DNS, обновите файл `/etc/nginx/sites-available/daragame-quiz`:

```bash
sudo nano /etc/nginx/sites-available/daragame-quiz
```

Конфигурация для домена daragame.kz:

```nginx
server {
    listen 80;
    server_name daragame.kz www.daragame.kz;

    # Логи
    access_log /var/log/nginx/daragame-quiz.access.log;
    error_log /var/log/nginx/daragame-quiz.error.log;

    # Статические файлы фронтенда
    location / {
        root /var/www/daragame-quiz/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
        
        # Кэширование статических файлов
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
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
        
        # Таймауты
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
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
        
        # Таймауты для WebSocket
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Безопасность
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Сжатие
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/xml+rss
        application/json;
}
```

## 3. Проверка и перезапуск Nginx

```bash
# Проверяем конфигурацию
sudo nginx -t

# Перезапускаем Nginx
sudo systemctl restart nginx
```

## 4. Получение SSL сертификата (Let's Encrypt)

```bash
# Устанавливаем Certbot
sudo apt install -y certbot python3-certbot-nginx

# Получаем SSL сертификат
sudo certbot --nginx -d daragame.kz -d www.daragame.kz

# Проверяем автообновление
sudo certbot renew --dry-run
```

## 5. Обновление CORS в сервере

Обновите файл `server/index.js`:

```javascript
const io = new Server(server, {
  cors: {
    origin: [
      "http://daragame.kz",
      "https://daragame.kz", 
      "http://www.daragame.kz",
      "https://www.daragame.kz",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST"]
  }
});
```

## 6. Обновление API URL в фронтенде

Обновите файл `src/services/api.ts`:

```typescript
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://daragame.kz/api' 
  : 'http://localhost:5000/api';
```

## 7. Проверка работы

После настройки проверьте:

```bash
# Проверка DNS
nslookup daragame.kz

# Проверка HTTP
curl http://daragame.kz

# Проверка HTTPS
curl https://daragame.kz

# Проверка SSL
curl -I https://daragame.kz
```

## 8. Полезные команды

```bash
# Проверка статуса Nginx
sudo systemctl status nginx

# Просмотр логов Nginx
sudo tail -f /var/log/nginx/daragame-quiz.access.log
sudo tail -f /var/log/nginx/daragame-quiz.error.log

# Проверка SSL сертификата
sudo certbot certificates

# Обновление SSL сертификата
sudo certbot renew
```

## Время распространения DNS

- DNS изменения могут занять от 5 минут до 48 часов
- Обычно изменения применяются в течение 1-2 часов
- Проверить можно командой: `nslookup daragame.kz`

После выполнения всех шагов ваше приложение будет доступно по адресу: **https://daragame.kz**
