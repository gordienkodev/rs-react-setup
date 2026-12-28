import { useContext } from 'react';
import { ThemeContext } from '../context/theme/ThemeContext';

export function ThemeToggle() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('ThemeProvider is missing');
  }

  const { theme, toggleTheme } = context;

  return (
    <button type="button" onClick={toggleTheme}>
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
}
