import React, { useState, useEffect } from 'react';
import { QuizListItem } from '../types';
import apiService from '../services/api';
import Modal from '../components/Modal';
import DaraLogo from '../components/DaraLogo';
import KahootButton from '../components/KahootButton';
import CodeInput from '../components/CodeInput';
import ProfileScreen from './ProfileScreen';
import WaitingScreen from './WaitingScreen';
import QuestionScreen from './QuestionScreen';
import ResultsScreen from './ResultsScreen';

const HomeScreen: React.FC = () => {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  
  // Navigation state
  const [currentScreen, setCurrentScreen] = useState<'home' | 'profile' | 'waiting' | 'question' | 'results'>('home');
  const [userName, setUserName] = useState('');
  const [quizCode, setQuizCode] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [participants, setParticipants] = useState<Array<{id: string, name: string, isConnected: boolean}>>([]);
  const [timeLeft, setTimeLeft] = useState(20);

  // Sample quiz data
  const sampleQuiz = {
    id: 'sample-quiz',
    title: 'Тестовая викторина',
    questions: [
      {
        id: 'q1',
        text: 'Inches better raw-steak lived animagus portkey potion. Diddykins spider aurors you-know-who the requirement erised chocolate gringotts of. Come many floo the?',
        options: ['Готов', 'Готов', 'Готов', 'Готов'],
        correctAnswer: 0,
        timeLimit: 20
      },
      {
        id: 'q2',
        text: 'Какой язык программирования используется для создания веб-сайтов?',
        options: ['JavaScript', 'Python', 'Java', 'C++'],
        correctAnswer: 0,
        timeLimit: 20
      }
    ]
  };

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Загружаем викторины...');
      const response = await apiService.getQuizzes();
      console.log('Ответ от API:', response);
      
      if (response.success && response.data) {
        setQuizzes(response.data);
        console.log('Викторины загружены:', response.data);
      } else {
        setError(response.error || 'Ошибка загрузки викторин');
        console.error('Ошибка API:', response.error);
      }
    } catch (err) {
      setError('Ошибка подключения к серверу');
      console.error('Error loading quizzes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinQuiz = (code: string) => {
    console.log('Присоединяемся к викторине с кодом:', code);
    setQuizCode(code);
    setCurrentScreen('profile');
  };

  const handleCreateQuiz = () => {
    console.log('Создаем новую викторину');
    window.location.href = '/teacher';
  };

  const handleProfileReady = (name: string) => {
    setUserName(name);
    setParticipants([{ id: '1', name, isConnected: true }]);
    setCurrentScreen('waiting');
  };

  const handleStartQuiz = () => {
    setCurrentQuestion(0);
    setTimeLeft(sampleQuiz.questions[0].timeLimit || 20);
    setCurrentScreen('question');
  };

  const handleAnswer = (answerIndex: number) => {
    console.log('Ответ выбран:', answerIndex);
    // Здесь будет логика обработки ответа
  };

  const handleNextQuestion = () => {
    if (currentQuestion < sampleQuiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(sampleQuiz.questions[currentQuestion + 1].timeLimit || 20);
    } else {
      // Викторина завершена
      setCurrentScreen('results');
    }
  };

  const handlePlayAgain = () => {
    setCurrentScreen('home');
    setUserName('');
    setQuizCode('');
    setCurrentQuestion(0);
    setParticipants([]);
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setUserName('');
    setQuizCode('');
    setCurrentQuestion(0);
    setParticipants([]);
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #7B2CBF 0%, #1E90FF 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid #7B2CBF',
            borderTop: '4px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#2C2C2C',
            margin: 0
          }}>
            Загрузка...
          </h2>
        </div>
      </div>
    );
  }

  // Render different screens based on current state
  if (currentScreen === 'profile') {
    return <ProfileScreen onReady={handleProfileReady} onBack={handleBackToHome} />;
  }

  if (currentScreen === 'waiting') {
    return (
      <WaitingScreen
        quizCode={quizCode}
        participants={participants}
        onStart={handleStartQuiz}
        onBack={handleBackToHome}
      />
    );
  }

  if (currentScreen === 'question') {
    return (
      <QuestionScreen
        question={sampleQuiz.questions[currentQuestion]}
        questionNumber={currentQuestion + 1}
        totalQuestions={sampleQuiz.questions.length}
        timeLeft={timeLeft}
        onAnswer={handleAnswer}
        onNext={handleNextQuestion}
      />
    );
  }

  if (currentScreen === 'results') {
    const results = [
      {
        participant: { id: '1', name: userName, score: 1000 },
        position: 1,
        score: 1000,
        accuracy: 85
      }
    ];
    
    return (
      <ResultsScreen
        results={results}
        totalQuestions={sampleQuiz.questions.length}
        onPlayAgain={handlePlayAgain}
        onBack={handleBackToHome}
      />
    );
  }

  // Home screen
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #7B2CBF 0%, #1E90FF 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* Main Modal */}
      <div style={{
        background: 'linear-gradient(180deg, #7B2CBF 0%, #1E90FF 100%)',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '400px',
        width: '100%',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
        position: 'relative'
      }}>
        {/* Header Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px'
        }}>
          {/* Language Selector */}
          <button style={{
            background: 'white',
            border: '1px solid white',
            borderRadius: '12px',
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#2C2C2C',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <span>🌐</span>
            RU
          </button>

          {/* My Quiz Button */}
          <button 
            onClick={handleCreateQuiz}
            style={{
              background: 'white',
              border: '1px solid white',
              borderRadius: '12px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#2C2C2C',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <span>+</span>
            Свой квиз
          </button>
        </div>

        {/* Logo */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '32px'
        }}>
          <DaraLogo size="lg" />
        </div>

        {/* Description Text */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
          color: 'white'
        }}>
          <h1 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            margin: '0 0 8px 0',
            lineHeight: 1.2
          }}>
            ИИ-платформа для викторин в школах
          </h1>
          <p style={{
            fontSize: '16px',
            margin: '0 0 8px 0',
            opacity: 0.9,
            lineHeight: 1.4
          }}>
            Создавайте увлекательные викторины и
          </p>
          <p style={{
            fontSize: '16px',
            margin: '0 0 16px 0',
            opacity: 0.9,
            lineHeight: 1.4
          }}>
            живые соревнования в стиле Kahoot
          </p>
          <button style={{
            background: 'transparent',
            border: 'none',
            color: 'white',
            fontSize: '16px',
            fontWeight: '500',
            textDecoration: 'underline',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            margin: '0 auto'
          }}>
            Подробнее →
          </button>
        </div>

        {/* Code Input */}
        <CodeInput
          onSubmit={handleJoinQuiz}
          placeholder="Введи код"
          maxLength={6}
        />

        {/* Available Quizzes */}
        {quizzes.length > 0 && (
          <div style={{
            marginTop: '32px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{
              color: 'white',
              fontSize: '16px',
              fontWeight: 'bold',
              margin: '0 0 16px 0',
              textAlign: 'center'
            }}>
              Доступные викторины
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {quizzes.slice(0, 3).map((quiz) => (
                <button
                  key={quiz.id}
                  onClick={() => handleJoinQuiz(quiz.id)}
                  style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
                    {quiz.title}
                  </div>
                  <div style={{ opacity: 0.8, fontSize: '12px' }}>
                    ID: {quiz.id} • {quiz.questions?.length || 0} вопросов
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Join Quiz Modal */}
      <Modal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
      >
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            margin: '0 0 32px 0'
          }}>
            Присоединиться к викторине
          </h2>
          <CodeInput
            onSubmit={(code) => {
              handleJoinQuiz(code);
              setShowJoinModal(false);
            }}
            placeholder="Введите код викторины"
            maxLength={6}
          />
        </div>
      </Modal>

      {/* Create Quiz Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      >
        <div style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            margin: '0 0 32px 0'
          }}>
            Создать викторину
          </h2>
          <KahootButton
            onClick={handleCreateQuiz}
            variant="success"
            size="lg"
            fullWidth
          >
            Перейти к созданию
          </KahootButton>
        </div>
      </Modal>
    </div>
  );
};

export default HomeScreen;