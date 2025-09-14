export interface QuizListItem {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  timeLimit?: number;
}

export interface QuizSession {
  id: string;
  quizId: string;
  participants: Participant[];
  currentQuestion?: Question;
  isActive: boolean;
  createdAt: string;
}

export interface Participant {
  id: string;
  name: string;
  score: number;
  answers: Answer[];
}

export interface Answer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeSpent: number;
}
