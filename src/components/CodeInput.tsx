import React, { useState, useRef, useEffect } from 'react';
import KahootButton from './KahootButton';

interface CodeInputProps {
  onSubmit: (code: string) => void;
  placeholder?: string;
  maxLength?: number;
  className?: string;
}

const CodeInput: React.FC<CodeInputProps> = ({
  onSubmit,
  placeholder = 'Введи код',
  maxLength = 6,
  className = ''
}) => {
  const [code, setCode] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isFocused && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFocused]);

  const handleSubmit = () => {
    if (code.trim()) {
      onSubmit(code.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (value.length <= maxLength) {
      setCode(value);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="relative">
        <div 
          className="flex items-center justify-between w-full px-6 py-4 bg-white rounded-2xl border-2 border-white shadow-lg transition-all duration-300"
          style={{
            borderColor: isFocused ? '#7B2CBF' : '#FFFFFF',
            boxShadow: isFocused 
              ? '0 0 0 4px rgba(123, 44, 191, 0.1), 0 8px 16px rgba(0, 0, 0, 0.2)' 
              : '0 8px 16px rgba(0, 0, 0, 0.2)'
          }}
          onClick={() => setIsFocused(true)}
        >
          <input
            ref={inputRef}
            type="text"
            value={code}
            onChange={handleCodeChange}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            maxLength={maxLength}
            className="flex-1 bg-transparent text-lg font-medium text-gray-800 placeholder-gray-400 outline-none"
            style={{ fontSize: '18px' }}
          />
          
          {/* QR Code Icon */}
          <div className="ml-4 p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              className="text-gray-600"
            >
              <rect x="3" y="3" width="5" height="5" fill="currentColor"/>
              <rect x="3" y="9" width="5" height="5" fill="currentColor"/>
              <rect x="9" y="3" width="5" height="5" fill="currentColor"/>
              <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
              <rect x="12" y="9" width="2" height="2" fill="currentColor"/>
              <rect x="9" y="12" width="2" height="2" fill="currentColor"/>
              <rect x="12" y="12" width="2" height="2" fill="currentColor"/>
              <rect x="16" y="3" width="5" height="5" fill="currentColor"/>
              <rect x="16" y="9" width="5" height="5" fill="currentColor"/>
              <rect x="3" y="16" width="5" height="5" fill="currentColor"/>
              <rect x="9" y="16" width="5" height="5" fill="currentColor"/>
              <rect x="16" y="16" width="2" height="2" fill="currentColor"/>
              <rect x="19" y="16" width="2" height="2" fill="currentColor"/>
              <rect x="16" y="19" width="2" height="2" fill="currentColor"/>
              <rect x="19" y="19" width="2" height="2" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>
      
      {/* Next Button */}
      <div className="mt-4">
        <KahootButton
          onClick={handleSubmit}
          disabled={!code.trim()}
          variant="info"
          size="lg"
          fullWidth
          className="text-lg font-bold"
          style={{
            opacity: !code.trim() ? 0.5 : 1,
            cursor: !code.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          Далее
        </KahootButton>
      </div>
    </div>
  );
};

export default CodeInput;