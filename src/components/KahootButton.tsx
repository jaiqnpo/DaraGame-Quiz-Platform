import React from 'react';
import { theme } from '../styles/theme';

interface KahootButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const KahootButton: React.FC<KahootButtonProps> = ({
  children,
  onClick,
  href,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  style = {}
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: theme.gradients.purple,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.md
        };
      case 'secondary':
        return {
          background: theme.gradients.blue,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.md
        };
      case 'success':
        return {
          background: theme.gradients.green,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.md
        };
      case 'warning':
        return {
          background: theme.gradients.yellow,
          color: theme.colors.textPrimary,
          boxShadow: theme.shadows.md
        };
      case 'danger':
        return {
          background: theme.gradients.red,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.md
        };
      default:
        return {
          background: theme.gradients.purple,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.md
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          padding: `${theme.spacing.sm} ${theme.spacing.md}`,
          fontSize: theme.typography.fontSize.sm,
          borderRadius: theme.borderRadius.md
        };
      case 'md':
        return {
          padding: `${theme.spacing.md} ${theme.spacing.lg}`,
          fontSize: theme.typography.fontSize.md,
          borderRadius: theme.borderRadius.lg
        };
      case 'lg':
        return {
          padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
          fontSize: theme.typography.fontSize.lg,
          borderRadius: theme.borderRadius.xl
        };
      case 'xl':
        return {
          padding: `${theme.spacing.xl} ${theme.spacing.xxl}`,
          fontSize: theme.typography.fontSize.xl,
          borderRadius: theme.borderRadius.xxl
        };
      default:
        return {
          padding: `${theme.spacing.md} ${theme.spacing.lg}`,
          fontSize: theme.typography.fontSize.md,
          borderRadius: theme.borderRadius.lg
        };
    }
  };

  const buttonStyles: React.CSSProperties = {
    ...getVariantStyles(),
    ...getSizeStyles(),
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: theme.typography.fontWeight.bold,
    fontFamily: theme.typography.fontFamily,
    textDecoration: 'none',
    display: 'inline-block',
    textAlign: 'center',
    transition: `all ${theme.animations.duration.normal} ${theme.animations.easing.easeInOut}`,
    opacity: disabled ? 0.6 : 1,
    transform: disabled ? 'none' : 'translateY(0)',
    ...style
  };

  const hoverStyles: React.CSSProperties = {
    transform: disabled ? 'none' : 'translateY(-2px)',
    boxShadow: disabled ? theme.shadows.md : theme.shadows.lg
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      Object.assign(e.currentTarget.style, hoverStyles);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = theme.shadows.md;
    }
  };

  if (href) {
    return (
      <a
        href={href}
        className={className}
        style={buttonStyles}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={buttonStyles}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </button>
  );
};

export default KahootButton;
