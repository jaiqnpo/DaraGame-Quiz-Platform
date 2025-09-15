export interface QuizListItem {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: string;
  updatedAt: string;
  questionCount?: number;
  totalPoints?: number;
  timeLimit?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  category?: string;
  author?: string;
  isPublic?: boolean;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  timeLimit?: number;
  points?: number;
  explanation?: string;
  image?: string;
  type?: 'multiple-choice' | 'true-false' | 'open-ended';
}

export interface QuizSession {
  id: string;
  quizId: string;
  participants: Participant[];
  currentQuestion?: Question;
  currentQuestionIndex?: number;
  isActive: boolean;
  isPaused: boolean;
  createdAt: string;
  startedAt?: string;
  endedAt?: string;
  settings: QuizSettings;
}

export interface Participant {
  id: string;
  name: string;
  score: number;
  answers: Answer[];
  isConnected: boolean;
  joinedAt: string;
  avatar?: string;
  streak?: number;
  rank?: number;
}

export interface Answer {
  questionId: string;
  selectedOption: number;
  isCorrect: boolean;
  timeSpent: number;
  points: number;
  submittedAt: string;
}

export interface QuizSettings {
  timePerQuestion: number;
  showCorrectAnswer: boolean;
  showLeaderboard: boolean;
  allowLateJoin: boolean;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  showProgress: boolean;
  musicEnabled: boolean;
  soundEffects: boolean;
}

export interface LeaderboardEntry {
  participant: Participant;
  position: number;
  score: number;
  streak: number;
  accuracy: number;
}

export interface GameState {
  phase: 'waiting' | 'question' | 'answer' | 'leaderboard' | 'finished';
  timeLeft: number;
  questionStartTime: number;
  totalQuestions: number;
  currentQuestionNumber: number;
}

export interface QuizResult {
  participant: Participant;
  totalScore: number;
  correctAnswers: number;
  totalQuestions: number;
  accuracy: number;
  timeSpent: number;
  rank: number;
  badges: string[];
}

export interface QuizStats {
  totalParticipants: number;
  averageScore: number;
  completionRate: number;
  averageTime: number;
  difficulty: number;
  mostMissedQuestion: number;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  role: 'teacher' | 'student' | 'admin';
  createdAt: string;
  lastActive: string;
  stats: UserStats;
}

export interface UserStats {
  quizzesCreated: number;
  quizzesParticipated: number;
  totalScore: number;
  averageScore: number;
  bestStreak: number;
  badges: string[];
  level: number;
  experience: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  action?: {
    text: string;
    url: string;
  };
}

export interface QuizTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: Question[];
  estimatedTime: number;
  tags: string[];
  isPublic: boolean;
  author: string;
  createdAt: string;
  downloads: number;
  rating: number;
}

export interface RoomSettings {
  maxParticipants: number;
  allowSpectators: boolean;
  requireApproval: boolean;
  password?: string;
  isPrivate: boolean;
  autoStart: boolean;
  autoEnd: boolean;
}

export interface ChatMessage {
  id: string;
  participantId: string;
  participantName: string;
  message: string;
  timestamp: string;
  type: 'message' | 'system' | 'announcement';
}

export interface QuizAnalytics {
  quizId: string;
  sessionId: string;
  totalParticipants: number;
  completionRate: number;
  averageScore: number;
  averageTime: number;
  questionStats: QuestionStats[];
  participantStats: ParticipantStats[];
  timeDistribution: TimeDistribution[];
  difficultyAnalysis: DifficultyAnalysis;
}

export interface QuestionStats {
  questionId: string;
  correctAnswers: number;
  totalAnswers: number;
  averageTime: number;
  difficulty: number;
  mostCommonAnswer: number;
  accuracy: number;
}

export interface ParticipantStats {
  participantId: string;
  score: number;
  accuracy: number;
  averageTime: number;
  streak: number;
  rank: number;
  improvement: number;
}

export interface TimeDistribution {
  timeRange: string;
  participantCount: number;
  averageScore: number;
}

export interface DifficultyAnalysis {
  easy: number;
  medium: number;
  hard: number;
  overall: number;
}