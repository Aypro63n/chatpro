import React, { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  potatoMode: boolean;
  togglePotatoMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    localStorage.getItem('chatpro_theme') === 'light' ? 'light' : 'dark'
  );

  const [potatoMode, setPotatoMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('chatpro_potato_mode');
    if (saved !== null) return saved === 'true';
    const cores = navigator.hardwareConcurrency || 8;
    const memory = (navigator as any).deviceMemory || 8;
    return cores <= 4 || memory <= 4;
  });

  useEffect(() => {
    localStorage.setItem('chatpro_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('chatpro_potato_mode', String(potatoMode));
    document.documentElement.classList.toggle('potato-mode', potatoMode);
  }, [potatoMode]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const togglePotatoMode = () => setPotatoMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, potatoMode, togglePotatoMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};

