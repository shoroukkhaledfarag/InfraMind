import { ThemeConfig } from '@core/models';

export const themeConfig: ThemeConfig = {
  colors: {
    primary: '#092440',
    primaryLight: '#0A2E5C',
    secondary: '#0763A4',
    accent: '#83F0BA',
    accentLight: '#A8F5CC',
    background: '#FFFFFF',
    surface: '#F2F6FA',
    text: '#092440',
    textMuted: '#475E75',
    border: '#D6E2EC',
    error: '#DC2626',
    success: '#16A34A',
    gradient: 'linear-gradient(130deg, #071C33 0%, #0B2F50 90%)',
  },
  typography: {
    fontFamily: "'Nunito', 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontFamilyHeading: "'Nunito', 'Tajawal', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSizeBase: '16px',
    lineHeightBase: '1.6',
  },
  borderRadius: {
    sm: '7px',
    md: '8px',
    lg: '11px',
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
