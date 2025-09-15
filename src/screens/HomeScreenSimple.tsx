import React, { useState, useEffect } from 'react';
import { QuizListItem } from '../types';
import apiService from '../services/api';

const HomeScreenSimple: React.FC = () => {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
          maxWidth: '500px',
          width: '100%'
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
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#2C2C2C',
            margin: 0,
            marginBottom: '16px'
          }}>
            Загрузка викторин...
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#6C757D',
            margin: 0
          }}>
            Подключение к серверу...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        padding: '40px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            fontSize: '60px',
            marginBottom: '20px'
          }}>
            ⚠️
          </div>
          <h2 style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#DC3545',
            margin: 0,
            marginBottom: '16px'
          }}>
            Ошибка подключения
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#6C757D',
            margin: 0,
            marginBottom: '32px'
          }}>
            {error}
          </p>
          <button
            onClick={loadQuizzes}
            style={{
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
            }}
          >
            🔄 Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  const handleJoinQuiz = (quizId: string) => {
    window.location.href = `/quiz/${quizId}`;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
      padding: '32px'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '64px'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: '800',
          color: 'white',
          margin: 0,
          marginBottom: '16px',
          textShadow: '0 0 20px rgba(123, 44, 191, 0.3)'
        }}>
          🎯 DaraGame Quiz Platform
        </h1>
        <p style={{
          fontSize: '24px',
          color: 'white',
          margin: 0,
          opacity: 0.9
        }}>
          Интерактивная платформа для проведения викторин в реальном времени
        </p>
      </div>
      
      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '32px',
        marginBottom: '64px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <a
          href="/teacher"
          style={{
            padding: '20px 40px',
            background: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '16px',
            fontSize: '20px',
            fontWeight: 'bold',
            display: 'inline-block',
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease'
          }}
        >
          👨‍🏫 Панель учителя
        </a>
        <a
          href="/quiz/join"
          style={{
            padding: '20px 40px',
            background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '16px',
            fontSize: '20px',
            fontWeight: 'bold',
            display: 'inline-block',
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease'
          }}
        >
          👨‍🎓 Присоединиться к викторине
        </a>
      </div>
      
      {/* Quizzes Section */}
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 16px 32px rgba(0,0,0,0.25)',
        marginBottom: '64px'
      }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#2C2C2C',
          margin: 0,
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          🎮 Доступные викторины
        </h2>
        
        {quizzes.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#6C757D'
          }}>
            <div style={{ fontSize: '60px', marginBottom: '20px' }}>📚</div>
            <p style={{ fontSize: '18px', margin: 0 }}>
              Викторины не найдены
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '32px'
          }}>
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '32px',
                  boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
                  border: '2px solid #7B2CBF',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 16px 32px rgba(0,0,0,0.25)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
                }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
                  color: 'white',
                  padding: '24px',
                  margin: '-32px -32px 24px -32px',
                  borderRadius: '20px 20px 0 0',
                  position: 'relative'
                }}>
                  <h3 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    margin: 0,
                    marginBottom: '8px'
                  }}>
                    {quiz.title}
                  </h3>
                  <p style={{
                    fontSize: '16px',
                    opacity: 0.9,
                    margin: 0
                  }}>
                    {quiz.description}
                  </p>
                </div>
                
                <div style={{
                  display: 'flex',
                  gap: '24px',
                  marginBottom: '24px',
                  flexWrap: 'wrap'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#6C757D'
                  }}>
                    <span style={{ fontSize: '18px' }}>❓</span>
                    <span>{quiz.questionCount || quiz.questions?.length || 0} вопросов</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#6C757D'
                  }}>
                    <span style={{ fontSize: '18px' }}>⭐</span>
                    <span>{quiz.totalPoints} баллов</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '14px',
                    color: '#6C757D'
                  }}>
                    <span style={{ fontSize: '18px' }}>⏱️</span>
                    <span>{Math.floor((quiz.timeLimit || 300) / 60)} мин</span>
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '16px'
                }}>
                  <button
                    onClick={() => handleJoinQuiz(quiz.id)}
                    style={{
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '16px',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    🎯 Присоединиться
                  </button>
                  <div style={{
                    background: '#F8F9FA',
                    color: '#6C757D',
                    padding: '4px 12px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: '500',
                    border: '1px solid #6C757D'
                  }}>
                    ID: {quiz.id}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Instructions */}
      <div style={{
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 16px 32px rgba(0,0,0,0.25)'
      }}>
        <h3 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#2C2C2C',
          margin: 0,
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          📖 Как использовать
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)',
            color: 'white',
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
          }}>
            <h4 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              margin: 0,
              marginBottom: '16px'
            }}>
              👨‍🏫 Для учителей:
            </h4>
            <ol style={{
              paddingLeft: '24px',
              margin: 0,
              fontSize: '16px',
              lineHeight: 1.6
            }}>
              <li>Перейдите в "Панель учителя"</li>
              <li>Выберите викторину и введите ваше имя</li>
              <li>Создайте комнату и поделитесь ID с учениками</li>
              <li>Начните викторину, когда все присоединятся</li>
            </ol>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
            color: 'white',
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
          }}>
            <h4 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              margin: 0,
              marginBottom: '16px'
            }}>
              👨‍🎓 Для студентов:
            </h4>
            <ol style={{
              paddingLeft: '24px',
              margin: 0,
              fontSize: '16px',
              lineHeight: 1.6
            }}>
              <li>Получите ID комнаты от учителя</li>
              <li>Перейдите в "Присоединиться к викторине"</li>
              <li>Введите ID комнаты и ваше имя</li>
              <li>Отвечайте на вопросы в реальном времени</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreenSimple;
