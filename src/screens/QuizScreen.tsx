import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import socketService from '../services/socketService';
import { theme } from '../styles/theme';
import KahootButton from '../components/KahootButton';
import AnswerButton from '../components/AnswerButton';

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
      <div style={{
        minHeight: '100vh',
        background: theme.gradients.purple,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl
      }}>
        <div style={{
          background: theme.colors.surface,
          borderRadius: theme.borderRadius.xxl,
          padding: theme.spacing.xxxl,
          boxShadow: theme.shadows.xl,
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '80px',
            marginBottom: theme.spacing.lg
          }}>
            🎯
          </div>
          
          <h1 style={{
            fontSize: theme.typography.fontSize.xxxl,
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.textPrimary,
            margin: 0,
            marginBottom: theme.spacing.lg
          }}>
            Присоединиться к викторине
          </h1>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: theme.spacing.lg,
            marginBottom: theme.spacing.xl
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.medium,
                color: theme.colors.textPrimary,
                marginBottom: theme.spacing.sm,
                textAlign: 'left'
              }}>
                🏠 ID комнаты:
              </label>
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                style={{
                  width: '100%',
                  padding: theme.spacing.md,
                  fontSize: theme.typography.fontSize.lg,
                  border: `2px solid ${theme.colors.purple}`,
                  borderRadius: theme.borderRadius.lg,
                  outline: 'none',
                  transition: `all ${theme.animations.duration.normal} ${theme.animations.easing.easeInOut}`
                }}
                placeholder="Введите ID комнаты"
                onFocus={(e) => {
                  e.target.style.borderColor = theme.colors.blue;
                  e.target.style.boxShadow = theme.shadows.glow;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.colors.purple;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <div>
              <label style={{
                display: 'block',
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.medium,
                color: theme.colors.textPrimary,
                marginBottom: theme.spacing.sm,
                textAlign: 'left'
              }}>
                👤 Ваше имя:
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                style={{
                  width: '100%',
                  padding: theme.spacing.md,
                  fontSize: theme.typography.fontSize.lg,
                  border: `2px solid ${theme.colors.purple}`,
                  borderRadius: theme.borderRadius.lg,
                  outline: 'none',
                  transition: `all ${theme.animations.duration.normal} ${theme.animations.easing.easeInOut}`
                }}
                placeholder="Введите ваше имя"
                onFocus={(e) => {
                  e.target.style.borderColor = theme.colors.blue;
                  e.target.style.boxShadow = theme.shadows.glow;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.colors.purple;
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>
          
          {error && (
            <div style={{
              background: theme.gradients.red,
              color: theme.colors.textLight,
              padding: theme.spacing.md,
              borderRadius: theme.borderRadius.lg,
              marginBottom: theme.spacing.lg,
              fontSize: theme.typography.fontSize.md,
              fontWeight: theme.typography.fontWeight.medium
            }}>
              ⚠️ {error}
            </div>
          )}
          
          <KahootButton
            onClick={joinRoom}
            disabled={!roomId || !studentName}
            variant="primary"
            size="xl"
          >
            🚀 Присоединиться к игре
          </KahootButton>
        </div>
      </div>
    );
  }

  if (quizStatus === 'waiting') {
    return (
      <div style={{
        minHeight: '100vh',
        background: theme.gradients.blue,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl
      }}>
        <div style={{
          background: theme.colors.surface,
          borderRadius: theme.borderRadius.xxl,
          padding: theme.spacing.xxxl,
          boxShadow: theme.shadows.xl,
          maxWidth: '600px',
          width: '100%',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '100px',
            marginBottom: theme.spacing.lg,
            animation: 'pulse 2s infinite'
          }}>
            ⏳
          </div>
          
          <h1 style={{
            fontSize: theme.typography.fontSize.xxxl,
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.textPrimary,
            margin: 0,
            marginBottom: theme.spacing.md
          }}>
            Ожидание начала викторины
          </h1>
          
          <p style={{
            fontSize: theme.typography.fontSize.xl,
            color: theme.colors.textSecondary,
            margin: 0,
            marginBottom: theme.spacing.xl
          }}>
            Учитель скоро начнет викторину...
          </p>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: theme.spacing.md,
            marginBottom: theme.spacing.lg
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              border: `4px solid ${theme.colors.blue}`,
              borderTop: `4px solid transparent`,
              borderRadius: theme.borderRadius.round,
              animation: 'spin 1s linear infinite'
            }}></div>
            <span style={{
              fontSize: theme.typography.fontSize.lg,
              color: theme.colors.textSecondary
            }}>
              Подготовка к игре...
            </span>
          </div>
          
          <div style={{
            background: theme.gradients.purple,
            color: theme.colors.textLight,
            padding: theme.spacing.lg,
            borderRadius: theme.borderRadius.lg,
            fontSize: theme.typography.fontSize.md
          }}>
            🎮 Готовы к увлекательной викторине!
          </div>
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
    <div style={{
      minHeight: '100vh',
      background: theme.gradients.purple,
      padding: theme.spacing.xl
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
        background: theme.colors.surface,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.xl,
        boxShadow: theme.shadows.lg
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.md
        }}>
          <div style={{
            background: theme.gradients.blue,
            color: theme.colors.textLight,
            padding: `${theme.spacing.sm} ${theme.spacing.md}`,
            borderRadius: theme.borderRadius.lg,
            fontSize: theme.typography.fontSize.lg,
            fontWeight: theme.typography.fontWeight.bold
          }}>
            Вопрос {questionNumber} из {totalQuestions}
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: theme.spacing.sm,
          background: timeLeft < 10 ? theme.gradients.red : theme.gradients.green,
          color: theme.colors.textLight,
          padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
          borderRadius: theme.borderRadius.lg,
          fontSize: theme.typography.fontSize.xl,
          fontWeight: theme.typography.fontWeight.bold,
          animation: timeLeft < 10 ? 'pulse 1s infinite' : 'none'
        }}>
          ⏰ {timeLeft}с
        </div>
      </div>
      
      {/* Question Card */}
      <div style={{
        background: theme.colors.surface,
        borderRadius: theme.borderRadius.xxl,
        padding: theme.spacing.xxxl,
        boxShadow: theme.shadows.xl,
        marginBottom: theme.spacing.xl,
        border: `4px solid ${theme.colors.purple}`
      }}>
        <h3 style={{
          fontSize: theme.typography.fontSize.xxxl,
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.textPrimary,
          margin: 0,
          marginBottom: theme.spacing.xxxl,
          textAlign: 'center',
          lineHeight: 1.4
        }}>
          {currentQuestion?.text}
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: theme.spacing.lg
        }}>
          {currentQuestion?.options.map((option: string, index: number) => (
            <AnswerButton
              key={index}
              option={option}
              index={index}
              isSelected={selectedAnswer === index}
              isSubmitted={answerSubmitted}
              onClick={() => !answerSubmitted && setSelectedAnswer(index)}
              disabled={answerSubmitted}
            />
          ))}
        </div>
      </div>
      
      {/* Error Message */}
      {error && (
        <div style={{
          background: theme.gradients.red,
          color: theme.colors.textLight,
          padding: theme.spacing.lg,
          borderRadius: theme.borderRadius.lg,
          marginBottom: theme.spacing.lg,
          textAlign: 'center',
          fontSize: theme.typography.fontSize.lg,
          fontWeight: theme.typography.fontWeight.medium
        }}>
          ⚠️ {error}
        </div>
      )}
      
      {/* Submit Button or Status */}
      {!answerSubmitted ? (
        <div style={{ textAlign: 'center' }}>
          <KahootButton
            onClick={submitAnswer}
            disabled={selectedAnswer === null}
            variant={selectedAnswer !== null ? 'success' : 'secondary'}
            size="xl"
          >
            {selectedAnswer !== null ? '🚀 Отправить ответ' : 'Выберите ответ'}
          </KahootButton>
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          background: theme.gradients.green,
          color: theme.colors.textLight,
          padding: theme.spacing.xl,
          borderRadius: theme.borderRadius.xl,
          boxShadow: theme.shadows.lg
        }}>
          <div style={{
            fontSize: '60px',
            marginBottom: theme.spacing.md
          }}>
            ✅
          </div>
          <h3 style={{
            fontSize: theme.typography.fontSize.xxl,
            fontWeight: theme.typography.fontWeight.bold,
            margin: 0,
            marginBottom: theme.spacing.sm
          }}>
            Ответ отправлен!
          </h3>
          <p style={{
            fontSize: theme.typography.fontSize.lg,
            margin: 0,
            opacity: 0.9
          }}>
            Ожидайте следующего вопроса...
          </p>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
