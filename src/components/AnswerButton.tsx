import React from 'react';
import { theme, answerColors, answerGradients } from '../styles/theme';

interface AnswerButtonProps {
  option: string;
  index: number;
  isSelected: boolean;
  isSubmitted: boolean;
  isCorrect?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

const AnswerButton: React.FC<AnswerButtonProps> = ({
  option,
  index,
  isSelected,
  isSubmitted,
  isCorrect,
  onClick,
  disabled = false
}) => {
  const getButtonStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties = {
      padding: theme.spacing.xl,
      border: 'none',
      borderRadius: theme.borderRadius.xl,
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      textAlign: 'left',
      transition: `all ${theme.animations.duration.normal} ${theme.animations.easing.easeInOut}`,
      position: 'relative',
      overflow: 'hidden',
      minHeight: '80px',
      display: 'flex',
      alignItems: 'center',
      gap: theme.spacing.md,
      boxShadow: theme.shadows.md,
      transform: 'translateY(0)',
      opacity: disabled ? 0.6 : 1
    };

    // Color based on index (like Kahoot)
    const color = answerColors[index % answerColors.length];
    const gradient = answerGradients[index % answerGradients.length];

    if (isSubmitted && isCorrect !== undefined) {
      // Show correct/incorrect state
      if (isCorrect) {
        return {
          ...baseStyles,
          background: theme.gradients.green,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.lg,
          transform: 'scale(1.02)'
        };
      } else if (isSelected && !isCorrect) {
        return {
          ...baseStyles,
          background: theme.gradients.red,
          color: theme.colors.textLight,
          boxShadow: theme.shadows.lg,
          transform: 'scale(0.98)'
        };
      } else {
        return {
          ...baseStyles,
          background: theme.colors.background,
          color: theme.colors.textSecondary,
          opacity: 0.7
        };
      }
    }

    if (isSelected) {
      return {
        ...baseStyles,
        background: gradient,
        color: theme.colors.textLight,
        boxShadow: theme.shadows.lg,
        transform: 'scale(1.02)'
      };
    }

    return {
      ...baseStyles,
      background: theme.colors.surface,
      color: theme.colors.textPrimary,
      border: `2px solid ${color}`,
      boxShadow: theme.shadows.md
    };
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !isSubmitted) {
      e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
      e.currentTarget.style.boxShadow = theme.shadows.lg;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !isSubmitted) {
      e.currentTarget.style.transform = 'translateY(0) scale(1)';
      e.currentTarget.style.boxShadow = theme.shadows.md;
    }
  };

  const getIcon = () => {
    if (isSubmitted && isCorrect !== undefined) {
      if (isCorrect) return '✅';
      if (isSelected && !isCorrect) return '❌';
      return '⚪';
    }
    if (isSelected) return '🎯';
    return String.fromCharCode(65 + index); // A, B, C, D
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={getButtonStyles()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span style={{
        fontSize: theme.typography.fontSize.xxl,
        minWidth: '40px',
        textAlign: 'center'
      }}>
        {getIcon()}
      </span>
      <span style={{
        flex: 1,
        lineHeight: 1.4
      }}>
        {option}
      </span>
    </button>
  );
};

export default AnswerButton;
