import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  connect() {
    if (this.socket?.connected) return this.socket;
    
    this.socket = io('http://localhost:5000', {
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('🔌 Подключен к серверу WebSocket');
    });

    this.socket.on('disconnect', () => {
      console.log('🔌 Отключен от сервера WebSocket');
    });

    this.socket.on('error', (error) => {
      console.error('❌ Ошибка WebSocket:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Создать комнату (учитель)
  createRoom(quizId: string, teacherName: string) {
    if (!this.socket) this.connect();
    this.socket?.emit('create-room', { quizId, teacherName });
  }

  // Присоединиться к комнате (студент)
  joinRoom(roomId: string, studentName: string) {
    if (!this.socket) this.connect();
    this.socket?.emit('join-room', { roomId, studentName });
  }

  // Начать викторину (учитель)
  startQuiz() {
    this.socket?.emit('start-quiz');
  }

  // Отправить ответ (студент)
  submitAnswer(answer: number, timeSpent: number) {
    this.socket?.emit('submit-answer', { answer, timeSpent });
  }

  // Следующий вопрос (учитель)
  nextQuestion() {
    this.socket?.emit('next-question');
  }

  // Подписаться на события
  on(event: string, callback: Function) {
    if (!this.socket) this.connect();
    
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    
    this.listeners.get(event)?.push(callback);
    this.socket?.on(event, callback);
  }

  // Отписаться от событий
  off(event: string, callback?: Function) {
    if (callback) {
      const listeners = this.listeners.get(event);
      if (listeners) {
        const index = listeners.indexOf(callback);
        if (index > -1) {
          listeners.splice(index, 1);
        }
      }
      this.socket?.off(event, callback);
    } else {
      this.socket?.off(event);
      this.listeners.delete(event);
    }
  }

  // Получить статус подключения
  isConnected() {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();
export default socketService;
