const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");
const { createServer } = require("http");
const { Server } = require("socket.io");

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// In-memory storage (в реальном проекте используйте базу данных)
let quizzes = [
  {
    id: "1",
    title: "Математика для начинающих",
    description: "Базовые математические операции",
    questions: [
      {
    id: 1,
        text: "Сколько будет 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 2,
        text: "Сколько будет 5 × 3?",
        options: ["12", "15", "18", "20"],
        correctAnswer: 1,
        points: 10
      }
    ],
    totalPoints: 20,
    timeLimit: 300, // 5 минут в секундах
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    title: "География мира",
    description: "Столицы и страны",
    questions: [
      {
        id: 1,
        text: "Столица Франции?",
        options: ["Лондон", "Берлин", "Париж", "Мадрид"],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 2,
        text: "Самая большая страна в мире?",
        options: ["Китай", "США", "Россия", "Канада"],
        correctAnswer: 2,
        points: 15
      }
    ],
    totalPoints: 30,
    timeLimit: 600, // 10 минут
    createdAt: new Date().toISOString()
  }
];

let quizResults = [];

// Система комнат для викторин
let gameRooms = new Map(); // roomId -> { quiz, participants, currentQuestion, status, results }
let userSessions = new Map(); // socketId -> { userId, userName, roomId, role }

// Функции для работы с комнатами
const createGameRoom = (quizId, teacherId) => {
  const roomId = uuidv4();
  const quiz = quizzes.find(q => q.id === quizId);
  
  if (!quiz) return null;
  
  const room = {
    id: roomId,
    quizId,
    quiz: { ...quiz },
    teacherId,
    participants: new Map(),
    currentQuestionIndex: -1,
    status: 'waiting', // waiting, in-progress, finished
    results: [],
    startTime: null,
    questionStartTime: null
  };
  
  gameRooms.set(roomId, room);
  return room;
};

const joinGameRoom = (roomId, userId, userName, role = 'student') => {
  const room = gameRooms.get(roomId);
  if (!room) return null;
  
  room.participants.set(userId, {
    id: userId,
    name: userName,
    role,
    score: 0,
    answers: [],
    connected: true
  });
  
  return room;
};

const leaveGameRoom = (roomId, userId) => {
  const room = gameRooms.get(roomId);
  if (!room) return;
  
  const participant = room.participants.get(userId);
  if (participant) {
    participant.connected = false;
  }
};

// Middleware для логирования
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Корневой эндпоинт
app.get("/", (req, res) => {
  res.json({
    message: "DaraGame Quiz Platform API",
    version: "1.0.0",
    endpoints: {
      quizzes: "/api/quizzes",
      quiz: "/api/quizzes/:id",
      submit: "/api/quizzes/:id/submit",
      results: "/api/quizzes/:id/results"
    }
  });
});

// Получить список всех викторин
app.get("/api/quizzes", (req, res) => {
  try {
    const quizList = quizzes.map(quiz => ({
      id: quiz.id,
      title: quiz.title,
      description: quiz.description,
      totalPoints: quiz.totalPoints,
      timeLimit: quiz.timeLimit,
      questionCount: quiz.questions.length,
      createdAt: quiz.createdAt
    }));
    
    res.json({
      success: true,
      data: quizList
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Ошибка при получении списка викторин"
    });
  }
});

// Получить конкретную викторину по ID
app.get("/api/quizzes/:id", (req, res) => {
  try {
    const { id } = req.params;
    const quiz = quizzes.find(q => q.id === id);
    
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: "Викторина не найдена"
      });
    }
    
    res.json({
      success: true,
      data: quiz
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Ошибка при получении викторины"
    });
  }
});

