import React, { useState, useEffect } from 'react';
import { QuizListItem } from '../types';
import apiService from '../services/api';
import { theme } from '../styles/theme';
import KahootButton from '../components/KahootButton';
import QuizCard from '../components/QuizCard';

const HomeScreen: React.FC = () => {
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
        padding: theme.spacing.xxxl,
        textAlign: 'center',
        background: theme.gradients.purple,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          background: theme.colors.surface,
          padding: theme.spacing.xxxl,
          borderRadius: theme.borderRadius.xxl,
          boxShadow: theme.shadows.xl,
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: `4px solid ${theme.colors.purple}`,
            borderTop: `4px solid transparent`,
            borderRadius: theme.borderRadius.round,
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }}></div>
          <h2 style={{
            fontSize: theme.typography.fontSize.xxl,
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.textPrimary,
            margin: 0,
            marginBottom: theme.spacing.md
          }}>
            Загрузка викторин...
          </h2>
          <p style={{
            fontSize: theme.typography.fontSize.lg,
            color: theme.colors.textSecondary,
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
        padding: theme.spacing.xxxl,
        textAlign: 'center',
        background: theme.gradients.red,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          background: theme.colors.surface,
          padding: theme.spacing.xxxl,
          borderRadius: theme.borderRadius.xxl,
          boxShadow: theme.shadows.xl,
          maxWidth: '500px',
          width: '100%'
        }}>
          <div style={{
            fontSize: '60px',
            marginBottom: theme.spacing.lg
          }}>
            ⚠️
          </div>
          <h2 style={{
            fontSize: theme.typography.fontSize.xxl,
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.error,
            margin: 0,
            marginBottom: theme.spacing.md
          }}>
            Ошибка подключения
          </h2>
          <p style={{
            fontSize: theme.typography.fontSize.lg,
            color: theme.colors.textSecondary,
            margin: 0,
            marginBottom: theme.spacing.xl
          }}>
            {error}
          </p>
          <KahootButton
            variant="primary"
            size="lg"
            onClick={loadQuizzes}
          >
            🔄 Попробовать снова
          </KahootButton>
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
      background: theme.gradients.purple,
      padding: theme.spacing.xl
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: theme.spacing.xxxl
      }}>
        <h1 style={{
          fontSize: theme.typography.fontSize.xxxl,
          fontWeight: theme.typography.fontWeight.extrabold,
          color: theme.colors.textLight,
          margin: 0,
          marginBottom: theme.spacing.md,
          textShadow: theme.shadows.glow
        }}>
          🎯 DaraGame Quiz Platform
        </h1>
        <p style={{
          fontSize: theme.typography.fontSize.xl,
          color: theme.colors.textLight,
          margin: 0,
          opacity: 0.9
        }}>
          Интерактивная платформа для проведения викторин в реальном времени
        </p>
      </div>
      
      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: theme.spacing.xl,
        marginBottom: theme.spacing.xxxl,
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <KahootButton
          href="/teacher"
          variant="primary"
          size="xl"
        >
          👨‍🏫 Панель учителя
        </KahootButton>
        <KahootButton
          href="/quiz/join"
          variant="success"
          size="xl"
        >
          👨‍🎓 Присоединиться к викторине
        </KahootButton>
      </div>
      
      {/* Quizzes Section */}
      <div style={{
        background: theme.colors.surface,
        borderRadius: theme.borderRadius.xxl,
        padding: theme.spacing.xxxl,
        boxShadow: theme.shadows.xl,
        marginBottom: theme.spacing.xxxl
      }}>
        <h2 style={{
          fontSize: theme.typography.fontSize.xxl,
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.textPrimary,
          margin: 0,
          marginBottom: theme.spacing.xl,
          textAlign: 'center'
        }}>
          🎮 Доступные викторины
        </h2>
        
        {quizzes.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: theme.spacing.xxxl,
            color: theme.colors.textSecondary
          }}>
            <div style={{ fontSize: '60px', marginBottom: theme.spacing.lg }}>📚</div>
            <p style={{ fontSize: theme.typography.fontSize.lg, margin: 0 }}>
              Викторины не найдены
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: theme.spacing.xl
          }}>
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                onJoin={handleJoinQuiz}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Instructions */}
      <div style={{
        background: theme.colors.surface,
        borderRadius: theme.borderRadius.xxl,
        padding: theme.spacing.xxxl,
        boxShadow: theme.shadows.xl
      }}>
        <h3 style={{
          fontSize: theme.typography.fontSize.xxl,
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.textPrimary,
          margin: 0,
          marginBottom: theme.spacing.xl,
          textAlign: 'center'
        }}>
          📖 Как использовать
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: theme.spacing.xl
        }}>
          <div style={{
            background: theme.gradients.blue,
            color: theme.colors.textLight,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.xl,
            boxShadow: theme.shadows.md
          }}>
            <h4 style={{
              fontSize: theme.typography.fontSize.lg,
              fontWeight: theme.typography.fontWeight.bold,
              margin: 0,
              marginBottom: theme.spacing.md
            }}>
              👨‍🏫 Для учителей:
            </h4>
            <ol style={{
              paddingLeft: theme.spacing.lg,
              margin: 0,
              fontSize: theme.typography.fontSize.md,
              lineHeight: 1.6
            }}>
              <li>Перейдите в "Панель учителя"</li>
              <li>Выберите викторину и введите ваше имя</li>
              <li>Создайте комнату и поделитесь ID с учениками</li>
              <li>Начните викторину, когда все присоединятся</li>
            </ol>
          </div>
          <div style={{
            background: theme.gradients.green,
            color: theme.colors.textLight,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.xl,
            boxShadow: theme.shadows.md
          }}>
            <h4 style={{
              fontSize: theme.typography.fontSize.lg,
              fontWeight: theme.typography.fontWeight.bold,
              margin: 0,
              marginBottom: theme.spacing.md
            }}>
              👨‍🎓 Для студентов:
            </h4>
            <ol style={{
              paddingLeft: theme.spacing.lg,
              margin: 0,
              fontSize: theme.typography.fontSize.md,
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

export default HomeScreen;
