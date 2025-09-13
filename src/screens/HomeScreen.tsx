import React, { useState, useEffect } from 'react';
import { QuizListItem } from '../types';
import apiService from '../services/api';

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
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Загрузка викторин...</h2>
        <p>Подключение к серверу...</p>
        <p>Проверьте консоль браузера (F12) для отладки</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Ошибка подключения</h2>
        <p style={{ color: 'red' }}>{error}</p>
        <button onClick={loadQuizzes} style={{ 
          padding: '10px 20px', 
          marginTop: '10px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>
          Попробовать снова
        </button>
        <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
          <p>Убедитесь, что бэкенд запущен на http://localhost:5000</p>
          <p>Команда для запуска бэкенда: npm run server:dev</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>DaraGame Quiz Platform</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
        Интерактивная платформа для проведения викторин в реальном времени
      </p>
      
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
        <a 
          href="/teacher" 
          style={{
            padding: '15px 30px',
            backgroundColor: '#007bff',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          👨‍🏫 Панель учителя
        </a>
        <a 
          href="/quiz/join" 
          style={{
            padding: '15px 30px',
            backgroundColor: '#28a745',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            display: 'inline-block'
          }}
        >
          👨‍🎓 Присоединиться к викторине
        </a>
      </div>
      
      <h2>Доступные викторины</h2>
      
      {quizzes.length === 0 ? (
        <p>Викторины не найдены</p>
      ) : (
        <div style={{ display: 'grid', gap: '20px', marginTop: '20px' }}>
          {quizzes.map((quiz) => (
            <div key={quiz.id} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              backgroundColor: '#f9f9f9'
            }}>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <div style={{ display: 'flex', gap: '20px', marginTop: '10px', fontSize: '14px' }}>
                <span>Вопросов: {quiz.questionCount}</span>
                <span>Баллов: {quiz.totalPoints}</span>
                <span>Время: {Math.floor(quiz.timeLimit / 60)} мин</span>
              </div>
              <div style={{ marginTop: '15px' }}>
                <a 
                  href={`/quiz/${quiz.id}`}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    marginRight: '10px'
                  }}
                >
                  Присоединиться
                </a>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  ID: {quiz.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#e9ecef', borderRadius: '8px' }}>
        <h3>Как использовать</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '15px' }}>
          <div>
            <h4>Для учителей:</h4>
            <ol style={{ paddingLeft: '20px' }}>
              <li>Перейдите в "Панель учителя"</li>
              <li>Выберите викторину и введите ваше имя</li>
              <li>Создайте комнату и поделитесь ID с учениками</li>
              <li>Начните викторину, когда все присоединятся</li>
            </ol>
          </div>
          <div>
            <h4>Для студентов:</h4>
            <ol style={{ paddingLeft: '20px' }}>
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
