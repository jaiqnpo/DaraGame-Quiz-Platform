import React from 'react';

interface DaraLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const DaraLogo: React.FC<DaraLogoProps> = ({ size = 'lg', className = '' }) => {
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24', 
    lg: 'w-32 h-32',
    xl: 'w-40 h-40'
  };

  const letterSize = {
    sm: 'text-2xl',
    md: 'text-3xl',
    lg: 'text-4xl',
    xl: 'text-5xl'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div className="grid grid-cols-2 gap-1 h-full">
        {/* D - Green */}
        <div 
          className="flex items-center justify-center rounded-lg"
          style={{
            background: '#32CD32',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
          }}
        >
          <span 
            className={`font-bold text-white ${letterSize[size]}`}
            style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
          >
            D
          </span>
        </div>
        
        {/* A - Red */}
        <div 
          className="flex items-center justify-center rounded-lg"
          style={{
            background: '#FF6B6B',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
          }}
        >
          <span 
            className={`font-bold text-white ${letterSize[size]}`}
            style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
          >
            A
          </span>
        </div>
        
        {/* A - Yellow */}
        <div 
          className="flex items-center justify-center rounded-lg"
          style={{
            background: '#FFD93D',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
          }}
        >
          <span 
            className={`font-bold text-white ${letterSize[size]}`}
            style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
          >
            A
          </span>
        </div>
        
        {/* R - Blue */}
        <div 
          className="flex items-center justify-center rounded-lg"
          style={{
            background: '#1E90FF',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
          }}
        >
          <span 
            className={`font-bold text-white ${letterSize[size]}`}
            style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
          >
            R
          </span>
        </div>
      </div>
    </div>
  );
};

export default DaraLogo;
