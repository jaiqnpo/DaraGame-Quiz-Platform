import { 
  Quiz, 
  QuizListItem, 
  QuizSubmission, 
  QuizResult, 
  ApiResponse, 
  CreateQuizRequest 
} from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Неизвестная ошибка'
      };
    }
  }

  // Получить список всех викторин
  async getQuizzes(): Promise<ApiResponse<QuizListItem[]>> {
    return this.request<QuizListItem[]>('/quizzes');
  }

  // Получить конкретную викторину по ID
  async getQuiz(id: string): Promise<ApiResponse<Quiz>> {
    return this.request<Quiz>(`/quizzes/${id}`);
  }

  // Отправить ответы на викторину
  async submitQuiz(id: string, submission: QuizSubmission): Promise<ApiResponse<QuizResult>> {
    return this.request<QuizResult>(`/quizzes/${id}/submit`, {
      method: 'POST',
      body: JSON.stringify(submission),
    });
  }

  // Получить результаты викторины
  async getQuizResults(id: string): Promise<ApiResponse<QuizResult[]>> {
    return this.request<QuizResult[]>(`/quizzes/${id}/results`);
  }

  // Создать новую викторину (для учителей)
  async createQuiz(quizData: CreateQuizRequest): Promise<ApiResponse<Quiz>> {
    return this.request<Quiz>('/quizzes', {
      method: 'POST',
      body: JSON.stringify(quizData),
    });
  }
}

export const apiService = new ApiService();
export default apiService;
