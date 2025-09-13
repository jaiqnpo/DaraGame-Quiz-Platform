import React, { useState, useEffect } from 'react';
import { QuizListItem } from '../types';
import apiService from '../services/api';
import socketService from '../services/socketService';

const TeacherDashboard: React.FC = () => {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<string>('');
  const [teacherName, setTeacherName] = useState<string>('');
  const [roomId, setRoomId] = useState<string>('');
  const [participants, setParticipants] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [questionNumber, setQuestionNumber] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number>(0);
  const [quizStatus, setQuizStatus] = useState<'waiting' | 'in-progress' | 'finished'>('waiting');
  const [answers, setAnswers] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  useEffect(() => {
    loadQuizzes();
    setupSocketListeners();
    
    return () => {
      socketService.disconnect();
    };
  }, []);

  const loadQuizzes = async () => {
    const response = await apiService.getQuizzes();
    if (response.success && response.data) {
      setQuizzes(response.data);
    }
  };

  const setupSocketListeners = () => {
    socketService.on('room-created', (data) => {
      setRoomId(data.roomId);
      setQuizStatus('waiting');
      console.log('Комната создана:', data.roomId);
    });

    socketService.on('player-joined', (data) => {
      setParticipants(data.participants);
      console.log('Игрок присоединился:', data.playerName);
    });

    socketService.on('quiz-started', (data) => {
      setCurrentQuestion(data.question);
      setQuestionNumber(data.questionNumber);
      setTotalQuestions(data.totalQuestions);
      setQuizStatus('in-progress');
      setAnswers([]);
    });

    socketService.on('answer-received', (data) => {
      setAnswers(prev => [...prev, data]);
      console.log('Ответ получен:', data);
    });

    socketService.on('quiz-finished', (data) => {
      setQuizStatus('finished');
      setLeaderboard(data.leaderboard);
    });

    socketService.on('error', (error) => {
      alert('Ошибка: ' + error.message);
    });
  };

  const createRoom = () => {
    if (!selectedQuiz || !teacherName) {
      alert('Выберите викторину и введите ваше имя');
      return;
    }
    socketService.createRoom(selectedQuiz, teacherName);
  };

  const startQuiz = () => {
    socketService.startQuiz();
  };

  const nextQuestion = () => {
    socketService.nextQuestion();
  };

  const resetQuiz = () => {
    setRoomId('');
    setParticipants([]);
    setCurrentQuestion(null);
    setQuestionNumber(0);
    setTotalQuestions(0);
    setQuizStatus('waiting');
    setAnswers([]);
    setLeaderboard([]);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Панель учителя</h1>
      
      {!roomId ? (
        <div style={{ marginBottom: '30px' }}>
          <h2>Создать викторину</h2>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              Ваше имя:
              <input
                type="text"
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                placeholder="Введите ваше имя"
              />
            </label>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '10px' }}>
              Выберите викторину:
              <select
                value={selectedQuiz}
                onChange={(e) => setSelectedQuiz(e.target.value)}
                style={{ marginLeft: '10px', padding: '5px', width: '300px' }}
              >
                <option value="">Выберите викторину</option>
                {quizzes.map(quiz => (
                  <option key={quiz.id} value={quiz.id}>
                    {quiz.title} ({quiz.questionCount} вопросов)
                  </option>
                ))}
              </select>
            </label>
          </div>
          
          <button
            onClick={createRoom}
            disabled={!selectedQuiz || !teacherName}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            Создать комнату
          </button>
        </div>
      ) : (
        <div>
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
            <h3>Комната создана!</h3>
            <p><strong>ID комнаты:</strong> {roomId}</p>
            <p><strong>Статус:</strong> {quizStatus === 'waiting' ? 'Ожидание игроков' : 
                                        quizStatus === 'in-progress' ? 'В процессе' : 'Завершена'}</p>
            <p><strong>Участников:</strong> {participants.filter(p => p.role === 'student').length}</p>
          </div>

          {quizStatus === 'waiting' && (
            <div style={{ marginBottom: '20px' }}>
              <h3>Участники</h3>
              <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px' }}>
                {participants.filter(p => p.role === 'student').map(participant => (
                  <div key={participant.id} style={{ padding: '5px', borderBottom: '1px solid #eee' }}>
                    {participant.name} {participant.connected ? '🟢' : '🔴'}
                  </div>
                ))}
              </div>
              <button
                onClick={startQuiz}
                disabled={participants.filter(p => p.role === 'student').length === 0}
                style={{
                  marginTop: '10px',
                  padding: '10px 20px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Начать викторину
              </button>
            </div>
          )}

          {quizStatus === 'in-progress' && currentQuestion && (
            <div style={{ marginBottom: '20px' }}>
              <h3>Вопрос {questionNumber} из {totalQuestions}</h3>
              <div style={{ padding: '20px', border: '2px solid #007bff', borderRadius: '10px', marginBottom: '20px' }}>
                <h4>{currentQuestion.text}</h4>
                <div style={{ marginTop: '15px' }}>
                  {currentQuestion.options.map((option: string, index: number) => (
                    <div key={index} style={{ margin: '10px 0', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
                      {String.fromCharCode(65 + index)}. {option}
                    </div>
                  ))}
                </div>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <h4>Ответы студентов:</h4>
                <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ddd', padding: '10px' }}>
                  {answers.map((answer, index) => (
                    <div key={index} style={{ 
                      padding: '5px', 
                      borderBottom: '1px solid #eee',
                      color: answer.isCorrect ? 'green' : 'red'
                    }}>
                      {answer.studentName}: {String.fromCharCode(65 + answer.answer)} 
                      {answer.isCorrect ? ' ✅' : ' ❌'} ({answer.points} баллов)
                    </div>
                  ))}
                </div>
              </div>
              
              <button
                onClick={nextQuestion}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#ffc107',
                  color: 'black',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                {questionNumber >= totalQuestions ? 'Завершить викторину' : 'Следующий вопрос'}
              </button>
            </div>
          )}

          {quizStatus === 'finished' && (
            <div style={{ marginBottom: '20px' }}>
              <h3>Результаты викторины</h3>
              <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
                {leaderboard.map((student, index) => (
                  <div key={student.id} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '10px',
                    backgroundColor: index < 3 ? '#fff3cd' : '#f8f9fa',
                    borderBottom: '1px solid #eee'
                  }}>
                    <span>
                      {index + 1}. {student.name}
                    </span>
                    <span style={{ fontWeight: 'bold' }}>
                      {student.score} баллов
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={resetQuiz}
                style={{
                  marginTop: '15px',
                  padding: '10px 20px',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Создать новую викторину
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;
