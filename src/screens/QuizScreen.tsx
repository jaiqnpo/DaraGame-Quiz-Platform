import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import socketService from '../services/socketService';

const QuizScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [studentName, setStudentName] = useState<string>('');
  const [roomId, setRoomId] = useState<string>('');
  const [isJoined, setIsJoined] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<any>(null);
  const [questionNumber, setQuestionNumber] = useState<number>(0);
  const [totalQuestions, setTotalQuestions] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState<boolean>(false);
  const [quizStatus, setQuizStatus] = useState<'waiting' | 'in-progress' | 'finished'>('waiting');
  const [score, setScore] = useState<number>(0);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    setupSocketListeners();
    
    return () => {
      socketService.disconnect();
    };
  }, []);

  const setupSocketListeners = () => {
    socketService.on('quiz-started', (data) => {
      setCurrentQuestion(data.question);
      setQuestionNumber(data.questionNumber);
      setTotalQuestions(data.totalQuestions);
      setQuizStatus('in-progress');
      setTimeLeft(data.question.timeLimit);
      setAnswerSubmitted(false);
      setSelectedAnswer(null);
    });

    socketService.on('next-question', (data) => {
      setCurrentQuestion(data.question);
      setQuestionNumber(data.questionNumber);
      setTimeLeft(data.question.timeLimit);
      setAnswerSubmitted(false);
      setSelectedAnswer(null);
    });

    socketService.on('quiz-finished', (data) => {
      setQuizStatus('finished');
      setLeaderboard(data.leaderboard);
    });

    socketService.on('error', (error) => {
      setError(error.message);
    });
  };

  const joinRoom = () => {
    if (!roomId || !studentName) {
      setError('Введите ID комнаты и ваше имя');
      return;
    }
    
    setError('');
    socketService.joinRoom(roomId, studentName);
    setIsJoined(true);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) {
      setError('Выберите ответ');
      return;
    }
    
    const timeSpent = currentQuestion.timeLimit - timeLeft;
    socketService.submitAnswer(selectedAnswer, timeSpent);
    setAnswerSubmitted(true);
    setError('');
  };

  // Таймер для вопроса
  useEffect(() => {
    if (timeLeft > 0 && quizStatus === 'in-progress' && !answerSubmitted) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !answerSubmitted && selectedAnswer !== null) {
      // Автоматически отправить ответ при истечении времени
      submitAnswer();
    }
  }, [timeLeft, quizStatus, answerSubmitted, selectedAnswer]);

  if (!isJoined) {
    return (
      <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
        <h1>Присоединиться к викторине</h1>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            ID комнаты:
            <input
              type="text"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              style={{ marginLeft: '10px', padding: '8px', width: '200px' }}
              placeholder="Введите ID комнаты"
            />
          </label>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>
            Ваше имя:
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              style={{ marginLeft: '10px', padding: '8px', width: '200px' }}
              placeholder="Введите ваше имя"
            />
          </label>
        </div>
        
        {error && (
          <div style={{ color: 'red', marginBottom: '15px' }}>
            {error}
          </div>
        )}
        
        <button
          onClick={joinRoom}
          disabled={!roomId || !studentName}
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
          Присоединиться
        </button>
      </div>
    );
  }

  if (quizStatus === 'waiting') {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Ожидание начала викторины</h1>
        <p>Учитель скоро начнет викторину...</p>
        <div style={{ marginTop: '20px' }}>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            border: '5px solid #f3f3f3',
            borderTop: '5px solid #007bff',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto'
          }}></div>
        </div>
      </div>
    );
  }

  if (quizStatus === 'finished') {
    const studentRank = leaderboard.findIndex(s => s.name === studentName) + 1;
    
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <h1>Викторина завершена!</h1>
        
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2>Ваш результат</h2>
          <div style={{ fontSize: '24px', margin: '20px 0' }}>
            {studentRank}. место
          </div>
          <div style={{ fontSize: '18px', color: '#666' }}>
            {score} баллов
          </div>
        </div>
        
        <div>
          <h3>Таблица лидеров</h3>
          <div style={{ border: '1px solid #ddd', borderRadius: '5px' }}>
            {leaderboard.map((student, index) => (
              <div key={student.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '15px',
                backgroundColor: student.name === studentName ? '#e3f2fd' : 
                                index < 3 ? '#fff3cd' : '#f8f9fa',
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
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Вопрос {questionNumber} из {totalQuestions}</h2>
        <div style={{ 
          fontSize: '18px', 
          fontWeight: 'bold',
          color: timeLeft < 10 ? 'red' : 'black'
        }}>
          ⏰ {timeLeft}с
        </div>
      </div>
      
      <div style={{ 
        padding: '30px', 
        border: '2px solid #007bff', 
        borderRadius: '15px', 
        marginBottom: '30px',
        backgroundColor: '#f8f9fa'
      }}>
        <h3 style={{ fontSize: '24px', marginBottom: '30px' }}>
          {currentQuestion?.text}
        </h3>
        
        <div style={{ display: 'grid', gap: '15px' }}>
          {currentQuestion?.options.map((option: string, index: number) => (
            <button
              key={index}
              onClick={() => !answerSubmitted && setSelectedAnswer(index)}
              disabled={answerSubmitted}
              style={{
                padding: '15px 20px',
                border: '2px solid #ddd',
                borderRadius: '10px',
                backgroundColor: selectedAnswer === index ? '#007bff' : 'white',
                color: selectedAnswer === index ? 'white' : 'black',
                cursor: answerSubmitted ? 'not-allowed' : 'pointer',
                fontSize: '16px',
                textAlign: 'left',
                transition: 'all 0.2s'
              }}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>
      </div>
      
      {error && (
        <div style={{ color: 'red', marginBottom: '15px', textAlign: 'center' }}>
          {error}
        </div>
      )}
      
      {!answerSubmitted ? (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={submitAnswer}
            disabled={selectedAnswer === null}
            style={{
              padding: '15px 30px',
              backgroundColor: selectedAnswer !== null ? '#28a745' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              cursor: selectedAnswer !== null ? 'pointer' : 'not-allowed',
              fontSize: '18px',
              fontWeight: 'bold'
            }}
          >
            Отправить ответ
          </button>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#d4edda', borderRadius: '10px' }}>
          <h3 style={{ color: '#155724' }}>Ответ отправлен!</h3>
          <p>Ожидайте следующего вопроса...</p>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
