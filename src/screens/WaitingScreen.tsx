import React, { useState, useEffect } from 'react';
import DaraLogo from '../components/DaraLogo';
import KahootButton from '../components/KahootButton';

interface WaitingScreenProps {
  quizCode: string;
  participants: Array<{
    id: string;
    name: string;
    isConnected: boolean;
  }>;
  onStart: () => void;
  onBack: () => void;
}

const WaitingScreen: React.FC<WaitingScreenProps> = ({
  quizCode,
  participants,
  onStart,
  onBack
}) => {
  const [timeLeft, setTimeLeft] = useState(30);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsStarting(true);
          setTimeout(() => onStart(), 1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onStart]);

  const handleStartNow = () => {
    setIsStarting(true);
    setTimeout(() => onStart(), 1000);
  };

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
            cursor: 'pointer'
          }}>
            <span>🌐</span>
            RU
          </button>

          {/* DARA Logo */}
          <DaraLogo size="md" />
        </div>

        {/* Quiz Code */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <h1 style={{
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 0 16px 0'
          }}>
            Код викторины
          </h1>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '2px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px'
          }}>
            <div style={{
              fontSize: '48px',
              fontWeight: 'bold',
              color: 'white',
              letterSpacing: '8px',
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
            }}>
              {quizCode}
            </div>
          </div>
          <p style={{
            color: 'white',
            fontSize: '16px',
            opacity: 0.9,
            margin: 0
          }}>
            Поделитесь этим кодом с участниками
          </p>
        </div>

        {/* Timer */}
        <div style={{
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '8px'
          }}>
            Начало через
          </div>
          <div style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: timeLeft <= 10 ? '#FFD93D' : 'white',
            textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)'
          }}>
            {timeLeft}
          </div>
        </div>

        {/* Participants */}
        <div style={{
          marginBottom: '32px'
        }}>
          <h3 style={{
            color: 'white',
            fontSize: '18px',
            fontWeight: 'bold',
            margin: '0 0 16px 0',
            textAlign: 'center'
          }}>
            Участники ({participants.length})
          </h3>
          <div style={{
            maxHeight: '200px',
            overflowY: 'auto',
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            backdropFilter: 'blur(10px)'
          }}>
            {participants.length === 0 ? (
              <p style={{
                color: 'white',
                textAlign: 'center',
                opacity: 0.7,
                margin: 0
              }}>
                Ожидание участников...
              </p>
            ) : (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {participants.map((participant) => (
                  <div
                    key={participant.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}
                  >
                    <div style={{
                      width: '40px',
                      height: '40px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}>
                      👤
                    </div>
                    <div style={{
                      flex: 1,
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: '500'
                    }}>
                      {participant.name}
                    </div>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      background: participant.isConnected ? '#32CD32' : '#FF6B6B',
                      borderRadius: '50%',
                      boxShadow: participant.isConnected 
                        ? '0 0 8px rgba(50, 205, 50, 0.5)' 
                        : '0 0 8px rgba(255, 107, 107, 0.5)'
                    }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '16px'
        }}>
          <KahootButton
            onClick={onBack}
            variant="secondary"
            size="lg"
            className="flex-1"
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: 'white',
              border: '2px solid rgba(255, 255, 255, 0.3)'
            }}
          >
            Назад
          </KahootButton>
          
          <KahootButton
            onClick={handleStartNow}
            variant="success"
            size="lg"
            className="flex-1"
            disabled={isStarting}
          >
            {isStarting ? 'Запуск...' : 'Начать сейчас'}
          </KahootButton>
        </div>
      </div>
    </div>
  );
};

export default WaitingScreen;
