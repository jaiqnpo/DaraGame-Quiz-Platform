# DaraGame Quiz Platform - Настройка и запуск

## Описание проекта

Полнофункциональная платформа для создания и прохождения викторин с фронтендом на Vite+React и бэкендом на Express.js.

## Структура проекта

```
DaraGame-Quiz-Platform/
├── src/                    # Фронтенд (Vite + React + TypeScript)
│   ├── components/         # React компоненты
│   ├── screens/           # Экраны приложения
│   ├── services/          # API сервисы
│   ├── types/             # TypeScript типы
│   └── ...
├── server/                # Бэкенд (Express.js)
│   ├── index.js          # Основной файл сервера
│   ├── package.json      # Зависимости сервера
│   └── test-api.js       # Скрипт тестирования API
└── package.json          # Зависимости фронтенда
```

## Быстрый старт

### 1. Установка зависимостей

В корневой папке проекта:
```bash
npm install
```

### 2. Запуск бэкенда

В первом терминале:
```bash
npm run server:dev
```

Сервер будет доступен по адресу: http://localhost:5000

### 3. Запуск фронтенда

Во втором терминале:
```bash
npm run dev
```

Фронтенд будет доступен по адресу: http://localhost:5173

## Альтернативный способ запуска

### Только бэкенд:
```bash
cd server
npm install
npm run dev
```

### Только фронтенд:
```bash
npm install
npm run dev
```

## API Endpoints

### Викторины
- `GET /api/quizzes` - Список всех викторин
- `GET /api/quizzes/:id` - Получить викторину по ID
- `POST /api/quizzes` - Создать новую викторину
- `POST /api/quizzes/:id/submit` - Отправить ответы
- `GET /api/quizzes/:id/results` - Получить результаты

## Тестирование API

Запустите сервер и выполните:
```bash
cd server
node test-api.js
```

## Функциональность

### Для студентов:
- Просмотр списка доступных викторин
- Прохождение викторин с таймером
- Получение результатов с детальным разбором
- Сохранение прогресса

### Для учителей:
- Создание новых викторин
- Просмотр результатов студентов
- Управление вопросами и настройками

## Технологии

### Фронтенд:
- Vite
- React 18
- TypeScript
- React Router

### Бэкенд:
- Express.js
- CORS
- UUID для генерации ID

## Разработка

### Структура данных

#### Викторина:
```typescript
{
  id: string;
  title: string;
  description: string;
  questions: Question[];
  totalPoints: number;
  timeLimit: number;
  createdAt: string;
}
```

#### Вопрос:
```typescript
{
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  points: number;
}
```

### Добавление новых функций

1. Обновите типы в `src/types`
2. Добавьте API методы в `src/services/api.ts`
3. Создайте/обновите компоненты в `src/components`
4. Добавьте экраны в `src/screens`
5. Обновите роутинг в `src/App.tsx`

## Производственное развертывание

1. Соберите фронтенд: `npm run build`
2. Настройте переменные окружения для сервера
3. Подключите базу данных (рекомендуется PostgreSQL/MongoDB)
4. Настройте reverse proxy (nginx)
5. Используйте PM2 для управления процессами Node.js

## Поддержка

При возникновении проблем проверьте:
1. Запущен ли бэкенд сервер
2. Правильно ли настроен CORS
3. Корректность API endpoints
4. Логи в консоли браузера и сервера
