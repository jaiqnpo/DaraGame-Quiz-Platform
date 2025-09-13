// Простой скрипт для тестирования API
const API_BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Тестирование API викторин...\n');

  try {
    // 1. Получить список викторин
    console.log('1. Получение списка викторин...');
    const quizzesResponse = await fetch(`${API_BASE_URL}/quizzes`);
    const quizzesData = await quizzesResponse.json();
    console.log('✅ Список викторин:', JSON.stringify(quizzesData, null, 2));
    console.log('');

    // 2. Получить конкретную викторину
    console.log('2. Получение викторины с ID "1"...');
    const quizResponse = await fetch(`${API_BASE_URL}/quizzes/1`);
    const quizData = await quizResponse.json();
    console.log('✅ Викторина:', JSON.stringify(quizData, null, 2));
    console.log('');

    // 3. Отправить ответы
    console.log('3. Отправка ответов...');
    const submitResponse = await fetch(`${API_BASE_URL}/quizzes/1/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        studentName: 'Тестовый Студент',
        answers: [
          { questionId: 1, answer: 1 }, // Правильный ответ
          { questionId: 2, answer: 1 }  // Правильный ответ
        ]
      })
    });
    const submitData = await submitResponse.json();
    console.log('✅ Результат отправки:', JSON.stringify(submitData, null, 2));
    console.log('');

    // 4. Получить результаты
    console.log('4. Получение результатов викторины...');
    const resultsResponse = await fetch(`${API_BASE_URL}/quizzes/1/results`);
    const resultsData = await resultsResponse.json();
    console.log('✅ Результаты:', JSON.stringify(resultsData, null, 2));
    console.log('');

    console.log('🎉 Все тесты прошли успешно!');

  } catch (error) {
    console.error('❌ Ошибка при тестировании:', error.message);
  }
}

// Запуск тестов
testAPI();
