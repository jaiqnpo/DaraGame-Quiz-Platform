import React, { useState } from 'react';
import DaraLogo from '../components/DaraLogo';
import KahootButton from '../components/KahootButton';

interface ProfileScreenProps {
  onReady: (name: string) => void;
  onBack: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onReady, onBack }) => {
  const [name, setName] = useState('Лео');
  const [isEditing, setIsEditing] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleReady = () => {
    onReady(name);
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
        maxWidth: '400px',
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
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            <span>🌐</span>
            RU
          </button>

          {/* DARA Logo */}
          <DaraLogo size="md" />
        </div>

        {/* Profile Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          {/* Avatar Placeholder */}
          <div style={{
            width: '120px',
            height: '120px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            margin: '0 auto 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '3px solid rgba(255, 255, 255, 0.3)',
            position: 'relative'
          }}>
            <span style={{
              fontSize: '48px',
              color: 'white',
              opacity: 0.7
            }}>
              👤
            </span>
            {/* Edit Avatar Button */}
            <button style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              width: '36px',
              height: '36px',
              background: 'white',
              border: 'none',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
              fontSize: '16px'
            }}>
              ✏️
            </button>
          </div>

          {/* Name */}
          <h1 style={{
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            margin: '0 0 24px 0'
          }}>
            {name}
          </h1>
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* Name Edit Button */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={handleNameChange}
                onBlur={handleSave}
                onKeyPress={(e) => e.key === 'Enter' && handleSave()}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '500',
                  outline: 'none'
                }}
                placeholder="Введите имя"
                autoFocus
              />
            ) : (
              <button
                onClick={handleEdit}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                }}
              >
                <span>Я {name}</span>
                <span>✏️</span>
              </button>
            )}
          </div>

          {/* Ready Button */}
          <KahootButton
            onClick={handleReady}
            variant="secondary"
            size="lg"
            fullWidth
            className="text-lg font-bold"
            style={{
              background: 'white',
              color: '#1E90FF',
              border: 'none'
            }}
          >
            Готов
          </KahootButton>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
