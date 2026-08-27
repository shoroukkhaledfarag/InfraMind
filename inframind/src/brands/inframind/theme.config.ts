import { ThemeConfig } from '@core/models';

export const themeConfig: ThemeConfig = {
  colors: {
    primary: '#051F3D',
    primaryLight: '#0A2E5C',
    secondary: '#0077CC',
    accent: '#28A745',
    accentLight: '#4DB848',
    background: '#FFFFFF',
    surface: '#F5F7FA',
    text: '#1A1A2E',
    textMuted: '#6B7280',
    border: '#E5E7EB',
    error: '#DC2626',
    success: '#16A34A',
    gradient: 'linear-gradient(135deg, #0077CC 0%, #28A745 100%)',
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyHeading: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSizeBase: '16px',
    lineHeightBase: '1.6',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    full: '9999px',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
};
