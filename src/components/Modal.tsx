import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, className = '' }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(8px)'
      }}
      onClick={onClose}
    >
      <div 
        className={`relative bg-white rounded-3xl shadow-2xl max-w-md w-full ${className}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #7B2CBF 0%, #1E90FF 100%)',
          borderRadius: '24px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.25)'
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
