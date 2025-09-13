# DaraGame Quiz Platform - Backend

Express.js сервер для платформы викторин DaraGame.

## Установка и запуск

1. Установите зависимости:
```bash
cd server
npm install
```

2. Запустите сервер в режиме разработки:
```bash
npm run dev
```

Или в продакшн режиме:
```bash
npm start
```

Сервер будет доступен по адресу: http://localhost:5000

## API Endpoints

### Викторины

- `GET /api/quizzes` - Получить список всех викторин
- `GET /api/quizzes/:id` - Получить конкретную викторину по ID
- `POST /api/quizzes` - Создать новую викторину (для учителей)
- `POST /api/quizzes/:id/submit` - Отправить ответы на викторину
- `GET /api/quizzes/:id/results` - Получить результаты викторины

### Примеры запросов

#### Получить список викторин
```bash
curl http://localhost:5000/api/quizzes
```

#### Получить викторину
```bash
curl http://localhost:5000/api/quizzes/1
```

#### Отправить ответы
```bash
curl -X POST http://localhost:5000/api/quizzes/1/submit \
  -H "Content-Type: application/json" \
  -d '{
    "studentName": "Иван Иванов",
    "answers": [
      {"questionId": 1, "answer": 1},
      {"questionId": 2, "answer": 1}
    ]
  }'
```

#### Создать викторину
```bash
curl -X POST http://localhost:5000/api/quizzes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Новая викторина",
    "description": "Описание викторины",
    "timeLimit": 600,
    "questions": [
      {
        "text": "Вопрос 1?",
        "options": ["Вариант 1", "Вариант 2", "Вариант 3", "Вариант 4"],
        "correctAnswer": 0,
        "points": 10
      }
    ]
  }'
```

## Структура данных

### Викторина (Quiz)
```typescript
{
  id: string;
  title: string;
  description: string;
  questions: Question[];
  totalPoints: number;
  timeLimit: number; // в секундах
  createdAt: string;
}
```

### Вопрос (Question)
```typescript
{
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // индекс правильного ответа
  points: number;
}
```

### Результат (QuizResult)
```typescript
{
  id: string;
  quizId: string;
  studentName: string;
  score: number;
  totalPossibleScore: number;
  correctAnswers: number;
  totalQuestions: number;
  percentage: number;
  detailedResults: DetailedResult[];
  submittedAt: string;
}
```

## Особенности

- Данные хранятся в памяти (для продакшна рекомендуется использовать базу данных)
- CORS настроен для работы с фронтендом
- Валидация входных данных
- Подробное логирование запросов
- Обработка ошибок

## Переменные окружения

- `PORT` - порт сервера (по умолчанию 5000)