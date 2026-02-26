import { useState } from '#app';

export const useTheme = () => {
  const theme = useState<'light' | 'dark'>('theme', () => {
    if (process.client) {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') {
        return stored;
      }
      return 'light';
    }
    return 'light';
  });

  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
    if (process.client) {
      localStorage.setItem('theme', theme.value);
    }
    applyTheme(theme.value);
  };

  const applyTheme = (newTheme: 'light' | 'dark') => {
    if (process.client) {
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  };

  if (process.client) {
    applyTheme(theme.value);
  }

  return { theme, toggleTheme };
};
