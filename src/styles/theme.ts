// Kahoot-inspired color scheme and theme
export const theme = {
  colors: {
    // Primary Kahoot colors
    purple: '#7B2CBF',
    blue: '#1E90FF',
    green: '#32CD32',
    red: '#FF6B6B',
    yellow: '#FFD93D',
    orange: '#FF8C00',
    
    // Background colors
    background: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceDark: '#2C2C2C',
    
    // Text colors
    textPrimary: '#2C2C2C',
    textSecondary: '#6C757D',
    textLight: '#FFFFFF',
    
    // Status colors
    success: '#28A745',
    warning: '#FFC107',
    error: '#DC3545',
    info: '#17A2B8',
    
    // Gradient backgrounds
    gradients: {
      purple: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
      blue: 'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)',
      green: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
      red: 'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
      yellow: 'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)',
      orange: 'linear-gradient(135deg, #FF8C00 0%, #FF4500 100%)',
    }
  },
  
  // Typography
  typography: {
    fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    fontSize: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '24px',
      xxl: '32px',
      xxxl: '48px'
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800
    }
  },
  
  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
    xxxl: '64px'
  },
  
  // Border radius
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    round: '50%'
  },
  
  // Shadows
  shadows: {
    sm: '0 2px 4px rgba(0,0,0,0.1)',
    md: '0 4px 8px rgba(0,0,0,0.15)',
    lg: '0 8px 16px rgba(0,0,0,0.2)',
    xl: '0 16px 32px rgba(0,0,0,0.25)',
    glow: '0 0 20px rgba(123, 44, 191, 0.3)'
  },
  
  // Animations
  animations: {
    duration: {
      fast: '0.2s',
      normal: '0.3s',
      slow: '0.5s'
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
    }
  },
  
  // Breakpoints for responsive design
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px'
  }
};

// Answer button colors (like Kahoot)
export const answerColors = [
  '#FF6B6B',
  '#1E90FF',
  '#FFD93D',
  '#32CD32'
];

// Answer button gradients
export const answerGradients = [
  'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
  'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)',
  'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)',
  'linear-gradient(135deg, #32CD32 0%, #228B22 100%)'
];
