import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isNight, setIsNight] = useState(() => {
    return localStorage.getItem('shy-theme') === 'night';
  });

  useEffect(() => {
    if (isNight) {
      document.body.classList.add('night');
    } else {
      document.body.classList.remove('night');
    }
    localStorage.setItem('shy-theme', isNight ? 'night' : 'day');
  }, [isNight]);

  const toggleTheme = () => setIsNight(prev => !prev);

  return (
    <ThemeContext.Provider value={{ isNight, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
