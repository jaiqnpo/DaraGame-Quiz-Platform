import React from 'react';

interface KahootButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  target?: string;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  style?: React.CSSProperties;
}

const KahootButton: React.FC<KahootButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
  href,
  target,
  icon,
  fullWidth = false,
  style = {}
}) => {
  const baseClasses = 'relative inline-flex items-center justify-center font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-opacity-50';
  
  const variantClasses = {
    primary: 'text-white shadow-lg hover:shadow-xl',
    secondary: 'text-gray-700 bg-white border-2 border-gray-300 hover:border-gray-400 shadow-lg hover:shadow-xl',
    success: 'text-white shadow-lg hover:shadow-xl',
    warning: 'text-white shadow-lg hover:shadow-xl',
    danger: 'text-white shadow-lg hover:shadow-xl',
    info: 'text-white shadow-lg hover:shadow-xl'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[36px]',
    md: 'px-6 py-3 text-base min-h-[44px]',
    lg: 'px-8 py-4 text-lg min-h-[52px]',
    xl: 'px-10 py-5 text-xl min-h-[60px]'
  };

  const gradientStyles = {
    primary: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
    secondary: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FA 100%)',
    success: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
    warning: 'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)',
    danger: 'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
    info: 'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)'
  };

  const focusRingColors = {
    primary: 'focus:ring-purple-500',
    secondary: 'focus:ring-gray-500',
    success: 'focus:ring-green-500',
    warning: 'focus:ring-yellow-500',
    danger: 'focus:ring-red-500',
    info: 'focus:ring-blue-500'
  };

  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed hover:scale-100 active:scale-100' 
    : '';

  const widthClasses = fullWidth ? 'w-full' : '';

  const buttonClasses = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${sizeClasses[size]}
    ${focusRingColors[variant]}
    ${disabledClasses}
    ${widthClasses}
    ${className}
  `.trim();

  const buttonStyle = {
    background: gradientStyles[variant],
    boxShadow: disabled 
      ? '0 4px 8px rgba(0, 0, 0, 0.1)' 
      : '0 8px 16px rgba(0, 0, 0, 0.2)',
    ...style
  };

  const content = (
    <>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        className={buttonClasses}
        style={buttonStyle}
        onClick={disabled ? undefined : onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClasses}
      style={buttonStyle}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      {content}
    </button>
  );
};

export default KahootButton;