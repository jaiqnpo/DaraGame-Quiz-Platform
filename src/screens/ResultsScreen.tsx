import React from 'react';
import DaraLogo from '../components/DaraLogo';
import KahootButton from '../components/KahootButton';

interface ResultsScreenProps {
  results: Array<{
    participant: {
      id: string;
      name: string;
      score: number;
    };
    position: number;
    score: number;
    accuracy: number;
  }>;
  totalQuestions: number;
  onPlayAgain: () => void;
  onBack: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({
  results,
  totalQuestions,
  onPlayAgain,
  onBack
}) => {
  const getPositionColor = (position: number) => {
    switch (position) {
      case 1: return '#FFD93D'; // Gold
      case 2: return '#C0C0C0'; // Silver
      case 3: return '#CD7F32'; // Bronze
      default: return '#6C757D'; // Gray
    }
  };

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🏅';
    }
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
        maxWidth: '600px',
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

        {/* Results Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          <h1 style={{
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold',
            margin: '0 0 16px 0'
          }}>
            🎉 Результаты викторины!
          </h1>
          <p style={{
            color: 'white',
            fontSize: '16px',
            opacity: 0.9,
            margin: 0
          }}>
            {totalQuestions} вопросов завершено
          </p>
        </div>

        {/* Leaderboard */}
        <div style={{
          marginBottom: '32px'
        }}>
          <h3 style={{
            color: 'white',
            fontSize: '20px',
            fontWeight: 'bold',
            margin: '0 0 20px 0',
            textAlign: 'center'
          }}>
            🏆 Таблица лидеров
          </h3>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            maxHeight: '300px',
            overflowY: 'auto',
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            backdropFilter: 'blur(10px)'
          }}>
            {results.map((result, index) => (
              <div
                key={result.participant.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '16px',
                  background: index < 3 
                    ? 'rgba(255, 255, 255, 0.2)' 
                    : 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  border: index < 3 
                    ? '2px solid rgba(255, 255, 255, 0.3)' 
                    : '1px solid rgba(255, 255, 255, 0.2)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Position */}
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: getPositionColor(result.position),
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'white',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
                  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
                }}>
                  {result.position}
                </div>

                {/* Participant Info */}
                <div style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{
                      fontSize: '20px'
                    }}>
                      {getPositionIcon(result.position)}
                    </span>
                    <span style={{
                      color: 'white',
                      fontSize: '18px',
                      fontWeight: 'bold'
                    }}>
                      {result.participant.name}
                    </span>
                  </div>
                  <div style={{
                    color: 'white',
                    fontSize: '14px',
                    opacity: 0.8
                  }}>
                    Точность: {Math.round(result.accuracy)}% • {result.score} баллов
                  </div>
                </div>

                {/* Score */}
                <div style={{
                  textAlign: 'right'
                }}>
                  <div style={{
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                  }}>
                    {result.score}
                  </div>
                  <div style={{
                    color: 'white',
                    fontSize: '12px',
                    opacity: 0.7
                  }}>
                    баллов
                  </div>
                </div>

                {/* Winner Badge */}
                {result.position === 1 && (
                  <div style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    background: '#FFD93D',
                    borderRadius: '50%',
                    width: '30px',
                    height: '30px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
                  }}>
                    👑
                  </div>
                )}
              </div>
            ))}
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
            Главное меню
          </KahootButton>
          
          <KahootButton
            onClick={onPlayAgain}
            variant="success"
            size="lg"
            className="flex-1"
          >
            Играть снова
          </KahootButton>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
