import React from 'react';
import { theme } from '../styles/theme';
import KahootButton from './KahootButton';
import { QuizListItem } from '../types';

interface QuizCardProps {
  quiz: QuizListItem;
  onJoin: (quizId: string) => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz, onJoin }) => {
  const cardStyles: React.CSSProperties = {
    background: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    boxShadow: theme.shadows.lg,
    border: `2px solid ${theme.colors.purple}`,
    transition: `all ${theme.animations.duration.normal} ${theme.animations.easing.easeInOut}`,
    position: 'relative',
    overflow: 'hidden'
  };

  const headerStyles: React.CSSProperties = {
    background: theme.gradients.purple,
    color: theme.colors.textLight,
    padding: theme.spacing.lg,
    margin: `-${theme.spacing.xl} -${theme.spacing.xl} ${theme.spacing.lg} -${theme.spacing.xl}`,
    borderRadius: `${theme.borderRadius.xl} ${theme.borderRadius.xl} 0 0`,
    position: 'relative'
  };

  const titleStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    margin: 0,
    marginBottom: theme.spacing.sm
  };

  const descriptionStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.md,
    opacity: 0.9,
    margin: 0
  };

  const statsContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    flexWrap: 'wrap'
  };

  const statItemStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.textSecondary
  };

  const statIconStyles: React.CSSProperties = {
    fontSize: theme.typography.fontSize.lg
  };

  const actionContainerStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: theme.spacing.md
  };

  const idBadgeStyles: React.CSSProperties = {
    background: theme.colors.background,
    color: theme.colors.textSecondary,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
    border: `1px solid ${theme.colors.textSecondary}`
  };

  return (
    <div 
      style={cardStyles}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = theme.shadows.xl;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = theme.shadows.lg;
      }}
    >
      <div style={headerStyles}>
        <h3 style={titleStyles}>{quiz.title}</h3>
        <p style={descriptionStyles}>{quiz.description}</p>
      </div>
      
      <div style={statsContainerStyles}>
        <div style={statItemStyles}>
          <span style={statIconStyles}>❓</span>
          <span>{quiz.questionCount || quiz.questions?.length || 0} вопросов</span>
        </div>
        <div style={statItemStyles}>
          <span style={statIconStyles}>⭐</span>
          <span>{quiz.totalPoints} баллов</span>
        </div>
        <div style={statItemStyles}>
          <span style={statIconStyles}>⏱️</span>
          <span>{Math.floor((quiz.timeLimit || 300) / 60)} мин</span>
        </div>
      </div>
      
      <div style={actionContainerStyles}>
        <KahootButton
          variant="success"
          size="md"
          onClick={() => onJoin(quiz.id)}
        >
          🎯 Присоединиться
        </KahootButton>
        <div style={idBadgeStyles}>
          ID: {quiz.id}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
