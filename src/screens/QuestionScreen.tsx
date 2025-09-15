import React, { useState, useEffect } from 'react';
import DaraLogo from '../components/DaraLogo';
import KahootButton from '../components/KahootButton';

interface QuestionScreenProps {
  question: {
    id: string;
    text: string;
    options: string[];
    correctAnswer: number;
    timeLimit?: number;
  };
  questionNumber: number;
  totalQuestions: number;
  timeLeft: number;
  onAnswer: (answerIndex: number) => void;
  onNext: () => void;
}

const QuestionScreen: React.FC<QuestionScreenProps> = ({
  question,
  questionNumber,
  totalQuestions,
  timeLeft,
  onAnswer,
  onNext
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  useEffect(() => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setShowCorrectAnswer(false);
  }, [question.id]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setIsAnswered(true);
    setShowCorrectAnswer(true);
    
    // Auto-advance after showing correct answer
    setTimeout(() => {
      onAnswer(answerIndex);
    }, 2000);
  };

  const getAnswerButtonStyle = (index: number) => {
    const baseStyle = {
      width: '100%',
      height: '60px',
      border: 'none',
      borderRadius: '16px',
      fontSize: '18px',
      fontWeight: 'bold',
      color: 'white',
      cursor: isAnswered ? 'default' : 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    };

    const colors = [
      'linear-gradient(135deg, #32CD32 0%, #228B22 100%)', // Green
      'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)', // Red
      'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)', // Yellow
      'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)'  // Blue
    ];

    let background = colors[index % colors.length];

    if (isAnswered) {
      if (index === question.correctAnswer) {
        background = 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)';
      } else if (selectedAnswer === index) {
        background = 'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)';
      } else {
        background = 'rgba(255, 255, 255, 0.3)';
      }
    }

    return {
      ...baseStyle,
      background,
      transform: selectedAnswer === index ? 'scale(1.05)' : 'scale(1)',
      boxShadow: selectedAnswer === index 
        ? '0 8px 16px rgba(0, 0, 0, 0.3)' 
        : '0 4px 8px rgba(0, 0, 0, 0.2)'
    };
  };

  const getProgressWidth = () => {
    return (timeLeft / (question.timeLimit || 20)) * 100;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #7B2CBF 0%, #1E90FF 100%)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top Header */}
      <div style={{
        background: 'rgba(0, 0, 0, 0.2)',
        padding: '12px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        fontSize: '16px',
        fontWeight: '500'
      }}>
        <span>Далее</span>
        <span>Готов</span>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '40px',
          maxWidth: '500px',
          width: '100%',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)',
          position: 'relative'
        }}>
          {/* Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px'
          }}>
            {/* Language Selector */}
            <button style={{
              background: 'rgba(123, 44, 191, 0.1)',
              border: '1px solid rgba(123, 44, 191, 0.3)',
              borderRadius: '12px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: '500',
              color: '#7B2CBF',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}>
              <span>🌐</span>
              RU
            </button>

            {/* DARA Logo */}
            <DaraLogo size="sm" />

            {/* Question Counter */}
            <div style={{
              background: 'rgba(123, 44, 191, 0.1)',
              border: '1px solid rgba(123, 44, 191, 0.3)',
              borderRadius: '12px',
              padding: '8px 16px',
              fontSize: '14px',
              fontWeight: 'bold',
              color: '#7B2CBF'
            }}>
              {questionNumber}/{totalQuestions}
            </div>
          </div>

          {/* Question Image Placeholder */}
          <div style={{
            width: '100%',
            height: '200px',
            background: 'linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%)',
            borderRadius: '16px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px dashed #DEE2E6'
          }}>
            <span style={{
              fontSize: '48px',
              color: '#6C757D',
              opacity: 0.5
            }}>
              🖼️
            </span>
          </div>

          {/* Question Text */}
          <h2 style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#2C2C2C',
            margin: '0 0 24px 0',
            textAlign: 'center',
            lineHeight: 1.4
          }}>
            {question.text}
          </h2>

          {/* Progress Bar */}
          <div style={{
            width: '100%',
            height: '8px',
            background: 'linear-gradient(90deg, #7B2CBF 0%, #1E90FF 100%)',
            borderRadius: '4px',
            marginBottom: '24px',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              left: '0',
              top: '0',
              height: '100%',
              width: `${getProgressWidth()}%`,
              background: 'white',
              borderRadius: '4px',
              transition: 'width 1s linear'
            }} />
            <div style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              {timeLeft}
            </div>
          </div>

          {/* Answer Options */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            marginBottom: '24px'
          }}>
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                style={getAnswerButtonStyle(index)}
                disabled={isAnswered}
              >
                <span style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                }}>
                  {option}
                </span>
                {isAnswered && index === question.correctAnswer && (
                  <span style={{
                    position: 'absolute',
                    right: '12px',
                    fontSize: '20px'
                  }}>
                    ✅
                  </span>
                )}
                {isAnswered && selectedAnswer === index && index !== question.correctAnswer && (
                  <span style={{
                    position: 'absolute',
                    right: '12px',
                    fontSize: '20px'
                  }}>
                    ❌
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Next Button */}
          {isAnswered && (
            <KahootButton
              onClick={onNext}
              variant="primary"
              size="lg"
              fullWidth
              className="text-lg font-bold"
            >
              Следующий вопрос
            </KahootButton>
          )}
        </div>
      </div>

      {/* Bottom Footer */}
      <div style={{
        background: 'rgba(0, 0, 0, 0.2)',
        padding: '12px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'white',
        fontSize: '14px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <div style={{
            width: '20px',
            height: '4px',
            background: 'white',
            borderRadius: '2px'
          }} />
          <span>1:00</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px'
        }}>
          <span>Вопрос {questionNumber}</span>
        </div>
      </div>
    </div>
  );
};

export default QuestionScreen;
