// DaraGame Quiz Platform - Kahoot-inspired theme
export const theme = {
  colors: {
    // Primary DaraGame colors (inspired by Kahoot)
    purple: '#7B2CBF',
    blue: '#1E90FF',
    green: '#32CD32',
    red: '#FF6B6B',
    yellow: '#FFD93D',
    orange: '#FF8C00',
    pink: '#FF69B4',
    cyan: '#00CED1',
    
    // Background colors
    background: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceDark: '#2C2C2C',
    surfaceLight: '#FAFBFC',
    
    // Text colors
    textPrimary: '#2C2C2C',
    textSecondary: '#6C757D',
    textLight: '#FFFFFF',
    textMuted: '#ADB5BD',
    
    // Status colors
    success: '#28A745',
    warning: '#FFC107',
    error: '#DC3545',
    info: '#17A2B8',
    
    // Game colors
    correct: '#32CD32',
    incorrect: '#FF6B6B',
    neutral: '#6C757D',
    highlight: '#FFD93D',
    
    // Gradient backgrounds
    gradients: {
      purple: 'linear-gradient(135deg, #7B2CBF 0%, #9D4EDD 100%)',
      blue: 'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)',
      green: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
      red: 'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
      yellow: 'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)',
      orange: 'linear-gradient(135deg, #FF8C00 0%, #FF4500 100%)',
      pink: 'linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)',
      cyan: 'linear-gradient(135deg, #00CED1 0%, #20B2AA 100%)',
      rainbow: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4, #FFEAA7, #DDA0DD)',
      dark: 'linear-gradient(135deg, #2C2C2C 0%, #1A1A1A 100%)',
      light: 'linear-gradient(135deg, #FFFFFF 0%, #F8F9FA 100%)'
    },
    
    // Answer button colors (like Kahoot)
    answerColors: ['#FF6B6B', '#1E90FF', '#FFD93D', '#32CD32'],
    answerGradients: [
      'linear-gradient(135deg, #FF6B6B 0%, #DC143C 100%)',
      'linear-gradient(135deg, #1E90FF 0%, #4169E1 100%)',
      'linear-gradient(135deg, #FFD93D 0%, #FFA500 100%)',
      'linear-gradient(135deg, #32CD32 0%, #228B22 100%)'
    ]
  },
  
  // Typography
  typography: {
    fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    fontFamilyMono: '"Fira Code", "Monaco", "Consolas", monospace',
    fontSize: {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '24px',
      xxl: '32px',
      xxxl: '48px',
      huge: '64px'
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
      black: 900
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75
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
    xxxl: '64px',
    huge: '96px'
  },
  
  // Border radius
  borderRadius: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    round: '50%',
    full: '9999px'
  },
  
  // Shadows
  shadows: {
    none: 'none',
    sm: '0 2px 4px rgba(0,0,0,0.1)',
    md: '0 4px 8px rgba(0,0,0,0.15)',
    lg: '0 8px 16px rgba(0,0,0,0.2)',
    xl: '0 16px 32px rgba(0,0,0,0.25)',
    xxl: '0 24px 48px rgba(0,0,0,0.3)',
    glow: '0 0 20px rgba(123, 44, 191, 0.3)',
    glowBlue: '0 0 20px rgba(30, 144, 255, 0.3)',
    glowGreen: '0 0 20px rgba(50, 205, 50, 0.3)',
    glowRed: '0 0 20px rgba(255, 107, 107, 0.3)',
    glowYellow: '0 0 20px rgba(255, 217, 61, 0.3)',
    inner: 'inset 0 2px 4px rgba(0,0,0,0.1)'
  },
  
  // Animations
  animations: {
    duration: {
      fast: '0.2s',
      normal: '0.3s',
      slow: '0.5s',
      slower: '0.8s',
      slowest: '1s'
    },
    easing: {
      linear: 'linear',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      elastic: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      back: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'
    },
    keyframes: {
      spin: 'spin 1s linear infinite',
      bounce: 'bounce 1s infinite',
      pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      ping: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
      wiggle: 'wiggle 1s ease-in-out infinite',
      float: 'float 3s ease-in-out infinite',
      glow: 'glow 2s ease-in-out infinite alternate',
      slideInUp: 'slideInUp 0.5s ease-out',
      slideInDown: 'slideInDown 0.5s ease-out',
      slideInLeft: 'slideInLeft 0.5s ease-out',
      slideInRight: 'slideInRight 0.5s ease-out',
      fadeIn: 'fadeIn 0.5s ease-out',
      fadeInUp: 'fadeInUp 0.5s ease-out',
      fadeInDown: 'fadeInDown 0.5s ease-out',
      scaleIn: 'scaleIn 0.3s ease-out',
      shake: 'shake 0.5s ease-in-out',
      zoomIn: 'zoomIn 0.3s ease-out',
      zoomOut: 'zoomOut 0.3s ease-out'
    }
  },
  
  // Breakpoints for responsive design
  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1200px',
    ultra: '1400px'
  },
  
  // Z-index layers
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800
  },
  
  // Game-specific styles
  game: {
    questionTime: 20, // seconds
    answerTime: 10, // seconds
    leaderboardTime: 5, // seconds
    maxParticipants: 100,
    minParticipants: 1,
    defaultPoints: 1000,
    streakBonus: 100,
    speedBonus: 50,
    accuracyBonus: 25
  },
  
  // Component sizes
  sizes: {
    button: {
      sm: { height: '32px', padding: '0 12px', fontSize: '14px' },
      md: { height: '40px', padding: '0 16px', fontSize: '16px' },
      lg: { height: '48px', padding: '0 20px', fontSize: '18px' },
      xl: { height: '56px', padding: '0 24px', fontSize: '20px' }
    },
    input: {
      sm: { height: '32px', padding: '0 12px', fontSize: '14px' },
      md: { height: '40px', padding: '0 16px', fontSize: '16px' },
      lg: { height: '48px', padding: '0 20px', fontSize: '18px' }
    },
    card: {
      sm: { padding: '16px', borderRadius: '8px' },
      md: { padding: '24px', borderRadius: '12px' },
      lg: { padding: '32px', borderRadius: '16px' },
      xl: { padding: '40px', borderRadius: '20px' }
    }
  }
};

// Export individual color arrays for easy access
export const answerColors = theme.colors.answerColors;
export const answerGradients = theme.colors.answerGradients;

// Utility functions
export const getRandomColor = () => {
  const colors = theme.colors.answerColors;
  return colors[Math.floor(Math.random() * colors.length)];
};

export const getRandomGradient = () => {
  const gradients = theme.colors.answerGradients;
  return gradients[Math.floor(Math.random() * gradients.length)];
};

export const getColorByIndex = (index: number) => {
  const colors = theme.colors.answerColors;
  return colors[index % colors.length];
};

export const getGradientByIndex = (index: number) => {
  const gradients = theme.colors.answerGradients;
  return gradients[index % gradients.length];
};

// Media query helpers
export const mediaQueries = {
  mobile: `@media (max-width: ${theme.breakpoints.mobile})`,
  tablet: `@media (max-width: ${theme.breakpoints.tablet})`,
  desktop: `@media (max-width: ${theme.breakpoints.desktop})`,
  wide: `@media (max-width: ${theme.breakpoints.wide})`,
  ultra: `@media (max-width: ${theme.breakpoints.ultra})`
};

export default theme;