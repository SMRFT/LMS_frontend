export const theme = {
  colors: {
    primary: '#1e40af', // Deep Blue
    primaryLight: '#3b82f6', // Bright Blue
    secondary: '#f8fafc', // Light Slate
    accent: '#2563eb', // Blue 600
    background: '#ffffff', // White
    surface: 'rgba(255, 255, 255, 0.9)', // White glass
    surfaceHover: 'rgba(241, 245, 249, 0.9)',
    border: 'rgba(0, 0, 0, 0.08)',
    text: '#0f172a', // Slate 900
    textLight: '#64748b', // Slate 500
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    gradients: {
      primary: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      surface: 'linear-gradient(180deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0) 100%)',
      glass: 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.4) 100%)',
    }
  },
  fonts: {
    main: "'Inter', sans-serif",
    heading: "'Outfit', sans-serif"
  },
  shadows: {
    small: '0 2px 4px rgba(0,0,0,0.1)',
    medium: '0 8px 16px rgba(0,0,0,0.2)',
    large: '0 16px 32px rgba(0,0,0,0.3)',
    glow: '0 0 20px rgba(13, 148, 136, 0.3)',
    glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
  },
  transitions: {
    default: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    slow: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
  }
};