// Отправить ответы на викторину
app.post("/api/quizzes/:id/submit", (req, res) => {
  try {
    const { id } = req.params;
    const { answers, studentName } = req.body;
    
    // Валидация входных данных
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        error: "Ответы должны быть массивом"
      });
    }
    
    if (!studentName || typeof studentName !== 'string') {
      return res.status(400).json({
        success: false,
        error: "Имя студента обязательно"
      });
    }
    
    const quiz = quizzes.find(q => q.id === id);
    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: "Викторина не найдена"
      });
    }
    
    // Подсчет результатов
    let score = 0;
    let correctAnswers = 0;
    const detailedResults = [];
    
    quiz.questions.forEach(question => {
      const userAnswer = answers.find(answer => answer.questionId === question.id);
      const isCorrect = userAnswer && userAnswer.answer === question.correctAnswer;
      
      if (isCorrect) {
        score += question.points;
        correctAnswers++;
      }
      
      detailedResults.push({
        questionId: question.id,
        questionText: question.text,
        userAnswer: userAnswer ? userAnswer.answer : null,
        correctAnswer: question.correctAnswer,
        isCorrect,
        points: isCorrect ? question.points : 0
      });
      
    });
    
    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    
    const result = {
      id: uuidv4(),
      quizId: id,
      studentName,
      score,
      totalPossibleScore: quiz.totalPoints,
      correctAnswers,
      totalQuestions: quiz.questions.length,
      percentage,
      detailedResults,
      submittedAt: new Date().toISOString()
    };
    
    quizResults.push(result);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error("Ошибка при обработке ответов:", error);
    res.status(500).json({
      success: false,
      error: "Ошибка при обработке ответов"
    });
  }
});

// Получить результаты викторины
app.get("/api/quizzes/:id/results", (req, res) => {
  try {
    const { id } = req.params;
    const results = quizResults.filter(r => r.quizId === id);
    
    res.json({
      success: true,
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Ошибка при получении результатов"
    });
  }
});

// Создать новую викторину (для учителей)
app.post("/api/quizzes", (req, res) => {
  try {
    const { title, description, questions, timeLimit } = req.body;
    
    // Валидация
    if (!title || !description || !questions || !Array.isArray(questions)) {
      return res.status(400).json({
        success: false,
        error: "Все поля обязательны"
      });
    }
    
    const totalPoints = questions.reduce((sum, q) => sum + (q.points || 0), 0);
    
    const newQuiz = {
      id: uuidv4(),
      title,
      description,
      questions: questions.map((q, index) => ({
        id: index + 1,
        text: q.text,
        options: q.options,
        correctAnswer: q.correctAnswer,
        points: q.points || 10
      })),
      totalPoints,
      timeLimit: timeLimit || 600,
      createdAt: new Date().toISOString()
    };
    
    quizzes.push(newQuiz);
    
    res.status(201).json({
      success: true,
      data: newQuiz
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Ошибка при создании викторины"
    });
  }
});

// Обработка 404
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Эндпоинт не найден"
  });
});

// Обработка ошибок
app.use((error, req, res, next) => {
  console.error("Ошибка сервера:", error);
  res.status(500).json({
    success: false,
    error: "Внутренняя ошибка сервера"
  });
});

// WebSocket события
io.on('connection', (socket) => {
  console.log(`👤 Пользователь подключился: ${socket.id}`);

  // Создать комнату для викторины (учитель)
  socket.on('create-room', (data) => {
    const { quizId, teacherName } = data;
    const room = createGameRoom(quizId, socket.id);
    
    if (room) {
      joinGameRoom(room.id, socket.id, teacherName, 'teacher');
      userSessions.set(socket.id, {
        userId: socket.id,
        userName: teacherName,
        roomId: room.id,
        role: 'teacher'
      });
      
      socket.join(room.id);
      socket.emit('room-created', { roomId: room.id, quiz: room.quiz });
      console.log(`🏠 Комната создана: ${room.id} для викторины ${quizId}`);
    } else {
      socket.emit('error', { message: 'Викторина не найдена' });
    }
  });

  // Присоединиться к комнате (студент)
  socket.on('join-room', (data) => {
    const { roomId, studentName } = data;
    const room = gameRooms.get(roomId);
    
    if (!room) {
      socket.emit('error', { message: 'Комната не найдена' });
      return;
    }
    
    if (room.status !== 'waiting') {
      socket.emit('error', { message: 'Викторина уже началась или закончилась' });
      return;
    }
    
    const userId = uuidv4();
    joinGameRoom(roomId, userId, studentName, 'student');
    userSessions.set(socket.id, {
      userId,
      userName: studentName,
      roomId,
      role: 'student'
    });
    
    socket.join(roomId);
    
    // Уведомить всех участников о новом игроке
    io.to(roomId).emit('player-joined', {
      userId,
      playerName: studentName,
      participants: Array.from(room.participants.values()).map(p => ({
        id: p.id,
        name: p.name,
        role: p.role,
        connected: p.connected
      }))
    });
    
    console.log(`👥 Студент ${studentName} присоединился к комнате ${roomId}`);
  });

  // Начать викторину (учитель)
  socket.on('start-quiz', () => {
    const session = userSessions.get(socket.id);
    if (!session || session.role !== 'teacher') return;
    
    const room = gameRooms.get(session.roomId);
    if (!room) return;
    
    room.status = 'in-progress';
    room.startTime = new Date();
    room.currentQuestionIndex = 0;
    
    const question = room.quiz.questions[0];
    room.questionStartTime = new Date();
    
    io.to(room.id).emit('quiz-started', {
      question: {
        id: question.id,
        text: question.text,
        options: question.options,
        timeLimit: room.quiz.timeLimit / room.quiz.questions.length
      },
      questionNumber: 1,
      totalQuestions: room.quiz.questions.length
    });
    
    console.log(`🚀 Викторина началась в комнате ${room.id}`);
  });

  // Отправить ответ (студент)
  socket.on('submit-answer', (data) => {
    const session = userSessions.get(socket.id);
    if (!session || session.role !== 'student') return;
    
    const room = gameRooms.get(session.roomId);
    if (!room || room.status !== 'in-progress') return;
    
    const { answer, timeSpent } = data;
    const participant = room.participants.get(session.userId);
    if (!participant) return;
    
    const currentQuestion = room.quiz.questions[room.currentQuestionIndex];
    const isCorrect = answer === currentQuestion.correctAnswer;
    const points = isCorrect ? currentQuestion.points : 0;
    
    participant.answers.push({
      questionId: currentQuestion.id,
      answer,
      isCorrect,
      points,
      timeSpent
    });
    
    participant.score += points;
    
    // Уведомить учителя о ответе
    socket.to(room.id).emit('answer-received', {
      studentId: session.userId,
      studentName: session.userName,
      isCorrect,
      points
    });
    
    console.log(`📝 Ответ получен от ${session.userName}: ${isCorrect ? 'правильно' : 'неправильно'}`);
  });

  // Перейти к следующему вопросу (учитель)
  socket.on('next-question', () => {
    const session = userSessions.get(socket.id);
    if (!session || session.role !== 'teacher') return;
    
    const room = gameRooms.get(session.roomId);
    if (!room) return;
    
    room.currentQuestionIndex++;
    
    if (room.currentQuestionIndex >= room.quiz.questions.length) {
      // Викторина закончена
      room.status = 'finished';
      const leaderboard = Array.from(room.participants.values())
        .filter(p => p.role === 'student')
        .sort((a, b) => b.score - a.score);
      
      io.to(room.id).emit('quiz-finished', { leaderboard });
      console.log(`🏁 Викторина закончена в комнате ${room.id}`);
    } else {
      // Следующий вопрос
      const question = room.quiz.questions[room.currentQuestionIndex];
      room.questionStartTime = new Date();
      
      io.to(room.id).emit('next-question', {
        question: {
          id: question.id,
          text: question.text,
          options: question.options,
          timeLimit: room.quiz.timeLimit / room.quiz.questions.length
        },
        questionNumber: room.currentQuestionIndex + 1,
        totalQuestions: room.quiz.questions.length
      });
      
      console.log(`➡️ Переход к вопросу ${room.currentQuestionIndex + 1} в комнате ${room.id}`);
    }
  });

  // Отключение пользователя
  socket.on('disconnect', () => {
    const session = userSessions.get(socket.id);
    if (session) {
      leaveGameRoom(session.roomId, session.userId);
      userSessions.delete(socket.id);
      console.log(`👋 Пользователь отключился: ${session.userName}`);
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`🔌 WebSocket server ready`);
  console.log(`📚 Available endpoints:`);
  console.log(`   GET  /api/quizzes - список викторин`);
  console.log(`   GET  /api/quizzes/:id - получить викторину`);
  console.log(`   POST /api/quizzes/:id/submit - отправить ответы`);
  console.log(`   GET  /api/quizzes/:id/results - результаты викторины`);
  console.log(`   POST /api/quizzes - создать викторину`);
});